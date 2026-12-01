"""PropSense: rules from labels, floors, areas and groups.

Version 0.1 ships one action, exposing entities to voice assistants, driven
by rules you manage in the UI. The engine (``engine.py``) is pure policy and
actions are applied by ``manager.py``, so further actions can be added
without touching the rules model.
"""
from __future__ import annotations

import voluptuous as vol

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import (
    HomeAssistant,
    ServiceCall,
    ServiceResponse,
    SupportsResponse,
)
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers.typing import ConfigType
from homeassistant.setup import async_setup_component

from .actions import ExposeAction
from .api import async_get_registry
from .group_action import GroupMembersAction
from .alias_action import AliasAction
from .dashboard_action import DashboardAction
from .flag_action import FlagAction
from .label_action import ApplyLabelAction
from .metrics_action import MetricsAction
from .run_action import RunActionsAction
from .run_once import RunOnce
from .schedule_action import ScheduleAction
from .const import DOMAIN
from .panel import async_register_panel, async_remove_panel
from .websocket_api import async_register_commands
from .manager import ExposureManager

PLATFORMS = [Platform.SENSOR]

type PropSenseConfigEntry = ConfigEntry[ExposureManager]

SERVICE_RESYNC = "resync"
SERVICE_PREVIEW = "preview"

_RESYNC_SCHEMA = vol.Schema({vol.Optional("dry_run", default=False): bool})


def _manager(hass: HomeAssistant) -> ExposureManager:
    entries = hass.config_entries.async_loaded_entries(DOMAIN)
    if not entries:
        raise ServiceValidationError("PropSense is not set up")
    return entries[0].runtime_data


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Create the action registry and register the built-in action.

    This runs before any config entry, so other integrations can register
    action types as soon as they load.
    """
    registry = async_get_registry(hass)
    registry.register(ExposeAction(hass), builtin=True)
    registry.register(GroupMembersAction(hass), builtin=True)
    registry.register(ScheduleAction(hass), builtin=True)
    registry.register(MetricsAction(hass), builtin=True)
    registry.register(ApplyLabelAction(hass), builtin=True)
    registry.register(AliasAction(hass), builtin=True)
    registry.register(FlagAction(hass), builtin=True)
    registry.register(RunActionsAction(hass), builtin=True)
    registry.register(DashboardAction(hass), builtin=True)
    async_register_commands(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: PropSenseConfigEntry) -> bool:
    # Assistant exposure is stored by the core "homeassistant" integration.
    # It is always loaded in a running install, but do not depend on boot order.
    await async_setup_component(hass, "homeassistant", {})

    manager = ExposureManager(hass, entry)
    entry.runtime_data = manager
    manager.run_once = RunOnce(hass, entry)

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    await manager.async_start()

    await async_register_panel(hass)

    if not hass.services.has_service(DOMAIN, SERVICE_RESYNC):

        async def _resync(call: ServiceCall) -> None:
            await _manager(hass).async_apply(dry_run=call.data["dry_run"])

        async def _preview(call: ServiceCall) -> ServiceResponse:
            result = await _manager(hass).async_apply(dry_run=True)
            return result.to_dict()

        hass.services.async_register(
            DOMAIN, SERVICE_RESYNC, _resync, schema=_RESYNC_SCHEMA
        )
        hass.services.async_register(
            DOMAIN,
            SERVICE_PREVIEW,
            _preview,
            supports_response=SupportsResponse.ONLY,
        )
    return True


async def async_unload_entry(hass: HomeAssistant, entry: PropSenseConfigEntry) -> bool:
    await entry.runtime_data.async_stop()
    unloaded = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unloaded and not hass.config_entries.async_loaded_entries(DOMAIN):
        hass.services.async_remove(DOMAIN, SERVICE_RESYNC)
        hass.services.async_remove(DOMAIN, SERVICE_PREVIEW)
        async_remove_panel(hass)
    return unloaded
