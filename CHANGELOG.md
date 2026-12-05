# Changelog

PropSense uses semantic-style versions (`0.MINOR.PATCH`), and every version listed here was published as a [GitHub release](https://github.com/tmeuze/ha-propsense/releases) with a matching tag. Dates are the release dates.

Entries up to 0.12.0 were revised on 2026-12-05 to the [conformIT changelog standard](https://github.com/almadon/conformIT/blob/main/docs/changelog-and-versioning.md). Their types, references and some wording were added afterwards from pull requests and commits. Where the record does not say why a change was made, the entry says so.

## Unreleased

### Breaking changes

**Since 0.8.2**

- **Changed (breaking)**: There is no default Metrics URL. Set your own in Settings, or nothing is sent. See [0.8.2](#082---2026-10-26).

### Changes

- **Changed**: The development build tool esbuild moved from 0.25.12 to 0.28.2, proposed by Dependabot's weekly update, which did not mark it as a security fix. It is used only to build the panel and is not a runtime dependency. ([#17](https://github.com/tmeuze/ha-propsense/pull/17), `927989f`)

## 0.12.0 - 2026-12-01

- **Added**: A **Run once** tab that runs actions on a chosen set of devices or entities, one at a time, with an optional delay. A standing rule is the wrong tool for a one-time job. ([#19](https://github.com/tmeuze/ha-propsense/pull/19), `cf5704b`)
- **Added**: A **Device also has integration** filter, so Exclude can skip devices another integration already tracks. ([#19](https://github.com/tmeuze/ha-propsense/pull/19), `cf5704b`)
- **Fixed**: The rule editor's device, entity, capability, integration, manufacturer and model pickers listed everything even after a domain was chosen. They now narrow to it. ([#18](https://github.com/tmeuze/ha-propsense/pull/18), `c99c43d`)
- **Added**: Text size, high contrast and reduce motion options on the Settings tab, to meet the shared accessibility standard. ([#16](https://github.com/tmeuze/ha-propsense/pull/16), `50d2158`)
- **Fixed**: Rule buttons, the editor and the tabs ran off a 320 pixel screen. They now wrap. ([#16](https://github.com/tmeuze/ha-propsense/pull/16), `50d2158`)
- **Changed**: Error messages end with a next step and offer **Try again**, and wording such as "dormant" became "paused", so people know what to do. ([#15](https://github.com/tmeuze/ha-propsense/pull/15), `73d7fbe`) ([#16](https://github.com/tmeuze/ha-propsense/pull/16), `50d2158`)
- **Docs**: The README was shortened and reordered, and the long reference moved to `docs/`, to follow the shared documentation standard. ([#15](https://github.com/tmeuze/ha-propsense/pull/15), `73d7fbe`) ([#16](https://github.com/tmeuze/ha-propsense/pull/16), `50d2158`)
- **Added**: Dependabot waits for releases to age before proposing them, following the shared dependency policy. ([#16](https://github.com/tmeuze/ha-propsense/pull/16), `50d2158`)

## 0.11.0 - 2026-11-17

- **Changed**: The Rules tab groups rules into collapsible sections by what they do, with search, filter chips, an icon for each action and a colour accent. This followed a request to spruce up the interface. ([#14](https://github.com/tmeuze/ha-propsense/pull/14), `5219e68`)
- **Added**: **Duplicate** on each rule, numbered action cards and a row of buttons to add actions. The reason beyond ease of editing was not recorded. ([#14](https://github.com/tmeuze/ha-propsense/pull/14), `5219e68`)

## 0.10.0 - 2026-11-12

- **Added**: **Show on a dashboard** action, a live `custom:propsense` dashboard strategy and audiences, so guest and kiosk dashboards follow the rules and cannot drift. Audiences are not access control. ([#13](https://github.com/tmeuze/ha-propsense/pull/13), `2d091d5`)
- **Added**: The `propsense/dashboard/resolve` websocket command, which the strategy needs because it runs in any viewer's browser. ([#13](https://github.com/tmeuze/ha-propsense/pull/13), `2d091d5`)
- **Fixed**: A Home Assistant deprecation warning about iterating the device registry. ([#13](https://github.com/tmeuze/ha-propsense/pull/13), `2d091d5`)

## 0.9.0 - 2026-11-12 (reconstructed from git history)

This version was released without a changelog section.

- **Added**: **Apply a label**, so rules can tag entities from their metadata and feed other rules. ([#12](https://github.com/tmeuze/ha-propsense/pull/12), `0685ec8`)
- **Added**: **Give a voice alias**, which keeps an alias on the selected entities. The reason was not recorded in the pull request. ([#12](https://github.com/tmeuze/ha-propsense/pull/12), `0685ec8`)
- **Added**: **Flag in Repairs**, a hygiene check that lists entities without changing them. ([#12](https://github.com/tmeuze/ha-propsense/pull/12), `0685ec8`)
- **Added**: **Run actions when an entity enters or leaves**, because Home Assistant has no trigger for a label being added. ([#12](https://github.com/tmeuze/ha-propsense/pull/12), `0685ec8`)
- **Added**: A loop breaker that pauses applying when rules keep undoing each other. ([#12](https://github.com/tmeuze/ha-propsense/pull/12), `0685ec8`)

## 0.8.2 - 2026-10-26

### Breaking changes

- **Changed (breaking)**: There is no default Metrics URL any more. Anyone relying on a saved default must set their own in Settings. Saved copies of the old defaults are cleared, and a URL you typed yourself is not touched. ([#11](https://github.com/tmeuze/ha-propsense/pull/11), `d19d6c6`)

### Changes

- **Fixed**: Earlier defaults pointed at one installation's own infrastructure, which is wrong for a public project. ([#11](https://github.com/tmeuze/ha-propsense/pull/11), `d19d6c6`)
- **Changed**: Examples and test fixtures no longer use personal names. ([#11](https://github.com/tmeuze/ha-propsense/pull/11), `d19d6c6`)

## 0.8.1 - 2026-10-26

Correction, 2026-12-05: the earlier entry mentioned only certificate checking and left out what this version changed.

- **Changed**: The default Metrics URL was replaced, and installs that still had the previous default were moved to the new one. The new default was also specific to one installation, and 0.8.2 removed it. The reason for the replacement was not recorded. ([#10](https://github.com/tmeuze/ha-propsense/pull/10), `1467d6b`)
- **Docs**: Certificate checking is unchanged: an HTTPS endpoint's certificate must be trusted by the Home Assistant machine. ([#10](https://github.com/tmeuze/ha-propsense/pull/10), `1467d6b`)

## 0.8.0 - 2026-10-26

- **Added**: Selection by current state and by conditions on the state or an attribute, such as `attr:battery_level <= 15`. Rules re-run only when a state change alters what they select, to avoid work on every change. ([#9](https://github.com/tmeuze/ha-propsense/pull/9), `9576bb3`)
- **Added**: A condition editor, and state in Explain. The reason was not recorded. ([#9](https://github.com/tmeuze/ha-propsense/pull/9), `9576bb3`)

## 0.7.0 - 2026-10-26

Correction, 2026-12-05: an earlier edit of this entry said there was no default Metrics URL. This version did ship with one, removed in 0.8.2.

- **Added**: An opt-in action that sends the numeric history of selected entities to one metrics endpoint in the InfluxDB line protocol, with no YAML. Nothing is sent until sending data is allowed. ([#8](https://github.com/tmeuze/ha-propsense/pull/8), `897da81`)
- **Changed**: Actions can set their own entity limit, which the metrics action needs. ([#8](https://github.com/tmeuze/ha-propsense/pull/8), `897da81`)
- **Changed**: The Status page shows readable target names. The reason was not recorded. ([#8](https://github.com/tmeuze/ha-propsense/pull/8), `897da81`)

## 0.6.0 - 2026-10-25

- **Added**: Selection by integration, manufacturer, model, entity category, name pattern and label name pattern, so fewer rules need a label. ([#7](https://github.com/tmeuze/ha-propsense/pull/7), `06b8bc3`)

## 0.5.0 - 2026-10-25

- **Added**: Auto-off timers that survive restarts, and time, sunrise and sunset schedules, for switching outlets and lights. The pull request records no further reason. ([#6](https://github.com/tmeuze/ha-propsense/pull/6), `e7857ef`)
- **Added**: Rule templates, a schedule editor and timer status in the panel. The reason was not recorded. ([#6](https://github.com/tmeuze/ha-propsense/pull/6), `e7857ef`)
- **Added**: Start, stop and status hooks in the extension API. The reason was not recorded. ([#6](https://github.com/tmeuze/ha-propsense/pull/6), `e7857ef`)

## 0.4.0 - 2026-10-23

- **Added**: Capabilities for covers, fans and climate entities, which until then existed only for lights. The reason was not recorded. ([#5](https://github.com/tmeuze/ha-propsense/pull/5), `5b197e2`)

## 0.3.0 - 2026-10-23

- **Added**: An action that keeps a group helper's members equal to a rule, with the rules as the single source of truth. The reason for adding it was not recorded. ([#4](https://github.com/tmeuze/ha-propsense/pull/4), `e307f09`)
- **Added**: A light capabilities filter, and validation hooks in the extension API, which the group action uses. ([#4](https://github.com/tmeuze/ha-propsense/pull/4), `e307f09`)

## 0.2.0 - 2026-10-21

- **Added**: The administrator sidebar panel and the websocket API behind it, as the main way to manage rules. ([#3](https://github.com/tmeuze/ha-propsense/pull/3), `31e3730`)
- **Added**: An extension API so other integrations can register actions, off by default for third parties. ([#2](https://github.com/tmeuze/ha-propsense/pull/2), `28e7ae6`)
- **Changed**: Rules hold a list of actions and moved to PropSense's own storage, migrated automatically, to support more than exposure. ([#2](https://github.com/tmeuze/ha-propsense/pull/2), `28e7ae6`)

## 0.1.0 - 2026-10-21

- **Added**: The rules engine and the action that exposes selected entities to voice assistants, with blocked domains, a size limit and dry run, so exposure follows labels instead of boxes ticked by hand. This is the first version. (commit [`0d7b65b`](https://github.com/tmeuze/ha-propsense/commit/0d7b65b))
- **Docs**: README, licence, CI and the plan for the full integration. ([#1](https://github.com/tmeuze/ha-propsense/pull/1), `355f9f2`)
