import { LitElement, html, css, nothing } from "lit";

const SELECTOR_FIELDS = [
  ["labels", "Labels"],
  ["areas", "Areas"],
  ["floors", "Floors"],
  ["domains", "Domains"],
  ["devices", "Devices"],
  ["entities", "Entities"],
  ["groups", "Groups"],
  ["capabilities", "Capabilities"],
  ["integrations", "Integrations"],
  ["device_integrations", "Device also has integration"],
  ["manufacturers", "Manufacturers"],
  ["models", "Models"],
  ["entity_categories", "Entity categories"],
  ["name_patterns", "Name or entity id patterns"],
  ["label_patterns", "Label name patterns"],
  ["states", "Current state"],
  ["conditions", "Conditions on state or attributes"],
];
// How actions are grouped on the Rules tab. A rule can carry several actions; it is listed
// under the category of its first action, and the filter chips match any of its actions.
const CATEGORIES = [
  ["voice", "Voice and assistants", "mdi:microphone"],
  ["groups", "Groups and tags", "mdi:tag-multiple"],
  ["time", "Timers and schedules", "mdi:clock-outline"],
  ["dashboards", "Dashboards", "mdi:view-dashboard"],
  ["data", "Data export", "mdi:chart-line"],
  ["automation", "Automation and checks", "mdi:robot-outline"],
  ["other", "Other", "mdi:puzzle-outline"],
];
const ACTION_META = {
  expose: ["voice", "mdi:microphone", "Expose"],
  aliases: ["voice", "mdi:account-voice", "Alias"],
  group: ["groups", "mdi:group", "Group"],
  label: ["groups", "mdi:label", "Label"],
  schedule: ["time", "mdi:clock-outline", "Schedule"],
  dashboard: ["dashboards", "mdi:view-dashboard", "Dashboard"],
  metrics: ["data", "mdi:chart-line", "Metrics"],
  run: ["automation", "mdi:play-circle-outline", "Run"],
  flag: ["automation", "mdi:flag", "Flag"],
};
const metaOf = (type) => ACTION_META[type] || ["other", "mdi:puzzle-outline", type];
const categoryOf = (rule) => metaOf(rule.actions?.[0]?.type)[0];
function loadCollapsed() {
  try {
    return JSON.parse(localStorage.getItem("propsense.collapsed") || "[]");
  } catch (_) {
    return [];
  }
}
function saveCollapsed(list) {
  try {
    localStorage.setItem("propsense.collapsed", JSON.stringify(list));
  } catch (_) {
    /* storage unavailable: the choice just is not remembered */
  }
}
// Display options are kept per browser. With nothing saved, motion follows the system setting.
const TEXT_SIZES = [
  ["small", "Small", 0.9],
  ["default", "Default", 1],
  ["large", "Large", 1.15],
  ["largest", "Largest", 1.3],
];
function loadDisplay() {
  try {
    return { size: "default", contrast: false, ...JSON.parse(localStorage.getItem("propsense.display") || "{}") };
  } catch (_) {
    return { size: "default", contrast: false };
  }
}
function saveDisplay(value) {
  try {
    localStorage.setItem("propsense.display", JSON.stringify(value));
  } catch (_) {
    /* storage unavailable: the choice just is not remembered */
  }
}
const systemReducesMotion = () => !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const NEXT_STEP = " Reload the page and try again. If it keeps happening, look in Settings, System, Logs.";
const STATE_FIELDS = ["states", "conditions"];
const STATE_OPTIONS = ["on", "off", "unavailable", "unknown", "open", "closed", "home", "not_home", "locked", "unlocked", "playing", "idle", "paused"];
const OPS = [
  ["<", "is below"], ["<=", "is at most"], [">", "is above"], [">=", "is at least"],
  ["=", "is"], ["!=", "is not"], ["between", "is between"],
];
function parseCond(text) {
  const [src = "state", op = "<", ...rest] = String(text).trim().split(/\s+/);
  const source = src === "state" ? "state" : "attr";
  const attr = src.startsWith("attr:") ? src.slice(5) : "";
  if (op === "between") return { source, attr, op, a: rest[0] || "", b: rest[1] || "" };
  return { source, attr, op, a: rest.join(" "), b: "" };
}
const condComplete = (c) =>
  (c.source === "state" || c.attr.trim()) && String(c.a).trim() && (c.op !== "between" || String(c.b).trim());
const condText = (c) =>
  `${c.source === "state" ? "state" : `attr:${c.attr.trim()}`} ${c.op} ${c.op === "between" ? `${String(c.a).trim()} ${String(c.b).trim()}` : String(c.a).trim()}`;
// Shown under "More filters" so the common ones stay uncluttered.
const ADVANCED_FIELDS = [
  "integrations", "device_integrations", "manufacturers", "models", "entity_categories", "name_patterns", "label_patterns",
];
const FIELD_HELP = {
  device_integrations: "Matches every entity on a device that has an entity from one of these integrations. Under Exclude, it leaves out devices another integration already tracks.",
  integrations: "Where the entity comes from, for example hue or zha.",
  manufacturers: "Of the entity's device. Wildcards work: IKEA*.",
  models: "Of the entity's device. Wildcards work.",
  entity_categories: "Primary entities are the ones with no category. Config and diagnostic entities are the extras integrations add.",
  name_patterns: "Matches the entity id or its name, ignoring case. Use * for any text and ? for one character, for example switch.*_plug or *outlet*.",
  label_patterns: "Matches label names, ignoring case, for example Expose: * for every label that starts that way.",
  states: "The entity's state right now, for example on or unavailable. Any of the values will do.",
  conditions: "Matches if any of these hold. The rule re-checks whenever an entity's state changes across a condition.",
};
const CATEGORY_OPTIONS = [
  { value: "primary", label: "Primary (no category)" },
  { value: "config", label: "Config" },
  { value: "diagnostic", label: "Diagnostic" },
];
const CAPABILITY_OPTIONS = [
  { value: "onoff", domain: "light", label: "Light: on/off only" },
  { value: "brightness", domain: "light", label: "Light: brightness" },
  { value: "color_temp", domain: "light", label: "Light: white temperature" },
  { value: "color", domain: "light", label: "Light: color" },
  { value: "white", domain: "light", label: "Light: white channel" },
  { value: "position", domain: "cover", label: "Cover: set position" },
  { value: "tilt", domain: "cover", label: "Cover: set tilt" },
  { value: "speed", domain: "fan", label: "Fan: speed" },
  { value: "oscillate", domain: "fan", label: "Fan: oscillate" },
  { value: "direction", domain: "fan", label: "Fan: direction" },
  { value: "preset", domain: "fan", label: "Fan: preset modes" },
  { value: "heat", domain: "climate", label: "Climate: heat" },
  { value: "cool", domain: "climate", label: "Climate: cool" },
  { value: "heat_cool", domain: "climate", label: "Climate: heat/cool" },
  { value: "auto", domain: "climate", label: "Climate: auto" },
  { value: "dry", domain: "climate", label: "Climate: dry" },
  { value: "fan_only", domain: "climate", label: "Climate: fan only" },
  { value: "target_temp", domain: "climate", label: "Climate: target temperature" },
];
// The engine also matches device classes; the editor keeps them untouched.
const KEEP_FIELDS = ["device_classes"];
const TOKENS_PER_ENTITY = 26;
const TABS = [
  ["rules", "Rules"],
  ["runonce", "Run once"],
  ["status", "Status"],
  ["explain", "Explain"],
  ["settings", "Settings"],
];

const DUR = (hours, minutes = 0) => ({ hours, minutes, seconds: 0 });
const TEMPLATES = [
  {
    id: "auto_off",
    title: "Auto-off timer",
    text: "Turn outlets off after they have been on for a while. Survives restarts and respects manual switching.",
    make: () => ({
      name: "Auto-off outlets",
      include: { domains: ["switch"] },
      actions: [{ type: "schedule", config: { trigger: "state_for", state: "on", do: "turn_off", duration: DUR(3) } }],
    }),
  },
  {
    id: "sunset_on",
    title: "Lights on at sunset",
    text: "Turn lights on at sunset, with an optional offset.",
    make: () => ({
      name: "Lights on at sunset",
      include: { domains: ["light"] },
      actions: [{ type: "schedule", config: { trigger: "sun", event: "sunset", offset_minutes: 0, do: "turn_on", catch_up_minutes: 30 } }],
    }),
  },
  {
    id: "night_off",
    title: "Lights off at night",
    text: "Turn lights off at a set time of day.",
    make: () => ({
      name: "Lights off at night",
      include: { domains: ["light"] },
      actions: [{ type: "schedule", config: { trigger: "time", at: "23:00:00", do: "turn_off", catch_up_minutes: 0 } }],
    }),
  },
  {
    id: "expose",
    title: "Expose to a voice assistant",
    text: "Let Assist, Alexa or Google see the entities with a label.",
    make: () => ({
      name: "Voice assistant exposure",
      include: {},
      actions: [{ type: "expose", config: { assistants: ["conversation"] } }],
    }),
  },
  {
    id: "group",
    title: "Keep a group in sync",
    text: "Fill a group with the entities a rule selects, for example every light with white temperature.",
    make: () => ({
      name: "Dynamic group",
      include: {},
      actions: [{ type: "group", config: { create_name: "", group_type: "light" } }],
    }),
  },
  {
    id: "metrics",
    title: "Ship numeric history",
    text: "Send the numeric history of entities (by label, integration, name…) to your metrics endpoint. Needs the permission in Settings.",
    make: () => ({
      name: "Ship metrics",
      include: {},
      actions: [{ type: "metrics", config: { min_interval_seconds: 60, include_booleans: false, tag_area: true, tag_device_class: true, tag_unit: true, max_entities: 200 } }],
    }),
  },
  {
    id: "label",
    title: "Apply a label automatically",
    text: "Tag entities from their metadata, for example every battery below 20% gets “Needs battery”.",
    make: () => ({
      name: "Auto label",
      include: { conditions: ["attr:battery_level < 20"] },
      actions: [{ type: "label", config: { name: "Needs battery" } }],
    }),
  },
  {
    id: "aliases",
    title: "Give a voice alias",
    text: "Selected entities also answer to an extra name in Assist, Alexa or Google.",
    make: () => ({ name: "Voice alias", include: {}, actions: [{ type: "aliases", config: { aliases: [] } }] }),
  },
  {
    id: "flag",
    title: "Flag in Repairs (hygiene check)",
    text: "List entities that match in Home Assistant's Repairs, for example lights with no label.",
    make: () => ({
      name: "Hygiene check",
      include: { domains: ["light"] },
      exclude: { label_patterns: ["*"] },
      actions: [{ type: "flag", config: { title: "Lights without a label" } }],
    }),
  },
  {
    id: "dashboard",
    title: "Show on a dashboard",
    text: "Build a dashboard section from a rule, for example the lights a guest or wall tablet may see. Dashboards stay in sync with the rule.",
    make: () => ({
      name: "Guest lights",
      include: { domains: ["light"] },
      actions: [{ type: "dashboard", config: { dashboard: "guest", title: "Lights", group_by: "area", audience: ["non-admins"] } }],
    }),
  },
  {
    id: "run",
    title: "Run actions when something enters",
    text: "Notify or call a service when an entity starts matching, for example when it gets a label. Entities that already match when you add the rule do not fire it.",
    make: () => ({ name: "On enter", include: {}, actions: [{ type: "run", config: { on_enter: [], on_leave: [], max_per_run: 20 } }] }),
  },
  { id: "blank", title: "Start from scratch", text: "An empty rule.", make: () => ({}) },
];

const emptySelector = () =>
  Object.fromEntries([...SELECTOR_FIELDS.map(([k]) => k), ...KEEP_FIELDS].map((k) => [k, []]));

const newRule = () => ({
  name: "",
  enabled: true,
  include: emptySelector(),
  exclude: emptySelector(),
  actions: [{ type: "expose", config: { assistants: ["conversation"] } }],
});

const isEmptySel = (sel) => !Object.values(sel || {}).some((v) => v && v.length);

// Home Assistant lazy-loads its pickers; make sure they exist before we use them.
async function loadHaComponents() {
  try {
    if (customElements.get("ha-selector") && customElements.get("ha-form")) return;
    const helpers = await window.loadCardHelpers?.();
    const card = await helpers?.createCardElement({ type: "entities", entities: [] });
    await card?.constructor?.getConfigElement?.();
  } catch (_) {
    /* fall through: components may already be available */
  }
}

class PropSensePanel extends LitElement {
  static properties = {
    hass: { attribute: false },
    narrow: { type: Boolean },
    panel: { attribute: false },
    _tab: { state: true },
    _data: { state: true },
    _error: { state: true },
    _busy: { state: true },
    _editing: { state: true },
    _preview: { state: true },
    _applyResult: { state: true },
    _explain: { state: true },
    _explainEntity: { state: true },
    _settingsDraft: { state: true },
    _showAll: { state: true },
    _choosing: { state: true },
    _toastMsg: { state: true },
    _filter: { state: true },
    _query: { state: true },
    _collapsed: { state: true },
    _display: { state: true },
    _once: { state: true },
    _onceRun: { state: true },
  };

  constructor() {
    super();
    this._tab = "rules";
    this._filter = "all";
    this._query = "";
    this._collapsed = loadCollapsed();
    this._display = loadDisplay();
    this._once = {
      include: emptySelector(), exclude: emptySelector(), by: "device",
      actions: [], delay: 0, matches: null, unticked: [], problem: "",
    };
    this._onceRun = null;
    this._data = null;
    this._error = "";
    this._busy = false;
    this._editing = null;
    this._preview = null;
    this._applyResult = null;
    this._explain = null;
    this._explainEntity = "";
    this._settingsDraft = null;
    this._showAll = false;
    this._choosing = false;
    this._toastMsg = "";
    this._previewTimer = null;
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearTimeout(this._pollTimer);
    clearTimeout(this._matchTimer);
  }

  async connectedCallback() {
    super.connectedCallback();
    await loadHaComponents();
    await Promise.all([this._load(), this._loadNames()]);
  }

  // ------------------------------------------------------------------ data

  _ws(msg) {
    return this.hass.callWS(msg);
  }

  async _load() {
    try {
      this._data = await this._ws({ type: "propsense/overview" });
      this._settingsDraft = { ...this._data.settings };
      this._error = "";
    } catch (err) {
      this._error = `PropSense could not load: ${err.message || String(err)}.${NEXT_STEP}`;
    }
  }

  _toast(msg) {
    this._toastMsg = msg;
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => (this._toastMsg = ""), 3500);
  }

  _rel(iso) {
    const ms = new Date(iso).getTime() - Date.now();
    const abs = Math.abs(ms);
    const mins = Math.round(abs / 60000);
    const text = mins >= 60 ? `${Math.floor(mins / 60)} h ${mins % 60} min` : `${mins} min`;
    return ms >= 0 ? `in ${text}` : `${text} ago (waiting)`;
  }

  async _run(fn) {
    this._busy = true;
    try {
      await fn();
      this._error = "";
    } catch (err) {
      this._error = `That did not work: ${err.message || String(err)}.${NEXT_STEP}`;
    } finally {
      this._busy = false;
    }
  }

  // ---------------------------------------------------------------- names

  // The frontend only fills hass.labels/areas/floors once something subscribes,
  // so fetch the registries ourselves for display names.
  async _loadNames() {
    this._names = { labels: {}, areas: {}, floors: {} };
    const calls = [
      ["labels", "config/label_registry/list", "label_id"],
      ["areas", "config/area_registry/list", "area_id"],
      ["floors", "config/floor_registry/list", "floor_id"],
    ];
    await Promise.all(
      calls.map(async ([key, type, idKey]) => {
        try {
          for (const item of await this._ws({ type })) this._names[key][item[idKey]] = item.name;
        } catch (_) {
          /* fall back to ids */
        }
      })
    );
    this.requestUpdate();
  }

  _labelName(id) {
    return this._names?.labels?.[id] ?? this.hass.labels?.[id]?.name ?? id;
  }
  _areaName(id) {
    return this._names?.areas?.[id] ?? this.hass.areas?.[id]?.name ?? id;
  }
  _floorName(id) {
    return this._names?.floors?.[id] ?? this.hass.floors?.[id]?.name ?? id;
  }
  _deviceName(id) {
    const d = this.hass.devices?.[id];
    return d?.name_by_user || d?.name || id;
  }
  _entityName(id) {
    return this.hass.states?.[id]?.attributes?.friendly_name || id;
  }
  _valueName(field, v) {
    switch (field) {
      case "labels":
        return this._labelName(v);
      case "areas":
        return this._areaName(v);
      case "floors":
        return this._floorName(v);
      case "devices":
        return this._deviceName(v);
      case "capabilities":
        return CAPABILITY_OPTIONS.find((o) => o.value === v)?.label ?? v;
      case "entities":
      case "groups":
        return this._entityName(v);
      default:
        return v;
    }
  }
  _targetName(type, target) {
    const a = this._data?.assistants?.find((x) => x.value === target);
    return type === "expose" && a ? a.label : target;
  }
  _typeName(type) {
    return this._data?.actions?.find((a) => a.type === type)?.name || type;
  }

  _summarise(sel) {
    const parts = SELECTOR_FIELDS.filter(([k]) => sel?.[k]?.length).map(
      ([k, label]) => `${label}: ${sel[k].map((v) => this._valueName(k, v)).join(", ")}`
    );
    return parts.length ? parts.join(" · ") : "";
  }

  // ----------------------------------------------------------------- rules

  _countFor(rule) {
    const n = this._data?.last?.rules?.[rule.name];
    return n === undefined ? "–" : n;
  }

  async _toggle(rule) {
    await this._run(async () => {
      await this._ws({
        type: "propsense/rule/save",
        rule: { ...rule, enabled: !rule.enabled },
      });
      await this._applyAfterChange();
      this._toast(rule.enabled ? `Disabled “${rule.name}”` : `Enabled “${rule.name}”`);
    });
  }

  async _delete(rule) {
    if (!confirm(`Delete the rule "${rule.name}"?`)) return;
    await this._run(async () => {
      await this._ws({ type: "propsense/rule/delete", rule_id: rule.id });
      await this._applyAfterChange();
    });
  }

  async _applyAfterChange() {
    // Saving a rule applies it (unless dry run is on) so the panel shows the truth.
    await this._ws({ type: "propsense/apply", dry_run: false });
    await this._load();
  }

  _edit(rule) {
    this._choosing = false;
    this._condDrafts = null;
    this._editing = { ...newRule(), ...JSON.parse(JSON.stringify(rule || newRule())) };
    for (const key of ["include", "exclude"]) {
      this._editing[key] = { ...emptySelector(), ...this._editing[key] };
    }
    this._preview = null;
    this._showAll = false;
    this._schedulePreview();
  }

  _setEditing(patch) {
    this._editing = { ...this._editing, ...patch };
    this._schedulePreview();
  }

  // The filter widgets edit whichever form is on screen: a rule, or Run once.
  _form() {
    return this._tab === "runonce" ? this._once : this._editing;
  }

  _setSelector(which, field, value) {
    const patch = { [which]: { ...this._form()[which], [field]: value || [] } };
    if (this._tab === "runonce") this._setOnce(patch, true);
    else this._setEditing(patch);
  }

  _schedulePreview() {
    clearTimeout(this._previewTimer);
    this._previewTimer = setTimeout(() => this._runPreview(), 400);
  }

  async _runPreview() {
    if (!this._editing) return;
    const rule = this._cleanRule();
    if (!rule.name) rule.name = "(draft)";
    try {
      this._preview = await this._ws({ type: "propsense/preview", rule });
    } catch (err) {
      this._preview = { error: err.message || String(err) };
    }
  }

  _cleanRule() {
    const { id, name, enabled, include, exclude, actions } = this._editing;
    return {
      ...(id ? { id } : {}),
      name: (name || "").trim(),
      enabled,
      include,
      exclude,
      actions,
    };
  }

  async _save() {
    const rule = this._cleanRule();
    if (!rule.name) {
      this._error = "Give the rule a name.";
      return;
    }
    await this._run(async () => {
      await this._ws({ type: "propsense/rule/save", rule });
      this._editing = null;
      await this._applyAfterChange();
      this._toast(`Saved “${rule.name}”`);
    });
  }

  _addAction(requested) {
    const type =
      typeof requested === "string"
        ? requested
        : this._data.actions.find((a) => a.available)?.type || this._data.actions[0].type;
    const defaults = this._defaultConfig(type);
    this._setEditing({
      actions: [...this._editing.actions, { type, config: defaults }],
    });
  }

  _defaultConfig(type) {
    const schema = this._data.actions.find((a) => a.type === type)?.schema || [];
    return Object.fromEntries(
      schema.filter((f) => f.default !== undefined).map((f) => [f.name, f.default])
    );
  }

  _setAction(i, patch) {
    const actions = this._editing.actions.map((a, j) => (i === j ? { ...a, ...patch } : a));
    this._setEditing({ actions });
  }

  _removeAction(i) {
    this._setEditing({ actions: this._editing.actions.filter((_, j) => j !== i) });
  }

  // ------------------------------------------------------------ run once

  _openTab(id) {
    this._tab = id;
    if (id === "runonce") {
      this._pollRun();
      this._scheduleMatches();
    }
  }

  _setOnce(patch, selectionChanged = false) {
    // A changed selection clears the list: nothing can run until it is reviewed again.
    this._once = { ...this._once, ...patch, ...(selectionChanged ? { matches: null, unticked: [] } : {}) };
    if (selectionChanged) this._scheduleMatches();
  }

  _scheduleMatches() {
    clearTimeout(this._matchTimer);
    this._matchTimer = setTimeout(() => this._loadMatches(), 400);
  }

  async _loadMatches() {
    const { include, exclude, by } = this._once;
    const asked = JSON.stringify([include, exclude, by]);
    let patch;
    try {
      patch = { matches: await this._ws({ type: "propsense/runonce/matches", include, exclude, by }), problem: "" };
    } catch (err) {
      patch = { matches: null, problem: `Could not list matches: ${err.message || String(err)}. Check the filters.` };
    }
    // Ignore an answer to a selection that has since changed.
    const now = this._once;
    if (asked === JSON.stringify([now.include, now.exclude, now.by])) this._once = { ...now, ...patch };
  }

  _ticked() {
    return (this._once.matches?.items || []).filter((i) => !this._once.unticked.includes(i.key));
  }

  _tick(key, on) {
    const rest = this._once.unticked.filter((k) => k !== key);
    this._setOnce({ unticked: on ? rest : [...rest, key] });
  }

  async _pollRun() {
    clearTimeout(this._pollTimer);
    try {
      this._onceRun = (await this._ws({ type: "propsense/runonce/status" })).run;
    } catch (_) {
      return; // the integration is reloading; opening the tab again asks again
    }
    if (this._onceRun?.state === "running") this._pollTimer = setTimeout(() => this._pollRun(), 1000);
  }

  async _startOnce() {
    const { include, exclude, by, actions, delay } = this._once;
    const keys = this._ticked().map((i) => i.key);
    const noun = by === "device" ? (keys.length === 1 ? "device" : "devices") : keys.length === 1 ? "entity" : "entities";
    if (!confirm(`Run these actions on ${keys.length} ${noun}? They run for real and cannot be undone from here.`)) return;
    await this._run(async () => {
      const result = await this._ws({ type: "propsense/runonce/start", include, exclude, by, keys, actions, delay });
      this._onceRun = result.run;
      this._pollRun();
    });
  }

  async _stopOnce() {
    await this._run(async () => {
      await this._ws({ type: "propsense/runonce/stop" });
      await this._pollRun();
    });
  }

  _renderRunOnce() {
    const o = this._once;
    const run = this._onceRun;
    const running = run?.state === "running";
    const items = o.matches?.items || [];
    const ticked = this._ticked();
    const skipped = Object.entries(o.matches?.skipped || {});
    const unit = o.by === "device" ? "devices" : "entities";
    const dryRun = this._data.settings.dry_run;
    return html`
      <h2>Run once</h2>
      <p class="muted">Pick devices or entities, check the list, then run actions on each one, one at a time. Nothing is saved as a rule, and nothing runs until you confirm.</p>
      ${run ? this._renderOnceRun(run) : nothing}
      <ha-card class="pad">
        <h3>1 · What should it run on?</h3>
        <div class="field">
          <div class="label">Run once for each</div>
          <div class="chips" role="group" aria-label="Run once for each">
            ${[["device", "Device"], ["entity", "Entity"]].map(([id, label]) => html`<button
              class="chip ${o.by === id ? "on" : ""}" aria-pressed=${o.by === id ? "true" : "false"}
              @click=${() => o.by !== id && this._setOnce({ by: id }, true)}>${label}</button>`)}
          </div>
        </div>
        ${this._renderSelectorFields("include")}
        <details ?open=${!isEmptySel(o.exclude)}>
          <summary>Exclude (optional)</summary>
          ${this._renderSelectorFields("exclude")}
        </details>
      </ha-card>

      <ha-card class="pad">
        <div class="row">
          <h3>2 · Check the list</h3>
          <button @click=${() => this._loadMatches()}>Refresh</button>
        </div>
        ${o.problem ? html`<div class="warn-text">${o.problem}</div>` : nothing}
        ${items.length
          ? html`<div class="row">
                <span>${ticked.length} of ${items.length} ${unit} ticked</span>
                <span>
                  <button @click=${() => this._setOnce({ unticked: [] })}>Tick all</button>
                  <button @click=${() => this._setOnce({ unticked: items.map((i) => i.key) })}>Untick all</button>
                </span>
              </div>
              <ul class="entities">
                ${items.map((i) => html`<li><label class="check">
                  <input type="checkbox" .checked=${!o.unticked.includes(i.key)} @change=${(e) => this._tick(i.key, e.target.checked)} />
                  <span>${i.name}<div class="muted">${i.entity_ids.join(", ")}</div></span>
                </label></li>`)}
              </ul>`
          : html`<p class="muted">${o.matches ? `No ${unit} match.` : "No list yet."} Fill in at least one filter under “What should it run on?”.</p>`}
        ${skipped.length
          ? html`<details><summary>Left out: ${skipped.length}</summary>
              <ul class="entities">${skipped.map(([id, why]) => html`<li><span>${id}</span><span class="muted">${why}</span></li>`)}</ul></details>`
          : nothing}
      </ha-card>

      <ha-card class="pad">
        <h3>3 · What should happen to each one?</h3>
        <p class="muted">In templates you can use <code>name</code>, <code>entity_id</code> and <code>device_id</code>${o.by === "device" ? html`, plus <code>entity_ids</code>` : nothing}. For example <code>{{ device_id }}</code>. Here <code>device_id</code> is a value, so do not call it as a function.</p>
        <ha-selector .hass=${this.hass} .selector=${{ action: {} }} .value=${o.actions}
          @value-changed=${(e) => this._setOnce({ actions: e.detail.value || [] })}></ha-selector>
        <div class="field">
          <div class="label">Seconds to wait between items</div>
          <input type="number" min="0" max="3600" .value=${String(o.delay)}
            @input=${(e) => this._setOnce({ delay: Math.min(3600, Math.max(0, parseInt(e.target.value || "0", 10) || 0)) })} />
        </div>
        ${dryRun ? html`<div class="warn-text">Dry run is on, so nothing can run. Turn it off in Settings.</div>` : nothing}
        <p class="muted">Actions can create or change real things. Try one item first.</p>
        <button class="primary" ?disabled=${this._busy || running || dryRun || !ticked.length || !o.actions.length}
          @click=${this._startOnce}>Run on ${ticked.length} ${unit}</button>
      </ha-card>
    `;
  }

  _renderOnceRun(run) {
    const count = (status) => run.items.filter((i) => i.status === status).length;
    const title = { running: "Running", finished: "Finished", stopped: "Stopped" }[run.state] || run.state;
    return html`<ha-card class="pad">
      <div class="row">
        <h3 role="status">${title}: ${count("done")} done, ${count("failed")} failed, ${run.items.length} in the run</h3>
        ${run.state === "running" ? html`<button class="danger" @click=${this._stopOnce}>Stop after this item</button>` : nothing}
      </div>
      <ul class="entities">
        ${run.items.map((i) => html`<li><span>${i.name}${i.error ? html`<div class="warn-text">${i.error}</div>` : nothing}</span><span class="muted">${i.status}</span></li>`)}
      </ul>
      <p class="muted">“Done” means the actions finished without an error. A condition that stops them early also shows as done.</p>
    </ha-card>`;
  }

  // ------------------------------------------------------------- display

  updated() {
    const scale = TEXT_SIZES.find(([id]) => id === this._display.size)?.[2] ?? 1;
    this.style.setProperty("--ps-scale", String(scale));
    this.toggleAttribute("contrast", !!this._display.contrast);
    const reduce = this._display.motion === undefined ? systemReducesMotion() : !!this._display.motion;
    this.toggleAttribute("reduce-motion", reduce);
  }

  _setDisplay(patch) {
    this._display = { ...this._display, ...patch };
    saveDisplay(this._display);
  }

  _renderDisplay() {
    const d = this._display;
    const reduce = d.motion === undefined ? systemReducesMotion() : !!d.motion;
    return html`<ha-card class="pad">
      <h3>Display</h3>
      <p class="muted">These apply to this browser only and are remembered. Light and dark follow your Home Assistant theme, which you choose in your profile.</p>
      <div class="field">
        <div class="label">Text size</div>
        <div class="chips" role="group" aria-label="Text size">
          ${TEXT_SIZES.map(([id, label]) => html`<button class="chip ${d.size === id ? "on" : ""}"
            aria-pressed=${d.size === id ? "true" : "false"}
            @click=${() => this._setDisplay({ size: id })}>${label}</button>`)}
        </div>
      </div>
      <label class="check">
        <input type="checkbox" .checked=${!!d.contrast} @change=${(e) => this._setDisplay({ contrast: e.target.checked })} />
        <span>High contrast<div class="muted">Stronger borders and full-strength secondary text.</div></span>
      </label>
      <label class="check">
        <input type="checkbox" .checked=${reduce} @change=${(e) => this._setDisplay({ motion: e.target.checked })} />
        <span>Reduce motion<div class="muted">Starts from your system setting until you change it here.</div></span>
      </label>
    </ha-card>`;
  }

  // ---------------------------------------------------------------- render

  render() {
    if (!this._data && !this._error) return html`<div class="loading">Loading…</div>`;
    return html`
      <div class="toolbar">
        ${this.narrow ? html`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>` : nothing}
        <div class="title">PropSense</div>
      </div>
      <div class="tabs">
        ${TABS.map(
          ([id, label]) => html`<button
            class="tab ${this._tab === id ? "active" : ""}"
            aria-current=${this._tab === id ? "page" : "false"}
            @click=${() => this._openTab(id)}
          >${label}</button>`
        )}
      </div>
      ${this._toastMsg ? html`<div class="toast" role="status">${this._toastMsg}</div>` : nothing}
      <div class="content">
        ${this._error
          ? html`<div class="error" role="alert">${this._error}
              <button @click=${() => { this._error = ""; this._load(); }}>Try again</button></div>`
          : nothing}
        ${this._data ? this._renderTab() : nothing}
      </div>
    `;
  }

  _renderTab() {
    if (this._editing && this._tab === "rules") return this._renderEditor();
    switch (this._tab) {
      case "runonce":
        return this._renderRunOnce();
      case "status":
        return this._renderStatus();
      case "explain":
        return this._renderExplain();
      case "settings":
        return this._renderSettings();
      default:
        return this._renderRules();
    }
  }

  _renderRules() {
    const { rules, settings } = this._data;
    return html`
      ${!rules.length && !settings.dry_run
        ? html`<div class="notice warn">
            <b>Start with a dry run.</b> Rules are the single source of truth: with no rules,
            everything an assistant PropSense manages can see is un-exposed on the next apply.
            <button @click=${() => this._setDryRun(true)}>Turn on dry run</button>
          </div>`
        : nothing}
      ${settings.dry_run
        ? html`<div class="notice">
            Dry run is on: rules are evaluated but nothing is applied.
            <button @click=${() => this._setDryRun(false)}>Turn off</button>
          </div>`
        : nothing}
      <div class="row">
        <h2>Rules</h2>
        <button class="primary" @click=${() => (this._choosing = !this._choosing)}>Add rule</button>
      </div>
      ${this._choosing ? this._renderChooser() : nothing}
      ${this._renderRuleList(rules)}
    `;
  }

  _renderRuleList(rules) {
    if (!rules.length) {
      return html`<p class="muted">No rules yet. A rule selects entities, for example everything labelled
        “Expose: Voice”, and applies actions such as exposing them to Assist. Choose Add rule to start from a template.</p>`;
    }
    const q = this._query.trim().toLowerCase();
    const hasCategory = (rule, cat) => (rule.actions || []).some((a) => metaOf(a.type)[0] === cat);
    const matches = (rule) =>
      (this._filter === "all" || hasCategory(rule, this._filter)) &&
      (!q || rule.name.toLowerCase().includes(q) ||
        (this._data.summaries?.[rule.id] || []).some((l) => l.toLowerCase().includes(q)));
    const present = CATEGORIES.filter(([id]) => rules.some((r) => hasCategory(r, id)));
    const shown = rules.filter(matches);
    const sections = CATEGORIES.map(([id, label, icon]) => ({
      id, label, icon, rules: shown.filter((r) => categoryOf(r) === id),
    })).filter((sec) => sec.rules.length);
    // With a filter on, a rule can match through a later action; list those under the filter.
    const filtered = this._filter !== "all";
    return html`
      <div class="filters">
        <input type="text" class="search" placeholder="Search rules" .value=${this._query}
          @input=${(e) => (this._query = e.target.value)} />
        <div class="chips">
          <button class="chip ${filtered ? "" : "on"}" aria-pressed=${filtered ? "false" : "true"} @click=${() => (this._filter = "all")}>All ${rules.length}</button>
          ${present.map(([id, label, icon]) => html`<button class="chip ${this._filter === id ? "on" : ""}" aria-pressed=${this._filter === id ? "true" : "false"}
            @click=${() => (this._filter = this._filter === id ? "all" : id)}>
            <ha-icon .icon=${icon}></ha-icon>${label}</button>`)}
        </div>
      </div>
      ${!shown.length ? html`<p class="muted">No rules match.</p>` : nothing}
      ${filtered
        ? html`<div class="rule-list">${shown.map((r) => this._renderRuleCard(r))}</div>`
        : sections.map((sec) => {
            const open = !this._collapsed.includes(sec.id) || !!q;
            return html`<section class="section">
              <button class="section-head" @click=${() => this._toggleSection(sec.id)} aria-expanded=${open}>
                <ha-icon .icon=${open ? "mdi:chevron-down" : "mdi:chevron-right"}></ha-icon>
                <ha-icon class="cat-icon" .icon=${sec.icon}></ha-icon>
                <span class="section-title">${sec.label}</span>
                <span class="count">${sec.rules.length}</span>
              </button>
              ${open ? html`<div class="rule-list">${sec.rules.map((r) => this._renderRuleCard(r))}</div>` : nothing}
            </section>`;
          })}
    `;
  }

  _toggleSection(id) {
    this._collapsed = this._collapsed.includes(id)
      ? this._collapsed.filter((c) => c !== id)
      : [...this._collapsed, id];
    saveCollapsed(this._collapsed);
  }

  _duplicate(rule) {
    const copy = JSON.parse(JSON.stringify(rule));
    delete copy.id;
    copy.name = `${rule.name} copy`;
    this._edit(copy);
  }

  _renderChooser() {
    return html`<div class="templates">
      ${TEMPLATES.map(
        (t) => html`<button class="template" @click=${() => this._edit(t.make())}>
          <div class="rule-name">${t.title}</div>
          <div class="muted">${t.text}</div>
        </button>`
      )}
    </div>`;
  }

  async _setDryRun(on) {
    await this._run(async () => {
      await this._ws({ type: "propsense/settings/update", settings: { dry_run: on } });
      // settings changes reload the integration; give it a moment, then refetch
      await new Promise((r) => setTimeout(r, 1500));
      await this._load();
    });
  }

  _renderRuleCard(rule) {
    const include = this._summarise(rule.include);
    const exclude = this._summarise(rule.exclude);
    const dormant = this._data.last?.dormant?.[rule.name];
    const lines = this._data.summaries?.[rule.id] || [];
    const count = this._countFor(rule);
    return html`<ha-card class="rule cat-${categoryOf(rule)} ${rule.enabled ? "" : "off"}">
      <div class="rule-head">
        <div class="rule-main">
          <div class="rule-title">
            <span class="rule-name">${rule.name}</span>
            <span class="pill">${count} ${count === 1 ? "entity" : "entities"}</span>
            ${rule.enabled ? nothing : html`<span class="pill off-pill">Off</span>`}
          </div>
          <div class="action-chips">
            ${(rule.actions || []).map((a, i) => {
              const [, icon, short] = metaOf(a.type);
              return html`<span class="action-chip" title=${lines[i] || ""}>
                <ha-icon .icon=${icon}></ha-icon>${lines[i] || short}</span>`;
            })}
          </div>
        </div>
        <div class="rule-actions">
          <label class="switch" title="Enable or disable">
            <input type="checkbox" .checked=${rule.enabled} @change=${() => this._toggle(rule)} />
            ${rule.enabled ? "On" : "Off"}
          </label>
          <button @click=${() => this._edit(rule)}>Edit</button>
          <button title="Make a copy to adjust" @click=${() => this._duplicate(rule)}>Duplicate</button>
          <button class="danger" @click=${() => this._delete(rule)}>Delete</button>
        </div>
      </div>
      <div class="sel">${include || html`<span class="warn-text">Selects nothing yet. Fill in at least one field in the rule.</span>`}</div>
      ${exclude ? html`<div class="sel muted">Except: ${exclude}</div>` : nothing}
      ${dormant
        ? html`<div class="warn-text">Paused: ${dormant.join(", ")} is waiting for the integration that provides it, or for a permission in Settings.</div>`
        : nothing}
    </ha-card>`;
  }

  // ---------------------------------------------------------------- editor

  // The domains the other pickers narrow to. Exclude narrows what include selected,
  // so with no domains of its own it follows include's.
  _pickerDomains(which) {
    const own = this._form()?.[which]?.domains || [];
    return own.length || which !== "exclude" ? own : this._form()?.include?.domains || [];
  }

  // Integrations, manufacturers or models that have an entity in one of these domains.
  _choicesFor(field, domains) {
    const all = this._data?.choices?.[field] || [];
    if (!domains.length) return all;
    const found = new Set();
    for (const entry of Object.values(this.hass.entities || {})) {
      if (!domains.includes(entry.entity_id.split(".")[0])) continue;
      if (field === "integrations") found.add(entry.platform);
      else {
        const device = this.hass.devices?.[entry.device_id];
        found.add(field === "manufacturers" ? device?.manufacturer : device?.model);
      }
    }
    return all.filter((value) => found.has(value));
  }

  _selectorFor(field, which) {
    const narrow = this._pickerDomains(which);
    // A value already chosen stays listed, so narrowing never hides part of a rule.
    const chosen = this._form()?.[which]?.[field] || [];
    switch (field) {
      case "labels":
        return { label: { multiple: true } };
      case "areas":
        return { area: { multiple: true } };
      case "floors":
        return { floor: { multiple: true } };
      case "devices":
        return { device: { multiple: true, ...(narrow.length ? { entity: [{ domain: narrow }] } : {}) } };
      case "entities":
        return { entity: { multiple: true, ...(narrow.length ? { filter: [{ domain: narrow }] } : {}) } };
      case "groups":
        return { entity: { multiple: true } };
      case "capabilities":
        return {
          select: {
            multiple: true,
            options: CAPABILITY_OPTIONS.filter(
              (o) => !narrow.length || narrow.includes(o.domain) || chosen.includes(o.value)
            ),
          },
        };
      case "entity_categories":
        return { select: { multiple: true, options: CATEGORY_OPTIONS } };
      case "device_integrations":
        return { select: { multiple: true, custom_value: true, options: this._data?.choices?.integrations || [] } };
      case "integrations":
      case "manufacturers":
      case "models":
        return {
          select: {
            multiple: true,
            custom_value: true,
            options: [...new Set([...this._choicesFor(field, narrow), ...chosen])],
          },
        };
      case "name_patterns":
      case "label_patterns":
        return { select: { multiple: true, custom_value: true, options: [] } };
      case "states":
        return { select: { multiple: true, custom_value: true, options: STATE_OPTIONS } };
      default: {
        const domains = [...new Set(Object.keys(this.hass.states).map((e) => e.split(".")[0]))].sort();
        return { select: { multiple: true, custom_value: true, options: domains } };
      }
    }
  }

  _renderSelectorFields(which) {
    const sel = this._form()[which];
    const field = ([name, label]) => html`<div class="field">
      <div class="label">${label}</div>
      ${FIELD_HELP[name] ? html`<div class="muted help">${FIELD_HELP[name]}</div>` : nothing}
      <ha-selector
        .hass=${this.hass}
        .selector=${this._selectorFor(name, which)}
        .value=${sel[name] || []}
        @value-changed=${(ev) => this._setSelector(which, name, ev.detail.value)}
      ></ha-selector>
    </div>`;
    const main = SELECTOR_FIELDS.filter(([k]) => !ADVANCED_FIELDS.includes(k) && !STATE_FIELDS.includes(k));
    const more = SELECTOR_FIELDS.filter(([k]) => ADVANCED_FIELDS.includes(k));
    const anyMore = more.some(([k]) => sel[k]?.length);
    const anyState = STATE_FIELDS.some((k) => sel[k]?.length);
    const stateField = ([name, label]) => name === "conditions" ? this._renderConditions(which, label) : field([name, label]);
    return html`${main.map(field)}
      <details class="more" ?open=${anyMore}>
        <summary>More filters: integration, manufacturer, name patterns…</summary>
        ${more.map(field)}
      </details>
      <details class="more" ?open=${anyState}>
        <summary>Current state and attributes: battery below 20%, currently on…</summary>
        ${SELECTOR_FIELDS.filter(([k]) => STATE_FIELDS.includes(k)).map(stateField)}
      </details>`;
  }

  _condKey() {
    return this._tab === "runonce" ? "_condOnce" : "_condDrafts";
  }

  _condRows(which) {
    // Rows live here (not only in the form) so half-filled ones survive edits.
    const key = this._condKey();
    if (!this[key]) {
      this[key] = {
        include: (this._form().include.conditions || []).map(parseCond),
        exclude: (this._form().exclude.conditions || []).map(parseCond),
      };
    }
    return this[key][which];
  }

  _setCondRows(which, rows) {
    this[this._condKey()][which] = rows;
    this._setSelector(which, "conditions", rows.filter(condComplete).map(condText));
    this.requestUpdate();
  }

  _renderConditions(which, label) {
    const rows = this._condRows(which);
    const edit = (i, patch) => this._setCondRows(which, rows.map((r, j) => (i === j ? { ...r, ...patch } : r)));
    return html`<div class="field">
      <div class="label">${label}</div>
      <div class="muted help">${FIELD_HELP.conditions}</div>
      ${rows.map((r, i) => html`<div class="line cond">
        <select @change=${(e) => edit(i, { source: e.target.value })}>
          <option value="state" ?selected=${r.source === "state"}>State</option>
          <option value="attr" ?selected=${r.source === "attr"}>Attribute</option>
        </select>
        ${r.source === "attr"
          ? html`<input type="text" class="attr" placeholder="battery_level" .value=${r.attr}
              @input=${(e) => edit(i, { attr: e.target.value })} />`
          : nothing}
        <select @change=${(e) => edit(i, { op: e.target.value })}>
          ${OPS.map(([v, t]) => html`<option value=${v} ?selected=${r.op === v}>${t}</option>`)}
        </select>
        <input type="text" class="val" .value=${r.a} placeholder=${r.op === "between" ? "from" : "value"}
          @input=${(e) => edit(i, { a: e.target.value })} />
        ${r.op === "between"
          ? html`<span>and</span><input type="text" class="val" .value=${r.b} placeholder="to"
              @input=${(e) => edit(i, { b: e.target.value })} />`
          : nothing}
        <button class="danger" type="button" @click=${() => this._setCondRows(which, rows.filter((_, j) => j !== i))}>Remove</button>
        ${condComplete(r) ? nothing : html`<span class="warn-text">Incomplete: not used yet.</span>`}
      </div>`)}
      <button type="button" @click=${() => this._setCondRows(which, [...rows, { source: "state", attr: "", op: "<", a: "", b: "" }])}>Add condition</button>
    </div>`;
  }

  _renderEditor() {
    const r = this._editing;
    return html`
      <div class="row">
        <h2>${r.id ? "Edit rule" : "New rule"}</h2>
        <div>
          <button @click=${() => (this._editing = null)}>Cancel</button>
          <button class="primary" ?disabled=${this._busy} @click=${this._save}>Save</button>
        </div>
      </div>
      <div class="editor">
        <div class="col">
          <ha-card class="pad">
            <div class="field">
              <div class="label">Name</div>
              <input
                type="text"
                .value=${r.name}
                placeholder="For example: Voice assistant"
                @input=${(e) => this._setEditing({ name: e.target.value })}
              />
            </div>
            <label class="check">
              <input type="checkbox" .checked=${r.enabled}
                @change=${(e) => this._setEditing({ enabled: e.target.checked })} />
              Enabled
            </label>
          </ha-card>

          <ha-card class="pad">
            <h3>1 · What does it apply to?</h3>
            <p class="muted">Every field you fill in must match (and); within a field any value will do (or). The live preview shows what is selected.</p>
            ${this._renderSelectorFields("include")}
          </ha-card>

          <ha-card class="pad">
            <details ?open=${!isEmptySel(r.exclude)}>
              <summary>Exclude (optional)</summary>
              <p class="muted">Entities matching all the fields you fill in here are removed from this rule.</p>
              ${this._renderSelectorFields("exclude")}
            </details>
          </ha-card>

          <ha-card class="pad">
            <h3>2 · What should happen?</h3>
            <p class="muted">A rule can do several things to the same entities, for example sync a group, apply a label and switch them on at sunset. Add as many actions as you like; they all share this selection.</p>
            ${r.actions.length
              ? r.actions.map((a, i) => this._renderAction(a, i))
              : html`<p class="warn-text">No actions yet. Use the Add buttons below to choose what this rule does.</p>`}
            <div class="add-row">
              <span class="muted">Add:</span>
              ${this._data.actions.filter((t) => t.available).map((t) => html`<button class="chip"
                @click=${() => this._addAction(t.type)}><ha-icon .icon=${metaOf(t.type)[1]}></ha-icon>${t.name}</button>`)}
            </div>
          </ha-card>
        </div>
        <div class="col">${this._renderPreview()}</div>
      </div>
    `;
  }

  _renderAction(action, i) {
    const types = this._data.actions;
    const current = types.find((t) => t.type === action.type);
    const labelFor = (schema) => (this._labels[schema.name] ?? schema.name.replaceAll("_", " "));
    return html`<div class="action cat-${metaOf(action.type)[0]}">
      <div class="row">
        <ha-icon class="cat-icon" .icon=${metaOf(action.type)[1]}></ha-icon>
        <span class="action-no">${i + 1}</span>
        <select @change=${(e) => this._setAction(i, { type: e.target.value, config: this._defaultConfig(e.target.value) })}>
          ${types.map(
            (t) => html`<option value=${t.type} ?selected=${t.type === action.type} ?disabled=${!t.available && t.type !== action.type}>
              ${t.name}${t.available ? "" : t.requires === "external_data" ? " (allow sending data in Settings)" : " (enable third-party actions)"}
            </option>`
          )}
          ${current ? nothing : html`<option selected>${action.type} (not installed)</option>`}
        </select>
        <button class="danger" @click=${() => this._removeAction(i)}>Remove</button>
      </div>
      ${this._actionHelp[action.type] ? html`<div class="muted help">${this._actionHelp[action.type]}</div>` : nothing}
      ${action.type === "schedule" ? this._renderSchedule(action, i) : nothing}
      ${current && action.type !== "schedule"
        ? html`${current.available ? nothing : html`<div class="warn-text">${current.requires === "external_data"
            ? "Paused until you allow sending data off this instance in Settings. Nothing is sent until you do."
            : "Paused until you allow third-party actions in Settings."}</div>`}
          <ha-form
            .hass=${this.hass}
            .schema=${current.schema}
            .data=${action.config}
            .computeLabel=${labelFor}
            @value-changed=${(e) => this._setAction(i, { config: e.detail.value })}
          ></ha-form>`
        : action.type === "schedule" || current
          ? nothing
          : html`<div class="warn-text">The integration that provides this action is not installed, so this action does nothing.</div>`}
    </div>`;
  }

  _renderSchedule(action, i) {
    const c = {
      trigger: "state_for", do: "turn_off", state: "on", event: "sunset",
      offset_minutes: 0, catch_up_minutes: 0, days: [], ...action.config,
    };
    const set = (patch) => this._setAction(i, { config: { ...c, ...patch } });
    const dur = { hours: 0, minutes: 0, seconds: 0, ...(c.duration || {}) };
    const num = (v) => Math.max(0, parseInt(v || "0", 10) || 0);
    const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
    return html`<div class="sentence">
      <div class="line">
        <select .value=${c.do} @change=${(e) => set({ do: e.target.value })}>
          <option value="turn_off" ?selected=${c.do === "turn_off"}>Turn off</option>
          <option value="turn_on" ?selected=${c.do === "turn_on"}>Turn on</option>
        </select>
        <span>the selected entities</span>
        <select .value=${c.trigger} @change=${(e) => set({ trigger: e.target.value })}>
          <option value="state_for" ?selected=${c.trigger === "state_for"}>after they have been</option>
          <option value="time" ?selected=${c.trigger === "time"}>at a time of day</option>
          <option value="sun" ?selected=${c.trigger === "sun"}>at sunrise or sunset</option>
        </select>
      </div>
      ${c.trigger === "state_for"
        ? html`<div class="line">
            <select .value=${c.state} @change=${(e) => set({ state: e.target.value })}>
              <option value="on" ?selected=${c.state === "on"}>on</option>
              <option value="off" ?selected=${c.state === "off"}>off</option>
            </select>
            <span>for</span>
            <input class="small" type="number" min="0" .value=${String(dur.hours)}
              @input=${(e) => set({ duration: { ...dur, hours: num(e.target.value) } })} />
            <span>hours</span>
            <input class="small" type="number" min="0" max="59" .value=${String(dur.minutes)}
              @input=${(e) => set({ duration: { ...dur, minutes: num(e.target.value) } })} />
            <span>minutes</span>
          </div>
          <p class="muted">Watches the entity's state, so it makes no difference whether it was switched in Home
            Assistant or by hand. If it goes ${c.state === "on" ? "off" : "on"} first, the timer is cancelled.
            Deadlines are stored, so restarts don't reset them. Entities already ${c.state} when PropSense first
            sees them start their timer then.</p>`
        : nothing}
      ${c.trigger === "time"
        ? html`<div class="line"><span>at</span>
            <input type="time" step="60" .value=${(c.at || "").slice(0, 5)}
              @input=${(e) => set({ at: e.target.value ? `${e.target.value}:00` : "" })} /></div>`
        : nothing}
      ${c.trigger === "sun"
        ? html`<div class="line"><span>at</span>
            <select .value=${c.event} @change=${(e) => set({ event: e.target.value })}>
              <option value="sunrise" ?selected=${c.event === "sunrise"}>sunrise</option>
              <option value="sunset" ?selected=${c.event === "sunset"}>sunset</option>
            </select>
            <input class="small" type="number" .value=${String(c.offset_minutes)}
              @input=${(e) => set({ offset_minutes: parseInt(e.target.value || "0", 10) || 0 })} />
            <span>minutes (negative is before)</span></div>`
        : nothing}
      ${c.trigger !== "state_for"
        ? html`<div class="line"><span>on</span>
            ${DAYS.map((d) => html`<button class="chip ${c.days.includes(d) ? "on" : ""}" type="button"
              @click=${() => set({ days: c.days.includes(d) ? c.days.filter((x) => x !== d) : [...c.days, d] })}>
              ${d}</button>`)}
            <span class="muted">${c.days.length ? "" : "(every day)"}</span></div>
          <div class="line"><span>If Home Assistant was down at that time, still run it up to</span>
            <input class="small" type="number" min="0" .value=${String(c.catch_up_minutes)}
              @input=${(e) => set({ catch_up_minutes: num(e.target.value) })} />
            <span>minutes late (0 = skip)</span></div>
          <p class="muted">Entities already ${c.do === "turn_on" ? "on" : "off"} are left alone, and a light someone turned
            off by hand stays off until the next time.</p>`
        : nothing}
    </div>`;
  }

  _labels = {
    assistants: "Expose to",
    group: "Existing group (to edit)",
    create_name: "Or create a group named",
    group_type: "Type of group to create",
    min_interval_seconds: "Seconds between points per entity (at least)",
    include_booleans: "Also send on/off as 1/0",
    tag_area: "Tag points with the area",
    tag_device_class: "Tag points with the device class",
    tag_unit: "Tag points with the unit",
    max_entities: "Most entities this rule may ship",
    name: "Label name",
    aliases: "Aliases (type and press enter)",
    title: "Title shown in Repairs",
    message: "Extra text (optional)",
    on_enter: "When an entity enters the selection, run",
    on_leave: "When an entity leaves the selection, run",
    max_per_run: "Most entities handled per evaluation",
    dashboard: "Dashboard name (used by the strategy)",
    group_by: "Group entities by",
    audience: "Who sees this section: type everyone, admins, non-admins, or a user id",
  };
  _actionHelp = {
    label: "Adds this label to every selected entity and removes it from entities that stop matching, even ones labelled by hand. The label is created if missing. Other rules can select on it.",
    aliases: "Adds these aliases to every selected entity and removes them from entities that stop matching. Other aliases are left alone.",
    flag: "Lists the selected entities in Repairs under your title; the issue disappears when nothing matches. Changes no entity.",
    dashboard: "Lists the selected entities in a named section of a PropSense dashboard. Create the dashboard once with the strategy shown in the README (type custom:propsense, dashboard: <name>). Audience limits who is shown the section; it is not a security boundary.",
    run: "Runs your actions for each entity that starts (or stops) matching. Available in templates: entity_id, event (enter or leave) and name. Adding the rule fires nothing for entities that already match.",
  };

  _renderPreview() {
    const p = this._preview;
    const r = this._editing;
    return html`<ha-card class="pad sticky">
      <h3>Live preview</h3>
      ${isEmptySel(r.include)
        ? html`<p class="warn-text">Selects nothing: fill in at least one include field.</p>`
        : nothing}
      ${!p
        ? html`<p class="muted">Working…</p>`
        : p.error
          ? html`<p class="warn-text">${p.error}</p>`
          : this._renderPreviewBody(p)}
    </ha-card>`;
  }

  _renderPreviewBody(p) {
    const draft = p.draft;
    const entities = draft?.entities || [];
    const shown = this._showAll ? entities : entities.slice(0, 25);
    const expose = this._editing.actions.some((a) => a.type === "expose");
    return html`
      <div class="big">${draft?.count ?? 0} <span class="muted">entities selected</span></div>
      ${expose
        ? html`<div class="muted">About ${(draft?.count ?? 0) * TOKENS_PER_ENTITY} prompt tokens if exposed to an LLM agent.</div>`
        : nothing}
      ${Object.entries(p.assistants || {}).map(
        ([a, r]) => r.refused
          ? html`<div class="warn-text">${this._targetName("expose", a)}: over the size limit, nothing would change.</div>`
          : nothing
      )}
      ${draft?.skipped && Object.keys(draft.skipped).length
        ? html`<div class="warn-text">Skipped: ${Object.entries(draft.skipped).map(([e, why]) => `${e} (${why})`).join("; ")}</div>`
        : nothing}
      <ul class="entities">
        ${shown.map((e) => html`<li><span>${e.name}</span> <span class="muted">${e.entity_id}</span></li>`)}
      </ul>
      ${entities.length > shown.length
        ? html`<button @click=${() => (this._showAll = true)}>Show all ${entities.length}</button>`
        : nothing}
    `;
  }

  // ---------------------------------------------------------------- status

  _renderStatus() {
    const last = this._data.last;
    const result = this._applyResult || last;
    return html`
      <div class="row">
        <h2>Status</h2>
        <div>
          <button ?disabled=${this._busy} @click=${() => this._apply(true)}>Dry run</button>
          <button class="primary" ?disabled=${this._busy} @click=${() => this._apply(false)}>Apply now</button>
        </div>
      </div>
      ${this._data.settings.dry_run ? html`<div class="notice">Dry run is on: “Apply now” changes nothing, and timers and schedules don't fire.</div>` : nothing}
      ${this._renderRuntime()}
      ${!result
        ? html`<p class="muted">Nothing has been applied yet.</p>`
        : html`
            <p class="muted">${result.dry_run ? "Dry run" : "Last applied"} ${new Date(result.at).toLocaleString()}</p>
            ${this._renderTargets("expose", result.assistants)}
            ${Object.entries(result.actions || {}).map(([t, targets]) => this._renderTargets(t, targets))}
            ${Object.keys(result.dormant || {}).length
              ? html`<div class="notice warn">Dormant rules: ${Object.entries(result.dormant)
                  .map(([r, t]) => `${r} (${t.join(", ")})`).join("; ")}</div>`
              : nothing}
            ${Object.keys(result.blocked || {}).length
              ? html`<div class="notice">Skipped (matched a rule but never applied): ${Object.entries(result.blocked).map(([e, why]) => `${e} (${why})`).join("; ")}</div>`
              : nothing}
          `}
    `;
  }

  _renderMetrics() {
    const m = this._data.runtime?.metrics;
    if (!m || !m.targets?.length) return nothing;
    return html`<ha-card class="pad">
      <h3>Metrics shipping</h3>
      ${m.url ? html`<div class="muted">Sending to <code>${m.url}</code> and nowhere else.</div>` : nothing}
      ${m.url ? nothing : html`<div class="warn-text">No Metrics URL is set. Set one in Settings; nothing is sent until then.</div>`}
      ${m.targets.map((t) => html`<div>${t.label} · ${t.entities} entities</div>`)}
      <div>Sent ${m.sent} points · waiting to send ${m.buffered}${m.dropped ? html` · <span class="warn-text">dropped ${m.dropped}</span>` : nothing}</div>
      ${m.last_error
        ? html`<div class="warn-text">Last send failed: ${m.last_error}. Points wait in memory and are retried every 30 seconds.</div>`
        : m.last_success ? html`<div class="muted">Last success ${new Date(m.last_success).toLocaleString()}</div>` : nothing}
    </ha-card>`;
  }

  _renderRuntime() {
    const items = this._data.runtime?.schedule?.schedules || [];
    if (!items.length) return this._renderMetrics();
    return html`${this._renderMetrics()}<ha-card class="pad">
      <h3>Timers and schedules</h3>
      ${items.map((it) => html`<div class="runtime">
        <div><b>${it.label}</b> <span class="muted">· ${it.entities.length} entities</span></div>
        ${it.timers?.length
          ? html`<ul class="summary">${it.timers.map((t) => html`<li>${this._entityName(t.entity_id)}: ${this._rel(t.due)}</li>`)}</ul>`
          : it.trigger === "state_for"
            ? html`<div class="muted">No running timers: none of them is in that state.</div>`
            : nothing}
        ${it.next ? html`<div class="muted">Next run ${new Date(it.next).toLocaleString()} (${this._rel(it.next)})</div>` : nothing}
      </div>`)}
    </ha-card>`;
  }

  _renderTargets(type, targets) {
    return Object.entries(targets || {}).map(
      ([target, r]) => html`<ha-card class="pad">
        <div class="row">
          <div><b>${this._typeName(type)}</b> → ${r.label || this._targetName(type, target)}</div>
          <div>${r.count} entities${type === "expose" ? html` · ~${r.estimated_tokens} tokens` : nothing}</div>
        </div>
        ${r.refused ? html`<div class="warn-text">Refused: over the size limit. Nothing was changed.</div>` : nothing}
        ${r.error ? html`<div class="warn-text">Error: ${r.error}</div>` : nothing}
        ${r.added?.length ? html`<div>Adds ${r.added.length}: <span class="muted">${r.added.join(", ")}</span></div>` : nothing}
        ${r.removed?.length ? html`<div>Removes ${r.removed.length}: <span class="muted">${r.removed.join(", ")}</span></div>` : nothing}
      </ha-card>`
    );
  }

  async _apply(dry) {
    await this._run(async () => {
      const result = await this._ws({ type: "propsense/apply", dry_run: dry });
      this._applyResult = dry ? result : null;
      await this._load();
    });
  }

  // --------------------------------------------------------------- explain

  _renderExplain() {
    const ex = this._explain;
    return html`
      <h2>Explain an entity</h2>
      <p class="muted">Pick an entity to see which rules select it, and why not.</p>
      <ha-selector
        .hass=${this.hass}
        .selector=${{ entity: {} }}
        .value=${this._explainEntity}
        @value-changed=${(e) => this._doExplain(e.detail.value)}
      ></ha-selector>
      ${ex && !ex.found
        ? html`<p class="warn-text">PropSense doesn't know this entity (it may be disabled).</p>`
        : nothing}
      ${ex?.found ? html`
        <ha-card class="pad">
          <div><b>Labels</b>: ${ex.labels.map((l) => this._labelName(l)).join(", ") || "none"}</div>
          <div><b>Area</b>: ${ex.area_id ? this._areaName(ex.area_id) : "none"}
            · <b>Floor</b>: ${ex.floor_id ? this._floorName(ex.floor_id) : "none"}</div>
          <div><b>Groups</b>: ${ex.groups.map((g) => this._entityName(g)).join(", ") || "none"}</div>
          <div><b>Capabilities</b>: ${ex.capabilities.map((c) => this._valueName("capabilities", c)).join(", ") || "none"}</div>
          <div><b>Integration</b>: ${ex.integration || "none"}
            · <b>Manufacturer</b>: ${ex.manufacturer || "none"} · <b>Model</b>: ${ex.model || "none"}</div>
          <div><b>Category</b>: ${ex.entity_category} · <b>Name</b>: ${ex.name || "none"}</div>
          <div><b>Label names</b>: ${ex.label_names.join(", ") || "none"}</div>
          <div><b>State</b>: ${ex.state ?? "none"}</div>
        </ha-card>
        ${ex.rules.length ? ex.rules.map((r) => html`<ha-card class="pad">
          <div class="row"><b>${r.name}</b>
            <span class="muted">${!r.enabled ? "disabled" : r.included ? (r.excluded ? "matches, but excluded" : "included") : "not included"}</span></div>
          ${r.actions.map((a) => html`<div>${this._typeName(a.type)}
            ${a.targets.length ? html`→ ${a.targets.map((t) => this._targetName(a.type, t)).join(", ")}` : nothing}:
            <b class=${a.status === "applies" ? "ok" : "muted"}>${a.status}</b></div>`)}
        </ha-card>`) : html`<p class="muted">No rules.</p>`}` : nothing}
    `;
  }

  async _doExplain(entityId) {
    this._explainEntity = entityId;
    if (!entityId) {
      this._explain = null;
      return;
    }
    await this._run(async () => {
      this._explain = await this._ws({ type: "propsense/explain", entity_id: entityId });
    });
  }

  // -------------------------------------------------------------- settings

  _setSetting(key, value) {
    this._settingsDraft = { ...this._settingsDraft, [key]: value };
  }

  _renderSettings() {
    const s = this._settingsDraft;
    const domains = [...new Set(Object.keys(this.hass.states).map((e) => e.split(".")[0]))].sort();
    const check = (key, label, help) => html`<label class="check">
      <input type="checkbox" .checked=${!!s[key]} @change=${(e) => this._setSetting(key, e.target.checked)} />
      <span>${label}${help ? html`<div class="muted">${help}</div>` : nothing}</span>
    </label>`;
    return html`
      <div class="row">
        <h2>Settings</h2>
        <button class="primary" ?disabled=${this._busy} @click=${this._saveSettings}>Save</button>
      </div>
      <ha-card class="pad">
        <div class="field">
          <div class="label">Managed assistants</div>
          <p class="muted">For these, anything no rule selects is un-exposed, including entities ticked by hand.</p>
          ${this._data.assistants.map((a) => html`<label class="check">
            <input type="checkbox" .checked=${s.managed_assistants.includes(a.value)}
              @change=${(e) => this._setSetting("managed_assistants",
                e.target.checked ? [...new Set([...s.managed_assistants, a.value])]
                  : s.managed_assistants.filter((x) => x !== a.value))} />
            ${a.label}</label>`)}
        </div>
        <div class="field">
          <div class="label">Blocked domains</div>
          <p class="muted">Never exposed, even if a rule lists them explicitly.</p>
          <ha-selector .hass=${this.hass}
            .selector=${{ select: { multiple: true, custom_value: true, options: domains } }}
            .value=${s.blocked_domains}
            @value-changed=${(e) => this._setSetting("blocked_domains", e.detail.value || [])}></ha-selector>
        </div>
        <div class="field">
          <div class="label">Maximum exposed per assistant</div>
          <p class="muted">If a plan would exceed this, nothing changes and a repair issue is raised. 0 disables the guard.</p>
          <input type="number" min="0" .value=${String(s.max_exposed)}
            @input=${(e) => this._setSetting("max_exposed", Math.max(0, parseInt(e.target.value || "0", 10)))} />
        </div>
        ${check("inherit_device_labels", "Entities inherit their device's labels")}
        ${check("inherit_area_labels", "Entities inherit their area's labels")}
        ${check("dry_run", "Dry run", "Compute and report the plan without applying it.")}
        ${check("allow_external_data", "Allow sending data off this instance",
          "Warning: lets rules send entity data (numeric history) to the metrics URL below, and nowhere else. Nothing is sent until this is on and a rule uses it. There are no credentials: the endpoint should only accept posts from your network.")}
        <div class="field">
          <div class="label">Metrics URL</div>
          <div class="muted">The only address data is ever sent to (InfluxDB line protocol, for example a VictoriaMetrics /write endpoint). There is no default: set yours before allowing data to leave.</div>
          <input type="text" placeholder="https://metrics.example.com/write" .value=${s.metrics_url || ""}
            @input=${(e) => this._setSetting("metrics_url", e.target.value.trim())} />
        </div>
        ${check("allow_third_party_actions", "Allow third-party actions",
          "Warning: other integrations can register actions that change things beyond voice exposure, such as granting entities to other Home Assistant instances. Rules using them stay paused until this is on. Only enable it for integrations you trust.")}
      </ha-card>
      ${this._renderDisplay()}
    `;
  }

  async _saveSettings() {
    await this._run(async () => {
      await this._ws({ type: "propsense/settings/update", settings: this._settingsDraft });
      await new Promise((r) => setTimeout(r, 1500)); // the integration reloads
      await this._load();
    });
  }

  // ---------------------------------------------------------------- styles

  static styles = css`
    :host { display: block; min-height: 100vh; background: var(--primary-background-color); color: var(--primary-text-color); font-family: var(--paper-font-body1_-_font-family, Roboto, sans-serif); }
    .toolbar { display: flex; align-items: center; height: 56px; padding: 0 16px; background: var(--app-header-background-color, var(--primary-color)); color: var(--app-header-text-color, #fff); }
    /* Sized on the panel's own containers: a size set on :host is overridden from outside. */
    .toolbar, .tabs, .content, .toast { font-size: calc(14px * var(--ps-scale, 1)); }
    .title { font-size: calc(20px * var(--ps-scale, 1)); margin-left: 8px; }
    .tabs { display: flex; gap: 4px; padding: 0 12px; border-bottom: 1px solid var(--divider-color); background: var(--card-background-color); flex-wrap: wrap; }
    .tab { background: none; border: none; border-bottom: 2px solid transparent; padding: 12px 14px; color: var(--secondary-text-color); font: inherit; cursor: pointer; }
    .tab.active { color: var(--primary-color); border-bottom-color: var(--primary-color); }
    .content { max-width: 1100px; margin: 0 auto; padding: 16px; box-sizing: border-box; }
    h2 { margin: 8px 0; font-weight: 500; } h3 { margin: 0 0 8px; font-weight: 500; }
    .row { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
    .muted { color: var(--secondary-text-color); font-size: 0.9em; }
    .warn-text { color: var(--warning-color, #b26a00); margin: 6px 0; }
    .ok { color: var(--success-color, #2e7d32); }
    .error { background: var(--error-color, #c62828); color: #fff; padding: 10px 14px; border-radius: 8px; margin-bottom: 12px; }
    .notice { padding: 10px 14px; border-radius: 8px; margin-bottom: 12px; background: var(--secondary-background-color); }
    .notice.warn { border-left: 4px solid var(--warning-color, #ff9800); }
    .notice button { margin-left: 8px; }
    ha-card { display: block; margin-bottom: 12px; }
    .pad { padding: 16px; }
    .rule { padding: 14px 16px; }
    .rule.off { opacity: 0.6; }
    .rule-head { display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
    .rule-name { font-size: 1.1em; font-weight: 500; }
    .rule-actions { display: flex; align-items: center; gap: 8px; }
    .sel { margin-top: 8px; }
    .editor { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); gap: 16px; }
    @media (max-width: 800px) { .editor { grid-template-columns: minmax(0, 1fr); } }
    .col { min-width: 0; }
    .sticky { position: sticky; top: 8px; }
    .field { margin-bottom: 14px; }
    .label { font-weight: 500; margin-bottom: 4px; }
    .check { display: flex; align-items: flex-start; gap: 8px; margin: 10px 0; }
    input[type="text"], input[type="number"], select { width: 100%; box-sizing: border-box; padding: 10px; border-radius: 6px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); font: inherit; }
    input[type="number"] { max-width: 160px; }
    button { padding: 8px 14px; border-radius: 18px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); font: inherit; cursor: pointer; }
    button.primary { background: var(--primary-color); color: var(--text-primary-color, #fff); border-color: var(--primary-color); }
    button.danger { color: var(--error-color, #c62828); }
    button:disabled { opacity: 0.5; cursor: default; }
    .action { border: 1px solid var(--divider-color); border-radius: 8px; padding: 10px; margin-bottom: 10px; }
    .action .row select { flex: 1; }
    .big { font-size: 2em; font-weight: 500; }
    .entities { list-style: none; padding: 0; margin: 8px 0; max-height: 360px; overflow: auto; }
    .entities li { display: flex; justify-content: space-between; gap: 8px; padding: 4px 0; border-bottom: 1px solid var(--divider-color); }
    .loading { padding: 24px; }
    summary { cursor: pointer; font-weight: 500; }
    .summary { margin: 4px 0 0; padding-left: 18px; }
    .help { margin: -2px 0 6px; }
    .line.cond { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 6px 0; }
    .line.cond select { width: auto; }
    .line.cond input.val { width: 110px; }
    .line.cond input.attr { width: 150px; }
    details.more { margin-top: 8px; }
    details.more > summary { margin-bottom: 8px; }
    .templates { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 12px; margin-bottom: 16px; }
    .template { text-align: left; border-radius: 12px; padding: 14px; }
    .template:hover { border-color: var(--primary-color); }
    .sentence { margin-top: 8px; }
    .sentence .line { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin: 8px 0; }
    .sentence select { width: auto; }
    .sentence input.small { width: 72px; }
    .sentence input[type="time"] { width: auto; padding: 8px; border-radius: 6px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); font: inherit; }
    .chip { padding: 4px 10px; border-radius: 14px; text-transform: capitalize; }
    .chip.on { background: var(--primary-color); color: var(--text-primary-color, #fff); border-color: var(--primary-color); }
    .runtime { padding: 8px 0; border-bottom: 1px solid var(--divider-color); }
    .runtime:last-child { border-bottom: none; }
    .filters { margin: 4px 0 12px; }
    .search { margin-bottom: 8px; }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; }
    .chip { display: inline-flex; align-items: center; gap: 6px; }
    .filters .chip, .add-row .chip { text-transform: none; }
    .chip ha-icon, .action-chip ha-icon { --mdc-icon-size: 16px; }
    .section { margin-bottom: 8px; }
    .section-head { display: flex; align-items: center; gap: 8px; width: 100%; text-align: left; border: none; border-radius: 8px; background: none; padding: 8px 4px; font-size: 1.05em; font-weight: 500; }
    .section-head:hover { background: var(--secondary-background-color); }
    .section-title { flex: 1; }
    .count, .pill { font-size: 0.8em; padding: 2px 9px; border-radius: 10px; background: var(--secondary-background-color); color: var(--secondary-text-color); font-weight: 400; }
    .off-pill { background: var(--warning-color, #b26a00); color: #fff; }
    .cat-icon { color: var(--cat, var(--secondary-text-color)); }
    .rule { border-left: 4px solid var(--cat, var(--divider-color)); }
    .action { border-left: 3px solid var(--cat, var(--divider-color)); }
    .cat-voice { --cat: #1e88e5; } .cat-groups { --cat: #43a047; } .cat-time { --cat: #fb8c00; }
    .cat-dashboards { --cat: #8e24aa; } .cat-data { --cat: #00acc1; } .cat-automation { --cat: #e53935; } .cat-other { --cat: #757575; }
    .rule-main { min-width: 0; flex: 1; }
    .rule-title { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .action-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
    .action-chip { display: inline-flex; align-items: center; gap: 6px; font-size: 0.85em; padding: 3px 10px; border-radius: 12px; background: var(--secondary-background-color); }
    .action-no { font-size: 0.8em; color: var(--secondary-text-color); min-width: 1.2em; }
    .add-row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 8px; }
    :focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    .error button { margin-left: 8px; }
    @media (pointer: coarse) {
      button, input[type="text"], input[type="number"], select, summary, .tab { min-height: 44px; }
      .check input { width: 24px; height: 24px; }
    }
    :host([contrast]) .muted, :host([contrast]) .help { color: var(--primary-text-color); }
    :host([contrast]) ha-card { --ha-card-border-width: 2px; --ha-card-border-color: var(--primary-text-color); border: 2px solid var(--primary-text-color); }
    :host([contrast]) button:not(.tab):not(.section-head), :host([contrast]) input, :host([contrast]) select, :host([contrast]) .action { border-width: 2px; border-color: var(--primary-text-color); }
    :host([reduce-motion]) *, :host([reduce-motion]) *::before, :host([reduce-motion]) *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
    /* Reflow: long names, ids and large text must wrap rather than widen the page. */
    .content { overflow-wrap: anywhere; }
    .rule-actions { flex-wrap: wrap; }
    .action .row select { min-width: 0; }
    .row > * { min-width: 0; }
    /* Selected state never relies on colour alone. */
    .tab.active, .chip.on { font-weight: 700; }
    .tab.active { border-bottom-width: 4px; border-bottom-color: var(--primary-color); }
    .toast { position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%); background: var(--primary-text-color); color: var(--card-background-color); padding: 10px 18px; border-radius: 20px; z-index: 10; box-shadow: 0 2px 8px rgba(0,0,0,.3); }
  `;
}

customElements.define("propsense-panel", PropSensePanel);
