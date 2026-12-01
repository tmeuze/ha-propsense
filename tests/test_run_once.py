"""The device integration selector, and Run once."""
from __future__ import annotations

import asyncio

from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_mock_service,
)

from homeassistant.helpers import device_registry as dr, entity_registry as er

from custom_components.propsense.engine import Settings
from custom_components.propsense.run_once import find_matches

from .test_integration import make_entity, setup


def make_device(hass, name):
    entry = MockConfigEntry(domain="test")
    entry.add_to_hass(hass)
    return dr.async_get(hass).async_get_or_create(
        config_entry_id=entry.entry_id, identifiers={("test", name)}, name=name
    )


def add(hass, domain, platform, uid, device, **kwargs):
    entity_id = er.async_get(hass).async_get_or_create(
        domain, platform, uid, suggested_object_id=uid, device_id=device.id, **kwargs
    ).entity_id
    hass.states.async_set(entity_id, "1")
    return entity_id


def two_devices(hass):
    """A linked device (it carries a "homebox" entity) and an unlinked one."""
    linked, free = make_device(hass, "Linked"), make_device(hass, "Free")
    add(hass, "sensor", "hue", "linked_a", linked)
    add(hass, "sensor", "homebox", "linked_marker", linked)
    a = add(hass, "sensor", "hue", "free_a", free)
    b = add(hass, "sensor", "hue", "free_b", free)
    return linked, free, [a, b]


NOT_LINKED = {"device_integrations": ["HomeBox"]}


async def test_excluding_a_device_integration_drops_every_entity_on_that_device(hass):
    _, free, entities = two_devices(hass)
    result = find_matches(hass, Settings(), {"domains": ["sensor"]}, NOT_LINKED, "device")
    assert [(i["key"], i["entity_ids"]) for i in result["items"]] == [(free.id, entities)]


async def test_a_disabled_marker_entity_still_counts(hass):
    linked, free = make_device(hass, "Linked"), make_device(hass, "Free")
    add(hass, "sensor", "hue", "l", linked)
    add(hass, "sensor", "homebox", "m", linked, disabled_by=er.RegistryEntryDisabler.USER)
    add(hass, "sensor", "hue", "f", free)
    result = find_matches(hass, Settings(), {"integrations": ["hue"]}, NOT_LINKED, "device")
    assert [i["key"] for i in result["items"]] == [free.id]


async def test_by_entity_and_skips_are_reported(hass):
    lamp = make_entity(hass, "light", "lamp")
    door = make_entity(hass, "lock", "door")
    hass.states.async_set(lamp, "on")
    include = {"entities": [lamp, door]}
    by_entity = find_matches(hass, Settings(), include, {}, "entity")
    assert [i["key"] for i in by_entity["items"]] == [lamp]
    assert by_entity["skipped"] == {door: "blocked domain"}
    by_device = find_matches(hass, Settings(), include, {}, "device")
    assert by_device["items"] == []
    assert by_device["skipped"][lamp] == "has no device"


async def ws(client, msg_id, **msg):
    await client.send_json({"id": msg_id, **msg})
    return await client.receive_json()


async def finished(hass, entry):
    for _ in range(200):
        if not entry.runtime_data.run_once.running:
            return entry.runtime_data.run_once.status()
        await asyncio.sleep(0.01)
    raise AssertionError("run did not finish")


def start(keys, actions, **extra):
    return {
        "type": "propsense/runonce/start",
        "include": {"domains": ["sensor"]},
        "exclude": NOT_LINKED,
        "by": "device",
        "keys": keys,
        "actions": actions,
        **extra,
    }


CALL = [{"action": "test.record", "data": {"device": "{{ device_id }}", "who": "{{ name }}",
                                          "count": "{{ entity_ids | count }}"}}]


async def test_a_run_calls_the_actions_once_per_ticked_device(hass, hass_ws_client):
    _, free, _ = two_devices(hass)
    calls = async_mock_service(hass, "test", "record")
    entry = await setup(hass, [])
    client = await hass_ws_client(hass)

    msg = await ws(client, 1, **start([free.id], CALL))
    assert msg["success"], msg
    run = await finished(hass, entry)
    assert run["state"] == "finished"
    assert [(i["status"], i["error"]) for i in run["items"]] == [("done", None)]
    assert [dict(c.data) for c in calls] == [{"device": free.id, "who": "Free", "count": 2}]
    assert calls[0].context.user_id is not None


async def test_a_device_that_no_longer_matches_cannot_be_run(hass, hass_ws_client):
    linked, free, _ = two_devices(hass)
    calls = async_mock_service(hass, "test", "record")
    await setup(hass, [])
    client = await hass_ws_client(hass)
    msg = await ws(client, 1, **start([free.id, linked.id], CALL))
    assert not msg["success"]
    assert "changed" in msg["error"]["message"]
    assert calls == []


async def test_dry_run_and_empty_or_bad_actions_are_refused(hass, hass_ws_client):
    _, free, _ = two_devices(hass)
    calls = async_mock_service(hass, "test", "record")
    entry = await setup(hass, [])
    client = await hass_ws_client(hass)
    assert not (await ws(client, 1, **start([free.id], [])))["success"]
    assert not (await ws(client, 2, **start([free.id], [{"nonsense": 1}])))["success"]
    await entry.runtime_data.async_set_settings({"dry_run": True})
    await hass.async_block_till_done()
    msg = await ws(client, 3, **start([free.id], CALL))
    assert not msg["success"] and "Dry run" in msg["error"]["message"]
    assert calls == []


async def test_one_failure_does_not_stop_the_rest(hass, hass_ws_client):
    one, two = make_device(hass, "A"), make_device(hass, "B")
    add(hass, "sensor", "hue", "a", one)
    add(hass, "sensor", "hue", "b", two)
    seen = []

    async def handler(call):
        seen.append(call.data["device"])
        if call.data["device"] == one.id:
            from homeassistant.exceptions import HomeAssistantError

            raise HomeAssistantError("already linked")

    hass.services.async_register("test", "record", handler)
    entry = await setup(hass, [])
    client = await hass_ws_client(hass)
    msg = await ws(client, 1, **start([one.id, two.id], CALL))
    assert msg["success"], msg
    run = await finished(hass, entry)
    assert [i["status"] for i in run["items"]] == ["failed", "done"]
    assert "already linked" in run["items"][0]["error"]
    assert seen == [one.id, two.id]


async def test_stop_during_the_delay_leaves_the_rest_unrun_and_only_one_run_at_a_time(
    hass, hass_ws_client
):
    one, two = make_device(hass, "A"), make_device(hass, "B")
    add(hass, "sensor", "hue", "a", one)
    add(hass, "sensor", "hue", "b", two)
    calls = async_mock_service(hass, "test", "record")
    entry = await setup(hass, [])
    client = await hass_ws_client(hass)
    assert (await ws(client, 1, **start([one.id, two.id], CALL, delay=60)))["success"]
    for _ in range(100):
        if calls:
            break
        await asyncio.sleep(0.01)
    again = await ws(client, 2, **start([one.id], CALL))
    assert not again["success"] and "already going" in again["error"]["message"]
    assert (await ws(client, 3, type="propsense/runonce/stop"))["success"]
    run = await finished(hass, entry)
    assert run["state"] == "stopped"
    assert [i["status"] for i in run["items"]] == ["done", "not run"]
    assert len(calls) == 1


async def test_run_once_is_admin_only(hass, hass_ws_client, hass_read_only_access_token):
    await setup(hass, [])
    client = await hass_ws_client(hass, hass_read_only_access_token)
    msg = await ws(client, 1, type="propsense/runonce/status")
    assert not msg["success"] and msg["error"]["code"] == "unauthorized"
