"""Run once: pick entities or devices with a rule's filters, then run actions on each.

Nothing here is a rule. A run is started by an administrator, goes through the
items they left ticked one at a time, and is forgotten after a restart (it never
resumes). It runs beside the rules engine, so a delay between items does not hold
up the rules.

Variables available to the actions' templates:

* by device: ``device_id``, ``entity_ids`` (the matched ones), ``entity_id``
  (the first of them) and ``name`` (the device's name)
* by entity: ``entity_id``, ``device_id`` (may be none) and ``name``

A ``device_id`` variable hides Home Assistant's ``device_id()`` template function,
so use the variable.
"""
from __future__ import annotations

import asyncio
import logging
from typing import Any

import voluptuous as vol

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import Context, HomeAssistant, callback
from homeassistant.helpers import config_validation as cv, device_registry as dr
from homeassistant.helpers.script import Script, async_validate_actions_config

from .const import DOMAIN
from .engine import Selector, Settings
from .snapshot import build_facts

_LOGGER = logging.getLogger(__name__)

BY_DEVICE = "device"
BY_ENTITY = "entity"
MAX_ITEMS = 200
MAX_DELAY = 3600


def find_matches(
    hass: HomeAssistant,
    settings: Settings,
    include: dict[str, Any],
    exclude: dict[str, Any],
    by: str,
) -> dict[str, Any]:
    """What a selection holds, as runnable items plus what was left out and why."""
    wanted, unwanted = Selector.from_dict(include), Selector.from_dict(exclude)
    facts = build_facts(hass, settings, set(wanted.groups | unwanted.groups))
    skipped: dict[str, str] = {}
    chosen = []
    for entity in sorted(facts, key=lambda f: f.entity_id):
        if not wanted.matches(entity) or unwanted.matches(entity):
            continue
        if entity.domain in settings.blocked_domains:
            skipped[entity.entity_id] = "blocked domain"
            continue
        chosen.append(entity)

    items: list[dict[str, Any]] = []
    if by == BY_DEVICE:
        devices = dr.async_get(hass)
        grouped: dict[str, list[str]] = {}
        for entity in chosen:
            if entity.device_id:
                grouped.setdefault(entity.device_id, []).append(entity.entity_id)
            else:
                skipped[entity.entity_id] = "has no device"
        for device_id, entity_ids in grouped.items():
            device = devices.async_get(device_id)
            name = (device.name_by_user or device.name) if device else None
            items.append(
                {
                    "key": device_id,
                    "name": name or device_id,
                    "device_id": device_id,
                    "entity_ids": entity_ids,
                }
            )
    else:
        for entity in chosen:
            items.append(
                {
                    "key": entity.entity_id,
                    "name": entity.name or entity.entity_id,
                    "device_id": entity.device_id,
                    "entity_ids": [entity.entity_id],
                }
            )
    items.sort(key=lambda i: (i["name"].casefold(), i["key"]))
    return {"items": items, "skipped": skipped}


def _variables(item: dict[str, Any], by: str) -> dict[str, Any]:
    out = {
        "device_id": item["device_id"],
        "entity_id": item["entity_ids"][0],
        "name": item["name"],
    }
    if by == BY_DEVICE:
        out["entity_ids"] = list(item["entity_ids"])
    return out


class RunOnce:
    """Holds the current (or last) run. One run at a time."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self._hass = hass
        self._entry = entry
        self._run: dict[str, Any] | None = None
        self._stop = asyncio.Event()

    @property
    def running(self) -> bool:
        return bool(self._run and self._run["state"] == "running")

    @callback
    def status(self) -> dict[str, Any] | None:
        if self._run is None:
            return None
        return {**self._run, "items": [dict(i) for i in self._run["items"]]}

    async def async_start(
        self,
        settings: Settings,
        *,
        include: dict[str, Any],
        exclude: dict[str, Any],
        by: str,
        keys: list[str],
        actions: list[dict[str, Any]],
        delay: float,
        context: Context,
    ) -> dict[str, Any]:
        """Check everything, then start in the background. Raises ``vol.Invalid``."""
        if settings.dry_run:
            raise vol.Invalid("Dry run is on. Turn it off in Settings before running actions")
        if not actions:
            raise vol.Invalid("Add at least one action")
        try:
            sequence = await async_validate_actions_config(
                self._hass, cv.SCRIPT_SCHEMA(actions)
            )
        except vol.Invalid as err:
            raise vol.Invalid(f"Check the actions: {err}") from err

        # Match again now: only what is still selected, and not blocked, can run.
        matches = find_matches(self._hass, settings, include, exclude, by)
        by_key = {item["key"]: item for item in matches["items"]}
        picked = [by_key[k] for k in dict.fromkeys(keys) if k in by_key]
        if not picked:
            raise vol.Invalid("Nothing to run: none of the ticked items still match")
        if len(picked) != len(set(keys)):
            raise vol.Invalid("The matches changed since the list was loaded. Refresh it and check again")
        if len(picked) > MAX_ITEMS:
            raise vol.Invalid(f"A run can hold at most {MAX_ITEMS} items. Narrow the selection")
        # Checked last, with no await before the state changes, so two starts cannot both pass.
        if self.running:
            raise vol.Invalid("A run is already going. Wait for it or stop it")

        self._stop = asyncio.Event()
        self._run = {
            "state": "running",
            "by": by,
            "delay": delay,
            "items": [
                {"key": i["key"], "name": i["name"], "status": "waiting", "error": None}
                for i in picked
            ],
        }
        script = Script(self._hass, sequence, "PropSense run once", DOMAIN)
        self._entry.async_create_background_task(
            self._hass,
            self._work(script, picked, by, delay, context, self._run, self._stop),
            "propsense run once",
        )
        return self.status()

    @callback
    def stop(self) -> None:
        """Finish the item in progress, then run no more."""
        self._stop.set()

    async def _work(
        self,
        script: Script,
        items: list[dict[str, Any]],
        by: str,
        delay: float,
        context: Context,
        run: dict[str, Any],
        stop: asyncio.Event,
    ) -> None:
        try:
            for index, item in enumerate(items):
                if index and delay and not stop.is_set():
                    try:
                        await asyncio.wait_for(stop.wait(), delay)
                    except TimeoutError:
                        pass
                if stop.is_set():
                    break
                row = run["items"][index]
                row["status"] = "running"
                try:
                    await script.async_run(_variables(item, by), context)
                except Exception as err:  # one failing item must not stop the others
                    _LOGGER.warning("PropSense run once failed for %s: %s", item["key"], err)
                    row["status"], row["error"] = "failed", str(err) or type(err).__name__
                else:
                    row["status"] = "done"
        finally:
            for row in run["items"]:
                if row["status"] in ("waiting", "running"):
                    row["status"] = "not run" if row["status"] == "waiting" else "interrupted"
            complete = all(r["status"] in ("done", "failed") for r in run["items"])
            run["state"] = "finished" if complete else "stopped"
