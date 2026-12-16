"use strict";
var Luna = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/global.ts
  var global_exports = {};
  __export(global_exports, {
    ADD_ON_CATEGORIES: () => ADD_ON_CATEGORIES,
    AUTOMATION_MODES: () => AUTOMATION_MODES,
    ActiveAudioEngine: () => ActiveAudioEngine,
    AddOn: () => AddOn,
    AddOnInstance: () => AddOnInstance,
    AnalysisNode: () => AnalysisNode,
    Assistant: () => Assistant,
    AudioSource: () => AudioSource,
    AutoGain: () => AutoGain,
    AutoGainChannel: () => AutoGainChannel,
    Automation: () => Automation,
    BUS_TYPES: () => BUS_TYPES,
    Bindings: () => Bindings,
    BreakpointNode: () => BreakpointNode,
    Bus: () => Bus,
    COARSE_PAIRS_PER_FINE: () => COARSE_PAIRS_PER_FINE,
    COARSE_PAIR_NS: () => COARSE_PAIR_NS,
    CONTROL_TYPES: () => CONTROL_TYPES,
    CUE_COUNT: () => CUE_COUNT,
    Cell: () => Cell,
    Channel: () => Channel,
    Chord: () => Chord,
    ChordAnalysis: () => ChordAnalysis,
    Chords: () => Chords,
    Client: () => Client,
    Clip: () => Clip,
    Collection: () => Collection,
    CompiledClip: () => CompiledClip,
    CompiledClips: () => CompiledClips,
    ConnectionLost: () => ConnectionLost,
    Context: () => Context,
    Control: () => Control,
    Controls: () => Controls,
    DEFAULT_LUNA_PORT: () => DEFAULT_LUNA_PORT,
    DEFAULT_SHORTCUTS: () => DEFAULT_SHORTCUTS,
    DEVTOOLS_FILE: () => DEVTOOLS_FILE,
    DISPLAY_TICKS_PER_BEAT: () => DISPLAY_TICKS_PER_BEAT,
    Device: () => Device,
    DeviceInput: () => DeviceInput,
    DeviceInputs: () => DeviceInputs,
    DeviceOutput: () => DeviceOutput,
    DeviceOutputs: () => DeviceOutputs,
    Devices: () => Devices,
    Disposed: () => Disposed,
    Drivers: () => Drivers,
    EDIT_SHORTCUTS: () => EDIT_SHORTCUTS,
    EDIT_TIMEOUT_MS: () => EDIT_TIMEOUT_MS,
    EIGHTH_NOTE: () => EIGHTH_NOTE,
    Effect: () => Effect,
    EngineOutput: () => EngineOutput,
    Error: () => UAError,
    ErrorCodes: () => ErrorCodes,
    ErrorNotice: () => ErrorNotice,
    ErrorNotices: () => ErrorNotices,
    FOLDER_MODES: () => FOLDER_MODES,
    FloatLiteral: () => FloatLiteral,
    FolderTree: () => FolderTree,
    GROUP_ATTRIBUTES: () => GROUP_ATTRIBUTES,
    GlobalStorage: () => GlobalStorage,
    GlobalStorageContext: () => GlobalStorageContext,
    Group: () => Group,
    Groups: () => Groups,
    Gui: () => Gui,
    GuiWindow: () => GuiWindow,
    HALF_NOTE: () => HALF_NOTE,
    HIDDEN_SESSION_TYPES: () => HIDDEN_SESSION_TYPES,
    INPUT_ANALYSIS_KINDS: () => INPUT_ANALYSIS_KINDS,
    INSERT_ALIAS_PREFIX: () => INSERT_ALIAS_PREFIX,
    InstrumentAnalysis: () => InstrumentAnalysis,
    Job: () => Job,
    JobRun: () => JobRun,
    Jobs: () => Jobs,
    KeyAnalysis: () => KeyAnalysis,
    KeySignature: () => KeySignature,
    LUNA_CHANNEL_PLUGIN_ID: () => LUNA_CHANNEL_PLUGIN_ID,
    LUNA_DEVICE_UID: () => LUNA_DEVICE_UID2,
    LUNA_EXTENSION_PLUGIN_IDS: () => LUNA_EXTENSION_PLUGIN_IDS,
    Lyric: () => Lyric,
    Lyrics: () => Lyrics,
    MAX_CUE_BUSES: () => MAX_CUE_BUSES,
    MAX_SECRET_BYTES: () => MAX_SECRET_BYTES,
    MAX_SECRET_NAME_LENGTH: () => MAX_SECRET_NAME_LENGTH,
    MAX_SYSEX_BYTES: () => MAX_SYSEX_BYTES,
    Marker: () => Marker,
    Markers: () => Markers,
    Meter: () => Meter,
    MidiClip: () => MidiClip,
    MidiDevice: () => MidiDevice,
    MidiDevices: () => MidiDevices,
    MidiInput: () => MidiInput,
    MidiOutputAssignment: () => MidiOutputAssignment,
    MidiOutputs: () => MidiOutputs,
    MidiPort: () => MidiPort,
    MockEngine: () => MockEngine,
    MockPort: () => MockPort,
    Musical: () => Musical,
    NEG_INFINITY_DB: () => NEG_INFINITY_DB,
    NoSessionOpen: () => NoSessionOpen,
    Node: () => Node,
    NotRunning: () => NotRunning,
    ONE_TWENTY_EIGHTH_NOTE: () => ONE_TWENTY_EIGHTH_NOTE,
    OVERVIEW_PAIR_NS: () => OVERVIEW_PAIR_NS,
    Output: () => Output,
    PLUGIN_ERROR_MISSING: () => PLUGIN_ERROR_MISSING,
    POST_RECORD_COMMANDS: () => POST_RECORD_COMMANDS,
    PROGRESS_SUPPRESSION_MAX_MS: () => PROGRESS_SUPPRESSION_MAX_MS,
    Playlist: () => Playlist,
    Plugin: () => Plugin,
    Plugins: () => Plugins,
    PreferenceContext: () => PreferenceContext,
    Preferences: () => Preferences,
    PresetSelection: () => PresetSelection,
    Presets: () => Presets,
    QUARTER_NOTE: () => QUARTER_NOTE,
    QwertyMidi: () => QwertyMidi,
    RECORD_LOOP_MARGIN_TICKS: () => RECORD_LOOP_MARGIN_TICKS,
    RecentSessions: () => RecentSessions,
    RecordTake: () => RecordTake,
    RecordTakes: () => RecordTakes,
    Render: () => Render,
    Renders: () => Renders,
    RequestTimeout: () => RequestTimeout,
    SEND_COUNT: () => SEND_COUNT,
    SESSION_TYPES: () => SESSION_TYPES2,
    SESSION_ZIP_EXCLUDE: () => SESSION_ZIP_EXCLUDE,
    SESSION_ZIP_MAX_BYTES: () => SESSION_ZIP_MAX_BYTES,
    SIXTEENTH_NOTE: () => SIXTEENTH_NOTE,
    SIXTY_FOURTH_NOTE: () => SIXTY_FOURTH_NOTE,
    STEM_FORMATS: () => STEM_FORMATS,
    Scheduler: () => Scheduler,
    Secrets: () => Secrets,
    SendMidi: () => SendMidi,
    Session: () => Session,
    SessionPackage: () => SessionPackage,
    SessionStorage: () => SessionStorage,
    Sessions: () => Sessions,
    Shortcuts: () => Shortcuts,
    SourceAnalysis: () => SourceAnalysis,
    SourceOrigin: () => SourceOrigin,
    SourceUsage: () => SourceUsage,
    StorageContext: () => StorageContext,
    Store: () => Store,
    THIRTY_SECOND_NOTE: () => THIRTY_SECOND_NOTE,
    TICKS_PER_BEAT: () => TICKS_PER_BEAT,
    TICKS_PER_DISPLAY_TICK: () => TICKS_PER_DISPLAY_TICK,
    TRACK_PRESET_CATEGORIES: () => TRACK_PRESET_CATEGORIES,
    TRACK_TYPES: () => TRACK_TYPES,
    Taper: () => Taper,
    TempoAnalysis: () => TempoAnalysis,
    TempoEvent: () => TempoEvent,
    TimeSignature: () => TimeSignature,
    Timeline: () => Timeline,
    Track: () => Track,
    TrackPresetSelection: () => TrackPresetSelection,
    TransientAnalysis: () => TransientAnalysis,
    Transport: () => Transport,
    UNDO_ORIGIN_UID: () => UNDO_ORIGIN_UID,
    UndoEntry: () => UndoEntry,
    Unsupported: () => Unsupported,
    VERSION: () => VERSION2,
    WARP_TRANSIENT_ZONE_NS: () => WARP_TRANSIENT_ZONE_NS,
    WAVEFORM_PAGE: () => WAVEFORM_PAGE,
    WHOLE_NOTE: () => WHOLE_NOTE,
    Warp: () => Warp,
    Warps: () => Warps,
    WasmEngine: () => WasmEngine,
    WasmPort: () => WasmPort,
    Waveforms: () => Waveforms,
    WebSocketPort: () => WebSocketPort,
    Workspace: () => Workspace,
    addOnTarget: () => addOnTarget,
    audioNsAtTick: () => audioNsAtTick,
    automationModeOrdinal: () => automationModeOrdinal,
    beatsToTicks: () => beatsToTicks,
    bindClock: () => bindClock,
    bindDrag: () => bindDrag,
    bindGesture: () => bindGesture,
    bindRange: () => bindRange,
    bindShortcuts: () => bindShortcuts,
    bootWasmEngine: () => bootWasmEngine,
    canDropPaths: () => canDropPaths,
    clients: () => clients,
    clipAudio: () => clipAudio,
    clipGainAt: () => clipGainAt,
    clipTypeFrom: () => clipTypeFrom,
    compiledClipAudio: () => compiledClipAudio,
    connect: () => connect,
    consoleLog: () => consoleLog,
    dbToGain: () => dbToGain,
    decodeMessage: () => decodeMessage,
    decodeMidiData: () => decodeMidiData,
    decodeMidiEvents: () => decodeMidiEvents,
    derived: () => derived,
    devToolsRequested: () => devToolsRequested,
    dotted: () => dotted,
    encodeMidiData: () => encodeMidiData,
    encodePayload: () => encodePayload,
    encodeRequest: () => encodeRequest,
    eventMatches: () => eventMatches,
    expandMulti: () => expandMulti,
    fileUrl: () => fileUrl,
    float: () => float,
    folderTree: () => folderTree,
    formatBarBeat: () => formatBarBeat,
    formatMinSec: () => formatMinSec,
    formatRollDuration: () => formatRollDuration,
    formatTimeSignature: () => formatTimeSignature,
    gainToDb: () => gainToDb,
    getOptionsToParams: () => getOptionsToParams,
    hasNativeBridge: () => hasNativeBridge,
    insertSlotForAlias: () => insertSlotForAlias,
    isAddOnCategory: () => isAddOnCategory,
    isEmbeddedInLuna: () => isEmbeddedInLuna,
    isHiddenSessionType: () => isHiddenSessionType,
    isInsertAliasPluginId: () => isInsertAliasPluginId,
    isLunaEnginePort: () => isLunaEnginePort,
    isLunaExtensionPluginId: () => isLunaExtensionPluginId,
    isRecordFxSlot: () => isRecordFxSlot,
    isTerminalJobStatus: () => isTerminalJobStatus,
    joinPath: () => joinPath,
    kindForScale: () => kindForScale,
    listOf: () => listOf,
    locationOptions: () => locationOptions,
    midiByte: () => midiByte,
    normalizeChordName: () => normalizeChordName2,
    normalizePackageUid: () => normalizePackageUid,
    onPathDrop: () => onPathDrop,
    pairNotes: () => pairNotes,
    pairNs: () => pairNs,
    pairRange: () => pairRange,
    parseBusType: () => parseBusType,
    parseChord: () => parseChord,
    parseControlType: () => parseControlType,
    parseFolderMode: () => parseFolderMode,
    parseRollDuration: () => parseRollDuration,
    parseSessionType: () => parseSessionType,
    parseStemFormat: () => parseStemFormat,
    parseTrackType: () => parseTrackType,
    pluginFormat: () => pluginFormat,
    pluginVersionMeets: () => pluginVersionMeets,
    propertyValue: () => propertyValue,
    requireTick: () => requireTick,
    secondsToTicks: () => secondsToTicks,
    selectedNotes: () => selectedNotes,
    settle: () => settle,
    shallowEquals: () => shallowEquals,
    sourceDisplayName: () => sourceDisplayName,
    sourceFilePath: () => sourceFilePath,
    splitPath: () => splitPath,
    startSourceDrag: () => startSourceDrag,
    stripValueSuffix: () => stripValueSuffix,
    suggestAddOnCategories: () => suggestAddOnCategories,
    ticksToBeats: () => ticksToBeats,
    ticksToSeconds: () => ticksToSeconds,
    toEvent: () => toEvent,
    traceWaveform: () => traceWaveform,
    triplet: () => triplet,
    wasmUpdateToEvent: () => wasmUpdateToEvent,
    waveformColumns: () => waveformColumns,
    waveformLanes: () => waveformLanes,
    waveformPeak: () => waveformPeak,
    writable: () => writable,
    yieldTask: () => yieldTask
  });

  // src/wire/port.ts
  var WIRE_KEYS = {
    properties: "properties",
    children: "children",
    commands: "commands",
    flatvalue: "flatvalue",
    propinfo: "propinfo",
    cmdparams: "cmdparams",
    propfilter: "propfilter",
    recursive: "recursive",
    levels: "levels",
    hidden: "hidden",
    offset: "offset",
    limit: "limit",
    includedChildren: "included_children",
    excludedChildren: "excluded_children",
    ignoreResponse: "ignore_response"
  };
  function getOptionsToParams(options) {
    const params = {};
    if (!options) return params;
    for (const key of Object.keys(options)) {
      const value = options[key];
      if (value === void 0) continue;
      params[WIRE_KEYS[key]] = typeof value === "boolean" ? value ? "1" : "0" : String(value);
    }
    return params;
  }
  function sharedExclusions(lists) {
    let shared;
    for (const list of lists) {
      const names = new Set(list.filter((n) => n.length > 0));
      shared = shared === void 0 ? names : new Set([...shared].filter((n) => names.has(n)));
      if (shared.size === 0) return "";
    }
    return shared === void 0 ? "" : [...shared].sort().join(",");
  }
  function excludedBelow(subPath, eventPath, excluded) {
    if (excluded === "") return false;
    const names = excluded.split(",");
    const rest = subPath === "/" || subPath === "" ? eventPath : eventPath.slice(subPath.length);
    return rest.split("/").some((segment) => segment !== "" && names.includes(segment));
  }
  function stripValueSuffix(path) {
    return path.endsWith("/value") ? path.slice(0, -"/value".length) : path;
  }
  function toEvent(message) {
    const event = { path: stripValueSuffix(message.path), data: message.data };
    if (message.operation) event.operation = message.operation;
    return event;
  }
  function eventMatches(subPath, eventPath) {
    if (subPath === "/" || subPath === "") return true;
    return eventPath === subPath || eventPath.startsWith(subPath + "/");
  }
  function propertyValue(data) {
    if (data !== null && typeof data === "object" && !Array.isArray(data) && "value" in data) {
      const keys = Object.keys(data);
      if (keys.length === 1 || keys.every((k) => k === "value" || k === "default" || k === "type" || k === "readonly")) {
        return data.value;
      }
    }
    return data;
  }
  function splitPath(path) {
    const at = path.lastIndexOf("/");
    if (at <= 0) return { node: "/", name: path.slice(at + 1) };
    return { node: path.slice(0, at), name: path.slice(at + 1) };
  }
  function joinPath(...segments) {
    const parts = [];
    for (const segment of segments) {
      for (const piece of segment.split("/")) {
        if (piece.length > 0) parts.push(piece);
      }
    }
    return "/" + parts.join("/");
  }
  var consoleLog = (level, message, detail) => {
    if (level === "error") console.error(`[Luna] ${message}`, detail ?? "");
    else if (level === "warn") console.warn(`[Luna] ${message}`, detail ?? "");
  };

  // src/wire/errors.ts
  var UAError = class extends Error {
    /** Engine error string or one of the SDK codes. */
    code;
    /** Verb of the request that failed, when known. */
    cmd;
    /** Path of the request that failed, when known. */
    path;
    constructor(code, message, detail = {}) {
      super(message);
      this.name = "UAError";
      this.code = code;
      this.cmd = detail.cmd;
      this.path = detail.path;
    }
  };
  var NotRunning = class extends UAError {
    constructor(url) {
      super("not_running", `No LUNA engine at ${url}. Start LUNA and open a session.`);
      this.name = "NotRunning";
    }
  };
  var RequestTimeout = class extends UAError {
    constructor(cmd, path, ms) {
      super("timeout", `${cmd} ${path} did not answer within ${ms} ms`, { cmd, path });
      this.name = "RequestTimeout";
    }
  };
  var ConnectionLost = class extends UAError {
    constructor(cmd, path) {
      super("disconnected", cmd ? `connection lost during ${cmd} ${path}` : "connection lost", cmd && path ? { cmd, path } : {});
      this.name = "ConnectionLost";
    }
  };
  var Unsupported = class extends UAError {
    constructor(what) {
      super("unsupported", what);
      this.name = "Unsupported";
    }
  };
  var NoSessionOpen = class extends UAError {
    constructor() {
      super("no_session", "No session is open. Open or create one in LUNA, or call luna.sessions.create().");
      this.name = "NoSessionOpen";
    }
  };
  var Disposed = class extends UAError {
    constructor(what, path) {
      super("disposed", `${what} was disposed: the engine removed it`, path ? { path } : {});
      this.name = "Disposed";
    }
  };

  // src/wire/codec.ts
  function appendParams(path, params) {
    if (!params) return path;
    const entries = Object.entries(params);
    if (entries.length === 0) return path;
    const query = entries.map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join("&");
    return path + (path.includes("?") ? "&" : "?") + query;
  }
  var FloatLiteral = class {
    constructor(value) {
      this.value = value;
      if (typeof value !== "number" || !Number.isFinite(value)) throw new TypeError(`Luna.float: ${String(value)} is not a finite number`);
    }
    value;
    /** The literal as it goes on the wire: always with a fraction or an exponent. */
    toLiteral() {
      const text = String(this.value);
      return /[.eE]/.test(text) ? text : `${text}.0`;
    }
    toJSON() {
      return this.value;
    }
  };
  function float(value) {
    return value instanceof FloatLiteral ? value : new FloatLiteral(value);
  }
  var floatNonce = 0;
  function encodePayload(data) {
    if (data === void 0) return "";
    let floats = false;
    const marker = `float${++floatNonce}:`;
    const text = JSON.stringify(data, function(key, value) {
      const original = this[key];
      if (original instanceof FloatLiteral) {
        floats = true;
        return marker + original.toLiteral();
      }
      return value;
    });
    if (!floats) return text;
    const quoted = JSON.stringify(marker).slice(1, -1);
    return text.replace(new RegExp(`"${quoted.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&")}([^"]*)"`, "g"), "$1");
  }
  function encodeRequest(verb, path, params, data) {
    const payload = encodePayload(data);
    return `${verb} ${appendParams(path, params)}${payload ? " " + payload : ""}`;
  }
  var JSON_MAGIC = "JSON";
  function decodeMessage(text) {
    let body = text;
    if (body.startsWith(JSON_MAGIC)) body = body.slice(8);
    const nul = body.indexOf("\0");
    if (nul >= 0) body = body.slice(0, nul);
    body = body.trim();
    if (body.length === 0) return void 0;
    let raw;
    try {
      raw = JSON.parse(body);
    } catch {
      return void 0;
    }
    if (raw === null || typeof raw !== "object" || Array.isArray(raw)) return void 0;
    const record = raw;
    const path = typeof record["path"] === "string" ? record["path"] : typeof record["url"] === "string" ? record["url"] : void 0;
    if (path === void 0) return void 0;
    const message = { path };
    if ("data" in record) message.data = record["data"];
    if (record["operation"] === "added" || record["operation"] === "removed") message.operation = record["operation"];
    if (record["parameters"] !== null && typeof record["parameters"] === "object") {
      message.parameters = record["parameters"];
    }
    if (typeof record["error"] === "string") message.error = record["error"];
    if (typeof record["cmd"] === "string") message.cmd = record["cmd"];
    return message;
  }
  function correlationId(message, key) {
    const value = message.parameters?.[key];
    return value === void 0 || value === null ? void 0 : String(value);
  }

  // src/wire/multi.ts
  function isPacked(data) {
    if (data === null || typeof data !== "object" || Array.isArray(data)) return false;
    const p = data;
    return Array.isArray(p["data"]) && Array.isArray(p["path"]) && Array.isArray(p["name"]) && Array.isArray(p["parent"]) && Array.isArray(p["string"]);
  }
  var MAX_DEPTH = 256;
  function packedPath(p, id) {
    const parts = [];
    let current = id;
    for (let depth = 0; depth < MAX_DEPTH; depth++) {
      const nameIndex = p.name[current];
      const parent = p.parent[current];
      if (nameIndex === void 0 || parent === void 0) break;
      parts.push(p.string[nameIndex] ?? "");
      if (parent === current) break;
      current = parent;
    }
    return "/" + parts.reverse().join("/");
  }
  function expandMulti(message) {
    if (message.path !== "multi") return [message];
    const payload = message.data;
    if (Array.isArray(payload)) {
      const out2 = [];
      for (const entry of payload) {
        if (entry !== null && typeof entry === "object" && typeof entry.path === "string") {
          out2.push(entry);
        }
      }
      return out2;
    }
    if (!isPacked(payload)) return [];
    const out = [];
    for (let i = 0; i < payload.data.length; i++) {
      const pathId = payload.path[i];
      if (pathId === void 0) continue;
      out.push({ path: packedPath(payload, pathId), data: payload.data[i] });
    }
    for (const i of payload.added ?? []) {
      const m = out[i];
      if (m) m.operation = "added";
    }
    for (const i of payload.removed ?? []) {
      const m = out[i];
      if (m) m.operation = "removed";
    }
    return out;
  }

  // src/wire/websocket-port.ts
  var DEFAULT_LUNA_PORT = 4718;
  var OPEN = 1;
  function unref(timer) {
    const t = timer;
    if (typeof t.unref === "function") t.unref();
  }
  var WebSocketPort = class {
    url;
    Socket;
    requestTimeoutMs;
    reconnectEnabled;
    reconnectMinMs;
    reconnectMaxMs;
    heartbeatEnabled;
    idKey;
    onUnhandled;
    log;
    socket;
    status = "disconnected";
    everConnected = false;
    closed = false;
    nextId = 1;
    pending = /* @__PURE__ */ new Map();
    subscriptions = /* @__PURE__ */ new Map();
    statusListeners = /* @__PURE__ */ new Set();
    reconnectTimer;
    reconnectDelay;
    heartbeatTimer;
    constructor(options = {}) {
      this.url = options.url ?? `ws://${options.host ?? "localhost"}:${options.port ?? DEFAULT_LUNA_PORT}`;
      const Socket = options.WebSocket ?? globalThis.WebSocket;
      if (!Socket) throw new UAError("no_websocket", "No WebSocket implementation available; pass one in options.WebSocket");
      this.Socket = Socket;
      this.requestTimeoutMs = options.requestTimeoutMs ?? 1e4;
      this.reconnectEnabled = options.reconnect ?? true;
      this.reconnectMinMs = options.reconnectMinMs ?? 250;
      this.reconnectMaxMs = options.reconnectMaxMs ?? 1e4;
      this.reconnectDelay = this.reconnectMinMs;
      this.heartbeatEnabled = options.heartbeat ?? true;
      this.idKey = options.idKey ?? "ua_id";
      this.onUnhandled = options.onUnhandled;
      this.log = options.log ?? consoleLog;
    }
    get connected() {
      return this.status === "connected";
    }
    /**
     * Connect. Resolves once the socket is open. Rejects with {@link NotRunning} if the first
     * attempt fails, or has not opened within `requestTimeoutMs`; later drops are handled by
     * reconnect instead.
     */
    open() {
      if (this.closed) return Promise.reject(new ConnectionLost());
      if (this.status === "connected") return Promise.resolve();
      return new Promise((resolve, reject) => {
        let settled = false;
        const socket = new this.Socket(this.url);
        this.socket = socket;
        this.setStatus("connecting");
        const openTimer = setTimeout(() => {
          if (this.socket !== socket || settled) return;
          this.log("warn", `no answer from ${this.url} within ${this.requestTimeoutMs} ms`, { url: this.url, timeoutMs: this.requestTimeoutMs });
          dropped();
        }, this.requestTimeoutMs);
        unref(openTimer);
        const dropped = () => {
          clearTimeout(openTimer);
          if (this.socket !== socket) return;
          this.socket = void 0;
          socket.onopen = socket.onerror = socket.onclose = socket.onmessage = null;
          try {
            if (socket.readyState !== 3) socket.close();
          } catch {
          }
          this.stopHeartbeat();
          this.failPending();
          if (!settled) {
            settled = true;
            this.setStatus("disconnected");
            if (!this.everConnected) {
              reject(new NotRunning(this.url));
              return;
            }
          } else if (!this.closed) {
            this.setStatus("disconnected");
          }
          this.scheduleReconnect();
        };
        socket.onopen = () => {
          clearTimeout(openTimer);
          settled = true;
          this.everConnected = true;
          this.reconnectDelay = this.reconnectMinMs;
          this.setStatus("connected");
          this.resubscribeAll();
          this.startHeartbeat();
          resolve();
        };
        socket.onmessage = (ev) => this.handleFrame(ev.data);
        socket.onerror = dropped;
        socket.onclose = dropped;
      });
    }
    async get(path, options) {
      return this.request("get", path, getOptionsToParams(options), void 0, options?.ignoreResponse === true);
    }
    async set(path, data, params) {
      await this.request("set", path, { ...params }, data, false);
    }
    async post(path, data) {
      return this.request("post", path, {}, data, false);
    }
    subscribe(path, handler, options) {
      const recursive = options?.recursive === true;
      const key = `${path}|${recursive ? 1 : 0}`;
      let sub = this.subscriptions.get(key);
      const created = !sub;
      if (!sub) {
        sub = { path, recursive, handlers: /* @__PURE__ */ new Set(), excluded: /* @__PURE__ */ new Map(), wireExcluded: "" };
        this.subscriptions.set(key, sub);
      }
      sub.handlers.add(handler);
      sub.excluded.set(handler, recursive ? options?.excludedNames ?? [] : []);
      if (this.updateExclusions(sub) || created) {
        if (this.connected) this.sendSubscribe(sub);
      }
      let active = true;
      return () => {
        if (!active) return;
        active = false;
        const current = this.subscriptions.get(key);
        if (!current) return;
        current.handlers.delete(handler);
        current.excluded.delete(handler);
        if (current.handlers.size === 0) {
          this.subscriptions.delete(key);
          if (this.connected) this.fireAndForget("unsubscribe", current.path, {});
        } else if (this.updateExclusions(current) && this.connected) {
          this.sendSubscribe(current);
        }
      };
    }
    onStatus(listener) {
      this.statusListeners.add(listener);
      return () => {
        this.statusListeners.delete(listener);
      };
    }
    async close() {
      if (this.closed) return;
      this.closed = true;
      if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
      this.reconnectTimer = void 0;
      this.stopHeartbeat();
      const socket = this.socket;
      this.socket = void 0;
      this.failPending();
      this.setStatus("closed");
      if (socket) {
        await new Promise((resolve) => {
          const timer = setTimeout(resolve, 300);
          unref(timer);
          socket.onclose = () => {
            clearTimeout(timer);
            resolve();
          };
          try {
            socket.close();
          } catch {
            clearTimeout(timer);
            resolve();
          }
        });
      }
    }
    // -----------------------------------------------------------------------------------------
    // Internals
    // -----------------------------------------------------------------------------------------
    request(verb, path, params, data, ignoreResponse) {
      const socket = this.socket;
      if (!socket || socket.readyState !== OPEN || !this.connected) {
        return Promise.reject(new ConnectionLost(verb, path));
      }
      if (/\s/.test(path)) {
        return Promise.reject(new UAError("invalid_path", `${verb} ${JSON.stringify(path)}: a path with whitespace cannot be sent to LUNA`, { cmd: verb, path }));
      }
      if (ignoreResponse) {
        socket.send(encodeRequest(verb, path, params, data));
        return Promise.resolve(void 0);
      }
      const id = `r${this.nextId++}`;
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          this.pending.delete(id);
          this.log("warn", `${verb} ${path} timed out`, { verb, path, ms: this.requestTimeoutMs });
          reject(new RequestTimeout(verb, path, this.requestTimeoutMs));
        }, this.requestTimeoutMs);
        unref(timer);
        this.pending.set(id, { verb, path, resolve, reject, timer });
        socket.send(encodeRequest(verb, path, { ...params, [this.idKey]: id }, data));
      });
    }
    fireAndForget(verb, path, params) {
      const socket = this.socket;
      if (!socket || socket.readyState !== OPEN) return;
      socket.send(encodeRequest(verb, appendParams(path, { ignore_response: "1" }), params));
    }
    sendSubscribe(sub) {
      const params = sub.recursive ? { recursive: "1" } : {};
      if (sub.wireExcluded !== "") params["excluded_names"] = sub.wireExcluded;
      this.fireAndForget("subscribe", sub.path, params);
    }
    /** Recompute what `sub` leaves out; true when it changed. */
    updateExclusions(sub) {
      const next = sub.recursive ? sharedExclusions(sub.excluded.values()) : "";
      if (next === sub.wireExcluded) return false;
      sub.wireExcluded = next;
      return true;
    }
    resubscribeAll() {
      for (const sub of this.subscriptions.values()) this.sendSubscribe(sub);
    }
    handleFrame(data) {
      if (typeof data !== "string") return;
      const message = decodeMessage(data);
      if (!message) return;
      for (const entry of expandMulti(message)) {
        const id = correlationId(entry, this.idKey);
        if (id !== void 0) {
          const pending3 = this.pending.get(id);
          if (!pending3) continue;
          this.pending.delete(id);
          clearTimeout(pending3.timer);
          if (entry.error !== void 0) {
            pending3.reject(new UAError(entry.error, `${pending3.verb} ${pending3.path}: ${entry.error}`, { cmd: pending3.verb, path: pending3.path }));
          } else {
            pending3.resolve(entry.data);
          }
          continue;
        }
        if (entry.parameters && "ignore_response" in entry.parameters) continue;
        const event = toEvent(entry);
        let delivered = false;
        for (const sub of this.subscriptions.values()) {
          if (!eventMatches(sub.path, event.path)) continue;
          delivered = true;
          for (const handler of sub.handlers) {
            try {
              handler(event);
            } catch (err) {
              this.log("error", "subscription handler threw", { path: event.path, error: err });
            }
          }
        }
        if (!delivered) this.onUnhandled?.(entry);
      }
    }
    failPending() {
      for (const [id, p] of this.pending) {
        clearTimeout(p.timer);
        this.pending.delete(id);
        p.reject(new ConnectionLost(p.verb, p.path));
      }
    }
    scheduleReconnect() {
      if (this.closed || !this.reconnectEnabled || !this.everConnected || this.reconnectTimer) return;
      const delay = this.reconnectDelay;
      this.reconnectDelay = Math.min(this.reconnectDelay * 2, this.reconnectMaxMs);
      this.log("info", `reconnecting to ${this.url} in ${delay} ms`, { url: this.url, delayMs: delay });
      this.reconnectTimer = setTimeout(() => {
        this.reconnectTimer = void 0;
        if (this.closed) return;
        this.open().catch(() => {
        });
      }, delay);
      unref(this.reconnectTimer);
    }
    startHeartbeat() {
      if (!this.heartbeatEnabled) return;
      this.get("/status/timeout_ms", { flatvalue: true }).then((data) => {
        const timeoutMs = Number(propertyValue(data));
        if (!Number.isFinite(timeoutMs) || timeoutMs <= 0 || this.closed || !this.connected) return;
        const interval = Math.max(1e3, Math.floor(timeoutMs / 2));
        this.stopHeartbeat();
        this.heartbeatTimer = setInterval(() => {
          if (!this.connected) return;
          this.fireAndForget("get", "/ping", {});
        }, interval);
        unref(this.heartbeatTimer);
      }).catch(() => {
      });
    }
    stopHeartbeat() {
      if (this.heartbeatTimer) clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = void 0;
    }
    setStatus(status, detail) {
      if (this.status === status) return;
      this.status = status;
      this.log(status === "disconnected" && this.everConnected && !this.closed ? "warn" : "debug", `${this.url} ${status}`, { url: this.url, status });
      for (const listener of this.statusListeners) {
        try {
          listener(status, detail);
        } catch (err) {
          this.log("error", "status listener threw", { status, error: err });
        }
      }
    }
  };

  // src/wire/mock-automation.ts
  function toDouble(v) {
    if (v instanceof FloatLiteral) return v.value;
    return typeof v === "number" && Number.isFinite(v) ? v : 0;
  }
  function bps(e, ctl) {
    return e.children(`${ctl}/automation`).map((id) => ({ path: `${ctl}/automation/${id}`, tick: Number(e.value(`${ctl}/automation/${id}`, "start")), value: Number(e.value(`${ctl}/automation/${id}`, "value")) })).sort((a, b) => a.tick - b.tick);
  }
  function insertBp(e, ctl, tick, value) {
    e.addNode(`${ctl}/automation/${e.nextRow()}`, { properties: { start: tick, value } });
  }
  function clearRange(e, ctl, a, b) {
    for (const bp of bps(e, ctl)) if (bp.tick >= a && bp.tick <= b) e.removeNode(bp.path);
  }
  function trimAt(e, ctl, tick, value) {
    for (const bp of bps(e, ctl)) if (bp.tick === tick) e.setValue(bp.path, "value", value);
  }
  function maxBefore(e, ctl, tick) {
    const t = bps(e, ctl).filter((b) => b.tick < tick).map((b) => b.tick);
    return t.length ? Math.max(...t) : void 0;
  }
  function minAfter(e, ctl, tick) {
    const t = bps(e, ctl).filter((b) => b.tick > tick).map((b) => b.tick);
    return t.length ? Math.min(...t) : void 0;
  }
  function curve(points, staticValue) {
    return (tick) => {
      if (points.length === 0) return staticValue;
      const first = points[0];
      const last = points[points.length - 1];
      if (tick <= first.tick) return first.value;
      if (tick >= last.tick) return last.value;
      let i = 1;
      while (points[i].tick <= tick) i++;
      const prev = points[i - 1];
      const next = points[i];
      return prev.value + (next.value - prev.value) * (tick - prev.tick) / (next.tick - prev.tick);
    };
  }
  function write(e, ctl, start, stop, value) {
    const points = bps(e, ctl);
    const at = curve(points, Number(e.value(ctl, "value") ?? 0));
    const startAnchor = at(start - 1);
    const stopAnchor = at(stop);
    const has = points.length > 0;
    const anchorBefore = (loc) => {
      if (loc <= 0) return;
      const before = maxBefore(e, ctl, loc);
      if (!has || before === void 0 || before < loc - 1) insertBp(e, ctl, loc - 1, startAnchor);
    };
    if (start < stop) {
      clearRange(e, ctl, start, stop - 1);
      anchorBefore(start);
      if (has) {
        const after = minAfter(e, ctl, start);
        if (after !== void 0 && after === stop) insertBp(e, ctl, stop - 1, value);
        else if (stopAnchor !== value) {
          insertBp(e, ctl, stop - 1, value);
          insertBp(e, ctl, stop, stopAnchor);
        }
      } else {
        insertBp(e, ctl, stop - 1, value);
        insertBp(e, ctl, stop, stopAnchor);
      }
    } else {
      anchorBefore(start);
      if (has) {
        let after = minAfter(e, ctl, start);
        if (after !== void 0 && after > start + 1) {
          const anchor = minAfter(e, ctl, after);
          if (anchor !== void 0 && anchor === after + 1) {
            after = anchor;
            clearRange(e, ctl, after - 1, after - 1);
          }
          insertBp(e, ctl, after - 1, value);
        }
      }
    }
    clearRange(e, ctl, start, start);
    insertBp(e, ctl, start, value);
  }
  function trim(e, h, ctl, start, stop, delta) {
    const out = /^(.*\/outputs\/[^/]+)\/controls\/[^/]+$/.exec(ctl);
    if (out && e.has(`${out[1]}/controls/gain_trim`)) h.zeroControl(`${out[1]}/controls/gain_trim`);
    const points = bps(e, ctl);
    const at = curve(points, Number(e.value(ctl, "value") ?? 0));
    const startAnchor = at(start - 1);
    const stopAnchor = at(stop);
    if (points.length === 0) {
      if (start > 0) insertBp(e, ctl, start - 1, startAnchor);
      insertBp(e, ctl, start, startAnchor + delta);
      if (start < stop) {
        insertBp(e, ctl, stop - 1, startAnchor + delta);
        insertBp(e, ctl, stop, stopAnchor);
      }
      return;
    }
    const before = maxBefore(e, ctl, start);
    if (before === void 0 || before < start - 1) insertBp(e, ctl, start - 1, startAnchor);
    if (start < stop) {
      const startValue2 = at(start);
      const stopValue = at(stop - 1);
      const after2 = minAfter(e, ctl, stop - 1);
      if (after2 === void 0 || after2 > stop) insertBp(e, ctl, stop, stopAnchor);
      let foundStart = false;
      let foundStop = false;
      const seen = /* @__PURE__ */ new Set();
      for (const bp of bps(e, ctl)) {
        if (bp.tick < start || bp.tick >= stop || seen.has(bp.tick)) continue;
        seen.add(bp.tick);
        trimAt(e, ctl, bp.tick, bp.value + delta);
        if (bp.tick === start) foundStart = true;
        if (bp.tick === stop - 1) foundStop = true;
      }
      if (!foundStart) insertBp(e, ctl, start, startValue2 + delta);
      if (!foundStop) insertBp(e, ctl, stop - 1, stopValue + delta);
      return;
    }
    const startValue = at(start);
    const after = minAfter(e, ctl, start);
    if (after !== void 0) {
      const afterValue = at(after);
      const anchor = minAfter(e, ctl, after);
      if (anchor !== void 0 && anchor === after + 1) trimAt(e, ctl, after, afterValue + delta);
      else insertBp(e, ctl, after - 1, afterValue + delta);
    }
    const atOrAfter = minAfter(e, ctl, start - 1);
    if (atOrAfter === start) trimAt(e, ctl, start, startValue + delta);
    else insertBp(e, ctl, start, startValue + delta);
  }
  function controlValuesCommand(command, base, e, h) {
    return (data) => {
      const body = data ?? {};
      const path = `${base}/${command}`;
      const refuse = (why) => new UAError("uasrv.invalid_property", `${command}: ${why}`, { cmd: "post", path });
      let start;
      let stop;
      if (body.start !== void 0 && body.stop !== void 0) {
        start = Math.trunc(Number(body.start));
        stop = Math.trunc(Number(body.stop));
      } else {
        const ctx = `${base}/contexts/${body.context_type ?? ""}`;
        if (!body.context_type || !e.has(ctx)) throw refuse("no range and no context");
        start = Number(e.value(ctx, "selection_start") ?? 0);
        stop = Number(e.value(ctx, "selection_stop") ?? 0);
      }
      const entries = (Array.isArray(body.controls) ? body.controls : []).filter((c) => typeof c === "object" && c !== null && "control_uid" in c && "value" in c).map((c) => ({ uid: String(c.control_uid), value: Math.fround(toDouble(c.value)) }));
      if (entries.length === 0) throw refuse("no controls");
      const paths = entries.map((c) => e.controlPathByUid(c.uid));
      if (paths.some((p) => p === void 0)) throw new UAError("device.database_error", `${command}: unknown control`, { cmd: "post", path });
      entries.forEach((c, i) => command === "write_control_values" ? write(e, paths[i], start, stop, c.value) : trim(e, h, paths[i], start, stop, c.value));
      return null;
    };
  }
  function addClipChildren(e, clipPath, addControl) {
    if (!e.has(`${clipPath}/controls/gain`)) addControl(`${clipPath}/controls/gain`, Number(e.value(clipPath, "gain") ?? 0));
    if (!e.has(`${clipPath}/warps`)) e.addNode(`${clipPath}/warps`);
  }
  var ZONE_NS = 3e7;
  function warps(e, clip) {
    return e.children(`${clip}/warps`).map((id) => ({ path: `${clip}/warps/${id}`, rowid: Number(id), start: Number(e.value(`${clip}/warps/${id}`, "start")), source: Number(e.value(`${clip}/warps/${id}`, "source_start")) }));
  }
  function warpCommands(base, e, h) {
    const err = (code, cmd, why) => new UAError(code, `${cmd}: ${why}`, { cmd: "post", path: `${base}/${cmd}` });
    return {
      set_warp: (data) => {
        const body = data ?? {};
        if (!body.playlist_uid || body.start === void 0 || body.source_start === void 0) return null;
        const inPlaylist = `${base}/playlists/${body.playlist_uid}/clips/${body.clip_uid ?? ""}`;
        const clip = e.has(inPlaylist) ? inPlaylist : void 0;
        if (!clip) throw err("device.database_error", "set_warp", "no such clip");
        const start = Math.trunc(Number(body.start)) + Math.trunc(Number(body.move ?? 0));
        const source = Math.trunc(Number(body.source_start));
        const rows = warps(e, clip);
        const conflict = (others) => others.some((w) => w.start === start || w.source === source);
        if (body.rowid !== void 0) {
          const row = rows.find((w) => w.rowid === Number(body.rowid));
          if (!row) return null;
          if (conflict(rows.filter((w) => w !== row))) throw err("uasrv.invalid_object", "set_warp", "warp conflict");
          e.setValue(row.path, "start", start);
          e.setValue(row.path, "source_start", source);
          e.setValue(row.path, "warp_type", 0);
          return null;
        }
        const near = rows.find((w) => Math.abs(w.source - source) <= ZONE_NS);
        if (near) return { rowid: near.rowid };
        if (conflict(rows)) throw err("uasrv.invalid_object", "set_warp", "warp conflict");
        const rowid = e.nextRow();
        e.addNode(`${clip}/warps/${rowid}`, { properties: { warp_type: 0, start, source_start: source, start_original: start, source_start_original: source } });
        return { rowid };
      },
      delete_warp: (data) => {
        const body = data ?? {};
        if (!body.clip_uid || body.start === void 0) throw err("uasrv.invalid_property", "delete_warp", "clip_uid and start are required");
        const clip = e.findClip(base, body.clip_uid);
        if (!clip) return null;
        const start = Number(body.start);
        for (const w of warps(e, clip)) {
          if (body.stop === void 0 ? w.start === start : w.start > start && w.start < Number(body.stop)) e.removeNode(w.path);
        }
        return null;
      },
      remove_tce: (data) => {
        const body = data ?? {};
        const uids = Array.isArray(body.clip_uid) ? body.clip_uid : body.clip_uid ? [body.clip_uid] : [];
        if (uids.length === 0) throw err("uasrv.invalid_property", "remove_tce", "clip_uid is required");
        const clips = uids.map((u) => e.findClip(base, String(u)));
        if (clips.some((c) => c === void 0)) throw err("device.database_error", "remove_tce", "no such clip");
        if (clips.some((c) => Number(e.value(c, "clip_type") ?? 0) !== 0)) throw err("uasrv.invalid_object", "remove_tce", "not an audio clip");
        for (const clip of clips) {
          for (const w of warps(e, clip)) e.removeNode(w.path);
          const start = Number(e.value(clip, "start") ?? 0);
          const span = (Number(e.value(clip, "source_stop") ?? 0) - Number(e.value(clip, "source_start") ?? 0)) / 1e9;
          const stop = h.tickAfter(base, start, span);
          e.setValue(clip, "stop", stop);
          const ctx = `${base}/contexts/${body.context_type ?? "main"}`;
          if (e.has(ctx)) {
            e.setValue(ctx, "selection_start", start);
            e.setValue(ctx, "selection_stop", stop);
          }
        }
        return null;
      }
    };
  }

  // src/wire/mock-parity.ts
  var ATTRIBUTE_BITS = { edit: 1, mix: 2, plugin: 4, send: 8, all: 15, mix_and_edit: 3, unknown: 0, "": 0 };
  var ATTRIBUTE_NAMES = ["edit", "mix", "plugin", "send"];
  function groupAttributeBits(csv) {
    let bits = 0;
    for (const token of csv.split(/[, ]/)) {
      const bit = ATTRIBUTE_BITS[token];
      if (bit === void 0) return void 0;
      bits |= bit;
    }
    return bits;
  }
  function groupAttributeCsv(bits) {
    return ATTRIBUTE_NAMES.filter((_, i) => (bits & 1 << i) !== 0).join(",");
  }
  var isNil = (uid) => typeof uid !== "string" || uid === "" || /^0+$/.test(uid.replaceAll("-", ""));
  function groupCommands(sessionUid) {
    const base = `/sessions/${sessionUid}`;
    const groups = `${base}/groups`;
    const err = (code, command, why) => new UAError(code, `${command}: ${why}`, { cmd: "post", path: `${base}/${command}` });
    const channelKind = (engine, uid) => engine.has(`${base}/tracks/${uid}`) ? "track" : engine.has(`${base}/buses/${uid}`) ? "bus" : void 0;
    const addMember = (engine, command, group, uid) => {
      const kind = channelKind(engine, uid);
      if (!kind) throw err("device.database_error", command, `no track or bus ${uid}`);
      engine.addNode(`${group}/members/${engine.nextRow()}`, { properties: { track_uid: kind === "track" ? uid : null, bus_uid: kind === "bus" ? uid : null } });
    };
    const members = (engine, group) => engine.children(`${group}/members`).map((row) => ({ row, uid: String(engine.value(`${group}/members/${row}`, "track_uid") ?? engine.value(`${group}/members/${row}`, "bus_uid") ?? "") }));
    const sorted = (engine) => [...engine.children(groups)].sort((a, b) => Number(engine.value(`${groups}/${a}`, "order") ?? 0) - Number(engine.value(`${groups}/${b}`, "order") ?? 0));
    return {
      new_group: (data, engine) => {
        const body = data ?? {};
        if (body.group_attributes === void 0) throw err("uasrv.missing_field", "new_group", "group_attributes is required");
        const bits = groupAttributeBits(String(body.group_attributes));
        if (bits === void 0) throw err("uasrv.invalid_property", "new_group", "unknown group attribute");
        if (body.uid !== void 0 && isNil(body.uid)) throw err("uasrv.invalid_property", "new_group", "uid is not a uuid");
        const uid = body.uid !== void 0 ? String(body.uid) : `group${engine.nextRow()}`;
        if (engine.has(`${groups}/${uid}`)) throw err("device.database_error", "new_group", "uid already names a group");
        const baseName = body.name !== void 0 ? String(body.name) : "New Group";
        let name = baseName;
        if (body.make_name_unique === true) {
          const taken = new Set(engine.children(groups).map((g) => engine.value(`${groups}/${g}`, "name")));
          for (let n = 2; taken.has(name); n++) name = `${baseName} ${n}`;
        }
        const tracks = Array.isArray(body.tracks) ? body.tracks : [];
        const memberUids = tracks.map((m) => typeof m === "string" ? m : typeof m === "object" && m !== null ? m.track_uid : void 0).filter((m) => typeof m === "string");
        for (const m of memberUids) if (!channelKind(engine, m)) throw err("device.database_error", "new_group", `no track or bus ${m}`);
        const order = Math.max(0, ...engine.children(groups).map((g) => Number(engine.value(`${groups}/${g}`, "order") ?? 0))) + 1;
        engine.addNode(`${groups}/${uid}`, { properties: { uid, name, group_attributes: groupAttributeCsv(bits), order } });
        engine.addNode(`${groups}/${uid}/members`);
        for (const m of memberUids) addMember(engine, "new_group", `${groups}/${uid}`, m);
        return { uid };
      },
      delete_group: (data, engine) => {
        const body = data ?? {};
        if (body.uid === void 0) throw err("uasrv.missing_field", "delete_group", "uid is required");
        const path = `${groups}/${String(body.uid)}`;
        if (!engine.has(path)) throw err("device.database_error", "delete_group", "no such group");
        engine.removeNode(path);
        return null;
      },
      add_group_members: (data, engine) => {
        const body = data ?? {};
        if (body.uid === void 0 || body.tracks === void 0) throw err("uasrv.missing_field", "add_group_members", "uid and tracks are required");
        const group = `${groups}/${String(body.uid)}`;
        if (!engine.has(group)) throw err("device.database_error", "add_group_members", "no such group");
        const uids = (Array.isArray(body.tracks) ? body.tracks : []).map(String);
        for (const m of uids) if (!channelKind(engine, m)) throw err("device.database_error", "add_group_members", `no track or bus ${m}`);
        for (const m of uids) addMember(engine, "add_group_members", group, m);
        return null;
      },
      remove_group_members: (data, engine) => {
        const body = data ?? {};
        if (body.uid === void 0 || body.tracks === void 0) throw err("uasrv.missing_field", "remove_group_members", "uid and tracks are required");
        const group = `${groups}/${String(body.uid)}`;
        const gone = new Set((Array.isArray(body.tracks) ? body.tracks : []).map(String));
        if (!engine.has(group)) return null;
        for (const m of members(engine, group)) if (gone.has(m.uid)) engine.removeNode(`${group}/members/${m.row}`);
        return null;
      },
      /**
       * Moves the dragged groups to just AFTER `before_uid`, or to the front when it is absent
       * or nil, and renumbers `order` from 1. An unknown uid changes nothing and still answers
       * success (fact 217).
       */
      group_change_order: (data, engine) => {
        if (typeof data !== "object" || data === null) throw err("uasrv.invalid_type", "group_change_order", "payload must be an object");
        const body = data;
        if (isNil(body.session_uid)) throw err("uasrv.invalid_property", "group_change_order", "session_uid is required");
        if (!Array.isArray(body.dragged_uids)) throw err("uasrv.invalid_property", "group_change_order", "dragged_uids must be an array");
        if (body.dragged_uids.some((u) => typeof u !== "string" || isNil(u))) throw err("uasrv.invalid_property", "group_change_order", "dragged_uids must be uuids");
        const dragged = body.dragged_uids;
        if (!dragged.length) return null;
        const existing = sorted(engine);
        const before = isNil(body.before_uid) ? void 0 : String(body.before_uid);
        if (dragged.some((u) => !existing.includes(u)) || before !== void 0 && !existing.includes(before)) return null;
        const rest = existing.filter((u) => !dragged.includes(u));
        const at = before === void 0 ? 0 : rest.indexOf(before) + 1;
        if (before !== void 0 && at === 0) return null;
        const next = [...rest.slice(0, at), ...dragged, ...rest.slice(at)];
        if (new Set(next).size !== existing.length) return null;
        next.forEach((u, i) => {
          if (engine.value(`${groups}/${u}`, "order") !== i + 1) engine.setValue(`${groups}/${u}`, "order", i + 1);
        });
        return null;
      },
      /**
       * The tracks an operation on `track_uid` reaches (fact 218): the context selection when it
       * holds the track (selection grouping on), else the track, plus every member of a group
       * holding the track whose attributes share a bit with `group_attributes`.
       */
      group_affected_tracks: (data, engine) => {
        const body = data ?? {};
        if (body.track_uid === void 0 || body.group_attributes === void 0) throw err("uasrv.missing_field", "group_affected_tracks", "track_uid and group_attributes are required");
        const bits = groupAttributeBits(String(body.group_attributes));
        if (bits === void 0) throw err("uasrv.invalid_value", "group_affected_tracks", "unknown group attribute");
        const contextType = body.context_type === void 0 ? "main" : String(body.context_type);
        if (!/^(main|editor|alt_?\d+)$/.test(contextType)) throw err("uasrv.invalid_value", "group_affected_tracks", "unknown context_type");
        const src = String(body.track_uid);
        const ctx = `${base}/contexts/${contextType}`;
        const selection = (engine.has(ctx) ? engine.value(ctx, "selection_tracks") : null) ?? [];
        const grouping = !engine.has(ctx) || engine.value(ctx, "selection_grouping") !== false;
        const out = new Set(grouping && selection.includes(src) ? selection : [src]);
        const suspended = engine.has(ctx) && engine.value(ctx, "groups_suspended") === true;
        if (!suspended) {
          for (const g of engine.children(groups)) {
            const attrs = groupAttributeBits(String(engine.value(`${groups}/${g}`, "group_attributes") ?? "")) ?? 0;
            if ((attrs & bits) === 0) continue;
            const list = members(engine, `${groups}/${g}`).map((m) => m.uid);
            if (list.includes(src)) for (const m of list) out.add(m);
          }
        }
        return { tracks: [...out] };
      }
    };
  }
  function midiOutputCommand(sessionUid) {
    const base = `/sessions/${sessionUid}`;
    const path = `${base}/contexts/main/commands/set_midi_output_assignments`;
    const fail = (code, why) => new UAError(code, `set_midi_output_assignments: ${why}`, { cmd: "post", path });
    return (data, engine) => {
      const body = typeof data === "object" && data !== null ? data : {};
      if (body.track_uid === void 0 || body.devices === void 0 || body.tracks === void 0) throw fail("uasrv.invalid_type", "track_uid, devices and tracks are required");
      if (!Array.isArray(body.devices) || !Array.isArray(body.tracks)) throw fail("uasrv.invalid_object", "devices and tracks must be arrays");
      const read = (list) => list.filter((e) => typeof e === "object" && e !== null && !Array.isArray(e)).map((e) => {
        if (!("channel" in e) || !("value" in e)) throw fail("uasrv.missing_field", "each entry needs value and channel");
        return { value: String(e["value"]), channel: Math.trunc(Number(e["channel"])) };
      });
      const devices = read(body.devices);
      const tracks = read(body.tracks);
      const src = `${base}/tracks/${String(body.track_uid)}`;
      if (!engine.has(src)) throw fail("device.database_error", "no such track");
      for (const t of tracks) if (!engine.has(`${base}/tracks/${t.value}`) && !engine.has(`${base}/buses/${t.value}`)) throw fail("device.database_error", `no track or bus ${t.value}`);
      const folder = `${src}/midi_output_assignments`;
      if (!engine.has(folder)) engine.addNode(folder);
      for (const row2 of [...engine.children(folder)]) engine.removeNode(`${folder}/${row2}`);
      const row = (props, channel) => {
        const uid = `moa${engine.nextRow()}`;
        engine.addNode(`${folder}/${uid}`, { properties: { uid, destination_track_uid: null, destination_bus_uid: null, effect_uid: null, midi_device: null, midi_output_channel: channel, ...props } });
      };
      for (const d of devices) row({ midi_device: d.value }, d.channel);
      for (const t of tracks) row(engine.has(`${base}/tracks/${t.value}`) ? { destination_track_uid: t.value } : { destination_bus_uid: t.value }, t.channel);
      return null;
    };
  }
  var suppressions = /* @__PURE__ */ new WeakMap();
  var KNOWN_OWNERS = /* @__PURE__ */ new Set(["dashboard", "luna_play", "catalog", "universe"]);
  function progressSuppressions(engine) {
    let map = suppressions.get(engine);
    if (!map) suppressions.set(engine, map = /* @__PURE__ */ new Map());
    return map;
  }
  function progressSuppressionCommands() {
    const parse = (data, command) => {
      const raw = typeof data === "object" && data !== null ? data.suppression_uid : void 0;
      const path = `/gui/${command}`;
      if (typeof raw !== "string") throw new UAError("uasrv.missing_field", `${command}: suppression_uid is required`, { cmd: "post", path });
      const hex = raw.replaceAll("-", "").toLowerCase();
      if (!/^[0-9a-f]{32}$/.test(hex) || /^0+$/.test(hex)) throw new UAError("uasrv.invalid_value", `${command}: suppression_uid is not a uuid`, { cmd: "post", path });
      return hex;
    };
    return {
      add_progress_suppression: (data, engine) => {
        const uid = parse(data, "add_progress_suppression");
        const owner = data.owner;
        const path = "/gui/add_progress_suppression";
        if (owner !== void 0 && owner !== null && typeof owner !== "string") throw new UAError("uasrv.invalid_type", "add_progress_suppression: owner must be a string", { cmd: "post", path });
        if (typeof owner === "string" && !KNOWN_OWNERS.has(owner)) throw new UAError("uasrv.invalid_value", "add_progress_suppression: unknown owner", { cmd: "post", path });
        const map = progressSuppressions(engine);
        if (map.has(uid)) throw new UAError("uasrv.invalid_value", "add_progress_suppression: handle already held", { cmd: "post", path });
        map.set(uid, typeof owner === "string" ? owner : "legacy");
        return null;
      },
      remove_progress_suppression: (data, engine) => {
        const uid = parse(data, "remove_progress_suppression");
        if (!progressSuppressions(engine).delete(uid)) throw new UAError("uasrv.invalid_value", "remove_progress_suppression: no such handle", { cmd: "post", path: "/gui/remove_progress_suppression" });
        return null;
      }
    };
  }
  function resetWebClient(engine, owner) {
    const map = progressSuppressions(engine);
    for (const [uid, o] of [...map]) if (o === owner || o === "legacy") map.delete(uid);
  }

  // src/model/taper.ts
  var TABLES = {
    "+18": [
      [18, 1],
      [6, 0.8153846154],
      [0, 0.7230769231],
      [-6, 0.6307692308],
      [-9, 0.5846153846],
      [-12, 0.5384615385],
      [-18, 0.4461538462],
      [-28, 0.3408906883],
      [-32, 0.2987854251],
      [-40, 0.2503005766],
      [-56, 0.1533308796],
      [-86, 0.05163596439],
      [-144, 0]
    ],
    "+12": [
      [12, 1],
      [6, 0.8909090909],
      [0, 0.7818181818],
      [-6, 0.6727272727],
      [-9, 0.6181818182],
      [-12, 0.5636363636],
      [-18, 0.4713286713],
      [-28, 0.3536816125],
      [-32, 0.306622789],
      [-40, 0.2550098857],
      [-56, 0.1517840793],
      [-86, 0.05008916404],
      [-144, 0]
    ],
    "+12Neve": [
      [12, 1],
      [6, 0.8553345389],
      [0, 0.7106690778],
      [-6, 0.5660036166],
      [-9, 0.4936708861],
      [-11.33, 0.4374924653],
      [-12, 0.4323257023],
      [-18, 0.3860561823],
      [-40, 0.2164012758],
      [-57.025, 0.08511151296],
      [-66, 0.05023154281],
      [-76.35, 0.02229632013],
      [-85.61, 0.008514507365],
      [-96, 0.002065097061],
      [-144, 0]
    ],
    API: [
      [12, 1],
      [11.1722, 0.9367],
      [9.4764, 0.8734],
      [7.4751, 0.8101],
      [4.966, 0.7468],
      [2.6192, 0.6835],
      [0.7171, 0.6203],
      [0, 0.59423],
      [-1.0243, 0.557],
      [-3.1383, 0.4937],
      [-6.3115, 0.4304],
      [-11.4058, 0.3671],
      [-15.9097, 0.3038],
      [-19.9252, 0.2405],
      [-23.3901, 0.1772],
      [-29.3541, 0.1139],
      [-53.8287, 0.0506],
      [-144, 0]
    ],
    "+6": [
      [6, 1],
      [0, 0.88],
      [-6, 0.76],
      [-9, 0.7],
      [-12, 0.64],
      [-18, 0.52],
      [-28, 0.3661538462],
      [-32, 0.3190950226],
      [-40, 0.2674821194],
      [-56, 0.1642563129],
      [-86, 0.06256139769],
      [-144, 0]
    ],
    "+0": [
      [0, 1],
      [-6, 0.8666666667],
      [-9, 0.8],
      [-12, 0.7333333333],
      [-18, 0.6],
      [-28, 0.3777777778],
      [-32, 0.3277777778],
      [-40, 0.2550505051],
      [-56, 0.1750505051],
      [-86, 0.08130050505],
      [-144, 0]
    ],
    preamp: [
      [0, 0],
      [60, 1]
    ],
    volt_monitor_gain: [
      [0, 0],
      [100, 1]
    ]
  };
  var MARKS = {
    "+18": [
      [18, 12, 6, 0, -6, -12, -20, -32, -56, -144],
      [18, 0, -12, -32, -144]
    ],
    "+12": [
      [12, 6, 0, -6, -12, -20, -32, -56, -144],
      [12, 0, -12, -32, -144]
    ],
    "+12Neve": [
      [10, 5, 0, -5, -10, -20, -30, -40, -144],
      [10, 0, -10, -30, -144]
    ],
    API: [
      [10, 5, 0, -5, -10, -15, -20, -25, -35, -50, -144],
      [10, 0, -10, -30, -144]
    ],
    "+6": [
      [6, 0, -6, -12, -20, -32, -56, -144],
      [6, 0, -12, -32, -144]
    ],
    "+0": [
      [0, -6, -12, -18, -32, -56, -144],
      [0, -12, -32, -144]
    ],
    preamp: [
      [60, 50, 40, 30, 20, 10, 0],
      [60, 30, 0]
    ],
    volt_monitor_gain: [
      [100, 75, 50, 25, 0],
      [100, 50, 0]
    ]
  };
  var TAPERED_CONTROLS = /* @__PURE__ */ new Set(["gain", "gain_trim", "input_trim_left", "input_trim_right", "input_trim_mono", "sidechain_input_trim"]);
  function interpolate(points, x) {
    const first = points[0];
    const last = points[points.length - 1];
    if (x <= first[0]) return first[1];
    if (x >= last[0]) return last[1];
    let hi = 1;
    while (points[hi][0] < x) hi++;
    const [x0, y0] = points[hi - 1];
    const [x1, y1] = points[hi];
    return x1 === x0 ? y1 : y0 + (x - x0) / (x1 - x0) * (y1 - y0);
  }
  var Taper = class _Taper {
    constructor(name) {
      this.name = name;
      this.points = TABLES[name];
      this.byDb = [...this.points].sort((a, b) => a[0] - b[0]);
      this.byNormalized = this.points.map(([db, n]) => [n, db]).sort((a, b) => a[0] - b[0]);
      this.minDb = this.byDb[0][0];
      this.maxDb = this.byDb[this.byDb.length - 1][0];
    }
    name;
    static cache = /* @__PURE__ */ new Map();
    /** The default taper: what LUNA uses for a gain control whose `taper` is empty or unknown. */
    static DEFAULT_NAME = "+12";
    /** Every taper name LUNA defines, `none` aside. */
    static NAMES = Object.keys(TABLES);
    /** Lowest dB on the taper; for the dB tapers âˆ’144, which LUNA shows as âˆ’âˆž. */
    minDb;
    /** Highest dB on the taper: the top of the fader. */
    maxDb;
    /** LUNA's breakpoints as `[dB, normalized]`, highest dB first, as LUNA lists them. */
    points;
    byDb;
    byNormalized;
    /**
     * The taper LUNA uses for a `taper` property value. Empty, `null` and unknown names give
     * `+12`, as in LUNA; `none` gives `null`. The same name always gives the same object.
     *
     * @example
     * Luna.Taper.named('API')!.toNormalized(0);  // 0.59423
     * Luna.Taper.named('')!.name;                // '+12'
     * Luna.Taper.named('none');                  // null
     */
    static named(name) {
      if (name === "none") return null;
      const key = name && name in TABLES ? name : _Taper.DEFAULT_NAME;
      let taper = _Taper.cache.get(key);
      if (!taper) _Taper.cache.set(key, taper = new _Taper(key));
      return taper;
    }
    /**
     * The taper a control uses, from its `control_type` and `taper` properties: `null` for a
     * control LUNA gives no fader taper (pan, mute, a plugin parameter), `undefined` while the
     * control type has not arrived.
     *
     * @example
     * Luna.Taper.forControl('gain', null)?.name;   // '+12'
     * Luna.Taper.forControl('pan', null);          // null
     */
    static forControl(controlType, taper) {
      if (controlType === void 0) return void 0;
      return TAPERED_CONTROLS.has(controlType) ? _Taper.named(taper) : null;
    }
    /**
     * The 0..1 fader position for a dB value, clamped to the taper's range.
     *
     * @example
     * Luna.Taper.named('+12')!.toNormalized(-6);   // 0.6727
     */
    toNormalized(db) {
      return interpolate(this.byDb, db);
    }
    /**
     * The dB value at a 0..1 fader position, clamped to the taper's range.
     *
     * @example
     * Luna.Taper.named('+12')!.toDb(1);   // 12
     */
    toDb(normalized) {
      return interpolate(this.byNormalized, normalized);
    }
    /**
     * The dB values to draw fader hash marks at, top first. The last is {@link minDb}, which
     * LUNA labels âˆž. Place each with {@link toNormalized}.
     *
     * @example
     * taper.marks();                    // [12, 6, 0, -6, -12, -20, -32, -56, -144] for +12
     * taper.marks({ compact: true });   // [12, 0, -12, -32, -144]
     */
    marks(options = {}) {
      return [...MARKS[this.name][options.compact ? 1 : 0]];
    }
  };

  // src/wire/mock-port.ts
  var LUNA_DEVICE_UID = "d37e009d693549a0b6ab1da3fad05443";
  var SESSION_TYPES = ["default", "multi", "history", "template", "track_preset", "device_mixer", "volt", "standalone"];
  var WORKSPACE_SESSION_TYPES = ["default", "multi", "history", "session_template", "track_preset", "device_mixer", "volt", "standalone"];
  var STAND_IN_SOURCE_NS = 1e9;
  var CLIP_GAIN_MIN_DB = -144;
  var CLIP_GAIN_MAX_DB = 48;
  var clampClipGain = (dB) => Math.min(CLIP_GAIN_MAX_DB, Math.max(CLIP_GAIN_MIN_DB, dB));
  function analysisCount(kind, payload) {
    if (typeof payload["count"] === "number") return payload["count"];
    const data = payload["data"];
    if (Array.isArray(data)) return data.length;
    if (kind === "transients") return (data?.["location"] ?? []).length;
    return 1;
  }
  var EMPTY_MIDI_TABLE = () => ({ operation: "update", row_ids: [], enabled: [], midi_data: [], tick: [], sysex: [] });
  function encodeMidiTable(operation, rows) {
    return {
      operation,
      row_ids: rows.map((r) => r.rowid),
      enabled: rows.map((r) => r.enabled),
      midi_data: rows.map((r) => (r.status & 255) << 16 | (r.data1 & 127) << 8 | r.data2 & 127),
      tick: rows.map((r) => r.tick),
      // LUNA's sysex column (fact 139): the message's bytes, null on every other row.
      sysex: rows.map((r) => r.sysex)
    };
  }
  function decodeMidiTable(value) {
    const table = value;
    return (table?.row_ids ?? []).map((rowid, i) => {
      const packed = table?.midi_data?.[i] ?? 0;
      return { rowid, tick: table?.tick?.[i] ?? 0, status: packed >>> 16 & 255, data1: packed >>> 8 & 127, data2: packed & 127, enabled: table?.enabled?.[i] !== false, sysex: table?.sysex?.[i] ?? null };
    });
  }
  var normalizeChordName = (name) => name.replace(/\u266D/g, "b").replace(/\u266F/g, "#");
  var MOCK_CHORD_QUALITIES = {
    "": [0, 4, 7],
    m: [0, 3, 7],
    min: [0, 3, 7],
    "7": [0, 4, 7, 10],
    maj7: [0, 4, 7, 11],
    m7: [0, 3, 7, 10],
    dim: [0, 3, 6],
    dim7: [0, 3, 6, 9],
    m7b5: [0, 3, 6, 10],
    aug: [0, 4, 8],
    "+": [0, 4, 8],
    sus2: [0, 2, 7],
    sus4: [0, 5, 7],
    sus: [0, 5, 7],
    "7sus4": [0, 5, 7, 10],
    "6": [0, 4, 7, 9],
    m6: [0, 3, 7, 9],
    add9: [0, 4, 7, 14],
    "9": [0, 4, 7, 10, 14],
    maj9: [0, 4, 7, 11, 14],
    m9: [0, 3, 7, 10, 14]
  };
  var LETTER_FIFTHS = { F: -1, C: 0, G: 1, D: 2, A: 3, E: 4, B: 5 };
  var MOCK_NOTE = "([A-Ga-g])(#|b)?";
  var MOCK_CHORD = new RegExp(`^${MOCK_NOTE}([^/]*?)\\s*(?:/\\s*${MOCK_NOTE})?$`);
  var noteFifths = (letter, accidental) => LETTER_FIFTHS[letter.toUpperCase()] + (accidental === "#" ? 7 : accidental === "b" ? -7 : 0);
  var fifthsPitchClass = (fifths) => (fifths * 7 % 12 + 12) % 12;
  function mockChordJson(name) {
    const trimmed = name.trim();
    if (["n.c.", "n.c", "nc", "n/c", "tacet"].includes(trimmed.toLowerCase())) return JSON.stringify({ name, no_chord: true });
    const m = MOCK_CHORD.exec(trimmed);
    if (!m) return JSON.stringify({ name });
    const quality = m[3];
    const intervals = MOCK_CHORD_QUALITIES[quality];
    if (!intervals) return /^(?:maj|min|m|dim|aug|sus|add|[0-9+\-(^#b])/i.test(quality) ? void 0 : JSON.stringify({ name });
    const rootFifths = noteFifths(m[1], m[2]);
    const bassFifths = m[4] === void 0 ? void 0 : noteFifths(m[4], m[5]);
    const root = fifthsPitchClass(rootFifths);
    const json = { name, root, bass: bassFifths === void 0 ? root : fifthsPitchClass(bassFifths), intervals, root_fifths: rootFifths };
    if (bassFifths !== void 0) json["bass_fifths"] = bassFifths;
    return JSON.stringify(json);
  }
  function groupByClip(rows) {
    const out = /* @__PURE__ */ new Map();
    for (const row of rows) {
      const uid = row.clip_uid;
      if (!uid) continue;
      out.set(uid, [...out.get(uid) ?? [], row]);
    }
    return out;
  }
  var ANALYSIS_IDLE = { signal_level_peak: -144, tempo: 0, instrument: null, stereo_detect: false };
  var ANALYSIS_RESULT = { signal_level: "signal_level_peak", tempo: "tempo", instrument: "instrument", stereo_detect: "stereo_detect" };
  function autoCreatesTrack(name) {
    const lower = name.toLowerCase();
    return lower !== "" && lower !== "mon" && !["talkback", "monitor", "mon ", "loopback"].some((f) => lower.includes(f));
  }
  function sdkTypeOf(pluginId) {
    if (pluginId.includes(".vst.")) return "vst";
    if (pluginId.includes(".vst3.")) return "vst3";
    if (pluginId.includes(".au.")) return "au";
    if (pluginId.startsWith("cloud:")) return "cloud";
    if (pluginId.startsWith("localml:")) return "localml";
    if (pluginId.startsWith("UAD ")) return "uad2";
    return "uadx";
  }
  function normalize(path) {
    const q = path.indexOf("?");
    const clean = q >= 0 ? path.slice(0, q) : path;
    const parts = clean.split("/").filter((p) => p.length > 0);
    return "/" + parts.join("/");
  }
  function parentOf(path) {
    return splitPath(path).node;
  }
  function wireFloat(value) {
    if (value instanceof FloatLiteral) return value.value;
    if (typeof value !== "number" || !Number.isFinite(value)) return 0;
    return Number.isInteger(value) ? 0 : value;
  }
  function faderTaper(p) {
    return Taper.forControl(String(p.get("control_type") ?? ""), p.get("taper")) ?? Taper.named(Taper.DEFAULT_NAME);
  }
  var FADER_ZERO = Taper.named(Taper.DEFAULT_NAME).toNormalized(0);
  function formatPan(real) {
    const n = Math.round(Math.abs(real));
    return n === 0 ? "C" : real < 0 ? `L${n}` : `R${n}`;
  }
  function parsePan(text) {
    const m = /^([LR])(\d+(?:\.\d+)?)$/.exec(text);
    if (m) return (m[1] === "L" ? -1 : 1) * Number(m[2]);
    return text === "C" ? 0 : Number(text) || 0;
  }
  var CONTROL_VIEWS = /* @__PURE__ */ new Set(["value", "real_value", "normalized_value", "string_value"]);
  var NULL_STRING_SELECTION = /* @__PURE__ */ new Set(["selection_start", "selection_stop", "selection_tracks", "selection_playlists", "selection_notes"]);
  var MOCK_CLOCK_MS = 100;
  var MOCK_GRIDS = /* @__PURE__ */ new Set(["bar", "beat", "ruler", "1_2", "1_4", "1_8", "1_16", "1_32", "1_64"]);
  var MOCK_GRID_MODIFIERS = /* @__PURE__ */ new Set(["normal", "dotted", "triplet", "swing"]);
  var WAV_HEAD_BYTES = 1 << 20;
  function decodeBase64(encoded) {
    const text = atob(encoded);
    const out = new Uint8Array(text.length);
    for (let i = 0; i < text.length; i++) out[i] = text.charCodeAt(i);
    return out;
  }
  function concatBytes(parts) {
    const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
    let at = 0;
    for (const p of parts) {
      out.set(p, at);
      at += p.length;
    }
    return out;
  }
  function wavInfo(bytes) {
    if (bytes.length < 12) return void 0;
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const tag = (at) => String.fromCharCode(bytes[at], bytes[at + 1], bytes[at + 2], bytes[at + 3]);
    if (tag(0) !== "RIFF" || tag(8) !== "WAVE") return void 0;
    let fmt;
    for (let at = 12; at + 8 <= bytes.length; ) {
      const id = tag(at);
      const size = view.getUint32(at + 4, true);
      if (id === "fmt " && at + 8 + 16 <= bytes.length) {
        fmt = { channels: view.getUint16(at + 10, true), sampleRate: view.getUint32(at + 12, true), blockAlign: view.getUint16(at + 20, true) };
      } else if (id === "data") {
        if (!fmt || !fmt.sampleRate || !fmt.blockAlign) return void 0;
        const frames = Math.floor(size / fmt.blockAlign);
        return { sampleRate: fmt.sampleRate, channels: fmt.channels, lengthNs: Math.round(frames / fmt.sampleRate * 1e9) };
      }
      at += 8 + size + size % 2;
    }
    return void 0;
  }
  var MOCK_UNDO_LIMIT = 64;
  var UNDO_ORIGIN = "00000000000000000000000000000000";
  function undoEntryName(controlPath) {
    const name = controlPath.slice(controlPath.lastIndexOf("/") + 1);
    const label = name === "gain" ? "Volume" : name.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    return `${label} Change`;
  }
  var MockEngine = class _MockEngine {
    nodes = /* @__PURE__ */ new Map();
    ports = /* @__PURE__ */ new Set();
    faults = /* @__PURE__ */ new Map();
    /** Every session uid ever added: LUNA never hands out one again, even after its session closes. */
    sessionUidsUsed = /* @__PURE__ */ new Set();
    pendingDeliveries = 0;
    settleWaiters = [];
    /** Every request any port made, oldest first. Useful for asserting what a model did. */
    requests = [];
    /** `set_touch` calls, as `<control path>:on|off`, oldest first. */
    touches = [];
    /** Transaction commands seen: `begin`, `commit`, `abort`. */
    transactions = [];
    /** Live MIDI LUNA delivered through `/sessions/send_midi` and `send_midi_all_notes_off`, oldest first. */
    midiSent = [];
    /** Every route `set_page` handed to a page, in order (fact 243). The mock only records them. */
    pageRoutes = [];
    compiledClipFades;
    chordStructure;
    clockEnabled;
    /** Running transport clocks by session path: the tick at `since` (ms, `Date.now()`). */
    clocks = /* @__PURE__ */ new Map();
    /** True while a clock writes `location`, so its own write does not re-anchor it. */
    clockWriting = false;
    holdBatchPushes;
    undoEntryDelayMs;
    stopSettleMs;
    /** Per session uid: when its record pass punched in (`Date.now()`), so a take lasts as long as the pass. */
    punchedAt = /* @__PURE__ */ new Map();
    /** Per session uid: undo entries, newest last, and the ones undone (fact 251). */
    undoHistories = /* @__PURE__ */ new Map();
    /** The last rowid handed out in `undo_queues`: one table for every session, never reused. */
    undoRowid = 1;
    /** Control values when a touch began, by control path. */
    touchStarts = /* @__PURE__ */ new Map();
    undoSerial = 0;
    /** Open transactions per session uid, oldest first: `true` for continuous (fact 249). */
    openTransactions = /* @__PURE__ */ new Map();
    /** Pushes held per session uid while a batch transaction is open on it (fact 74). */
    heldPushes = /* @__PURE__ */ new Map();
    /** Per playlist path: published compiled-clip node names by start tick, and the next name. */
    compiled = /* @__PURE__ */ new Map();
    constructor(options = {}) {
      this.clockEnabled = options.clock ?? true;
      this.compiledClipFades = options.compiledClipFades ?? true;
      this.chordStructure = options.chordStructure ?? true;
      this.holdBatchPushes = options.holdBatchPushes ?? false;
      this.undoEntryDelayMs = options.undoEntryDelayMs ?? 0;
      this.stopSettleMs = options.stopSettleMs ?? 0;
      this.nodes.set("/", { properties: /* @__PURE__ */ new Map(), readOnly: /* @__PURE__ */ new Set(), commands: /* @__PURE__ */ new Map(), children: [] });
      this.addNode("/status", { properties: { timeout_ms: 0, version: "mock", name: "LUNA" } });
      this.addNode("/sessions", {
        properties: { focused_session: "00000000000000000000000000000000" },
        // fact 245
        commands: {
          // Fact 152: the package takes the client's session_package_uid (else a new one) and is
          // listed in the workspace; session_type 'standalone' with standalone_id puts it in that
          // standalone sessions subfolder.
          new_session: (data, engine) => {
            const body = data ?? {};
            const uid = body.session_uid || engine.newSessionUid();
            const pkg = body.session_package_uid || `pkg_${uid}`;
            const name = body.name ?? "Untitled";
            const type = body.session_type !== void 0 && SESSION_TYPES.includes(body.session_type) ? body.session_type : "default";
            const directory = type === "standalone" && body.standalone_id !== void 0 ? `/tmp/standalone/${body.standalone_id}` : body.directory_path ?? "/tmp/Sessions";
            if (engine.has(`/workspace/sessions/${pkg}`)) engine.removeNode(`/workspace/sessions/${pkg}`);
            engine.offlinePackages.delete(pkg);
            const rowType = type === "template" ? "session_template" : type;
            engine.addPackage(pkg, { name, directoryPath: `${directory}/${name}`, sessionType: rowType, lastOpened: Date.now() });
            engine.addSession(uid, { name, focused: false, packageUid: pkg });
            engine.setValue(`/sessions/${uid}`, "loaded", false);
            return { session_package_uid: pkg, session_uid: uid };
          },
          open_session: (data, engine) => {
            const body = data ?? {};
            const uid = engine.newSessionUid();
            const row = body.session_package_uid ? `/workspace/sessions/${body.session_package_uid}` : void 0;
            const fileName2 = row && engine.has(row) ? engine.value(row, "file_name") : void 0;
            const name = typeof fileName2 === "string" ? fileName2.replace(/\.luna(template)?$/, "") : body.session_package_uid ?? "Opened";
            engine.addSession(uid, { name, focused: false, ...body.session_package_uid ? { packageUid: body.session_package_uid } : {} });
            engine.setValue(`/sessions/${uid}`, "loaded", false);
            if (row && engine.has(row)) engine.setValue(row, "last_opened", Date.now());
            if (row && engine.has(row) && engine.value(row, "session_type") === "standalone") engine.setValue(row, "session_type", "default");
            return { session_uid: uid };
          },
          load_session: (data, engine) => {
            const body = data ?? {};
            if (!body.session_uid || !engine.has(`/sessions/${body.session_uid}`)) {
              throw new UAError("uasrv.invalid_object", "load_session: unknown session", { cmd: "post", path: "/sessions/load_session" });
            }
            setTimeout(() => {
              if (engine.has(`/sessions/${body.session_uid}`)) {
                engine.setValue(`/sessions/${body.session_uid}`, "loaded", true);
                engine.setValue("/sessions", "focused_session", body.session_uid);
              }
            }, 5);
            return null;
          },
          // Fact 151: copies a template package into a new session, under the uid the client
          // sends (or a new one), which `load_session` then loads.
          new_session_from_template: (data, engine) => {
            const body = data ?? {};
            const pkg = body.session_package_uid ?? "";
            const template = `/workspace/sessions/${pkg}`;
            if (!pkg || !engine.has(template) || engine.offlinePackages.has(pkg)) {
              throw new UAError("device.filesystem_error", "post /sessions/new_session_from_template: device.filesystem_error", { cmd: "post", path: "/sessions/new_session_from_template" });
            }
            if (engine.value(template, "session_type") !== "session_template") {
              throw new UAError("device.database_error", "new_session_from_template: not a template", { cmd: "post", path: "/sessions/new_session_from_template" });
            }
            const uid = body.session_uid || engine.newSessionUid();
            const tracks = engine.templateTracks.get(pkg);
            engine.addSession(uid, { name: body.name ?? String(engine.value(template, "file_name") ?? "Untitled").replace(/\.lunatemplate$/, ""), focused: false, ...tracks ? { tracks } : {} });
            engine.setValue(`/sessions/${uid}`, "loaded", false);
            return { session_uid: uid };
          },
          // Fact 278, after deviced's Sesn_Service::DeleteSession: closes the package's open
          // sessions, moves its folder to the trash and drops its workspace row. LUNA refuses a
          // package that is playing; the mock does not model playback here.
          delete_session: (data, engine) => {
            const body = data ?? {};
            const pkg = (body.session_package_uid ?? "").replaceAll("-", "");
            if (!pkg) throw new UAError("uasrv.invalid_property", "post /sessions/delete_session: uasrv.invalid_property", { cmd: "post", path: "/sessions/delete_session" });
            for (const uid of engine.children("/sessions")) {
              if (String(engine.value(`/sessions/${uid}`, "session_package_uid") ?? "").replaceAll("-", "") === pkg) engine.removeNode(`/sessions/${uid}`);
            }
            if (engine.has(`/workspace/sessions/${pkg}`)) engine.removeNode(`/workspace/sessions/${pkg}`);
            return null;
          },
          close_session: (data, engine) => {
            const body = data ?? {};
            if (body.session_uid) engine.removeNode(`/sessions/${body.session_uid}`);
            return null;
          },
          // Facts 108 and 109, after deviced's Edit_SendMidi.
          send_midi: (data, engine) => {
            const body = data ?? {};
            const invalid = () => new UAError("uasrv.invalid_property", "post /sessions/send_midi: uasrv.invalid_property", { cmd: "post", path: "/sessions/send_midi" });
            if (body.sysex !== void 0) {
              const s = body.sysex;
              const ok = Array.isArray(s) && s.length >= 2 && s.length <= 65536 && s[0] === 240 && s[s.length - 1] === 247 && s.slice(1, -1).every((b) => Number.isInteger(b) && b >= 0 && b < 128);
              if (!ok || !body.midi_input_source || body.byte_0 !== void 0 || body.track_uid !== void 0 || body.tracks !== void 0) throw invalid();
              const sent = { bytes: [240, 0, 0], sysex: [...s], recordEnabled: false };
              engine.midiSent.push(engine.isMidiOutputPortUid(body.midi_input_source) ? { outputPortUid: body.midi_input_source, ...sent } : { midiInputSource: body.midi_input_source, ...sent });
              return null;
            }
            const { byte_0, byte_1, byte_2 } = body;
            if (typeof byte_0 !== "number" || typeof byte_1 !== "number" || typeof byte_2 !== "number") throw invalid();
            const bytes = [byte_0, byte_1, byte_2];
            const live = (uid) => !!uid && engine.has(`/sessions/${uid}`);
            if (body.session_uid !== void 0 && body.track_uid !== void 0) {
              if (!live(body.session_uid) || !body.track_uid) throw invalid();
              engine.midiSent.push({ sessionUid: body.session_uid, trackUid: body.track_uid, bytes, recordEnabled: body.record_enabled === true });
              return null;
            }
            if (body.session_uid !== void 0 && Array.isArray(body.tracks)) {
              if (live(body.session_uid)) {
                for (const t of body.tracks) {
                  if (t.track_uid && typeof t.record_enabled === "boolean") engine.midiSent.push({ sessionUid: body.session_uid, trackUid: t.track_uid, bytes, recordEnabled: t.record_enabled });
                }
              }
              throw invalid();
            }
            if (body.midi_input_source !== void 0) {
              if (engine.isMidiOutputPortUid(body.midi_input_source)) engine.midiSent.push({ outputPortUid: body.midi_input_source, bytes, recordEnabled: false });
              else engine.midiSent.push({ midiInputSource: body.midi_input_source, bytes, recordEnabled: false });
              return null;
            }
            throw invalid();
          },
          send_midi_all_notes_off: (_data, engine) => {
            engine.midiSent.push({ allNotesOff: true, bytes: [176, 123, 0], recordEnabled: false });
            return null;
          }
        }
      });
      this.nodes.get("/").commands.set("move_insert", (data, engine) => engine.moveInsert(data));
      this.addNode("/ping", {});
      this.addNode("/errors", { properties: { type: "folder" } });
      this.addNode("/workspace/sessions");
      this.addNode("/workspace", {
        properties: { type: "folder" },
        commands: {
          query: (data, engine) => {
            const body = data ?? {};
            let rows = engine.children("/workspace/sessions").filter((uid) => engine.value(`/workspace/sessions/${uid}`, "session_type") !== "track_preset").map((uid) => ({
              uid,
              name: String(engine.value(`/workspace/sessions/${uid}`, "file_name") ?? uid),
              path: `${String(engine.value(`/workspace/sessions/${uid}`, "directory_path") ?? "")}/${String(engine.value(`/workspace/sessions/${uid}`, "file_name") ?? "")}`,
              file_online: !engine.offlinePackages.has(uid),
              // Columnar like LUNA's: the session type's number, 3 for a template (fact 151), 7 standalone.
              session_type: Math.max(0, WORKSPACE_SESSION_TYPES.indexOf(String(engine.value(`/workspace/sessions/${uid}`, "session_type")))),
              factory: Boolean(engine.value(`/workspace/sessions/${uid}`, "factory")),
              favorite: Boolean(engine.value(`/workspace/sessions/${uid}`, "favorite")),
              created: Number(engine.value(`/workspace/sessions/${uid}`, "created") ?? 0),
              modified: 0,
              last_opened: Number(engine.value(`/workspace/sessions/${uid}`, "last_opened") ?? 0),
              tags: [...engine.packageTags.get(uid) ?? []]
            }));
            const wantedTags = (Array.isArray(body.tag) ? body.tag : body.tag !== void 0 ? [body.tag] : []).filter((t) => t !== "");
            if (wantedTags.length) rows = rows.filter((r) => body.union === true && Array.isArray(body.tag) ? wantedTags.some((t) => r.tags.includes(t)) : wantedTags.every((t) => r.tags.includes(t)));
            if (typeof body.factory === "boolean") rows = rows.filter((r) => r.factory === body.factory);
            if (body.search) rows = rows.filter((r) => r.name.toLowerCase().includes(body.search.toLowerCase()));
            if (body.order_by) {
              const key = body.order_by;
              rows.sort((a, b) => a[key] - b[key]);
              if (body.order_as === "desc") rows.reverse();
            }
            if (body.limit !== void 0) rows = rows.slice(0, body.limit);
            const results = { num_rows: rows.length };
            for (const k of Object.keys(rows[0] ?? { uid: 0 })) results[k] = rows.map((r) => r[k]);
            return { results };
          },
          full_text_search: () => ({ results: { num_rows: 0 } }),
          /**
           * `Strg_DeleteUnusedMedia` (fact 240): a file no clip of an open session of the package
           * uses (as source or rendering) is unused, unless `keepMedia()` gave it a reason.
           * `pre_flight` only reports; otherwise the unused files are removed.
           */
          delete_unused_media: (data, engine) => engine.deleteUnusedMedia(data),
          /**
           * `Strg_AddTag` for a session package (fact 161): an empty tag is refused, an unknown
           * package answers `device.database_error`, a factory one `uasrv.read_only_property`.
           */
          add_tag: (data, engine) => {
            const body = data ?? {};
            const where = { cmd: "post", path: "/workspace/add_tag" };
            if (typeof body.tag !== "string" || body.tag === "") throw new UAError("uasrv.invalid_property", "add_tag: uasrv.invalid_property", where);
            if (typeof body.session_package_uid !== "string") throw new UAError("uasrv.invalid_type", "add_tag: uasrv.invalid_type", where);
            const pkg = body.session_package_uid;
            if (!engine.has(`/workspace/sessions/${pkg}`)) throw new UAError("device.database_error", "add_tag: device.database_error", where);
            if (engine.value(`/workspace/sessions/${pkg}`, "factory") === true) throw new UAError("uasrv.read_only_property", "add_tag: uasrv.read_only_property", where);
            const tags = engine.packageTags.get(pkg) ?? [];
            if (!tags.includes(body.tag)) tags.push(body.tag);
            engine.packageTags.set(pkg, tags);
            return null;
          },
          /**
           * The chunked import protocol (fact 42): `begin` answers a uid, each `transfer`
           * appends base64 bytes, `end` files the finished source under the package's audio
           * folder, and `cancel` throws the partial away. Bytes identical to an uploaded source
           * already in the package are not filed again: `end` answers that source's uid.
           */
          import_file: (data, engine) => {
            const body = data ?? {};
            const pkg = body.session_package_uid ?? "";
            switch (body.phase) {
              case "begin": {
                const uid = `src${engine.imports.size + engine.children(`/workspace/sessions/${pkg}/audio`).length + 1}`;
                engine.imports.set(uid, { pkg, name: body.name ?? uid, bytes: 0, content: "", head: [], headBytes: 0 });
                return { uid };
              }
              case "transfer": {
                const pending3 = engine.imports.get(body.uid ?? "");
                if (!pending3) throw new UAError("uasrv.invalid_object", "import_file: no import in progress for that uid", { cmd: "post", path: "/workspace/import_file" });
                const encoded = body.file_data ?? "";
                const padding = encoded.endsWith("==") ? 2 : encoded.endsWith("=") ? 1 : 0;
                pending3.bytes += Math.max(0, encoded.length / 4 * 3 - padding);
                pending3.content += encoded;
                if (pending3.headBytes < WAV_HEAD_BYTES) {
                  const bytes = decodeBase64(encoded);
                  pending3.head.push(bytes);
                  pending3.headBytes += bytes.length;
                }
                return null;
              }
              case "end": {
                const uid = body.uid ?? "";
                const pending3 = engine.imports.get(uid);
                if (!pending3) throw new UAError("uasrv.invalid_object", "import_file: no import in progress for that uid", { cmd: "post", path: "/workspace/import_file" });
                engine.imports.delete(uid);
                const same = engine.uploaded.get(`${pending3.pkg}:${pending3.content}`);
                if (same && engine.has(`/workspace/sessions/${pending3.pkg}/audio/${same}`)) return { uid: same };
                engine.uploaded.set(`${pending3.pkg}:${pending3.content}`, uid);
                const wav = wavInfo(concatBytes(pending3.head));
                engine.addNode(`/workspace/sessions/${pending3.pkg}/audio/${uid}`, {
                  properties: {
                    uid,
                    name: body.name ?? pending3.name,
                    stem_format: wav ? wav.channels === 1 ? "mono" : "stereo" : "stereo",
                    length: wav?.lengthNs ?? STAND_IN_SOURCE_NS,
                    sample_rate: wav?.sampleRate ?? 48e3,
                    created: 0,
                    size: pending3.bytes
                  }
                });
                return { uid };
              }
              case "cancel":
                engine.imports.delete(body.uid ?? "");
                return null;
              case "local_copy":
              default: {
                if (body.type === "midi" || body.type === "video") {
                  const uid2 = `${body.type}${engine.importedFiles.length + 1}`;
                  engine.importedFiles.push({ pkg, uid: uid2, type: body.type, name: body.name ?? uid2, path: body.path ?? "" });
                  if (body.type === "midi") engine.addNode(`/workspace/sessions/${pkg}/midi/${uid2}`, { properties: { uid: uid2, name: body.name ?? uid2 } });
                  return { uid: uid2 };
                }
                if (body.type !== void 0 && body.type !== "audio") throw new UAError("uasrv.invalid_property", "import_file: unknown type", { cmd: "post", path: "/workspace/import_file" });
                const uid = `src${engine.children(`/workspace/sessions/${pkg}/audio`).length + 1}`;
                engine.addNode(`/workspace/sessions/${pkg}/audio/${uid}`, {
                  properties: { uid, name: body.name ?? uid, stem_format: "stereo", length: STAND_IN_SOURCE_NS, sample_rate: 48e3, created: 0, size: 0 }
                });
                return { uid };
              }
            }
          }
        }
      });
      this.addNode("/plugins", { properties: { type: "folder" }, commands: { rescan: () => null, query: (data, engine) => engine.queryPlugins(data) } });
      this.addNode("/presets", {
        properties: { type: "folder" },
        commands: {
          query: (data, engine) => engine.queryPresets(data),
          // Fact 121: deviced forwards to UA Assistant's hybrid search; with the assistant not
          // connected it answers `ua.unknown`, and the assistant refuses empty text.
          preset_recommendations: (data, engine) => {
            const body = data ?? {};
            const where = { cmd: "post", path: "/presets/preset_recommendations" };
            if (!body.plugin_id || body.query === void 0 || engine.value("/assistant", "enabled") !== true) throw new UAError("ua.unknown", "post /presets/preset_recommendations: ua.unknown", where);
            if (body.query.trim() === "") throw new UAError("assistant.input_classifier_rejected", "post /presets/preset_recommendations: assistant.input_classifier_rejected", where);
            return { results: engine.recommendPresets(body.plugin_id, body.query) };
          }
        }
      });
      this.addNode("/presets/devices/track", { properties: { device_type_id: "track" }, commands: { load: (data, engine) => engine.loadTrackPreset(data) } });
      this.addNode("/presets/devices/track/presets", { properties: { type: "presets" } });
      this.addNode("/presets/devices/track/categories", { properties: { type: "categories" } });
      this.addNode("/assistant", { properties: { enabled: false }, readOnly: ["enabled"] });
      this.addNode("/drivers", { properties: { connected: [{ id: "mock", name: "Mock Device", type: "built_in", num_inputs: 2, num_outputs: 2 }], unsupported: [], sample_rates: [44100, 48e3] } });
      this.addNode("/preferences", {
        properties: { io_buffer_size: 256, play_from_stop_location: false, record_mute: false, metronome_sound: "click", metronome_sounds: ["click", "beep"] },
        commands: {
          // Fact 232: a context is read from its file only when a preference in it is
          // initialised; a new preference starts null, an existing one keeps its value.
          init_preference: (data, engine) => {
            const body = data ?? {};
            if (!body.context || !body.preference) throw new UAError("uasrv.missing_field", "init_preference: context and preference are required", { cmd: "post", path: "/preferences/init_preference" });
            const path = `/preferences/${body.context}`;
            const file = engine.preferenceFiles.get(body.context) ?? {};
            if (!(body.preference in file)) file[body.preference] = null;
            engine.preferenceFiles.set(body.context, file);
            if (!engine.has(path)) engine.addNode(path, { properties: { ...file } });
            else if (engine.value(path, body.preference) === void 0) engine.setValue(path, body.preference, null);
            return null;
          }
        }
      });
      this.addNode("/renders", {
        properties: { type: "folder" },
        commands: {
          new: (data, engine) => {
            const body = data ?? {};
            const uid = body.uid ?? `r${engine.children("/renders").length + 1}`;
            if (body.add_to_session === true && body.session_uid) {
              engine.renderPlans.set(uid, { sessionUid: body.session_uid, name: body.name ?? "Bounce", fileUids: [...Object.values(body.tracks ?? {}), ...Object.values(body.buses ?? {})] });
            }
            engine.addNode(`/renders/${uid}`, {
              properties: {
                uid,
                name: body.name ?? "Bounce",
                type: body.type ?? "bounce",
                session_uid: body.session_uid ?? "",
                state: "created",
                percent_complete: 0,
                error_message: null,
                render_is_offline: body.real_time !== true,
                time_remaining: body.real_time === true ? 0 : void 0,
                total_samples: 0
              }
            });
            return { uid };
          },
          start: (data, engine) => {
            const body = data ?? {};
            const path = `/renders/${body.uid}`;
            if (!engine.has(path)) throw new UAError("uasrv.invalid_object", "start: no such render", { cmd: "post", path: "/renders/start" });
            const plan = engine.renderPlans.get(String(body.uid));
            if (plan) {
              const base = `/sessions/${plan.sessionUid}`;
              const a = engine.value(`${base}/contexts/main`, "selection_start");
              const b = engine.value(`${base}/contexts/main`, "selection_stop");
              if (typeof a === "number" && typeof b === "number" && b > a) plan.lengthNs = Math.round((engine.secondsAt(base, b) - engine.secondsAt(base, a)) * 1e9);
            }
            engine.setValue(path, "state", "running");
            return null;
          },
          abort: (data, engine) => {
            const body = data ?? {};
            const path = `/renders/${body.uid}`;
            if (engine.has(path)) engine.setValue(path, "state", "aborted");
            return null;
          },
          delete: (data, engine) => {
            const body = data ?? {};
            const path = `/renders/${body.uid}`;
            if (engine.has(path)) engine.removeNode(path);
            return null;
          }
        }
      });
      this.addNode("/jobs");
      this.addNode("/lyric_transcription", { properties: { available: true, providers: ["music_ai", "audioshake"], default_provider: "music_ai" }, readOnly: ["available", "providers", "default_provider"] });
      this.addNode("/devices");
      const root = this.nodes.get("/");
      root.properties.set("active_audio_engine", { enabled: true, audio_engine_type: "system", devices: [{ id: "mock", name: "Mock Device", type: "built_in", num_inputs: 2, num_outputs: 2 }], outputs: [] });
      root.readOnly.add("active_audio_engine");
      if (options.autoGain !== false) this.addAutoGainService();
      this.addNode("/gui", {
        // session_storage_path: where LUNA makes new sessions, read-only (fact 160).
        properties: { prior_launch_count: 1, session_storage_path: "/Users/mock/Music/LUNA" },
        readOnly: ["session_storage_path"],
        commands: {
          ...progressSuppressionCommands(),
          set_page: (data, engine) => {
            const body = data ?? {};
            const refuse = (why) => new UAError("uasrv.invalid_value", `set_page: ${why}`, { cmd: "post", path: "/gui/set_page" });
            if (body.route !== void 0 && body.route !== null) {
              if (typeof body.route !== "string" || body.route === "") throw refuse("route must be a non-empty string");
              if (!["dashboard", "catalog", "universe"].includes(body.page ?? "")) throw refuse(`page ${String(body.page)} takes no route`);
              if (body.page === "universe" && /[\x00-\x20\x7f-\uffff\\#]/.test(body.route)) throw refuse("universe route is not a path");
            }
            if (!["mixer", "timeline", "home", "addon", "dashboard", "catalog", "universe"].includes(body.page ?? "")) {
              throw refuse(`no page ${String(body.page)}`);
            }
            engine.setValue(`/gui/windows/${body.context_type ?? "main"}`, "page", body.page ?? "timeline");
            if (typeof body.route === "string") engine.pageRoutes.push({ page: body.page ?? "", route: body.route, contextType: body.context_type ?? "main" });
            return null;
          },
          open_url: () => null,
          reveal_path: () => null,
          open_settings: () => null,
          open_plugin_manager: () => null,
          show_feedback: () => null,
          show_session_in_finder: () => null,
          // Fact 270: LUNA checks the id, answers, then shows the Add On on its main thread. A
          // 'window' toggles (its instance goes when it closes); any other host shows it,
          // keeping the instance a page already has there.
          show_add_on: (data, engine) => {
            const fail = (code, why) => new UAError(code, `show_add_on: ${why}`, { cmd: "post", path: "/gui/show_add_on" });
            const id = typeof data?.id === "string" ? data.id.toLowerCase() : void 0;
            if (!id) throw fail("uasrv.missing_field", "id is required");
            const addOn = `/gui/add_ons/${id}`;
            if (!engine.has(addOn)) throw fail("uasrv.invalid_value", `no Add On ${id}`);
            setTimeout(() => {
              if (!engine.has(addOn)) return;
              const target = (engine.value(addOn, "targets") ?? ["window"])[0] ?? "window";
              const open2 = engine.has(`${addOn}/instances`) ? engine.children(`${addOn}/instances`).filter((i) => engine.value(`${addOn}/instances/${i}`, "target") === target) : [];
              if (open2.length === 0) engine.openAddOnInstance(id, { target, width: 400, height: 300 });
              else if (target === "window") for (const i of open2) engine.closeAddOnInstance(id, i);
            }, 5);
            return null;
          },
          // Fact 128: install_add_on's checks and codes as LUNA's. It records the request
          // instead of downloading and installing anything.
          install_add_on: (data, engine) => {
            const fail = (code, why) => new UAError(code, `install_add_on: ${why}`, { cmd: "post", path: "/gui/install_add_on" });
            const body = typeof data === "object" && data !== null ? data : {};
            const hasId = typeof body.id === "string";
            const hasUrl = typeof body.url === "string";
            if (hasId === hasUrl) throw hasId ? fail("uasrv.invalid_value", "give id or url, not both") : fail("uasrv.missing_field", "id or url is required");
            if (hasUrl) {
              const target = githubRepoUrl(body.url) ?? driveDownloadUrl(body.url) ?? iCloudShareUrl(body.url) ?? dropboxDownloadUrl(body.url);
              if (!target) throw fail("uasrv.invalid_value", "url is not a GitHub repo, or a Google Drive, iCloud Drive or Dropbox share");
              engine.addOnInstalls.push({ url: target });
              return null;
            }
            const id = body.id.toLowerCase();
            const pkg = engine.showcase[id] !== void 0 ? id : Object.keys(engine.showcase).find((p) => engine.showcase[p]?.includes(id));
            if (pkg === void 0) throw fail("uasrv.invalid_value", `no showcase package or Add On ${id}`);
            if (engine.installingPackages.includes(pkg)) throw fail("uasrv.too_many_requests", `${pkg} is already installing`);
            engine.addOnInstalls.push({ id: pkg });
            return null;
          },
          // Fact 128: remove_add_on's checks and codes as LUNA's.
          remove_add_on: (data, engine) => {
            const fail = (code, why) => new UAError(code, `remove_add_on: ${why}`, { cmd: "post", path: "/gui/remove_add_on" });
            const body = typeof data === "object" && data !== null ? data : {};
            if (typeof body.id !== "string") throw fail("uasrv.missing_field", "id is required");
            const id = body.id.toLowerCase();
            const pkg = engine.showcase[id] !== void 0 ? id : Object.keys(engine.showcase).find((p) => engine.showcase[p]?.includes(id));
            if (pkg === void 0) throw fail("uasrv.invalid_value", `no showcase package or Add On ${id}`);
            if (!engine.importedPackages.includes(pkg)) throw fail("uasrv.not_permitted", `${pkg} is the showcase's own`);
            engine.importedPackages = engine.importedPackages.filter((p) => p !== pkg);
            delete engine.showcase[pkg];
            return null;
          },
          // Fact 130: uninstall_add_on's checks and codes as LUNA's. LUNA's prompt is answered
          // with uninstallAnswer; on 'remove' the Add On leaves /gui/add_ons.
          uninstall_add_on: (data, engine) => {
            const fail = (code, why) => new UAError(code, `uninstall_add_on: ${why}`, { cmd: "post", path: "/gui/uninstall_add_on" });
            const body = typeof data === "object" && data !== null ? data : {};
            if (typeof body.id !== "string") throw fail("uasrv.missing_field", "id is required");
            const id = body.id.toLowerCase();
            if (!engine.has(`/gui/add_ons/${id}`)) throw fail("uasrv.invalid_value", `no Add On ${id}`);
            if (engine.builtInAddOns.includes(id)) throw fail("uasrv.not_permitted", `${id} is built into LUNA`);
            engine.addOnUninstalls.push(id);
            if (engine.uninstallAnswer === "remove") engine.removeNode(`/gui/add_ons/${id}`);
            return null;
          },
          // Fact 126: what LUNA's show_plugin / hide_plugin check and do. LUNA opens a window
          // only for a slot with a plugin, and lists it in /gui/plugin_windows by uid.
          show_plugin: (data, engine) => {
            const { slot, key } = engine.pluginWindowTarget(data, "show_plugin");
            const open2 = engine.pluginWindowsOpen();
            if (engine.value(slot, "plugin_id") && !open2.some((w) => sameWindow(w, key))) engine.setValue("/gui/plugin_windows", "open", [...open2, key]);
            return null;
          },
          hide_plugin: (data, engine) => {
            const { key } = engine.pluginWindowTarget(data, "hide_plugin");
            const open2 = engine.pluginWindowsOpen();
            if (open2.some((w) => sameWindow(w, key))) engine.setValue("/gui/plugin_windows", "open", open2.filter((w) => !sameWindow(w, key)));
            return null;
          },
          execute: () => null,
          add_task: () => null,
          update_task: () => null,
          remove_task: () => null,
          release_file_chooser: () => null,
          release_save_dialog: () => null,
          show_open_dialog: (_data, engine) => {
            const uid = `fc${engine.nextRow()}`;
            engine.addNode(`/gui/file_chooser/${uid}`, { properties: { status: "pending", files: [] } });
            setTimeout(() => {
              if (!engine.has(`/gui/file_chooser/${uid}`)) return;
              engine.setValue(`/gui/file_chooser/${uid}`, "files", engine.nextDialogFiles.map((p) => ({ path: p })));
              engine.setValue(`/gui/file_chooser/${uid}`, "status", engine.nextDialogFiles.length ? "selected" : "cancelled");
            }, 5);
            return { uid };
          },
          show_folder_dialog: (_data, engine) => {
            const uid = `fc${engine.nextRow()}`;
            engine.addNode(`/gui/file_chooser/${uid}`, { properties: { status: "pending", files: [] } });
            setTimeout(() => {
              if (!engine.has(`/gui/file_chooser/${uid}`)) return;
              const ask = engine.nextDialogFiles.map(normalizeFolder).filter((p) => engine.folders[p] !== void 0 && engine.blessedRootOf(p) === void 0);
              if (ask.length) {
                engine.blessRequests.push(...ask);
                if (engine.blessAnswer === "allow") for (const p of ask) engine.grantFolder(p);
              }
              engine.setValue(`/gui/file_chooser/${uid}`, "files", engine.nextDialogFiles.map((p) => ({ path: p })));
              engine.setValue(`/gui/file_chooser/${uid}`, "status", engine.nextDialogFiles.length ? "selected" : "cancelled");
            }, 5);
            return { uid };
          },
          // Fact 106: validation, hidden entries and order (naturalCompare) as LUNA's list_files.
          // Fact 133: recursive lists each folder followed by its contents, with relative_path,
          // and stops at listLimit entries with truncated.
          list_files: (data, engine) => {
            const fail = (code, why) => new UAError(code, `list_files: ${why}`, { cmd: "post", path: "/gui/list_files" });
            const body = typeof data === "object" && data !== null ? data : {};
            const path = body.path;
            if (path === void 0 || path === null) throw fail("uasrv.missing_field", "path is required");
            if (typeof path !== "string" || !/^(\/|[A-Za-z]:[\\/])/.test(path)) throw fail("uasrv.invalid_value", "path must be absolute");
            if (body.recursive !== void 0 && body.recursive !== null && typeof body.recursive !== "boolean") throw fail("uasrv.invalid_value", "recursive must be a bool");
            const recursive = body.recursive === true;
            const dir = normalizeFolder(path);
            if (engine.blessedRootOf(dir) === void 0) {
              throw fail("uasrv.not_permitted", "path is not in a folder the user granted");
            }
            if (!engine.folders[dir]) {
              const cut = dir.lastIndexOf("/");
              const isFile = engine.folders[cut > 0 ? dir.slice(0, cut) : "/"]?.includes(dir.slice(cut + 1));
              throw fail(isFile ? "uasrv.invalid_value" : "uasrv.filesystem_error", isFile ? "path is a file" : "no folder at path");
            }
            const files = [];
            let truncated = false;
            const walk = (folder, relative) => {
              const entries = (engine.folders[folder] ?? []).map((raw) => ({ name: raw.replace(/\/$/, ""), is_directory: raw.endsWith("/") })).filter((e) => !e.name.startsWith(".")).sort((a, b) => naturalCompare(a.name, b.name) || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
              for (const e of entries) {
                if (recursive && files.length === engine.listLimit) {
                  truncated = true;
                  return;
                }
                const entryPath = `${folder === "/" ? "" : folder}/${e.name}`;
                const rel = relative ? `${relative}/${e.name}` : e.name;
                files.push(recursive ? { name: e.name, path: entryPath, is_directory: e.is_directory, relative_path: rel } : { name: e.name, path: entryPath, is_directory: e.is_directory });
                if (recursive && e.is_directory) {
                  walk(entryPath, rel);
                  if (truncated) return;
                }
              }
            };
            walk(dir, "");
            return recursive ? { files, truncated } : { files };
          },
          // Fact 133: add_blessed_folder's checks and codes as LUNA's. LUNA's prompt is answered
          // with blessAnswer; it answers before asking, so a page reads the outcome from
          // /gui/add_ons blessed_folders.
          add_blessed_folder: (data, engine) => {
            const fail = (code, why) => new UAError(code, `add_blessed_folder: ${why}`, { cmd: "post", path: "/gui/add_blessed_folder" });
            const path = typeof data === "object" && data !== null ? data.path : void 0;
            if (path === void 0 || path === null) throw fail("uasrv.missing_field", "path is required");
            if (typeof path !== "string" || !/^(\/|[A-Za-z]:[\\/])/.test(path)) throw fail("uasrv.invalid_value", "path must be absolute");
            const dir = normalizeFolder(path);
            if (!engine.folders[dir]) {
              const cut = dir.lastIndexOf("/");
              const isFile = engine.folders[cut > 0 ? dir.slice(0, cut) : "/"]?.includes(dir.slice(cut + 1));
              throw fail(isFile ? "uasrv.invalid_value" : "uasrv.filesystem_error", isFile ? "path is a file" : "no folder at path");
            }
            if (engine.blessedRootOf(dir) !== void 0) return null;
            engine.blessRequests.push(dir);
            if (engine.blessAnswer === "allow") engine.grantFolder(dir);
            return null;
          },
          // Fact 133: remove_blessed_folder takes a listed folder out, without asking.
          remove_blessed_folder: (data, engine) => {
            const fail = (code, why) => new UAError(code, `remove_blessed_folder: ${why}`, { cmd: "post", path: "/gui/remove_blessed_folder" });
            const path = typeof data === "object" && data !== null ? data.path : void 0;
            if (path === void 0 || path === null) throw fail("uasrv.missing_field", "path is required");
            if (typeof path !== "string") throw fail("uasrv.invalid_value", "path must be a string");
            const dir = normalizeFolder(path);
            if (!engine.grantedFolders.includes(dir)) throw fail("uasrv.invalid_value", "path is not a blessed folder");
            engine.grantedFolders = engine.grantedFolders.filter((f) => f !== dir);
            return null;
          },
          // Fact 114: serve_media_file's checks, codes and URL as LUNA's (macOS form).
          serve_media_file: (data, engine) => {
            const fail = (code, why) => new UAError(code, `serve_media_file: ${why}`, { cmd: "post", path: "/gui/serve_media_file" });
            const body = typeof data === "object" && data !== null ? data : {};
            if (body.add_on_id === void 0 || body.add_on_id === null || body.path === void 0 || body.path === null) throw fail("uasrv.missing_field", "add_on_id and path are required");
            if (typeof body.add_on_id !== "string" || typeof body.path !== "string") throw fail("uasrv.invalid_type", "add_on_id and path must be strings");
            const path = body.path;
            if (!/^(\/|[A-Za-z]:[\\/])/.test(path)) throw fail("uasrv.invalid_value", "path must be absolute");
            if (engine.isBlessedFile(path)) {
              const id2 = body.add_on_id.toLowerCase();
              if (!engine.has(`/gui/add_ons/${id2}`)) throw fail("uasrv.not_installed", `no Add On ${id2}`);
              const linked = engine.mediaFiles[path];
              const target2 = typeof linked === "string" ? linked : normalizeFolder(path);
              engine.mediaServed.push({ addOnId: id2, path: target2 });
              return { url: `ua-content://${localContentHost(id2)}_t${engine.installToken(id2)}${encodeMediaPath(target2)}` };
            }
            const file = engine.mediaFiles[path];
            if (file === void 0) throw fail("uasrv.filesystem_error", "no file at path");
            if (file === null) throw fail("uasrv.invalid_value", "not an audio, video or MIDI file");
            const id = body.add_on_id.toLowerCase();
            if (!engine.has(`/gui/add_ons/${id}`)) throw fail("uasrv.not_installed", `no Add On ${id}`);
            const target = file === true ? path : file;
            engine.mediaServed.push({ addOnId: id, path: target });
            return { url: `ua-content://${localContentHost(id)}_t${engine.installToken(id)}${encodeMediaPath(target)}` };
          },
          show_save_dialog: (_data, engine) => {
            const uid = `fc${engine.nextRow()}`;
            engine.addNode(`/gui/file_chooser/${uid}`, { properties: { status: "pending", files: [] } });
            setTimeout(() => {
              if (!engine.has(`/gui/file_chooser/${uid}`)) return;
              engine.setValue(`/gui/file_chooser/${uid}`, "files", engine.nextDialogFiles.map((p) => ({ path: p })));
              engine.setValue(`/gui/file_chooser/${uid}`, "status", engine.nextDialogFiles.length ? "selected" : "cancelled");
            }, 5);
            return { uid };
          }
        }
      });
      this.addNode("/gui/windows/main", { properties: { page: "timeline" } });
      this.addNode("/gui/transport", { properties: { arm_mode: false } });
      this.addNode("/gui/add_ons", { properties: { blessed_folders: [] }, readOnly: ["blessed_folders"] });
      this.addNode("/gui/add_ons/com.example.demo", { properties: { id: "com.example.demo", name: "Demo", targets: ["window"], icon: "", floating: true, show_with_session: false, fixed_size: false, run_hidden: false, unload_on_close: true, manufacturer: "Example Co", description: "A demo Add On.", categories: ["Utility"], network: [], network_allowed: [], version: "1.0.0", installed_from: "folder", min_width: null, min_height: null, max_width: null, max_height: null, requires_plugins: [] } });
      this.addNode("/gui/add_ons/com.example.demo/instances");
      this.addNode("/gui/file_chooser");
      this.addNode("/gui/plugin_windows", { properties: { open: [] }, readOnly: ["open"] });
      if (options.gui === false) this.removeNode("/gui");
    }
    /**
     * Open a page of an installed Add On, as LUNA does when it shows one (fact 143): a node at
     * `/gui/add_ons/<id>/instances/<add_on_inst>` with its `target` and size. The target is
     * `options.target`, one of the Add On's `targets` (the host the user swapped it to), or else
     * the first, its default. Width and height are writable for a `'window'` and clamped to the
     * Add On's `min_*`/`max_*`. Returns the id.
     *
     * @example
     * const inst = engine.openAddOnInstance('com.example.demo', { width: 400, height: 300 });
     */
    openAddOnInstance(addOnId, options = {}) {
      const addOn = `/gui/add_ons/${addOnId.toLowerCase()}`;
      if (!this.has(addOn)) throw new Error(`openAddOnInstance: no Add On ${addOnId}`);
      const targets = this.value(addOn, "targets") ?? ["window"];
      if (options.target !== void 0 && !targets.includes(options.target)) {
        throw new Error(`openAddOnInstance: ${addOnId} does not list target ${options.target}`);
      }
      if (!this.has(`${addOn}/instances`)) this.addNode(`${addOn}/instances`);
      const id = options.instanceId ?? `inst-${this.nextRow()}`;
      const target = options.target ?? targets[0] ?? "window";
      this.addNode(`${addOn}/instances/${id}`, {
        properties: { target, width: options.width ?? 0, height: options.height ?? 0 },
        readOnly: target === "window" && this.value(addOn, "fixed_size") !== true ? ["target"] : ["target", "width", "height"]
      });
      return id;
    }
    /** Close a page opened with {@link openAddOnInstance}. */
    closeAddOnInstance(addOnId, instanceId) {
      this.removeNode(`/gui/add_ons/${addOnId.toLowerCase()}/instances/${instanceId}`);
    }
    resizeAddOnInstance(nodePath, name, data, path) {
      if (typeof data !== "number" || !Number.isFinite(data)) throw new UAError("uasrv.invalid_type", `set ${path}: uasrv.invalid_type`, { cmd: "set", path });
      if (data <= 0) throw new UAError("uasrv.invalid_value", `set ${path}: uasrv.invalid_value`, { cmd: "set", path });
      const addOn = nodePath.slice(0, nodePath.lastIndexOf("/instances/"));
      const limit = (field) => {
        const v = this.value(addOn, field);
        return typeof v === "number" && v > 0 ? v : void 0;
      };
      let size = Math.trunc(data);
      const max = limit(`max_${name}`);
      const min = limit(`min_${name}`);
      if (max !== void 0 && size > max) size = max;
      if (min !== void 0 && size < min) size = min;
      this.setValue(nodePath, name, size);
    }
    /** @internal The windows listed in `/gui/plugin_windows`. */
    pluginWindowsOpen() {
      const open2 = this.value("/gui/plugin_windows", "open");
      return Array.isArray(open2) ? open2 : [];
    }
    /** @internal Validate a show_plugin / hide_plugin payload as LUNA does (fact 126). */
    pluginWindowTarget(data, command) {
      const fail = (code, why) => new UAError(code, `${command}: ${why}`, { cmd: "post", path: `/gui/${command}` });
      const body = typeof data === "object" && data !== null ? data : {};
      const contextType = typeof body.context_type === "string" && /^(main|editor|alt_\d+|editor_\d+)$/.test(body.context_type) ? body.context_type : "main";
      if (!this.has(`/gui/windows/${contextType}`)) throw fail("uasrv.invalid_object", `no ${contextType} window`);
      if (typeof body.channel_uid !== "string") throw fail("uasrv.missing_field", "channel_uid is required");
      if (typeof body.insert_type !== "string") throw fail("uasrv.missing_field", "insert_type is required");
      if (!/^(effect_\d+|record_fx_\d+|midi_\d+|console|tape|bus_input|instrument|sidechain_filter)$/.test(body.insert_type)) throw fail("uasrv.invalid_value", `unknown insert_type ${body.insert_type}`);
      const sessionUid = typeof body.session_uid === "string" ? body.session_uid : this.children("/sessions")[0];
      if (sessionUid === void 0 || !this.has(`/sessions/${sessionUid}`)) throw fail("uasrv.invalid_value", "no such open session");
      const base = `/sessions/${sessionUid}`;
      const channel = this.has(`${base}/tracks/${body.channel_uid}`) ? `${base}/tracks/${body.channel_uid}` : `${base}/buses/${body.channel_uid}`;
      return { slot: `${channel}/effects/${body.insert_type}`, key: { session_uid: sessionUid, channel_uid: body.channel_uid, insert_type: body.insert_type } };
    }
    /** What the next mock file dialog "selects"; empty means the user cancelled. */
    nextDialogFiles = [];
    /**
     * The files `/gui/serve_media_file` finds, by absolute path: `true` for an audio, video or
     * MIDI file it serves, `null` for one it refuses (not media, or media in name only), or the
     * path a link leads to, which is served under that path. A path not listed is missing.
     *
     * @example
     * engine.mediaFiles['/Movies/cut.mov'] = true;
     * engine.mediaFiles['/Movies/notes.mp4'] = null;
     * engine.mediaFiles['/Movies/latest.mov'] = '/Movies/cut.mov';
     */
    mediaFiles = {};
    /** Every file `/gui/serve_media_file` served, in order, by lowercase Add On id. */
    mediaServed = [];
    /**
     * Each installed Add On's install token, by lowercase id: 32 lowercase hex digits that LUNA
     * gives an install (fact 114) and that end its page host (`<id>_t<token>`). The mock makes
     * one up the first time an id needs it; set one to pin it.
     *
     * @example
     * engine.installTokens['com.example.demo'] = '0123456789abcdef0123456789abcdef';
     */
    installTokens = {};
    /**
     * The install token of the Add On `id` (lowercase), made up on first use.
     *
     * @example
     * const host = `com.example.demo_t${engine.installToken('com.example.demo')}`;
     */
    installToken(id) {
      let token = this.installTokens[id];
      if (token === void 0) {
        token = Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
        this.installTokens[id] = token;
      }
      return token;
    }
    /**
     * The showcase `/gui/install_add_on` installs from: each package id to the ids of the
     * Add Ons in it, all lowercase.
     *
     * @example
     * engine.showcase['uaudio-labs.midi-notation'] = ['com.uaudio.midi-notation', 'com.uaudio.score-view'];
     */
    showcase = {};
    /** Package ids `/gui/install_add_on` treats as already installing. */
    installingPackages = [];
    /**
     * Package ids in {@link showcase} that were imported from a link, which
     * `/gui/remove_add_on` removes (from here and from `showcase`); any other
     * package is the showcase's own and is refused.
     */
    importedPackages = [];
    /**
     * Every install `/gui/install_add_on` started, in order: `{ id }` with the package id, or
     * `{ url }` with what LUNA fetches: a repo's URL (`https://github.com/<owner>/<repo>`), or
     * a Drive file's direct download
     * (`https://drive.usercontent.google.com/download?id=<id>&export=download&confirm=t`), or
     * an iCloud Drive share as `https://www.icloud.com/iclouddrive/<id>`, which LUNA resolves,
     * or a Dropbox file's download (`https://www.dropbox.com/scl/fi/<id>/<name>?rlkey=<key>&dl=1`).
     */
    addOnInstalls = [];
    /** Add On ids (lowercase) under `/gui/add_ons` that are built into LUNA, which `/gui/uninstall_add_on` refuses. */
    builtInAddOns = [];
    /** How the user answers LUNA's prompt for `/gui/uninstall_add_on`: `'remove'` (the default) takes the Add On out of `/gui/add_ons`, `'cancel'` leaves it. */
    uninstallAnswer = "remove";
    /** Every Add On id (lowercase) `/gui/uninstall_add_on` asked the user about, in order, whatever the answer. */
    addOnUninstalls = [];
    /**
     * The disk `/gui/list_files` reads: each folder's absolute path to the names inside it,
     * a trailing `/` marking a subfolder. A name starting with `.` is hidden, as in LUNA.
     *
     * @example
     * engine.folders['/Samples'] = ['kick.wav', 'Loops/', '.DS_Store'];
     */
    folders = {};
    /**
     * The folders `/gui/list_files` may read, it and every folder inside them (facts 106, 133):
     * the blessed folders. LUNA asks the user before blessing a folder picked in
     * `show_folder_dialog` (the mock asks {@link blessAnswer} for each of `nextDialogFiles`
     * that is in {@link folders}) or dropped on an Add On; set this, or call
     * {@link grantFolder}, to model an allowed drop or a folder blessed in an earlier run.
     * Anything else is `uasrv.not_permitted`.
     * The mock does not model links or LUNA's cap on how many folders it keeps.
     *
     * @example
     * engine.folders['/Samples'] = ['kick.wav'];
     * engine.grantFolder('/Samples');
     */
    get grantedFolders() {
      return this.blessed;
    }
    set grantedFolders(folders) {
      this.blessed = [...folders];
      if (this.has("/gui/add_ons")) this.setValue("/gui/add_ons", "blessed_folders", [...this.blessed]);
    }
    blessed = [];
    /** Let `/gui/list_files` read the folder at `path` and the folders inside it. */
    grantFolder(path) {
      const dir = normalizeFolder(path);
      if (!this.grantedFolders.includes(dir)) this.grantedFolders = [...this.grantedFolders, dir];
    }
    /** How the user answers LUNA's prompt for `/gui/add_blessed_folder` and for folders picked in `show_folder_dialog`: `'allow'` (the default) blesses them, `'dont_allow'` leaves them out. */
    blessAnswer = "allow";
    /** Every folder LUNA asked the user about (`/gui/add_blessed_folder`, `show_folder_dialog`), in order, whatever the answer. */
    blessRequests = [];
    /** Entries a recursive `/gui/list_files` returns before it sets `truncated` (LUNA: 10,000). */
    listLimit = 1e4;
    /** @internal The blessed folder `dir` (normalized) is, or is inside; `undefined` for none. */
    blessedRootOf(dir) {
      return this.grantedFolders.find((root) => dir === root || dir.startsWith(root === "/" ? "/" : `${root}/`));
    }
    /**
     * @internal Whether `path` is a file in {@link folders} (or {@link mediaFiles}) inside a
     * blessed folder with no hidden name below it, which serve_media_file serves whatever its
     * type (fact 133).
     */
    isBlessedFile(path) {
      const file = normalizeFolder(path);
      const root = this.blessedRootOf(file);
      if (root === void 0 || file === root) return false;
      const below = file.slice(root === "/" ? 1 : root.length + 1).split("/");
      if (below.some((part) => part.startsWith("."))) return false;
      const cut = file.lastIndexOf("/");
      const listed = this.folders[cut > 0 ? file.slice(0, cut) : "/"]?.includes(file.slice(cut + 1)) ?? false;
      const media = this.mediaFiles[path];
      if (typeof media === "string") return this.blessedRootOf(normalizeFolder(media)) === root;
      return listed || media !== void 0;
    }
    rowCounter = 100;
    /** @internal */
    nextRow() {
      return ++this.rowCounter;
    }
    /** @internal Find a control node by its `uid` property. */
    /**
     * Route `output` to the bus at `busPath` the way LUNA records it (fact 83): append a row to
     * `assignments` and add an `assignment_objects/<uid>` node. Returns the assignment uid.
     */
    addAssignment(output, busUid, busPath) {
      const uid = `asg${this.nextRow()}`;
      const name = String(this.value(busPath, "name") ?? busUid);
      const stem = String(this.value(busPath, "stem_format") ?? "stereo");
      const busType = this.value(busPath, "bus_type");
      const desc = { bus_uid: busUid, name, stem_format: stem, is_bus: "true", sidechain_in_use: "false" };
      this.addNode(`${output}/assignment_objects/${uid}`, {
        properties: { type: "assignment", rowid: this.nextRow(), uid, bus_uid: busUid, output_node_uid: busUid, connection_error: "", output_desc: desc },
        readOnly: ["type", "rowid", "uid", "bus_uid", "output_node_uid", "connection_error", "output_desc"]
      });
      const rows = this.value(output, "assignments") ?? [];
      this.setValue(output, "assignments", [...rows, { connection_error: null, name, stem_format: stem, type: typeof busType === "string" ? busType : null, value: busUid, sidechain_in_use: "false" }]);
      return uid;
    }
    /** @internal Remove one destination: its `assignments` row and its object, which share an index. */
    removeAssignment(output, uid) {
      const index = this.children(`${output}/assignment_objects`).indexOf(uid);
      if (index < 0) return;
      const rows = [...this.value(output, "assignments") ?? []];
      rows.splice(index, 1);
      this.removeNode(`${output}/assignment_objects/${uid}`);
      this.setValue(output, "assignments", rows);
    }
    /** @internal A deleted bus does not cascade: assignments to it stay, marked `device.missing_bus` (fact 83). */
    danglingAssignments(sessionUid, busUid) {
      const base = `/sessions/${sessionUid}`;
      for (const kind of ["tracks", "buses"]) {
        for (const ch of this.children(`${base}/${kind}`)) {
          for (const out of this.children(`${base}/${kind}/${ch}/outputs`)) {
            const output = `${base}/${kind}/${ch}/outputs/${out}`;
            const objects = this.children(`${output}/assignment_objects`);
            const rows = this.value(output, "assignments") ?? [];
            if (!rows.some((r) => r["value"] === busUid)) continue;
            for (const uid of objects) {
              const object = `${output}/assignment_objects/${uid}`;
              if (this.value(object, "bus_uid") !== busUid) continue;
              this.setValue(object, "output_node_uid", null);
              this.setValue(object, "connection_error", "device.missing_bus");
            }
            this.setValue(output, "assignments", rows.map((r) => r["value"] === busUid ? { ...r, value: null, connection_error: "device.missing_bus" } : r));
          }
        }
      }
    }
    controlPathByUid(uid) {
      for (const [path, node] of this.nodes) {
        if (node.properties.get("control_type") !== void 0 && node.properties.get("uid") === uid) return path;
      }
      return void 0;
    }
    /**
     * Add a plugin to the catalog. `effectType` is the manifest's (comma separated, `effect`
     * when absent); `formats` the `[input, output]` stem formats it runs in (any when absent);
     * `version` its installed version (`1.0.0` when absent).
     */
    addPlugin(pluginId, options = {}) {
      const manifest = { manufacturer: options.manufacturer ?? "Mock", name: options.name ?? pluginId, plugin_id: pluginId, categories: options.categories ?? [], short_names: [] };
      if (options.effectType !== void 0) manifest["effect_type"] = options.effectType;
      if (options.formats !== void 0) manifest["supported_stream_formats"] = { primary: options.formats };
      this.addNode(`/plugins/${pluginId}`, {
        properties: {
          plugin_id: pluginId,
          name: options.name ?? pluginId,
          version: options.version ?? "1.0.0",
          description: "",
          installed: true,
          favorite: options.favorite ?? false,
          authorized: null,
          default_preset_uid: null,
          manifest,
          // LUNA's format for it (fact 177): from the id, as UA::PluginIDToSDKType, unless given.
          sdk_type: options.sdkType ?? sdkTypeOf(pluginId)
        },
        readOnly: ["sdk_type"]
      });
    }
    /** `/plugins/query` (fact 127), with LUNA's slot rules. Categories pass through untranslated. */
    queryPlugins(data) {
      const body = data ?? {};
      const fail = (msg, code = "uasrv.invalid_value") => new UAError(code, `query: ${msg}`, { cmd: "post", path: "/plugins/query" });
      const visible = ["effect", "instrument", "midi", "unison"];
      let slotType;
      let checksFormat = false;
      if (body.insert_type !== void 0) {
        const slot = body.insert_type;
        if (/^(effect|record_fx)_\d+$/.test(slot)) [slotType, checksFormat] = ["effect", true];
        else if (/^midi_\d+$/.test(slot)) slotType = "midi";
        else if (slot === "instrument") [slotType, checksFormat] = ["instrument", true];
        else if (slot === "tape") slotType = "tape";
        else if (slot === "bus_input") slotType = "console";
        else if (slot === "console") slotType = "console_ext";
        else if (slot === "sidechain_filter") slotType = "";
        else if (["reserved_0", "bus_compressor", "ara_editor_renderer"].includes(slot)) slotType = "none";
        else throw fail(`unknown insert_type ${slot}`);
      }
      let channelFormat;
      if (body.channel_uid !== void 0) {
        const base = `/sessions/${body.session_uid ?? ""}`;
        if (!body.session_uid || !this.has(base)) throw fail("unknown session", "error_code.session_missing");
        const channel = [`${base}/tracks/${body.channel_uid}`, `${base}/buses/${body.channel_uid}`].find((p) => this.has(p));
        if (!channel) throw fail("unknown channel");
        channelFormat = String(this.value(channel, "stem_format") ?? "");
      }
      const search2 = (body.search ?? "").toLowerCase();
      const rows = this.children("/plugins").map((id) => {
        const path = `/plugins/${id}`;
        const manifest = this.value(path, "manifest") ?? {};
        return {
          plugin_id: id,
          name: String(this.value(path, "name") ?? ""),
          manufacturer: manifest.manufacturer ?? "",
          categories: manifest.categories ?? [],
          favorite: this.value(path, "favorite") === true,
          installed: this.value(path, "installed") !== false,
          effectTypes: (manifest.effect_type || "effect").split(","),
          formats: manifest.supported_stream_formats?.primary
        };
      }).filter((p) => p.installed && p.name !== "").filter((p) => !body.favorite || p.favorite).filter((p) => !search2 || p.name.toLowerCase().includes(search2) || p.manufacturer.toLowerCase().includes(search2)).filter((p) => !body.categories?.length || p.categories.some((c) => body.categories.includes(c))).filter((p) => {
        if (slotType === "none") return false;
        if (checksFormat && channelFormat && p.formats && !p.formats.some(([i, o]) => (i === channelFormat || i === "any") && (o === channelFormat || o === "any"))) return false;
        return slotType ? p.effectTypes.includes(slotType) : p.effectTypes.some((t) => visible.includes(t));
      }).sort((a, b) => a.name.toLowerCase() < b.name.toLowerCase() ? -1 : a.name.toLowerCase() > b.name.toLowerCase() ? 1 : 0);
      const limited = body.limit && body.limit > 0 ? rows.slice(0, body.limit) : rows;
      return { plugins: limited.map(({ plugin_id, name, manufacturer, categories, favorite }) => ({ plugin_id, name, manufacturer, categories, favorite })) };
    }
    /**
     * Add a preset for a plugin to the library (fact 98), with any `tags` (fact 120). Returns
     * its uid.
     */
    addPreset(pluginId, name, options = {}) {
      this.ensurePresetPlugin(pluginId);
      const root = `/presets/plugins/${pluginId}/presets`;
      const uid = options.uid ?? `preset_${this.children(root).length + 1}_${pluginId}`;
      const folder = this.value(`/presets/plugins/${pluginId}`, options.factory ? "factory_root" : "user_root");
      this.addNode(`${root}/${uid}`, {
        // `description` is a node property the query does not return (fact 175).
        properties: { uid, preset_name: name, version: options.version ?? 1, favorite: options.favorite ?? false, factory: options.factory ?? false, path: folder, description: options.description ?? "" }
      });
      this.addNode(`${root}/${uid}/tags`, { properties: { type: "tags" } });
      for (const tag of options.tags ?? []) {
        const rowid = this.nextRow();
        this.addNode(`${root}/${uid}/tags/${rowid}`, { properties: { type: "tag", rowid, tag } });
      }
      return uid;
    }
    /**
     * `/presets/query` (facts 98, 120, 132). A plugin's presets, or a device type's; with
     * `device_type_id: "track"` and `include_instrument_presets`, also every installed instrument
     * plugin's presets, with `Instrument` dropped from the tags they must match and added to the
     * tags they report, and an `is_instrument_preset` column.
     */
    queryPresets(data) {
      const body = data ?? {};
      if (!body.plugin_id && !body.device_type_id) throw new UAError("uasrv.invalid_type", "query: plugin_id or device_type_id required", { cmd: "post", path: "/presets/query" });
      const wanted = (Array.isArray(body.tag) ? body.tag : body.tag !== void 0 ? [body.tag] : []).filter((t) => t !== "");
      const any = Array.isArray(body.tag) && body.union === true;
      const search2 = (body.search ?? "").toLowerCase();
      const list = (root, tagsOf, tags) => this.children(root).map((uid) => ({
        uid,
        name: String(this.value(`${root}/${uid}`, "preset_name") ?? uid),
        version: Number(this.value(`${root}/${uid}`, "version") ?? 1),
        favorite: this.value(`${root}/${uid}`, "favorite") ? 1 : 0,
        factory: this.value(`${root}/${uid}`, "factory") ? 1 : 0,
        path: String(this.value(`${root}/${uid}`, "path") ?? ""),
        tags: tagsOf(uid),
        instrument: false
      })).filter((r) => tags.length === 0 || (any ? tags.some((t) => r.tags.includes(t)) : tags.every((t) => r.tags.includes(t)))).filter((r) => !search2 || r.name.toLowerCase().includes(search2)).filter((r) => !body.favorite || r.favorite === 1);
      const limit = (rows2) => body.limit !== void 0 && body.limit > 0 ? rows2.slice(0, body.limit) : rows2;
      let rows = body.plugin_id ? limit(list(`/presets/plugins/${body.plugin_id}/presets`, (uid) => this.presetTags(body.plugin_id, uid), wanted)) : limit(list(`/presets/devices/${body.device_type_id}/presets`, (uid) => this.presetTagsAt(`/presets/devices/${body.device_type_id}/presets/${uid}/tags`), wanted));
      const merge = !body.plugin_id && body.device_type_id === "track" && body.include_instrument_presets === true;
      if (merge) {
        const pluginTags = wanted.filter((t) => t !== "Instrument");
        for (const pluginId of this.instrumentPluginIds()) {
          const found = limit(list(`/presets/plugins/${pluginId}/presets`, (uid) => this.presetTags(pluginId, uid), pluginTags));
          rows = rows.concat(found.map((r) => ({ ...r, instrument: true, tags: r.tags.includes("Instrument") ? r.tags : [...r.tags, "Instrument"] })));
        }
      }
      const results = { num_rows: rows.length };
      for (const k of ["uid", "name", "version", "favorite", "factory", "path"]) results[k] = rows.map((r) => r[k]);
      if (body.tags) results["tags"] = rows.map((r) => r.tags);
      if (merge) results["is_instrument_preset"] = rows.map((r) => r.instrument);
      return { results, folders: [] };
    }
    /** @internal Installed plugins whose manifest makes them instruments. */
    instrumentPluginIds() {
      return this.children("/plugins").filter((id) => {
        const manifest = this.value(`/plugins/${id}`, "manifest") ?? {};
        return this.value(`/plugins/${id}`, "installed") !== false && (manifest.effect_type ?? "").split(",").includes("instrument");
      });
    }
    /**
     * Add a track preset to the library (fact 132). Like LUNA when it saves one, it is tagged
     * with its category (`Audio`, `Instrument`, `Bus`, or `Multi-Track` for more than one
     * track) besides any `tags`. `new_track` with it makes one track of `trackType` named after
     * it, or, with `trackNames`, a track per name, named as the preset saved them. Returns its uid.
     */
    addTrackPreset(name, options = {}) {
      const root = "/presets/devices/track/presets";
      const uid = options.uid ?? `track_preset_${this.children(root).length + 1}`;
      const trackType = options.trackType ?? "audio";
      const count = options.trackNames?.length ?? 1;
      this.addNode(`${root}/${uid}`, {
        properties: { uid, preset_name: name, version: 1, favorite: options.favorite ?? false, factory: options.factory ?? false, path: "", track_type: trackType, track_names: options.trackNames ?? null, description: options.description ?? "" }
      });
      if (options.plugins) this.addNode(`/workspace/sessions/${uid}`, { properties: { uid, file_name: `${name}.lunapreset`, session_type: "track_preset", plugins: JSON.stringify(options.plugins) } });
      this.addNode(`${root}/${uid}/tags`, { properties: { type: "tags" } });
      const category = count > 1 ? "Multi-Track" : { audio: "Audio", instrument: "Instrument", bus: "Bus" }[trackType];
      for (const tag of [category, ...options.tags ?? []]) {
        const rowid = this.nextRow();
        this.addNode(`${root}/${uid}/tags/${rowid}`, { properties: { type: "tag", rowid, tag } });
      }
      return uid;
    }
    /** Add a group of track preset tags, as {@link addPresetTagGroup} does for a plugin. */
    addTrackPresetTagGroup(name, tags, options = {}) {
      return this.addTagGroupAt("/presets/devices/track/categories", name, tags, options);
    }
    /** @internal The preset `uid` names: a track preset, or a plugin preset with its plugin. */
    findPreset(uid) {
      const track = `/presets/devices/track/presets/${uid}`;
      if (this.has(track)) return { kind: "track", path: track };
      for (const pluginId of this.children("/presets/plugins")) {
        const path = `/presets/plugins/${pluginId}/presets/${uid}`;
        if (this.has(path)) return { kind: "plugin", path, pluginId };
      }
      return void 0;
    }
    /**
     * @internal `post /move_insert` (fact 173), as Edit_MoveInsert: the source slot's plugin,
     * power, preset and parameters go to the destination slot, named by effect uid on any
     * channel of the session. A move clears the source first. An occupied `effect_N` or
     * `record_fx_N` destination first shuffles its neighbours toward the nearest empty slot of
     * its kind, below it, else above it. Like LUNA, nothing checks that the two slots are of
     * one kind.
     */
    moveInsert(data) {
      const body = data ?? {};
      const where = { cmd: "post", path: "/move_insert" };
      const base = `/sessions/${body.session_uid ?? ""}`;
      if (!body.session_uid || !body.destination_uid || !this.has(base)) throw new UAError("uasrv.invalid_object", "move_insert: session_uid and destination_uid are required", where);
      const find = (uid) => {
        for (const kind of ["tracks", "buses"]) {
          for (const ch of this.children(`${base}/${kind}`)) {
            for (const slot of this.children(`${base}/${kind}/${ch}/effects`)) {
              const path = `${base}/${kind}/${ch}/effects/${slot}`;
              if (this.value(path, "uid") === uid) return path;
            }
          }
        }
        return void 0;
      };
      const src = body.source_uid ? find(body.source_uid) : void 0;
      const dst = find(body.destination_uid);
      if (body.source_uid && !src || !dst) throw new UAError("device.database_error", "move_insert: no such insert", where);
      const state = src ? this.slotState(src) : void 0;
      if (src && body.copy !== true) this.clearSlot(src);
      const family = /^(effect_|record_fx_)(\d+)$/.exec(splitPath(dst).name);
      if (family && this.value(dst, "plugin_id")) {
        const effects = splitPath(dst).node;
        const prefix = family[1];
        const at = Number(family[2]);
        const slot = (i) => `${effects}/${prefix}${i}`;
        const empty = (i) => !this.value(slot(i), "plugin_id");
        const count = this.children(effects).filter((c) => c.startsWith(prefix)).length;
        let free = -1;
        for (let i = at - 1; i >= 0; i--) {
          if (empty(i)) {
            free = i;
            break;
          }
        }
        if (free >= 0) {
          for (let i = free; i < at; i++) this.applySlotState(slot(i), this.slotState(slot(i + 1)));
        } else {
          for (let i = at + 1; i < count; i++) {
            if (empty(i)) {
              free = i;
              break;
            }
          }
          if (free >= 0) for (let i = free; i > at; i--) this.applySlotState(slot(i), this.slotState(slot(i - 1)));
        }
      }
      if (state) this.applySlotState(dst, state);
      return null;
    }
    static SLOT_STATE = ["plugin_id", "plugin_name", "plugin_power", "enabled", "preset_name", "preset_uid", "preset_uid_dirty", "bypass_control", "bypass_control_active_low", "plugin_error", "external_sdk_instance_id"];
    slotState(path) {
      const props = {};
      for (const k of _MockEngine.SLOT_STATE) props[k] = this.value(path, k);
      const controls = this.children(`${path}/controls`).map((c) => [c, this.properties(`${path}/controls/${c}`)]);
      return { props, controls };
    }
    applySlotState(path, state) {
      for (const c of this.children(`${path}/controls`)) this.removeNode(`${path}/controls/${c}`);
      for (const [k, v] of Object.entries(state.props)) this.setValue(path, k, k === "external_sdk_instance_id" && v !== null && v !== void 0 ? this.nextRow() : v);
      for (const [name, props] of state.controls) {
        const control = `${path}/controls/${name}`;
        this.addControl(control, String(props["control_type"] ?? "parameter"), { discrete: props["discrete"] === true, value: Number(props["value"] ?? 0), real: props["real_value"] ?? 0, str: String(props["string_value"] ?? ""), automatable: props["automatable"] === true });
        for (const [k, v] of Object.entries(props)) if (k !== "uid") this.nodes.get(control).properties.set(k, v);
      }
    }
    clearSlot(path) {
      for (const c of this.children(`${path}/controls`)) this.removeNode(`${path}/controls/${c}`);
      const cleared = { plugin_id: null, plugin_name: null, plugin_power: true, preset_name: null, preset_uid: null, preset_uid_dirty: false, bypass_control: null, bypass_control_active_low: null, plugin_error: null, external_sdk_instance_id: null };
      for (const [k, v] of Object.entries(cleared)) this.setValue(path, k, v);
    }
    /**
     * @internal `delete_playlists` (fact 170), as Edit_DeletePlaylists with no edit groups:
     * with `context_type`, each listed playlist's track is affected. A playlist a track is not
     * using is deleted. Listing only playlists in use deletes them, each track switching to
     * the version before (after, for the first); `delete_unused` deletes every playlist the
     * affected tracks are not using instead. Nothing to delete is `uasrv.invalid_value`.
     */
    deletePlaylists(sessionUid, data) {
      const base = `/sessions/${sessionUid}`;
      const body = data ?? {};
      const listed = Array.isArray(body.playlist_uid) ? body.playlist_uid : typeof body.playlist_uid === "string" ? [body.playlist_uid] : [];
      const trackOf = (pl) => this.value(`${base}/playlists/${pl}`, "track_uid");
      const current = (pl) => this.children(`${base}/tracks`).some((t) => this.value(`${base}/tracks/${t}`, "playlist_uid") === pl);
      const versionOf = (pl) => Number(this.value(`${base}/playlists/${pl}`, "version"));
      const ofTrack = (t) => this.children(`${base}/playlists`).filter((p) => trackOf(p) === t).sort((a, b) => versionOf(a) - versionOf(b));
      const doomed = new Set(listed.filter((p) => this.has(`${base}/playlists/${p}`) && !current(p)));
      const tracks = /* @__PURE__ */ new Set();
      let deleteCurrent = body.delete_unused !== true;
      if (body.context_type !== void 0) {
        for (const p of listed) {
          const t = trackOf(p);
          if (t) tracks.add(t);
          deleteCurrent = deleteCurrent && current(p);
        }
      }
      const switchAway = (t) => {
        const list = ofTrack(t);
        const now = this.value(`${base}/tracks/${t}`, "playlist_uid");
        const i = list.indexOf(now);
        if (list.length < 2 || i < 0) return;
        this.setValue(`${base}/tracks/${t}`, "playlist_uid", list[i === 0 ? 1 : i - 1]);
        doomed.add(now);
      };
      if (!deleteCurrent && body.delete_unused !== true && listed.length) {
        const version = versionOf(listed[0]);
        for (const t of tracks) {
          for (const p of ofTrack(t)) {
            if (versionOf(p) !== version) continue;
            if (current(p)) switchAway(t);
            else doomed.add(p);
          }
        }
      } else if (body.delete_unused === true) {
        for (const t of tracks) for (const p of ofTrack(t)) if (!current(p)) doomed.add(p);
      } else {
        for (const t of tracks) switchAway(t);
      }
      if (doomed.size === 0) throw new UAError("uasrv.invalid_value", "delete_playlists: nothing to delete", { cmd: "post", path: `${base}/delete_playlists` });
      for (const p of doomed) this.removeNode(`${base}/playlists/${p}`);
      return null;
    }
    /**
     * @internal `new_tracks_from_inputs` (fact 172), as Edit_NewTracksFromInputs: one audio
     * track per device input LUNA would auto-create for (not talkback, monitor, loopback),
     * named after the input (made unique), in the input's stem format unless `stem_format`
     * overrides it, with the input assigned, armed with `record_enable`. Answers
     * `{ new_tracks: [uid, ...] }`. Like LUNA, it never answers when no input is left or an
     * input is unknown. Auto gain is not modelled.
     */
    newTracksFromInputs(sessionUid, data) {
      const base = `/sessions/${sessionUid}`;
      const body = data ?? {};
      const ids = (Array.isArray(body.input_uids) ? body.input_uids : []).filter((u) => typeof u === "string" && u !== "");
      if (!ids.length) throw new UAError("uasrv.default_error", "new_tracks_from_inputs: input_uids is required", { cmd: "post", path: `${base}/new_tracks_from_inputs` });
      const inputs = ids.map((id) => this.children("/devices").map((d) => `/devices/${d}/inputs/${id}`).find((p) => this.has(p)));
      const never = () => new Promise(() => void 0);
      if (inputs.some((p) => p === void 0)) return never();
      const usable = inputs.filter((p) => autoCreatesTrack(String(this.value(p, "name") ?? "")));
      if (!usable.length) return never();
      const made = [];
      for (const input of [...new Set(usable)]) {
        const taken = new Set(this.children(`${base}/tracks`).map((t) => String(this.value(`${base}/tracks/${t}`, "name"))));
        const wanted = String(this.value(input, "name"));
        let name = wanted;
        for (let n = 2; taken.has(name); n++) name = `${wanted} ${n}`;
        const id = `t${this.children(`${base}/tracks`).length + 1}`;
        this.addTrack(sessionUid, id, { name, trackType: "audio", stemFormat: body.stem_format || String(this.value(input, "stem_format") ?? "mono") });
        this.setValue(`${base}/tracks/${id}`, "input_node_uid", splitPath(input).name);
        if (body.record_enable === true) this.setValue(`${base}/tracks/${id}`, "record_enabled", true);
        made.push(id);
      }
      return { new_tracks: made };
    }
    /** @internal Put a plugin on a track's instrument slot (or first effect slot), on a preset. */
    putPluginPreset(track, pluginId, presetPath) {
      const instrument = this.instrumentPluginIds().includes(pluginId);
      const slot = `${track}/effects/${instrument ? "instrument" : "effect_0"}`;
      if (!this.has(slot)) {
        this.addNode(slot, { properties: { uid: `${track}_instrument`, insert_type: "instrument", plugin_id: null, plugin_name: null, external_sdk_instance_id: null, enabled: true, plugin_power: true, preset_name: null, preset_uid: null, preset_uid_dirty: false }, readOnly: ["uid", "insert_type", "plugin_id", "plugin_name"] });
        this.addNode(`${slot}/controls`);
      }
      this.setValue(slot, "plugin_id", pluginId);
      this.setValue(slot, "plugin_name", this.value(`/plugins/${pluginId}`, "name") ?? pluginId);
      this.setValue(slot, "preset_uid", this.value(presetPath, "uid"));
      this.setValue(slot, "preset_name", this.value(presetPath, "preset_name"));
      this.setValue(slot, "preset_uid_dirty", false);
    }
    /**
     * `post /presets/devices/track/load` (fact 132): a track preset or an instrument plugin's
     * preset onto a track. The track records the preset and takes its name unless its
     * `name_modified` is true; a name set through `set` does not make it so.
     */
    loadTrackPreset(data) {
      const body = data ?? {};
      const where = { cmd: "post", path: "/presets/devices/track/load" };
      const track = `/sessions/${body.session_uid ?? ""}/${body.is_bus === true ? "buses" : "tracks"}/${body.uid ?? ""}`;
      if (!body.session_uid || !body.preset_uid) throw new UAError("uasrv.invalid_property", "load: session_uid and preset_uid required", where);
      const preset = this.findPreset(body.preset_uid);
      if (!preset || !this.has(track)) throw new UAError("device.database_error", "load: no such track or preset", where);
      if (preset.kind === "plugin" && body.is_bus === true) throw new UAError("uasrv.invalid_type", "load: a plugin preset cannot go on a bus", where);
      if (preset.kind === "plugin") {
        if (this.instrumentPluginIds().includes(preset.pluginId) && this.value(track, "track_type") !== "instrument") throw new UAError("uasrv.invalid_value", "load: an instrument preset needs an instrument track", where);
        this.putPluginPreset(track, preset.pluginId, preset.path);
      }
      const name = this.value(preset.path, "preset_name");
      this.setValue(track, "preset_uid", body.preset_uid);
      this.setValue(track, "preset_name", name);
      if (this.value(track, "name_modified") !== true) this.setValue(track, "name", name);
      return null;
    }
    /**
     * Add a group of preset tags for a plugin, as LUNA keeps them: a sub-category named `name`
     * under the category `category` (default `Default`) holding the tags (fact 120). Returns
     * the sub-category uid.
     */
    addPresetTagGroup(pluginId, name, tags, options = {}) {
      this.ensurePresetPlugin(pluginId);
      return this.addTagGroupAt(`/presets/plugins/${pluginId}/categories`, name, tags, options);
    }
    addTagGroupAt(categories, name, tags, options) {
      const categoryName = options.category ?? "Default";
      let categoryUid = this.children(categories).find((c) => this.value(`${categories}/${c}`, "name") === categoryName);
      if (!categoryUid) {
        categoryUid = `cat_${this.nextRow()}`;
        this.addNode(`${categories}/${categoryUid}`, { properties: { type: "category", rowid: this.nextRow(), uid: categoryUid, name: categoryName } });
        this.addNode(`${categories}/${categoryUid}/sub_categories`, { properties: { type: "sub_categories" } });
      }
      const subUid = `sub_${this.nextRow()}`;
      const sub = `${categories}/${categoryUid}/sub_categories/${subUid}`;
      this.addNode(sub, { properties: { type: "sub_category", rowid: this.nextRow(), uid: subUid, name } });
      this.addNode(`${sub}/tags`, { properties: { type: "tags" } });
      for (const tag of tags) {
        const rowid = this.nextRow();
        this.addNode(`${sub}/tags/${rowid}`, { properties: { type: "tag", rowid, tag } });
      }
      return subUid;
    }
    /** Connect or disconnect UA Assistant, which preset recommendations need (fact 121). */
    setAssistantEnabled(enabled) {
      this.setValue("/assistant", "enabled", enabled);
    }
    /**
     * Script what UA Assistant recommends for a plugin. Without one the mock ranks the plugin's
     * presets by how many words of the query appear in their name or tags.
     */
    setPresetRecommendations(pluginId, recommend) {
      this.recommenders.set(pluginId, recommend);
    }
    /** @internal */
    presetTags(pluginId, uid) {
      return this.presetTagsAt(`/presets/plugins/${pluginId}/presets/${uid}/tags`);
    }
    /** @internal */
    presetTagsAt(folder) {
      return this.children(folder).map((t) => String(this.value(`${folder}/${t}`, "tag") ?? "")).filter((t) => t !== "");
    }
    /** @internal */
    recommendPresets(pluginId, query) {
      const scripted = this.recommenders.get(pluginId);
      if (scripted) return scripted(query);
      const words = query.toLowerCase().split(/\s+/).filter((w) => w !== "");
      const root = `/presets/plugins/${pluginId}/presets`;
      return this.children(root).map((uid) => {
        const name = String(this.value(`${root}/${uid}`, "preset_name") ?? uid);
        const haystack = [name, ...this.presetTags(pluginId, uid)].join(" ").toLowerCase();
        const hits = words.filter((w) => haystack.includes(w)).length;
        return { preset_name: name, preset_uuid: uid, rrf_score: hits / 60 };
      }).filter((r) => r.rrf_score > 0).sort((a, b) => b.rrf_score - a.rrf_score).slice(0, 5);
    }
    /**
     * `/presets/plugins/<id>` with its `load` command: put a preset's identity on the effect
     * whose `uid` is given (fact 122).
     */
    ensurePresetPlugin(pluginId) {
      const path = `/presets/plugins/${pluginId}`;
      if (this.has(path)) return;
      this.addNode(path, {
        properties: { plugin_id: pluginId, factory_root: `/Mock/factory_presets/${pluginId}`, user_root: `/Mock/Presets/Plug-Ins/${pluginId}` },
        commands: {
          load: (data, engine) => {
            const body = data ?? {};
            const preset = `${path}/presets/${body.preset_uid ?? ""}`;
            const effect = engine.effectPathByUid(body.session_uid ?? "", body.uid ?? "");
            if (!effect || !body.preset_uid || !engine.has(preset)) throw new UAError("uasrv.invalid_property", "load: no such effect or preset", { cmd: "post", path: `${path}/load` });
            engine.setValue(effect, "preset_uid", body.preset_uid);
            engine.setValue(effect, "preset_name", engine.value(preset, "preset_name"));
            engine.setValue(effect, "preset_uid_dirty", false);
            return null;
          }
        }
      });
      this.addNode(`${path}/presets`, { properties: { type: "presets" } });
      this.addNode(`${path}/categories`, { properties: { type: "categories" } });
    }
    /** @internal The effect slot under `session` whose `uid` is `uid`. */
    effectPathByUid(session, uid) {
      const prefix = `/sessions/${session}/`;
      for (const [path, node] of this.nodes) {
        if (path.startsWith(prefix) && /\/effects\/[^/]+$/.test(path) && node.properties.get("uid") === uid) return path;
      }
      return void 0;
    }
    /**
     * Add an analysis result to a source (fact 205): `<source>/analysis/<kind>` with `count`,
     * `md5` and versions, and its stored result as `payload`, which a `file/data` read answers.
     * `transients` pages by `index`/`count` like LUNA; the others answer whole. Pass the payload
     * in LUNA's shape (fact 207), e.g. `{ data: { keyData: [{ key: 'C major', confidence: 0.9 }] } }`.
     * Adding it again updates the node, as a re-analysis does (fact 206).
     *
     * @example
     * engine.addAnalysis('pkg1', 'src1', 'instrument', { instrument: 'vocals', confidence: 0.8 });
     */
    addAnalysis(packageUid, sourceUid, kind, payload, options = {}) {
      const path = `${options.sourcePath ?? `/workspace/sessions/${packageUid}/audio/${sourceUid}`}/analysis/${kind}`;
      const count = options.count ?? analysisCount(kind, payload);
      const md5 = options.md5 === void 0 ? `md5-${sourceUid}-${kind}-${this.nextRow()}` : options.md5;
      if (this.has(path)) {
        this.setValue(`${path}/file`, "payload", payload);
        this.setValue(path, "count", count);
        this.setValue(path, "md5", md5);
        return;
      }
      const version = Number(payload["version"] ?? 1);
      const versionMinor = Number(payload["version_minor"] ?? 0);
      this.addNode(path, { properties: { type: kind, version, version_minor: versionMinor, count, md5 }, readOnly: ["type", "version", "version_minor", "count", "md5"] });
      this.addNode(`${path}/file`, { properties: { payload } });
    }
    /** A `file/data` read of a non-overview analysis: LUNA answers nothing without a count (fact 205). */
    analysisPage(path, params) {
      const holder = this.nodes.get(splitPath(path).node);
      const payload = holder?.properties.get("payload");
      const count = Number(params["count"] ?? 0);
      if (!payload || count === 0) return void 0;
      if (!path.includes("/analysis/transients/")) return payload;
      const data = payload["data"] ?? {};
      const total = data.location?.length ?? 0;
      const index = Math.min(Math.max(0, Number(params["index"] ?? 0)), total);
      const n = count < 0 ? total - index : Math.min(count, total - index);
      return { ...payload, index, count: n, data: { ...data, location: (data.location ?? []).slice(index, index + n), level: (data.level ?? []).slice(index, index + n) } };
    }
    /**
     * How the next job the mock starts ends (facts 200-202): `completed` (default), `empty`
     * (LUNA's `failed` with `job.no_result`), `failed` with `error`, or `instant`, where the job
     * is added, finished and removed in one turn, as LUNA's cached-analysis path can (fact 202).
     * `hold` keeps it running until {@link finishJob} or a cancel.
     *
     * @example
     * engine.planNextJob({ outcome: 'failed', error: 'job.provider_unavailable' });
     */
    planNextJob(plan) {
      this.jobPlans.push(plan);
    }
    /**
     * Start a job under `/jobs/<uid>` as deviced's Job_Service does (fact 200): the node appears
     * (status `queued`) a turn after the command answers, runs and reports progress a turn at a
     * time, then publishes its error and terminal status and is removed in the same turn.
     * `work` runs just before it ends and answers whether anything was found. Returns the uid.
     *
     * @example
     * const uid = engine.startJob({ sessionUid: 'abc', jobType: 'chord_extraction' });
     */
    startJob(spec) {
      const plan = { ...this.jobPlans.shift() ?? {} };
      const uid = (268435456 + this.nextRow()).toString(16).padStart(32, "0");
      const path = `/jobs/${uid}`;
      const properties = {
        uid,
        session_uid: spec.sessionUid,
        job_type: spec.jobType,
        status: "queued",
        stage: "",
        error: "",
        warning: "",
        cancellable: true,
        percent_complete: 0
      };
      if (spec.targetUid) properties["target_uid"] = spec.targetUid;
      let canceled = false;
      const end = () => {
        if (!this.has(path)) return;
        let status = "completed";
        let error = "";
        if (canceled) status = "canceled";
        else if (plan.outcome === "failed") {
          status = "failed";
          error = plan.error ?? "job.internal";
        } else {
          const found = spec.work ? spec.work() : true;
          if (plan.outcome === "empty" || !found) {
            status = "failed";
            error = "job.no_result";
          }
        }
        if (error) this.setValue(path, "error", error);
        if (status === "completed") this.setValue(path, "percent_complete", 100);
        this.setValue(path, "status", status);
        this.setValue(path, "cancellable", false);
        this.jobFinishers.delete(uid);
        this.removeNode(path);
      };
      const commands = {
        cancel_job: (_d, engine) => {
          if (engine.value(path, "cancellable") !== true || engine.value(path, "status") === "canceling") throw new UAError("uasrv.invalid_value", "cancel_job: no longer cancellable", { cmd: "post", path: `${path}/cancel_job` });
          canceled = true;
          engine.setValue(path, "status", "canceling");
          return null;
        }
      };
      const add = () => {
        this.addNode(path, { properties, readOnly: Object.keys(properties) });
        this.nodes.get(path).children = [];
        this.nodes.set(`${path}/commands`, { properties: /* @__PURE__ */ new Map(), readOnly: /* @__PURE__ */ new Set(), commands: new Map(Object.entries(commands)), children: [] });
      };
      if (plan.outcome === "instant") {
        plan.outcome = void 0;
        setTimeout(() => {
          add();
          end();
        }, 0);
        return uid;
      }
      this.jobFinishers.set(uid, end);
      const steps = [
        add,
        () => {
          this.setValue(path, "status", "running");
          this.setValue(path, "stage", "processing");
          this.setValue(path, "percent_complete", 40);
        },
        () => this.setValue(path, "percent_complete", 80)
      ];
      const tick = (i) => {
        setTimeout(() => {
          if (i < steps.length) {
            if (i === 0 || this.has(path)) steps[i]();
            tick(i + 1);
          } else if (!plan.hold || canceled) end();
          else tick(i);
        }, 0);
      };
      tick(0);
      return uid;
    }
    /** End a job started under a `hold` plan (see {@link planNextJob}). */
    finishJob(uid) {
      this.jobFinishers.get(uid)?.();
    }
    jobPlans = [];
    jobFinishers = /* @__PURE__ */ new Map();
    /**
     * `extract_chords` and `extract_lyrics` on the session's main context (facts 203, 204): a
     * clip, or the context's selected playlists; the job targets the clip's track. What they
     * find is the mock's stand-in, not a detector's: chords `C G Am F` a bar apart over the clip,
     * and one transcribed line per second of source.
     */
    installExtractionCommands(sessionUid, packageUid) {
      const base = `/sessions/${sessionUid}`;
      const node = this.nodes.get(`${base}/contexts/main/commands`);
      if (!node) return;
      const fail = (cmd, code, why) => new UAError(code, `${cmd}: ${why}`, { cmd: "post", path: `${base}/contexts/main/commands/${cmd}` });
      const target = (body, cmd) => {
        if (body.clip_uid !== void 0) {
          const clip = this.findClip(base, body.clip_uid);
          if (!clip) throw fail(cmd, "device.no_selection", "no such clip");
          const pl2 = clip.slice(0, clip.lastIndexOf("/clips/"));
          return { clips: [clip], track: String(this.value(pl2, "track_uid") ?? "") || void 0 };
        }
        const pls = this.value(`${base}/contexts/main`, "selection_playlists") ?? [];
        if (cmd === "extract_chords" ? pls.length !== 1 : pls.length === 0) throw fail(cmd, "device.no_selection", "nothing (or more than one track) selected");
        const pl = `${base}/playlists/${pls[0]}`;
        return { clips: this.children(`${pl}/clips`).map((c) => `${pl}/clips/${c}`), track: String(this.value(pl, "track_uid") ?? "") || void 0 };
      };
      node.commands.set("extract_chords", (data) => {
        const body = data ?? {};
        if (!body.session_uid) throw fail("extract_chords", "uasrv.missing_field", "session_uid is required");
        const { clips, track } = target(body, "extract_chords");
        this.startJob({
          sessionUid,
          jobType: "chord_extraction",
          ...track ? { targetUid: track } : {},
          work: () => {
            const names = ["C", "G", "Am", "F"];
            let found = false;
            for (const clip of clips) {
              const start = Number(this.value(clip, "start") ?? 0);
              const stop = Number(this.value(clip, "stop") ?? start);
              const segments = [];
              for (let t = start, i = 0; t < stop; t += 4 * 96e9, i++) {
                this.addChord(sessionUid, t, names[i % 4]);
                segments.push({ chord_complex_pop: names[i % 4], start: i * 2, end: i * 2 + 2 });
                found = true;
              }
              const source = this.value(clip, "source_uid");
              if (typeof source === "string" && source) this.addAnalysis(packageUid, source, "chord", { version: 1, index: 0, count: segments.length, key: "C major", data: segments });
            }
            return found;
          }
        });
        return null;
      });
      node.commands.set("extract_lyrics", (data) => {
        const body = data ?? {};
        if (!body.session_uid) throw fail("extract_lyrics", "uasrv.missing_field", "session_uid is required");
        const { clips, track } = target(body, "extract_lyrics");
        const known = this.value("/lyric_transcription", "providers") ?? [];
        if (body.provider !== void 0 && !known.includes(body.provider)) this.jobPlans.unshift({ outcome: "failed", error: "job.provider_unavailable" });
        this.startJob({
          sessionUid,
          jobType: "lyric_transcription",
          ...track ? { targetUid: track } : {},
          work: () => {
            let found = false;
            for (const clip of clips) {
              const source = this.value(clip, "source_uid");
              if (typeof source !== "string" || !source) continue;
              const from = Number(this.value(clip, "source_start") ?? 0);
              const to = Number(this.value(clip, "source_stop") ?? from);
              for (let ns = from, n = 1; ns < to; ns += 1e9, n++) {
                const text = `line ${n}`;
                this.addLyric(sessionUid, { sourceUid: source, location: ns, length: 8e8, text, words: [{ word: "line", offset: 0, length: 4e8 }, { word: String(n), offset: 4e8, length: 4e8 }] });
                if (body.add_to_session === true) this.addLyric(sessionUid, { location: Number(this.value(clip, "start") ?? 0) + (n - 1) * 2 * 96e9, length: 96e9, text });
                found = true;
              }
            }
            return found;
          }
        });
        return null;
      });
    }
    /**
     * Add a lyric line to a session (fact 152): a ruler line at a tick, or with `sourceUid` a line
     * transcribed from that source, at nanoseconds into it. `words` is stored as LUNA sends it, a
     * JSON string. Answers the line's rowid.
     */
    addLyric(session, line) {
      const base = `/sessions/${session}/lyrics`;
      const rowid = line.rowid ?? this.children(base).length + 1;
      this.addNode(`${base}/${rowid}`, {
        properties: {
          type: "lyric",
          rowid,
          source_uid: line.sourceUid ?? "00000000000000000000000000000000",
          // LUNA's units: 0 ticks (a ruler line), 1 time (a transcribed line).
          units: line.sourceUid ? 1 : 0,
          length: line.length ?? 0,
          location: line.location,
          text: line.text,
          words: JSON.stringify({ words: line.words ?? [] })
        },
        readOnly: ["rowid"]
      });
      return rowid;
    }
    /**
     * @internal The rowid of the lyric line at `location` among the ruler's lines, or with
     * `sourceUid` among that source's lines (fact 153).
     */
    lyricAt(session, location, sourceUid) {
      const base = `/sessions/${session}/lyrics`;
      const isRuler = (v) => /^[0-]*$/.test(String(v ?? ""));
      return this.children(base).find((row) => {
        const src = this.value(`${base}/${row}`, "source_uid");
        const sameKind = sourceUid === void 0 ? isRuler(src) : src === sourceUid;
        return sameKind && this.value(`${base}/${row}`, "location") === location;
      });
    }
    /**
     * @internal Re-derive the ticks of a session's time signatures from the first, keeping each
     * one's bar, as deviced's `Edit_TimeSignatures` does after a set or a delete (fact 154).
     */
    retickTimeSignatures(sessionBase) {
      const folder = `${sessionBase}/time_signatures`;
      const rows = this.children(folder).map((id) => ({ id, bar: Number(this.value(`${folder}/${id}`, "bar") ?? 1), tick: Number(this.value(`${folder}/${id}`, "tick") ?? 0), n: Number(this.value(`${folder}/${id}`, "numerator") ?? 4), d: Number(this.value(`${folder}/${id}`, "denominator") ?? 4) })).sort((a, b) => a.bar - b.bar);
      let prev = rows[0];
      for (const row of rows.slice(1)) {
        const tick = prev.tick + (row.bar - prev.bar) * prev.n * (4 * 96e9 / prev.d);
        if (tick !== row.tick) this.setValue(`${folder}/${row.id}`, "tick", tick);
        row.tick = tick;
        prev = row;
      }
    }
    /**
     * Register a session package in the workspace. `template` makes it a session template
     * (`.lunatemplate`) that `new_session_from_template` copies, with `tracks` as the new
     * session's tracks; `online: false` is one whose file is missing. `sessionType` is the
     * row's `session_type` (`'default'`, `'standalone'`, ...), `directoryPath` its folder.
     */
    addPackage(uid, options = {}) {
      const ext = options.template ? "lunatemplate" : "luna";
      this.addNode(`/workspace/sessions/${uid}`, {
        properties: { uid, file_name: `${options.name ?? uid}.${ext}`, directory_path: options.directoryPath ?? `/tmp/${options.name ?? uid}`, session_type: options.sessionType ?? (options.template ? "session_template" : "default"), factory: options.factory ?? false, favorite: options.favorite ?? false, created: options.lastOpened ?? 0, modified: 0, last_opened: options.lastOpened ?? 0, comments: "" }
      });
      if (options.tracks) this.templateTracks.set(uid, options.tracks);
      if (options.online === false) this.offlinePackages.add(uid);
    }
    /** @internal Files `delete_unused_media` keeps for a reason the mock does not model (undo, versions, backups). */
    keptMedia = /* @__PURE__ */ new Map();
    /**
     * Make `delete_unused_media` keep a file of a package for `reason` (`'undo'`, `'version'`,
     * `'backup'`, ...), as LUNA keeps one undo history or a saved version still uses (fact 240).
     *
     * @example engine.keepMedia('pkg_abc', 'src3', 'undo');
     */
    keepMedia(packageUid, uid, reason) {
      this.keptMedia.set(`${packageUid}:${uid}`, reason);
    }
    /** @internal The `delete_unused_media` handler. */
    deleteUnusedMedia(data) {
      const body = data ?? {};
      const where = { cmd: "post", path: "/workspace/delete_unused_media" };
      if (typeof body.session_package_uid !== "string" || body.session_package_uid === "") throw new UAError("uasrv.missing_field", "delete_unused_media: session_package_uid is required", where);
      const pkg = body.session_package_uid;
      const folder = `/workspace/sessions/${pkg}/audio`;
      const all = this.has(folder) ? this.children(folder) : [];
      const used = /* @__PURE__ */ new Set();
      for (const session of this.children("/sessions")) {
        if (String(this.value(`/sessions/${session}`, "session_package_uid")) !== pkg) continue;
        for (const playlist of this.children(`/sessions/${session}/playlists`)) {
          for (const clip of this.children(`/sessions/${session}/playlists/${playlist}/clips`)) {
            const path = `/sessions/${session}/playlists/${playlist}/clips/${clip}`;
            for (const prop of ["source_uid", "render_source_uid"]) {
              const v = this.value(path, prop);
              if (typeof v === "string" && v) used.add(v);
            }
          }
        }
      }
      const unused = [];
      const kept = [];
      for (const uid of all) {
        let reason = used.has(uid) ? "session" : this.keptMedia.get(`${pkg}:${uid}`);
        if (reason === "undo" && body.clear_undo === true) reason = void 0;
        if (reason === "backup" && body.delete_auto_backups === true) reason = void 0;
        if (reason) kept.push({ uid, reason });
        else unused.push(uid);
      }
      if (body.pre_flight !== true) {
        for (const uid of unused) {
          this.removeNode(`${folder}/${uid}`);
          this.keptMedia.delete(`${pkg}:${uid}`);
        }
      }
      return {
        total_files: all.length,
        total_unused_files: unused.length,
        files_only_in_backups: kept.filter((k) => k.reason === "backup").length,
        unused_files: unused,
        kept_files: kept
      };
    }
    /**
     * Publish whether `command` on `nodePath` is enabled, as LUNA does at
     * `<nodePath>/<command>/enabled` (fact 234), and push changes. Posting the command is not
     * affected: LUNA's own handlers decide what a disabled command does.
     */
    setCommandEnabled(nodePath, command, enabled) {
      const path = `${nodePath}/${command}`;
      if (this.has(path)) this.setValue(path, "enabled", enabled);
      else this.addNode(path, { properties: { enabled } });
    }
    /**
     * Raise an error notice in `/errors` (fact 235), as LUNA's error service does: `group` is
     * stored as LUNA stores it, JSON text. Answers its uid.
     */
    addErrorNotice(notice) {
      if (!this.has("/errors")) this.addNode("/errors", { properties: { type: "folder" } });
      const uid = notice.uid ?? `err${this.children("/errors").length + 1}`;
      this.addNode(`/errors/${uid}`, {
        properties: {
          uid,
          error_timestamp: notice.timestamp ?? Math.floor(Date.now() / 1e3),
          error_level: notice.level ?? "error",
          error_code: notice.code,
          error_title: notice.title ?? "",
          error_payload: notice.payload ?? "",
          error_btn_title: "",
          error_parent_uuid: null,
          error_group: JSON.stringify(notice.groups ?? [])
        }
      });
      return uid;
    }
    /** Per template package, the tracks a session made from it starts with. */
    templateTracks = /* @__PURE__ */ new Map();
    /**
     * Preference contexts as LUNA keeps them on disk, one record per context (fact 232): a
     * context is loaded into `/preferences/<context>` only when `init_preference` names it.
     * Seed one to model values left by an earlier run.
     */
    preferenceFiles = /* @__PURE__ */ new Map();
    /** Packages whose file is missing: the query answers `file_online: false` for them. */
    offlinePackages = /* @__PURE__ */ new Set();
    /** @internal The highest lyric rowid handed out per session: deleted rows keep theirs (fact 153). */
    lyricRowHigh = /* @__PURE__ */ new Map();
    /** Tags per session package, added with `/workspace/add_tag` or set here (fact 161). */
    packageTags = /* @__PURE__ */ new Map();
    /** MIDI and video files `import_file` copied into packages (fact 163). */
    importedFiles = [];
    /** A new client connection. */
    port() {
      const port = new MockPort(this);
      this.ports.add(port);
      return port;
    }
    // ---------------------------------------------------------------------------------------
    // Tree building
    // ---------------------------------------------------------------------------------------
    /** Create a node (and any missing ancestors). Pushes `added` to subscribers. */
    addNode(path, spec = {}) {
      const clean = normalize(path);
      if (clean !== "/" && !this.nodes.has(parentOf(clean))) this.addNode(parentOf(clean));
      const node = {
        properties: new Map(Object.entries(spec.properties ?? {})),
        readOnly: new Set(spec.readOnly ?? []),
        commands: new Map(Object.entries(spec.commands ?? {})),
        children: []
      };
      const existed = this.nodes.has(clean);
      this.nodes.set(clean, node);
      if (clean !== "/") {
        const parent = this.nodes.get(parentOf(clean));
        const name = splitPath(clean).name;
        if (parent && !parent.children.includes(name)) parent.children.push(name);
      }
      if (!existed && clean !== "/") this.push({ path: clean, operation: "added" }, void 0);
      this.clipChanged(clean);
      if (!existed && /^\/sessions\/[^/]+\/playlists\/[^/]+\/clips\/[^/]+$/.test(clean)) {
        addClipChildren(this, clean, (path2, gain) => this.addControl(path2, "gain", { discrete: false, value: gain, real: gain, str: gain.toFixed(1), automatable: true, normalized: Taper.named(Taper.DEFAULT_NAME).toNormalized(gain) }));
      }
    }
    /** @internal What mock-automation.ts needs from inside the engine. */
    editHelpers = {
      zeroControl: (path) => {
        for (const [prop, v] of Object.entries({ value: 0, real_value: 0, normalized_value: FADER_ZERO, string_value: "0.0" })) if (this.value(path, prop) !== v) this.setValue(path, prop, v);
      },
      tickAfter: (sessionPath, tick, seconds) => this.tickAfter(sessionPath, tick, seconds)
    };
    /** Remove a node and its subtree. Pushes `removed` to subscribers. */
    removeNode(path) {
      const clean = normalize(path);
      if (!this.nodes.has(clean)) return;
      for (const key of [...this.nodes.keys()]) {
        if (key === clean || key.startsWith(clean + "/")) this.nodes.delete(key);
      }
      const parent = this.nodes.get(parentOf(clean));
      const name = splitPath(clean).name;
      if (parent) parent.children = parent.children.filter((c) => c !== name);
      this.push({ path: clean, operation: "removed" }, void 0);
      this.clipChanged(clean);
    }
    /**
     * Load session `uid` over the focused one, as LUNA does (fact 245): the old session goes with
     * one `removed` per node (deepest first; LUNA's order is not measured), the new one is added,
     * and `focused_session` changes with no push.
     *
     * @example
     * engine.addSession('big', { tracks: ['Vox', 'Bass'] });
     * engine.loadOver('small', { tracks: ['Keys'] });
     * await engine.settled();
     * await luna.settled();
     * luna.sessions.focused.value?.uid; // 'small'
     */
    loadOver(uid, options = {}) {
      const old = this.nodes.get("/sessions")?.properties.get("focused_session");
      if (typeof old === "string" && old && this.nodes.has(`/sessions/${old}`)) {
        const root = `/sessions/${old}`;
        const paths = [...this.nodes.keys()].filter((k) => k === root || k.startsWith(root + "/"));
        for (const p of paths.sort((a, b) => b.split("/").length - a.split("/").length)) this.removeNode(p);
      }
      this.addSession(uid, { ...options, focused: false });
      this.nodes.get("/sessions").properties.set("focused_session", uid);
    }
    /** @internal Drop a property; LUNA pushes nothing for it (fact 110). */
    deleteValue(nodePath, property) {
      this.nodes.get(normalize(nodePath))?.properties.delete(property);
    }
    /** Engine-side property change: updates the tree and pushes to every subscribed port. */
    setValue(nodePath, property, value) {
      const clean = normalize(nodePath);
      const node = this.nodes.get(clean);
      if (!node) throw new Error(`MockEngine: no node ${nodePath}`);
      const stopping = property === "playing" && value !== true && node.properties.get("playing") === true && /^\/sessions\/[^/]+$/.test(clean);
      const stopTick = stopping ? this.stopTickOf(node) : 0;
      node.properties.set(property, value);
      this.push({ path: `${clean === "/" ? "" : clean}/${property}/value`, data: value }, void 0);
      if (stopping) this.afterStop(clean, stopTick);
      this.clipChanged(clean);
      this.transportChanged(clean, property);
      if (property === "play_start" && /^\/sessions\/[^/]+$/.test(clean) && node.properties.get("playing") !== true) {
        this.setValue(clean, "location", this.locationAt(clean, Number(value)));
      }
      if (property === "taper" && typeof node.properties.get("real_value") === "number" && node.properties.get("discrete") !== true) {
        this.setValue(clean, "normalized_value", faderTaper(node.properties).toNormalized(Number(node.properties.get("real_value"))));
      }
    }
    /**
     * The session `location` LUNA reports for `tick`: bar|beat from the session's time
     * signatures, whose `bar` numbers need not put bar 1 at tick 0 (fact 91), and `min_sec`
     * from the tempo map (fact 96).
     */
    locationAt(sessionPath, tick) {
      const beatTicks = 96e9;
      const sigs = this.children(`${sessionPath}/time_signatures`).map((id) => this.nodes.get(`${sessionPath}/time_signatures/${id}`).properties).map((p) => ({ tick: Number(p.get("tick") ?? 0), bar: Number(p.get("bar") ?? 1), n: Number(p.get("numerator") ?? 4), d: Number(p.get("denominator") ?? 4) })).sort((a, b) => a.tick - b.tick);
      const sig = sigs.filter((x) => x.tick <= tick).at(-1) ?? sigs[0] ?? { tick: 0, bar: 1, n: 4, d: 4 };
      const beat = beatTicks * 4 / sig.d;
      const rel = tick - sig.tick;
      const inBar = (rel % (beat * sig.n) + beat * sig.n) % (beat * sig.n);
      const seconds = this.secondsAt(sessionPath, tick);
      const previous2 = this.nodes.get(sessionPath)?.properties.get("location");
      return {
        tick,
        bar_beat: { bar: sig.bar + Math.floor(rel / (beat * sig.n)), beat: 1 + Math.floor(inBar / beat), tick: inBar % beat },
        min_sec: { minutes: Math.floor(seconds / 60), seconds: seconds % 60 },
        tempo: previous2?.tempo ?? 120,
        time_signature: { numerator: sig.n, denominator: sig.d },
        playing: this.nodes.get(sessionPath)?.properties.get("playing") === true
      };
    }
    /**
     * What a playlist plays (fact 116): every clip cut at every clip edge, each piece given to
     * the highest layer (then the narrower clip, then the larger uid), neighbouring pieces of one
     * clip joined. Time order.
     */
    segmentsOf(playlistPath) {
      const clips = this.children(`${playlistPath}/clips`).map((uid) => {
        const p = this.nodes.get(`${playlistPath}/clips/${uid}`).properties;
        return { uid, path: `${playlistPath}/clips/${uid}`, name: p.get("name"), start: Number(p.get("start") ?? 0), stop: Number(p.get("stop") ?? 0), layer: Number(p.get("layer") ?? 0), sourceStart: Number(p.get("source_start") ?? 0), sourceStop: Number(p.get("source_stop") ?? 0) };
      }).filter((c) => c.stop > c.start);
      const edges = [...new Set(clips.flatMap((c) => [c.start, c.stop]))].sort((a, b) => a - b);
      const segments = [];
      for (let i = 0; i + 1 < edges.length; i++) {
        const [from, to] = [edges[i], edges[i + 1]];
        const winner = clips.filter((c) => c.start <= from && c.stop >= to).sort((a, b) => b.layer - a.layer || a.stop - a.start - (b.stop - b.start) || (a.uid < b.uid ? 1 : a.uid > b.uid ? -1 : 0))[0];
        if (!winner) continue;
        const last = segments.at(-1);
        if (last && last.clip === winner && last.stop === from) last.stop = to;
        else segments.push({ clip: winner, start: from, stop: to });
      }
      return segments;
    }
    /**
     * One segment's fades as LUNA compiles them (fact 117): a crossfade with the segment it
     * adjoins, measured from the edit between them, whether the clips are butted or overlap;
     * otherwise the clip's plain fade-in on its first segment and fade-out on its last.
     */
    segmentFades(segments, i, playlistPath) {
      const seg = segments[i];
      const prev = segments[i - 1]?.stop === seg.start ? segments[i - 1] : void 0;
      const next = segments[i + 1]?.start === seg.stop ? segments[i + 1] : void 0;
      const rows = this.fadeRows(`${playlistPath}/clips/${seg.clip.uid}`);
      const abs = (r, edge) => r ? { ...r, start: edge + r.startOffset, stop: edge + r.stopOffset, clipPath: seg.clip.path } : void 0;
      const crossIn = prev && rows.find((r) => r.type === "fade_in" && r.contributor === prev.clip.uid);
      const crossOut = next && rows.find((r) => r.type === "fade_out" && r.contributor === next.clip.uid);
      const plainIn = seg.start === seg.clip.start ? rows.find((r) => r.type === "fade_in" && !r.contributor) : void 0;
      const plainOut = seg.stop === seg.clip.stop ? rows.find((r) => r.type === "fade_out" && !r.contributor) : void 0;
      return { fin: crossIn ? abs(crossIn, seg.start) : abs(plainIn, seg.clip.start), fout: crossOut ? abs(crossOut, seg.stop) : abs(plainOut, seg.clip.stop) };
    }
    /** A clip node or one of its properties changed: recompile its playlist if a client enabled that. */
    clipChanged(path) {
      const m = /^(\/sessions\/[^/]+\/playlists\/[^/]+)\/clips\/[^/]+(?:\/fades(?:\/[^/]+)?)?$/.exec(path);
      if (m && this.nodes.get(m[1])?.properties.get("enable_compiled_clips") === true) this.compilePlaylist(m[1]);
    }
    /**
     * Publish a playlist's compiled clips the way deviced's clip compiler and
     * `Sesn_CompiledClips` do (fact 116): cut every clip at every clip edge, give each piece to
     * the highest layer (then the narrower clip, then the larger uid), join neighbouring pieces
     * of one clip, and cut each segment's source range out through the tempo map. Nodes are
     * named by a running counter and updated in place while their start stays put. The mock
     * keeps no fades, so they publish as null and the full range equals the segment.
     */
    compilePlaylist(playlistPath) {
      const sessionPath = playlistPath.slice(0, playlistPath.indexOf("/playlists/"));
      const folder = `${playlistPath}/compiled_clips`;
      if (!this.nodes.has(folder)) this.addNode(folder);
      const segments = this.segmentsOf(playlistPath);
      const clips = segments.map((s) => s.clip);
      const state = this.compiled.get(playlistPath) ?? { byStart: /* @__PURE__ */ new Map(), next: 0 };
      this.compiled.set(playlistPath, state);
      const sourceAt = (clip, tick) => Math.round(clip.sourceStart + (this.secondsAt(sessionPath, tick) - this.secondsAt(sessionPath, clip.start)) * 1e9);
      const kept = /* @__PURE__ */ new Set();
      for (const seg of segments) {
        kept.add(seg.start);
        const props = { clip_uid: seg.clip.uid, name: seg.clip.name, start: seg.start, stop: seg.stop, source_start: sourceAt(seg.clip, seg.start), source_stop: sourceAt(seg.clip, seg.stop) };
        if (this.compiledClipFades) {
          const { fin, fout } = this.segmentFades(segments, segments.indexOf(seg), playlistPath);
          Object.assign(props, { full_start: fin?.contributor ? Math.min(seg.start, fin.start) : seg.start, full_stop: fout?.contributor ? Math.max(seg.stop, fout.stop) : seg.stop });
          const clipProps = this.nodes.get(`${playlistPath}/clips/${seg.clip.uid}`).properties;
          const clipRender = clipProps.get("render_state") === "current" ? clipProps.get("render_source_uid") : void 0;
          if (typeof clipRender === "string" && clipRender) {
            const piece = segments.filter((s) => s.clip === seg.clip).indexOf(seg);
            Object.assign(props, { render_source_uid: piece === 0 ? clipRender : `${clipRender}_${piece}`, render_source_start: 0, render_source_stop: Math.round((this.secondsAt(sessionPath, seg.stop) - this.secondsAt(sessionPath, seg.start)) * 1e9), needs_render: true });
          } else Object.assign(props, { render_source_uid: null, render_source_start: null, render_source_stop: null, needs_render: false });
          for (const [side, f] of [["fade_in", fin], ["fade_out", fout]]) {
            props[`${side}_uid`] = f?.uid ?? null;
            props[`${side}_start`] = f?.start ?? null;
            props[`${side}_stop`] = f?.stop ?? null;
            props[`${side}_shape`] = f?.shape ?? null;
            props[`${side}_curvature`] = f ? f.curvature : null;
            props[`${side}_crossfade`] = f ? f.contributor !== void 0 : null;
            props[`${side}_contributor_clip_uid`] = f?.contributor ?? null;
          }
        }
        const name = state.byStart.get(seg.start);
        if (name === void 0 || !this.nodes.has(`${folder}/${name}`)) {
          const fresh = String(state.next++);
          state.byStart.set(seg.start, fresh);
          this.addNode(`${folder}/${fresh}`, { properties: props, readOnly: Object.keys(props) });
          continue;
        }
        const node = this.nodes.get(`${folder}/${name}`);
        for (const [k, v] of Object.entries(props)) if (node.properties.get(k) !== v) this.setValue(`${folder}/${name}`, k, v);
      }
      for (const [start, name] of [...state.byStart]) {
        if (kept.has(start)) continue;
        state.byStart.delete(start);
        this.removeNode(`${folder}/${name}`);
      }
    }
    fadeCounter = 0;
    /**
     * @internal A clip uid free in the whole session, as LUNA's are: `<prefix><n>` (`clip`,
     * `midi` or `take`), counting on from the clips on the playlist and skipping any uid any
     * playlist already uses, so two tracks never share a clip uid.
     */
    nextClipId(base, playlist, prefix = "clip") {
      const here = this.children(`${base}/playlists/${playlist}/clips`);
      const taken = new Set(this.children(`${base}/playlists`).flatMap((pl) => this.children(`${base}/playlists/${pl}/clips`)));
      let n = here.length + 1;
      while (taken.has(`${prefix}${n}`)) n++;
      return `${prefix}${n}`;
    }
    /** A clip's stored fade rows (`<clip>/fades/<uid>`), offsets relative to the clip edge. */
    fadeRows(clipPath) {
      return this.children(`${clipPath}/fades`).map((uid) => {
        const p = this.nodes.get(`${clipPath}/fades/${uid}`).properties;
        const contributor = p.get("contributor_clip_uid");
        return {
          uid,
          type: String(p.get("fade_type")),
          shape: String(p.get("fade_shape") ?? "log"),
          curvature: Number(p.get("fade_curvature") ?? 0),
          startOffset: Number(p.get("start_offset") ?? 0),
          stopOffset: Number(p.get("stop_offset") ?? 0),
          contributor: typeof contributor === "string" && contributor ? contributor : void 0
        };
      });
    }
    /** Create or update a fade row the way `set_fade` does: shape only for a new one (fact 117). */
    putFade(clipPath, type, contributor, startOffset, stopOffset, shape, results) {
      const existing = this.fadeRows(clipPath).find((r) => r.type === type && r.contributor === contributor);
      if (existing) {
        if (existing.startOffset === startOffset && existing.stopOffset === stopOffset) return;
        this.setValue(`${clipPath}/fades/${existing.uid}`, "start_offset", startOffset);
        this.setValue(`${clipPath}/fades/${existing.uid}`, "stop_offset", stopOffset);
        results.changed.push({ fade_uid: existing.uid, properties: { start_offset: startOffset, stop_offset: stopOffset } });
        return;
      }
      const uid = `fade${++this.fadeCounter}`;
      const clipUid = splitPath(clipPath).name;
      const properties = { uid, clip_uid: clipUid, contributor_clip_uid: contributor ?? null, fade_type: type, fade_shape: shape, start_offset: startOffset, stop_offset: stopOffset, fade_curvature: 0, fade_reference_edge: false };
      this.addNode(`${clipPath}/fades/${uid}`, { properties, readOnly: ["uid", "clip_uid", "contributor_clip_uid"] });
      results.added.push({ clip_uid: clipUid, fade_uid: uid, properties });
    }
    /** The tick `seconds` after `tick` through the tempo map. */
    /** @internal `trim_clip` on one clip (fact 77). */
    trimClip(sessionPath, clipPath, body) {
      const refuse = (why) => {
        throw new UAError("uasrv.invalid_value", `trim_clip: ${why}`, { cmd: "post", path: `${sessionPath}/contexts/main/commands/trim_clip` });
      };
      const start = Number(this.value(clipPath, "start"));
      const stop = Number(this.value(clipPath, "stop"));
      const newStart = body.start ?? start;
      const newStop = body.stop ?? stop;
      if (newStart >= newStop) refuse("start must be before stop");
      const type = this.value(clipPath, "clip_type");
      const sourceStart = this.value(clipPath, "source_start");
      const sourceStop = this.value(clipPath, "source_stop");
      if ((type === "audio" || type === "video" || type === 0 || type === 1) && typeof sourceStart === "number" && typeof sourceStop === "number" && body.enable_tce !== true) {
        const at = (tick) => this.secondsAt(sessionPath, tick);
        const nsPerSecond = (sourceStop - sourceStart) / (at(stop) - at(start) || 1);
        const toSource = (tick) => Math.round(sourceStart + (at(tick) - at(start)) * nsPerSecond);
        const nextStart = toSource(newStart);
        const nextStop = toSource(newStop);
        const pkg = this.value(sessionPath, "session_package_uid");
        const length = this.value(`/workspace/sessions/${String(pkg)}/audio/${String(this.value(clipPath, "source_uid"))}`, "length");
        if (nextStart < 0) refuse("the new start is before the start of the source file");
        if (typeof length === "number" && length > 0 && nextStop > length) refuse("the new stop is past the end of the source file");
        this.setValue(clipPath, "source_start", nextStart);
        this.setValue(clipPath, "source_stop", nextStop);
      }
      this.setValue(clipPath, "start", newStart);
      this.setValue(clipPath, "stop", newStop);
    }
    tickAfter(sessionPath, tick, seconds) {
      const target = this.secondsAt(sessionPath, tick) + seconds;
      let lo = tick, hi = tick + 96e9;
      while (this.secondsAt(sessionPath, hi) < target) hi += hi - tick;
      for (let i = 0; i < 64; i++) {
        const mid = (lo + hi) / 2;
        if (this.secondsAt(sessionPath, mid) < target) lo = mid;
        else hi = mid;
      }
      return Math.round(hi);
    }
    /** @internal What the last timeline copy or cut put on the clipboard: its length and each track's clips, offset from the range start. */
    timelineClipboard;
    /** @internal Bounces that add their audio to the session: the sources {@link finishRender} files when one completes (fact 274). */
    renderPlans = /* @__PURE__ */ new Map();
    /**
     * @internal The edit context's clip commands with focus `timeline` (fact 150), as LUNA does
     * them: on the clips of the selected tracks' active playlists inside the selected range.
     * `copy` puts them on the clipboard cut to the range; `clear` takes the range out of them
     * (trimming or splitting a clip that crosses an edge) and collapses the selection to its
     * start; `cut` is both; `paste` puts the clipboard at the selection start, the first copied
     * track's clips on the first selected track and so on, and selects what it pasted;
     * `duplicate` pastes the range right after itself and selects the copy. Nothing happens
     * without a range, or with another focus.
     */
    timelineEdit(base, command) {
      const ctx = `${base}/contexts/main`;
      if (this.value(ctx, "focus") !== "timeline") return null;
      const list = (v) => Array.isArray(v) ? v.map(String) : typeof v === "string" && v ? [v] : [];
      const tracks = list(this.value(ctx, "selection_tracks")).filter((t) => this.has(`${base}/tracks/${t}`));
      const playlists = tracks.map((t) => String(this.value(`${base}/tracks/${t}`, "playlist_uid")));
      const start = this.value(ctx, "selection_start");
      const stop = this.value(ctx, "selection_stop");
      const s = typeof start === "number" ? start : void 0;
      const e = typeof stop === "number" ? stop : void 0;
      const ns = (a, b) => Math.round((this.secondsAt(base, b) - this.secondsAt(base, a)) * 1e9);
      const clipsOf = (pl) => this.children(`${base}/playlists/${pl}/clips`).map((uid) => {
        const path = `${base}/playlists/${pl}/clips/${uid}`;
        return { uid, path, props: Object.fromEntries(this.nodes.get(path).properties) };
      });
      const num2 = (v) => Number(v ?? 0);
      const copy = () => {
        if (s === void 0 || e === void 0 || e <= s) return false;
        this.timelineClipboard = {
          length: e - s,
          lanes: playlists.map(
            (pl) => clipsOf(pl).filter((c) => num2(c.props["start"]) < e && num2(c.props["stop"]) > s).map((c) => {
              const c0 = num2(c.props["start"]);
              const from = Math.max(c0, s);
              const to = Math.min(num2(c.props["stop"]), e);
              const srcStart = num2(c.props["source_start"]) + ns(c0, from);
              return { ...c.props, start: from - s, stop: to - s, source_start: srcStart, source_stop: srcStart + ns(from, to) };
            })
          )
        };
        return true;
      };
      const clear = () => {
        if (s === void 0 || e === void 0 || e <= s) return;
        for (const pl of playlists) {
          for (const c of clipsOf(pl)) {
            const c0 = num2(c.props["start"]);
            const c1 = num2(c.props["stop"]);
            if (c1 <= s || c0 >= e) continue;
            const src0 = num2(c.props["source_start"]);
            if (c0 >= s && c1 <= e) {
              this.removeNode(c.path);
              continue;
            }
            if (c0 < s && c1 > e) {
              const tailSrc = src0 + ns(c0, e);
              const id = this.nextClipId(base, pl);
              this.addNode(`${base}/playlists/${pl}/clips/${id}`, { properties: { ...c.props, uid: id, start: e, source_start: tailSrc } });
              this.setValue(c.path, "stop", s);
              this.setValue(c.path, "source_stop", src0 + ns(c0, s));
            } else if (c0 < s) {
              this.setValue(c.path, "stop", s);
              this.setValue(c.path, "source_stop", src0 + ns(c0, s));
            } else {
              this.setValue(c.path, "source_start", src0 + ns(c0, e));
              this.setValue(c.path, "start", e);
            }
          }
        }
        this.setValue(ctx, "selection_stop", s);
      };
      const paste = (at) => {
        const board = this.timelineClipboard;
        if (!board) return;
        board.lanes.forEach((clips, i) => {
          const pl = playlists[i];
          if (!pl) return;
          for (const c of clips) {
            const id = this.nextClipId(base, pl);
            this.addNode(`${base}/playlists/${pl}/clips/${id}`, { properties: { ...c, uid: id, start: num2(c["start"]) + at, stop: num2(c["stop"]) + at } });
          }
        });
        this.setValue(ctx, "selection_start", at);
        this.setValue(ctx, "selection_stop", at + board.length);
      };
      switch (command) {
        case "copy":
          copy();
          break;
        case "clear":
          clear();
          break;
        case "cut":
          if (copy()) clear();
          break;
        case "paste":
          if (s !== void 0) paste(s);
          break;
        case "duplicate":
          if (copy() && e !== void 0) paste(e);
          break;
      }
      return null;
    }
    /** The playlists a context edit names: `playlist_uid`, else `track_uid` (active playlists), else the selection. */
    /** @internal */
    editPlaylists(base, body, tracksOnly = false) {
      const list = (v) => v === void 0 || v === null ? void 0 : (Array.isArray(v) ? v : [v]).map(String);
      const tracks = list(body["track_uid"]);
      if (tracks) return tracks.map((t) => String(this.value(`${base}/tracks/${t}`, "playlist_uid")));
      const playlists = tracksOnly ? void 0 : list(body["playlist_uid"]);
      return playlists ?? list(this.value(`${base}/contexts/main`, "selection_playlists")) ?? [];
    }
    /**
     * @internal The clip and fade edits of the edit context, as measured on LUNA (fact 117):
     * explicit ranges where LUNA takes them, the selection where it reads one.
     */
    clipEdit(base, command, data) {
      const body = data ?? {};
      const ctx = `${base}/contexts/main`;
      const clipsOf = (pl) => this.children(`${base}/playlists/${pl}/clips`).map((uid) => {
        const path = `${base}/playlists/${pl}/clips/${uid}`;
        const p = this.nodes.get(path).properties;
        return { uid, path, start: Number(p.get("start")), stop: Number(p.get("stop")), sourceUid: p.get("source_uid"), sourceStart: Number(p.get("source_start") ?? 0), sourceStop: Number(p.get("source_stop") ?? 0) };
      });
      const nsBetween = (a, b) => Math.round((this.secondsAt(base, b) - this.secondsAt(base, a)) * 1e9);
      const newClipFrom = (pl, fromPath, props) => {
        const id = this.nextClipId(base, pl);
        const source = Object.fromEntries(this.nodes.get(fromPath).properties);
        this.addNode(`${base}/playlists/${pl}/clips/${id}`, { properties: { ...source, uid: id, ...props } });
        return id;
      };
      switch (command) {
        case "move_clips": {
          const start = Number(body["start"] ?? this.value(ctx, "selection_start"));
          const stop = Number(body["stop"] ?? this.value(ctx, "selection_stop"));
          const location = Number(body["location"]);
          if (!Number.isFinite(location)) throw new UAError("uasrv.invalid_property", "move_clips: location is required", { cmd: "post", path: `${ctx}/commands/move_clips` });
          const remap = Array.isArray(body["playlists"]) ? body["playlists"].filter((e) => e?.source_playlist && e.destination_playlist).map((e) => [e.source_playlist, e.destination_playlist]) : [];
          const pairs = remap.length ? remap : this.editPlaylists(base, body).map((pl) => [pl, pl]);
          for (const [pl, dstPl] of pairs) {
            if (!this.has(`${base}/playlists/${pl}`) || !this.has(`${base}/playlists/${dstPl}/clips`)) continue;
            const segments = this.segmentsOf(`${base}/playlists/${pl}`);
            const inside = segments.filter((s) => s.start >= start && s.stop <= stop);
            for (const clip of [...new Set(inside.map((s) => s.clip))]) {
              const from = Math.max(clip.start, start), to = Math.min(clip.stop, stop);
              const at = (tick) => clip.sourceStart + nsBetween(clip.start, tick);
              const dest = location + (from - start);
              const moved = { start: dest, stop: dest + (to - from), source_start: at(from), source_stop: at(to) };
              const before = segments.some((s) => s.clip === clip && s.stop <= start);
              const after = segments.some((s) => s.clip === clip && s.start >= stop);
              if (body["copy"] === true) {
                newClipFrom(dstPl, clip.path, moved);
                continue;
              }
              if (!before && !after && dstPl === pl) {
                for (const [k, v] of Object.entries(moved)) this.setValue(clip.path, k, v);
                continue;
              }
              newClipFrom(dstPl, clip.path, moved);
              if (!before && !after) {
                this.removeNode(clip.path);
                continue;
              }
              if (before && after) newClipFrom(pl, clip.path, { start: to, stop: clip.stop, source_start: at(to), source_stop: clip.sourceStop });
              if (before) {
                this.setValue(clip.path, "stop", from);
                this.setValue(clip.path, "source_stop", at(from));
              } else {
                this.setValue(clip.path, "start", to);
                this.setValue(clip.path, "source_start", at(to));
              }
            }
          }
          this.setValue(ctx, "selection_start", location);
          this.setValue(ctx, "selection_stop", location + (stop - start));
          return null;
        }
        case "separate_clips": {
          const locations = [...new Set((Array.isArray(body["location"]) ? body["location"] : [body["location"]]).map(Number))].sort((a, b) => a - b);
          for (const pl of this.editPlaylists(base, body)) {
            for (const c of clipsOf(pl)) {
              const cuts = locations.filter((l) => l > c.start && l < c.stop);
              if (!cuts.length) continue;
              const edges = [c.start, ...cuts, c.stop];
              const at = (tick) => c.sourceStart + nsBetween(c.start, tick);
              const rows = this.fadeRows(c.path);
              for (const r of rows.filter((r2) => r2.contributor)) this.removeNode(`${c.path}/fades/${r.uid}`);
              const fadeOut = rows.find((r) => r.type === "fade_out" && !r.contributor);
              let last = "";
              for (let i = 1; i + 1 < edges.length; i++) last = newClipFrom(pl, c.path, { start: edges[i], stop: edges[i + 1], source_start: at(edges[i]), source_stop: at(edges[i + 1]) });
              this.setValue(c.path, "stop", cuts[0]);
              this.setValue(c.path, "source_stop", at(cuts[0]));
              if (fadeOut) {
                this.removeNode(`${c.path}/fades/${fadeOut.uid}`);
                this.putFade(`${base}/playlists/${pl}/clips/${last}`, "fade_out", void 0, fadeOut.startOffset, fadeOut.stopOffset, fadeOut.shape, { added: [], changed: [] });
              }
            }
          }
          return null;
        }
        case "heal_separation": {
          const selStart = Number(this.value(ctx, "selection_start"));
          const selStop = Number(this.value(ctx, "selection_stop"));
          for (const pl of this.editPlaylists(base, {})) {
            const set = clipsOf(pl).filter((c) => c.start > selStart && c.start <= selStop || c.start <= selStart && c.stop > selStart).sort((a, b) => a.start - b.start);
            let left = set[0];
            for (const right of set.slice(1)) {
              const continues = left.sourceUid === right.sourceUid && right.start >= left.stop && Math.abs(right.sourceStart - nsBetween(left.stop, right.start) - left.sourceStop) <= 1024;
              if (!continues) {
                left = right;
                continue;
              }
              this.removeNode(right.path);
              this.setValue(left.path, "stop", right.stop);
              this.setValue(left.path, "source_stop", right.sourceStop);
              left = { ...left, stop: right.stop, sourceStop: right.sourceStop };
            }
          }
          return null;
        }
        case "set_fade": {
          const shape = typeof body["fade_shape"] === "string" && ["linear", "equal_power", "log"].includes(body["fade_shape"]) ? body["fade_shape"] : "log";
          const entries = Array.isArray(body["clips"]) ? body["clips"] : [body];
          const results = { added: [], changed: [] };
          for (const f of entries) {
            const clipPath = this.findClip(base, String(f["clip_uid"] ?? ""));
            if (!clipPath || ![0, "audio", void 0].includes(this.value(clipPath, "clip_type"))) continue;
            const so = Number(f["start_offset"] ?? 0);
            const eo = Number(f["stop_offset"] ?? 0);
            const contributor = typeof f["contributor_clip_uid"] === "string" && f["contributor_clip_uid"] ? f["contributor_clip_uid"] : void 0;
            if (f["fade_type"] === "fade_in") this.putFade(clipPath, "fade_in", void 0, 0, eo, shape, results);
            else if (f["fade_type"] === "fade_out") this.putFade(clipPath, "fade_out", void 0, so, 0, shape, results);
            else if (f["fade_type"] === "cross_fade" && contributor) {
              const right = this.findClip(base, contributor);
              if (!right) continue;
              this.putFade(clipPath, "fade_out", contributor, so, eo, shape, results);
              this.putFade(right, "fade_in", splitPath(clipPath).name, so, eo, shape, results);
            } else throw new UAError("uasrv.invalid_object", "set_fade: unknown fade_type", { cmd: "post", path: `${ctx}/commands/set_fade` });
          }
          const out = {};
          if (results.added.length) out["added"] = { fades: results.added };
          if (results.changed.length) out["changed"] = { fades: results.changed };
          return Object.keys(out).length ? { edit_results: out } : null;
        }
        case "delete_fades": {
          const start = Number(body["start"] ?? this.value(ctx, "selection_start"));
          const stop = Number(body["stop"] ?? this.value(ctx, "selection_stop"));
          for (const pl of this.editPlaylists(base, body)) {
            const playlistPath = `${base}/playlists/${pl}`;
            const segments = this.segmentsOf(playlistPath);
            const doomed = segments.flatMap((s, i) => {
              if (!(s.start < stop && s.stop > start)) return [];
              const { fin, fout } = this.segmentFades(segments, i, playlistPath);
              return [fin, fout].filter((f) => f !== void 0 && f.start >= start && f.stop <= stop).map((f) => `${f.clipPath}/fades/${f.uid}`);
            });
            for (const path of new Set(doomed)) this.removeNode(path);
          }
          return null;
        }
        case "batch_fades": {
          const start = Number(body["start"] ?? this.value(ctx, "selection_start"));
          const stop = Number(body["stop"] ?? this.value(ctx, "selection_stop"));
          const seconds = Number(body["length"] ?? 0) / 1e9;
          const shape = typeof body["fade_shape"] === "string" ? body["fade_shape"] : "log";
          const results = { added: [], changed: [] };
          for (const pl of this.editPlaylists(base, body, true)) {
            const clips = clipsOf(pl).filter((c) => c.start < stop && c.stop > start).sort((a, b) => a.start - b.start);
            for (const [i, c] of clips.entries()) {
              const len = (from) => this.tickAfter(base, from, seconds) - from;
              const next = clips[i + 1];
              if (next && next.start === c.stop) {
                const half = Math.round(len(c.stop) / 2);
                this.putFade(c.path, "fade_out", next.uid, -half, half, shape, results);
                this.putFade(next.path, "fade_in", c.uid, -half, half, shape, results);
              } else this.putFade(c.path, "fade_out", void 0, -len(c.stop - 1), 0, shape, results);
              if (!this.fadeRows(c.path).some((r) => r.type === "fade_in")) this.putFade(c.path, "fade_in", void 0, 0, len(c.start), shape, results);
            }
          }
          return null;
        }
        case "change_fade_curvature": {
          const uids = Array.isArray(body["fades"]) ? body["fades"].map(String) : [];
          if (!uids.length) throw new UAError("uasrv.missing_field", "change_fade_curvature: fades", { cmd: "post", path: `${ctx}/commands/change_fade_curvature` });
          const initial = Array.isArray(body["initial_curvature_values"]) ? body["initial_curvature_values"].map(Number) : [];
          for (const pl of this.children(`${base}/playlists`)) {
            for (const c of clipsOf(pl)) {
              for (const r of this.fadeRows(c.path)) {
                const i = uids.indexOf(r.uid);
                if (i < 0) continue;
                const path = `${c.path}/fades/${r.uid}`;
                if (body["default"] === true) {
                  this.setValue(path, "fade_shape", "log");
                  this.setValue(path, "fade_curvature", 0);
                  continue;
                }
                if (typeof body["fade_shape"] === "string") this.setValue(path, "fade_shape", body["fade_shape"]);
                if (typeof body["fade_curvature"] === "number") this.setValue(path, "fade_curvature", Math.max(-1, Math.min(1, (initial[i] ?? 0) + body["fade_curvature"] - (initial[0] ?? 0))));
              }
            }
          }
          return null;
        }
        case "separate_and_edit_clips": {
          if (body["property"] !== "gain") return null;
          const isDelta = body["delta"] !== void 0;
          const amount = wireFloat(isDelta ? body["delta"] : body["value"]);
          const selStart = Number(this.value(ctx, "selection_start"));
          const selStop = Number(this.value(ctx, "selection_stop"));
          const playlists = this.value(ctx, "selection_playlists") ?? [];
          for (const pl of Array.isArray(playlists) ? playlists : []) {
            for (const c of clipsOf(pl).filter((c2) => c2.start >= selStart && c2.stop <= selStop)) {
              const ctl = `${c.path}/controls/gain`;
              const lane = this.has(ctl) ? this.children(`${ctl}/automation`) : [];
              if (!isDelta || lane.length <= 1) for (const id of lane) this.removeNode(`${ctl}/automation/${id}`);
              const gain = clampClipGain((isDelta ? Number(this.value(c.path, "gain") ?? 0) : 0) + amount);
              if (this.value(c.path, "gain") !== gain) this.setValue(c.path, "gain", gain);
              if (this.has(ctl)) {
                for (const [prop, v] of Object.entries({ value: gain, real_value: gain, normalized_value: Taper.named(Taper.DEFAULT_NAME).toNormalized(gain), string_value: gain.toFixed(1) })) if (this.value(ctl, prop) !== v) this.setValue(ctl, prop, v);
              }
              this.clipChanged(c.path);
            }
          }
          return null;
        }
        case "nudge": {
          if (body["nudge_settings"] === void 0) return null;
          const settings = JSON.parse(String(body["nudge_settings"]));
          const op = settings.operation ?? "";
          if (!op) throw new UAError("uasrv.invalid_type", "nudge: nudge_settings.operation", { cmd: "post", path: `${ctx}/commands/nudge` });
          if (!op.startsWith("content_") || settings.mode !== "samples") return null;
          const ns = (settings.samples ?? 0) * 1e9 / 48e3 * (op.startsWith("content_right") ? -1 : 1);
          const selStart = Number(this.value(ctx, "selection_start"));
          const selStop = Number(this.value(ctx, "selection_stop"));
          const tracks = this.value(ctx, "selection_tracks") ?? [];
          for (const t of tracks) {
            const pl = String(this.value(`${base}/tracks/${t}`, "playlist_uid"));
            for (const c of clipsOf(pl).filter((c2) => c2.start >= selStart && c2.stop <= selStop)) {
              if (c.sourceStart + ns < 0) continue;
              this.setValue(c.path, "source_start", Math.round(c.sourceStart + ns));
              this.setValue(c.path, "source_stop", Math.round(c.sourceStop + ns));
            }
          }
          return null;
        }
      }
      return null;
    }
    /** Seconds at `tick`, integrating the session's tempo map (constant tempo between events). */
    /**
     * @internal Start, stop or re-anchor a session's transport clock (fact 260) after a write
     * to `property` on `nodePath`. A `location` written by anything but the clock (a test, a
     * `sync_playback`) becomes the place the clock carries on from.
     */
    transportChanged(nodePath, property) {
      if (!this.clockEnabled || !/^\/sessions\/[^/]+$/.test(nodePath)) return;
      const clock = this.clocks.get(nodePath);
      if (property === "playing") {
        const playing = this.value(nodePath, "playing") === true;
        if (playing && !clock) this.startClock(nodePath);
        if (!playing && clock) this.stopClock(nodePath, true);
      } else if (property === "location" && clock && !this.clockWriting) {
        clock.tick = Number(this.value(nodePath, "location")?.tick ?? clock.tick);
        clock.since = Date.now();
      }
    }
    startClock(sessionPath) {
      const tick = Number(this.value(sessionPath, "play_start") ?? 0);
      const timer = setInterval(() => this.clockFrame(sessionPath), MOCK_CLOCK_MS);
      timer.unref?.();
      this.clocks.set(sessionPath, { timer, tick, since: Date.now() });
      this.writeClockLocation(sessionPath, tick);
    }
    stopClock(sessionPath, toPlayStart) {
      const clock = this.clocks.get(sessionPath);
      if (!clock) return;
      clearInterval(clock.timer);
      this.clocks.delete(sessionPath);
      if (toPlayStart && this.has(sessionPath)) this.writeClockLocation(sessionPath, Number(this.value(sessionPath, "play_start") ?? 0));
    }
    clockFrame(sessionPath) {
      const clock = this.clocks.get(sessionPath);
      if (!clock) return;
      if (!this.has(sessionPath) || this.value(sessionPath, "playing") !== true) {
        this.stopClock(sessionPath, false);
        return;
      }
      const now = Date.now();
      let tick = this.tickAfter(sessionPath, clock.tick, (now - clock.since) / 1e3);
      const loopStart = Number(this.value(sessionPath, "loop_start") ?? 0);
      const loopStop = Number(this.value(sessionPath, "loop_stop") ?? 0);
      if (this.value(sessionPath, "looping") === true && loopStop > loopStart && clock.tick < loopStop && tick >= loopStop) {
        tick = loopStart + (tick - loopStop) % (loopStop - loopStart);
        clock.tick = tick;
        clock.since = now;
      }
      this.writeClockLocation(sessionPath, tick);
    }
    writeClockLocation(sessionPath, tick) {
      this.clockWriting = true;
      try {
        this.setValue(sessionPath, "location", this.locationAt(sessionPath, tick));
      } finally {
        this.clockWriting = false;
      }
    }
    /** @internal */
    secondsAt(sessionPath, tick) {
      const beatTicks = 96e9;
      const tempos = this.children(`${sessionPath}/tempo_map`).map((id) => this.nodes.get(`${sessionPath}/tempo_map/${id}`).properties).map((p) => ({ tick: Number(p.get("tick") ?? 0), tempo: Number(p.get("tempo") ?? 120) })).sort((a, b) => a.tick - b.tick);
      if (tempos.length === 0) return tick / beatTicks * 0.5;
      let seconds = 0;
      let at = 0;
      let tempo = tempos[0].tempo;
      for (const t of tempos) {
        if (t.tick >= tick) break;
        if (t.tick > at) {
          seconds += (t.tick - at) / beatTicks * (60 / tempo);
          at = t.tick;
        }
        tempo = t.tempo;
      }
      return Math.max(0, seconds + (tick - at) / beatTicks * (60 / tempo));
    }
    /**
     * A MIDI clip's table (facts 39-41): apply `rows` and push the matching delta, exactly as
     * LUNA does â€” the stored property stays the whole table, so a `get` answers the table
     * while subscribers see only the delta.
     *
     * `added` and `changed` carry rows; `deleted` needs only their `rowid`s. Rows given
     * without a `rowid` get the next id free across the session's clips, as in LUNA. Ticks are table ticks.
     *
     * @example
     * engine.midiEdit(clipPath, 'added', [{ tick: 0, status: 0x90, data1: 60, data2: 100 }]);
     * engine.midiEdit(clipPath, 'deleted', [{ rowid: 1 }]);
     */
    midiEdit(clipPath, operation, rows) {
      const table = `${normalize(clipPath)}/midi/table`;
      if (!this.nodes.has(table)) this.addNode(table, { properties: { row_data: EMPTY_MIDI_TABLE() } });
      const stored = decodeMidiTable(this.value(table, "row_data"));
      const session = table.split("/").slice(0, 3).join("/");
      const used = [...this.nodes.keys()].filter((k) => k.startsWith(`${session}/`) && k.endsWith("/midi/table")).flatMap((k) => decodeMidiTable(this.value(k, "row_data")).map((r) => r.rowid));
      let next = used.length ? Math.max(...used) + 1 : 1;
      const applied = [];
      for (const row of rows) {
        const rowid = row.rowid ?? next++;
        if (operation === "deleted") {
          applied.push({ rowid, tick: 0, status: 0, data1: 0, data2: 0, enabled: true, sysex: null });
          continue;
        }
        const sysex = row.sysex ?? null;
        const merged = { rowid, tick: row.tick ?? 0, status: sysex ? 240 : row.status ?? 144, data1: sysex ? 0 : row.data1 ?? 60, data2: sysex ? 0 : row.data2 ?? 0, enabled: row.enabled ?? true, sysex: sysex ? [...sysex] : null };
        applied.push(merged);
      }
      const kept = operation === "deleted" ? stored.filter((r) => !applied.some((a) => a.rowid === r.rowid)) : [...stored.filter((r) => !applied.some((a) => a.rowid === r.rowid)), ...applied];
      const node = this.nodes.get(table);
      node?.properties.set("row_data", encodeMidiTable("update", kept));
      this.push({ path: `${table}/row_data/value`, data: operation === "deleted" ? { operation, row_ids: applied.map((r) => r.rowid) } : encodeMidiTable(operation, applied) }, void 0);
    }
    /**
     * Drive a render to a terminal state, the way LUNA's engine would (fact 44). With
     * `percent` only, it reports progress without finishing.
     *
     * @example
     * engine.finishRender(uid, { percent: 50 });
     * engine.finishRender(uid, { state: 'completed' });
     */
    finishRender(uid, options = {}) {
      const path = `/renders/${uid}`;
      if (!this.has(path)) throw new Error(`MockEngine: no render ${uid}`);
      if (options.percent !== void 0) this.setValue(path, "percent_complete", options.percent);
      if (options.error !== void 0) this.setValue(path, "error_message", options.error);
      if (options.state) {
        if (options.state === "completed") this.setValue(path, "percent_complete", 100);
        const plan = this.renderPlans.get(uid);
        this.renderPlans.delete(uid);
        if (plan && options.state === "completed") {
          const pkg = String(this.value(`/sessions/${plan.sessionUid}`, "session_package_uid"));
          for (const fileUid of plan.fileUids) this.addSource(pkg, fileUid, { name: plan.name, ...plan.lengthNs !== void 0 ? { lengthNs: plan.lengthNs } : {} });
        }
        this.setValue(path, "state", options.state);
      }
      if (options.remove) this.removeNode(path);
    }
    /** @internal The rows of a clip's MIDI table, decoded. */
    midiRows(clipPath) {
      return decodeMidiTable(this.value(`${normalize(clipPath)}/midi/table`, "row_data"));
    }
    /**
     * @internal `midi_operation` as deviced's `Edit_MIDIOperation` applies it (fact 158), on the
     * main context's selected notes (focus `notes`). The payload is checked as
     * `UAMIDIOperation::FromVar` does, refusing with `uasrv.invalid_property`. Modelled: velocity,
     * velocity_percent, transpose, duration (`bar|beat|tick`, in the first time signature),
     * duration_percent (with the exact `num/den`), staccato, legato (to the next selected start
     * in the clip, else the next beat), reverse_time (inside the selection range) and the three
     * chromatic inverts; a scale is checked but inverts stay chromatic. Other focuses, and a
     * selection with no notes, change nothing and answer success, as LUNA's "nothing to operate
     * on" does. The selected notes are rewritten to follow, as LUNA re-selects them.
     */
    midiOperation(sessionBase, data) {
      const where = { cmd: "post", path: `${sessionBase}/contexts/main/commands/midi_operation` };
      const refuse = () => new UAError("uasrv.invalid_property", "midi_operation: uasrv.invalid_property", where);
      const op = (data ?? {}).midi_operation;
      if (!op || typeof op !== "object" || typeof op.operation !== "string") throw refuse();
      const isInt2 = (v2) => typeof v2 === "number" && Number.isInteger(v2);
      const name = op.operation;
      const value = op.value;
      const needsValue = ["velocity", "velocity_percent", "transpose", "duration_percent"];
      const known = [...needsValue, "duration", "legato", "staccato", "reverse_time", "invert_notes", "invert_notes_first", "invert_notes_root"];
      if (!known.includes(name)) throw refuse();
      if (needsValue.includes(name) && !isInt2(value)) throw refuse();
      const v = value;
      if (name === "velocity" && (v < 1 || v > 127)) throw refuse();
      if (name === "velocity_percent" && (v < 1 || v > 200)) throw refuse();
      if (name === "duration_percent" && v < 1) throw refuse();
      if (name === "transpose" && (v < -24 || v > 24)) throw refuse();
      if (name === "duration" && (typeof op.value_str !== "string" || op.value_str === "")) throw refuse();
      if (name.startsWith("invert")) {
        const hasRoot = op.scale_root !== void 0;
        if (hasRoot !== (op.scale_mask !== void 0)) throw refuse();
        if (hasRoot && (!isInt2(op.scale_root) || !isInt2(op.scale_mask) || op.scale_root < 0 || op.scale_root > 11 || op.scale_mask < 1 || op.scale_mask > 4095 || (op.scale_mask & 1 << op.scale_root) === 0)) throw refuse();
      }
      const ctx = `${sessionBase}/contexts/main`;
      if (this.value(ctx, "focus") !== "notes") return null;
      const TICKS_PER_DISPLAY = 1e8;
      const BEAT = 960 * TICKS_PER_DISPLAY;
      const pairs = [];
      for (const [clip, rows] of this.selectedRows(sessionBase)) {
        for (const on of rows.filter((r) => r.noteOn)) {
          const off = rows.find((r) => !r.noteOn && r.data1 === on.data1 && r.tick >= on.tick);
          pairs.push({ clip, on, off });
        }
      }
      if (!pairs.length) return null;
      const length = (p) => p.off ? p.off.tick - p.on.tick : 0;
      let newStart = (p) => p.on.tick;
      let newLength = (p) => length(p);
      let newPitch = (p) => p.on.data1;
      let newVelocity = (p) => p.on.data2;
      const pitches = pairs.map((p) => p.on.data1);
      const lo = Math.min(...pitches);
      const hi = Math.max(...pitches);
      switch (name) {
        case "velocity":
          newVelocity = () => v;
          break;
        case "velocity_percent":
          newVelocity = (p) => Math.min(127, Math.max(1, Math.trunc(p.on.data2 * v / 100)));
          break;
        case "transpose":
          newPitch = (p) => Math.min(127, Math.max(0, p.on.data1 + v));
          break;
        case "staccato":
          newLength = () => 100 * TICKS_PER_DISPLAY;
          break;
        case "duration_percent": {
          const exact = typeof op.value_str === "string" ? /^(\d+)\/(\d+)$/.exec(op.value_str) : null;
          const num2 = exact ? Number(exact[1]) : 0;
          const den = exact ? Number(exact[2]) : 0;
          newLength = (p) => num2 > 0 && den > 0 ? Math.floor((length(p) * num2 + Math.floor(den / 2)) / den) : Math.trunc(length(p) * v / 100);
          break;
        }
        case "duration": {
          const parts = String(op.value_str).match(/-?\d+/g)?.map(Number) ?? [];
          if (parts.length === 0) throw refuse();
          const [bars, beats, tick] = parts.length >= 3 ? [parts[0], parts[1], parts[2]] : parts.length === 2 ? [0, parts[0], parts[1]] : [0, 0, parts[0]];
          const ticks = tick < 3840 ? tick * TICKS_PER_DISPLAY : tick;
          const first = this.children(`${sessionBase}/time_signatures`).map((id) => this.properties(`${sessionBase}/time_signatures/${id}`)).sort((a, b) => Number(a["tick"] ?? 0) - Number(b["tick"] ?? 0))[0] ?? {};
          const beatTicks = 4 * BEAT / Number(first["denominator"] ?? 4);
          const total = bars * Number(first["numerator"] ?? 4) * beatTicks + beats * beatTicks + ticks;
          newLength = () => total;
          break;
        }
        case "legato": {
          const nextBeat = (t) => t % BEAT === 0 ? t : Math.ceil(t / BEAT) * BEAT;
          newLength = (p) => {
            const stop = p.on.tick + length(p);
            const later = pairs.filter((q) => q.clip === p.clip && q.on.tick > p.on.tick).map((q) => q.on.tick);
            const target = later.length ? later.reduce((best, t) => Math.abs(t - stop) < Math.abs(best - stop) ? t : best) : nextBeat(stop);
            return target - p.on.tick;
          };
          break;
        }
        case "reverse_time": {
          const start = Number(this.value(ctx, "selection_start") ?? 0);
          const stop = Number(this.value(ctx, "selection_stop") ?? 0);
          newStart = (p) => {
            const offset = Number(this.value(p.clip, "midi_source_start") ?? 0) - Number(this.value(p.clip, "start") ?? 0);
            return start + offset + (stop + offset - (p.on.tick + length(p)));
          };
          break;
        }
        case "invert_notes":
        case "invert_notes_root":
          newPitch = (p) => Math.min(127, Math.max(0, lo + hi - p.on.data1));
          break;
        case "invert_notes_first": {
          const first = [...pairs].sort((a, b) => a.on.tick - b.on.tick)[0].on.data1;
          newPitch = (p) => Math.min(127, Math.max(0, 2 * first - p.on.data1));
          break;
        }
      }
      const byClip = /* @__PURE__ */ new Map();
      const selection = /* @__PURE__ */ new Map();
      for (const p of pairs) {
        const start = newStart(p);
        const pitch = newPitch(p);
        const rows = byClip.get(p.clip) ?? [];
        rows.push({ ...p.on, tick: start, data1: pitch, data2: newVelocity(p) });
        if (p.off) rows.push({ ...p.off, tick: start + newLength(p), data1: pitch });
        byClip.set(p.clip, rows);
        const playlist = p.clip.split("/")[4];
        const offset = Number(this.value(p.clip, "midi_source_start") ?? 0) - Number(this.value(p.clip, "start") ?? 0);
        const notes = selection.get(playlist) ?? [];
        notes.push([pitch, start - offset, start - offset + newLength(p), p.on.rowid]);
        selection.set(playlist, notes);
      }
      for (const [clip, rows] of byClip) this.midiEdit(clip, "changed", rows);
      this.setValue(ctx, "selection_notes", [...selection].map(([playlist_uid, notes]) => ({ playlist_uid, notes })));
      return null;
    }
    /**
     * @internal The rows `selection_notes` names, per clip. The selection holds
     * `[pitch, start, stop, rowid]` in absolute ticks, so rows are matched by rowid and the
     * note-off that terminates each one is included.
     */
    selectedRows(sessionBase) {
      const out = /* @__PURE__ */ new Map();
      const selection = this.value(`${sessionBase}/contexts/main`, "selection_notes");
      if (!Array.isArray(selection)) return out;
      for (const entry of selection) {
        const playlist = entry?.playlist_uid;
        if (!playlist || !Array.isArray(entry.notes)) continue;
        const rowids = new Set(entry.notes.map((n) => n[3]).filter((v) => typeof v === "number"));
        for (const clipUid of this.children(`${sessionBase}/playlists/${playlist}/clips`)) {
          const clip = `${sessionBase}/playlists/${playlist}/clips/${clipUid}`;
          const rows = this.midiRows(clip);
          const picked = [];
          for (const row of rows) {
            if (!rowids.has(row.rowid)) continue;
            picked.push({ ...row, noteOn: true });
            const off = rows.find((r) => r.tick >= row.tick && r.rowid !== row.rowid && r.data1 === row.data1 && ((r.status & 240) === 128 || (r.status & 240) === 144 && r.data2 === 0) && (r.status & 15) === (row.status & 15));
            if (off && !picked.some((p) => p.rowid === off.rowid)) picked.push({ ...off, noteOn: false });
          }
          if (picked.length) out.set(clip, picked);
        }
      }
      return out;
    }
    /** @internal The path of a clip by uid, across every playlist of a session. */
    findClip(sessionBase, clipUid) {
      for (const pl of this.children(`${sessionBase}/playlists`)) {
        const path = `${sessionBase}/playlists/${pl}/clips/${clipUid}`;
        if (this.has(path)) return path;
      }
      return void 0;
    }
    /** Read a property directly (no port involved). */
    value(nodePath, property) {
      return this.nodes.get(normalize(nodePath))?.properties.get(property);
    }
    has(path) {
      return this.nodes.has(normalize(path));
    }
    /** @internal Every property of a node, copied (no port involved). */
    properties(nodePath) {
      return Object.fromEntries(this.nodes.get(normalize(nodePath))?.properties ?? []);
    }
    children(nodePath) {
      return [...this.nodes.get(normalize(nodePath))?.children ?? []];
    }
    /** Names of a node's properties. */
    propertyNames(nodePath) {
      return [...this.nodes.get(normalize(nodePath))?.properties.keys() ?? []];
    }
    /** @internal Uploads between `begin` and `end` (fact 42). */
    imports = /* @__PURE__ */ new Map();
    /** @internal Uploaded content (package and base64) to the source it was filed as, for fact 42's de-duplication. */
    uploaded = /* @__PURE__ */ new Map();
    recommenders = /* @__PURE__ */ new Map();
    /**
     * Replace the handler of the command at `path` (for example
     * `/sessions/abc/set_marker`), to reproduce a verb that answers without acting (fact 71),
     * or add a command the mock does not model to a node it has.
     *
     * @example
     * engine.overrideCommand('/sessions/abc/delete_clip', () => null);
     * engine.overrideCommand('/workspace/some_new_command', (data) => ({ ok: true }));
     */
    overrideCommand(path, handler) {
      const { node: nodePath, name } = splitPath(normalize(path));
      const node = this.nodes.get(nodePath);
      if (!node) throw new UAError("uasrv.invalid_object", `overrideCommand: no node at ${nodePath}`, { path });
      node.commands.set(name, handler);
    }
    /** Make the next `times` requests on `path` fail with `code`. */
    fail(path, code, times = 1) {
      this.faults.set(normalize(path), { code, remaining: times });
    }
    /**
     * Convenience: a session shaped like LUNA's, with a transport, a master bus, named tracks
     * (each with `outputs/main/controls/{gain,pan,mute}`, `controls/solo`, a meter and one
     * playlist), and the session-level commands the SDK uses.
     */
    /**
     * A uid for a new session: `s<n>` after the sessions open now, skipping any uid a session has
     * had before. LUNA's are fresh uuids, so a client never sees a closed session's uid come back
     * (a reused one would leave its cached Session, with the old name and package, in place).
     */
    newSessionUid() {
      let n = this.children("/sessions").length + 1;
      while (this.sessionUidsUsed.has(`s${n}`) || this.nodes.has(`/sessions/s${n}`)) n++;
      return `s${n}`;
    }
    addSession(uid, options = {}) {
      this.sessionUidsUsed.add(uid);
      const base = `/sessions/${uid}`;
      const pkg = options.packageUid ?? `pkg_${uid}`;
      const sessionCommands = {
        new_track: (data, engine) => {
          const body = data ?? {};
          if (body.preset_uid !== void 0) return engine.newTrackFromPreset(uid, body.preset_uid, body.name, body.stem_format);
          if (body.folder_uid && !engine.isFolder(uid, body.folder_uid)) throw new UAError("device.database_error", "new_track: folder_uid is not a folder", { cmd: "post", path: `${base}/new_track` });
          if (body.track_type === "bus") {
            const id = `bus${engine.children(`${base}/buses`).length + 1}`;
            engine.addBus(uid, id, { name: body.name ?? "Bus", busType: "aux", stemFormat: body.stem_format ?? "stereo" });
            if (body.folder_mode && body.folder_mode !== "none") {
              engine.setValue(`${base}/buses/${id}`, "folder_mode", body.folder_mode);
              engine.rerouteFolderSubtree(uid, [id]);
            }
            if (body.folder_uid) engine.moveToFolder(uid, [id], body.folder_uid);
            return { uid: id };
          }
          const count = Math.max(1, Number(body.count ?? 1));
          const made = [];
          for (let i = 0; i < count; i++) {
            const id = `t${engine.children(`${base}/tracks`).length + 1}`;
            engine.addTrack(uid, id, { name: body.name ?? "Untitled", trackType: body.track_type ?? "audio", stemFormat: body.stem_format ?? "mono" });
            made.push({ uid: id });
          }
          if (body.folder_uid) engine.moveToFolder(uid, made.map((m) => m.uid), body.folder_uid);
          return count === 1 ? made[0] : made;
        },
        delete_tracks: (data, engine) => {
          const body = data ?? {};
          const ids = Array.isArray(body.track_uid) ? body.track_uid : body.track_uid ? [body.track_uid] : [];
          for (const id of ids) {
            if (engine.has(`${base}/buses/${id}`)) {
              engine.removeNode(`${base}/buses/${id}`);
              engine.danglingAssignments(uid, id);
            } else engine.removeNode(`${base}/tracks/${id}`);
          }
          engine.renumber(uid);
          return { deleted_channels: ids };
        },
        duplicate_tracks: (data, engine) => {
          const body = data ?? {};
          if (body.track_uid === void 0) throw new UAError("uasrv.missing_field", "duplicate_tracks: track_uid is required", { cmd: "post", path: `${base}/duplicate_tracks` });
          if (!Array.isArray(body.track_uid)) throw new UAError("uasrv.invalid_type", "duplicate_tracks: track_uid must be an array", { cmd: "post", path: `${base}/duplicate_tracks` });
          const out = [];
          body.track_uid.forEach((id, i) => {
            if (engine.value(`${base}/buses/${id}`, "bus_type") === "master") return;
            const copy = body.destination_track_uid?.[i] || `${id}_copy`;
            const bus = `${base}/buses/${id}`;
            if (engine.has(bus)) {
              engine.addBus(uid, copy, { name: `${String(engine.value(bus, "name"))} copy `, busType: String(engine.value(bus, "bus_type") ?? "aux"), stemFormat: String(engine.value(bus, "stem_format") ?? "stereo") });
              out.push(copy);
              return;
            }
            const src = `${base}/tracks/${id}`;
            engine.addTrack(uid, copy, { name: `${String(engine.value(src, "name"))} copy`, trackType: String(engine.value(src, "track_type") ?? "audio"), stemFormat: String(engine.value(src, "stem_format") ?? "mono") });
            out.push(copy);
          });
          if (body.before_uid && out.length && engine.channelIds(uid).includes(body.before_uid)) {
            const ids = engine.channelIds(uid).filter((c) => !out.includes(c));
            const at = ids.indexOf(body.before_uid) + 1;
            engine.renumber(uid, [...ids.slice(0, at), ...out, ...ids.slice(at)]);
          }
          return { duplicated_channels: out.map((id) => ({ channel_id: id })) };
        },
        // Fact 168, as Edit_DeleteBus: the master is refused with device.database_error, a cue
        // bus or an unknown one with uasrv.invalid_type. A folder's contents stay, outside it.
        delete_bus: (data, engine) => {
          const body = data ?? {};
          const where = { cmd: "post", path: `${base}/delete_bus` };
          if (!body.bus_uid) throw new UAError("uasrv.missing_field", "delete_bus: bus_uid is required", where);
          const bus = `${base}/buses/${body.bus_uid}`;
          const type = String(engine.value(bus, "bus_type") ?? "");
          if (!engine.has(bus) || type.startsWith("cue_")) throw new UAError("uasrv.invalid_type", "delete_bus: no such bus, or a cue bus", where);
          if (type === "master") throw new UAError("device.database_error", "delete_bus: the master bus cannot be deleted", where);
          if (engine.isFolder(uid, body.bus_uid)) engine.setFolderMode(uid, body.bus_uid, "none");
          engine.removeNode(bus);
          engine.danglingAssignments(uid, body.bus_uid);
          engine.renumber(uid);
          return null;
        },
        // Fact 170: as Edit_DeletePlaylists, without edit groups.
        delete_playlists: (data, engine) => engine.deletePlaylists(uid, data),
        // Fact 172: as Edit_NewTracksFromInputs.
        new_tracks_from_inputs: (data, engine) => engine.newTracksFromInputs(uid, data),
        begin_transaction: (data, engine) => {
          engine.transactions.push("begin");
          engine.openTransaction(uid, Boolean(data?.is_continuous));
          return null;
        },
        commit_transaction: (_d, engine) => {
          engine.transactions.push("commit");
          engine.closeTransaction(uid);
          return null;
        },
        // Fact 249: abort ends the session's newest transaction, whichever client opened it, and
        // answers invalid_object when none is open.
        abort_transaction: (_d, engine) => {
          engine.transactions.push("abort");
          if (!engine.closeTransaction(uid)) throw new UAError("uasrv.invalid_object", "abort_transaction: no transaction open", { cmd: "post", path: `${base}/abort_transaction` });
          return null;
        },
        // Fact 251: undo_uid moves first, then the restored values are pushed.
        undo: (d, engine) => engine.undoRedo(uid, "undo", d?.count),
        redo: (d, engine) => engine.undoRedo(uid, "redo", d?.count),
        save_session: () => null,
        // While playing, 'now' restarts from the play start; next_bar and loop_end defer, and
        // stopped it does nothing (fact 90). The mock applies 'now' only.
        sync_playback: (data, engine) => {
          const body = data ?? {};
          const path = `/sessions/${body.session_uid}`;
          if (engine.value(path, "playing") === true && !body.next_bar && !body.loop_end) engine.setValue(path, "location", engine.locationAt(path, Number(engine.value(path, "play_start") ?? 0)));
          return null;
        },
        import_files: () => null,
        export_session: (data, engine) => {
          const body = data ?? {};
          const uid2 = `export_${engine.children("/renders").length + 1}`;
          const name = body.bounce_name ?? "Export";
          engine.addNode(`/renders/${uid2}`, {
            properties: {
              uid: uid2,
              name,
              type: "export",
              session_uid: body.session_uid ?? "",
              state: "running",
              percent_complete: 0,
              error_message: null,
              render_is_offline: body.realtime !== true,
              time_remaining: body.realtime === true ? 0 : void 0,
              total_samples: 0
            }
          });
          const session = `/sessions/${body.session_uid ?? ""}`;
          const pkgPath = String(engine.value(session, "session_package_path") ?? "/tmp/session.luna");
          const folder = pkgPath.slice(0, pkgPath.lastIndexOf("/"));
          return { render_uid: uid2, file: `${folder}/Exported Files/${String(engine.value(session, "name") ?? "Untitled")} - Main Output.wav` };
        },
        insert_clip: (data, engine) => {
          const body = data ?? {};
          const playlist = body.playlist_uid ?? (body.track_uid ? String(engine.value(`${base}/tracks/${body.track_uid}`, "playlist_uid")) : void 0);
          if (!playlist) throw new UAError("uasrv.invalid_object", "insert_clip: no playlist", { cmd: "post", path: `${base}/insert_clip` });
          if (!body.source_uid) throw new UAError("uasrv.invalid_property", "insert_clip: source_uid is required", { cmd: "post", path: `${base}/insert_clip` });
          const start = body.start ?? 0;
          const stop = body.stop ?? 0;
          const copyPath = body.clip_uid ? engine.findClip(base, body.clip_uid) : void 0;
          if (body.clip_uid && !copyPath) throw new UAError("device.database_error", "insert_clip: no clip to copy", { cmd: "post", path: `${base}/insert_clip` });
          const copied = copyPath ? { ...engine.properties(copyPath) } : {};
          let layer = body.layer;
          if (layer === void 0) {
            const clipsPath = `${base}/playlists/${playlist}/clips`;
            const overlapping = engine.children(clipsPath).map((c) => `${clipsPath}/${c}`).filter((c) => Number(engine.value(c, "start")) < stop && Number(engine.value(c, "stop")) > start);
            layer = overlapping.length ? Math.max(...overlapping.map((c) => Number(engine.value(c, "layer") ?? 0))) + 1 : 0;
          }
          const clipType = copyPath ? Number(copied["clip_type"] ?? 0) : body.clip_type ?? 0;
          const id = engine.nextClipId(base, playlist);
          engine.addNode(`${base}/playlists/${playlist}/clips/${id}`, {
            properties: {
              gain: 0,
              bypass: false,
              mute: false,
              ...copied,
              uid: id,
              name: body.name ?? (copyPath ? "" : "Clip"),
              start,
              stop,
              layer,
              source_uid: copyPath ? copied["source_uid"] : body.source_uid,
              source_start: body.source_start ?? 0,
              source_stop: body.source_stop ?? 0,
              clip_type: clipType,
              midi_source_start: 0,
              ...body.length_follows === "ticks" || body.length_follows === "time" ? { length_follows: body.length_follows } : {},
              ...body.alg_type !== void 0 ? { alg_type: body.alg_type } : {}
            }
          });
          if (copyPath) {
            const newPath = `${base}/playlists/${playlist}/clips/${id}`;
            for (const f of engine.children(`${copyPath}/fades`)) {
              const props = engine.properties(`${copyPath}/fades/${f}`);
              if (props["contributor_clip_uid"]) continue;
              const uid2 = `fade${++engine.fadeCounter}`;
              engine.addNode(`${newPath}/fades/${uid2}`, { properties: { ...props, uid: uid2, clip_uid: id }, readOnly: ["uid", "clip_uid", "contributor_clip_uid"] });
            }
            const moved = start - Number(copied["start"] ?? 0);
            for (const w of engine.children(`${copyPath}/warps`)) {
              const props = engine.properties(`${copyPath}/warps/${w}`);
              engine.addNode(`${newPath}/warps/${engine.nextRow()}`, { properties: { ...props, start: Number(props["start"]) - moved } });
            }
          }
          if (clipType === 2) {
            const rows = copyPath && engine.has(`${copyPath}/midi/table`) ? structuredClone(engine.value(`${copyPath}/midi/table`, "row_data")) : EMPTY_MIDI_TABLE();
            engine.addNode(`${base}/playlists/${playlist}/clips/${id}/midi/table`, { properties: { row_data: rows } });
          }
          return { uid: id };
        },
        delete_clip: (data, engine) => {
          const body = data ?? {};
          const path = engine.findClip(base, String(body.uid ?? ""));
          if (path) engine.removeNode(path);
          return null;
        },
        bring_to_front: () => null,
        send_to_back: () => null,
        new_playlists: (data, engine) => {
          const body = data ?? {};
          for (const t of body.track_uid ?? []) {
            const n = engine.children(`${base}/playlists`).filter((p) => engine.value(`${base}/playlists/${p}`, "track_uid") === t).length + 1;
            engine.addNode(`${base}/playlists/pl_${t}_${n}`, { properties: { uid: `pl_${t}_${n}`, name: `V${n}`, track_uid: t, version: n, stem_format: "mono", frozen: false, enable_compiled_clips: false } });
            engine.addNode(`${base}/playlists/pl_${t}_${n}/clips`);
          }
          return null;
        },
        set_playlists: () => null,
        set_inserts: (data, engine) => {
          const body = data ?? {};
          const channel = engine.has(`${base}/tracks/${body.channel_uid}`) ? `${base}/tracks/${body.channel_uid}` : `${base}/buses/${body.channel_uid}`;
          for (const ins of body.inserts ?? []) {
            const slot = ins.insert_type ?? `effect_${ins.index ?? 0}`;
            const path = `${channel}/effects/${slot}`;
            if (!engine.has(path)) throw new UAError("uasrv.invalid_object", `set_inserts: no slot ${slot}`, { cmd: "post", path: `${base}/set_inserts` });
            const empty = !ins.plugin_id;
            const known = !empty && engine.has(`/plugins/${ins.plugin_id}`);
            const swap = empty || engine.value(path, "plugin_id") !== ins.plugin_id;
            if (swap) {
              engine.setValue(path, "plugin_power", true);
              engine.setValue(path, "preset_name", null);
              engine.setValue(path, "preset_uid", null);
            }
            engine.setValue(path, "plugin_id", empty ? null : ins.plugin_id);
            if (empty) engine.setValue(path, "plugin_name", null);
            else if (ins.plugin_name !== void 0) engine.setValue(path, "plugin_name", ins.plugin_name);
            if (!empty && ins.preset_name !== void 0) engine.setValue(path, "preset_name", ins.preset_name);
            if (!empty && ins.preset_uid !== void 0) {
              engine.setValue(path, "preset_uid", ins.preset_uid);
              const preset = `/presets/plugins/${ins.plugin_id}/presets/${ins.preset_uid}`;
              if (engine.has(preset)) engine.setValue(path, "preset_name", engine.value(preset, "preset_name"));
            }
            const formats = known ? (engine.value(`/plugins/${ins.plugin_id}`, "manifest") ?? {}).supported_stream_formats?.primary : void 0;
            const channelFormat = String(engine.value(channel, "stem_format") ?? "");
            const fits = !formats || !channelFormat || formats.some(([i, o]) => (i === channelFormat || i === "any") && (o === channelFormat || o === "any"));
            const error = empty ? null : !known ? "mixer.missing_plug-in" : !fits ? "mixer.audio_unit_channel_format_mismatch" : null;
            const outcome = () => {
              engine.setValue(path, "plugin_error", error);
              engine.setValue(path, "external_sdk_instance_id", !empty && !error ? engine.nextRow() : null);
              if (empty || error) {
                engine.setValue(path, "bypass_control", null);
                for (const c of engine.children(`${path}/controls`)) {
                  engine.setValue(`${path}/controls/${c}`, "initialized", null);
                  engine.setValue(`${path}/controls/${c}`, "normalized_value", null);
                }
              } else {
                engine.setValue(path, "bypass_control", "bypass");
                engine.setValue(path, "bypass_control_active_low", false);
                engine.addControl(`${path}/controls/bypass`, "parameter", { discrete: true, value: 0, real: false, str: "in", automatable: true });
                engine.addControl(`${path}/controls/input`, "parameter", { discrete: false, value: 0.5, real: 0, str: "0.0", automatable: true, normalized: 0.5 });
              }
            };
            if (empty) outcome();
            else if (swap) engine.afterReply(outcome);
          }
          return null;
        },
        set_tempo: (data, engine) => {
          const body = data ?? {};
          const tick = body.tick ?? 0;
          const existing = engine.children(`${base}/tempo_map`).find((id) => engine.value(`${base}/tempo_map/${id}`, "tick") === tick);
          if (existing) engine.setValue(`${base}/tempo_map/${existing}`, "tempo", body.tempo ?? 120);
          else engine.addNode(`${base}/tempo_map/${engine.children(`${base}/tempo_map`).length + 1}`, { properties: { tick, time: 0, tempo: body.tempo ?? 120 } });
          return { tempo: body.tempo, position_ticks: tick };
        },
        delete_tempo: (data, engine) => {
          const body = data ?? {};
          for (const id of engine.children(`${base}/tempo_map`)) if (engine.value(`${base}/tempo_map/${id}`, "tick") === body.tick && body.tick !== 0) engine.removeNode(`${base}/tempo_map/${id}`);
          return null;
        },
        /**
         * As `Edit_TimeSignatures::SetTimeSignatureAtBar`: the signature at `bar` is rewritten or
         * a new one added there, and every signature after it keeps its bar and moves to the tick
         * the signatures before it give that bar (fact 154).
         */
        set_time_signature: (data, engine) => {
          const body = data ?? {};
          const bar = body.bar ?? 1;
          const n = body.numerator ?? 4;
          const d = body.denominator ?? 4;
          const existing = engine.children(`${base}/time_signatures`).find((id) => engine.value(`${base}/time_signatures/${id}`, "bar") === bar);
          if (existing !== void 0) {
            engine.setValue(`${base}/time_signatures/${existing}`, "numerator", n);
            engine.setValue(`${base}/time_signatures/${existing}`, "denominator", d);
          } else {
            const id = Math.max(0, ...engine.children(`${base}/time_signatures`).map(Number).filter(Number.isFinite)) + 1;
            engine.addNode(`${base}/time_signatures/${id}`, { properties: { tick: 0, bar, partial: false, numerator: n, denominator: d } });
          }
          engine.retickTimeSignatures(base);
          return null;
        },
        /**
         * As `Edit_DeleteTimeSignature`: by `bar`, removes the signature starting there and re-ticks
         * the later ones (keeping their bars); a bar with none answers success and changes nothing.
         * By `tick`, removes the one at that tick; tick 0 or no signature there is refused (fact 154).
         */
        delete_time_signature: (data, engine) => {
          const body = data ?? {};
          const refuse = () => new UAError("uasrv.invalid_property", "delete_time_signature: uasrv.invalid_property", { cmd: "post", path: `${base}/delete_time_signature` });
          const rows = engine.children(`${base}/time_signatures`);
          if (body.bar !== void 0) {
            const row2 = rows.find((id) => engine.value(`${base}/time_signatures/${id}`, "bar") === body.bar);
            if (row2 !== void 0) engine.removeNode(`${base}/time_signatures/${row2}`);
            engine.retickTimeSignatures(base);
            return null;
          }
          if (body.tick === void 0 || body.tick === 0) throw refuse();
          const row = rows.find((id) => engine.value(`${base}/time_signatures/${id}`, "tick") === body.tick);
          if (row === void 0) throw refuse();
          engine.removeNode(`${base}/time_signatures/${row}`);
          return null;
        },
        /** As `Edit_DeleteKeySignature`: tick 0, a missing tick or no key there is refused (fact 154). */
        delete_key_signature: (data, engine) => {
          const body = data ?? {};
          const row = engine.children(`${base}/key_signatures`).find((id) => engine.value(`${base}/key_signatures/${id}`, "tick") === body.tick);
          if (typeof body.tick !== "number" || body.tick === 0 || row === void 0) {
            throw new UAError("uasrv.invalid_property", "delete_key_signature: uasrv.invalid_property", { cmd: "post", path: `${base}/delete_key_signature` });
          }
          engine.removeNode(`${base}/key_signatures/${row}`);
          return null;
        },
        /** One key signature per tick: setting one where a row already sits rewrites that row (fact 113). */
        set_key_signature: (data, engine) => {
          const body = data ?? {};
          if (typeof body.tick !== "number" || typeof body.sharps_and_flats !== "number" || typeof body.is_minor !== "boolean") {
            throw new UAError("uasrv.invalid_property", "set_key_signature: tick, sharps_and_flats and is_minor are required", { cmd: "post", path: `${base}/set_key_signature` });
          }
          const existing = engine.children(`${base}/key_signatures`).find((row) => engine.value(`${base}/key_signatures/${row}`, "tick") === body.tick);
          if (existing !== void 0) {
            engine.setValue(`${base}/key_signatures/${existing}`, "sharps_and_flats", body.sharps_and_flats);
            engine.setValue(`${base}/key_signatures/${existing}`, "is_minor", body.is_minor);
            return null;
          }
          const rowid = engine.nextRow();
          engine.addNode(`${base}/key_signatures/${rowid}`, { properties: { rowid, tick: body.tick, sharps_and_flats: body.sharps_and_flats, is_minor: body.is_minor } });
          return null;
        },
        set_automode_on_tracks: (data, engine) => {
          const body = data ?? {};
          const names = ["off", "read", "write", "touch", "latch"];
          for (const t of body.tracks ?? []) {
            const path = engine.has(`${base}/tracks/${t}`) ? `${base}/tracks/${t}` : `${base}/buses/${t}`;
            if (engine.has(path)) engine.setValue(path, "automation_mode", names[body.automation_mode ?? 1] ?? "read");
          }
          return null;
        },
        // Range automation edits and warp markers (facts 227, 230-231), in mock-automation.ts.
        write_control_values: (data) => controlValuesCommand("write_control_values", base, this, this.editHelpers)(data),
        trim_control_values: (data) => controlValuesCommand("trim_control_values", base, this, this.editHelpers)(data),
        ...warpCommands(base, this, this.editHelpers),
        insert_bp: (data, engine) => {
          const body = data ?? {};
          const ctl = engine.controlPathByUid(body.control_uid ?? "");
          if (!ctl) throw new UAError("uasrv.invalid_object", "insert_bp: unknown control", { cmd: "post", path: `${base}/insert_bp` });
          if (body.start !== void 0 && body.stop !== void 0) {
            for (const id of engine.children(`${ctl}/automation`)) {
              const t = Number(engine.value(`${ctl}/automation/${id}`, "start"));
              if (t >= body.start && t <= body.stop) engine.removeNode(`${ctl}/automation/${id}`);
            }
          }
          for (const v of body.values ?? []) engine.addNode(`${ctl}/automation/${engine.nextRow()}`, { properties: { start: v.location, value: wireFloat(v.value) } });
          return null;
        },
        delete_bp: (data, engine) => {
          const body = data ?? {};
          const ctl = engine.controlPathByUid(body.control_uid ?? "");
          if (!ctl) return null;
          for (const id of engine.children(`${ctl}/automation`)) {
            const t = Number(engine.value(`${ctl}/automation/${id}`, "start"));
            if (t === body.start || body.stop !== void 0 && t >= (body.start ?? 0) && t <= body.stop) engine.removeNode(`${ctl}/automation/${id}`);
          }
          return null;
        },
        move_bp: (data, engine) => {
          const body = data ?? {};
          const ctl = engine.controlPathByUid(body.control_uid ?? "");
          if (!ctl) return null;
          for (const id of engine.children(`${ctl}/automation`)) {
            const path = `${ctl}/automation/${id}`;
            if (Number(engine.value(path, "start")) === body.location) {
              engine.setValue(path, "start", body.new_location ?? body.location);
              break;
            }
          }
          return null;
        },
        trim_bp: (data, engine) => {
          const body = data ?? {};
          const ctl = engine.controlPathByUid(body.control_uid ?? "");
          if (!ctl) return null;
          for (const id of engine.children(`${ctl}/automation`)) {
            const path = `${ctl}/automation/${id}`;
            if (Number(engine.value(path, "start")) === body.location) {
              engine.setValue(path, "value", wireFloat(body.value));
              break;
            }
          }
          return null;
        },
        /**
         * Routing, as measured (facts 43, 83): LUNA **appends**; each destination is a row of the
         * output's `assignments` (`value` is the bus uid) and an `assignment_objects/<uid>` node,
         * whose uid is the handle for deletion. The output's own `bus_uid` stays null.
         */
        new_output_assignment: (data, engine) => {
          const body = data ?? {};
          const cmdPath = `${base}/new_output_assignment`;
          const channel = body.track_uid !== void 0 ? `${base}/tracks/${body.track_uid}` : `${base}/buses/${body.bus_src_uid}`;
          const outputType = body.output_type ?? "main";
          const bus = `${base}/buses/${body.bus_uid}`;
          if (body.bus_src_uid !== void 0 && String(engine.value(channel, "bus_type") ?? "").startsWith("cue_")) {
            throw new UAError("device.database_error", "new_output_assignment: a cue bus cannot be a source", { cmd: "post", path: cmdPath });
          }
          if (!engine.has(channel) || !engine.has(bus) || outputType.startsWith("cue_") || !engine.has(`${channel}/outputs/${outputType}`)) {
            throw new UAError("uasrv.invalid_type", "new_output_assignment: uasrv.invalid_type", { cmd: "post", path: cmdPath });
          }
          return { uid: engine.addAssignment(`${channel}/outputs/${outputType}`, String(body.bus_uid), bus) };
        },
        delete_output_assignment: (data, engine) => {
          const body = data ?? {};
          const cmdPath = `${base}/delete_output_assignment`;
          const target = String(body.uid ?? "");
          for (const kind of ["tracks", "buses"]) {
            for (const ch of engine.children(`${base}/${kind}`)) {
              if (ch === target) throw new UAError("device.database_error", "delete_output_assignment: a channel uid is not an assignment", { cmd: "post", path: cmdPath });
              for (const out of engine.children(`${base}/${kind}/${ch}/outputs`)) {
                const output = `${base}/${kind}/${ch}/outputs/${out}`;
                if (engine.children(`${output}/assignment_objects`).includes(target)) {
                  engine.removeAssignment(output, target);
                  return null;
                }
              }
            }
          }
          throw new UAError("uasrv.invalid_type", "delete_output_assignment: uasrv.invalid_type", { cmd: "post", path: cmdPath });
        },
        /** Moves the routing under new assignment uids and copies the slot's control values; the source keeps its values (fact 83). */
        move_send: (data, engine) => {
          const body = data ?? {};
          const find = (channelUid, out) => {
            for (const kind of ["tracks", "buses"]) {
              const path = `${base}/${kind}/${channelUid}/outputs/${out}`;
              if (engine.has(path)) return path;
            }
            return void 0;
          };
          const from = find(body.source_uid ?? "", body.source ?? "");
          const to = find(body.destination_uid ?? "", body.destination ?? "");
          if (!from || !to) throw new UAError("uasrv.invalid_object", "move_send: no such send", { cmd: "post", path: `${base}/move_send` });
          const rows = engine.value(from, "assignments") ?? [];
          for (const row of rows) if (row.value) engine.addAssignment(to, row.value, `${base}/buses/${row.value}`);
          for (const name of engine.children(`${from}/controls`)) {
            if (engine.has(`${to}/controls/${name}`)) for (const prop of ["value", "real_value", "normalized_value", "string_value"]) engine.setValue(`${to}/controls/${name}`, prop, engine.value(`${from}/controls/${name}`, prop));
          }
          if (body.copy !== true) for (const uid2 of [...engine.children(`${from}/assignment_objects`)]) engine.removeAssignment(from, uid2);
          return null;
        },
        add_midi: (data, engine) => {
          const body = data ?? {};
          for (const [clipUid, rows] of groupByClip(body.midi ?? [])) {
            const path = engine.findClip(base, clipUid);
            if (!path) continue;
            engine.midiEdit(
              path,
              "added",
              rows.map((r) => ({ tick: r.tick ?? 0, status: r.byte_0 ?? 144, data1: r.byte_1 ?? 60, data2: r.byte_2 ?? 0 }))
            );
          }
          return null;
        },
        move_clips: (data, engine) => engine.clipEdit(base, "move_clips", data),
        get_clip_info: (data, engine) => {
          const clipUid = String(data?.clip_uid ?? "");
          if (!engine.findClip(base, clipUid)) throw new UAError("uasrv.invalid_object", "get_clip_info: no such clip", { cmd: "post", path: `${base}/get_clip_info` });
          const clipPath = engine.findClip(base, clipUid);
          const playlistUid = clipPath.split("/")[4] ?? "";
          const info = { sample_rate: 48e3, playlist_uid: playlistUid, track_uid: String(engine.value(`${base}/playlists/${playlistUid}`, "track_uid") ?? "") };
          if (!engine.batchOpen(uid)) info["compiled_clips"] = [];
          return info;
        },
        set_bar_one: () => null,
        set_marker: (data, engine) => {
          const body = data ?? {};
          if (body.rowid !== void 0 && !engine.has(`${base}/markers/${body.rowid}`)) return null;
          const id = body.rowid ?? engine.nextRow();
          const path = `${base}/markers/${id}`;
          if (engine.has(path)) {
            if (body.name !== void 0) engine.setValue(path, "name", body.name);
            if (body.location !== void 0) engine.setValue(path, "location", body.location);
            if (body.color !== void 0) engine.setValue(path, "color", body.color);
            if (body.comments !== void 0) engine.setValue(path, "comments", body.comments);
          } else {
            engine.addNode(path, { properties: { rowid: id, location: body.location ?? 0, name: body.name ?? "Marker", color: body.color ?? 0, comments: body.comments ?? "" } });
          }
          return { rowid: id };
        },
        delete_marker: (data, engine) => {
          const body = data ?? {};
          engine.removeNode(`${base}/markers/${body.rowid}`);
          return null;
        },
        set_chord: (data, engine) => {
          const body = data ?? {};
          if (body.rowid !== void 0) {
            const path = `${base}/chords/${body.rowid}`;
            if (!engine.has(path)) throw new UAError("device.database_error", "set_chord: no such rowid", { cmd: "post", path: `${base}/set_chord` });
            if (body.location !== void 0) {
              const occupant = engine.chordAt(uid, body.location);
              if (occupant !== void 0) engine.removeNode(`${base}/chords/${occupant}`);
              if (engine.has(path)) engine.setValue(path, "location", body.location);
            }
            if (body.name) engine.renameChord(path, body.name);
            return null;
          }
          if (body.location === void 0) throw new UAError("uasrv.missing_field", "set_chord: location is required to add a chord", { cmd: "post", path: `${base}/set_chord` });
          engine.addChord(uid, body.location, body.name ?? "");
          return null;
        },
        delete_chord: (data, engine) => {
          const body = data ?? {};
          const rows = body.all === true ? engine.children(`${base}/chords`) : body.rowid !== void 0 ? [String(body.rowid)] : body.location !== void 0 ? [engine.chordAt(uid, body.location)].filter((r) => r !== void 0) : void 0;
          if (!rows) throw new UAError("uasrv.missing_field", "delete_chord: rowid, location or all is required", { cmd: "post", path: `${base}/delete_chord` });
          for (const row of rows) engine.removeNode(`${base}/chords/${row}`);
          return null;
        },
        /**
         * As `Edit_SetLyric` (fact 153). With `rowid`: a `location` first deletes the line of the
         * same kind (ruler, or `source_uid`'s) at that location, this one included, then moves the
         * row; a non-empty `text` rewrites it, an empty one is skipped. Without `rowid`, a
         * `location` adds a line, replacing the one of the same kind already there.
         */
        set_lyric: (data, engine) => {
          const body = data ?? {};
          const where = { cmd: "post", path: `${base}/set_lyric` };
          if (typeof body.session_uid !== "string") throw new UAError("uasrv.invalid_property", "set_lyric: uasrv.invalid_property", where);
          if (body.rowid !== void 0) {
            const path = `${base}/lyrics/${body.rowid}`;
            if (!engine.has(path)) throw new UAError("device.database_error", "set_lyric: no such rowid", where);
            if (body.location !== void 0) {
              const occupant2 = engine.lyricAt(uid, body.location, body.source_uid);
              if (occupant2 !== void 0) engine.removeNode(`${base}/lyrics/${occupant2}`);
              if (engine.has(path)) engine.setValue(path, "location", body.location);
            }
            if (body.text && engine.has(path)) engine.setValue(path, "text", body.text);
            return null;
          }
          if (body.location === void 0) throw new UAError("uasrv.missing_field", "set_lyric: location is required to add a lyric", where);
          const occupant = engine.lyricAt(uid, body.location, body.source_uid);
          if (occupant !== void 0) engine.removeNode(`${base}/lyrics/${occupant}`);
          const rowid = Math.max(engine.lyricRowHigh.get(uid) ?? 0, ...engine.children(`${base}/lyrics`).map(Number).filter(Number.isFinite)) + 1;
          engine.lyricRowHigh.set(uid, rowid);
          engine.addLyric(uid, { rowid, location: body.location, text: body.text ?? "", ...body.length !== void 0 ? { length: body.length } : {}, ...body.source_uid !== void 0 ? { sourceUid: body.source_uid } : {} });
          return null;
        },
        /**
         * As `Edit_DeleteLyric` (fact 153): by `rowid`, by `location` (a ruler line, or
         * `source_uid`'s), or every line of `source_uids`. A row or location that is not there
         * answers success, as deviced ignores the delete's own result.
         */
        delete_lyric: (data, engine) => {
          const body = data ?? {};
          const where = { cmd: "post", path: `${base}/delete_lyric` };
          const rows = engine.children(`${base}/lyrics`);
          if (body.rowid === void 0 && body.location === void 0 && body.source_uids !== void 0) {
            if (!Array.isArray(body.source_uids)) throw new UAError("uasrv.invalid_property", "delete_lyric: source_uids must be an array", where);
            const sources = body.source_uids;
            for (const row of rows) if (sources.includes(engine.value(`${base}/lyrics/${row}`, "source_uid"))) engine.removeNode(`${base}/lyrics/${row}`);
            return null;
          }
          if (body.rowid !== void 0) {
            if (engine.has(`${base}/lyrics/${body.rowid}`)) engine.removeNode(`${base}/lyrics/${body.rowid}`);
            return null;
          }
          if (body.location !== void 0) {
            const row = engine.lyricAt(uid, body.location, body.source_uid);
            if (row !== void 0) engine.removeNode(`${base}/lyrics/${row}`);
            return null;
          }
          throw new UAError("uasrv.missing_field", "delete_lyric: rowid, location or source_uids is required", where);
        }
      };
      this.addNode(base, {
        properties: {
          uid,
          name: options.name ?? uid,
          loaded: true,
          read_only: false,
          session_package_uid: pkg,
          // The package folder, `<directory_path>/<file_name>` of its workspace row (fact 239).
          session_package_path: this.has(`/workspace/sessions/${pkg}`) ? `${String(this.value(`/workspace/sessions/${pkg}`, "directory_path"))}/${String(this.value(`/workspace/sessions/${pkg}`, "file_name"))}` : `/tmp/${options.name ?? uid}/${options.name ?? uid}.luna`,
          can_undo: false,
          can_redo: false,
          undo_uid: null,
          change_count: 0,
          // LUNA's tokens for UA::ESoloMode (fact 157).
          solo_mode: "latching",
          tempo_established: false,
          command_status: null,
          command_percent_complete: 0,
          playing: false,
          record_enabled: false,
          looping: false,
          play_start: 0,
          loop_start: 0,
          arrangement_start: 0,
          arrangement_end: -1,
          loop_stop: 0,
          location: { tick: 0, bar_beat: { bar: 1, beat: 1, tick: 0 }, min_sec: { minutes: 0, seconds: 0 }, tempo: 120, time_signature: { numerator: 4, denominator: 4 }, playing: false },
          counting_in: false,
          punched_in: false,
          max_tick: 0,
          tempo_percent: 100,
          enable_tempo_percent: false,
          rec_play_mode: "normal",
          count_in_enabled: false,
          pre_roll_enabled: false,
          post_roll_enabled: false,
          // Session settings (facts 155-156): rolls are "bars,beats,ticks" text, empty until set;
          // the click flags default on, as the session table declares them.
          pre_roll: "",
          post_roll: "",
          click_during_play: true,
          click_during_record: true,
          click_during_count_in: true,
          merge_midi: false
        },
        readOnly: ["uid", "loaded", "session_package_uid", "can_undo", "can_redo", "undo_uid", "change_count", "location"],
        commands: { ...sessionCommands, ...groupCommands(uid) }
      });
      this.addNode(`${base}/tracks`);
      this.addNode(`${base}/playlists`);
      this.addNode(`${base}/buses`);
      this.addNode(`${base}/undo_queues`, { properties: { type: "undo_queues" } });
      this.addNode(`${base}/undo_queues/${UNDO_ORIGIN}`, { properties: { type: "undo_queue", rowid: 1, uid: UNDO_ORIGIN, name: "origin" }, readOnly: ["rowid", "uid"] });
      this.addNode(`${base}/contexts/main`, {
        properties: { context_type: "main", selection_grouping: true, focus: "tracks", selection_start: null, selection_stop: null, selection_tracks: null, selection_playlists: null, selection_notes: null, last_selected_track: null, pixels_per_tick: 1e-10, timeline_view_start_tick: null, grid_enable: true, grid: "1_4", grid_modifier: "normal", settings: "{}" }
      });
      this.addNode(`${base}/contexts/main/commands`, {
        commands: {
          set_midi_output_assignments: midiOutputCommand(uid),
          // Fact 171, as Edit_SetInsertsPower: `plugin_power` of each named slot, `value` true
          // when left out; a frozen slot is skipped; an unknown slot is device.database_error.
          set_inserts_power: (data, engine) => {
            const body = data ?? {};
            const channel = engine.has(`${base}/tracks/${body.channel_uid}`) ? `${base}/tracks/${body.channel_uid}` : `${base}/buses/${body.channel_uid}`;
            const where = { cmd: "post", path: `${base}/contexts/main/commands/set_inserts_power` };
            if (!Array.isArray(body.inserts)) throw new UAError("uasrv.invalid_property", "set_inserts_power: inserts is required", where);
            for (const slot of body.inserts) {
              const path = `${channel}/effects/${slot}`;
              if (!engine.has(path)) throw new UAError("device.database_error", `set_inserts_power: no slot ${slot}`, where);
              if (engine.value(path, "frozen") === true) continue;
              engine.setValue(path, "plugin_power", body.value !== false);
            }
            return null;
          },
          set_inserts_in_out: (data, engine) => {
            const body = data ?? {};
            const channel = engine.has(`${base}/tracks/${body.channel_uid}`) ? `${base}/tracks/${body.channel_uid}` : `${base}/buses/${body.channel_uid}`;
            for (const slot of body.inserts ?? []) {
              const ctl = engine.value(`${channel}/effects/${slot}`, "bypass_control");
              if (typeof ctl !== "string" || !ctl) continue;
              const on = body.value !== false;
              const raw = engine.value(`${channel}/effects/${slot}`, "bypass_control_active_low") === true === on ? 1 : 0;
              const control = `${channel}/effects/${slot}/controls/${ctl}`;
              engine.setValue(control, "value", raw);
              engine.setValue(control, "normalized_value", raw);
              engine.setValue(control, "real_value", raw === 1);
              engine.setValue(control, "string_value", on ? "in" : "bypassed");
            }
            return null;
          },
          /** A command of the edit context, not of the session. */
          // Fact 77: the source offsets move with the edges, mapped through time as an unwarped
          // clip's are; a trim that needs audio before the file's start or past its end, or
          // leaves start >= stop, is refused whole with invalid_value.
          trim_clip: (data, engine) => {
            const body = data ?? {};
            const path = engine.findClip(base, body.clip_uid ?? "");
            if (!path) return null;
            engine.trimClip(base, path, body);
            return null;
          },
          /** Widens the range to the clips on the selected playlists, keeping them (fact 150). */
          select_all: (_d, engine) => {
            const ctx = `${base}/contexts/main`;
            const pls = engine.editPlaylists(base, {});
            const clips = pls.flatMap((pl) => engine.children(`${base}/playlists/${pl}/clips`).map((c) => `${base}/playlists/${pl}/clips/${c}`));
            if (!clips.length) return null;
            engine.setValue(ctx, "selection_start", Math.min(...clips.map((c) => Number(engine.value(c, "start")))));
            engine.setValue(ctx, "selection_stop", Math.max(...clips.map((c) => Number(engine.value(c, "stop")))));
            return null;
          },
          // With focus `timeline`, these act on the clips in the selected range of the selected
          // tracks (fact 150).
          copy: (_d, engine) => engine.timelineEdit(base, "copy"),
          cut: (_d, engine) => engine.timelineEdit(base, "cut"),
          paste: (_d, engine) => engine.timelineEdit(base, "paste"),
          duplicate: (_d, engine) => engine.timelineEdit(base, "duplicate"),
          /**
           * With focus `notes`, acts on `selection_notes`, not on a clip (fact 74): deletes the
           * selected note-on rows and the note-offs that terminate them. With focus `timeline`,
           * clears the selected range of the selected tracks (fact 150).
           */
          clear: (_d, engine) => {
            if (engine.value(`${base}/contexts/main`, "focus") === "timeline") return engine.timelineEdit(base, "clear");
            for (const [clip, rows] of engine.selectedRows(base)) engine.midiEdit(clip, "deleted", rows.map((r) => ({ rowid: r.rowid })));
            return null;
          },
          /** A toggle over the selection (fact 74): flips `enabled` on each selected note-on row. */
          mute_notes: (_d, engine) => {
            for (const [clip, rows] of engine.selectedRows(base)) {
              engine.midiEdit(
                clip,
                "changed",
                rows.filter((r) => r.noteOn).map((r) => ({ rowid: r.rowid, tick: r.tick, status: r.status, data1: r.data1, data2: r.data2, enabled: !r.enabled }))
              );
            }
            return null;
          },
          /**
           * Writes notes onto a playlist, as deviced's `Edit_CreateNote` does (fact 111): ticks
           * are session ticks; each note goes into the clip under its note-on, else into one new
           * MIDI clip spanning the bars the notes cover. Then LUNA **selects** what it made,
           * which is where the caller reads the new row ids from (fact 74). No channel field:
           * every note is on channel 0.
           */
          create_note: (data, engine) => {
            const body = data ?? {};
            const playlist = body.playlist_uid;
            if (!playlist || !engine.has(`${base}/playlists/${playlist}`)) throw new UAError("uasrv.invalid_object", "create_note: no such playlist", { cmd: "post", path: `${base}/create_note` });
            const notes = body.notes ?? (body.note !== void 0 ? [{ note: body.note, start: body.start, stop: body.stop, velocity: body.velocity }] : []);
            if (!notes.length) return null;
            const clipsPath = `${base}/playlists/${playlist}/clips`;
            const clips = () => engine.children(clipsPath).map((uid2) => ({ uid: uid2, start: Number(engine.value(`${clipsPath}/${uid2}`, "start") ?? 0), stop: Number(engine.value(`${clipsPath}/${uid2}`, "stop") ?? 0) })).sort((a, b) => a.start - b.start);
            const firstClip = (from, to) => clips().find((c) => from === to ? from >= c.start && from < c.stop : c.start < to && c.stop > from);
            const span = { start: Math.min(...notes.map((n) => n.start ?? 0)), stop: Math.max(...notes.map((n) => n.stop ?? 0)) };
            const onsets = { start: Math.min(...notes.map((n) => n.start ?? 0)), stop: Math.max(...notes.map((n) => n.start ?? 0)) };
            let clipUid = firstClip(onsets.start, onsets.stop)?.uid;
            if (!clipUid) {
              let start = engine.barLines(base, span.start).floor;
              let stop = engine.barLines(base, span.stop).ceil;
              for (const c of clips()) {
                if (c.start < span.start && c.stop > start) start = Math.max(start, c.stop);
                if (c.start < stop && c.stop > span.stop) stop = Math.min(stop, c.start);
              }
              const trackUid = String(engine.value(`${base}/playlists/${playlist}`, "track_uid") ?? "");
              const name = engine.value(`${base}/tracks/${trackUid}`, "name");
              clipUid = engine.addMidiClipToPlaylist(base, playlist, { startTick: start, stopTick: stop, name: typeof name === "string" ? name : "MIDI", midiSourceStart: start });
            }
            const offsetOf = (uid2) => Number(engine.value(`${clipsPath}/${uid2}`, "midi_source_start") ?? 0) - Number(engine.value(`${clipsPath}/${uid2}`, "start") ?? 0);
            let offset = offsetOf(clipUid);
            const selected = [];
            for (const n of notes) {
              const start = n.start ?? 0;
              const stop = n.stop ?? 0;
              const hit = firstClip(start, start);
              if (hit) {
                clipUid = hit.uid;
                offset = offsetOf(clipUid);
              }
              const clipPath = `${clipsPath}/${clipUid}`;
              const before = new Set(engine.midiRows(clipPath).map((r) => r.rowid));
              engine.midiEdit(clipPath, "added", [
                { tick: start + offset, status: 144, data1: n.note ?? 60, data2: n.velocity_on ?? n.velocity ?? 100 },
                { tick: stop + offset, status: 128, data1: n.note ?? 60, data2: n.velocity_off ?? n.velocity ?? 100 }
              ]);
              const on = engine.midiRows(clipPath).find((r) => !before.has(r.rowid) && (r.status & 240) === 144);
              if (on) selected.push([on.data1, start, stop, on.rowid]);
            }
            engine.setValue(`${base}/contexts/main`, "focus", "notes");
            engine.setValue(`${base}/contexts/main`, "selection_playlists", [playlist]);
            engine.setValue(`${base}/contexts/main`, "selection_start", span.start);
            engine.setValue(`${base}/contexts/main`, "selection_stop", span.stop);
            engine.setValue(`${base}/contexts/main`, "selection_notes", [{ playlist_uid: playlist, notes: selected }]);
            return null;
          },
          /** LUNA's MIDI operations on the selection (fact 158); see {@link MockEngine.midiOperation}. */
          midi_operation: (data, engine) => engine.midiOperation(base, data),
          /** Addresses rows by rowid, unlike the other two (fact 74). */
          change_velocity: (data, engine) => {
            const body = data ?? {};
            const wanted = /* @__PURE__ */ new Map();
            for (const n of body.notes ?? []) if (typeof n.rowid === "number") wanted.set(n.rowid, n.velocity ?? 0);
            for (const pl of engine.children(`${base}/playlists`)) {
              for (const clipUid of engine.children(`${base}/playlists/${pl}/clips`)) {
                const clip = `${base}/playlists/${pl}/clips/${clipUid}`;
                const rows = engine.midiRows(clip).filter((r) => wanted.has(r.rowid));
                if (rows.length) engine.midiEdit(clip, "changed", rows.map((r) => ({ ...r, data2: wanted.get(r.rowid) })));
              }
            }
            return null;
          },
          /**
           * Moves rows other than notes by `offset` ticks, by row id across the session's clips
           * (fact 141). Refuses note rows, unknown rows and a move below tick 0, before changing
           * any; nothing happens for no rows or offset 0.
           */
          move_midi_events: (data, engine) => {
            const body = data ?? {};
            const path = `${base}/contexts/main/commands/move_midi_events`;
            if (!Array.isArray(body.row_ids) || typeof body.offset !== "number") throw new UAError("uasrv.missing_field", "move_midi_events: row_ids and offset are required", { cmd: "post", path });
            const offset = body.offset;
            const wanted = new Set(body.row_ids);
            const byClip = /* @__PURE__ */ new Map();
            const found = /* @__PURE__ */ new Set();
            for (const pl of engine.children(`${base}/playlists`)) {
              for (const clipUid of engine.children(`${base}/playlists/${pl}/clips`)) {
                const clip = `${base}/playlists/${pl}/clips/${clipUid}`;
                const rows = engine.midiRows(clip).filter((r) => wanted.has(r.rowid));
                for (const r of rows) {
                  const command = r.status & 240;
                  if (command === 128 || command === 144 || r.tick + offset < 0) throw new UAError("uasrv.invalid_value", "move_midi_events: a note row, or a tick below 0", { cmd: "post", path });
                  found.add(r.rowid);
                }
                if (rows.length) byClip.set(clip, rows);
              }
            }
            if (found.size !== wanted.size) throw new UAError("uasrv.invalid_value", "move_midi_events: no such row", { cmd: "post", path });
            if (offset === 0) return null;
            for (const [clip, rows] of byClip) engine.midiEdit(clip, "changed", rows.map((r) => ({ ...r, tick: r.tick + offset })));
            return null;
          },
          nudge: (data, engine) => engine.clipEdit(base, "nudge", data),
          separate_clips: (data, engine) => engine.clipEdit(base, "separate_clips", data),
          separate_and_edit_clips: (data, engine) => engine.clipEdit(base, "separate_and_edit_clips", data),
          heal_separation: (data, engine) => engine.clipEdit(base, "heal_separation", data),
          move_clips: (data, engine) => engine.clipEdit(base, "move_clips", data),
          set_fade: (data, engine) => engine.clipEdit(base, "set_fade", data),
          delete_fades: (data, engine) => engine.clipEdit(base, "delete_fades", data),
          batch_fades: (data, engine) => engine.clipEdit(base, "batch_fades", data),
          change_fade_curvature: (data, engine) => engine.clipEdit(base, "change_fade_curvature", data),
          consolidate: () => null,
          mute_clips: () => null
        }
      });
      this.addNode(`${base}/tempo_map/1`, { properties: { tick: 0, time: 0, tempo: 120 } });
      this.addNode(`${base}/time_signatures/1`, { properties: { tick: 0, bar: 1, partial: false, numerator: 4, denominator: 4 } });
      this.addNode(`${base}/key_signatures`);
      this.addNode(`${base}/markers`);
      this.addNode(`${base}/lyrics`, { properties: { type: "lyrics" } });
      this.addNode(`${base}/groups`);
      this.addNode(`${base}/chords`);
      this.addNode(`${base}/storage`, { commands: storageCommands(`${base}/storage`) });
      if (!this.has(`/workspace/sessions/${pkg}`)) this.addPackage(pkg, { name: options.name ?? uid, lastOpened: Date.now() });
      this.installExtractionCommands(uid, pkg);
      const moveToFolderCommand = (data, engine) => {
        const body = data ?? {};
        const folder = body.folder_uid || null;
        const fail = (why) => new UAError("uasrv.invalid_value", `move_to_folder: ${why}`, { cmd: "post", path: `${base}/tracks/move_to_folder` });
        if (!Array.isArray(body.after_uids)) throw new UAError("uasrv.invalid_property", "move_to_folder: after_uids is required", { cmd: "post", path: `${base}/tracks/move_to_folder` });
        if (folder && !engine.isFolder(uid, folder)) throw fail("folder_uid is not a folder");
        if (body.before_uid && !engine.channelIds(uid).includes(body.before_uid)) throw fail("no such before_uid");
        for (const id of body.after_uids) {
          if (!engine.has(`${base}/tracks/${id}`) && !engine.has(`${base}/buses/${id}`)) throw fail("no such track or bus");
          for (let f = folder; f; f = engine.folderOf(uid, f)) if (f === id) throw fail("a folder cannot contain itself");
        }
        engine.moveToFolder(uid, body.after_uids, folder, body.before_uid || void 0);
        return null;
      };
      const changeOrderCommand = (data, engine) => {
        const body = data ?? {};
        if (body.reset) {
          const ids2 = engine.channelIds(uid);
          engine.renumber(uid, [...ids2.filter((id) => engine.has(`${base}/tracks/${id}`)), ...ids2.filter((id) => engine.has(`${base}/buses/${id}`))]);
          return null;
        }
        if (!Array.isArray(body.after_uids) || body.after_uids.some((id) => typeof id !== "string" || !id)) throw new UAError("uasrv.invalid_property", "change_order: after_uids is required", { cmd: "post", path: `${base}/tracks/change_order` });
        const known = engine.channelIds(uid);
        const ids = body.after_uids;
        if (ids.length && ids.every((id) => known.includes(id)) && (!body.before_uid || known.includes(body.before_uid))) engine.changeOrder(uid, ids, body.before_uid || null);
        return null;
      };
      this.addNode(`${base}/tracks`, { commands: { move_to_folder: moveToFolderCommand, change_order: changeOrderCommand } });
      this.addNode(`${base}/buses`, {
        commands: {
          move_to_folder: moveToFolderCommand,
          change_order: changeOrderCommand,
          set_folder_mode: (data, engine) => {
            const body = data ?? {};
            const bus = `${base}/buses/${body.bus_uid}`;
            if (!body.bus_uid || !engine.has(bus) || engine.value(bus, "bus_type") !== "aux") throw new UAError("uasrv.invalid_value", "set_folder_mode: not an aux bus", { cmd: "post", path: `${base}/buses/set_folder_mode` });
            if (!["none", "summing", "container"].includes(String(body.folder_mode))) throw new UAError("uasrv.invalid_value", "set_folder_mode: bad folder_mode", { cmd: "post", path: `${base}/buses/set_folder_mode` });
            engine.setFolderMode(uid, body.bus_uid, body.folder_mode);
            return null;
          },
          // Fact 168, as Edit_DeleteFolderContents: the folder, and everything inside it.
          delete_folder_with_contents: (data, engine) => {
            const body = data ?? {};
            const where = { cmd: "post", path: `${base}/buses/delete_folder_with_contents` };
            if (!body.session_uid || !body.bus_uid) throw new UAError("uasrv.invalid_property", "delete_folder_with_contents: session_uid and bus_uid are required", where);
            if (!engine.isFolder(uid, body.bus_uid)) throw new UAError("uasrv.invalid_value", "delete_folder_with_contents: not a folder", where);
            const doomed = [body.bus_uid];
            for (let i = 0; i < doomed.length; i++) for (const id of engine.channelIds(uid)) if (engine.folderOf(uid, id) === doomed[i] && !doomed.includes(id)) doomed.push(id);
            for (const id of doomed.reverse()) {
              if (engine.has(`${base}/tracks/${id}`)) engine.removeNode(`${base}/tracks/${id}`);
              else {
                engine.removeNode(`${base}/buses/${id}`);
                engine.danglingAssignments(uid, id);
              }
            }
            engine.renumber(uid);
            return null;
          }
        }
      });
      for (let i = 0; i < 4; i++) this.addBus(uid, `cue${i + 1}_${uid}`, { name: `CUE ${i + 1}`, busType: `cue_${i}`, stemFormat: "stereo" });
      this.addBus(uid, `master_${uid}`, { name: "Main Output", busType: "master", stemFormat: "stereo", color: 4294948970 });
      this.addNode(`/workspace/sessions/${pkg}/audio`);
      for (const name of options.tracks ?? []) this.addTrack(uid, name, { name });
      this.setCommandEnabled(`${base}/contexts/main/commands`, "paste", false);
      this.setCommandEnabled(base, "redo", false);
      if (options.focused ?? true) this.setValue("/sessions", "focused_session", uid);
    }
    /** Add a track with the standard control layout and one playlist. */
    /** @internal `new_track` with `preset_uid` (fact 132). */
    newTrackFromPreset(sessionUid, presetUid, name, stemFormat) {
      const base = `/sessions/${sessionUid}`;
      const preset = this.findPreset(presetUid);
      if (!preset) throw new UAError("device.database_error", "new_track: no such preset", { cmd: "post", path: `${base}/new_track` });
      const presetName = String(this.value(preset.path, "preset_name") ?? "");
      const made = [];
      const make = (trackName, trackType, format) => {
        const id = `t${this.children(`${base}/tracks`).length + 1}`;
        this.addTrack(sessionUid, id, { name: trackName, trackType, stemFormat: format });
        this.setValue(`${base}/tracks/${id}`, "preset_uid", presetUid);
        this.setValue(`${base}/tracks/${id}`, "preset_name", presetName);
        made.push(id);
        return `${base}/tracks/${id}`;
      };
      if (preset.kind === "plugin") {
        const instrument = this.instrumentPluginIds().includes(preset.pluginId);
        const track = make(name ?? presetName, instrument ? "instrument" : "audio", instrument ? "stereo" : stemFormat ?? "mono");
        this.putPluginPreset(track, preset.pluginId, preset.path);
      } else {
        const saved = this.value(preset.path, "track_names") ?? [];
        const trackType = String(this.value(preset.path, "track_type") ?? "audio");
        const names = saved.length > 1 ? saved : [name ?? presetName];
        for (const trackName of names) make(trackName, trackType, trackType === "instrument" ? "stereo" : "mono");
      }
      return made.length === 1 ? { uid: made[0] } : made.map((uid) => ({ uid }));
    }
    /**
     * Do what clicking a track or bus in LUNA does: select only it in the main context
     * (`selection_tracks`) and make it the focused channel (`last_selected_track`), so
     * `session.focusedChannel` and `session.focusedTrack` follow. Writing `selection_tracks`
     * alone, as `context.select({ trackUids })` does, leaves `last_selected_track` where it was,
     * in LUNA too: its timeline and mixer write both on a click (fact 282).
     *
     * @example
     * engine.selectTrack('abc', 't1');
     * await engine.settled();
     * expect(session.focusedChannel.value?.id).toBe('t1');
     */
    selectTrack(sessionUid, trackUid) {
      const ctx = `/sessions/${sessionUid}/contexts/main`;
      this.setValue(ctx, "selection_tracks", [trackUid]);
      this.setValue(ctx, "last_selected_track", trackUid);
    }
    addTrack(sessionUid, id, options = {}) {
      const base = `/sessions/${sessionUid}`;
      const order = this.channelIds(sessionUid).length + 1;
      const playlist = `pl_${id}_1`;
      this.addChannel(
        `${base}/tracks/${id}`,
        {
          uid: id,
          name: options.name ?? id,
          track_type: options.trackType ?? "audio",
          io_type: "mono",
          stem_format: options.stemFormat ?? "mono",
          order,
          color: 4278190335,
          comments: "",
          automation_mode: "read",
          folder_uid: null,
          frozen: false,
          enabled: true,
          record_enabled: false,
          input_monitor: false,
          input_monitor_state: false,
          input_monitor_source: "node",
          input_desc: null,
          input_node_uid: null,
          input_connection_error: "",
          // fact 247: empty when the input is fine
          midi_input_connection_error: "",
          midi_input_source: null,
          playlist_uid: playlist,
          has_preamp: false,
          record_mute: false,
          preset_uid: null,
          preset_name: null,
          supports_auto_gain: false,
          name_modified: false,
          post_record_commands: [],
          instrument_determined: null
        },
        options.stemFormat === "stereo"
      );
      const trackType = options.trackType ?? "audio";
      if (["audio", "instrument", "multi_output", "click", "count_in"].includes(trackType)) {
        const on = trackType === "click" || trackType === "count_in";
        this.addControl(`${base}/tracks/${id}/controls/solo_safe`, "solo_safe", { discrete: true, value: on ? 1 : 0, real: on, str: on ? "true" : "false", automatable: false });
      }
      this.routeCues(sessionUid, `${base}/tracks/${id}`);
      this.addNode(`${base}/playlists/${playlist}`, { properties: { uid: playlist, name: "V1", track_uid: id, version: 1, stem_format: options.stemFormat ?? "mono", frozen: false, enable_compiled_clips: false } });
      this.addNode(`${base}/playlists/${playlist}/clips`);
      this.addNode(`${base}/tracks/${id}/midi_output_assignments`);
    }
    /** The `/gui` progress suppression handles held, uid (no dashes) to owner (fact 223). */
    get progressSuppressions() {
      return progressSuppressions(this);
    }
    /** An embedded LUNA page (`dashboard`, `luna_play`, ...) reloading: drops its and every legacy suppression (fact 224). */
    resetWebClient(owner) {
      resetWebClient(this, owner);
    }
    /**
     * Add a source audio file to a session package's workspace folder. With `analysis`, it also
     * carries a fine and a coarse overview, sized from its length the way LUNA's is: one fine
     * pair per 125 samples at 48 kHz, one coarse pair per twelve fine (fact 72).
     */
    addSource(packageUid, uid, options = {}) {
      const path = `/workspace/sessions/${packageUid}/audio/${uid}`;
      const lengthNs = options.lengthNs ?? 1e9;
      const channels = options.stemFormat === "stereo" ? 2 : 1;
      const name = options.unnamed ? uid : options.name ?? `${uid}.wav`;
      this.addNode(path, {
        properties: { uid, name, stem_format: options.stemFormat ?? "mono", length: lengthNs, sample_rate: options.sampleRate ?? 48e3, origin: options.origin ?? 2, format: options.format ?? "wav" }
      });
      if (options.analysis === false) return;
      for (const [kind, pairNs2] of [
        ["overview", 125e9 / 48e3],
        ["overview_coarse", 125e9 / 48e3 * 12]
      ]) {
        const count = Math.max(1, Math.floor(lengthNs / pairNs2));
        this.addNode(`${path}/analysis/${kind}`, { properties: { count, md5: `md5-${uid}-${kind}` } });
        this.addNode(`${path}/analysis/${kind}/file`, { properties: { data: { count, channels } } });
      }
    }
    /**
     * Add a hardware device with `inputs` named inputs (uids `in_1`, `in_2`, ...) and `outputs`
     * named outputs (`out_1`, ...), with the properties LUNA's input and output nodes publish
     * (facts 76, 185, 189). Each input carries the four live analyses, off (fact 186). With
     * `autoGain`, tracks routed to its inputs report `supports_auto_gain` (fact 194).
     *
     * @example
     * engine.addDevice('Apollo', { inputs: ['In 1', 'In 2'], outputs: ['Monitor'], autoGain: true });
     */
    addDevice(id, options = {}) {
      const path = `/devices/${id}`;
      this.addNode(path, { properties: { name: id, device_type: "audio", online: options.online ?? true, sample_rate: 48e3, clock_source: "internal" } });
      if (options.autoGain) this.autoGainDevices.add(id);
      this.addNode(`${path}/inputs`);
      this.addNode(`${path}/outputs`);
      (options.inputs ?? []).forEach(
        (name, i) => this.addDeviceInput(id, name, { uid: `in_${i + 1}`, channel: i, ...options.stemFormat ? { stemFormat: options.stemFormat } : {}, ...options.ioType ? { ioType: options.ioType } : {} })
      );
      (options.outputs ?? []).forEach((name, i) => {
        const stem = options.stemFormat ?? "mono";
        const channels = stem === "stereo" ? [2 * i, 2 * i + 1] : [i];
        this.addNode(`${path}/outputs/out_${i + 1}`, {
          properties: { type: "output", uid: `out_${i + 1}`, name, stem_format: stem, device_name: id, device_id: id, device_channels: channels, hardware_insert: false, in_use: false, IOType: options.ioType ? [options.ioType] : [], ChannelIndex: channels, Name: [name], DeviceHwID: [], Active: [true] },
          readOnly: ["type", "uid", "device_name", "device_id", "device_channels", "hardware_insert", "in_use", "IOType", "ChannelIndex", "Name", "DeviceHwID", "Active"]
        });
      });
    }
    /**
     * Plug an input into a device that exists (hotplug): LUNA pushes it as `added` (fact 185).
     * Unplug one with `removeNode`.
     *
     * @example
     * engine.addDeviceInput('Apollo', 'Hi-Z', { uid: 'hiz' });
     */
    addDeviceInput(deviceId, name, options = {}) {
      const folder = `/devices/${deviceId}/inputs`;
      const uid = options.uid ?? `in_${this.children(folder).length + 1}`;
      const stem = options.stemFormat ?? "mono";
      const ch = options.channel ?? this.children(folder).length;
      const channels = stem === "stereo" ? [2 * ch, 2 * ch + 1] : [ch];
      const ioType = options.ioType ? [options.ioType] : [];
      const ioDesc = { name, stem_format: stem, device_channels: channels, IOType: ioType, ChannelIndex: channels, Name: [name], DeviceHwID: [], hardware_index: ch };
      this.addNode(`${folder}/${uid}`, {
        properties: {
          type: "input",
          uid,
          name,
          stem_format: stem,
          device_name: deviceId,
          device_id: deviceId,
          device_channels: channels,
          hardware_insert: false,
          in_use: this.inputUsed(uid),
          IOType: ioType,
          ChannelIndex: channels,
          Name: [name],
          DeviceHwID: [],
          Active: [true],
          enabled: true,
          io_desc: ioDesc,
          ...ANALYSIS_IDLE,
          signal_level_analysis_enabled: false,
          tempo_analysis_enabled: false,
          instrument_analysis_enabled: false,
          stereo_detect_analysis_enabled: false
        },
        // Everything but the analysis switches is read-only, `name` included (fact 185).
        readOnly: ["type", "uid", "name", "stem_format", "device_name", "device_id", "device_channels", "hardware_insert", "in_use", "IOType", "ChannelIndex", "Name", "DeviceHwID", "Active", "enabled", "io_desc", "signal_level_peak", "tempo", "instrument", "stereo_detect"]
      });
      return uid;
    }
    /**
     * Publish analysis results on a device input, as LUNA does when a result is due (fact 187).
     * A result for an analysis that is off is dropped, as LUNA has nothing running to produce it;
     * returns whether anything was published. A signal-level peak also reaches any Auto Gain
     * channel listening to a track on that input (fact 191).
     *
     * @example
     * engine.setInputAnalysis('Apollo', 'in_1', { signalLevelPeak: 0.5, tempo: 120 });
     */
    setInputAnalysis(deviceId, inputUid, results) {
      const path = `/devices/${deviceId}/inputs/${inputUid}`;
      if (!this.has(path)) throw new Error(`MockEngine.setInputAnalysis: no input ${path}`);
      let any = false;
      const put = (kind, prop, value) => {
        if (value === void 0 || this.value(path, `${kind}_analysis_enabled`) !== true) return;
        this.setValue(path, prop, value);
        any = true;
      };
      put("signal_level", "signal_level_peak", results.signalLevelPeak);
      put("tempo", "tempo", results.tempo);
      put("instrument", "instrument", results.instrument);
      put("stereo_detect", "stereo_detect", results.stereoDetect);
      if (results.signalLevelPeak !== void 0 && this.value(path, "signal_level_analysis_enabled") === true) {
        for (const ch of this.children("/auto_gain/channels")) {
          const chPath = `/auto_gain/channels/${ch}`;
          if (this.inputOfChannel(String(this.value(chPath, "session_uid")), String(this.value(chPath, "channel_uid"))) === path) this.setValue(chPath, "signal_level_peak", results.signalLevelPeak);
        }
      }
      return any;
    }
    /**
     * Change the root's `active_audio_engine` (fact 190), as LUNA does when the driver or the
     * audio setting changes.
     *
     * @example
     * engine.setActiveAudioEngine({ enabled: false, audio_engine_type: '', devices: [] });
     */
    setActiveAudioEngine(info) {
      this.setValue("/", "active_audio_engine", { outputs: [], ...info });
    }
    /** Devices whose inputs support Auto Gain (`addDevice({ autoGain })`). */
    autoGainDevices = /* @__PURE__ */ new Set();
    /** @internal The last `duration` a `start_auto_gain` carried, in seconds (fact 192). */
    autoGainDuration;
    /** True when a track in any session is routed to the input `uid` (fact 185). */
    inputUsed(uid) {
      for (const session of this.children("/sessions")) {
        for (const track of this.children(`/sessions/${session}/tracks`)) {
          if (this.value(`/sessions/${session}/tracks/${track}`, "input_node_uid") === uid) return true;
        }
      }
      return false;
    }
    /** The device input path a track is routed to, if it names one. */
    inputOfChannel(sessionUid, trackUid) {
      const uid = this.value(`/sessions/${sessionUid}/tracks/${trackUid}`, "input_node_uid");
      if (typeof uid !== "string" || !uid) return void 0;
      for (const device of this.children("/devices")) {
        const path = `/devices/${device}/inputs/${uid}`;
        if (this.has(path)) return path;
      }
      return void 0;
    }
    /** After a routing change: every input's `in_use`, and the track's `supports_auto_gain` (facts 185, 194). */
    routingChanged(trackPath) {
      for (const device of this.children("/devices")) {
        for (const input2 of this.children(`/devices/${device}/inputs`)) {
          const path = `/devices/${device}/inputs/${input2}`;
          const used = this.inputUsed(input2);
          if (this.value(path, "in_use") !== used) this.setValue(path, "in_use", used);
        }
      }
      const [, , session, , track] = trackPath.split("/");
      const input = this.inputOfChannel(session ?? "", track ?? "");
      const supports = input !== void 0 && this.autoGainDevices.has(input.split("/")[2] ?? "");
      if (this.value(trackPath, "supports_auto_gain") !== supports) this.setValue(trackPath, "supports_auto_gain", supports);
    }
    /** An analysis switch moved: LUNA republishes the result at its no-result value (facts 186-187). */
    analysisSwitched(inputPath, flag2) {
      const prop = ANALYSIS_RESULT[flag2.slice(0, -"_analysis_enabled".length)];
      if (prop) this.setValue(inputPath, prop, ANALYSIS_IDLE[prop]);
    }
    /** LUNA itself moving an input's signal-level switch (Auto Gain, fact 188): pushed to every client. */
    switchSignalLevel(sessionUid, trackUid, on) {
      const input = this.inputOfChannel(sessionUid, trackUid);
      if (!input || this.value(input, "signal_level_analysis_enabled") === on) return;
      this.setValue(input, "signal_level_analysis_enabled", on);
      this.analysisSwitched(input, "signal_level_analysis_enabled");
    }
    /** `/auto_gain`, its `channels` and its commands (facts 191-193). */
    addAutoGainService() {
      const removeChannel = (engine, name) => {
        const path = `/auto_gain/channels/${name}`;
        engine.switchSignalLevel(String(engine.value(path, "session_uid")), String(engine.value(path, "channel_uid")), false);
        engine.removeNode(path);
      };
      this.addNode("/auto_gain", {
        properties: { status: "stopped", status_str: "", info: "", count_down: 0 },
        readOnly: ["status", "status_str", "info", "count_down"],
        commands: {
          // LUNA answers null whatever it did; a body it cannot read does nothing (fact 192).
          start_auto_gain: (data, engine) => {
            const body = typeof data === "object" && data !== null ? data : {};
            if (typeof body.duration === "number" && body.duration > 0) engine.autoGainDuration = Math.trunc(body.duration);
            if (body.all === true) {
              if (engine.children("/auto_gain/channels").length) engine.setValue("/auto_gain", "status", "waiting_for_signal");
              return null;
            }
            if (typeof body.session_uid !== "string" || typeof body.channel_uid !== "string") return null;
            const path = `/auto_gain/channels/${body.session_uid}.${body.channel_uid}`;
            if (!engine.has(path)) {
              engine.addNode(path, { properties: { session_uid: body.session_uid, channel_uid: body.channel_uid, signal_level_peak: 0 }, readOnly: ["session_uid", "channel_uid", "signal_level_peak"] });
              engine.switchSignalLevel(body.session_uid, body.channel_uid, true);
            }
            const supported = engine.value(`/sessions/${body.session_uid}/tracks/${body.channel_uid}`, "supports_auto_gain") === true;
            if (body.auto_start === true && supported) engine.setValue("/auto_gain", "status", "waiting_for_signal");
            return null;
          },
          stop_auto_gain: (data, engine) => {
            const body = typeof data === "object" && data !== null ? data : {};
            if (body.all === true) {
              for (const name of engine.children("/auto_gain/channels")) removeChannel(engine, name);
            } else if (typeof body.session_uid === "string" && typeof body.channel_uid === "string") {
              const name = `${body.session_uid}.${body.channel_uid}`;
              if (engine.has(`/auto_gain/channels/${name}`)) removeChannel(engine, name);
            }
            if (engine.children("/auto_gain/channels").length === 0) {
              if (engine.value("/auto_gain", "status") !== "stopped") engine.setValue("/auto_gain", "status", "stopped");
              if (engine.value("/auto_gain", "count_down") !== 0) engine.setValue("/auto_gain", "count_down", 0);
            }
            return null;
          }
        }
      });
      this.addNode("/auto_gain/channels");
    }
    /**
     * Add a MIDI device under LUNA's device (`/devices/<LUNA_DEVICE_UID>/midi`, fact 123). The
     * first call also adds LUNA's device, the `midi` folder, and the `All` and `None` entries
     * LUNA lists beside the real devices, each with an input port only. The device gets an input
     * and an output port unless `input` or `output` is false. Returns the device's uid.
     *
     * @example
     * engine.addMidiDevice('Volt 876');
     * engine.addMidiDevice('IAC Driver Bus 1', { uid: 'iac1' });
     */
    addMidiDevice(name, options = {}) {
      const folder = `/devices/${LUNA_DEVICE_UID}/midi`;
      if (!this.has(folder)) {
        if (!this.has(`/devices/${LUNA_DEVICE_UID}`)) this.addNode(`/devices/${LUNA_DEVICE_UID}`, { properties: { name: "LUNA", online: true } });
        this.addNode(folder, { properties: { type: "folder" } });
        for (const [uid2, pseudo] of [["midi_all", "All"], ["midi_none", "None"]]) this.addMidiDeviceNode(`${folder}/${uid2}`, pseudo, null, true, false);
      }
      const uid = options.uid ?? `midi_${this.children(folder).length + 1}`;
      this.addMidiDeviceNode(`${folder}/${uid}`, name, options.deviceType ?? "normal", options.input ?? true, options.output ?? true);
      return uid;
    }
    /**
     * MIDI arriving from a device, as LUNA publishes it (fact 125): one batch on the device's
     * input port `midi_events`, and the same batch on `All`'s. Like LUNA, nothing is published
     * on a port no one subscribes to by its `midi_events` path, and a `get` reads no events.
     * `device` is a uid from {@link addMidiDevice} or a device name; each message is
     * `[status, data1, data2]`, or a whole SysEx `[0xf0, ..., 0xf7]` (fact 138), stamped `timeMs`
     * (default 0) apart by `stepMs` (default 1). Returns how many ports published.
     *
     * @example
     * engine.addMidiDevice('Volt 876', { uid: 'volt' });
     * engine.receiveMidi('volt', [[0x90, 60, 100], [0x80, 60, 0], [0xf0, 0x7e, 0x7f, 0x06, 0x01, 0xf7]]);
     */
    receiveMidi(device, messages, options = {}) {
      const folder = `/devices/${LUNA_DEVICE_UID}/midi`;
      if (!this.has(folder)) throw new Error("MockEngine.receiveMidi: no MIDI devices; call addMidiDevice first");
      const uid = this.children(folder).find((d) => d === device || this.value(`${folder}/${d}`, "name") === device);
      if (!uid || !this.has(`${folder}/${uid}/input_ports/0`)) throw new Error(`MockEngine.receiveMidi: no MIDI device ${device} with an input port`);
      const start = options.timeMs ?? 0;
      const step = options.stepMs ?? 1;
      const events = messages.map((m, i) => m[0] === 240 ? [start + i * step, 240, [...m]] : [start + i * step, m[0], m[1], m[2]]);
      const all = this.children(folder).find((d) => this.value(`${folder}/${d}`, "name") === "All");
      let published = 0;
      for (const id of all && all !== uid ? [uid, all] : [uid]) {
        const port = `${folder}/${id}/input_ports/0`;
        const path = `${port}/midi_events`;
        if (![...this.ports].some((p) => p.subscribesTo(path))) continue;
        const current = this.value(port, "midi_events");
        const seq = current.seq + 1;
        this.nodes.get(port)?.properties.set("midi_events", { seq, dropped: current.dropped, events: [] });
        this.push({ path: `${path}/value`, data: { seq, dropped: current.dropped, events } }, void 0);
        published++;
      }
      return published;
    }
    /** True when `uid` is a mock MIDI device's output port uid. */
    isMidiOutputPortUid(uid) {
      const folder = `/devices/${LUNA_DEVICE_UID}/midi`;
      if (!this.has(folder)) return false;
      return this.children(folder).some((d) => this.has(`${folder}/${d}/output_ports/0`) && this.value(`${folder}/${d}/output_ports/0`, "uid") === uid);
    }
    addMidiDeviceNode(path, name, deviceType, input, output) {
      const real = deviceType !== null;
      this.addNode(path, {
        properties: {
          type: "midi-device",
          name,
          last_midi_note: [255, 255, 255],
          last_midi_control: [255, 255, 255],
          midi_device_type: deviceType,
          midi_device_mode: null,
          output_lateness: real ? 0 : null,
          midi_clock_generation_enabled: real ? false : null,
          midi_clock_generation_mode: real ? "song1" : null,
          midi_clock_generation_offset_ms: real ? 0 : null
        }
      });
      const id = path.slice(path.lastIndexOf("/") + 1);
      if (input) {
        this.addNode(`${path}/input_ports`, { properties: { type: "folder" } });
        this.addNode(`${path}/input_ports/0`, { properties: { type: "midi-input", uid: `${id}_in`, midi_events: { seq: 0, dropped: 0, events: [] } } });
      }
      if (output) {
        this.addNode(`${path}/output_ports`, { properties: { type: "folder" } });
        this.addNode(`${path}/output_ports/0`, { properties: { type: "midi-output", uid: `${id}_out` } });
      }
    }
    /**
     * Finish a record pass the way LUNA does: punch in, then on the caller's stop drop a
     * finalized take clip on the track's active playlist with a source to match (fact 75).
     *
     * @example
     * engine.onRecord(({ sessionUid, trackUid }) => engine.finishTake(sessionUid, trackUid, { startTick: 0, stopTick: Luna.WHOLE_NOTE }));
     */
    finishTake(sessionUid, trackUid, options = {}) {
      const base = `/sessions/${sessionUid}`;
      const playlist = String(this.value(`${base}/tracks/${trackUid}`, "playlist_uid"));
      const pkg = String(this.value(base, "session_package_uid"));
      const n = this.children(`${base}/playlists/${playlist}/clips`).length + 1;
      const clipUid = this.nextClipId(base, playlist, "take");
      const sourceUid = `src_${trackUid}_${clipUid}`;
      const startTick = options.startTick ?? 0;
      const stopTick = options.stopTick ?? startTick + 96e9 * 4;
      this.addSource(pkg, sourceUid, { name: `${options.name ?? "Take"}.wav`, lengthNs: (stopTick - startTick) / 96e9 * 5e8, origin: 1 });
      this.addNode(`${base}/playlists/${playlist}/clips/${clipUid}`, {
        properties: {
          uid: clipUid,
          name: options.name ?? `Take ${n}`,
          start: startTick,
          stop: stopTick,
          source_uid: sourceUid,
          source_start: 0,
          source_stop: (stopTick - startTick) / 96e9 * 5e8,
          clip_type: 0,
          gain: 0,
          bypass: false,
          render_source_uid: null,
          render_state: "none",
          midi_source_start: 0
        }
      });
      return clipUid;
    }
    /**
     * Add an empty MIDI clip to a track's current playlist, the way LUNA makes one for notes
     * drawn in place. `midiSourceStart` is the table tick at the clip's start (fact 41): 0 by
     * default. `insert_clip` cannot make one: it needs a source (fact 112). Returns the clip uid.
     *
     * @example
     * const clipUid = engine.addMidiClip('abc', 'Keys', { startTick: 0, stopTick: Luna.WHOLE_NOTE });
     */
    addMidiClip(sessionUid, trackUid, options = {}) {
      const base = `/sessions/${sessionUid}`;
      return this.addMidiClipToPlaylist(base, String(this.value(`${base}/tracks/${trackUid}`, "playlist_uid")), options);
    }
    /** @internal */
    addMidiClipToPlaylist(sessionPath, playlistUid, options) {
      const clips = `${sessionPath}/playlists/${playlistUid}/clips`;
      const clipUid = this.nextClipId(sessionPath, playlistUid, "midi");
      const start = options.startTick ?? 0;
      const stop = options.stopTick ?? start + 96e9 * 4;
      this.addNode(`${clips}/${clipUid}`, {
        properties: { uid: clipUid, name: options.name ?? "MIDI", start, stop, source_uid: "", source_start: start, source_stop: stop, clip_type: 2, gain: 0, bypass: false, render_source_uid: null, render_state: "none", midi_source_start: options.midiSourceStart ?? 0, layer: 0, mute: false }
      });
      this.addNode(`${clips}/${clipUid}/midi/table`, { properties: { row_data: EMPTY_MIDI_TABLE() } });
      return clipUid;
    }
    /**
     * @internal The bar lines either side of `tick`: the one at or before it and the one at or
     * after it, from the time signature in effect (deviced's `GetBarRangeForNoteEvents`).
     */
    barLines(sessionPath, tick) {
      const beatTicks = 96e9;
      const sigs = this.children(`${sessionPath}/time_signatures`).map((id) => this.nodes.get(`${sessionPath}/time_signatures/${id}`).properties).map((p) => ({ tick: Number(p.get("tick") ?? 0), n: Number(p.get("numerator") ?? 4), d: Number(p.get("denominator") ?? 4) })).sort((a, b) => a.tick - b.tick);
      const sig = sigs.filter((x) => x.tick <= tick).at(-1) ?? sigs[0] ?? { tick: 0, n: 4, d: 4 };
      const bar = beatTicks * 4 / sig.d * sig.n;
      const floor = sig.tick + Math.floor((tick - sig.tick) / bar) * bar;
      return { floor, ceil: floor === tick ? tick : floor + bar };
    }
    /**
     * Put a chord on a session's Chord ruler, as a user typing one in LUNA would: it replaces
     * any chord at `tick`, and `â™­`/`â™¯` are stored as `b`/`#` (fact 100). Returns the rowid.
     *
     * @example engine.addChord('abc', 0, 'Am7');
     */
    addChord(sessionUid, tick, name) {
      const base = `/sessions/${sessionUid}/chords`;
      const existing = this.chordAt(sessionUid, tick);
      if (existing !== void 0) this.removeNode(`${base}/${existing}`);
      const rowid = this.nextRow();
      const stored = normalizeChordName(name);
      const chord = this.chordStructure ? mockChordJson(stored) : void 0;
      this.addNode(`${base}/${rowid}`, { properties: { rowid, location: tick, name: stored, ...chord === void 0 ? {} : { chord } }, readOnly: ["chord"] });
      return rowid;
    }
    /**
     * @internal Rename a chord as `set_chord` and a `set` of its `name` do: `â™­`/`â™¯` stored as
     * `b`/`#` (fact 100), and from 3.1.3 its `chord` rewritten with it (fact 263).
     */
    renameChord(path, name) {
      const stored = normalizeChordName(name);
      if (this.chordStructure) {
        const chord = mockChordJson(stored);
        if (chord === void 0) this.nodes.get(path)?.properties.delete("chord");
        else this.setValue(path, "chord", chord);
      }
      this.setValue(path, "name", stored);
      return stored;
    }
    /** @internal The rowid of the chord at `tick`, if any. */
    chordAt(sessionUid, tick) {
      const base = `/sessions/${sessionUid}/chords`;
      return this.children(base).find((row) => this.value(`${base}/${row}`, "location") === tick);
    }
    /**
     * Add a bus. `busType` is `aux`, `master` or `cue_0`..`cue_3`; cue buses have only a main
     * output (fact 83). Orders after everything already in the session.
     */
    addBus(sessionUid, id, options = {}) {
      const base = `/sessions/${sessionUid}`;
      const busType = options.busType ?? "aux";
      const stereo = (options.stemFormat ?? "stereo") === "stereo";
      const order = this.channelIds(sessionUid).length + 1;
      this.addChannel(
        `${base}/buses/${id}`,
        { uid: id, name: options.name ?? id, bus_type: busType, order, stem_format: options.stemFormat ?? "stereo", color: options.color ?? 4282400832, folder_mode: "none", folder_uid: null, automation_mode: "read", frozen: false, enabled: true, comments: "", preset_uid: null, preset_name: null, name_modified: false },
        stereo,
        !busType.startsWith("cue_")
      );
      this.addControl(`${base}/buses/${id}/controls/solo_safe`, "solo_safe", { discrete: true, value: 0, real: false, str: "false", automatable: false });
      if (!busType.startsWith("cue_")) this.routeCues(sessionUid, `${base}/buses/${id}`);
    }
    /** @internal True when `id` is a bus of the session whose folder_mode is not none (fact 136). */
    isFolder(sessionUid, id) {
      const mode = this.value(`/sessions/${sessionUid}/buses/${id}`, "folder_mode");
      return typeof mode === "string" && mode !== "none";
    }
    /** @internal The folder a track or bus is in, or null at the session root. */
    folderOf(sessionUid, id) {
      const base = `/sessions/${sessionUid}`;
      const path = this.has(`${base}/tracks/${id}`) ? `${base}/tracks/${id}` : `${base}/buses/${id}`;
      return this.value(path, "folder_uid") ?? null;
    }
    /**
     * @internal Put tracks and buses in `folder` (null: the session root), as LUNA's
     * `move_to_folder` does (fact 136): set each one's `folder_uid` and reroute the main outputs
     * of it and everything inside it. The order is not modelled.
     */
    moveToFolder(sessionUid, ids, folder, before) {
      const base = `/sessions/${sessionUid}`;
      const topLevel = ids.filter((id) => {
        for (let f = this.folderOf(sessionUid, id); f; f = this.folderOf(sessionUid, f)) if (ids.includes(f)) return false;
        return true;
      });
      const moved = this.withSubtrees(sessionUid, topLevel);
      for (const id of topLevel) {
        const path = this.has(`${base}/tracks/${id}`) ? `${base}/tracks/${id}` : `${base}/buses/${id}`;
        this.setValue(path, "folder_uid", folder);
      }
      this.renumber(sessionUid, this.spliceAfter(sessionUid, moved, before ?? folder));
      this.rerouteFolderSubtree(sessionUid, topLevel);
    }
    /** @internal Every track and bus of the session, sorted by `order` (fact 137). */
    channelIds(sessionUid) {
      const base = `/sessions/${sessionUid}`;
      const rows = [...this.children(`${base}/tracks`).map((id) => [id, `${base}/tracks/${id}`]), ...this.children(`${base}/buses`).map((id) => [id, `${base}/buses/${id}`])];
      return rows.map(([id, path]) => [id, Number(this.value(path, "order") ?? 0)]).sort((a, b) => a[1] - b[1]).map(([id]) => id);
    }
    /** `ids` in the order given, each folder followed by everything inside it in current order. */
    withSubtrees(sessionUid, ids) {
      const flat = this.channelIds(sessionUid);
      const out = [];
      const add = (id) => {
        if (out.includes(id)) return;
        out.push(id);
        if (this.isFolder(sessionUid, id)) {
          for (const child of flat) if (this.folderOf(sessionUid, child) === id) add(child);
        }
      };
      for (const id of ids) add(id);
      return out;
    }
    /** The current order without `moved`, with `moved` put back after `anchor` (null: the front). */
    spliceAfter(sessionUid, moved, anchor) {
      const rest = this.channelIds(sessionUid).filter((id) => !moved.includes(id));
      const at = anchor === null ? 0 : rest.indexOf(anchor) + 1;
      if (anchor !== null && at === 0) return [...rest, ...moved];
      return [...rest.slice(0, at), ...moved, ...rest.slice(at)];
    }
    /**
     * @internal Write `order` as 1..N from `flat`, re-serialized depth-first so each folder is
     * followed at once by everything inside it, siblings keeping their order in `flat` (fact 137).
     */
    renumber(sessionUid, flat = this.channelIds(sessionUid)) {
      const base = `/sessions/${sessionUid}`;
      const byParent = /* @__PURE__ */ new Map();
      for (const id of flat) {
        const parent = this.folderOf(sessionUid, id);
        byParent.set(parent, [...byParent.get(parent) ?? [], id]);
      }
      const out = [];
      const walk = (parent) => {
        for (const id of byParent.get(parent) ?? []) {
          if (out.includes(id)) continue;
          out.push(id);
          walk(id);
        }
      };
      walk(null);
      for (const id of flat) if (!out.includes(id)) out.push(id);
      out.forEach((id, i) => {
        const path = this.has(`${base}/tracks/${id}`) ? `${base}/tracks/${id}` : `${base}/buses/${id}`;
        if (this.value(path, "order") !== i + 1) this.setValue(path, "order", i + 1);
      });
    }
    /**
     * @internal LUNA's `change_order` (fact 137): move `ids` (folders with everything inside
     * them) to just after `anchor`, or the front for null, then renumber. Which folder each one
     * is in never changes, so the anchor only picks a place among its siblings.
     */
    changeOrder(sessionUid, ids, anchor) {
      this.renumber(sessionUid, this.spliceAfter(sessionUid, this.withSubtrees(sessionUid, ids), anchor));
    }
    /**
     * @internal `set_folder_mode` (fact 136): `none` moves the bus's direct children to the
     * session root; any change reroutes everything inside it.
     */
    setFolderMode(sessionUid, busUid, mode) {
      const base = `/sessions/${sessionUid}`;
      const children = this.folderChildren(sessionUid, busUid);
      this.setValue(`${base}/buses/${busUid}`, "folder_mode", mode);
      if (mode === "none") {
        for (const id of children) this.setValue(this.has(`${base}/tracks/${id}`) ? `${base}/tracks/${id}` : `${base}/buses/${id}`, "folder_uid", null);
        this.renumber(sessionUid);
      }
      this.rerouteFolderSubtree(sessionUid, children);
    }
    folderChildren(sessionUid, folder) {
      const base = `/sessions/${sessionUid}`;
      return [...this.children(`${base}/tracks`), ...this.children(`${base}/buses`)].filter((id) => this.folderOf(sessionUid, id) === folder);
    }
    /**
     * Route the main output of each of `ids`, and of everything inside them, to the nearest
     * summing folder it is in (a container folder passes through), else the master (fact 136).
     */
    /** @internal */
    rerouteFolderSubtree(sessionUid, ids) {
      const base = `/sessions/${sessionUid}`;
      const master = this.children(`${base}/buses`).find((b) => this.value(`${base}/buses/${b}`, "bus_type") === "master");
      for (const id of ids) {
        let target = this.folderOf(sessionUid, id);
        while (target && this.value(`${base}/buses/${target}`, "folder_mode") !== "summing") target = this.folderOf(sessionUid, target);
        target ??= master;
        const main = `${this.has(`${base}/tracks/${id}`) ? `${base}/tracks/${id}` : `${base}/buses/${id}`}/outputs/main`;
        if (target && this.has(main)) {
          for (const object of this.children(`${main}/assignment_objects`)) this.removeNode(`${main}/assignment_objects/${object}`);
          this.setValue(main, "assignments", []);
          this.addAssignment(main, target, `${base}/buses/${target}`);
        }
        this.rerouteFolderSubtree(sessionUid, this.folderChildren(sessionUid, id));
      }
    }
    /** LUNA routes a new channel's cue outputs to CUE 1-4 (fact 83). */
    routeCues(sessionUid, channel) {
      const base = `/sessions/${sessionUid}`;
      for (const bus of this.children(`${base}/buses`)) {
        const busType = String(this.value(`${base}/buses/${bus}`, "bus_type") ?? "");
        const out = `${channel}/outputs/${busType}`;
        if (busType.startsWith("cue_") && this.has(out)) this.addAssignment(out, bus, `${base}/buses/${bus}`);
      }
    }
    /**
     * The standard strip: `controls/solo`, a main output, and (unless `slots` is false) eight
     * sends and four cue outputs. Pan is `pan` on a mono channel and `pan_left`/`pan_right` on
     * a stereo one, on the main output and on every send alike (fact 84).
     */
    addChannel(path, properties, stereo, slots = true) {
      const pans = stereo ? ["pan_left", "pan_right"] : ["pan"];
      this.addNode(path, { properties, readOnly: ["uid", "order", "track_type", "bus_type", "io_type", "folder_uid", "playlist_uid", "input_monitor_state"] });
      this.addNode(`${path}/controls`);
      this.addControl(`${path}/controls/solo`, "solo", { discrete: true, value: 0, real: false, str: "false", automatable: false });
      const outputs = ["main", ...slots ? [...Array.from({ length: 8 }, (_, i) => `send_${i}`), ...Array.from({ length: 4 }, (_, i) => `cue_${i}`)] : []];
      for (const out of outputs) {
        const main = out === "main";
        this.addNode(`${path}/outputs/${out}`, { properties: { uid: `${path}_${out}`, output_type: out, bus_uid: null, assignments: main ? [{ value: "out12", name: "OUTPUT 1-2", stem_format: "stereo" }] : [] } });
        this.addNode(`${path}/outputs/${out}/controls`);
        this.addNode(`${path}/outputs/${out}/assignment_objects`);
        const names = main ? ["gain", ...pans, "mute", "gain_trim"] : ["gain", ...pans, "mute", "pre_fader", "enabled", "gain_trim"];
        for (const name of names) {
          const isSwitch = name === "mute" || name === "pre_fader" || name === "enabled";
          const isPan = name.startsWith("pan");
          this.addControl(`${path}/outputs/${out}/controls/${name}`, name, isSwitch ? { discrete: true, value: 0, real: false, str: "false", automatable: true } : { discrete: false, value: 0, real: 0, str: isPan ? "C" : "0.0", automatable: true, normalized: isPan ? 0.5 : FADER_ZERO });
        }
        this.addNode(`${path}/outputs/${out}/meters/level`, { properties: { type: "meter", name: "Level", enabled: true, num_streams: stereo ? 2 : 1, level: stereo ? [0, 0] : [0], peak: stereo ? [0, 0] : [0], clip: stereo ? [0, 0] : [0] } });
      }
      this.addNode(`${path}/effects`);
      const effects = Array.from({ length: 8 }, (_, i) => `effect_${i}`);
      const midi = properties["track_type"] === "instrument" || properties["track_type"] === "multi_output";
      const slotNames = midi ? ["midi_0", "instrument", "tape", "console", "reserved_0", ...effects, "sidechain_filter"] : ["tape", "console", "reserved_0", ...effects, "sidechain_filter", ...Array.from({ length: 4 }, (_, i) => `record_fx_${i}`)];
      for (const slot of slotNames) {
        this.addNode(`${path}/effects/${slot}`, {
          properties: { uid: `${path}_${slot}`, insert_type: slot, plugin_id: null, plugin_name: null, external_sdk_instance_id: null, bypass_control: null, bypass_control_active_low: null, enabled: true, plugin_power: true, preset_name: null, preset_uid: null, preset_uid_dirty: false, frozen: false, sidechain_allowed: false, sidechain_in_use: false, plugin_error: null, plugin_license_error: null },
          readOnly: ["uid", "insert_type", "plugin_id", "plugin_name"]
        });
        this.addNode(`${path}/effects/${slot}/controls`);
        this.addNode(`${path}/effects/${slot}/commands`, { commands: { preset_browser_increment: () => null, preset_browser_decrement: () => null, preset_browser_toggle: () => null } });
      }
    }
    /** @internal */
    addControl(path, controlType, o) {
      this.addNode(path, {
        properties: {
          uid: `ctl_${path.replaceAll("/", "_")}`,
          name: controlType,
          control_type: controlType,
          value: o.value,
          real_value: o.real,
          normalized_value: o.normalized ?? o.value,
          string_value: o.str,
          automatable: o.automatable,
          discrete: o.discrete,
          num_steps: o.discrete ? 2 : 0,
          initialized: true,
          touch_count: 0,
          real_values: o.discrete ? [false, true] : [],
          string_values: o.discrete ? ["false", "true"] : [],
          taper: null
        },
        readOnly: ["uid", "control_type", "automatable", "discrete", "num_steps"],
        commands: {
          set_touch: (data, engine, nodePath) => {
            const touching = Boolean(data?.touch);
            engine.touches.push(`${nodePath}:${touching ? "on" : "off"}`);
            const count = Number(engine.value(nodePath, "touch_count") ?? 0) + (touching ? 1 : -1);
            if (count < 0) throw new UAError("uasrv.invalid_value", "set_touch: control is not touched", { cmd: "post", path: `${nodePath}/set_touch` });
            engine.setValue(nodePath, "touch_count", count);
            if (touching && count === 1) engine.touchBegan(nodePath);
            if (!touching && count === 0) engine.touchReleased(nodePath);
            return null;
          },
          // The control's default is the value it was created with; LUNA answers the default
          // real value (fact 92).
          set_control_default_value: (_data, engine, nodePath) => {
            const defaults = { value: o.value, real_value: o.real, normalized_value: o.normalized ?? o.value, string_value: o.str };
            for (const [prop, v] of Object.entries(defaults)) if (engine.value(nodePath, prop) !== v) engine.setValue(nodePath, prop, v);
            return o.real;
          }
        }
      });
      this.addNode(`${path}/automation`);
    }
    /**
     * A small ready-made engine: one focused session, `Demo`, with four audio tracks. What a
     * page gets from `?engine=mock` when it defines no `LunaMockSetup`.
     *
     * @example
     * const engine = Luna.MockEngine.demo();
     * const luna = await Luna.connect({ port_: engine.port() });
     */
    static demo(options = {}) {
      const engine = new _MockEngine(options);
      engine.addSession("demo", { name: "Demo", tracks: ["Vocal", "Guitar", "Bass", "Drums"] });
      return engine;
    }
    /**
     * @internal Run an engine-side change after the reply and the pushes already queued, the
     * way LUNA's mixer reports a plugin load after `set_inserts` answers. {@link settled}
     * waits for it.
     */
    afterReply(change) {
      this.pendingDeliveries++;
      setTimeout(() => {
        setTimeout(() => {
          try {
            change();
          } finally {
            this.pendingDeliveries--;
            this.maybeSettled();
          }
        }, 0);
      }, 0);
    }
    /** Resolves once every queued push has been delivered. */
    settled() {
      if (this.pendingDeliveries === 0) return Promise.resolve();
      return new Promise((resolve) => this.settleWaiters.push(resolve));
    }
    // ---------------------------------------------------------------------------------------
    // Request handling (called by MockPort)
    // ---------------------------------------------------------------------------------------
    /** @internal */
    handle(from, verb, rawPath, data) {
      this.requests.push({ verb, path: rawPath, data });
      const path = normalize(rawPath);
      const params = parseQuery(rawPath);
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const fault = this.faults.get(path);
          if (fault && fault.remaining > 0) {
            fault.remaining--;
            if (fault.remaining === 0) this.faults.delete(path);
            reject(new UAError(fault.code, `${verb} ${rawPath}: ${fault.code}`, { cmd: verb, path }));
            return;
          }
          try {
            resolve(this.execute(from, verb, path, params, data));
          } catch (err) {
            reject(err);
          }
        }, 0);
      });
    }
    execute(from, verb, path, params, data) {
      switch (verb) {
        case "get":
          return this.get(path, params);
        case "set":
          if (this.ignoresBareWhole(path, data)) return null;
          return this.set(from, path, data instanceof FloatLiteral ? data.value : data, params);
        case "post":
          return this.post(path, data);
        case "subscribe":
        case "unsubscribe":
          return null;
      }
    }
    get(path, params) {
      if (path === "/ping") return null;
      if (path.endsWith("/file/data") && path.includes("/analysis/")) {
        const kind = splitPath(splitPath(splitPath(path).node).node).name;
        if (kind === "overview" || kind === "overview_coarse") return { value: this.overviewPage(path, params) };
        return { value: this.analysisPage(path, params) };
      }
      const node = this.nodes.get(path);
      if (node) return this.describe(path, node, params, params["recursive"] === "1" ? Infinity : Number(params["levels"] ?? 1));
      const { node: nodePath, name } = splitPath(path);
      const owner = this.nodes.get(nodePath);
      if (owner && owner.properties.has(name)) {
        const value = owner.properties.get(name);
        return params["flatvalue"] === "1" ? value : { value };
      }
      if (name === "value") {
        const inner = splitPath(nodePath);
        const holder = this.nodes.get(inner.node);
        if (holder && holder.properties.has(inner.name)) return holder.properties.get(inner.name);
      }
      return {};
    }
    /**
     * A bounded page of overview pairs, generated rather than stored: `count` int16 min/max
     * pairs per channel, clamped to what the analysis holds. A request past the end answers an
     * empty page, as LUNA's does.
     */
    overviewPage(path, params) {
      const holder = this.nodes.get(splitPath(path).node);
      const info = holder?.properties.get("data");
      if (!info) return void 0;
      const total = info.count ?? 0;
      const channels = info.channels ?? 1;
      const index = Math.max(0, Number(params["index"] ?? 0));
      const want = Math.max(0, Number(params["count"] ?? 1024));
      const n = Math.max(0, Math.min(want, total - index));
      const data = [];
      for (let c = 0; c < channels; c++) {
        const min = [];
        const max = [];
        for (let i = 0; i < n; i++) {
          const amp = Math.round(16384 * Math.abs(Math.sin((index + i) / 32 + c)));
          min.push(-amp);
          max.push(amp);
        }
        data.push({ min, max });
      }
      return { count: n, data };
    }
    describe(path, node, params, levels) {
      const out = {};
      const flat = params["flatvalue"] === "1";
      const filter = params["propfilter"] ? new Set(params["propfilter"].split(",")) : void 0;
      if (params["properties"] !== "0" && node.properties.size > 0) {
        const properties = {};
        for (const [name, value] of node.properties) {
          if (filter && !filter.has(name)) continue;
          properties[name] = flat ? value : { value };
        }
        if (Object.keys(properties).length > 0) out["properties"] = properties;
      }
      if (params["children"] !== "0" && node.children.length > 0) {
        out["children"] = node.children.map((name) => {
          const entry = { path: name };
          if (levels > 1) {
            const child = this.nodes.get(`${path === "/" ? "" : path}/${name}`);
            if (child) Object.assign(entry, this.describe(`${path === "/" ? "" : path}/${name}`, child, params, levels - 1));
          }
          return entry;
        });
      }
      if (params["commands"] !== "0" && node.commands.size > 0) out["commands"] = [...node.commands.keys()].map((name) => ({ path: name }));
      return out;
    }
    /**
     * A plugin parameter's `real_value` wants a float literal (fact 142): a bare whole number is
     * refused with `uasrv.invalid_value`. (LUNA ignores one sent to `value`.) The mock sees
     * payload objects, so a `FloatLiteral` stands for the literal and a plain integer for the bare
     * token. Throws for a write to refuse.
     */
    ignoresBareWhole(path, data) {
      if (typeof data !== "number" || !Number.isInteger(data)) return false;
      const { node: nodePath, name } = splitPath(path);
      if (name !== "real_value") return false;
      if (!/\/effects\/[^/]+\/controls\/[^/]+$/.test(nodePath)) return false;
      const node = this.nodes.get(nodePath);
      if (node?.properties.get("control_type") !== "parameter" || node.properties.get("discrete") !== false) return false;
      throw new UAError("uasrv.invalid_value", `set ${path}: uasrv.invalid_value`, { cmd: "set", path });
    }
    set(from, path, data, params = {}) {
      if (this.nodes.has(path)) {
        throw new UAError("uasrv.invalid_property", `set ${path}: uasrv.invalid_property`, { cmd: "set", path });
      }
      let { node: nodePath, name } = splitPath(path);
      if (name === "value" && !this.nodes.get(nodePath)?.properties.has("value")) ({ node: nodePath, name } = splitPath(nodePath));
      const pref = /^\/preferences\/([^/]+)$/.exec(nodePath);
      if (pref && this.nodes.has(nodePath)) {
        const file = this.preferenceFiles.get(pref[1]) ?? {};
        file[name] = data;
        this.preferenceFiles.set(pref[1], file);
      }
      const node = this.nodes.get(nodePath);
      if (!node || !node.properties.has(name)) {
        throw new UAError("uasrv.invalid_object", `set ${path}: uasrv.invalid_object`, { cmd: "set", path });
      }
      if (node.readOnly.has(name)) throw new UAError("uasrv.read_only", `set ${path}: uasrv.read_only`, { cmd: "set", path });
      if ((name === "width" || name === "height") && /^\/gui\/add_ons\/[^/]+\/instances\/[^/]+$/.test(nodePath)) {
        this.resizeAddOnInstance(nodePath, name, data, path);
        return null;
      }
      if (name === "solo_mode" && /^\/sessions\/[^/]+$/.test(nodePath) && data !== "latching" && data !== "exclusive") {
        throw new UAError("uasrv.invalid_value", `set ${path}: uasrv.invalid_value`, { cmd: "set", path });
      }
      if (/^\/sessions\/[^/]+\/contexts\/[^/]+$/.test(nodePath) && (name === "grid" && !MOCK_GRIDS.has(String(data)) || name === "grid_modifier" && !MOCK_GRID_MODIFIERS.has(String(data)))) {
        throw new UAError("uasrv.invalid_value", `set ${path}: uasrv.invalid_value`, { cmd: "set", path });
      }
      const isTrack = /^\/sessions\/[^/]+\/tracks\/[^/]+$/.test(nodePath);
      if (isTrack && name === "input_monitor" && data === true && this.value("/preferences", "record_mute") === true) {
        throw new UAError("uasrv.invalid_value", `set ${path}: uasrv.invalid_value`, { cmd: "set", path });
      }
      if (node.properties.get("control_type") !== void 0 && CONTROL_VIEWS.has(name)) {
        this.writeControl(nodePath, node, name, data, from);
        return null;
      }
      if (isTrack && name === "name" && params["name_modified"] === "true") this.setValue(nodePath, "name_modified", true);
      if (name === "name" && typeof data === "string" && /^\/sessions\/[^/]+\/chords\/[^/]+$/.test(nodePath)) {
        this.renameChord(nodePath, data);
        return null;
      }
      if (name === "gain" && typeof data === "number" && /\/playlists\/[^/]+\/clips\/[^/]+$/.test(nodePath)) data = clampClipGain(data);
      if (data === null && NULL_STRING_SELECTION.has(name) && /^\/sessions\/[^/]+\/contexts\/[^/]+$/.test(nodePath)) data = "null";
      const stopping = name === "playing" && data !== true && node.properties.get("playing") === true && /^\/sessions\/[^/]+$/.test(nodePath);
      const stopTick = stopping ? this.stopTickOf(node) : 0;
      node.properties.set(name, data);
      this.push({ path: `${nodePath}/${name}/value`, data }, from);
      if (stopping) this.afterStop(nodePath, stopTick);
      const ctxOf = /^(\/sessions\/[^/]+)\/contexts\/[^/]+$/.exec(nodePath);
      if (name === "selection_grouping" && ctxOf) {
        for (const c of this.children(`${ctxOf[1]}/contexts`)) {
          const other = `${ctxOf[1]}/contexts/${c}`;
          if (other !== nodePath && this.nodes.get(other)?.properties.has(name) && this.value(other, name) !== data) this.setValue(other, name, data);
        }
      }
      this.clipChanged(nodePath);
      if (name === "enable_compiled_clips" && /^\/sessions\/[^/]+\/playlists\/[^/]+$/.test(nodePath)) this.compilePlaylist(nodePath);
      if (name === "record_enabled" && /^\/sessions\/[^/]+$/.test(nodePath)) this.runRecord(nodePath, data === true || data === 1);
      this.transportChanged(nodePath, name);
      if (name === "play_start" && /^\/sessions\/[^/]+$/.test(nodePath) && node.properties.get("playing") !== true) this.setValue(nodePath, "location", this.locationAt(nodePath, Number(data)));
      if (isTrack && name === "input_monitor") this.setValue(nodePath, "input_monitor_state", data === true);
      if (isTrack && name === "input_node_uid") this.routingChanged(nodePath);
      if (name.endsWith("_analysis_enabled") && /^\/devices\/[^/]+\/inputs\/[^/]+$/.test(nodePath)) this.analysisSwitched(nodePath, name);
      return null;
    }
    /**
     * A client write to one view of a control (fact 97): re-derive the other three and push
     * them to every port â€” the writer too, since they are derived (fact 6); only the written
     * view itself is withheld from the writer. A switch snaps to a step of its
     * `real_values`/`string_values`; a continuous control goes through the mock's stand-in
     * fader taper (see {@link faderTaper}); a plugin `parameter`'s `value` tracks its
     * normalized view, since plugin units are plugin-specific (fact 85).
     */
    writeControl(nodePath, node, written, data, from) {
      const p = node.properties;
      const views = {};
      if (p.get("discrete") === true) {
        const reals = p.get("real_values") ?? [false, true];
        const strings = p.get("string_values") ?? ["false", "true"];
        const steps = Math.max(reals.length, 2);
        const index = Math.max(
          0,
          Math.min(
            steps - 1,
            written === "real_value" ? reals.includes(data) ? reals.indexOf(data) : data ? 1 : 0 : written === "string_value" ? Math.max(0, strings.indexOf(String(data))) : written === "normalized_value" ? Math.round(Number(data) * (steps - 1)) : Math.round(Number(data))
          )
        );
        views["value"] = index;
        views["real_value"] = reals[index] ?? index;
        views["normalized_value"] = index / (steps - 1);
        views["string_value"] = strings[index] ?? String(index);
      } else {
        const pan = String(p.get("control_type") ?? "").startsWith("pan");
        const parameter = p.get("control_type") === "parameter";
        const real = written === "real_value" ? Number(data) : written === "string_value" ? pan ? parsePan(String(data)) : Number(data) || 0 : written === "normalized_value" || parameter ? pan ? Number(data) * 200 - 100 : faderTaper(p).toDb(Number(data)) : Number(data);
        const normalized = written === "normalized_value" || parameter && written === "value" ? Number(data) : pan ? Math.min(1, Math.max(0, (real + 100) / 200)) : faderTaper(p).toNormalized(real);
        views["real_value"] = real;
        views["normalized_value"] = normalized;
        views["string_value"] = pan ? formatPan(real) : real.toFixed(1);
        views["value"] = parameter ? normalized : real;
      }
      views[written] = data;
      for (const [prop, value] of Object.entries(views)) {
        p.set(prop, value);
        this.push({ path: `${nodePath}/${prop}/value`, data: value }, prop === written ? from : void 0);
      }
    }
    /**
     * LUNA's stop bookkeeping (`Sesn_Session::CheckPlayFromStopLocation`, fact 272), run
     * `stopSettleMs` after a stop: with `play_from_stop_location` on, the play start moves to
     * where playback stopped (and the loop marks with it when they are equal, or to the loop start
     * when it stopped at the loop end); off, the current play start is written again. Either way
     * `play_start` is pushed. {@link settled} waits for it.
     */
    /** Where a playing session's node is about to stop: its live location. */
    stopTickOf(node) {
      return Number(node.properties.get("location")?.tick ?? node.properties.get("play_start") ?? 0);
    }
    afterStop(sessionPath, stopTick) {
      this.pendingDeliveries++;
      const timer = setTimeout(() => {
        try {
          if (!this.has(sessionPath) || this.value(sessionPath, "playing") === true) return;
          const playStart = Number(this.value(sessionPath, "play_start") ?? 0);
          if (this.value("/preferences", "play_from_stop_location") !== true) {
            this.setValue(sessionPath, "play_start", playStart);
            return;
          }
          const loopStart = Number(this.value(sessionPath, "loop_start") ?? 0);
          const loopStop = Number(this.value(sessionPath, "loop_stop") ?? 0);
          if (loopStart === loopStop) {
            this.setValue(sessionPath, "play_start", stopTick);
            this.setValue(sessionPath, "loop_start", stopTick);
            this.setValue(sessionPath, "loop_stop", stopTick);
          } else {
            this.setValue(sessionPath, "play_start", stopTick >= loopStop - 1 ? loopStart : stopTick);
          }
        } finally {
          this.pendingDeliveries--;
          this.maybeSettled();
        }
      }, this.stopSettleMs);
      timer.unref?.();
    }
    /**
     * Model LUNA's record pass (fact 75): arming the session rolls the transport and punches in
     * once any count-in is over; disarming finalizes a take on every armed track, but only when
     * the punch point lay inside the loop marks â€” outside them LUNA rolls and captures nothing.
     */
    runRecord(sessionPath, armed) {
      const uid = sessionPath.slice("/sessions/".length);
      if (armed) {
        this.setValue(sessionPath, "playing", true);
        this.setValue(sessionPath, "punched_in", true);
        const armedTracks2 = this.children(`${sessionPath}/tracks`).filter((t) => this.value(`${sessionPath}/tracks/${t}`, "record_enabled") === true);
        this.recording.set(uid, armedTracks2);
        this.punchedAt.set(uid, Date.now());
        const punchAt2 = Number(this.value(sessionPath, "play_start") ?? 0);
        for (const track of armedTracks2) this.startRecordTake(sessionPath, track, punchAt2);
        return;
      }
      const armedTracks = this.recording.get(uid) ?? [];
      this.recording.delete(uid);
      const punchedAt = this.punchedAt.get(uid) ?? Date.now();
      this.punchedAt.delete(uid);
      const progress = new Map(armedTracks.map((t) => [t, Number(this.value(`${sessionPath}/record/clips/${t}/rec_${t}`, "stop") ?? 0)]));
      for (const track of armedTracks) {
        const sourceUid = this.value(`${sessionPath}/record/clips/${track}/rec_${track}`, "source_uid");
        this.removeNode(`${sessionPath}/record/clips/${track}`);
        if (typeof sourceUid === "string") this.removeNode(`${sessionPath}/record/audio/${sourceUid}`);
      }
      const punchAt = Number(this.value(sessionPath, "play_start") ?? 0);
      const loopStart = Number(this.value(sessionPath, "loop_start") ?? 0);
      const loopStop = Number(this.value(sessionPath, "loop_stop") ?? 0);
      this.setValue(sessionPath, "punched_in", false);
      this.setValue(sessionPath, "playing", false);
      if (!(punchAt >= loopStart && punchAt < loopStop)) return;
      const elapsed = Math.max(0, (Date.now() - punchedAt) / 1e3);
      const end = Math.min(this.tickAfter(sessionPath, punchAt, elapsed), loopStop);
      for (const track of armedTracks) {
        const stopTick = Math.max(Math.min(progress.get(track) ?? 0, loopStop), end, punchAt + 1);
        this.finishTake(uid, track, { startTick: punchAt, stopTick: Math.round(stopTick) });
      }
    }
    /** @internal Tracks armed when each session's record pass began. */
    recording = /* @__PURE__ */ new Map();
    /**
     * Publish a take in progress the way LUNA does while punched in (fact 149):
     * `record/clips/<track>/<take>` with a `stop` that grows, and on an audio track the file being
     * written under `record/audio/<source>` with an overview that grows with it; a MIDI-capable
     * track's take gets a `midi` folder instead.
     */
    startRecordTake(sessionPath, track, punchAt) {
      const trackType = this.value(`${sessionPath}/tracks/${track}`, "track_type");
      const midi = trackType === "instrument" || trackType === "midi_matrix";
      const takePath = `${sessionPath}/record/clips/${track}/rec_${track}`;
      const sourceUid = midi ? void 0 : `recsrc_${track}`;
      this.addNode(takePath, {
        properties: {
          type: "track_record_clip",
          track_uid: track,
          session_uid: sessionPath.slice("/sessions/".length),
          input_node_uid: String(this.value(`${sessionPath}/tracks/${track}`, "input_node_uid") ?? ""),
          start: punchAt,
          stop: punchAt,
          length: 0,
          ...sourceUid ? { source_uid: sourceUid, source_start: 0, source_stop: 0 } : {}
        }
      });
      if (midi) {
        this.addNode(`${takePath}/midi`);
        return;
      }
      const filePath = `${sessionPath}/record/audio/${sourceUid}`;
      const stereo = this.value(`${sessionPath}/tracks/${track}`, "stem_format") === "stereo";
      this.addNode(filePath, { properties: { uid: sourceUid, stem_format: stereo ? "stereo" : "mono", sample_rate: 48e3, length: 0 } });
      for (const kind of ["overview", "overview_coarse"]) {
        this.addNode(`${filePath}/analysis/${kind}`, { properties: { count: 0, md5: null } });
        this.addNode(`${filePath}/analysis/${kind}/file`, { properties: { data: { count: 0, channels: stereo ? 2 : 1 } } });
      }
    }
    /**
     * Move every take in progress in a session on to `stopTick`, as LUNA does while recording:
     * `stop` and `length` grow, and an audio take's `source_stop`, file length and overview grow
     * with them (fact 149). The mock runs at 120 BPM: a beat is 0.5 s.
     *
     * @example
     * await session.transport.recordEnabled.set(true);
     * engine.recordProgress('abc', Luna.WHOLE_NOTE);
     */
    recordProgress(sessionUid, stopTick) {
      const sessionPath = `/sessions/${sessionUid}`;
      for (const track of this.recording.get(sessionUid) ?? []) {
        const takePath = `${sessionPath}/record/clips/${track}/rec_${track}`;
        if (!this.nodes.has(takePath)) continue;
        const start = Number(this.value(takePath, "start") ?? 0);
        const ns = Math.max(0, (stopTick - start) / 96e9 * 5e8);
        this.setValue(takePath, "stop", stopTick);
        this.setValue(takePath, "length", ns);
        const sourceUid = this.value(takePath, "source_uid");
        if (typeof sourceUid !== "string") continue;
        this.setValue(takePath, "source_stop", ns);
        const filePath = `${sessionPath}/record/audio/${sourceUid}`;
        this.setValue(filePath, "length", ns);
        for (const [kind, pairNs2] of [
          ["overview", 125e9 / 48e3],
          ["overview_coarse", 125e9 / 48e3 * 12]
        ]) {
          const count = Math.floor(ns / pairNs2);
          const file = `${filePath}/analysis/${kind}/file`;
          const data = this.value(file, "data");
          this.setValue(file, "data", { count, channels: data?.channels ?? 1 });
          this.setValue(`${filePath}/analysis/${kind}`, "count", count);
        }
      }
    }
    /**
     * Record MIDI messages into the take in progress on a track, as LUNA publishes them while
     * recording: one `midi/<rowid>` node each, its `tick` a session tick (fact 149). Returns the
     * row ids.
     *
     * @example
     * engine.recordMidi('abc', 'keys', [
     *   { tick: 0, status: 0x90, data1: 60, data2: 100 },
     *   { tick: Luna.QUARTER_NOTE, status: 0x80, data1: 60, data2: 0 },
     * ]);
     */
    recordMidi(sessionUid, trackUid, events) {
      const folder = `/sessions/${sessionUid}/record/clips/${trackUid}/rec_${trackUid}/midi`;
      if (!this.nodes.has(folder)) throw new Error(`MockEngine: no MIDI take recording on ${trackUid}`);
      const ids = [];
      for (const e of events) {
        const rowid = ++this.recordRowId;
        const packed = (e.status & 255) << 16 | (e.data1 & 127) << 8 | (e.data2 ?? 0) & 127;
        this.addNode(`${folder}/${rowid}`, { properties: { tick: e.tick, midi_data: packed, rowid } });
        ids.push(rowid);
      }
      return ids;
    }
    recordRowId = 0;
    post(path, data) {
      const { node: nodePath, name } = splitPath(path);
      const node = this.nodes.get(nodePath);
      const handler = node?.commands.get(name);
      if (!node || !handler) throw new UAError("uasrv.invalid_object", `post ${path}: uasrv.invalid_object`, { cmd: "post", path });
      const result = handler(data, this, nodePath);
      return result === void 0 ? null : result;
    }
    static CONTROL_VIEWS = ["value", "real_value", "normalized_value", "string_value"];
    controlViews(path) {
      return Object.fromEntries(_MockEngine.CONTROL_VIEWS.map((v) => [v, this.value(path, v)]));
    }
    /** @internal A control's first touch: remember its values for the undo entry. */
    touchBegan(controlPath) {
      this.touchStarts.set(controlPath, this.controlViews(controlPath));
    }
    /**
     * @internal A control's last touch released: a write that changed it becomes one undo entry,
     * recorded `undoEntryDelayMs` later as LUNA does (fact 251). Inside a transaction it is part
     * of the transaction's entry instead.
     */
    touchReleased(controlPath) {
      const before = this.touchStarts.get(controlPath);
      this.touchStarts.delete(controlPath);
      const after = this.controlViews(controlPath);
      const sessionUid = /^\/sessions\/([^/]+)\//.exec(controlPath)?.[1];
      if (!before || sessionUid === void 0 || this.transactionsOpen(sessionUid) > 0) return;
      if (_MockEngine.CONTROL_VIEWS.every((v) => before[v] === after[v])) return;
      const entry = { uid: `undo${++this.undoSerial}`, name: undoEntryName(controlPath), restore: [{ path: controlPath, before, after }] };
      const record = () => this.recordUndo(sessionUid, entry);
      if (this.undoEntryDelayMs > 0) {
        this.pendingDeliveries++;
        setTimeout(() => {
          record();
          this.pendingDeliveries--;
          this.maybeSettled();
        }, this.undoEntryDelayMs);
      } else record();
    }
    /**
     * Record an undo entry named `name` on a session as a new action would, with nothing for an
     * undo to restore: it becomes the current entry in `undo_queues`, and the entries an undo
     * left to redo are removed (fact 281). For testing an undo history without driving edits.
     *
     * @example
     * engine.addUndoEntry('abc', 'Set Marker');
     * await engine.settled();
     */
    addUndoEntry(sessionUid, name) {
      const uid = `undo${++this.undoSerial}`;
      this.recordUndo(sessionUid, { uid, name, restore: [] });
      return uid;
    }
    undoHistory(sessionUid) {
      let history = this.undoHistories.get(sessionUid);
      if (!history) {
        history = { entries: [], pos: 0 };
        this.undoHistories.set(sessionUid, history);
      }
      return history;
    }
    recordUndo(sessionUid, entry) {
      const history = this.undoHistory(sessionUid);
      const queues = `/sessions/${sessionUid}/undo_queues`;
      for (const gone of history.entries.splice(history.pos)) this.removeNode(`${queues}/${gone.uid}`);
      const recorded = { ...entry, rowid: ++this.undoRowid };
      history.entries.push(recorded);
      for (const gone of history.entries.splice(0, Math.max(0, history.entries.length - MOCK_UNDO_LIMIT))) this.removeNode(`${queues}/${gone.uid}`);
      history.pos = history.entries.length;
      if (this.has(queues)) {
        this.addNode(`${queues}/${recorded.uid}`, { properties: { type: "undo_queue", rowid: recorded.rowid, uid: recorded.uid, name: recorded.name }, readOnly: ["rowid", "uid"] });
      }
      this.publishUndo(sessionUid);
    }
    publishUndo(sessionUid) {
      const history = this.undoHistory(sessionUid);
      const path = `/sessions/${sessionUid}`;
      this.setValue(path, "undo_uid", history.entries[history.pos - 1]?.uid ?? null);
      this.setValue(path, "can_undo", history.pos > 0);
      this.setValue(path, "can_redo", history.pos < history.entries.length);
    }
    /**
     * @internal `undo`/`redo` of `count` steps (default 1), one at a time: each moves `undo_uid`,
     * then pushes the values it restored (fact 251). Answers `{ uid }` of the entry it ended on
     * (the origin's after undoing everything), or `null` with nothing to undo or redo. An entry
     * keeps its uid when redone (fact 281).
     */
    undoRedo(sessionUid, which, count = 1) {
      const history = this.undoHistories.get(sessionUid);
      let steps = 0;
      while (history && steps < Math.max(1, count)) {
        const entry = which === "undo" ? history.entries[history.pos - 1] : history.entries[history.pos];
        if (!entry) break;
        history.pos += which === "undo" ? -1 : 1;
        steps++;
        this.publishUndo(sessionUid);
        for (const r of entry.restore) {
          const values = which === "undo" ? r.before : r.after;
          for (const [prop, v] of Object.entries(values)) if (this.has(r.path)) this.setValue(r.path, prop, v);
        }
      }
      if (!history || steps === 0) return null;
      return { uid: history.entries[history.pos - 1]?.uid ?? UNDO_ORIGIN };
    }
    /** The applied undo entries of a session, oldest first, as uids (not those left to redo). */
    undoEntries(sessionUid) {
      const history = this.undoHistories.get(sessionUid);
      return history ? history.entries.slice(0, history.pos).map((e) => e.uid) : [];
    }
    /** @internal Open a transaction on a session (`begin_transaction`). */
    openTransaction(sessionUid, continuous) {
      const open2 = this.openTransactions.get(sessionUid) ?? [];
      open2.push(continuous);
      this.openTransactions.set(sessionUid, open2);
    }
    /** @internal Close a session's newest transaction; false when none is open. Releases held pushes. */
    closeTransaction(sessionUid) {
      const open2 = this.openTransactions.get(sessionUid);
      if (!open2?.length) return false;
      open2.pop();
      if (!open2.includes(false)) {
        const held = this.heldPushes.get(sessionUid) ?? [];
        this.heldPushes.delete(sessionUid);
        for (const h of held) this.push(h.message, h.except);
      }
      return true;
    }
    /** @internal True while a batch (not a continuous) transaction is open on a session (fact 258). */
    batchOpen(sessionUid) {
      return this.openTransactions.get(sessionUid)?.includes(false) ?? false;
    }
    /** The number of transactions open on a session: one a client left open stays (fact 249). */
    transactionsOpen(sessionUid) {
      return this.openTransactions.get(sessionUid)?.length ?? 0;
    }
    push(message, except) {
      if (this.holdBatchPushes) {
        const uid = /^\/sessions\/([^/]+)\//.exec(toEvent(message).path)?.[1];
        if (uid !== void 0 && this.openTransactions.get(uid)?.includes(false)) {
          const held = this.heldPushes.get(uid) ?? [];
          held.push({ message, except });
          this.heldPushes.set(uid, held);
          return;
        }
      }
      const event = toEvent(message);
      const targets = [...this.ports].filter((port) => port !== except && port.wantsEvent(event.path));
      this.pendingDeliveries++;
      setTimeout(() => {
        for (const port of targets) port.deliver(event);
        this.pendingDeliveries--;
        this.maybeSettled();
      }, 0);
    }
    maybeSettled() {
      if (this.pendingDeliveries !== 0) return;
      const waiters = this.settleWaiters;
      this.settleWaiters = [];
      for (const w of waiters) w();
    }
    /** @internal */
    detach(port) {
      this.ports.delete(port);
    }
  };
  function parseQuery(path) {
    const q = path.indexOf("?");
    const params = {};
    if (q < 0) return params;
    for (const pair of path.slice(q + 1).split("&")) {
      const eq = pair.indexOf("=");
      if (eq < 0) params[decodeURIComponent(pair)] = "";
      else params[decodeURIComponent(pair.slice(0, eq))] = decodeURIComponent(pair.slice(eq + 1));
    }
    return params;
  }
  function subscriptionWants(sub, eventPath) {
    if (!eventMatches(sub.path, eventPath)) return false;
    if (excludedBelow(sub.path, eventPath, sub.wireExcluded)) return false;
    if (sub.recursive.size === 0 && excludedBelow(sub.path, eventPath, "meters")) {
      const rest = eventPath.slice(sub.path.length).split("/").filter((s) => s !== "");
      return rest.length <= 1;
    }
    return true;
  }
  var MockPort = class {
    /** @internal */
    constructor(engine) {
      this.engine = engine;
    }
    engine;
    status = "connected";
    subscriptions = /* @__PURE__ */ new Map();
    statusListeners = /* @__PURE__ */ new Set();
    get connected() {
      return this.status === "connected";
    }
    get(path, options) {
      const params = getOptionsToParams(options);
      const query = Object.entries(params).map(([k, v]) => `${k}=${v}`).join("&");
      return this.request("get", query ? `${path}${path.includes("?") ? "&" : "?"}${query}` : path, void 0);
    }
    async set(path, data, params) {
      await this.request("set", appendParams(path, params), data);
    }
    post(path, data) {
      return this.request("post", path, data);
    }
    subscribe(path, handler, options) {
      let sub = this.subscriptions.get(path);
      if (!sub) {
        sub = { path, handlers: /* @__PURE__ */ new Set(), excluded: /* @__PURE__ */ new Map(), wireExcluded: "", recursive: /* @__PURE__ */ new Set() };
        this.subscriptions.set(path, sub);
      }
      const created = sub.handlers.size === 0;
      sub.handlers.add(handler);
      sub.excluded.set(handler, options?.recursive === true ? options.excludedNames ?? [] : []);
      if (options?.recursive === true) sub.recursive.add(handler);
      else sub.recursive.delete(handler);
      const excluded = sub.recursive.size === 0 ? "" : sharedExclusions([...sub.recursive].map((h) => sub.excluded.get(h) ?? []));
      if (created || excluded !== sub.wireExcluded) {
        sub.wireExcluded = excluded;
        const params = options?.recursive === true ? { recursive: "1" } : {};
        if (excluded !== "") params["excluded_names"] = excluded;
        void this.request("subscribe", appendParams(path, params), void 0).catch(() => void 0);
      }
      let active = true;
      return () => {
        if (!active) return;
        active = false;
        const current = this.subscriptions.get(path);
        if (!current) return;
        current.handlers.delete(handler);
        current.excluded.delete(handler);
        current.recursive.delete(handler);
        current.wireExcluded = current.recursive.size === 0 ? "" : sharedExclusions([...current.recursive].map((h) => current.excluded.get(h) ?? []));
        if (current.handlers.size === 0) {
          this.subscriptions.delete(path);
          void this.request("unsubscribe", path, void 0).catch(() => void 0);
        }
      };
    }
    onStatus(listener) {
      this.statusListeners.add(listener);
      return () => {
        this.statusListeners.delete(listener);
      };
    }
    async close() {
      if (this.status === "closed") return;
      this.engine.detach(this);
      this.setStatus("closed");
    }
    /**
     * Simulate a drop and recovery; subscriptions survive as they do on the real port.
     * Anything `during` does happens while the port is down, so its pushes are missed.
     */
    async reconnect(during) {
      this.setStatus("disconnected");
      await during?.();
      await this.engine.settled();
      await new Promise((r) => setTimeout(r, 0));
      this.setStatus("connected");
    }
    /** @internal True when this port subscribed to exactly `path`. */
    subscribesTo(path) {
      return this.status === "connected" && this.subscriptions.has(path);
    }
    /** @internal */
    wantsEvent(path) {
      if (this.status !== "connected") return false;
      for (const sub of this.subscriptions.values()) {
        if (subscriptionWants(sub, path)) return true;
      }
      return false;
    }
    /** @internal */
    deliver(event) {
      if (this.status !== "connected") return;
      for (const sub of this.subscriptions.values()) {
        if (!subscriptionWants(sub, event.path)) continue;
        for (const handler of sub.handlers) handler(event);
      }
    }
    request(verb, path, data) {
      if (this.status !== "connected") return Promise.reject(new ConnectionLost(verb, path));
      return this.engine.handle(this, verb, path, data);
    }
    setStatus(status) {
      if (this.status === status) return;
      this.status = status;
      for (const listener of this.statusListeners) listener(status);
    }
  };
  function githubRepoUrl(input) {
    const url = input.trim().replace(/^https?:\/\//i, "").replace(/^www\./i, "");
    if (!/^github\.com\//i.test(url)) return void 0;
    const [owner = "", rawName = ""] = (url.slice(11).split(/[?#]/)[0] ?? "").split("/");
    const name = rawName.replace(/\.git$/i, "");
    const ok = (part) => /^[A-Za-z0-9._-]+$/.test(part) && !/^\.+$/.test(part);
    return ok(owner) && ok(name) ? `https://github.com/${owner}/${name}` : void 0;
  }
  function driveDownloadUrl(input) {
    const url = input.trim().replace(/^https?:\/\//i, "");
    const slash = url.indexOf("/");
    if (slash < 0) return void 0;
    const host = url.slice(0, slash).toLowerCase();
    if (!["drive.google.com", "docs.google.com", "drive.usercontent.google.com"].includes(host)) return void 0;
    const rest = url.slice(slash + 1).split("#")[0] ?? "";
    const [path = "", query = ""] = rest.split("?");
    const param = (name) => {
      const hit = query.split("&").find((p) => p.split("=")[0] === name);
      return hit === void 0 ? "" : decodeURIComponent(hit.slice(name.length + 1));
    };
    const file = /^(?:u\/[^/]+\/)?file\/d\/([^/]*)/.exec(path);
    const id = file ? file[1] ?? "" : ["open", "uc", "download"].includes(path) ? param("id") : "";
    const key = param("resourcekey");
    const ok = (part) => /^[A-Za-z0-9_-]*$/.test(part);
    if (!id || !ok(id) || !ok(key)) return void 0;
    return `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t${key ? `&resourcekey=${key}` : ""}`;
  }
  function iCloudShareUrl(input) {
    const url = input.trim().replace(/^https?:\/\//i, "").replace(/^www\./i, "");
    if (!/^icloud\.com\/iclouddrive\//i.test(url)) return void 0;
    const guid = url.slice(23).split(/[#?/]/)[0] ?? "";
    return /^[A-Za-z0-9_-]+$/.test(guid) ? `https://www.icloud.com/iclouddrive/${guid}` : void 0;
  }
  function dropboxDownloadUrl(input) {
    const url = input.trim().replace(/^https?:\/\//i, "").replace(/^www\./i, "");
    if (!/^dropbox\.com\//i.test(url)) return void 0;
    const rest = url.slice(12).split("#")[0] ?? "";
    const [path = "", query = ""] = rest.split("?");
    const parts = path.split("/").filter(Boolean);
    const current = parts.length === 4 && parts[0] === "scl" && parts[1] === "fi";
    const older = parts.length === 3 && parts[0] === "s";
    if (!current && !older) return void 0;
    const id = parts[parts.length - 2] ?? "";
    const name = parts[parts.length - 1] ?? "";
    const hit = query.split("&").find((p) => p.split("=")[0] === "rlkey");
    const key = hit === void 0 ? "" : decodeURIComponent(hit.slice(6));
    const idOk = (part) => /^[A-Za-z0-9_-]*$/.test(part);
    let decoded;
    try {
      decoded = decodeURIComponent(name);
    } catch {
      return void 0;
    }
    if (!id || !idOk(id) || !/^[A-Za-z0-9._%~+()!-]+$/.test(name) || /[/\\]/.test(decoded) || !idOk(key) || current && !key) return void 0;
    return `https://www.dropbox.com/${parts.join("/")}?${key ? `rlkey=${key}&` : ""}dl=1`;
  }
  function localContentHost(id) {
    let host = "";
    for (const byte of new TextEncoder().encode(id)) {
      const c = String.fromCharCode(byte);
      if (/[a-z0-9.-]/.test(c)) host += c;
      else if (c === "_") host += "__";
      else host += `_${byte.toString(16).padStart(2, "0")}`;
    }
    return host || "_";
  }
  function encodeMediaPath(path) {
    let out = "";
    for (const byte of new TextEncoder().encode(path.replaceAll("\\", "/"))) {
      const c = String.fromCharCode(byte);
      out += /[A-Za-z0-9\-._~/]/.test(c) ? c : `%${byte.toString(16).toUpperCase().padStart(2, "0")}`;
    }
    return out.startsWith("/") ? out : `/${out}`;
  }
  function normalizeFolder(path) {
    const drive = /^[A-Za-z]:/.exec(path)?.[0] ?? "";
    const parts = [];
    for (const part of path.slice(drive.length).split(/[\\/]+/).slice(1)) {
      if (part === "" || part === ".") continue;
      if (part === "..") parts.pop();
      else parts.push(part);
    }
    return `${drive}/${parts.join("/")}`;
  }
  function naturalCompare(a, b) {
    const s1 = [...a].map((c) => c.codePointAt(0)).concat(0);
    const s2 = [...b].map((c) => c.codePointAt(0)).concat(0);
    const isSpace = (c) => c === 32 || c >= 9 && c <= 13;
    const isDigit = (c) => c >= 48 && c <= 57;
    const isAlnum = (c) => isDigit(c) || c >= 65 && c <= 90 || c >= 97 && c <= 122;
    const upper = (c) => c >= 97 && c <= 122 ? c - 32 : c;
    let i = 0;
    let j = 0;
    for (let first = true; ; first = false) {
      const space1 = isSpace(s1[i]);
      const space2 = isSpace(s2[j]);
      if (!first && space1 !== space2) {
        if (s1[i] === 0) return -1;
        if (s2[j] === 0) return 1;
        return space2 ? 1 : -1;
      }
      while (isSpace(s1[i])) i++;
      while (isSpace(s2[j])) j++;
      if (isDigit(s1[i]) && isDigit(s2[j])) {
        const result = s1[i] === 48 || s2[j] === 48 ? digitsLeft(s1, i, s2, j) : digitsRight(s1, i, s2, j);
        if (result !== 0) return result;
      }
      let c1 = s1[i++];
      let c2 = s2[j++];
      if (c1 !== c2) {
        c1 = upper(c1);
        c2 = upper(c2);
      }
      if (c1 === c2) {
        if (c1 === 0) return 0;
        continue;
      }
      const alnum1 = isAlnum(c1);
      const alnum2 = isAlnum(c2);
      if (alnum2 && !alnum1) return -1;
      if (alnum1 && !alnum2) return 1;
      return c1 < c2 ? -1 : 1;
    }
    function digitsRight(x, xi, y, yi) {
      for (let bias = 0; ; xi++, yi++) {
        const d1 = isDigit(x[xi]);
        const d2 = isDigit(y[yi]);
        if (!d1 && !d2) return bias;
        if (!d1) return -1;
        if (!d2) return 1;
        if (x[xi] !== y[yi] && bias === 0) bias = x[xi] < y[yi] ? -1 : 1;
      }
    }
    function digitsLeft(x, xi, y, yi) {
      for (; ; xi++, yi++) {
        const d1 = isDigit(x[xi]);
        const d2 = isDigit(y[yi]);
        if (!d1 && !d2) return 0;
        if (!d1) return -1;
        if (!d2) return 1;
        if (x[xi] < y[yi]) return -1;
        if (x[xi] > y[yi]) return 1;
      }
    }
  }
  function storageCommands(root) {
    const validName = (v) => typeof v === "string" && v !== "" && !v.includes("/");
    const asJson = (v) => v === void 0 ? null : JSON.parse(JSON.stringify(v));
    const target = (body, verb) => {
      if (body.context === void 0 || body.record === void 0 || body.field === void 0) {
        throw new UAError("uasrv.missing_field", `${verb}: uasrv.missing_field`, { cmd: "post", path: `${root}/${verb}` });
      }
      if (!validName(body.context) || !validName(body.record) || !validName(body.field)) {
        throw new UAError("uasrv.invalid_value", `${verb}: uasrv.invalid_value`, { cmd: "post", path: `${root}/${verb}` });
      }
      return { node: `${root}/${body.context}/${body.record}`, field: body.field };
    };
    const prune = (engine, context) => {
      for (const record of engine.children(`${root}/${context}`)) {
        const path = `${root}/${context}/${record}`;
        if (engine.propertyNames(path).length === 0) engine.removeNode(path);
      }
      if (engine.children(`${root}/${context}`).length === 0) engine.removeNode(`${root}/${context}`);
    };
    return {
      add_field: (data, engine) => {
        const body = data ?? {};
        const { node, field } = target(body, "add_field");
        if (engine.has(node) && engine.propertyNames(node).includes(field)) return null;
        if (!engine.has(node)) engine.addNode(node, { properties: { [field]: asJson(body.value) } });
        else engine.setValue(node, field, asJson(body.value));
        return null;
      },
      set_field: (data, engine) => {
        const body = data ?? {};
        if (body.value === void 0) throw new UAError("uasrv.missing_field", "set_field: uasrv.missing_field", { cmd: "post", path: `${root}/set_field` });
        const { node, field } = target(body, "set_field");
        if (!engine.has(node) || !engine.propertyNames(node).includes(field)) {
          throw new UAError("uasrv.invalid_property", "set_field: uasrv.invalid_property", { cmd: "post", path: `${root}/set_field` });
        }
        engine.setValue(node, field, asJson(body.value));
        return null;
      },
      remove_field: (data, engine) => {
        const body = data ?? {};
        const path = `${root}/remove_field`;
        if (body.context === void 0) throw new UAError("uasrv.missing_field", "remove_field: uasrv.missing_field", { cmd: "post", path });
        const record = body.record ?? "";
        const field = body.field ?? "";
        if (!validName(body.context) || record === "" && field !== "") throw new UAError("uasrv.invalid_value", "remove_field: uasrv.invalid_value", { cmd: "post", path });
        const contextPath = `${root}/${body.context}`;
        if (!engine.has(contextPath)) return null;
        if (record === "") engine.removeNode(contextPath);
        else if (field === "") engine.removeNode(`${contextPath}/${String(record)}`);
        else engine.deleteValue(`${contextPath}/${String(record)}`, String(field));
        prune(engine, body.context);
        return null;
      }
    };
  }
  function sameWindow(a, b) {
    return a.session_uid === b.session_uid && a.channel_uid === b.channel_uid && a.insert_type === b.insert_type;
  }

  // src/wire/wasm-port.ts
  var METHOD = { get: 0, set: 1, post: 2, subscribe: 3, unsubscribe: 4 };
  var RECORD_ENABLED = /\/record_enabled(\/value)?(\?|$)/;
  function wasmUpdateToEvent(path, json) {
    let data = void 0;
    if (json !== "") {
      try {
        data = JSON.parse(json);
      } catch {
        data = json;
      }
    }
    if (path.endsWith("/value")) return { path: stripValueSuffix(path), data };
    if (data === null) return { path, data: void 0, operation: "removed" };
    if (data !== null && typeof data === "object" && !Array.isArray(data) && ("properties" in data || "children" in data)) {
      return { path, data, operation: "added" };
    }
    return { path, data };
  }
  var WasmPort = class {
    constructor(engine, options = {}) {
      this.engine = engine;
      this.requestTimeoutMs = options.requestTimeoutMs ?? 2e4;
      this.onUnhandled = options.onUnhandled;
      engine.attach(
        (id, error, json) => this.handleReply(id, error, json),
        (path, json) => this.handleUpdate(path, json)
      );
      this.stateUnsub = engine.onState((state, detail) => {
        if (state === "running") this.setStatus("connected");
        else if (state === "stopped" || state === "error") {
          this.failPending();
          this.setStatus("closed", detail);
        } else if (state === "booting" || state === "loading") this.setStatus("connecting");
      });
      if (engine.state === "running") this.status = "connected";
    }
    engine;
    status = "disconnected";
    pending = /* @__PURE__ */ new Map();
    subscriptions = /* @__PURE__ */ new Map();
    statusListeners = /* @__PURE__ */ new Set();
    requestTimeoutMs;
    onUnhandled;
    stateUnsub;
    get connected() {
      return this.status === "connected";
    }
    /** Engine descriptor for logs. */
    get url() {
      return `wasm:${this.engine.engineUrl}`;
    }
    get(path, options) {
      const params = getOptionsToParams(options);
      delete params["ignore_response"];
      return this.request("get", appendParams(path, params), "");
    }
    async set(path, data, params) {
      if (data === true && RECORD_ENABLED.test(path)) this.engine.wantAudioInput();
      await this.request("set", appendParams(path, params), encodePayload(data));
    }
    post(path, data) {
      return this.request("post", path, encodePayload(data));
    }
    subscribe(path, handler, options) {
      const recursive = options?.recursive === true;
      const key = `${path}|${recursive ? 1 : 0}`;
      let sub = this.subscriptions.get(key);
      const created = !sub;
      if (!sub) {
        sub = { path, recursive, handlers: /* @__PURE__ */ new Set(), excluded: /* @__PURE__ */ new Map(), wireExcluded: "" };
        this.subscriptions.set(key, sub);
      }
      sub.handlers.add(handler);
      sub.excluded.set(handler, recursive ? options?.excludedNames ?? [] : []);
      if (this.updateExclusions(sub) || created) this.sendSubscribe(sub);
      let active = true;
      return () => {
        if (!active) return;
        active = false;
        const current = this.subscriptions.get(key);
        if (!current) return;
        current.handlers.delete(handler);
        current.excluded.delete(handler);
        if (current.handlers.size === 0) {
          this.subscriptions.delete(key);
          if (this.connected) void this.request("unsubscribe", current.path, "").catch(() => void 0);
        } else if (this.updateExclusions(current)) {
          this.sendSubscribe(current);
        }
      };
    }
    sendSubscribe(sub) {
      if (!this.connected) return;
      const params = sub.recursive ? { recursive: "1" } : {};
      if (sub.wireExcluded !== "") params["excluded_names"] = sub.wireExcluded;
      void this.request("subscribe", appendParams(sub.path, params), "").catch(() => void 0);
    }
    /** Recompute what `sub` leaves out; true when it changed. */
    updateExclusions(sub) {
      const next = sub.recursive ? sharedExclusions(sub.excluded.values()) : "";
      if (next === sub.wireExcluded) return false;
      sub.wireExcluded = next;
      return true;
    }
    onStatus(listener) {
      this.statusListeners.add(listener);
      return () => {
        this.statusListeners.delete(listener);
      };
    }
    /** Detach from the engine. The engine keeps running; use `engine.shutdown()` to stop it. */
    async close() {
      if (this.status === "closed") return;
      this.failPending();
      this.stateUnsub?.();
      this.stateUnsub = void 0;
      this.setStatus("closed");
    }
    // -----------------------------------------------------------------------------------------
    request(verb, path, body) {
      if (!this.connected) return Promise.reject(new ConnectionLost(verb, path));
      const id = this.engine.send(METHOD[verb], path, body);
      if (!id) return Promise.reject(new ConnectionLost(verb, path));
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          this.pending.delete(id);
          reject(new RequestTimeout(verb, path, this.requestTimeoutMs));
        }, this.requestTimeoutMs);
        this.pending.set(id, { verb, path, resolve, reject, timer });
      });
    }
    handleReply(id, error, json) {
      const p = this.pending.get(id);
      if (!p) return;
      this.pending.delete(id);
      clearTimeout(p.timer);
      if (error) {
        p.reject(new UAError(error, `${p.verb} ${p.path}: ${error}`, { cmd: p.verb, path: p.path }));
        return;
      }
      let data = null;
      if (json !== "") {
        try {
          data = JSON.parse(json);
        } catch {
          data = json;
        }
      }
      p.resolve(data);
    }
    handleUpdate(path, json) {
      const event = wasmUpdateToEvent(path, json);
      let delivered = false;
      for (const sub of this.subscriptions.values()) {
        if (!eventMatches(sub.path, event.path)) continue;
        delivered = true;
        for (const h of sub.handlers) {
          try {
            h(event);
          } catch (err) {
            console.error("[Luna.WasmPort] subscription handler threw", err);
          }
        }
      }
      if (!delivered) this.onUnhandled?.(event);
    }
    failPending() {
      for (const [id, p] of this.pending) {
        clearTimeout(p.timer);
        this.pending.delete(id);
        p.reject(new ConnectionLost(p.verb, p.path));
      }
    }
    setStatus(status, detail) {
      if (this.status === status) return;
      this.status = status;
      for (const l of this.statusListeners) {
        try {
          l(status, detail);
        } catch (err) {
          console.error("[Luna.WasmPort] status listener threw", err);
        }
      }
    }
  };

  // src/client/devtools.ts
  var DEVTOOLS_FILE = "luna-devtools.js";
  var DEVTOOLS_HOST_VERSION = 1;
  var OUTPUT_LIMIT = 2e3;
  var EngineOutput = class {
    buffer = [];
    listeners = /* @__PURE__ */ new Set();
    /** Every line kept, oldest first. The same objects each call, so a reader can find its place. */
    lines() {
      return this.buffer.slice();
    }
    /** Call `listener` with each new line; returns the unsubscribe. */
    listen(listener) {
      this.listeners.add(listener);
      return () => {
        this.listeners.delete(listener);
      };
    }
    /** @internal */
    push(kind, text) {
      const line = { kind, text, time: Date.now() };
      this.buffer.push(line);
      if (this.buffer.length > OUTPUT_LIMIT) this.buffer.splice(0, this.buffer.length - OUTPUT_LIMIT);
      for (const listener of [...this.listeners]) {
        try {
          listener(line);
        } catch (err) {
          console.warn("Luna dev tools: an output listener failed", err);
        }
      }
    }
  };
  function devToolsRequested(search2) {
    const s = search2 ?? globalThis.location?.search;
    const debug = new URLSearchParams(s ?? "").get("debug");
    if (debug !== "1" && debug !== "true") return false;
    const doc = globalThis.document;
    return doc?.querySelector?.('meta[name="luna-devtools"]')?.getAttribute("content") !== "off";
  }
  var hosts = /* @__PURE__ */ new WeakMap();
  function hostFor(engine) {
    let host = hosts.get(engine);
    if (!host) {
      const output = engine.keepOutput();
      host = {
        version: DEVTOOLS_HOST_VERSION,
        sdkVersion: "3.1.3",
        engineUrl: engine.engineUrl,
        module: engine.module,
        state: () => engine.state,
        audio: () => engine.audio(),
        persistStatus: () => engine.persistStatus(),
        raw: (method, path, body) => engine.rawRequest(method, path, body),
        output: { lines: () => output.lines(), listen: (l) => output.listen(l) }
      };
      hosts.set(engine, host);
    }
    return host;
  }
  var loading;
  function loadScript(engineUrl) {
    const g = globalThis;
    if (g.LunaDevTools) return Promise.resolve(g.LunaDevTools);
    loading ??= new Promise((resolve, reject) => {
      const doc = g.document;
      if (!doc) {
        reject(new Unsupported("the dev tools need a browser page"));
        return;
      }
      const script = doc.createElement("script");
      script.src = `${engineUrl}${DEVTOOLS_FILE}`;
      script.onload = () => {
        if (g.LunaDevTools) resolve(g.LunaDevTools);
        else reject(new UAError("devtools", `${script.src} loaded but defined no LunaDevTools`));
      };
      script.onerror = () => reject(new UAError("devtools", `could not load ${script.src}: is ${DEVTOOLS_FILE} served beside the engine?`));
      doc.head.appendChild(script);
    }).catch((err) => {
      loading = void 0;
      throw err;
    });
    return loading;
  }
  async function showDevTools(engine) {
    const script = await loadScript(engine.engineUrl);
    if (script.version !== DEVTOOLS_HOST_VERSION) {
      throw new UAError("devtools", `${DEVTOOLS_FILE} expects dev tools host ${script.version}, this SDK gives ${DEVTOOLS_HOST_VERSION}: serve the one from the same SDK build`);
    }
    script.show(hostFor(engine));
  }
  var BUTTON_ID = "luna-devtools-button";
  function addDevToolsButton(engine) {
    const doc = globalThis.document;
    if (!doc?.body || doc.getElementById(BUTTON_ID)) return;
    const button = doc.createElement("button");
    button.id = BUTTON_ID;
    button.type = "button";
    button.textContent = "Dev tools";
    button.title = "Dev tools (?debug=1)";
    button.setAttribute(
      "style",
      [
        "position:fixed",
        "left:8px",
        "bottom:8px",
        "z-index:2147483646",
        "padding:3px 8px",
        "font:500 11px/1.4 system-ui,-apple-system,sans-serif",
        "color:#fff",
        "background:rgba(30,30,34,0.85)",
        "border:1px solid rgba(255,255,255,0.25)",
        "border-radius:999px",
        "cursor:pointer",
        "opacity:0.55"
      ].join(";")
    );
    button.addEventListener("mouseenter", () => button.style.opacity = "1");
    button.addEventListener("mouseleave", () => button.style.opacity = "0.55");
    button.addEventListener("click", () => {
      showDevTools(engine).catch((err) => console.error("Luna dev tools:", err));
    });
    doc.body.appendChild(button);
  }

  // src/engine/loader.ts
  var WasmEngine = class {
    /** @internal */
    constructor(module, engineUrl) {
      this.module = module;
      this.engineUrl = engineUrl;
    }
    module;
    engineUrl;
    currentState = "loading";
    stateListeners = /* @__PURE__ */ new Set();
    replyHandler;
    updateHandler;
    /** `Date.now()` of the last click or key press seen while running. */
    lastGestureAt = 0;
    /** A microphone was wanted with no gesture to ask inside; the next one asks. */
    inputWanted = false;
    /** @internal Ask for the microphone when a track or the session is record-armed. */
    audioInputOnRecord = true;
    /** @internal The engine's output, once something has asked to keep it (see {@link keepOutput}). */
    output;
    /** Requests sent with {@link rawRequest}: their replies go back to them, not to the port. */
    rawReplies = /* @__PURE__ */ new Map();
    get state() {
      return this.currentState;
    }
    get isRunning() {
      return this.currentState === "running" && Boolean(this.module.ccall("wasmd_is_running_export", "number", [], []));
    }
    onState(listener) {
      this.stateListeners.add(listener);
      return () => {
        this.stateListeners.delete(listener);
      };
    }
    /** @internal Route replies and updates to the port. */
    attach(reply, update) {
      this.replyHandler = reply;
      this.updateHandler = update;
    }
    /** @internal Sendã}ºß¦òµë(š+myÖ—4æâ†6†ææVÂæÖ–å¶UÒ’’R²³°¢F&vWBæÖ÷fUFò‡ƒ²2¢6öÇVÖåv–GF‚ÂF÷‡2’“°¢f÷"†ÆWB’Ò3²’ÂS²’²²’F&vWBæÆ–æUFò†6VçG&R†’’ÂF÷†’’“°¢F&vWBæÆ–æUFò‡ƒ²R¢6öÇVÖåv–GF‚ÂF÷†RÒ’“°¢F&vWBæÆ–æUFò‡ƒ²R¢6öÇVÖåv–GF‚Â&÷GFöÒ†RÒ’“°¢f÷"†ÆWB’ÒRÒ²’ãÒ3²’ÒÒ’F&vWBæÆ–æUFò†6VçG&R†’’Â&÷GFöÒ†’’“°¢F&vWBæÆ–æUFò‡ƒ²2¢6öÇVÖåv–GF‚Â&÷GFöÒ‡2’“°¢F&vWBæ6Æ÷6UF‚‚“°¢2ÒS°¢Ð¢Ð ¢òò7&2öÖöFVÂöÖ&¶W'2çG0¢f"Ö&¶W"Ò6Æ72W‡FVæG2æöFR°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂF‚Â6W76–öåV–BÂF–ÖVÆ–æR’°¢7WW"†6Æ–VçBÂF‚“°¢F†—2ç6W76–öåV–BÒ6W76–öåV–C°¢F†—2ç&÷v–BÒF†—2ç&÷‚'&÷v–B"“°¢F†—2æÆö6F–öâÒF†—2ç&÷‚&Æö6F–öâ"“°¢F†—2ææÖRÒF†—2ç&÷‚&æÖR"“°¢F†—2æ6öÖÖVçG2ÒF†—2ç&÷‚&6öÖÖVçG2"“°¢F†—2æ6öÆ÷"ÒF†—2ç&÷‚&6öÆ÷""“°¢6öç7BÖ2Ò²fÇVS¢fö–BÂöä6†ævS¢†Â’ÓâF–ÖVÆ–æR‚’æöä6†ævR†Â’Ó°¢6öç7BBÒ†b’Óâ‚’Óâ°¢6öç7BF–6²ÒF†—2æÆö6F–öâçfÇVS°¢&WGW&âF–6²ÓÓÒfö–Bòfö–B¢b‡F–ÖVÆ–æR‚’ÂF–6²“°¢Ó°¢F†—2æ&$&VBÒFW&—fVB…·F†—2æÆö6F–öâÂÖ5ÒÂB‚‡BÂF–6²’ÓâBæ&$&VB‡F–6²’’Â²F—7F–æ7C¢G'VRÒ“°¢F†—2ç6V6öæG2ÒFW&—fVB…·F†—2æÆö6F–öâÂÖ5ÒÂB‚‡BÂF–6²’ÓâBçFV×ôÆöFVBòBç6V6öæG2‡F–6²’¢fö–B’Â²F—7F–æ7C¢G'VRÒ“°¢Ð¢6W76–öåV–C°¢&÷v–C°¢ò¢¢÷6—F–öâ–âF–6·2â¢ð¢Æö6F–öã°¢æÖS°¢6öÖÖVçG3°¢ò¢¢$t"6¶VB–çFVvW"â¢ð¢6öÆ÷#°¢ò¢ ¢¢´Æ–æ²Æö6F–öçÒ2&'Æ&VBÂföÆÆ÷v–ærF†RÖ&¶W"æBF†R6W76–öâw2F–ÖR6–væGW&W2Â6ð¢¢Ö&¶W"Æ—7BæVVG2æòÆ—7FVæW'2öb—G2÷vââf÷&ÖB—Bv—F‚ÇVææf÷&ÖD&$&VFà¢¢77VÖW2BóBVçF–Â6W76–öâæ×W6–6Æ†2ÆöFVBà¢ ¢¢W†×ÆP¢¢Ö&¶W"æ&$&VBæöä6†ævR‚‚’Óâ6VÆÂçFW‡D6öçFVçBÒÇVææf÷&ÖD&$&VB†Ö&¶W"æ&$&VBçfÇVR’“°¢¢ð¢&$&VC°¢ò¢ ¢¢´Æ–æ²Æö6F–öçÒ–â6V6öæG2g&öÒF†R6W76–öâ7F'BÂföÆÆ÷v–ærF†RÖ&¶W"æBF†RFV×ð¢¢ÖâVæFVf–æVFVçF–Â6W76–öâæ×W6–6Æ†2ÆöFVBF†RFV×òÖ²—BæWfW"77VÖW2FV×òà¢ ¢¢W†×ÆP¢¢Ö&¶W"ç6V6öæG2æöä6†ævR‚‚’Óâ6VÆÂçFW‡D6öçFVçBÒÇVææf÷&ÖDÖ–å6V2†Ö&¶W"ç6V6öæG2çfÇVR’“°¢¢ð¢6V6öæG3°¢vWB&÷r‚’°¢&WGW&âF†—2ç&÷v–BçfÇVRóòçVÖ&W"‡F†—2æ–B“°¢Ð¢ò¢ ¢¢6WEöÖ&¶W&æBFVÆWFUöÖ&¶W&ç7vW"çVÆÆv†WF†W"÷"æ÷BF†R&÷v–BÖF6†V@¢¢†f7Bs’Â6òV6‚VF—B&W6öÇfW2öæ6RF†—2Ö&¶W"6†÷w2—Bà¢¢ð¢7–æ2VF—B†f–VÆG2ÂFöæRÂv†B’°¢F†—2æ76W'DÆ—fR‚“°¢6öç7B&WÇ’Òv—BF†—2çv—&Rç÷7B†÷6W76–öç2òG·F†—2ç6W76–öåV–GÒ÷6WEöÖ&¶W&Â²6W76–öå÷V–C¢F†—2ç6W76–öåV–BÂ&÷v–C¢F†—2ç&÷rÂââæf–VÆG2Ò“°¢v—B6WGFÆR†FöæRÂv†BÂ²Fƒ¢F†—2çF‚ÂF—7÷6VC¢‚’ÓâF†—2æF—7÷6VBÂ&Vg&W6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&RæÆöB‡F†—2çF‚Â²6†–ÆG&Vã¢fÇ6RÂ6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ’ÂfÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚’Ò“°¢&WGW&â&WÇ“°¢Ð¢ò¢¢W†×ÆRv—BÖ&¶W"ç&VæÖR‚t'&–FvRr“²¢ð¢&VæÖR†æÖR’°¢&WGW&âF†—2æVF—B‡²æÖRÒÂ‚’ÓâF†—2ææÖRçfÇVRÓÓÒæÖRÂ'&VæÖRÖ&¶W""“°¢Ð¢ò¢¢W†×ÆRv—BÖ&¶W"æÖ÷fUFò„ÇVæåt„ôÄUôäõDR¢b“²¢ð¢Ö÷fUFò‡F–6²’°¢&WV—&UF–6²‡F–6²Â&Ö&¶W"F–6²"“°¢&WGW&âF†—2æVF—B‡²Æö6F–öã¢F–6²ÒÂ‚’ÓâF†—2æÆö6F–öâçfÇVRÓÓÒF–6²Â&Ö÷fRÖ&¶W""“°¢Ð¢ò¢¢W†×ÆRv—BÖ&¶W"ç6WD6öÆ÷"ƒ†fffc“²¢ð¢6WD6öÆ÷"†&v"’°¢&WGW&âF†—2æVF—B‡²6öÆ÷#¢&v"ÒÂ‚’ÓâF†—2æ6öÆ÷"çfÇVRÓÓÒ&v"Â'&V6öÆ÷"Ö&¶W""“°¢Ð¢ò¢¢W†×ÆRv—BÖ&¶W"ç6WD6öÖÖVçG2‚vF÷V&ÆR6†÷'W2r“²¢ð¢6WD6öÖÖVçG2†6öÖÖVçG2’°¢&WGW&âF†—2æVF—B‡²6öÖÖVçG2ÒÂ‚’ÓâF†—2æ6öÖÖVçG2çfÇVRÓÓÒ6öÖÖVçG2Â&6öÖÖVçBÖ&¶W""“°¢Ð¢ò¢ ¢¢FVÆWFRF†—2Ö&¶W"æB&W6öÇfRöæ6R—B†2ÆVgBF†RÆ—7Bà¢ ¢¢W†×ÆRv—BÖ&¶W"æFVÆWFR‚“°¢¢ð¢7–æ2FVÆWFR‚’°¢F†—2æ76W'DÆ—fR‚“°¢6öç7B&WÇ’Òv—BF†—2çv—&Rç÷7B†÷6W76–öç2òG·F†—2ç6W76–öåV–GÒöFVÆWFUöÖ&¶W&Â²6W76–öå÷V–C¢F†—2ç6W76–öåV–BÂ&÷v–C¢F†—2ç&÷rÒ“°¢6öç7B&VçBÒF†—2çF‚ç6Æ–6RƒÂF†—2çF‚æÆ7D–æFW„öb‚"ò"’“°¢v—B6WGFÆR‚‚’Óâ‡F†—2æ6Æ–VçBç7F÷&Ræ6†–ÆG&Vâ‡&VçB’çfÇVRóòµÒ’æ–æ6ÇVFW2‡F†—2æ–B’Â&FVÆWFRÖ&¶W""Â°¢Fƒ¢F†—2çF‚À¢&Vg&W6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&RæÆöB‡&VçBÂ²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ’À¢fÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚¢Ò“°¢&WGW&â&WÇ“°¢Ð¢Ó°¢f"Ö&¶W'2Ò6Æ72W‡FVæG26öÆÆV7F–öâ°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂ6W76–öåF‚Â6W76–öåV–BÂF–ÖVÆ–æR’°¢7WW"†6Æ–VçBÂG·6W76–öåF‡ÒöÖ&¶W'6Â‡’ÓâæWrÖ&¶W"†6Æ–VçBÂÂ6W76–öåV–BÂF–ÖVÆ–æR’Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢Ð¢ò¢¢Ö&¶W'2–âF–ÖVÆ–æR÷&FW"â¢ð¢vWB6÷'FVB‚’°¢&WGW&â²ââçF†—2æ—FV×5Òç6÷'B‚†Â"’Óâ†æÆö6F–öâçfÇVRóò’Ò†"æÆö6F–öâçfÇVRóò’“°¢Ð¢ò¢¢F†RÆ7BÖ&¶W"B÷"&Vf÷&RF–6¶â¢ð¢B‡F–6²’°¢&WGW&âF†—2ç6÷'FVBæf–ÇFW"‚†Ò’Óâ†ÒæÆö6F–öâçfÇVRóò’ÃÒF–6²’æB‚Ó“°¢Ð¢Ó° ¢òò7&2öÖöFVÂ÷VæFòÖ†—7F÷'’çG0¢f"TäDõôõ$”t”åõT”BÒ##°¢f"VæFôVçG'’Ò6Æ72W‡FVæG2æöFR°¢ò¢¢ÅTäw2&÷r–C¢–æ7&V6W2v—F‚V6‚æWrVçG'’æB—2æWfW"&WW6VBâ¢ð¢&÷v–C°¢ò¢¢v†BF†RVçG'’F–BÂ2ÅTäw2VF—BÖVçRv÷VÆB6’—B†uföÇVÖR6†ævRv’Â÷"G&ç67F–öâw2Æ&VÂâ¢ð¢æÖS°¢ò¢ ¢¢v7W'&VçBvf÷"F†RVçG'’6W76–öâçVæFõV–FæÖW2‡F†R÷&–v–âv†Vâ—B—2çVÆÆ’ÂvFöæRv ¢¢f÷"F†÷6R&Vf÷&R—BæBw&VFòvf÷"F†÷6RâVæFòÆVgBFò&VFòâVæFVf–æVFVçF–Â&÷F€¢¢F†—2VçG'’æBF†R7W'&VçBöæR&R¶æ÷vâà¢ ¢¢W†×ÆP¢¢VçG'’ç7FFRæöä6†ævR‚‚’Óâ&÷ræ6Æ74Æ—7BçFövvÆR‚w&VFòrÂVçG'’ç7FFRçfÇVRÓÓÒw&VFòr’“°¢¢ð¢7FFS°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂF‚Â7W'&VçB’°¢7WW"†6Æ–VçBÂF‚“°¢F†—2ç&÷v–BÒF†—2ç&÷‚'&÷v–B"“°¢F†—2ææÖRÒF†—2ç&÷‚&æÖR"“°¢F†—2ç7FFRÒFW&—fVB…·F†—2ç&÷v–BÂ7W'&VçEÒÂ‚’Óâ°¢6öç7BÖ–æRÒF†—2ç&÷v–BçfÇVS°¢6öç7BBÒ7W'&VçBçfÇVS°¢–b†Ö–æRÓÓÒfö–BÇÂBÓÓÒfö–B’&WGW&âfö–B°¢&WGW&âÖ–æRÂBò&FöæR"¢Ö–æRÓÓÒBò&7W'&VçB"¢'&VFò#°¢ÒÂ²F—7F–æ7C¢G'VRÒ“°¢Ð¢ò¢¢G'VRf÷"F†R÷&–v–æVçG'’F†R†—7F÷'’7F'G2v—Fƒ¢VæFö–ærFò—BVæFöW2WfW'—F†–ærâ¢ð¢vWB—4÷&–v–â‚’°¢&WGW&âF†—2æ–BÓÓÒTäDõôõ$”t”åõT”C°¢Ð¢Ó°¢gVæ7F–öâ7W'&VçEVæFõ&÷v–B††—7F÷'’ÂVæFõV–B’°¢6öç7BÖVÖ&W'2Ò²fÇVS¢fö–BÂöä6†ævS¢†Â’Óâ†—7F÷'’‚’æöä6†ævR†Â’Ó°¢&WGW&âFW&—fVB…·VæFõV–BÂÖVÖ&W'5ÒÂ‚’Óâ°¢6öç7BV–BÒVæFõV–BçfÇVS°¢–b‡V–BÓÓÒfö–B’&WGW&âfö–B°¢6öç7BVçG'’Ò†—7F÷'’‚’æ'”–B‡V–BóòTäDõôõ$”t”åõT”B“°¢&WGW&âVçG'“òç&÷v–BçfÇVS°¢ÒÂ²F—7F–æ7C¢G'VRÒ“°¢Ð ¢òò7&2öÖöFVÂö¦ö'2çG0¢gVæ7F–öâ—5FW&Ö–æÄ¦ö%7FGW2‡7FGW2’°¢&WGW&â7FGW2ÓÓÒ&6ö×ÆWFVB"ÇÂ7FGW2ÓÓÒ&f–ÆVB"ÇÂ7FGW2ÓÓÒ&6æ6VÆVB#°¢Ð¢f"äõõ$U5TÅBÒ&¦ö"ææõ÷&W7VÇB#°¢f"DTdTÅEõ5D%EôÕ2Ò6SC°¢f"DTdTÅEôDôäUôÕ2Ò3¢fSC°¢f"ÄD4…ô4Ò3#°¢f"d”TÄE2Ò°¢6W76–öå÷V–C¢'6W76–öåV–B"À¢¦ö%÷G—S¢&¦ö%G—R"À¢7FGW3¢'7FGW2"À¢7FvS¢'7FvR"À¢W'&÷#¢&W'&÷""À¢v&æ–æs¢'v&æ–ær"À¢F&vWE÷V–C¢'F&vWEV–B"À¢6æ6VÆÆ&ÆS¢&6æ6VÆÆ&ÆR"À¢W&6VçEö6ö×ÆWFS¢'W&6VçD6ö×ÆWFR ¢Ó°¢gVæ7F–öâ6öW&6R†f–VÆBÂ&r’°¢–b†f–VÆBÓÓÒ&6æ6VÆÆ&ÆR"’&WGW&â&rÓÓÒG'VRÇÂ&rÓÓÒ°¢–b†f–VÆBÓÓÒ'W&6VçD6ö×ÆWFR"’&WGW&âçVÖ&W"‡&r’ÇÂ°¢–b†f–VÆBÓÓÒ'F&vWEV–B"’&WGW&âG—Vöb&rÓÓÒ'7G&–ær"bb&rÓÒ""ò&r¢fö–B°¢&WGW&â&rÓÓÒçVÆÂÇÂ&rÓÓÒfö–Bò""¢7G&–ær‡&r“°¢Ð¢gVæ7F–öâ&Ææ²‡V–B’°¢&WGW&âö&¦V7Bæg&VW¦R‡²V–BÂ6W76–öåV–C¢""Â¦ö%G—S¢""Â7FGW3¢'VWVVB"Â7FvS¢""ÂW'&÷#¢""Âv&æ–æs¢""ÂF&vWEV–C¢fö–BÂ6æ6VÆÆ&ÆS¢fÇ6RÂW&6VçD6ö×ÆWFS¢Ò“°¢Ð¢gVæ7F–öâ&÷W'F–W4öb‡&WÇ’’°¢–b‡G—Vöb&WÇ’ÓÒ&ö&¦V7B"ÇÂ&WÇ’ÓÓÒçVÆÂÇÂ'&’æ—4'&’‡&WÇ’’’&WGW&âfö–B°¢6öç7BæöFRÒ&WÇ“°¢6öç7B&÷2ÒæöFU²'&÷W'F–W2%Ó°¢–b„'&’æ—4'&’‡&÷2’’°¢6öç7B÷WBÒ·Ó°¢f÷"†6öç7BRöb&÷2’–b†RbbG—VöbRÓÓÒ&ö&¦V7B"bbG—VöbRææÖRÓÓÒ'7G&–ær"’÷WE¶RææÖUÒÒ&÷W'G•fÇVR†RçfÇVR“°¢&WGW&â÷WC°¢Ð¢–b‡&÷2bbG—Vöb&÷2ÓÓÒ&ö&¦V7B"’&WGW&âö&¦V7Bæg&öÔVçG&–W2„ö&¦V7BæVçG&–W2‡&÷2’æÖ‚…¶²ÂeÒ’Óâ¶²Â&÷W'G•fÇVR‡b•Ò’“°¢&WGW&âö&¦V7Bæ¶W—2†æöFR’ç6öÖR‚†²’Óâ²–âd”TÄE2’òæöFR¢fö–B°¢Ð¢gVæ7F–öâ¦ö$÷WF6öÖR†¦ö"’°¢–b†¦ö"ç7FGW2ÓÓÒ&6ö×ÆWFVB"ÇÂ¦ö"ç7FGW2ÓÓÒ&f–ÆVB"bb¦ö"æW'&÷"ÓÓÒäõõ$U5TÅB’°¢&WGW&â²&W7VÇC¢ö&¦V7Bæg&VW¦R‡²ââæ¦ö"ÂV×G“¢¦ö"æW'&÷"ÓÓÒäõõ$U5TÅBÒ’Ó°¢Ð¢6öç7B6öFRÒ¦ö"ç7FGW2ÓÓÒ&6æ6VÆVB"ò&6æ6VÆVB"¢¦ö"æW'&÷"ÇÂ&f–ÆVB#°¢&WGW&â²W'&÷#¢æWrTW'&÷"†6öFRÂG¶¦ö"æ¦ö%G—RÇÂ&¦ö"'ÒG¶¦ö"çV–GÒG¶¦ö"ç7FGW7ÒG¶¦ö"æW'&÷"ò¢G¶¦ö"æW'&÷'Ö¢"'ÖÂ²Fƒ¢ö¦ö'2òG¶¦ö"çV–GÖÒ’Ó°¢Ð¢f"¦ö%G&6¶W"Ò6Æ72°¢6öç7G'V7F÷"†6Æ–VçB’°¢F†—2æ6Æ–VçBÒ6Æ–VçC°¢Ð¢6Æ–VçC°¢VçG&–W2Òò¢õõU$Uõò¢òæWrÖ‚“°¢ÆF6†VBÒò¢õõU$Uõò¢òæWrÖ‚“°¢'Vç2Òò¢õõU$Uõò¢òæWr6WB‚“°¢v—FW'2Òò¢õõU$Uõò¢òæWr6WB‚“°¢6WÒ°¢&Vg2Ò°¢&VÆV6S°¢öfdWfVçG3°¢ò¢¢–çFW&æÂ¢ð¢7V—&R‚’°¢–b‡F†—2ç&Vg2²²ÓÓÒ’°¢F†—2ç&VÆV6RÒF†—2æ6Æ–VçBç7F÷&RçvF6‚‚"ö¦ö'2"Â²&V7W'6—fS¢G'VRÂÆöC¢fÇ6RÒ’ç&VÆV6S°¢F†—2æöfdWfVçG2ÒF†—2æ6Æ–VçBç7F÷&RæöäWfVçB‚†R’ÓâF†—2æöäWfVçB†R’“°¢Ð¢ÆWBFöæRÒfÇ6S°¢&WGW&â‚’Óâ°¢–b†FöæR’&WGW&ã°¢FöæRÒG'VS°¢–b‚Ò×F†—2ç&Vg2ÓÓÒ’°¢F†—2ç&VÆV6Sòâ‚“°¢F†—2æöfdWfVçG3òâ‚“°¢F†—2ç&VÆV6RÒF†—2æöfdWfVçG2Òfö–B°¢F†—2æVçG&–W2æ6ÆV"‚“°¢Ð¢Ó°¢Ð¢ò¢¢F†RÆ7B7FFRöb¦ö"F†BVæFVBv†–ÆRF†R4D²v2vF6†–ærÂ–b&VÖVÖ&W&VBâ¢ð¢VæFVB‡V–B’°¢&WGW&âF†—2æÆF6†VBævWB‡V–B“°¢Ð¢ò¢¢–çFW&æÂ¢ð¢æW‡E6W‚’°¢&WGW&âF†—2ç6W°¢Ð¢ò¢¢–çFW&æÂ¢ð¢FE'Vâ‡'Vã"’°¢F†—2ç'Vç2æFB‡'Vã"“°¢f÷"†6öç7B·V–BÂUÒöbF†—2æVçG&–W2’–b†Ræg&W6‚’'Vã"æöffW"‡V–BÂR“°¢Ð¢ò¢¢–çFW&æÂ¢ð¢G&÷'Vâ‡'Vã"’°¢F†—2ç'Vç2æFVÆWFR‡'Vã"“°¢Ð¢ò¢¢–çFW&æÂv—Bf÷"öæR¦ö"'’V–C²6VVG2—Bg&öÒ6VVF–bF†RF†2æ÷B6VVâ—Bâ¢ð¢v—Df÷"‡V–BÂ6VVBÂ6WGFÆS"’°¢–b‚F†—2æVçG&–W2æ†2‡V–B’’F†—2æVçG&–W2ç6WB‡V–BÂ²6æ¢ö&¦V7Bæg&VW¦R‡²ââæ&Ææ²‡V–B’Âââç7G&—VæFVf–æVB‡6VVB’Ò’Â6W¢F†—2ç6W²²Âg&W6ƒ¢fÇ6RÂ&VÖ÷fVC¢fÇ6RÂ&VF–æs¢fÇ6RÒ“°¢6öç7Bv—FW"Ò²V–BÂ6WGFÆS¢6WGFÆS"Ó°¢F†—2çv—FW'2æFB‡v—FW"“°¢&WGW&â‚’ÓâF†—2çv—FW'2æFVÆWFR‡v—FW"“°¢Ð¢ò¢¢–çFW&æÂ¢ð¢6æ6†÷B‡V–B’°¢&WGW&âF†—2æVçG&–W2ævWB‡V–B“òç6æóòF†—2æÆF6†VBævWB‡V–B“°¢Ð¢öäWfVçB†WfVçB’°¢–b‚WfVçBçF‚ç7F'G5v—F‚‚"ö¦ö'2ò"’’&WGW&ã°¢6öç7B'G2ÒWfVçBçF‚ç6Æ–6R‚"ö¦ö'2ò"æÆVæwF‚’ç7Æ—B‚"ò"“°¢6öç7BV–BÒ'G5³Ó°¢–b‚V–B’&WGW&ã°¢–b‡'G2æÆVæwF‚ÓÓÒbbWfVçBæ÷W&F–öâÓÓÒ&FFVB"’°¢6öç7BVçG'’Ò²6æ¢&Ææ²‡V–B’Â6W¢F†—2ç6W²²Âg&W6ƒ¢G'VRÂ&VÖ÷fVC¢fÇ6RÂ&VF–æs¢fÇ6RÓ°¢F†—2æVçG&–W2ç6WB‡V–BÂVçG'’“°¢6öç7B&÷2Ò&÷W'F–W4öb†WfVçBæFF“°¢–b‡&÷2bb&÷5²&¦ö%÷G—R%ÒÓÒfö–B’F†—2æÖW&vR‡V–BÂ&÷2“°¢VÇ6RF†—2ç&VD–FVçF—G’‡V–BÂVçG'’“°¢F†—2æ6†ævVB‡V–B“°¢&WGW&ã°¢Ð¢–b‡'G2æÆVæwF‚ÓÓÒbbWfVçBæ÷W&F–öâÓÓÒ'&VÖ÷fVB"’°¢6öç7BVçG'’ÒF†—2æVçG&–W2ævWB‡V–B“°¢–b‚VçG'’’&WGW&ã°¢VçG'’ç&VÖ÷fVBÒG'VS°¢–b†—5FW&Ö–æÄ¦ö%7FGW2†VçG'’ç6æç7FGW2’’F†—2æÆF6‚†VçG'’ç6æ“°¢F†—2æ6†ævVB‡V–B“°¢&WGW&ã°¢Ð¢–b‡'G2æÆVæwF‚ÓÓÒ"bbWfVçBæ÷W&F–öâ’°¢6öç7BæÖRÒ'G5³Ó°¢–b‚F†—2æVçG&–W2æ†2‡V–B’’F†—2æVçG&–W2ç6WB‡V–BÂ²6æ¢&Ææ²‡V–B’Â6W¢F†—2ç6W²²Âg&W6ƒ¢fÇ6RÂ&VÖ÷fVC¢fÇ6RÂ&VF–æs¢fÇ6RÒ“°¢F†—2æÖW&vR‡V–BÂ²¶æÖUÓ¢WfVçBæFFÒ“°¢F†—2æ6†ævVB‡V–B“°¢Ð¢Ð¢ò¢¢æF—fRÅTäw2FB6'&–W2æò&÷W'F–W2†f7Br“¢&VBv†òF†R¦ö"—2f÷"†f7B#"’â¢ð¢&VD–FVçF—G’‡V–BÂVçG'’’°¢VçG'’ç&VF–ærÒG'VS°¢F†—2æ6Æ–VçBç&rævWB†ö¦ö'2òG·V–GÖÂ²6†–ÆG&Vã¢fÇ6RÂ6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ’çF†Vâ€¢‡&WÇ’’Óâ°¢6öç7B&÷2Ò&÷W'F–W4öb‡&WÇ’“°¢–b‡&÷2’°¢6öç7B¶VWÒVçG'’ç&VÖ÷fVBò²'6W76–öå÷V–B"Â&¦ö%÷G—R"Â'F&vWE÷V–B%Ò¢ö&¦V7Bæ¶W—2‡&÷2“°¢F†—2æÖW&vR‡V–BÂö&¦V7Bæg&öÔVçG&–W2„ö&¦V7BæVçG&–W2‡&÷2’æf–ÇFW"‚…¶µÒ’Óâ¶VWæ–æ6ÇVFW2†²’’’“°¢Ð¢ÒÀ¢‚’Óâfö–B ¢’æf–æÆÇ’‚‚’Óâ°¢VçG'’ç&VF–ærÒfÇ6S°¢F†—2æ6†ævVB‡V–B“°¢Ò“°¢Ð¢ÖW&vR‡V–BÂ&÷2’°¢6öç7BVçG'’ÒF†—2æVçG&–W2ævWB‡V–B“°¢–b‚VçG'’’&WGW&ã°¢6öç7BæW‡BÒ²ââæVçG'’ç6æÓ°¢f÷"†6öç7B¶æÖRÂ&uÒöbö&¦V7BæVçG&–W2‡&÷2’’°¢6öç7Bf–VÆBÒd”TÄE5¶æÖUÓ°¢–b†f–VÆB’æW‡E¶f–VÆEÒÒ6öW&6R†f–VÆBÂ&÷W'G•fÇVR‡&r’“°¢Ð¢VçG'’ç6æÒö&¦V7Bæg&VW¦R†æW‡B“°¢Ð¢ÆF6‚†¦ö"’°¢F†—2æÆF6†VBæFVÆWFR†¦ö"çV–B“°¢F†—2æÆF6†VBç6WB†¦ö"çV–BÂ¦ö"“°¢–b‡F†—2æÆF6†VBç6—¦RâÄD4…ô4’F†—2æÆF6†VBæFVÆWFR‡F†—2æÆF6†VBæ¶W—2‚’ææW‡B‚’çfÇVR“°¢Ð¢6†ævVB‡V–B’°¢6öç7BVçG'’ÒF†—2æVçG&–W2ævWB‡V–B“°¢–b‚VçG'’’&WGW&ã°¢f÷"†6öç7B'Vã"öb²ââçF†—2ç'Vç5Ò’'Vã"æöffW"‡V–BÂVçG'’“°¢f÷"†6öç7Bröb²ââçF†—2çv—FW'5Ò’°¢–b‡rçV–BÓÒV–B’6öçF–çVS°¢–b†—5FW&Ö–æÄ¦ö%7FGW2†VçG'’ç6æç7FGW2’ÇÂVçG'’ç&VÖ÷fVB’rç6WGFÆR†VçG'’ç6æÂVçG'’ç&VÖ÷fVB“°¢Ð¢–b†VçG'’ç&VÖ÷fVBbbVçG'’ç&VF–ær’F†—2æVçG&–W2æFVÆWFR‡V–B“°¢Ð¢ò¢¢–çFW&æÂg&W6‚VçG&–W26VVâB÷"gFW"6WÂf÷"'Vâw2Æ7B×&W6÷'BÖF6‚â¢ð¢g&W6…6–æ6R‡6W’°¢ÆWBâÒ°¢f÷"†6öç7BRöbF†—2æVçG&–W2çfÇVW2‚’’–b†Ræg&W6‚bbRç6WãÒ6W’â²³°¢&WGW&âã°¢Ð¢Ó°¢gVæ7F–öâ7G&—VæFVf–æVB‡fÇVR’°¢–b‚fÇVR’&WGW&â·Ó°¢&WGW&âö&¦V7Bæg&öÔVçG&–W2„ö&¦V7BæVçG&–W2‡fÇVR’æf–ÇFW"‚…²ÂeÒ’ÓâbÓÒfö–B’“°¢Ð¢f"G&6¶W'2Òò¢õõU$Uõò¢òæWrvV´Ö‚“°¢gVæ7F–öâ¦ö%G&6¶W"†6Æ–VçB’°¢ÆWBBÒG&6¶W'2ævWB†6Æ–VçB“°¢–b‚B’G&6¶W'2ç6WB†6Æ–VçBÂBÒæWr¦ö%G&6¶W"†6Æ–VçB’“°¢&WGW&âC°¢Ð¢f"¦ö%'VâÒ6Æ72°¢ò¢¢–çFW&æÂ7&VFR&Vf÷&R÷7F–ærF†RÆVæ6‚6öÖÖæBÂF†Vâ†æB—BF†R÷7Bv—F‚´Æ–æ²ÆVæ6†VGÒâ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂ7&—FW&–Â÷F–öç2Ò·Ò’°¢F†—2æ6Æ–VçBÒ6Æ–VçC°¢F†—2æ7&—FW&–Ò7&—FW&–°¢6öç7B66†VGVÆW"Ò6Æ–VçBç7F÷&Rç66†VGVÆW#°¢F†—2ç6æ6VÆÂÒæWr6VÆÂ‡66†VGVÆW"“°¢F†—2ç&öw&W746VÆÂÒæWr6VÆÂ‡66†VGVÆW"Â“°¢F†—2ç6æ6†÷BÒF†—2ç6æ6VÆÃ°¢F†—2ç&öw&W72ÒF†—2ç&öw&W746VÆÃ°¢F†—2æ÷WF6öÖRÒæWr&öÖ—6R‚‡&W6öÇfRÂ&V¦V7B’Óâ°¢F†—2ç&W6öÇfRÒ&W6öÇfS°¢F†—2ç&V¦V7BÒ&V¦V7C°¢Ò“°¢F†—2æ÷WF6öÖRæ6F6‚‚‚’Óâfö–B“°¢6öç7BG&6¶W"Ò¦ö%G&6¶W"†6Æ–VçB“°¢F†—2ç&VÆV6UG&6¶W"ÒG&6¶W"æ7V—&R‚“°¢F†—2æÖ–å6WÒG&6¶W"ææW‡E6W‚“°¢G&6¶W"æFE'Vâ‡F†—2“°¢6öç7B7F'D×2Ò÷F–öç2ç7F'EF–ÖV÷WD×2óòDTdTÅEõ5D%EôÕ3°¢F†—2ç7F'EF–ÖW"Ò6WEF–ÖV÷WB‚‚’ÓâF†—2æf–Â†æWrTW'&÷"‚&æõöVffV7B"ÂæòG¶7&—FW&–æ¦ö%G—WÒ¦ö"7F'FVBv—F†–âG·7F'D×7Ò×6’’Â7F'D×2“°¢6öç7BFöæT×2Ò÷F–öç2çF–ÖV÷WD×2óòDTdTÅEôDôäUôÕ3°¢F†—2æFöæUF–ÖW"Ò6WEF–ÖV÷WB‚‚’ÓâF†—2æf–Â†æWrTW'&÷"‚'F–ÖV÷WB"ÂG¶7&—FW&–æ¦ö%G—WÒF–Bæ÷Bf–æ—6‚v—F†–âG¶FöæT×7Ò×6’’ÂFöæT×2“°¢Ð¢6Æ–VçC°¢7&—FW&–°¢ò¢¢F†R¦ö"w2ÆFW7B6æ6†÷C²VæFVf–æVFVçF–ÂÅTä7F'G2—Bâ¢ð¢6æ6†÷C°¢ò¢¢âãg&öÒF†R¦ö"w2W&6VçEö6ö×ÆWFVÂ&VG’f÷"Ç&öw&W73æVÆVÖVçBâ¢ð¢&öw&W73°¢6æ6VÆÃ°¢&öw&W746VÆÃ°¢÷WF6öÖS°¢&W6öÇfS°¢&V¦V7C°¢–ææVC°¢f–æ—6†VBÒfÇ6S°¢Ö–å6W°¢&VÆV6UG&6¶W#°¢7F'EF–ÖW#°¢FöæUF–ÖW#°¢ò¢¢–çFW&æÂF†RÆVæ6‚÷7C²—G2&VgW6Â—2F†R'Vâw2÷WF6öÖRâ¢ð¢ÆVæ6†VB‡÷7B’°¢÷7Bæ6F6‚‚†W'"’ÓâF†—2æf–Â†W'"’“°¢&WGW&âF†—3°¢Ð¢ò¢¢F†R¦ö"w2V–Böæ6RÅTä†27F'FVB—Bâ¢ð¢vWBV–B‚’°¢&WGW&âF†—2ç–ææVC°¢Ð¢ò¢ ¢¢F†R÷WF6öÖS¢&W6öÇfW2v—F‚F†R¦ö"w2Æ7B6æ6†÷BÂ&V¦V7G22FW67&–&VBöâF†R6Æ72à¢¢6ÆÆ–ær—BgFW"F†R¦ö"VæFVBç7vW'2Böæ6Rà¢ ¢¢W†×ÆP¢¢6öç7B²V×G’ÒÒv—B6W76–öâæ×W6–6Âæ6†÷&G2æFWFV7B‚’æFöæR‚“°¢¢ð¢FöæR‚’°¢&WGW&âF†—2æ÷WF6öÖS°¢Ð¢ò¢ ¢¢ÆWG2v—B'Væv÷&³¢¦ö%'Væ—2&öÖ—6TÆ–¶Vöb—G2´Æ–æ²¦ö%&W7VÇGÒà¢ ¢¢W†×ÆP¢¢6öç7B&W7VÇBÒv—B6W76–öâæ×W6–6Âæ6†÷&G2æFWFV7B‡²6Æ—Ò“°¢¢ð¢F†Vâ†öägVÆf–ÆÆVBÂöå&V¦V7FVB’°¢&WGW&âF†—2æ÷WF6öÖRçF†Vâ†öägVÆf–ÆÆVBÂöå&V¦V7FVB“°¢Ð¢ò¢ ¢¢6²ÅTäFò6æ6VÂF†R¦ö"âÅTä&VgW6W2öæ6RF†R¦ö"—2æòÆöævW"6æ6VÆÆ&ÆS²F†R'Và¢¢F†VâVæG2†÷vWfW"F†R¦ö"FöW2â6æ6VÂ66WFVBVæG2F†R'Vâv—F‚6öFR6æ6VÆVFà¢ ¢¢W†×ÆP¢¢6öç7B'VâÒ6W76–öâæÇ—&–72çG&ç67&–&R‚“°¢¢6æ6VÄ'WGFöâæöæ6Æ–6²Ò‚’Óâ'Vâæ6æ6VÂ‚’æ6F6‚‚‚’ÓâVæFVf–æVB“°¢¢ð¢7–æ26æ6VÂ‚’°¢6öç7BV–BÒF†—2ç–ææVC°¢–b‚V–B’F‡&÷ræWrTW'&÷"‚'Væf–Æ&ÆR"Â&6æ6VÂ‚“¢F†R¦ö"†2æ÷B7F'FVB–WB"“°¢v—BF†—2æ6Æ–VçBç&rç÷7B†ö¦ö'2òG·V–GÒö6öÖÖæG2ö6æ6VÅö¦ö&Â·Ò“°¢Ð¢ò¢¢–çFW&æÂöffW&VBWfW'’6†ævRFò¦ö"F†RG&6¶W"6VW2â¢ð¢öffW"‡V–BÂVçG'’’°¢–b‡F†—2æf–æ—6†VB’&WGW&ã°¢–b‡F†—2ç–ææVBÓÓÒfö–B’°¢–b‚VçG'’æg&W6‚ÇÂVçG'’ç6WÂF†—2æÖ–å6W’&WGW&ã°¢6öç7B¦ö#"ÒVçG'’ç6æ°¢6öç7B2ÒF†—2æ7&—FW&–°¢6öç7B¶æ÷vâÒ¦ö#"æ¦ö%G—RÓÒ"#°¢6öç7BÖF6†W2Ò¶æ÷vâbb¦ö#"ç6W76–öåV–BÓÓÒ2ç6W76–öåV–Bbb¦ö#"æ¦ö%G—RÓÓÒ2æ¦ö%G—Rbb†2çF&vWEV–BÓÓÒfö–BÇÂ¦ö#"çF&vWEV–BÓÓÒ2çF&vWEV–B“°¢6öç7B÷'†âÒ¶æ÷vâbbVçG'’ç&VÖ÷fVBbbVçG'’ç&VF–ærbb¦ö%G&6¶W"‡F†—2æ6Æ–VçB’æg&W6…6–æ6R‡F†—2æÖ–å6W’ÃÒ°¢–b‚ÖF6†W2bb÷'†â’&WGW&ã°¢F†—2ç–ææVBÒV–C°¢–b‡F†—2ç7F'EF–ÖW"’6ÆV%F–ÖV÷WB‡F†—2ç7F'EF–ÖW"“°¢Ð¢–b‡V–BÓÒF†—2ç–ææVB’&WGW&ã°¢6öç7B¦ö"ÒVçG'’ç6æ°¢F†—2ç6æ6VÆÂçWFFR†¦ö"“°¢F†—2ç&öw&W746VÆÂçWFFR„ÖF‚æÖ‚ƒÂÖF‚æÖ–âƒÂ¦ö"çW&6VçD6ö×ÆWFRò’’“°¢–b†—5FW&Ö–æÄ¦ö%7FGW2†¦ö"ç7FGW2’’°¢6öç7BòÒ¦ö$÷WF6öÖR†¦ö"“°¢–b‚'&W7VÇB"–âò’F†—2æf–æ—6‚‚‚’ÓâF†—2ç&W6öÇfR†òç&W7VÇB’“°¢VÇ6RF†—2æf–Â†òæW'&÷"“°¢ÒVÇ6R–b†VçG'’ç&VÖ÷fVBbbVçG'’ç&VF–ær’°¢F†—2æf–Â†æWrTW'&÷"‚'&VÖ÷fVB"ÂG¶¦ö"æ¦ö%G—RÇÂ&¦ö"'ÒG·V–GÒv2&VÖ÷fVBv—F†÷WBâVæF–ævÂ²Fƒ¢ö¦ö'2òG·V–GÖÒ’“°¢Ð¢Ð¢f–Â†W'"’°¢F†—2æf–æ—6‚‚‚’ÓâF†—2ç&V¦V7B†W'"’“°¢Ð¢f–æ—6‚‡6WGFÆS"’°¢–b‡F†—2æf–æ—6†VB’&WGW&ã°¢F†—2æf–æ—6†VBÒG'VS°¢–b‡F†—2ç7F'EF–ÖW"’6ÆV%F–ÖV÷WB‡F†—2ç7F'EF–ÖW"“°¢–b‡F†—2æFöæUF–ÖW"’6ÆV%F–ÖV÷WB‡F†—2æFöæUF–ÖW"“°¢¦ö%G&6¶W"‡F†—2æ6Æ–VçB’æG&÷'Vâ‡F†—2“°¢F†—2ç&VÆV6UG&6¶W"‚“°¢6WGFÆS"‚“°¢Ð¢Ó°¢gVæ7F–öâÆVæ6„¦ö"†6Æ–VçBÂ7&—FW&–Â÷7BÂ÷F–öç2’°¢6öç7B'Vã"ÒæWr¦ö%'Vâ†6Æ–VçBÂ7&—FW&–Â÷F–öç2“°¢&WGW&â'Vã"æÆVæ6†VB…&öÖ—6Rç&W6öÇfR‚’çF†Vâ‡÷7B’“°¢Ð¢gVæ7F–öâW‡G&7F–öåF&vWB†6Æ–VçBÂ÷F–öç2’°¢6öç7B6Æ—Ò÷F–öç2æ6Æ—°¢–b†6Æ—ÓÓÒfö–B’&WGW&â²6Æ—V–C¢fö–BÂG&6µV–C¢÷F–öç2çG&6µV–BÓ°¢–b‡G—Vöb6Æ—ÓÓÒ'7G&–ær"’&WGW&â²6Æ—V–C¢6Æ—ÂG&6µV–C¢÷F–öç2çG&6µV–BÓ°¢6öç7B6Æ—V–BÒ6Æ—çV–CòçfÇVRóò6Æ—æ–C°¢6öç7BBÒ6Æ—çF‚æÆ7D–æFW„öb‚"ö6Æ—2ò"“°¢6öç7BÆ–Æ—7BÒBâò6Æ—çF‚ç6Æ–6RƒÂB’¢fö–B°¢6öç7BG&6²ÒÆ–Æ—7Bò6Æ–VçBç7F÷&Ræ6VÆÂ‡Æ–Æ—7BÂ'G&6µ÷V–B"’çfÇVR¢fö–B°¢&WGW&â²6Æ—V–BÂG&6µV–C¢÷F–öç2çG&6µV–Bóò‡G—VöbG&6²ÓÓÒ'7G&–ær"bbG&6²òG&6²¢fö–B’Ó°¢Ð¢gVæ7F–öâ'VäW‡G&7F–öâ†6Æ–VçBÂ6W76–öåV–BÂ6öÖÖæBÂ¦ö%G—RÂ÷F–öç2ÂW‡G&Ò·Ò’°¢6öç7B²6Æ—V–BÂG&6µV–BÒÒW‡G&7F–öåF&vWB†6Æ–VçBÂ÷F–öç2“°¢6öç7B6öçFW‡BÒ÷F–öç2æ6öçFW‡Bóò&Ö–â#°¢6öç7B&öG’Ò²6W76–öå÷V–C¢6W76–öåV–BÂââæW‡G&Ó°¢–b†6Æ—V–BÓÒfö–B’&öG•²&6Æ—÷V–B%ÒÒ6Æ—V–C°¢–b†6öçFW‡BÓÒ&Ö–â"’&öG•²&6öçFW‡E÷G—R%ÒÒ6öçFW‡C°¢6öç7B'Vä÷F–öç2Ò·Ó°¢–b†÷F–öç2ç7F'EF–ÖV÷WD×2ÓÒfö–B’'Vä÷F–öç2ç7F'EF–ÖV÷WD×2Ò÷F–öç2ç7F'EF–ÖV÷WD×3°¢–b†÷F–öç2çF–ÖV÷WD×2ÓÒfö–B’'Vä÷F–öç2çF–ÖV÷WD×2Ò÷F–öç2çF–ÖV÷WD×3°¢6öç7B7&—FW&–Ò²6W76–öåV–BÂ¦ö%G—RÓ°¢–b‡G&6µV–BÓÒfö–B’7&—FW&–çF&vWEV–BÒG&6µV–C°¢&WGW&âÆVæ6„¦ö"†6Æ–VçBÂ7&—FW&–Â‚’Óâ6Æ–VçBç&rç÷7B†÷6W76–öç2òG·6W76–öåV–GÒö6öçFW‡G2òG¶6öçFW‡GÒö6öÖÖæG2òG¶6öÖÖæGÖÂ&öG’’Â'Vä÷F–öç2“°¢Ð ¢òò7&2öÖöFVÂöÇ—&–72çG0¢f"äõõ4õU$4RÒõå³ÕÒ¢Bó°¢f"6W76–öåV–DöbÒ‡F‚’ÓâF‚ç7Æ—B‚"ò"•³%Òóò"#°¢gVæ7F–öâ&WV—&UFW‡B‡FW‡BÂv†B’°¢–b‡G—VöbFW‡BÓÒ'7G&–ær"ÇÂFW‡BÓÓÒ""’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"ÂG·v†GÒ×W7B&RæöâÖV×G’7G&–æv“°¢&WGW&âFW‡C°¢Ð¢f"Ç—&–2Ò6Æ72W‡FVæG2æöFR°¢&÷v–C°¢ò¢¢v†W&RF†RÆ–æR7F'G3¢F–6²f÷"'VÆW"Æ–æRÂææ÷6V6öæG2–çFò—G26÷W&6Rf÷"G&ç67&–&VBöæRâ¢ð¢Æö6F–öã°¢ò¢¢†÷rÆöærF†RÆ–æRÆ7G2Â–âF†R6ÖRVæ—G22´Æ–æ²Æö6F–öçÒâ¢ð¢ÆVæwFƒ°¢FW‡C°¢ò¢¢F†RVF–ò6÷W&6RG&ç67&–&VBÆ–æR6ÖRg&öÓ²ÅTäw2æ–ÂV–Bf÷"'VÆW"Æ–æRâ¢ð¢6÷W&6UV–C°¢ò¢¢F†RÆ–æRw2v÷&G2v—F‚F†V—"F–Ö–ærÂv†VâÅTä†2—B†G&ç67&–&VBÆ–æR’â¢ð¢v÷&G3°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂF‚’°¢7WW"†6Æ–VçBÂF‚“°¢F†—2ç&÷v–BÒF†—2ç&÷‚'&÷v–B"“°¢F†—2æÆö6F–öâÒF†—2ç&÷‚&Æö6F–öâ"“°¢F†—2æÆVæwF‚ÒF†—2ç&÷‚&ÆVæwF‚"“°¢F†—2çFW‡BÒF†—2ç&÷‚'FW‡B"“°¢F†—2ç6÷W&6UV–BÒF†—2ç&÷‚'6÷W&6U÷V–B"“°¢6öç7B&rÒF†—2ç&÷‚'v÷&G2"“°¢F†—2çv÷&G2ÒFW&—fVB…·&uÒÂ‚’Óâ'6Uv÷&G2‡&rçfÇVR’Â²F—7F–æ7C¢G'VRÒ“°¢Ð¢ò¢ ¢¢v†WF†W"F†RÆ–æRv2G&ç67&–&VBg&öÒ&V6÷&F–æs¢—BæÖW26÷W&6RÂæB—G0¢¢´Æ–æ²Æö6F–öçÒ—2ææ÷6V6öæG2–çFòF†B6÷W&6R&F†W"F†âF–6²à¢ ¢¢W†×ÆP¢¢6öç7BÆ–æW2Ò6W76–öâæÇ—&–72ç6÷'FVBæf–ÇFW"‚†Â’ÓâÂçG&ç67&–&VB“²òòF†R'VÆW"w2Â–âF–6·0¢¢ð¢vWBG&ç67&–&VB‚’°¢&WGW&âäõõ4õU$4RçFW7B‡F†—2ç6÷W&6UV–BçfÇVRóò""“°¢Ð¢vWB&÷r‚’°¢&WGW&âF†—2ç&÷v–BçfÇVRóòçVÖ&W"‡F†—2æ–B“°¢Ð¢vWB6W76–öåV–B‚’°¢&WGW&â6W76–öåV–Döb‡F†—2çF‚“°¢Ð¢7–æ2VF—B†f–VÆG2ÂFöæRÂv†B’°¢F†—2æ76W'DÆ—fR‚“°¢6öç7B6÷W&6RÒF†—2çG&ç67&–&VBò²6÷W&6U÷V–C¢F†—2ç6÷W&6UV–BçfÇVRÒ¢·Ó°¢v—BF†—2çv—&Rç÷7B†÷6W76–öç2òG·F†—2ç6W76–öåV–GÒ÷6WEöÇ—&–6Â²6W76–öå÷V–C¢F†—2ç6W76–öåV–BÂ&÷v–C¢F†—2ç&÷rÂââç6÷W&6RÂââæf–VÆG2Ò“°¢v—B6WGFÆR†FöæRÂv†BÂ²Fƒ¢F†—2çF‚ÂF—7÷6VC¢‚’ÓâF†—2æF—7÷6VBÂ&Vg&W6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&RæÆöB‡F†—2çF‚Â²6†–ÆG&Vã¢fÇ6RÂ6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ’ÂfÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚’Ò“°¢Ð¢ò¢ ¢¢6†ævRF†RÆ–æRw2FW‡BæB&W6öÇfRöæ6RÅTä6†÷w2—BâöæRVæFòVçG'’âF†Rv÷&G2æBF†V— ¢¢F–Ö–æw2&RÆVgB2F†W’vW&Râ&V¦V7G2v—F‚÷WEööe÷&ævVf÷"âV×G’7G&–ær„ÅTäv÷VÆ@¢¢–væ÷&R—B“²Fò&VÖ÷fRÆ–æRÂ´Æ–æ²FVÆWFWÒ—Bà¢ ¢¢W†×ÆRv—BÆ–æRç6WEFW‡B‚t†W&R6öÖW2F†R7Vâr“°¢¢ð¢7–æ26WEFW‡B‡FW‡B’°¢6öç7BvçFVBÒ&WV—&UFW‡B‡FW‡BÂ&Ç—&–2FW‡B"“°¢–b‡F†—2çFW‡BçfÇVRÓÓÒvçFVB’&WGW&ã°¢v—BF†—2æVF—B‡²FW‡C¢vçFVBÒÂ‚’ÓâF†—2çFW‡BçfÇVRÓÓÒvçFVBÂ'6WBÇ—&–2FW‡B"“°¢Ð¢ò¢ ¢¢Ö÷fRF†RÆ–æRFòÆö6F–öæÂ–â—G2÷vâVæ—G3¢F–6²f÷"'VÆW"Æ–æRÂææ÷6V6öæG2–çFð¢¢—G26÷W&6Rf÷"G&ç67&–&VBöæRâæ÷F†W"Æ–æRöbF†R6ÖR¶–æBÇ&VG’BÆö6F–öæ—0¢¢&WÆ6VBÂ2–âÅTä†f7BS2’âöæRVæFòVçG'’à¢ ¢¢W†×ÆRv—BÆ–æRæÖ÷fUFò†Æ–æRæÆö6F–öâçfÇVR²ÇVæåt„ôÄUôäõDR“°¢¢ð¢7–æ2Ö÷fUFò†Æö6F–öâ’°¢&WV—&UF–6²†Æö6F–öâÂ&Ç—&–2Æö6F–öâ"“°¢–b‡F†—2æÆö6F–öâçfÇVRÓÓÒÆö6F–öâ’&WGW&ã°¢v—BF†—2æVF—B‡²Æö6F–öâÒÂ‚’ÓâF†—2æÆö6F–öâçfÇVRÓÓÒÆö6F–öâÂ&Ö÷fRÇ—&–2"“°¢Ð¢ò¢ ¢¢FVÆWFRF†—2Æ–æRæB&W6öÇfRöæ6R—B†2ÆVgB´Æ–æ²Ç—&–77ÒâöæRVæFòVçG'’à¢ ¢¢W†×ÆRv—BÆ–æRæFVÆWFR‚“°¢¢ð¢7–æ2FVÆWFR‚’°¢F†—2æ76W'DÆ—fR‚“°¢v—BF†—2çv—&Rç÷7B†÷6W76–öç2òG·F†—2ç6W76–öåV–GÒöFVÆWFUöÇ—&–6Â²6W76–öå÷V–C¢F†—2ç6W76–öåV–BÂ&÷v–C¢F†—2ç&÷rÒ“°¢6öç7B&VçBÒF†—2çF‚ç6Æ–6RƒÂF†—2çF‚æÆ7D–æFW„öb‚"ò"’“°¢v—B6WGFÆR‚‚’Óâ‡F†—2æ6Æ–VçBç7F÷&Ræ6†–ÆG&Vâ‡&VçB’çfÇVRóòµÒ’æ–æ6ÇVFW2‡F†—2æ–B’Â&FVÆWFRÇ—&–2"Â°¢Fƒ¢F†—2çF‚À¢&Vg&W6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&RæÆöB‡&VçBÂ²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ’À¢fÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚¢Ò“°¢Ð¢Ó°¢f"Ç—&–72Ò6Æ72W‡FVæG26öÆÆV7F–öâ°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂ6W76–öåF‚’°¢7WW"†6Æ–VçBÂG·6W76–öåF‡ÒöÇ—&–76Â‡’ÓâæWrÇ—&–2†6Æ–VçBÂ’Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢F†—2ç6W76–öåV–BÒ6W76–öåF‚ç6Æ–6R‡6W76–öåF‚æÆ7D–æFW„öb‚"ò"’²“°¢Ð¢6W76–öåV–C°¢ò¢ ¢¢G&ç67&–&RF†RÇ—&–72öb6Æ—Â÷"öbF†RVF—B6öçFW‡Bw26VÆV7F–öâÂ2ÅTäw2G&ç67&–&P¢¢Ç—&–72FöW3¢W‡G&7EöÇ—&–76Âv†–6‚'Vç22Ç—&–5÷G&ç67&—F–öæ¦ö"†f7G2#Â#B’à¢¢F†RG&ç67&–&VBÆ–æW2'&—fR–âF†—2Æ—7BÂV6‚æÖ–ær—G26÷W&6RæBÆ6VB–à¢¢ææ÷6V6öæG2–çFò—B†f7BS"“²v—F‚FEFõ'VÆW&ÅTäÇ6òw&—FW2'VÆW"Æ–æW2–âF–6·2à¢¢F†R&WGW&æVB´Æ–æ²¦ö%'VçÒ&W÷'G2&öw&W72æB&W6öÇfW2v†VâF†R¦ö"6ö×ÆWFW2Âv—F€¢¢V×G“¢G'VVv†VâF†W&Rv2æ÷F†–ærFòG&ç67&–&Rà¢ ¢¢W†×ÆP¢¢6öç7B'VâÒ6W76–öâæÇ—&–72çG&ç67&–&R‡²6Æ—Â&÷f–FW#¢†v—B6W76–öâæÇ—&–72ç&÷f–FW'2‚’’æFVfVÇE&÷f–FW"Ò“°¢¢v—B'Vã°¢¢6W76–öâæÇ—&–72ç6÷'FVBæf–ÇFW"‚†Â’ÓâÂç6÷W&6UV–BçfÇVRÓÓÒ6Æ—ç6÷W&6UV–BçfÇVR’æÖ‚†Â’ÓâÂçFW‡BçfÇVR“°¢¢ð¢G&ç67&–&R†÷F–öç2Ò·Ò’°¢6öç7BW‡G&Ò·Ó°¢–b†÷F–öç2ç&÷f–FW"ÓÒfö–B’W‡G&²'&÷f–FW"%ÒÒ÷F–öç2ç&÷f–FW#°¢–b†÷F–öç2æFEFõ'VÆW"ÓÒfö–B’W‡G&²&FE÷Fõ÷6W76–öâ%ÒÒ÷F–öç2æFEFõ'VÆW#°¢&WGW&â'VäW‡G&7F–öâ‡F†—2æ6Æ–VçBÂF†—2ç6W76–öåV–BÂ&W‡G&7EöÇ—&–72"Â&Ç—&–5÷G&ç67&—F–öâ"Â÷F–öç2ÂW‡G&“°¢Ð¢ò¢ ¢¢&VBv†–6‚G&ç67&—F–öâ&÷f–FW'2ÅTä†2âÅTä6ö×WFW2F†W6Rv†Vâ6¶VBæBW6†W0¢¢æò6†ævR†f7B#B’Â6òF†—2—2&VBÂæ÷B&÷à¢ ¢¢W†×ÆP¢¢6öç7B²f–Æ&ÆRÂ&÷f–FW'2ÂFVfVÇE&÷f–FW"ÒÒv—B6W76–öâæÇ—&–72ç&÷f–FW'2‚“°¢¢ð¢7–æ2&÷f–FW'2‚’°¢6öç7B&WÇ’Òv—BF†—2æ6Æ–VçBç&rævWB‚"öÇ—&–5÷G&ç67&—F–öâ"Â²6†–ÆG&Vã¢fÇ6RÂ6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢6öç7B&÷2Ò&WÇ’bbG—Vöb&WÇ•²'&÷W'F–W2%ÒÓÓÒ&ö&¦V7B"bb&WÇ•²'&÷W'F–W2%ÒÓÒçVÆÂò&WÇ•²'&÷W'F–W2%Ò¢&WÇ’óò·Ó°¢6öç7BVçw&"Ò‡b’ÓâbbbG—VöbbÓÓÒ&ö&¦V7B"bb'&’æ—4'&’‡b’bb'fÇVR"–âbòbçfÇVR¢c°¢6öç7BÆ—7BÒVçw&"‡&÷5²'&÷f–FW'2%Ò“°¢6öç7BFVbÒVçw&"‡&÷5²&FVfVÇE÷&÷f–FW"%Ò“°¢&WGW&â°¢f–Æ&ÆS¢Vçw&"‡&÷5²&f–Æ&ÆR%Ò’ÓÓÒG'VRÀ¢&÷f–FW'3¢'&’æ—4'&’†Æ—7B’òÆ—7BæÖ…7G&–ær’¢µÒÀ¢FVfVÇE&÷f–FW#¢G—VöbFVbÓÓÒ'7G&–ær"òFVb¢" ¢Ó°¢Ð¢ò¢ ¢¢F†RÆ–æW2'’´Æ–æ²Ç—&–2æÆö6F–öçÒâ'VÆW"æBG&ç67&–&VBÆ–æW2&R–âF–ffW&VçBVæ—G2À¢¢6ò6÷'Bv—F†–âöæR¶–æBà¢ ¢¢W†×ÆP¢¢6W76–öâæÇ—&–72ç6÷'FVBæf–ÇFW"‚†Â’ÓâÂç6÷W&6UV–BçfÇVRÓÓÒ6÷W&6Ræ–B’æÖ‚†Â’ÓâÂçFW‡BçfÇVR“°¢¢ð¢vWB6÷'FVB‚’°¢&WGW&â²ââçF†—2æ—FV×5Òç6÷'B‚†Â"’Óâ†æÆö6F–öâçfÇVRóò’Ò†"æÆö6F–öâçfÇVRóò’“°¢Ð¢ò¢ ¢¢FBÆ–æRBÆö6F–öææB&W6öÇfRFò—Böæ6R—B—2Æ—7FVBâ'VÆW"Æ–æR'’FVfVÇBÀ¢¢BF–6³²v—F‚6÷W&6UV–FÂÆ–æRöbF†B&V6÷&F–ærw2Ç—&–72ÂBææ÷6V6öæG2–çFò—Bà¢¢Æ–æRöbF†R6ÖR¶–æBÇ&VG’BÆö6F–öæ—2&WÆ6VBÂ2–âÅTä†f7BS2’âöæP¢¢VæFòVçG'’à¢ ¢¢W†×ÆP¢¢6öç7BÆ–æRÒv—B6W76–öâæÇ—&–72æFB„ÇVæåt„ôÄUôäõDR¢‚Âu6V6öæBfW'6Rr“°¢¢ð¢7–æ2FB†Æö6F–öâÂFW‡BÂ÷F–öç2Ò·Ò’°¢&WV—&UF–6²†Æö6F–öâÂ&Ç—&–2Æö6F–öâ"“°¢&WV—&UFW‡B‡FW‡BÂ&Ç—&–2FW‡B"“°¢–b†÷F–öç2æÆVæwF‚ÓÒfö–B’&WV—&UF–6²†÷F–öç2æÆVæwF‚Â&Ç—&–2ÆVæwF‚"“°¢v—BF†—2æÆöB‚“°¢6öç7B6W76–öåV–BÒ6W76–öåV–Döb‡F†—2çF‚“°¢6öç7B¶W’Ò†Â’ÓâG¶ÂæÆö6F–öâçfÇVW×ÂG¶ÂçFW‡BçfÇVW×ÂG¶ÂçG&ç67&–&VBòÂç6÷W&6UV–BçfÇVR¢"'Ö°¢6öç7BvçFVBÒG¶Æö6F–öç×ÂG·FW‡G×ÂG¶÷F–öç2ç6÷W&6UV–Bóò"'Ö°¢6öç7B&Vf÷&RÒæWrÖ‡F†—2æ—FV×2æÖ‚†Â’Óâ¶Âæ–BÂ¶W’†Â•Ò’“°¢6öç7B–ÆöBÒ²6W76–öå÷V–C¢6W76–öåV–BÂÆö6F–öâÂFW‡BÓ°¢–b†÷F–öç2æÆVæwF‚ÓÒfö–B’–ÆöE²&ÆVæwF‚%ÒÒ÷F–öç2æÆVæwFƒ°¢–b†÷F–öç2ç6÷W&6UV–BÓÒfö–B’–ÆöE²'6÷W&6U÷V–B%ÒÒ÷F–öç2ç6÷W&6UV–C°¢v—BF†—2æ6Æ–VçBç&rç÷7B†÷6W76–öç2òG·6W76–öåV–GÒ÷6WEöÇ—&–6Â–ÆöB“°¢6öç7BÇ&VG’Ò²ââæ&Vf÷&RçfÇVW2‚•Òæ–æ6ÇVFW2‡vçFVB“°¢6öç7B—4—BÒ†Â’Óâ¶W’†Â’ÓÓÒvçFVBbb†Ç&VG’ÇÂ&Vf÷&RævWB†Âæ–B’ÓÒvçFVB“°¢v—B6WGFÆR‚‚’ÓâF†—2æ—FV×2ç6öÖR†—4—B’Â&FBÇ—&–2"Â°¢Fƒ¢F†—2çF‚À¢&Vg&W6ƒ¢‚’ÓâF†—2ç&VÆöB‚’À¢fÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚¢Ò“°¢&WGW&âF†—2æ—FV×2æf–æB†—4—B“°¢Ð¢Ó°¢gVæ7F–öâ'6Uv÷&G2†§6öâ’°¢–b‚§6öâ’&WGW&âµÓ°¢G'’°¢6öç7Bv÷&G2Ò¥4ôâç'6R†§6öâ’çv÷&G3°¢–b‚'&’æ—4'&’‡v÷&G2’’&WGW&âµÓ°¢&WGW&âv÷&G2æfÆDÖ‚‡r’Óâ°¢6öç7B²v÷&BÂöfg6WBÂÆVæwF‚ÒÒróò·Ó°¢&WGW&âG—Vöbv÷&BÓÓÒ'7G&–ær"ò·²v÷&BÂöfg6WC¢çVÖ&W"†öfg6WB’ÇÂÂÆVæwFƒ¢çVÖ&W"†ÆVæwF‚’ÇÂÕÒ¢µÓ°¢Ò“°¢Ò6F6‚°¢&WGW&âµÓ°¢Ð¢Ð ¢òò7&2öÖöFVÂövÆö&Â×7F÷&vRçG0¢f"äÔRÒõåµâõÒ²Bó°¢f"vÆö&Å7F÷&vT6öçFW‡BÒ6Æ72°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂæÖRÂv†BÒ'7F÷&vRæ6öçFW‡B‚’"’°¢F†—2æ6Æ–VçBÒ6Æ–VçC°¢–b‡G—VöbæÖRÓÒ'7G&–ær"ÇÂäÔRçFW7B†æÖR’’°¢F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"ÂG·v†GÓ¢"Gµ7G&–ær†æÖR—Ò"—2æ÷B6öçFW‡BæÖR†æ÷BV×G’Âæò"ò"–“°¢Ð¢F†—2ææÖRÒæÖS°¢Ð¢6Æ–VçC°¢ò¢¢F†R6öçFW‡Bw2æÖRÂF†R÷&VfW&Væ6W66öçFW‡BF†RfÇVW2Æ—fR–ââ¢ð¢æÖS°¢–æ—F–Æ—6VBÒò¢õõU$Uõò¢òæWr6WB‚“°¢ò¢¢F†R6öææV7F–öâF†R¶W—2–â–æ—F–Æ—6VFvW&R–æ—F–Æ—6VBöââ¢ð¢–æ—F–Æ—6VDöâÒÓ°¢ò¢ ¢¢F†RfÇVR7F÷&VBVæFW"¶W–Â÷"VæFVf–æVFv†VâF†W&R—2æöæRâÅTä&VG26öçFW‡@¢¢g&öÒF—6²öæÇ’v†Vâ¶W’–â—B—2–æ—F–Æ—6VB†f7B#3"’Â6òF†—2–æ—F–Æ—6W2¶W– ¢¢f—'7C²âW†—7F–ærfÇVR—2¶WBà¢ ¢¢W†×ÆP¢¢6öç7BÆ7BÒv—B7F÷&RævWCÇ7G&–æsâ‚vÆ7E&W6WBr“°¢¢ð¢7–æ2vWB†¶W’’°¢v—BF†—2æ–æ—B†¶W’“°¢6öç7BæöFRÒv—BF†—2æ6Æ–VçBç&rævWB†÷&VfW&Væ6W2òG·F†—2ææÖWÖÂ²&÷W'F–W3¢G'VRÒ“°¢6öç7BfÇVRÒæöFSòç&÷W'F–W3òå¶¶W•ÓòçfÇVS°¢&WGW&âfÇVRóòfö–B°¢Ð¢ò¢ ¢¢7F÷&RfÇVV†ç’¥4ôâ’VæFW"¶W–Â&WÆ6–ærv†Bv2F†W&RâÅTäw&—FW2—BFòF—6²@¢¢öæ6R†f7B#3"’âVæFVf–æVFæBçVÆÆ6ÆV"—BÂ2´Æ–æ²&VÖ÷fWÒFöW2à¢ ¢¢W†×ÆP¢¢v—B7F÷&Rç6WB‚vÆ7E&W6WBrÂ&W6WBçV–B“°¢¢ð¢7–æ26WB†¶W’ÂfÇVR’°¢v—BF†—2æ–æ—B†¶W’“°¢v—BF†—2æ6Æ–VçBç&rç6WB†÷&VfW&Væ6W2òG·F†—2ææÖWÒòG¶¶W—ÖÂfÇVRÓÓÒfö–BòçVÆÂ¢fÇVR“°¢Ð¢ò¢ ¢¢6ÆV"¶W–Â6ò´Æ–æ²vWGÒç7vW'2VæFVf–æVFâÅTä†2æòv’Fò&VÖ÷fR¶W’Â6òF†—0¢¢7F÷&W2çVÆÆ†f7B#cr’à¢ ¢¢W†×ÆP¢¢v—B7F÷&Rç&VÖ÷fR‚vÆ7E&W6WBr“°¢¢ð¢&VÖ÷fR†¶W’’°¢&WGW&âF†—2ç6WB†¶W’ÂçVÆÂ“°¢Ð¢7–æ2–æ—B†¶W’’°¢–b‡G—Vöb¶W’ÓÒ'7G&–ær"ÇÂäÔRçFW7B†¶W’’’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â7F÷&vS¢"Gµ7G&–ær†¶W’—Ò"—2æ÷B¶W’æÖR†æ÷BV×G’Âæò"ò"–“°¢6öç7B6öææV7F–öâÒF†—2æ6Æ–VçBç7F÷&vRæ6öææV7F–öã°¢–b‡F†—2æ–æ—F–Æ—6VDöâÓÒ6öææV7F–öâ’°¢F†—2æ–æ—F–Æ—6VBæ6ÆV"‚“°¢F†—2æ–æ—F–Æ—6VDöâÒ6öææV7F–öã°¢Ð¢–b‡F†—2æ–æ—F–Æ—6VBæ†2†¶W’’’&WGW&ã°¢v—BF†—2æ6Æ–VçBç&rç÷7B‚"÷&VfW&Væ6W2ö–æ—E÷&VfW&Væ6R"Â²6öçFW‡C¢F†—2ææÖRÂ&VfW&Væ6S¢¶W’Ò“°¢F†—2æ–æ—F–Æ—6VBæFB†¶W’“°¢Ð¢Ó°¢f"vÆö&Å7F÷&vRÒ6Æ72°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçB’°¢F†—2æ6Æ–VçBÒ6Æ–VçC°¢ÆWBv2Ò6Æ–VçBç&ræ6öææV7FVC°¢6Æ–VçBç&ræöå7FGW2‚†æ÷r’Óâ°¢–b†æ÷rÓÓÒ&6öææV7FVB"bbv2’F†—2æ6öææV7F–öâ²³°¢v2Òæ÷rÓÓÒ&6öææV7FVB#°¢Ò“°¢Ð¢6Æ–VçC°¢'”æÖRÒò¢õõU$Uõò¢òæWrÖ‚“°¢ò¢ ¢¢–çFW&æÂ6÷VçG26öææV7F–öç3¢V6‚&V6öææV7BÖ’&RFòÅTäF†B&W7F'FVBÂv†–6‚&VG0¢¢6öçFW‡Bg&öÒF—6²v–âöæÇ’öæ6R¶W’–â—B—2–æ—F–Æ—6VB†f7B#3"’à¢¢ð¢6öææV7F–öâÒ°¢ò¢ ¢¢F†R6öçFW‡BæÖV¢ç’æÖRF†B—2æ÷BV×G’æB†2æòöâ6öçFW‡G2&R6†&VBÂ6ð¢¢W6R–÷W"FBöâw2&WfW'6RÔDå2–BÂ÷"–÷W"–BÇW27Vff—‚f÷"V6‚¶–æBöbFF¢¢†6öÒæW†×ÆRæ×’ÖFBÖöâç&W6WG6’à¢ ¢¢W†×ÆP¢¢6öç7B7F÷&RÒÇVæç7F÷&vRæ6öçFW‡B‚v6öÒæW†×ÆRæ×’ÖFBÖöâr“°¢¢6öç7B&W6WG2ÒÇVæç7F÷&vRæ6öçFW‡B‚v6öÒæW†×ÆRæ×’ÖFBÖöâç&W6WG2r“°¢¢ð¢6öçFW‡B†æÖR’°¢ÆWB7G‚ÒF†—2æ'”æÖRævWB†æÖR“°¢–b‚7G‚’°¢7G‚ÒæWrvÆö&Å7F÷&vT6öçFW‡B‡F†—2æ6Æ–VçBÂæÖR“°¢F†—2æ'”æÖRç6WB†æÖRÂ7G‚“°¢Ð¢&WGW&â7Gƒ°¢Ð¢Ó° ¢òò7&2öÖöFVÂ÷&VfW&Væ6RÖ6öçFW‡BçG0¢f"&VfW&Væ6T6öçFW‡BÒ6Æ72W‡FVæG2vÆö&Å7F÷&vT6öçFW‡B°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂæÖR’°¢7WW"†6Æ–VçBÂæÖRÂ'&VfW&Væ6W2æ6öçFW‡B‚’"“°¢Ð¢Ó° ¢òò7&2öÖöFVÂöW'&÷"Öæ÷F–6W2çG0¢f"W'&÷$æ÷F–6RÒ6Æ72W‡FVæG2æöFR°¢V–C°¢ò¢¢v†VâÅTä&—6VB—BÂ–â6V6öæG26–æ6RF†RWö6ƒ²&WVBöbF†R6ÖRæ÷F–6RGfæ6W2—Bâ¢ð¢F–ÖW7F×°¢ÆWfVÃ°¢ò¢¢F†RW'&÷"6öFRÂRærâV7'bæÆVæ6…öf–ÆVFâ¢ð¢6öFS°¢ò¢¢F†RF—FÆRÅTä6†÷w2ÂRærâ$õTâ”âÅTä"â¢ð¢F—FÆS°¢ò¢¢F†RFWF–Ã¢FW‡BÂ÷"¥4ôâö&¦V7B2FW‡B†â76W'Bw2—2¶W'&÷"ÂgVæ7F–öâÂf–ÆRÂÆ–æWÖ’â¢ð¢–ÆöC°¢ò¢¢F†RÆ&VÂöbF†Ræ÷F–6Rw2'WGFöâÂv†Vâ—B†2öæRâ¢ð¢'WGFöåF—FÆS°¢ò¢¢F†Ræ÷F–6RF†—2öæR&VÆöæw2FòÂv†Vâ—B—2'Böbæ÷F†W"â¢ð¢&VçEV–C°¢ò¢¢F†Rw&÷W2—B&VÆöæw2FòÂ'6VBg&öÒÅTäw2¥4ôâFW‡Bâ¢ð¢w&÷W3°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂF‚’°¢7WW"†6Æ–VçBÂF‚“°¢F†—2çV–BÒF†—2ç&÷‚'V–B"“°¢F†—2çF–ÖW7F×ÒF†—2ç&÷‚&W'&÷%÷F–ÖW7F×"“°¢F†—2æÆWfVÂÒF†—2ç&÷‚&W'&÷%öÆWfVÂ"“°¢F†—2æ6öFRÒF†—2ç&÷‚&W'&÷%ö6öFR"“°¢F†—2çF—FÆRÒF†—2ç&÷‚&W'&÷%÷F—FÆR"“°¢F†—2ç–ÆöBÒF†—2ç&÷‚&W'&÷%÷–ÆöB"“°¢F†—2æ'WGFöåF—FÆRÒF†—2ç&÷‚&W'&÷%ö'Få÷F—FÆR"“°¢F†—2ç&VçEV–BÒF†—2ç&÷‚&W'&÷%÷&VçE÷WV–B"“°¢6öç7B&rÒF†—2ç&÷‚&W'&÷%öw&÷W"“°¢F†—2æw&÷W2ÒFW&—fVB…·&uÒÂ‚’Óâ'6Tw&÷W2‡&rçfÇVR’Â²F—7F–æ7C¢G'VRÒ“°¢Ð¢Ó°¢f"W'&÷$æ÷F–6W2Ò6Æ72W‡FVæG26öÆÆV7F–öâ°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçB’°¢7WW"†6Æ–VçBÂ"öW'&÷'2"Â‡’ÓâæWrW'&÷$æ÷F–6R†6Æ–VçBÂ’Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢Ð¢ò¢ ¢¢F†Ræ÷F–6W2ÂæWvW7Bf—'7Bà¢ ¢¢W†×ÆP¢¢6öç7BÆFW7BÒÇVææW'&÷'2ç6÷'FVE³Ó°¢¢ð¢vWB6÷'FVB‚’°¢&WGW&â²ââçF†—2æ—FV×5Òç6÷'B‚†Â"’Óâ†"çF–ÖW7F×çfÇVRóò’Ò†çF–ÖW7F×çfÇVRóò’“°¢Ð¢Ó°¢gVæ7F–öâ'6Tw&÷W2‡fÇVR’°¢–b„'&’æ—4'&’‡fÇVR’’&WGW&âfÇVRæf–ÇFW"‚†r’ÓâG—VöbrÓÓÒ'7G&–ær"“°¢–b‡G—VöbfÇVRÓÒ'7G&–ær"ÇÂfÇVRÓÓÒ""’&WGW&âµÓ°¢G'’°¢6öç7B'6VBÒ¥4ôâç'6R‡fÇVR“°¢&WGW&â'&’æ—4'&’‡'6VB’ò'6VBæf–ÇFW"‚†r’ÓâG—VöbrÓÓÒ'7G&–ær"’¢·fÇVUÓ°¢Ò6F6‚°¢&WGW&â·fÇVUÓ°¢Ð¢Ð ¢òò7&2öÖöFVÂöw&÷W2çG0¢f"u$õUôEE$”%UDU2Ò²&VF—B"Â&Ö—‚"Â'ÇVv–â"Â'6VæB%Ó°¢f"V–DöbÒ†2’ÓâG—Vöb2ÓÓÒ'7G&–ær"ò2¢2æ–C°¢gVæ7F–öâ'6TGG&–'WFW2†77b’°¢–b‡G—Vöb77bÓÒ'7G&–ær"’&WGW&âfö–B°¢6öç7B6VVâÒæWr6WB†77bç7Æ—B‚õ²ÂÒò’“°¢&WGW&âu$õUôEE$”%UDU2æf–ÇFW"‚†’Óâ6VVâæ†2†’“°¢Ð¢gVæ7F–öâGG&–'WFW477b†GG&–'WFW2Âv†B’°¢6öç7BÆ—7BÒG—VöbGG&–'WFW2ÓÓÒ'7G&–ær"ò¶GG&–'WFW5Ò¢²ââæGG&–'WFW5Ó°¢–b‚Æ—7BæÆVæwF‚ÇÂÆ—7Bç6öÖR‚†’Óâu$õUôEE$”%UDU2æ–æ6ÇVFW2†’’’°¢F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"ÂG·v†GÓ¢GG&–'WFW2×W7B&RöæR÷"Ö÷&RöbG´u$õUôEE$”%UDU2æ¦ö–â‚"Â"—Ö“°¢Ð¢&WGW&âu$õUôEE$”%UDU2æf–ÇFW"‚†’ÓâÆ—7Bæ–æ6ÇVFW2†’’æ¦ö–â‚"Â"“°¢Ð¢f"w&÷WÖVÖ&W%&÷rÒ6Æ72W‡FVæG2æöFR°¢G&6µV–C°¢'W5V–C°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂF‚’°¢7WW"†6Æ–VçBÂF‚“°¢F†—2çG&6µV–BÒF†—2ç&÷‚'G&6µ÷V–B"“°¢F†—2æ'W5V–BÒF†—2ç&÷‚&'W5÷V–B"“°¢Ð¢Ó°¢f"w&÷WÒ6Æ72W‡FVæG2æöFR°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂF‚Â6W76–öåV–B’°¢7WW"†6Æ–VçBÂF‚“°¢F†—2ç6W76–öåV–BÒ6W76–öåV–C°¢F†—2ææÖRÒF†—2ç&÷‚&æÖR"“°¢6öç7B77bÒF†—2ç&÷‚&w&÷WöGG&–'WFW2"“°¢F†—2æGG&–'WFW2ÒFW&—fVB…¶77eÒÂ‚’Óâ'6TGG&–'WFW2†77bçfÇVR’Â²F—7F–æ7C¢G'VRÒ“°¢F†—2æ÷&FW"ÒF†—2ç&÷‚&÷&FW""“°¢F†—2ç&÷w2ÒæWr6öÆÆV7F–öâ†6Æ–VçBÂG·F‡ÒöÖVÖ&W'6Â‡’ÓâæWrw&÷WÖVÖ&W%&÷r†6Æ–VçBÂ’Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢F†—2æÖVÖ&W'2ÒFW&—fVB…·F†—2ç&÷w5ÒÂ‚’Óâ°¢6öç7B÷WBÒµÓ°¢f÷"†6öç7B"öb²ââçF†—2ç&÷w2æ—FV×5Òç6÷'B‚†Â"’ÓâçVÖ&W"†æ–B’ÒçVÖ&W"†"æ–B’’’°¢6öç7BV–BÒ"çG&6µV–BçfÇVRóò"æ'W5V–BçfÇVS°¢–b‡G—VöbV–BÓÓÒ'7G&–ær"bbV–Bbb÷WBæ–æ6ÇVFW2‡V–B’’÷WBçW6‚‡V–B“°¢Ð¢&WGW&â÷WC°¢ÒÂ²F—7F–æ7C¢G'VRÒ“°¢F†—2ç&÷w2æÆöB‚’æ6F6‚‚‚’Óâfö–B“°¢Ð¢6W76–öåV–C°¢æÖS°¢ò¢¢'6VBg&öÒÅTäw2w&÷WöGG&–'WFW655bÂ–âF†R÷&FW"VF—BÂÖ—‚ÂÇVv–âÂ6VæFâ¢ð¢GG&–'WFW3°¢ò¢¢F—7Æ’÷&FW"ÖöærF†R6W76–öâw2w&÷W2Âg&öÒâ¢ð¢÷&FW#°¢ò¢ ¢¢V–G2öbF†RG&6·2æB'W6W2–âF†Rw&÷WÂV6‚öæ6RÂ–âF†R÷&FW"F†W’¦ö–æVBâÆöFV@¢¢v—F‚F†Rw&÷W²föÆÆ÷w2FDÖVÖ&W'6Â&VÖ÷fTÖVÖ&W'6æBÅTäw2÷vâVF—G2à¢ ¢¢W†×ÆP¢¢ræÖVÖ&W'2æöä6†ævR‚‚’Óâ&VæFW"†ræÖVÖ&W'2çfÇVRóòµÒ’“°¢¢ð¢ÖVÖ&W'3°¢&÷w3°¢ò¢¢–çFW&æÂ&W6öÇfRöæ6RF†RÖVÖ&W"&÷w2&R&VBâ¢ð¢ÖVÖ&W'4ÆöFVB‚’°¢&WGW&âF†—2ç&÷w2æÆöB‚’çF†Vâ‚‚’ÓâF†—2ç&÷w2æÖVÖ&W'5&VG’‚’“°¢Ð¢vWB6W76–öâ‚’°¢&WGW&â÷6W76–öç2òG·F†—2ç6W76–öåV–GÖ°¢Ð¢v—Df÷"†FöæRÂv†B’°¢&WGW&â6WGFÆR†FöæRÂv†BÂ²Fƒ¢F†—2çF‚ÂF—7÷6VC¢‚’ÓâF†—2æF—7÷6VBÂ&Vg&W6ƒ¢‚’ÓâF†—2ç&÷w2ç&VÆöB‚’ÂfÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚’Ò“°¢Ð¢ò¢ ¢¢FBG&6·2÷"'W6W2FòF†—2w&÷W–âöæRVæFò7FWÂæB&W6öÇfRöæ6RF†W’6†÷r–à¢¢´Æ–æ²ÖVÖ&W'7Òà¢ ¢¢W†×ÆP¢¢v—Bw&÷WæFDÖVÖ&W'2…·G&6²Â'W2æ–EÒ“°¢¢ð¢7–æ2FDÖVÖ&W'2†6†ææVÇ2’°¢F†—2æ76W'DÆ—fR‚“°¢6öç7BV–G2Ò6†ææVÇ2æÖ‡V–Döb“°¢v—BF†—2çv—&Rç÷7B†G·F†—2ç6W76–öçÒöFEöw&÷WöÖVÖ&W'6Â²V–C¢F†—2æ–BÂG&6·3¢V–G2Ò“°¢v—BF†—2çv—Df÷"‚‚’ÓâV–G2æWfW'’‚‡R’Óâ‡F†—2æÖVÖ&W'2çfÇVRóòµÒ’æ–æ6ÇVFW2‡R’’Â&FBw&÷WÖVÖ&W'2"“°¢Ð¢ò¢ ¢¢F¶RG&6·2÷"'W6W2÷WBöbF†—2w&÷W–âöæRVæFò7FWÂæB&W6öÇfRöæ6RF†W’†fRÆVg@¢¢´Æ–æ²ÖVÖ&W'7ÒâöæRF†B—2æ÷B–â—B—2–væ÷&VBà¢ ¢¢W†×ÆP¢¢v—Bw&÷Wç&VÖ÷fTÖVÖ&W'2…·G&6µÒ“°¢¢ð¢7–æ2&VÖ÷fTÖVÖ&W'2†6†ææVÇ2’°¢F†—2æ76W'DÆ—fR‚“°¢6öç7BV–G2Ò6†ææVÇ2æÖ‡V–Döb“°¢v—BF†—2çv—&Rç÷7B†G·F†—2ç6W76–öçÒ÷&VÖ÷fUöw&÷WöÖVÖ&W'6Â²V–C¢F†—2æ–BÂG&6·3¢V–G2Ò“°¢v—BF†—2çv—Df÷"‚‚’ÓâV–G2ç6öÖR‚‡R’Óâ‡F†—2æÖVÖ&W'2çfÇVRóòµÒ’æ–æ6ÇVFW2‡R’’Â'&VÖ÷fRw&÷WÖVÖ&W'2"“°¢Ð¢ò¢ ¢¢FVÆWFRF†—2w&÷W†—G2G&6·2æB'W6W27F’’æB&W6öÇfRöæ6R—B†2ÆVg@¢¢6W76–öâæw&÷W6à¢ ¢¢W†×ÆP¢¢v—Bw&÷WæFVÆWFR‚“°¢¢ð¢7–æ2FVÆWFR‚’°¢F†—2æ76W'DÆ—fR‚“°¢v—BF†—2çv—&Rç÷7B†G·F†—2ç6W76–öçÒöFVÆWFUöw&÷WÂ²V–C¢F†—2æ–BÒ“°¢6öç7B&VçBÒG·F†—2ç6W76–öçÒöw&÷W6°¢v—B6WGFÆR‚‚’Óâ‡F†—2æ6Æ–VçBç7F÷&Ræ6†–ÆG&Vâ‡&VçB’çfÇVRóòµÒ’æ–æ6ÇVFW2‡F†—2æ–B’Â&FVÆWFRw&÷W"Â°¢Fƒ¢F†—2çF‚À¢&Vg&W6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&RæÆöB‡&VçBÂ²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ’À¢fÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚¢Ò“°¢Ð¢&VÆV6R‚’°¢F†—2ç&÷w2æF—7÷6R‚“°¢Ð¢Ó°¢f"w&÷W2Ò6Æ72W‡FVæG26öÆÆV7F–öâ°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂ6W76–öåF‚Â6W76–öåV–B’°¢7WW"†6Æ–VçBÂG·6W76–öåF‡Òöw&÷W6Â‡’ÓâæWrw&÷W†6Æ–VçBÂÂ6W76–öåV–B’Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢F†—2ç6W76–öåV–BÒ6W76–öåV–C°¢Ð¢6W76–öåV–C°¢ò¢ ¢¢&VBF†Rw&÷W2æBV6‚w&÷Ww2ÖVÖ&W'2à¢ ¢¢W†×ÆP¢¢v—B6W76–öâæw&÷W2æÆöB‚“°¢¢ð¢7–æ2ÆöB‚’°¢v—B7WW"æÆöB‚“°¢v—B&öÖ—6RæÆÂ‡F†—2æ—FV×2æÖ‚†r’ÓâræÖVÖ&W'4ÆöFVB‚’’“°¢Ð¢ò¢¢w&÷W2–âÅTäw2F—7Æ’÷&FW"â¢ð¢vWB6÷'FVB‚’°¢&WGW&â²ââçF†—2æ—FV×5Òç6÷'B‚†Â"’Óâ†æ÷&FW"çfÇVRóò’Ò†"æ÷&FW"çfÇVRóò’“°¢Ð¢ò¢ ¢¢Ö¶Rw&÷W–âöæRVæFò7FWÂVæ&ÆVB–âWfW'’VF—B6öçFW‡BÂæB&W6öÇfRFò—Böæ6R—@¢¢æB—G2ÖVÖ&W'2&R–âF†—2Æ—7B†f7B#R’à¢ ¢¢W†×ÆP¢¢6öç7BrÒv—B6W76–öâæw&÷W2æFB‡²æÖS¢tG'V×2rÂGG&–'WFW3¢²vÖ—‚rÂvVF—BuÒÂÖVÖ&W'3¢¶¶–6²Â6æ&UÒÒ“°¢¢ð¢7–æ2FB†÷F–öç2’°¢6öç7B–ÆöBÒ²w&÷WöGG&–'WFW3¢GG&–'WFW477b†÷F–öç2æGG&–'WFW2Â&w&÷W2æFB‚’"’Ó°¢–b†÷F–öç2ææÖRÓÒfö–B’–ÆöE²&æÖR%ÒÒ÷F–öç2ææÖS°¢6öç7BÖVÖ&W'2Ò†÷F–öç2æÖVÖ&W'2óòµÒ’æÖ‡V–Döb“°¢–b†ÖVÖ&W'2æÆVæwF‚’–ÆöE²'G&6·2%ÒÒÖVÖ&W'3°¢–b†÷F–öç2æÖ¶TæÖUVæ—VRÓÒfö–B’–ÆöE²&Ö¶UöæÖU÷Væ—VR%ÒÒ÷F–öç2æÖ¶TæÖUVæ—VS°¢6öç7B&WÇ’Òv—BF†—2æ6Æ–VçBç&rç÷7B†÷6W76–öç2òG·F†—2ç6W76–öåV–GÒöæWuöw&÷WÂ–ÆöB“°¢6öç7BV–BÒG—Vöb&WÇ“òçV–BÓÓÒ'7G&–ær"ò&WÇ’çV–B¢fö–B°¢–b‚V–B’F‡&÷ræWrTW'&÷"‚&æõöVffV7B"Â&w&÷W2æFB‚“¢ÅTäF–Bæ÷Bç7vW"w&÷WV–B"Â²Fƒ¢F†—2çF‚Ò“°¢v—B6WGFÆR€¢‚’Óâ°¢6öç7BrÒF†—2æ'”–B‡V–B“°¢&WGW&ârÓÒfö–BbbrææÖRçfÇVRÓÒfö–BbbÖVÖ&W'2æWfW'’‚†Ò’Óâ†ræÖVÖ&W'2çfÇVRóòµÒ’æ–æ6ÇVFW2†Ò’“°¢ÒÀ¢&7&VFRw&÷W"À¢²Fƒ¢F†—2çF‚Â&Vg&W6ƒ¢‚’ÓâF†—2ç&VÆöB‚’çF†Vâ‚‚’ÓâF†—2æ'”–B‡V–B“òæÖVÖ&W'4ÆöFVB‚’’ÂfÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚’Ð¢“°¢&WGW&âF†—2æ'”–B‡V–B“°¢Ð¢ò¢ ¢¢Ö÷fRw&÷W6†–âF†R÷&FW"v—fVâ’Fò§W7BgFW"gFW&Â÷"FòF†Rg&öçBv†VâgFW& ¢¢—2çVÆÆ÷"ÆVgB÷WBÂæB&W6öÇfRöæ6RÅTä6†÷w2F†RæWr÷&FW"âÅTäç7vW'2F†R6ÖP¢¢v†WF†W"÷"æ÷B—BÖ÷fVBç—F†–ærÂ6òÖ÷fR—B&VgW6VB&V¦V7G2v—F‚æõöVffV7F ¢¢†f7B#r’à¢ ¢¢W†×ÆP¢¢v—B6W76–öâæw&÷W2ç&V÷&FW"…·fö6Ç5ÒÂ²gFW#¢G'V×2Ò“°¢¢v—B6W76–öâæw&÷W2ç&V÷&FW"…¶G'V×5Ò“²òòFòF†Rg&öç@¢¢ð¢7–æ2&V÷&FW"†w&÷W2Â÷F–öç2Ò·Ò’°¢6öç7BG&vvVBÒw&÷W2æÖ‚†r’ÓâG—VöbrÓÓÒ'7G&–ær"òr¢ræ–B“°¢–b‚G&vvVBæÆVæwF‚’&WGW&ã°¢6öç7BgFW"Ò÷F–öç2ægFW"ÓÒçVÆÂòfö–B¢G—Vöb÷F–öç2ægFW"ÓÓÒ'7G&–ær"ò÷F–öç2ægFW"¢÷F–öç2ægFW"æ–C°¢6öç7B7W'&VçBÒF†—2ç6÷'FVBæÖ‚†r’Óâræ–B“°¢6öç7B&W7BÒ7W'&VçBæf–ÇFW"‚†–B’ÓâG&vvVBæ–æ6ÇVFW2†–B’“°¢6öç7BBÒgFW"ÓÓÒfö–Bò¢&W7Bæ–æFW„öb†gFW"’²°¢6öç7BW‡V7FVBÒ²ââç&W7Bç6Æ–6RƒÂB’ÂââæG&vvVBÂââç&W7Bç6Æ–6R†B•Ó°¢6öç7B–ÆöBÒ²6W76–öå÷V–C¢F†—2ç6W76–öåV–BÂG&vvVE÷V–G3¢G&vvVBÓ°¢–b†gFW"ÓÒfö–B’–ÆöE²&&Vf÷&U÷V–B%ÒÒgFW#°¢v—BF†—2æ6Æ–VçBç&rç÷7B†÷6W76–öç2òG·F†—2ç6W76–öåV–GÒöw&÷Wö6†ævUö÷&FW&Â–ÆöB“°¢v—B6WGFÆR‚‚’ÓâF†—2ç6÷'FVBæÖ‚†r’Óâræ–B’æ¦ö–â‚’ÓÓÒW‡V7FVBæ¦ö–â‚’Â'&V÷&FW"w&÷W2"Â°¢Fƒ¢F†—2çF‚À¢&Vg&W6ƒ¢‚’ÓâF†—2ç&VÆöB‚’À¢fÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚¢Ò“°¢Ð¢ò¢ ¢¢F†RG&6·2æB'W6W2â÷W&F–öâöâG&6¶v÷VÆB&V6‚†f7B#‚“¢F†RVF—B6öçFW‡Bw0¢¢6VÆV7F–öâv†Vâ—B†öÆG2G&6¶ÂVÇ6RG&6¶ÆöæRÂÇW2WfW'’ÖVÖ&W"öbV6‚w&÷WF†@¢¢†öÆG2G&6¶æB6†&W2âGG&–'WFRv—F‚GG&–'WFW6â&VG2öæÇ“²6†ævW2æ÷F†–ærâF†P¢¢V–G26öÖR–âæò'F–7VÆ"÷&FW"à¢ ¢¢W†×ÆP¢¢6öç7BV–G2Òv—B6W76–öâæw&÷W2æffV7FVEG&6·2‡G&6²ÂvÖ—‚r“°¢¢ð¢7–æ2ffV7FVEG&6·2‡G&6²ÂGG&–'WFW2Â÷F–öç2Ò·Ò’°¢6öç7B–ÆöBÒ²G&6µ÷V–C¢V–Döb‡G&6²’Âw&÷WöGG&–'WFW3¢GG&–'WFW477b†GG&–'WFW2Â&ffV7FVEG&6·2‚’"’Ó°¢–b†÷F–öç2æ6öçFW‡EG—RÓÒfö–B’–ÆöE²&6öçFW‡E÷G—R%ÒÒ÷F–öç2æ6öçFW‡EG—S°¢6öç7B&WÇ’Òv—BF†—2æ6Æ–VçBç&rç÷7B†÷6W76–öç2òG·F†—2ç6W76–öåV–GÒöw&÷WöffV7FVE÷G&6·6Â–ÆöB“°¢&WGW&â'&’æ—4'&’‡&WÇ“òçG&6·2’ò&WÇ’çG&6·2æf–ÇFW"‚‡R’ÓâG—VöbRÓÓÒ'7G&–ær"’¢µÓ°¢Ð¢Ó° ¢òò7&2öÖöFVÂ÷&öw&W72çG0¢f"$ôu$U55õ5U$U54”ôåôÔ…ôÕ2Ò&SC°¢7–æ2gVæ7F–öâ7W&W75&öw&W72‡÷7BÂV–BÂ÷F–öç2Ò·Ò’°¢6öç7BÖ„×2Ò÷F–öç2æÖ„×2óò$ôu$U55õ5U$U54”ôåôÔ…ôÕ3°¢–b‚†Ö„×2â’ÇÂçVÖ&W"æ—4f–æ—FR†Ö„×2’’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â7W&W75&öw&W72‚“¢Ö„×2×W7B&R÷6—F—fRçVÖ&W"Âæ÷BGµ7G&–ær†Ö„×2—Ö“°¢v—B÷7B‚&FE÷&öw&W75÷7W&W76–öâ"Â²7W&W76–öå÷V–C¢V–BÒ“°¢6öç7BvRÒvÆö&ÅF†—3°¢ÆWB&VÆV6VBÒfÇ6S°¢ÆWB&VÆV6–æs°¢6öç7BöåvT†–FRÒ‚’Óâ°¢&VÆV6S"‚’æ6F6‚‚‚’Óâfö–B“°¢Ó°¢6öç7BF–ÖW"Ò6WEF–ÖV÷WB‚‚’Óâ°¢&VÆV6S"‚’æ6F6‚‚‚’Óâfö–B“°¢ÒÂÖ„×2“°¢F–ÖW"çVç&Vcòâ‚“°¢vRæFDWfVçDÆ—7FVæW#òâ‚'vV†–FR"ÂöåvT†–FR“°¢6öç7B&VÆV6S"Ò‚’Óâ°¢–b‡&VÆV6–ær’&WGW&â&VÆV6–æs°¢&VÆV6VBÒG'VS°¢6ÆV%F–ÖV÷WB‡F–ÖW"“°¢vRç&VÖ÷fTWfVçDÆ—7FVæW#òâ‚'vV†–FR"ÂöåvT†–FR“°¢&VÆV6–ærÒ÷7B‚'&VÖ÷fU÷&öw&W75÷7W&W76–öâ"Â²7W&W76–öå÷V–C¢V–BÒ’çF†Vâ€¢‚’Óâfö–BÀ¢†W'"’Óâ°¢–b†W'"–ç7Fæ6VöbTW'&÷"bbW'"æ6öFRÓÓÒ'V7'bæ–çfÆ–E÷fÇVR"’&WGW&ã°¢F‡&÷rW'#°¢Ð¢“°¢&WGW&â&VÆV6–æs°¢Ó°¢&WGW&â°¢V–BÀ¢vWB&VÆV6VB‚’°¢&WGW&â&VÆV6VC°¢ÒÀ¢&VÆV6S¢&VÆV6S ¢Ó°¢Ð ¢òò7&2öÖöFVÂ÷7F÷&vRçG0¢gVæ7F–öâ6ÖT§6öâ†Â"’°¢–b†ÓÓÒ"’&WGW&âG'VS°¢–b‡G—VöbÓÒ&ö&¦V7B"ÇÂG—Vöb"ÓÒ&ö&¦V7B"ÇÂÓÓÒçVÆÂÇÂ"ÓÓÒçVÆÂ’&WGW&âfÇ6S°¢–b„'&’æ—4'&’†’ÓÒ'&’æ—4'&’†"’’&WGW&âfÇ6S°¢–b„'&’æ—4'&’†’’°¢6öç7B÷F†W"Ò#°¢&WGW&âæÆVæwF‚ÓÓÒ÷F†W"æÆVæwF‚bbæWfW'’‚‡bÂ’’Óâ6ÖT§6öâ‡bÂ÷F†W%¶•Ò’“°¢Ð¢6öç7B¶Òö&¦V7Bæ¶W—2†“°¢6öç7B¶"Òö&¦V7Bæ¶W—2†"“°¢&WGW&â¶æÆVæwF‚ÓÓÒ¶"æÆVæwF‚bb¶æWfW'’‚†²’Óâö&¦V7Bæ†4÷vâ†"Â²’bb6ÖT§6öâ†¶µÒÂ%¶µÒ’“°¢Ð¢gVæ7F–öâ57F÷&VB‡fÇVR’°¢&WGW&âfÇVRÓÓÒfö–BòçVÆÂ¢¥4ôâç'6R„¥4ôâç7G&–æv–g’‡fÇVR’“°¢Ð¢gVæ7F–öâ&WV—&TæÖR‡fÇVRÂv†B’°¢–b‡G—VöbfÇVRÓÒ'7G&–ær"ÇÂfÇVRÓÓÒ""ÇÂfÇVRæ–æ6ÇVFW2‚"ò"’’°¢F‡&÷ræWrTW'&÷"‚&–çfÆ–E÷fÇVR"ÂG·v†GÒ×W7B&RæöâÖV×G’7G&–ærv—F†÷WBròv“°¢Ð¢&WGW&âfÇVS°¢Ð¢f"7F÷&vT6öçFW‡BÒ6Æ72W‡FVæG2æöFR°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂF‚Â÷væW"’°¢7WW"†6Æ–VçBÂF‚“°¢F†—2æ÷væW"Ò÷væW#°¢F†—2ç&V6÷&G2ÒF†—2æ6†–ÆDæÖW2‚“°¢Ð¢÷væW#°¢ò¢¢æÖW2öbF†—26öçFW‡Bw2&V6÷&G2â¢ð¢&V6÷&G3°¢ò¢¢F†R6öçFW‡Bw2&WfW'6RÔDå2æÖRâ¢ð¢vWBæÖR‚’°¢&WGW&âF†—2æ–C°¢Ð¢ò¢ ¢¢fWF6‚F†—26öçFW‡Bw2&V6÷&G2æBF†V—"fÇVW2â6ÆÂöæ6R&Vf÷&R&VF–æp¢¢´Æ–æ²fÇVWÓ²W6†W2¶VWF†VÒ7W'&VçBv†–ÆRF†R6W76–öâ—2vF6†VBà¢ ¢¢W†×ÆRv—B7F÷&RæÆöB‚“°¢¢ð¢ÆöB‚’°¢&WGW&â7WW"æÆöB‡²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢Ð¢ò¢ ¢¢F†RfÇVRöböæRf–VÆB2Æ—fR&÷ÂVæFVf–æVFv†–ÆR—BFöW2æ÷BW†—7Bà¢¢6WFöâ—B—2æöâ×VæFö&ÆRw&—FRöbâW†—7F–ærf–VÆBà¢ ¢¢W†×ÆP¢¢6öç7BF–ÖVÆ–æRÒ7F÷&RçfÇVSÇ²†V–v‡C¢çVÖ&W"Óâ‚vÆ–÷WBrÂwF–ÖVÆ–æRr“°¢¢F–ÖVÆ–æRæöä6†ævR‚‚’Óâ6öç6öÆRæÆör‡F–ÖVÆ–æRçfÇVSòæ†V–v‡B’“°¢¢v—BF–ÖVÆ–æRç6WB‡²†V–v‡C¢#CÒ“°¢¢ð¢fÇVR‡&V6÷&BÂf–VÆB’°¢6öç7BF‚ÒG·F†—2çF‡ÒòG·&WV—&TæÖR‡&V6÷&BÂ'&V6÷&B"—Ö°¢6öç7B6VÆÂÒF†—2æ6Æ–VçBç7F÷&Ræ6VÆÂ‡F‚Â&WV—&TæÖR†f–VÆBÂ&f–VÆB"’“°¢&WGW&â°¢vWBfÇVR‚’°¢&WGW&â6VÆÂçfÇVS°¢ÒÀ¢öä6†ævS¢†Æ—7FVæW"’Óâ6VÆÂæöä6†ævR†Æ—7FVæW"’À¢6WC¢‡fÇVR’ÓâF†—2ç6WB‡&V6÷&BÂf–VÆBÂfÇVR¢Ó°¢Ð¢ò¢ ¢¢FBf–VÆBv—F‚â–æ—F–ÂfÇVR†FVfVÇBçVÆÆ’æB&W6öÇfRöæ6R—B—2f—6–&ÆRà¢¢f–VÆBF†BÇ&VG’W†—7G2¶VW2—G2fÇVRà¢ ¢¢W†×ÆRv—B7F÷&RæFB‚vÆ–÷WBrÂwF–ÖVÆ–æRrÂ²†V–v‡C¢#Ò“°¢¢ð¢FB‡&V6÷&BÂf–VÆBÂfÇVRÒçVÆÂÂ÷F–öç2Ò·Ò’°¢&WGW&âF†—2æ÷væW"æFB‡F†—2ææÖRÂ&V6÷&BÂf–VÆBÂfÇVRÂ÷F–öç2“°¢Ð¢ò¢ ¢¢6WBâW†—7F–ærf–VÆBæB&W6öÇfRöæ6RF†RæWrfÇVR—2f—6–&ÆRâ&V¦V7G2v—F€¢¢V7'bæ–çfÆ–E÷&÷W'G––bF†Rf–VÆBv2æWfW"FFVBà¢ ¢¢W†×ÆRv—B7F÷&Rç6WB‚vÆ–÷WBrÂwF–ÖVÆ–æRrÂ²†V–v‡C¢3#ÒÂ²VæFö&ÆS¢G'VRÒ“°¢¢ð¢6WB‡&V6÷&BÂf–VÆBÂfÇVRÂ÷F–öç2Ò·Ò’°¢&WGW&âF†—2æ÷væW"ç6WB‡F†—2ææÖRÂ&V6÷&BÂf–VÆBÂfÇVRÂ÷F–öç2“°¢Ð¢ò¢ ¢¢&VÖ÷fRöæRf–VÆBÂ÷"v†öÆR&V6÷&Bv†Vâf–VÆF—2ÆVgB÷WBà¢ ¢¢W†×ÆP¢¢v—B7F÷&Rç&VÖ÷fR‚vÆ–÷WBrÂwF–ÖVÆ–æRr“°¢¢v—B7F÷&Rç&VÖ÷fR‚vÆ–÷WBr“°¢¢ð¢&VÖ÷fR‡&V6÷&BÂf–VÆBÂ÷F–öç2Ò·Ò’°¢&WGW&âF†—2æ÷væW"ç&VÖ÷fR‡F†—2ææÖRÂ&V6÷&BÂf–VÆBÂ÷F–öç2“°¢Ð¢ò¢ ¢¢&VÖ÷fRWfW'’&V6÷&B–âF†—26öçFW‡Bà¢ ¢¢W†×ÆRv—B7F÷&Ræ6ÆV"‚“°¢¢ð¢6ÆV"†÷F–öç2Ò·Ò’°¢&WGW&âF†—2æ÷væW"ç&VÖ÷fR‡F†—2ææÖRÂfö–BÂfö–BÂ÷F–öç2“°¢Ð¢Ó°¢f"6W76–öå7F÷&vRÒ6Æ72W‡FVæG2æöFR°¢ò¢¢æÖW2öbF†R6öçFW‡G2F†B†öÆBBÆV7BöæRf–VÆBâ¢ð¢6öçFW‡G3°¢'”æÖRÒò¢õõU$Uõò¢òæWrÖ‚“°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂ6W76–öåF‚’°¢7WW"†6Æ–VçBÂG·6W76–öåF‡Ò÷7F÷&vV“°¢F†—2æ6öçFW‡G2ÒF†—2æ6†–ÆDæÖW2‚“°¢Ð¢ò¢ ¢¢fWF6‚F†R6öçFW‡BæÖW2à¢ ¢¢W†×ÆRv—B6W76–öâç7F÷&vRæÆöB‚“°¢¢ð¢ÆöB‚’°¢&WGW&â7WW"æÆöB‡²ÆWfVÇ3¢Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢Ð¢ò¢ ¢¢öæR6öçFW‡Bw2&V6÷&G2â—BæVVBæ÷BW†—7B–WC¢F†Rf—'7B´Æ–æ²7F÷&vT6öçFW‡BæFGÐ¢¢7&VFW2—Bà¢ ¢¢æÖV—2ç’æöâÖV×G’æÖRv—F†÷WBöÂæ÷BöæÇ’–÷W"FBöâw2–Bâv—fRV6‚¶–æBöbFF¢¢—G2÷vâ6öçFW‡BÂ–÷W"–BÇW27Vff—‚ÂF†VâW6R&V6÷&BW"—FVÒæBf–VÆBW"'BÀ¢¢&F†W"F†âöæR&V6÷&B–âöæRfÇVS¢V6‚6WF&WÆ6W2fÇVRv†öÆRÂæBöæÇ’v†öÆP¢¢fÇVW26â&RVæFö&ÆR÷"æ÷Bà¢ ¢¢W†×ÆP¢¢6öç7B7F÷&RÒ6W76–öâç7F÷&vRæ6öçFW‡B‚v6öÒæW†×ÆRæ×’ÖFBÖöâr“°¢¢6öç7BG&6·2Ò6W76–öâç7F÷&vRæ6öçFW‡B‚v6öÒæW†×ÆRæ×’ÖFBÖöâçG&6·2r“°¢¢v—BG&6·2æFB‡G&6²æ–BÂv6†ææVÂrÂ“°¢¢ð¢6öçFW‡B†æÖR’°¢&WV—&TæÖR†æÖRÂ&6öçFW‡B"“°¢ÆWB7G‚ÒF†—2æ'”æÖRævWB†æÖR“°¢–b‚7G‚’°¢7G‚ÒæWr7F÷&vT6öçFW‡B‡F†—2æ6Æ–VçBÂG·F†—2çF‡ÒòG¶æÖWÖÂF†—2“°¢F†—2æ'”æÖRç6WB†æÖRÂ7G‚“°¢Ð¢&WGW&â7Gƒ°¢Ð¢ò¢¢–çFW&æÂ¢ð¢7–æ2FB†6öçFW‡BÂ&V6÷&BÂf–VÆBÂfÇVRÂ÷F–öç2’°¢6öç7B&öG’ÒF†—2æ&öG’†6öçFW‡BÂ&V6÷&BÂf–VÆBÂ÷F–öç2“°¢v—BF†—2ç÷7B‚&FEöf–VÆB"Â²ââæ&öG’ÂfÇVRÒ“°¢v—BF†—2ç6WGFÆTöâ†6öçFW‡BÂ&V6÷&BÂ‚’ÓâF†—2æ6Æ–VçBç7F÷&Ræ6VÆÂ†G·F†—2çF‡ÒòG¶6öçFW‡GÒòG·&V6÷&GÖÂf–VÆB’çfÇVRÓÒfö–BÂ&FBf–VÆB"“°¢Ð¢ò¢¢–çFW&æÂ¢ð¢7–æ26WB†6öçFW‡BÂ&V6÷&BÂf–VÆBÂfÇVRÂ÷F–öç2’°¢6öç7B&öG’ÒF†—2æ&öG’†6öçFW‡BÂ&V6÷&BÂf–VÆBÂ÷F–öç2“°¢v—BF†—2ç÷7B‚'6WEöf–VÆB"Â²ââæ&öG’ÂfÇVRÒ“°¢6öç7B7F÷&VBÒ57F÷&VB‡fÇVR“°¢v—BF†—2ç6WGFÆTöâ†6öçFW‡BÂ&V6÷&BÂ‚’Óâ6ÖT§6öâ‡F†—2æ6Æ–VçBç7F÷&Ræ6VÆÂ†G·F†—2çF‡ÒòG¶6öçFW‡GÒòG·&V6÷&GÖÂf–VÆB’çfÇVRÂ7F÷&VB’Â'6WBf–VÆB"“°¢Ð¢ò¢¢–çFW&æÂ¢ð¢7–æ2&VÖ÷fR†6öçFW‡BÂ&V6÷&BÂf–VÆBÂ÷F–öç2’°¢&WV—&TæÖR†6öçFW‡BÂ&6öçFW‡B"“°¢–b‡&V6÷&BÓÒfö–B’&WV—&TæÖR‡&V6÷&BÂ'&V6÷&B"“°¢–b†f–VÆBÓÒfö–B’°¢–b‡&V6÷&BÓÓÒfö–B’F‡&÷ræWrTW'&÷"‚&–çfÆ–E÷fÇVR"Â'&VÖ÷fS¢f–VÆBæVVG2—G2&V6÷&B"“°¢&WV—&TæÖR†f–VÆBÂ&f–VÆB"“°¢Ð¢v—BF†—2ç÷7B‚'&VÖ÷fUöf–VÆB"Â°¢6öçFW‡BÀ¢ââç&V6÷&BÓÒfö–Bò²&V6÷&BÒ¢·ÒÀ¢ââæf–VÆBÓÒfö–Bò²f–VÆBÒ¢·ÒÀ¢VæFö&ÆS¢÷F–öç2çVæFö&ÆRÓÓÒG'VP¢Ò“°¢6öç7B7F÷&RÒF†—2æ6Æ–VçBç7F÷&S°¢6öç7B6öçFW‡EF‚ÒG·F†—2çF‡ÒòG¶6öçFW‡GÖ°¢–b‡&V6÷&BÓÒfö–Bbbf–VÆBÓÒfö–B’°¢7F÷&Ræ6VÆÂ†G¶6öçFW‡EF‡ÒòG·&V6÷&GÖÂf–VÆB’çWFFR‡fö–B“°¢&WGW&ã°¢Ð¢6öç7BvöæRÒ&V6÷&BÓÓÒfö–Bò‚’Óâ‡7F÷&Ræ6†–ÆG&Vâ‡F†—2çF‚’çfÇVRóòµÒ’æ–æ6ÇVFW2†6öçFW‡B’¢‚’Óâ‡7F÷&Ræ6†–ÆG&Vâ†6öçFW‡EF‚’çfÇVRóòµÒ’æ–æ6ÇVFW2‡&V6÷&B“°¢v—BF†—2ç6WGFÆTöâ†6öçFW‡BÂ&V6÷&BÂvöæRÂ'&VÖ÷fRf–VÆB"“°¢Ð¢&öG’†6öçFW‡BÂ&V6÷&BÂf–VÆBÂ÷F–öç2’°¢&WGW&â°¢6öçFW‡C¢&WV—&TæÖR†6öçFW‡BÂ&6öçFW‡B"’À¢&V6÷&C¢&WV—&TæÖR‡&V6÷&BÂ'&V6÷&B"’À¢f–VÆC¢&WV—&TæÖR†f–VÆBÂ&f–VÆB"’À¢VæFö&ÆS¢÷F–öç2çVæFö&ÆRÓÓÒG'VP¢Ó°¢Ð¢ò¢¢v—Bf÷"F†RVF—BFò6†÷rÂ&R×&VF–ærF†R6öçFW‡Bv†–ÆR—B†2æ÷Bâ¢ð¢6WGFÆTöâ†6öçFW‡BÂ&V6÷&BÂFöæRÂv†B’°¢6öç7B7F÷&RÒF†—2æ6Æ–VçBç7F÷&S°¢6öç7B6öçFW‡EF‚ÒG·F†—2çF‡ÒòG¶6öçFW‡GÖ°¢&WGW&â6WGFÆR†FöæRÂv†BÂ°¢Fƒ¢&V6÷&BÓÒfö–BòG¶6öçFW‡EF‡ÒòG·&V6÷&GÖ¢6öçFW‡EF‚À¢&Vg&W6ƒ¢7–æ2‚’Óâ°¢v—B7F÷&RæÆöB‡F†—2çF‚Â²ÆWfVÇ3¢Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢–b‡7F÷&Ræ¶æ÷w4æöFR†6öçFW‡EF‚’’v—B7F÷&RæÆöB†6öçFW‡EF‚Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢ÒÀ¢fÇW6ƒ¢‚’Óâ7F÷&Rç66†VGVÆW"æfÇW6‚‚¢Ò“°¢Ð¢&VÆV6R‚’°¢f÷"†6öç7B7G‚öbF†—2æ'”æÖRçfÇVW2‚’’7G‚æF—7÷6R‚“°¢F†—2æ'”æÖRæ6ÆV"‚“°¢Ð¢Ó° ¢òò7&2öÖöFVÂö6†÷&G2çG0¢f"4„õ$EôäÔRÒõâ…´ÔvÖuÒƒó¢7Æ"“ò’…µâõÒ£ò•Ç2¢ƒó¥ÂõÇ2¢…´ÔvÖuÒƒó¢7Æ"“ò’“òBó°¢f"TÄ•E•õ5D%BÒõâƒó¦Ö§ÆÖ–çÆ×ÆF–×ÆVwÇ7W7ÆFGÅ³Ó’µÂÖü+;…ìéB…Ò’ö“°¢f"æ÷FTæÖRÒ†æÖR’ÓâæÖU³ÒçFõWW$66R‚’²æÖRç6Æ–6Rƒ“°¢gVæ7F–öâæ÷&ÖÆ—¦T6†÷&DæÖS"†æÖR’°¢&WGW&âæÖRç&WÆ6R‚þ)šÒörÂ&""’ç&WÆ6R‚þ)šòörÂ"2"“°¢Ð¢gVæ7F–öâ'6T6†÷&B†æÖR’°¢6öç7BÖF6‚Ò4„õ$EôäÔRæW†V2†æ÷&ÖÆ—¦T6†÷&DæÖS"†æÖRçG&–Ò‚’’“°¢–b‚ÖF6‚’&WGW&âfö–B°¢6öç7BÆ÷vW&66RÒÖF6…³Õ³ÒÓÒÖF6…³Õ³ÒçFõWW$66R‚“°¢–b†Æ÷vW&66RbbÖF6…³%ÒÓÒ""bbTÄ•E•õ5D%BçFW7B†ÖF6…³%Ò’’&WGW&âfö–B°¢&WGW&â²&ö÷C¢æ÷FTæÖR†ÖF6…³Ò’ÂG—S¢ÖF6…³%ÒÂ&73¢ÖF6…³5ÒÓÓÒfö–BòçVÆÂ¢æ÷FTæÖR†ÖF6…³5Ò’Ó°¢Ð¢f"—4–çBÒ‡b’ÓâG—VöbbÓÓÒ&çVÖ&W""bbçVÖ&W"æ—4–çFVvW"‡b“°¢gVæ7F–öâ&VD6†÷&E7G'V7GW&R†§6öâÂæÖR’°¢–b‡G—Vöb§6öâÓÒ'7G&–ær"ÇÂ§6öâÓÓÒ""ÇÂæÖRÓÓÒfö–B’&WGW&âfö–B°¢ÆWBFö3°¢G'’°¢Fö2Ò¥4ôâç'6R†§6öâ“°¢Ò6F6‚°¢&WGW&âfö–B°¢Ð¢–b‡G—VöbFö2ÓÒ&ö&¦V7B"ÇÂFö2ÓÓÒçVÆÂÇÂ'&’æ—4'&’†Fö2’’&WGW&âfö–B°¢6öç7BBÒFö3°¢–b‡G—VöbE²&æÖR%ÒÓÒ'7G&–ær"ÇÂE²&æÖR%ÒÓÒæÖR’&WGW&âfö–B°¢–b†E²&æõö6†÷&B%ÒÓÓÒG'VR’&WGW&â²¶–æC¢&æõö6†÷&B"ÂæÖRÓ°¢–b‚‚'&ö÷B"–âB’bb‚&&72"–âB’bb‚&–çFW'fÇ2"–âB’’&WGW&â²¶–æC¢&Æ&VÂ"ÂæÖRÓ°¢6öç7B²&ö÷BÂ&72Â–çFW'fÇ2ÒÒC°¢–b‚—4–çB‡&ö÷B’ÇÂ—4–çB†&72’ÇÂ&ö÷BÂÇÂ&ö÷BâÇÂ&72ÂÇÂ&72â’&WGW&âfö–B°¢–b‚'&’æ—4'&’†–çFW'fÇ2’ÇÂ–çFW'fÇ2æÆVæwF‚ÓÓÒÇÂ–çFW'fÇ2æWfW'’†—4–çB’’&WGW&âfö–B°¢6öç7B6†÷&BÒ²¶–æC¢&6†÷&B"ÂæÖRÂ&ö÷BÂ&72Â–çFW'fÇ3¢²ââæ–çFW'fÇ5ÒÓ°¢–b†—4–çB†E²'&ö÷Eöf–gF‡2%Ò’’6†÷&Bç&ö÷Df–gF‡2ÒE²'&ö÷Eöf–gF‡2%Ó°¢–b†—4–çB†E²&&75öf–gF‡2%Ò’’6†÷&Bæ&74f–gF‡2ÒE²&&75öf–gF‡2%Ó°¢&WGW&â6†÷&C°¢Ð¢gVæ7F–öâ&WV—&TæÖS"†æÖRÂv†B’°¢–b‡G—VöbæÖRÓÒ'7G&–ær"ÇÂæÖRçG&–Ò‚’ÓÓÒ""’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"ÂG·v†GÒ×W7B&RæöâÖV×G’6†÷&BæÖV“°¢&WGW&âæÖS°¢Ð¢f"6†÷&BÒ6Æ72W‡FVæG2æöFR°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂF‚Â6W76–öåV–B’°¢7WW"†6Æ–VçBÂF‚“°¢F†—2ç6W76–öåV–BÒ6W76–öåV–C°¢F†—2ç&÷v–BÒF†—2ç&÷‚'&÷v–B"“°¢F†—2æÆö6F–öâÒF†—2ç&÷‚&Æö6F–öâ"“°¢F†—2ææÖRÒF†—2ç&÷‚&æÖR"“°¢6öç7B7F÷&VBÒF†—2ç&÷‚&6†÷&B"“°¢F†—2ç7G'V7GW&RÒFW&—fVB…·F†—2ææÖRÂ7F÷&VEÒÂ‚’Óâ&VD6†÷&E7G'V7GW&R‡7F÷&VBçfÇVRÂF†—2ææÖRçfÇVR’Â²F—7F–æ7C¢G'VRÒ“°¢Ð¢6W76–öåV–C°¢&÷v–C°¢ò¢¢÷6—F–öâ–âF–6·2â¢ð¢Æö6F–öã°¢ò¢¢F†R6†÷&B7–Ö&öÂ2ÅTä6†÷w2—BÂRærâÓvÂ2ôVâ¢ð¢æÖS°¢ò¢ ¢¢F†R6†÷&BÅTä&VBg&öÒ´Æ–æ²æÖWÒ†f7B#c2“¢&ö÷BÂ&72æB–çFW'fÇ2Â÷"F†BF†P¢¢æÖR—2âä2æ÷"Æ&VÂâF†—2—2ÅTäw2÷vâ&VF–ærÂF†RöæR—G2Æ–&6²Â6†÷&B'V–ÆFW ¢¢æB6†÷&BG&6·2W6RÂ6ò&VfW"—BFò´Æ–æ²'6VGÒv†W&R—B—2F†W&RâVæFVf–æVFöâÅTä¢¢&Vf÷&R2ãã2Âv†–6‚7F÷&W2öæÇ’F†RæÖRÂæBf÷"6†÷&BÅTä&Vf÷&R2ãã2&VæÖV@¢¢6–æ6S¢&VB´Æ–æ²'6VGÒF†Vââ—BföÆÆ÷w2&VæÖW2æBVæFòà¢ ¢¢W†×ÆP¢¢6öç7B2Ò6†÷&Bç7G'V7GW&RçfÇVS°¢¢–b‡3òæ¶–æBÓÓÒv6†÷&Br’°¢¢6öç7B—F6„6Æ76W2Ò2æ–çFW'fÇ2æÖ‚†’’Óâ‡2ç&ö÷B²’’R"“²òò2ôS¢³ÂBÂuÐ¢¢6öç7B&74æ÷FRÒ3b²2æ&73²òòSf÷"2ôP¢¢ÒVÇ6R–b‡2ÓÓÒVæFVf–æVB’°¢¢6öç7BfÆÆ&6²Ò6†÷&Bç'6VC²òòÅTä&Vf÷&R2ãã3¢&ö÷BÂG—RæB&722FW‡@¢¢Ð¢¢ð¢7G'V7GW&S°¢vWB&÷r‚’°¢&WGW&âF†—2ç&÷v–BçfÇVRóòçVÖ&W"‡F†—2æ–B“°¢Ð¢ò¢ ¢¢´Æ–æ²æÖWÒ7Æ—B–çFò&ö÷BÂG—RæB&72'’F†R4D³²VæFVf–æVFf÷"FW‡BF†B—2æ÷B¢¢6†÷&Bâ—Bv÷&·2öâWfW'’ÅTäÂ'WB&VG2æÖW22FW‡BæB6âF–ffW"g&öÒÅTä¢—BF¶W0¢¢6†÷'W6226†÷&BæBFöW2æ÷B&VB3bó–âv†W&R´Æ–æ²7G'V7GW&WÒ—2F†W&RÂ—B—0¢¢ÅTäw2÷vâ&VF–ærà¢¢ð¢vWB'6VB‚’°¢&WGW&âF†—2ææÖRçfÇVRÓÓÒfö–Bòfö–B¢'6T6†÷&B‡F†—2ææÖRçfÇVR“°¢Ð¢7–æ2VF—B†f–VÆG2ÂFöæRÂv†B’°¢F†—2æ76W'DÆ—fR‚“°¢v—BF†—2çv—&Rç÷7B†÷6W76–öç2òG·F†—2ç6W76–öåV–GÒ÷6WEö6†÷&FÂ²6W76–öå÷V–C¢F†—2ç6W76–öåV–BÂ&÷v–C¢F†—2ç&÷rÂââæf–VÆG2Ò“°¢v—B6WGFÆR†FöæRÂv†BÂ²Fƒ¢F†—2çF‚ÂF—7÷6VC¢‚’ÓâF†—2æF—7÷6VBÂ&Vg&W6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&RæÆöB‡F†—2çF‚Â²6†–ÆG&Vã¢fÇ6RÂ6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ’ÂfÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚’Ò“°¢Ð¢ò¢¢W†×ÆRv—B6†÷&Bç&VæÖR‚t2ôRr“²¢ð¢&VæÖR†æÖR’°¢6öç7BvçFVBÒæ÷&ÖÆ—¦T6†÷&DæÖS"‡&WV—&TæÖS"†æÖRÂ&6†÷&BæÖR"’“°¢&WGW&âF†—2æVF—B‡²æÖRÒÂ‚’ÓâF†—2ææÖRçfÇVRÓÓÒvçFVBÂ'&VæÖR6†÷&B"“°¢Ð¢ò¢ ¢¢Ö÷fRF†—26†÷&BFòF–6¶â6†÷&BÇ&VG’BF–6¶—2&WÆ6VBÂ2–âÅTä†f7B’à¢ ¢¢W†×ÆRv—B6†÷&BæÖ÷fUFò„ÇVæåt„ôÄUôäõDR¢"“°¢¢ð¢7–æ2Ö÷fUFò‡F–6²’°¢&WV—&UF–6²‡F–6²Â&6†÷&BF–6²"“°¢–b‡F†—2æÆö6F–öâçfÇVRÓÓÒF–6²’&WGW&ã°¢v—BF†—2æVF—B‡²Æö6F–öã¢F–6²ÒÂ‚’ÓâF†—2æÆö6F–öâçfÇVRÓÓÒF–6²Â&Ö÷fR6†÷&B"“°¢Ð¢ò¢ ¢¢FVÆWFRF†—26†÷&BæB&W6öÇfRöæ6R—B†2ÆVgBF†R'VÆW"à¢ ¢¢W†×ÆRv—B6†÷&BæFVÆWFR‚“°¢¢ð¢7–æ2FVÆWFR‚’°¢F†—2æ76W'DÆ—fR‚“°¢v—BF†—2çv—&Rç÷7B†÷6W76–öç2òG·F†—2ç6W76–öåV–GÒöFVÆWFUö6†÷&FÂ²6W76–öå÷V–C¢F†—2ç6W76–öåV–BÂ&÷v–C¢F†—2ç&÷rÒ“°¢6öç7B&VçBÒF†—2çF‚ç6Æ–6RƒÂF†—2çF‚æÆ7D–æFW„öb‚"ò"’“°¢v—B6WGFÆR‚‚’Óâ‡F†—2æ6Æ–VçBç7F÷&Ræ6†–ÆG&Vâ‡&VçB’çfÇVRóòµÒ’æ–æ6ÇVFW2‡F†—2æ–B’Â&FVÆWFR6†÷&B"Â°¢Fƒ¢F†—2çF‚À¢&Vg&W6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&RæÆöB‡&VçBÂ²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ’À¢fÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚¢Ò“°¢Ð¢Ó°¢f"6†÷&G2Ò6Æ72W‡FVæG26öÆÆV7F–öâ°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂ6W76–öåF‚Â6W76–öåV–B’°¢7WW"†6Æ–VçBÂG·6W76–öåF‡Òö6†÷&G6Â‡’ÓâæWr6†÷&B†6Æ–VçBÂÂ6W76–öåV–B’Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢F†—2ç6W76–öåV–BÒ6W76–öåV–C°¢Ð¢6W76–öåV–C°¢ò¢ ¢¢FWFV7BF†R6†÷&G2–â6Æ—Â÷"–âF†RVF—B6öçFW‡Bw26VÆV7F–öâ†öæRG&6²’ÂæBw&—FP¢¢F†VÒöçFòF†—2'VÆW"Â2ÅTäw2FWFV7B6†÷&G2FöW3¢W‡G&7Eö6†÷&G6Âv†–6‚'Vç22¢¢6†÷&EöW‡G&7F–öæ¦ö"†f7G2#Â#2’âF†R6†÷&G2ÆæB†W&R2F†W’&Rw&—GFVã²F†P¢¢&WGW&æVB´Æ–æ²¦ö%'VçÒ&W÷'G2&öw&W72æB&W6öÇfW2v†VâF†R¦ö"6ö×ÆWFW2Âv—F€¢¢V×G“¢G'VVv†Vâæ÷F†–ærv2f÷VæBâÅTäÇ6ò¶VW2v†B—Bf÷VæBW"6÷W&6R–à¢¢6÷W&6RææÇ—6—2æ6†÷&Fà¢ ¢¢W†×ÆP¢¢6öç7B'VâÒ6W76–öâæ×W6–6Âæ6†÷&G2æFWFV7B‡²6Æ—Ò“°¢¢'Vâç&öw&W72æöä6†ævR‚‚’Óâ†&"çfÇVRÒ'Vâç&öw&W72çfÇVRóò’“°¢¢v—B'Vã°¢¢6W76–öâæ×W6–6Âæ6†÷&G2ç6÷'FVBæÖ‚†2’Óâ2ææÖRçfÇVR“°¢¢ð¢FWFV7B†÷F–öç2Ò·Ò’°¢&WGW&â'VäW‡G&7F–öâ‡F†—2æ6Æ–VçBÂF†—2ç6W76–öåV–BÂ&W‡G&7Eö6†÷&G2"Â&6†÷&EöW‡G&7F–öâ"Â÷F–öç2“°¢Ð¢ò¢¢6†÷&G2–âF–ÖVÆ–æR÷&FW"â¢ð¢vWB6÷'FVB‚’°¢&WGW&â²ââçF†—2æ—FV×5Òç6÷'B‚†Â"’Óâ†æÆö6F–öâçfÇVRóò’Ò†"æÆö6F–öâçfÇVRóò’“°¢Ð¢ò¢¢F†R6†÷&B6÷VæF–ærBF–6¶¢F†RÆ7BöæRB÷"&Vf÷&R—Bâ¢ð¢B‡F–6²’°¢&WGW&âF†—2ç6÷'FVBæf–ÇFW"‚†2’Óâ†2æÆö6F–öâçfÇVRóò’ÃÒF–6²’æB‚Ó“°¢Ð¢Ó°¢gVæ7F–öâ6†V6´6†÷&E7V72†6†÷&G2’°¢6öç7BF–6·2Òò¢õõU$Uõò¢òæWr6WB‚“°¢f÷"†6öç7B2öb6†÷&G2’°¢&WV—&UF–6²†2çF–6²Â&6†÷&BF–6²"“°¢&WV—&TæÖS"†2ææÖRÂ&6†÷&BæÖR"“°¢–b‡F–6·2æ†2†2çF–6²’’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â6WD6†÷&G2‚“¢Gvò6†÷&G2BF–6²G¶2çF–6·Ó²F†R'VÆW"†öÆG2öæRW"F–6¶“°¢F–6·2æFB†2çF–6²“°¢Ð¢Ð ¢òò7&2öÖöFVÂö6Æ—Öv–âçG0¢gVæ7F–öâ6Æ—v–äB†'&V·ö–çG2ÂF–6²’°¢–b†'&V·ö–çG2æÆVæwF‚ÓÓÒ’&WGW&âfö–B°¢6öç7B'3"Ò—56÷'FVB†'&V·ö–çG2’ò'&V·ö–çG2¢²ââæ'&V·ö–çG5Òç6÷'B‚†Â"’ÓâçF–6²Ò"çF–6²“°¢6öç7Bf—'7BÒ'3%³Ó°¢–b†'3"æÆVæwF‚ÓÓÒÇÂF–6²ÃÒf—'7BçF–6²’&WGW&âf—'7BçfÇVS°¢6öç7BÆ7BÒ'3%¶'3"æÆVæwF‚ÒÓ°¢–b‡F–6²ãÒÆ7BçF–6²’&WGW&âÆ7BçfÇVS°¢ÆWBÆòÒ°¢ÆWB†’Ò'3"æÆVæwF‚Ò°¢v†–ÆR†ÆòÂ†’’°¢6öç7BÖ–BÒÆò²†’ãâ°¢–b†'3%¶Ö–EÒçF–6²âF–6²’†’ÒÖ–C°¢VÇ6RÆòÒÖ–B²°¢Ð¢6öç7BæW‡BÒ'3%¶ÆõÓ°¢6öç7B&WbÒ'3%¶ÆòÒÓ°¢6öç7B7âÒæW‡BçF–6²Ò&WbçF–6³°¢–b‡7âÃÒ’&WGW&âæW‡BçfÇVS°¢&WGW&â&WbçfÇVR²†æW‡BçfÇVRÒ&WbçfÇVR’¢‚‡F–6²Ò&WbçF–6²’ò7â“°¢Ð¢gVæ7F–öâ—56÷'FVB†'3"’°¢f÷"†ÆWB’Ò²’Â'3"æÆVæwFƒ²’²²’–b†'3%¶•ÒçF–6²Â'3%¶’ÒÒçF–6²’&WGW&âfÇ6S°¢&WGW&âG'VS°¢Ð ¢òò7&2öVæv–æRöÖVF–Öf–ÆRçG0¢f"ÔTD”õE•U2Ò°¢×C¢'f–FVòö×B"À¢ÓGc¢'f–FVòö×B"À¢Ö÷c¢'f–FVò÷V–6·F–ÖR"À¢vV&Ó¢'f–FVò÷vV&Ò"À¢öwc¢'f–FVòöövr"À¢ÓF¢&VF–òö×B"À¢vc¢&VF–ò÷vb"À¢–c¢&VF–òö–fb"À¢–fc¢&VF–òö–fb"À¢×3¢&VF–òö×Vr"À¢fÆ3¢&VF–òöfÆ2"À¢övs¢&VF–òöövr"À¢öv¢&VF–òöövr"À¢÷W3¢&VF–òöövr"À¢Ö–C¢&VF–òöÖ–F’"À¢Ö–F“¢&VF–òöÖ–F’ ¢Ó°¢f"66–’Ò†'—FW2ÂBÂFW‡B’Óâ²ââçFW‡EÒæWfW'’‚†2Â’’Óâ'—FW5¶B²•ÒÓÓÒ2æ6†$6öFTBƒ’“°¢gVæ7F–öâ†4ÖVF–6–væGW&R†W‡BÂ†VB’°¢7v—F6‚†W‡B’°¢66R&×B# ¢66R&ÓGb# ¢66R&Ö÷b# ¢66R&ÓF# ¢&WGW&â²&gG—"Â&Öö÷b"Â&ÖFB"Â'v–FR"Â&g&VR"Â'6¶—"Â'æ÷B%Òç6öÖR‚‡B’Óâ66–’††VBÂBÂB’“°¢66R'vV&Ò# ¢&WGW&â†VE³ÒÓÓÒ#bbb†VE³ÒÓÓÒc’bb†VE³%ÒÓÓÒ##2bb†VE³5ÒÓÓÒc3°¢66R&öwb# ¢66R&övr# ¢66R&öv# ¢66R&÷W2# ¢&WGW&â66–’††VBÂÂ$övu2"“°¢66R'vb# ¢&WGW&â†66–’††VBÂÂ%$”db"’ÇÂ66–’††VBÂÂ%$ccB"’’bb66–’††VBÂ‚Â%tdR"“°¢66R&–b# ¢66R&–fb# ¢&WGW&â66–’††VBÂÂ$dõ$Ò"’bb†66–’††VBÂ‚Â$”db"’ÇÂ66–’††VBÂ‚Â$”d2"’“°¢66R&×2# ¢&WGW&â66–’††VBÂÂ$”C2"’ÇÂ†VE³ÒÓÓÒ#SRbb‚††VE³Òóò’b##B’ÓÓÒ##C°¢66R&fÆ2# ¢&WGW&â66–’††VBÂÂ&dÆ2"“°¢66R&Ö–B# ¢66R&Ö–F’# ¢&WGW&â66–’††VBÂÂ$ÕF†B"“°¢FVfVÇC ¢&WGW&âfÇ6S°¢Ð¢Ð¢f"6W'fVBÒò¢õõU$Uõò¢òæWrÖ‚“°¢gVæ7F–öâ6W'fUv6ÔÖVF–f–ÆR†g2ÂFDöä–BÂF‚’°¢6öç7Bf–ÂÒ†6öFRÂv‡’’ÓâæWrTW'&÷"†6öFRÂ6W'fUöÖVF–öf–ÆS¢G·v‡—ÖÂ²6ÖC¢'÷7B"ÂFƒ¢"öwV’÷6W'fUöÖVF–öf–ÆR"Ò“°¢–b†FDöä–BÓÓÒfö–BÇÂFDöä–BÓÓÒçVÆÂÇÂF‚ÓÓÒfö–BÇÂF‚ÓÓÒçVÆÂ’F‡&÷rf–Â‚'V7'bæÖ—76–æuöf–VÆB"Â&FEööåö–BæBF‚&R&WV—&VB"“°¢–b‡G—VöbFDöä–BÓÒ'7G&–ær"ÇÂG—VöbF‚ÓÒ'7G&–ær"’F‡&÷rf–Â‚'V7'bæ–çfÆ–E÷G—R"Â&FEööåö–BæBF‚×W7B&R7G&–æw2"“°¢–b‚F‚ç7F'G5v—F‚‚"ò"’’F‡&÷rf–Â‚'V7'bæ–çfÆ–E÷fÇVR"Â'F‚×W7B&R'6öÇWFR"“°¢–b‚g2’F‡&÷rf–Â‚'V7'bæf–ÆW7—7FVÕöW'&÷""Â'F†—2v6ÒVæv–æRFöW2æ÷BW‡÷6R—G2f–ÆR7—7FVÒ"“°¢ÆWBÖöFS°¢G'’°¢ÖöFRÒg2ç7FB‡F‚’æÖöFS°¢Ò6F6‚°¢F‡&÷rf–Â‚'V7'bæf–ÆW7—7FVÕöW'&÷""Â&æòf–ÆRBF‚"“°¢Ð¢–b†g2æ—4F—"†ÖöFR’ÇÂg2æ—4f–ÆR†ÖöFR’’F‡&÷rf–Â‚'V7'bæ–çfÆ–E÷fÇVR"Â'F‚—2æ÷Bf–ÆR"“°¢6öç7BW‡BÒõÂâ…µââõÒ²’BòæW†V2‡F‚“òå³ÓòçFôÆ÷vW$66R‚’óò"#°¢6öç7BG—RÒÔTD”õE•U5¶W‡EÓ°¢–b‚G—R’F‡&÷rf–Â‚'V7'bæ–çfÆ–E÷fÇVR"Â&æ÷BâVF–òÂf–FVò÷"Ô”D’f–ÆR"“°¢ÆWB'—FW3°¢G'’°¢'—FW2Òg2ç&VDf–ÆR‡F‚Â²Væ6öF–æs¢&&–æ'’"Ò“°¢Ò6F6‚°¢F‡&÷rf–Â‚'V7'bæf–ÆW7—7FVÕöW'&÷""Â'F†Rf–ÆR6÷VÆBæ÷B&R&VB"“°¢Ð¢–b‚†4ÖVF–6–væGW&R†W‡BÂ'—FW2ç7V&'&’ƒÂ"’’’F‡&÷rf–Â‚'V7'bæ–çfÆ–E÷fÇVR"Â&æ÷BâVF–òÂf–FVò÷"Ô”D’f–ÆR"“°¢6öç7B&Wf–÷W3"Ò6W'fVBævWB‡F‚“°¢–b‡&Wf–÷W3"’U$Âç&Wfö¶Tö&¦V7EU$Â‡&Wf–÷W3"“°¢6öç7BW&ÂÒU$Âæ7&VFTö&¦V7EU$Â†æWr&Æö"…¶'—FW2ç6Æ–6R‚•ÒÂ²G—RÒ’“°¢6W'fVBç6WB‡F‚ÂW&Â“°¢&WGW&âW&Ã°¢Ð ¢òò7&2öÖöFVÂ÷&W6Væ6RçG0¢gVæ7F–öâ6†–ÆDæÖW2‡&WÇ’’°¢6öç7B6†–ÆG&VâÒG—Vöb&WÇ’ÓÓÒ&ö&¦V7B"bb&WÇ’ÓÒçVÆÂò&WÇ’æ6†–ÆG&Vâ¢fö–B°¢–b‚'&’æ—4'&’†6†–ÆG&Vâ’’&WGW&âµÓ°¢6öç7B÷WBÒµÓ°¢f÷"†6öç7B6†–ÆBöb6†–ÆG&Vâ’°¢6öç7B&rÒG—Vöb6†–ÆBÓÓÒ'7G&–ær"ò6†–ÆB¢G—Vöb6†–ÆBÓÓÒ&ö&¦V7B"bb6†–ÆBÓÒçVÆÂò6†–ÆBçF‚óò6†–ÆBææÖR¢fö–B°¢–b‡G—Vöb&rÓÓÒ'7G&–ær"’÷WBçW6‚‡&rç6Æ–6R‡&ræÆ7D–æFW„öb‚"ò"’²’“°¢Ð¢&WGW&â÷WC°¢Ð ¢òò7&2öÖöFVÂöwV’çG0¢f"FDöâÒ6Æ72W‡FVæG2æöFR°¢ò¢¢F†RÖæ–fW7Bw2–FÂ–âÆ÷vW&66S¢ÅTä6ö×&W2–G2v—F†÷WB66Râ¢ð¢FDöä–C°¢ò¢¢F†RÖæ–fW7Bw2æÖV¢—G2ÖVçR—FVÒæBæVÂ†VFW"â¢ð¢æÖS°¢ò¢ ¢¢WfW'’†÷7BF†RFBöâ6â&R6†÷vâ–âÂFVfVÇBf—'7B†f7BCB“¢F†RÖæ–fW7Bw2F&vWG6Â7V6‚0¢¢²wv–æF÷rrÂv'&÷w6W"uÖÂ÷"öæRÖVçG'’Æ—7Bg&öÒ—G26–ævÆRF&vWFâF†RW6W"6â7và¢¢FBöâv—F‚Ö÷&RF†âöæR&WGvVVâF†VÒg&öÒ—G2†VFW"âF†R†÷7BvR—2–âæ÷r—2—G0¢¢´Æ–æ²FDöä–ç7Fæ6RçF&vWGÒâVæFVf–æVFöâÅTäöÆFW"F†âF†R&÷W'G’à¢ ¢¢W†×ÆP¢¢6öç7B6ä&UæVÂÒFDöâçF&vWG2çfÇVSòæ–æ6ÇVFW2‚v'&÷w6W"r’óòfÇ6S°¢¢6öç7BFVfVÇD†÷7BÒFDöâçF&vWG2çfÇVSòå³Ó°¢¢ð¢F&vWG3°¢ò¢¢'6öÇWFRf–ÆRF‚öbF†R–6öâÂ÷"rvâ¢ð¢–6öã°¢ò¢¢F†RÖæ–fW7Bw2fÆöF–æv¢G'VVVæÆW72—B6—2fÇ6VâÖVæ–ævgVÂf÷"wv–æF÷rvöæÇ’â¢ð¢fÆöF–æs°¢ò¢¢F†RÖæ–fW7Bw26†÷u÷v—F…÷6W76–öæ¢fÇ6VVæÆW72—B6—2G'VVâÖVæ–ævgVÂf÷"wv–æF÷rvöæÇ’†wvRvÇv—2vöW2v—F‚F†R÷Vâ6W76–öâ’â¢ð¢6†÷uv—F…6W76–öã°¢ò¢ ¢¢F†RÖæ–fW7Bw2f—†VE÷6—¦V¢fÇ6VVæÆW72—B6—2G'VVâÖVæ–ævgVÂf÷"wv–æF÷rvöæÇ’à¢¢VæFVf–æVFöâÅTäöÆFW"F†âF†R&÷W'G’à¢¢ð¢f—†VE6—¦S°¢ò¢ ¢¢F†RÖæ–fW7Bw2'Våö†–FFVæ¢fÇ6VVæÆW72—B6—2G'VVâv—F‚G'VVÅTä¶VW2F†RvP¢¢'Vææ–ærBgVÆÂ7VVBv†–ÆR—B—2†–FFVââVæFVf–æVFöâÅTäöÆFW"F†âF†R&÷W'G’à¢¢ð¢'Vä†–FFVã°¢ò¢ ¢¢v†WF†W"6Æ÷6–ærF†RFBöâVæÆöG2—G2vR†VæÆöEööåö6Æ÷6V“¢ÅTäF†VâÆöG2—Bg&W6€¢¢v†Vâ—B—2÷VæVBv–âÂ–ç7FVBöb¶VW–ær—B'Vææ–ær†–FFVââF†RÖæ–fW7Bw2fÇVRÂVÇ6P¢¢ÅTäw2FVfVÇC¢G'VVVæÆW72F†RFBöâ6WG2'Våö†–FFVæ„ÅTä2ãã"æBV&Æ–W# ¢¢fÇ6V’âÖVæ–ævgVÂf÷"wv–æF÷rvÂv'&÷w6W"væBvVF—F÷"vâVæFVf–æVFöâÅTä¢¢öÆFW"F†âF†R&÷W'G’à¢¢ð¢VæÆöDöä6Æ÷6S°¢ò¢¢F†RÖæ–fW7Bw2ÖçVf7GW&W&Â÷"rvv†Vâ—B†2æöæRâ¢ð¢ÖçVf7GW&W#°¢ò¢¢F†RÖæ–fW7Bw2FW67&—F–öæÂâ'&’öb7G&–æw2Ç&VG’6öæ6FVæFVBÂ÷"rvv†Vâ—B†2æöæRâ¢ð¢FW67&—F–öã°¢ò¢ ¢¢F†RÖæ–fW7Bw26FVv÷&–W6Â7V6‚2²tÔ”D’rÂuWF–Æ—G’uÖ‡6VR´Æ–æ²DEôôåô4DTtõ$”U7Ò’À¢¢÷"µÖv†Vâ—B†2æöæRâÅTäFöW2æ÷B6†V6²F†RæÖW2Â6òöæRg&öÒæWvW"4D²6âV"à¢¢VæFVf–æVFöâÅTäöÆFW"F†âF†R&÷W'G’à¢ ¢¢W†×ÆP¢¢6öç7BÖ–F’ÒÇVææwV’æFDöç2æ—FV×2æf–ÇFW"‚†’Óâæ6FVv÷&–W2çfÇVSòæ–æ6ÇVFW2‚tÔ”D’r’“°¢¢ð¢6FVv÷&–W3°¢ò¢ ¢¢WfW'’6W'fW"F†RFBöâv÷VÆB6öææV7BFò†f7BCr“¢—G2Öæ–fW7Bw2æWGv÷&¶†÷7G2À¢¢æ÷&ÖÆ—¦VB†v’æW†×ÆRæ6öÒvÂr¢æW†×ÆRæ6öÒvÂv†÷7C£ƒCC2v’ÂÇW2†÷7FVBvRw2÷và¢¢6W'fW"âµÖv†VâæöæRâVæFVf–æVFöâÅTäöÆFW"F†âF†R&÷W'G’à¢ ¢¢W†×ÆP¢¢6öç7B6W'fW'2ÒFDöâææWGv÷&²çfÇVRóòµÓ°¢¢ð¢æWGv÷&³°¢ò¢ ¢¢F†÷6Röb´Æ–æ²FDöâææWGv÷&·ÒF†RW6W"ÆÆ÷vVB†f7BCr’âöæÇ’ÅTäw2÷vâ&ö×G2æ@¢¢6WGF–æw2âFBöç2â4U%dU%26†ævR—C²æ÷F†–ærâFBöâ6VæG26ââvRÆöG2v—F‚F†P¢¢6WBf—†VBæB—2ÆöFVBv–âv†Vâ—B6†ævW2à¢ ¢¢W†×ÆP¢¢6öç7B&Æö6¶VBÒ†FDöâææWGv÷&²çfÇVRóòµÒ’æf–ÇFW"‚†‚’ÓâFDöâææWGv÷&´ÆÆ÷vVBçfÇVSòæ–æ6ÇVFW2†‚’“°¢¢ð¢æWGv÷&´ÆÆ÷vVC°¢ò¢¢F†RÖæ–fW7Bw2fW'6–öæÂ÷"rvv†Vâ—B†2æöæRâföÆÆ÷w2&WÆ6R†f7B3’â¢ð¢fW'6–öã°¢ò¢ ¢¢v†W&R—B—2–ç7FÆÆVB†f7B3“¢vföÆFW"vÂföÆFW"–âÅTäw2FBöç2föÆFW"†g&öÒ¢¢æÇVæFFöæÂF†R6†÷v66RÂ÷"6÷–VBF†W&R“²vÆ–æ²vÂ7–ÖÆ–æ²F†W&RÂ0¢¢VÖ'V–ÆFW"–ç7FÆÆÖ¶W2öâÖ4õ3²v'V–ÇEö–âvÂ'VæFÆVBv—F‚ÅTäâ´Æ–æ²wV’çVæ–ç7FÆÄFDöçÐ¢¢&VÖ÷fW2vföÆFW"væBvÆ–æ²vöæW2†Æ–æ²Æ÷6W2öæÇ’F†RÆ–æ²’æB&VgW6W2v'V–ÇEö–âvà¢¢VæFVf–æVFöâÅTäöÆFW"F†âF†R&÷W'G’à¢ ¢¢W†×ÆP¢¢6öç7B&VÖ÷f&ÆRÒFDöâæ–ç7FÆÆVDg&öÒçfÇVRÓÓÒvföÆFW"rÇÂFDöâæ–ç7FÆÆVDg&öÒçfÇVRÓÓÒvÆ–æ²s°¢¢ð¢–ç7FÆÆVDg&öÓ°¢ò¢ ¢¢F†RÖæ–fW7Bw2Ö–å÷v–GF†ÂÖ–åö†V–v‡FÂÖ…÷v–GF†æBÖ…ö†V–v‡F†f7BC2“¢F†P¢¢v–æF÷rw26—¦RÆ–Ö—G2–â—†VÇ2ÂçVÆÆv†VâF†RÖæ–fW7BFV6Æ&W2æöæRâÅTä7F÷2F†P¢¢W6W"w2&W6—¦RBF†VÒæB6Æ×2´Æ–æ²FDöä–ç7Fæ6Rç&W6—¦WÒFòF†VÒâÖVæ–ævgVÂf÷ ¢¢wv–æF÷rvöæÇ’âVæFVf–æVFöâÅTäöÆFW"F†âF†R&÷W'F–W2à¢ ¢¢W†×ÆP¢¢6öç7BFöôæ'&÷rÒFDöâæÖ–åv–GF‚çfÇVRÒçVÆÂbb–ææW%v–GF‚ÂFDöâæÖ–åv–GF‚çfÇVS°¢¢ð¢Ö–åv–GFƒ°¢Ö–ä†V–v‡C°¢Ö…v–GFƒ°¢Ö„†V–v‡C°¢ò¢ ¢¢F†RÖæ–fW7Bw2&WV—&W5÷ÇVv–ç62ÅTä&VB—B†f7BC‚“¢F†RÇVv–ç2F†RFBöâæVVG2À¢¢V6‚v—F‚WfW'’ÇVv–åö–F—B66WG2†Çv—2â'&’’Â—G2Ö–å÷fW'6–öæ†rvf÷"ç’¢¢æBv†WF†W"—B—2÷F–öæÆ²µÖv†Vâ—B†2æöæRâv†WF†W"V6‚—2ÖWB—2æ÷B†W&RÂ6–æ6P¢¢—B6†ævW2v—F‚F†R–ç7FÆÆVBÇVv–ç3¢6²´Æ–æ²ÇVv–ç2çVæÖWE&WV—&VÖVçG7ÒâÅTäÆ—7G2à¢¢FBöâv†÷6RæöâÖ÷F–öæÂ&WV—&VÖVçB—2VæÖWBF—6&ÆVBÂv—F‚F†RÇVv–â—BæVVG2Âæ@¢¢v–ÆÂæ÷B÷Vâ—BâVæFVf–æVFöâÅTäöÆFW"F†âF†R&÷W'G’à¢ ¢¢W†×ÆP¢¢v—BÇVæçÇVv–ç2æÆöB‚“°¢¢6öç7BÖ—76–ærÒÇVæçÇVv–ç2çVæÖWE&WV—&VÖVçG2†FDöâç&WV—&W5ÇVv–ç2çfÇVRóòµÒ“°¢¢–b†Ö—76–æræÆVæwF‚’&ææW"çFW‡D6öçFVçBÒ–ç7FÆÂG¶Ö—76–æræÖ‚‡"’Óâ"ææÖR’æ¦ö–â‚rÂr—Ö°¢¢ð¢&WV—&W5ÇVv–ç3°¢ò¢ ¢¢—G2vW2÷Vâ–âÅTä&–v‡Bæ÷rÂ'’FEööåö–ç7F†f7BC2“¢öæRW"v–æF÷rÂ'&÷w6W ¢¢æVÂÂVF—F÷"æVÂ÷"vR6†÷v–ær—BâÆöFVBÂæBföÆÆ÷v–ærF†RvW2ÅTä÷Vç2æ@¢¢6Æ÷6W2Âöæ6RÇVææwV’æFDöç2çvF6‚‚–÷"´Æ–æ²6†÷wÒ†2'Vâ†f7B#s“²–ç7Fæ6W2æÆöB‚– ¢¢&VG2—Böæ6RâW6R´Æ–æ²wV’çF†—4–ç7Fæ6WÒf÷"–÷W"÷vâvRà¢ ¢¢W†×ÆP¢¢v—BÇVææwV’æFDöç2çvF6‚‚’ç&VG“°¢¢FDöâæ–ç7Fæ6W2æ—FV×2æÖ‚†’’ÓâG¶’çF&vWBçfÇVWÒG¶’çv–GF‚çfÇVW×‚G¶’æ†V–v‡BçfÇVWÖ“°¢¢ð¢–ç7Fæ6W3°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂF‚’°¢7WW"†6Æ–VçBÂF‚“°¢F†—2æÖ–åv–GF‚ÒF†—2ç&÷‚&Ö–å÷v–GF‚"“°¢F†—2æÖ–ä†V–v‡BÒF†—2ç&÷‚&Ö–åö†V–v‡B"“°¢F†—2æÖ…v–GF‚ÒF†—2ç&÷‚&Ö…÷v–GF‚"“°¢F†—2æÖ„†V–v‡BÒF†—2ç&÷‚&Ö…ö†V–v‡B"“°¢F†—2æ–ç7Fæ6W2ÒæWr6öÆÆV7F–öâ†6Æ–VçBÂG·F‡Òö–ç7Fæ6W6Â‡’ÓâæWrFDöä–ç7Fæ6R†6Æ–VçBÂ’Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢F†—2æFDöä–BÒF†—2ç&÷‚&–B"“°¢F†—2ææÖRÒF†—2ç&÷‚&æÖR"“°¢F†—2çF&vWG2ÒF†—2ç&÷‚'F&vWG2"“°¢F†—2æ–6öâÒF†—2ç&÷‚&–6öâ"“°¢F†—2æfÆöF–ærÒF†—2ç&÷‚&fÆöF–ær"“°¢F†—2ç6†÷uv—F…6W76–öâÒF†—2ç&÷‚'6†÷u÷v—F…÷6W76–öâ"“°¢F†—2æf—†VE6—¦RÒF†—2ç&÷‚&f—†VE÷6—¦R"“°¢F†—2ç'Vä†–FFVâÒF†—2ç&÷‚''Våö†–FFVâ"“°¢F†—2çVæÆöDöä6Æ÷6RÒF†—2ç&÷‚'VæÆöEööåö6Æ÷6R"“°¢F†—2æÖçVf7GW&W"ÒF†—2ç&÷‚&ÖçVf7GW&W""“°¢F†—2æFW67&—F–öâÒF†—2ç&÷‚&FW67&—F–öâ"“°¢F†—2æ6FVv÷&–W2ÒF†—2ç&÷‚&6FVv÷&–W2"“°¢F†—2ææWGv÷&²ÒF†—2ç&÷‚&æWGv÷&²"“°¢F†—2ææWGv÷&´ÆÆ÷vVBÒF†—2ç&÷‚&æWGv÷&µöÆÆ÷vVB"“°¢F†—2çfW'6–öâÒF†—2ç&÷‚'fW'6–öâ"“°¢F†—2æ–ç7FÆÆVDg&öÒÒF†—2ç&÷‚&–ç7FÆÆVEög&öÒ"“°¢F†—2ç&WV—&W5ÇVv–ç2ÒF†—2ç&÷‚'&WV—&W5÷ÇVv–ç2"“°¢Ð¢–ç7Fæ6W5vF6ƒ°¢ò¢ ¢¢6†÷r—B–âÅTä–âF†R†÷7B—B—2–âæ÷r†öæRöb´Æ–æ²F&vWG7Ò“¢æf–vFRFòâvv ¢¢÷"wvRv†wvRv&V¦V7G2v—F‚6öFRV7'bææ÷E÷W&Ö—GFVFv†–ÆRæò6W76–öâ—2÷VâÀ¢¢f7B#c’Â÷Vâwv–æF÷rv‡FövvÆ–ær—BÆ–¶R—G2ÖVçR—FVÒ’Â6†÷rv'&÷w6W"v–âF†P¢¢6V6öæF'’'&÷w6W"Â÷"âvVF—F÷"v–âF†RF–ÖVÆ–æRw2VF—F÷"æVÂ†æWfW"FövvÆ–ærV—F†W ¢¢6Æ÷6VB’à¢ ¢¢ÅTäç7vW'2&Vf÷&R—B6†÷w2F†RvR†f7B#s’Â6òF†—2v—G2f÷"´Æ–æ²–ç7Fæ6W7ÒFð¢¢föÆÆ÷ræB&W6öÇfW2FòF†RvRw2´Æ–æ²FDöä–ç7Fæ6WÓ¢F†RöæRÅTä÷VæVBÂ÷"Âv†Và¢¢æ÷F†–ær6†ævVBv—F†–âF–ÖV÷WD×6†FVfVÇB#×2’ÂF†RöæRÇ&VG’6†÷v–ær—Bâ—@¢¢&W6öÇfW2VæFVf–æVFv†VâF†R6ÆÂ6Æ÷6VBv–æF÷r‡F†RFövvÆR’Âv†Vâæ÷F†–ær6†÷w2—BÀ¢¢æBöâÅTäv—F†÷WB–ç7Fæ6W2âÅTäFöW2æ÷BV&Æ—6‚v†WF†W"v–æF÷r—2f—6–&ÆS¢¢¢v–æF÷r¶WBÆöFVBv†–ÆR†–FFVâ¶VW2—G2–ç7Fæ6RÂ6òF†RöæR&WGW&æVBgFW"F–ÖV÷W@¢¢Ö’&R†–FFVâà¢ ¢¢W†×ÆP¢¢6öç7BvRÒv—BFDöâç6†÷r‚“°¢¢–b‡vR’6öç6öÆRæÆör‡vRçF&vWBçfÇVRÂvRçv–GF‚çfÇVRÂvRæ†V–v‡BçfÇVR“°¢¢ð¢7–æ26†÷r†÷F–öç2Ò·Ò’°¢6öç7BF–ÖV÷WD×2Ò÷F–öç2çF–ÖV÷WD×2óò&S3°¢v—BF†—2çvF6„–ç7Fæ6W2‚“°¢6öç7B&Vf÷&RÒæWr6WB‡F†—2æ–ç7Fæ6W2æ—FV×2æÖ‚†’’Óâ’æ–B’“°¢6öç7B÷VæVBÒ‚’ÓâF†—2æ–ç7Fæ6W2æ—FV×2æf–æB‚†’’Óâ&Vf÷&Ræ†2†’æ–B’“°¢ÆWB7F÷Ò‚’Óâfö–B°¢ÆWBF–ÖW#°¢6öç7BFöæRÒæWr&öÖ—6R‚‡&W6öÇfR’Óâ°¢7F÷ÒF†—2æ–ç7Fæ6W2æöä6†ævR‚‚’Óâ°¢–b†÷VæVB‚’ÇÂF†—2æ–ç7Fæ6W2æ—FV×2æÆVæwF‚ÓÓÒ’&W6öÇfR‚“°¢Ò“°¢F–ÖW"Ò6WEF–ÖV÷WB‡&W6öÇfRÂF–ÖV÷WD×2“°¢Ò“°¢G'’°¢v—BF†—2çv—&Rç÷7B‚"öwV’÷6†÷uöFEööâ"Â²–C¢F†—2æ–BÒ“°¢v—BFöæS°¢6öç7B—FV×2ÒF†—2æ–ç7Fæ6W2æ—FV×3°¢6öç7BFFVBÒ÷VæVB‚“°¢–b†FFVB’&WGW&âFFVC°¢–b†—FV×2æÆVæwF‚Â&Vf÷&Rç6—¦R’&WGW&âfö–B°¢&WGW&â—FV×5³Ó°¢Òf–æÆÇ’°¢7F÷‚“°¢6ÆV%F–ÖV÷WB‡F–ÖW"“°¢Ð¢Ð¢ò¢¢föÆÆ÷r´Æ–æ²–ç7Fæ6W7Òf÷"F†RÆ–fRöbF†R6öææV7F–öâÂ6òvRÅTä÷Vç2—2W6†VBâ¢ð¢vF6„–ç7Fæ6W2‚’°¢F†—2æ–ç7Fæ6W5vF6‚óóÒF†—2æ–ç7Fæ6W2çvF6‚‚’ç&VG’æ6F6‚‚‚’Óâ°¢F†—2æ–ç7Fæ6W5vF6‚Òfö–B°¢Ò“°¢&WGW&âF†—2æ–ç7Fæ6W5vF6ƒ°¢Ð¢Ó°¢f"FDöäÆ—7BÒ6Æ72W‡FVæG26öÆÆV7F–öâ°¢föÆÆ÷v–æt–ç7Fæ6W2ÒfÇ6S°¢vF6‚†÷F–öç2Ò·Ò’°¢6öç7B&V7W'6—fRÒ÷F–öç2ç&V7W'6—fRóòG'VS°¢6öç7BrÒ7WW"çvF6‚‡²&V7W'6—fRÒ“°¢6öç7B&VG’Ò&V7W'6—fRòrç&VG’çF†Vâ‚‚’ÓâF†—2æföÆÆ÷t–ç7Fæ6W2‚’’¢rç&VG“°¢&WGW&â²&VG’Â&VÆV6S¢rç&VÆV6RÓ°¢Ð¢ò¢¢F†R&V7W'6—fR&VBf–ÆÆVBWfW'’–ç7Fæ6W6föÆFW#¢G&VBF†VÒ2ÆöFVBâ¢ð¢föÆÆ÷t–ç7Fæ6W2‚’°¢6öç7BÖ&²Ò‚’Óâ°¢f÷"†6öç7BFDöâöbF†—2æ—FV×2’FDöâæ–ç7Fæ6W2æÖ&´ÆöFVB‚“°¢Ó°¢Ö&²‚“°¢–b‡F†—2æföÆÆ÷v–æt–ç7Fæ6W2’&WGW&ã°¢F†—2æföÆÆ÷v–æt–ç7Fæ6W2ÒG'VS°¢F†—2æöä6†ævR†Ö&²“°¢Ð¢Ó°¢f"FDöä–ç7Fæ6RÒ6Æ72W‡FVæG2æöFR°¢ò¢¢F†R†÷7BF†RvR—2–ã¢öæRöb—G2FBöâw2´Æ–æ²FDöâçF&vWG7Òâ¢ð¢F&vWC°¢ò¢¢F†RvRw2v–GF‚–âö–çG3²föÆÆ÷w2F†RW6W"w2&W6—¦RâVæFVf–æVFVçF–ÂÆöFVBâ¢ð¢v–GFƒ°¢ò¢¢F†RvRw2†V–v‡B–âö–çG3²föÆÆ÷w2F†RW6W"w2&W6—¦RâVæFVf–æVFVçF–ÂÆöFVBâ¢ð¢†V–v‡C°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂF‚’°¢7WW"†6Æ–VçBÂF‚“°¢F†—2çF&vWBÒF†—2ç&÷‚'F&vWB"“°¢F†—2çv–GF‚ÒF†—2ç&÷‚'v–GF‚"“°¢F†—2æ†V–v‡BÒF†—2ç&÷‚&†V–v‡B"“°¢Ð¢ò¢¢F†RFEööåö–ç7FÅTävfRF†RvRâ¢ð¢vWB–ç7Fæ6T–B‚’°¢&WGW&âF†—2æ–C°¢Ð¢ò¢¢F†RÖæ–fW7B–FöbF†RFBöâF†—2vR&VÆöæw2FòÂ–âÆ÷vW&66Râ¢ð¢vWBFDöä–B‚’°¢6öç7B&VçBÒF†—2çF‚ç6Æ–6RƒÂF†—2çF‚æÆ7D–æFW„öb‚"ö–ç7Fæ6W2ò"’“°¢&WGW&â&VçBç6Æ–6R‡&VçBæÆ7D–æFW„öb‚"ò"’²“°¢Ð¢ò¢ ¢¢6²ÅTäFò&W6—¦Rwv–æF÷rv–ç7Fæ6Rw2v–æF÷rFòF†—2vR6—¦RÂ–âö–çG2â6—¦RÆVg@¢¢÷WB¶VW2F†R7W'&VçBöæRâÅTä6Æ×2—BFòF†RÖæ–fW7Bw2Ö–åò¦öÖ…ò¦ÂÆVfW2gVÆÀ¢¢67&VVâf—'7BÂ¶VW2F†Rv–æF÷rw2F÷ÖÆVgB6÷&æW"ÂæB6fW2—B2—Bv÷VÆBW6W"&W6—¦P¢¢‡v—F‚F†R6W76–öâÂf÷"6†÷u÷v—F…÷6W76–öæv–æF÷r’â&W6öÇfW2öæ6RF†R6—¦RÅTäÆ–VB—0¢¢–â´Æ–æ²v–GF‡ÒæB´Æ–æ²†V–v‡GÒâ&V¦V7G2v—F‚V7'bç&VEööæÇ–f÷"æ÷F†W ¢¢F&vWB÷"f—†VE÷6—¦Vv–æF÷rÂæBV7'bæ–çfÆ–E÷fÇVVf÷"6—¦Röb÷"ÆW72à¢ ¢¢W†×ÆP¢¢v—BÖRç&W6—¦Rƒƒ“²òòv–GF‚öæÇ¢¢v—BÖRç&W6—¦R‡VæFVf–æVBÂc“²òò†V–v‡BöæÇ¢¢ð¢7–æ2&W6—¦R‡v–GF‚Â†V–v‡B’°¢–b‡v–GF‚ÓÒfö–B’v—BF†—2çv—&Rç6WB†G·F†—2çF‡Ò÷v–GF†ÂÖF‚ç&÷VæB‡v–GF‚’“°¢–b††V–v‡BÓÒfö–B’v—BF†—2çv—&Rç6WB†G·F†—2çF‡Òö†V–v‡FÂÖF‚ç&÷VæB††V–v‡B’“°¢v—BF†—2ç&VÆöB‡²fÆGfÇVS¢G'VRÂ6öÖÖæG3¢fÇ6RÂ6†–ÆG&Vã¢fÇ6RÒ“°¢Ð¢Ó°¢f"wV•v–æF÷rÒ6Æ72W‡FVæG2æöFR°¢ò¢¢7W'&VçBvS²w&—F&ÆRf÷"Ö—†W"ÂF–ÖVÆ–æRÂ†öÖRÂFFöâÂF6†&ö&Fâ¢ð¢vS°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂF‚’°¢7WW"†6Æ–VçBÂF‚“°¢F†—2çvRÒF†—2çw&—F&ÆU&÷‚'vR"“°¢Ð¢Ó°¢f"wV’Ò6Æ72W‡FVæG2æöFR°¢ò¢ ¢¢–ç7FÆÆVBFBöç2Â'’Öæ–fW7B–B–âÆ÷vW&66R†'”–B‚v6öÒæW†×ÆRæföòr–’â—G2vF6‚‚– ¢¢—2&V7W'6—fRVæÆW72v—fVâ²&V7W'6—fS¢fÇ6RÖÂ6òV6‚FBöâw2´Æ–æ²FDöâæ–ç7Fæ6W7Ð¢¢ÆöG2v—F‚—BæBföÆÆ÷w2F†RvW2ÅTä÷Vç2æB6Æ÷6W2†f7B#s’à¢ ¢¢W†×ÆP¢¢v—BÇVææwV’æFDöç2çvF6‚‚’ç&VG“°¢¢6öç7B÷VâÒÇVææwV’æFDöç2æ—FV×2æf–ÇFW"‚†’Óâæ–ç7Fæ6W2æ—FV×2æÆVæwF‚â“°¢¢ð¢FDöç3°¢ò¢¢v–æF÷w2'’6öçFW‡BG—S²Ö–æ—2F†R'&ævVÖVçBv–æF÷râ¢ð¢v–æF÷w3°¢ò¢¢&V6÷&BÖ&ÒÖöFRöbÅTäw2G&ç7÷'B&"â¢ð¢&ÔÖöFS°¢&–÷$ÆVæ6„6÷VçC°¢ò¢ ¢¢F†RföÆFW"ÅTä7&VFW2æWr6W76–öç2–âÂ26WB–â—G26WGF–æw2†f7Bc’â&VBÖöæÇ“°¢¢—BföÆÆ÷w2F†R6WGF–æröæ6RöwV–—2vF6†VBâVæFVf–æVFöââVæv–æRv—F†÷WBöwV–à¢ ¢¢W†×ÆP¢¢v—BÇVææwV’çvF6‚‚’ç&VG“°¢¢ÇVææwV’ç6W76–öå7F÷&vUF‚çfÇVS²òòRærâ"õW6W'2öÖRô×W6–2ôÅTä ¢¢ð¢6W76–öå7F÷&vUFƒ°¢ò¢ ¢¢F†RÇVv–âVF—F÷"v–æF÷w2÷Vâ–âÅTäÂ÷VæVBg&öÒF†RvR÷"'’F†RW6W"†f7B#b’à¢¢VæFVf–æVFVçF–Â¶æ÷vâÂæBöâÅTäF†BFöW2æ÷BV&Æ—6‚F†VÒâföÆÆ÷w2ÅTäöæ6P¢¢´Æ–æ²vF6…ÇVv–åv–æF÷w7Ò†2'VâÂv†–6‚6W76–öâç&VG’‚–FöW2â&VBöæR6Æ÷Bw27FFP¢¢g&öÒVffV7BæVF—F÷$÷Væà¢¢ð¢ÇVv–åv–æF÷w3°¢ò¢ ¢¢F†R&ÆW76VBföÆFW'2†f7B32“¢F†RföÆFW'2F†RW6W"ÆWG2WfW'’FBöâ&VBÂ2'6öÇWFP¢¢F‡2v—F‚Æ–æ·2&W6öÇfVBâ´Æ–æ²Æ—7Df–ÆW7ÒæB´Æ–æ²Æ—7DÆÄf–ÆW7ÒÆ—7Bç—F†–ær–à¢¢F†VÒÂæB´Æ–æ²6W'fTÖVF–f–ÆWÒv—fW2U$Âf÷"ç’f–ÆR–âF†VÒÂöbç’G—RÂ'WB†–FFVà¢¢öæW2âF†RW6W"ÖævW2F†VÒ–âÅTäw26WGF–æw2âFBöç2âdôÄDU%3²vR6·2f÷"öæP¢¢v—F‚´Æ–æ²FD&ÆW76VDföÆFW'ÒâVæFVf–æVFVçF–Â¶æ÷vâÂæBöâÅTäv—F†÷WBF†VÒà¢¢föÆÆ÷w2ÅTäöæ6R´Æ–æ²vF6„&ÆW76VDföÆFW'7Ò†2'Vâà¢¢ð¢&ÆW76VDföÆFW'3°¢&W6Væ6S°¢ÇVv–åv–æF÷w5vF6ƒ°¢&ÆW76VDföÆFW'5vF6ƒ°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçB’°¢7WW"†6Æ–VçBÂ"öwV’"“°¢F†—2æFDöç2ÒæWrFDöäÆ—7B†6Æ–VçBÂ"öwV’öFEööç2"Â‡’ÓâæWrFDöâ†6Æ–VçBÂ’Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢F†—2çv–æF÷w2ÒæWr6öÆÆV7F–öâ†6Æ–VçBÂ"öwV’÷v–æF÷w2"Â‡’ÓâæWrwV•v–æF÷r†6Æ–VçBÂ’Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢F†—2æ&ÔÖöFRÒ6Æ–VçBç7F÷&Ræ6VÆÂ‚"öwV’÷G&ç7÷'B"Â&&ÕöÖöFR"“°¢F†—2æ&ÔÖöFRÒ°¢vWBfÇVR‚’°¢&WGW&â6Æ–VçBç7F÷&Ræ6VÆÂ‚"öwV’÷G&ç7÷'B"Â&&ÕöÖöFR"’çfÇVS°¢ÒÀ¢öä6†ævS¢†Â’Óâ6Æ–VçBç7F÷&Ræ6VÆÂ‚"öwV’÷G&ç7÷'B"Â&&ÕöÖöFR"’æöä6†ævR†Â’À¢6WC¢‡b’Óâ6Æ–VçBç7F÷&Rç6WB‚"öwV’÷G&ç7÷'B"Â&&ÕöÖöFR"Âb¢Ó°¢F†—2ç&–÷$ÆVæ6„6÷VçBÒF†—2ç&÷‚'&–÷%öÆVæ6…ö6÷VçB"“°¢F†—2ç6W76–öå7F÷&vUF‚ÒF†—2ç&÷‚'6W76–öå÷7F÷&vU÷F‚"“°¢6öç7B÷Vã"Ò6Æ–VçBç7F÷&Ræ6VÆÂ‚"öwV’÷ÇVv–å÷v–æF÷w2"Â&÷Vâ"“°¢F†—2çÇVv–åv–æF÷w2ÒFW&—fVB…¶÷Vã%ÒÂ‚’Óâ°¢6öç7BÆ—7BÒ÷Vã"çfÇVS°¢–b‚'&’æ—4'&’†Æ—7B’’&WGW&âfö–B°¢&WGW&âÆ—7BæÖ‚‡r’Óâ‡²6W76–öåV–C¢rç6W76–öå÷V–Bóò""Â6†ææVÅV–C¢ræ6†ææVÅ÷V–Bóò""Â6Æ÷C¢ræ–ç6W'E÷G—Róò""Ò’“°¢Ò“°¢6öç7B&ÆW76VBÒ6Æ–VçBç7F÷&Ræ6VÆÂ‚"öwV’öFEööç2"Â&&ÆW76VEöföÆFW'2"“°¢F†—2æ&ÆW76VDföÆFW'2ÒFW&—fVB…¶&ÆW76VEÒÂ‚’Óâ'&’æ—4'&’†&ÆW76VBçfÇVR’ò&ÆW76VBçfÇVR¢fö–B“°¢Ð¢ò¢ ¢¢föÆÆ÷r´Æ–æ²&ÆW76VDföÆFW'7Òf÷"F†RÆ–fRöbF†R6öææV7F–öââ–FV×÷FVçC²&W6öÇfW2öæ6P¢¢F†Rf—'7BÆ—7B—2–âÂ÷"Böæ6RöââVæv–æRv—F†÷WBöwV–à¢ ¢¢W†×ÆP¢¢v—BÇVææwV’çvF6„&ÆW76VDföÆFW'2‚“°¢¢ÇVææwV’æ&ÆW76VDföÆFW'2æöä6†ævR‚‚’Óâ&VæFW"†ÇVææwV’æ&ÆW76VDföÆFW'2çfÇVRóòµÒ’“°¢¢ð¢vF6„&ÆW76VDföÆFW'2‚’°¢F†—2æ&ÆW76VDföÆFW'5vF6‚óóÒF†—2æf–Æ&ÆR‚’çF†Vâ‚††2’Óâ†2òF†—2æ6Æ–VçBç7F÷&RçvF6‚‚"öwV’öFEööç2"Â²ÆöC¢²ÆWfVÇ3¢Â6†–ÆG&Vã¢fÇ6RÒÒ’ç&VG’¢fö–B’æ6F6‚‚‚’Óâ°¢F†—2æ&ÆW76VDföÆFW'5vF6‚Òfö–B°¢Ò“°¢&WGW&âF†—2æ&ÆW76VDföÆFW'5vF6ƒ°¢Ð¢ò¢ ¢¢föÆÆ÷r´Æ–æ²ÇVv–åv–æF÷w7Òf÷"F†RÆ–fRöbF†R6öææV7F–öââ–FV×÷FVçC²&W6öÇfW2öæ6P¢¢F†Rf—'7BÆ—7B—2–âÂ÷"Böæ6RöââVæv–æRv—F†÷WBöwV–â6W76–öâç&VG’‚–6ÆÇ2—Bà¢ ¢¢W†×ÆP¢¢v—BÇVææwV’çvF6…ÇVv–åv–æF÷w2‚“°¢¢ÇVææwV’çÇVv–åv–æF÷w2çfÇVS²òò·²6W76–öåV–BÂ6†ææVÅV–BÂ6Æ÷C¢vVffV7EórÕÐ¢¢ð¢vF6…ÇVv–åv–æF÷w2‚’°¢F†—2çÇVv–åv–æF÷w5vF6‚óóÒF†—2æf–Æ&ÆR‚’çF†Vâ‚††2’Óâ†2òF†—2æ6Æ–VçBç7F÷&RçvF6‚‚"öwV’÷ÇVv–å÷v–æF÷w2"’ç&VG’¢fö–B’æ6F6‚‚‚’Óâ°¢F†—2çÇVv–åv–æF÷w5vF6‚Òfö–B°¢Ò“°¢&WGW&âF†—2çÇVv–åv–æF÷w5vF6ƒ°¢Ð¢ò¢¢G'VRv†VâÅTä†2F†RVF—F÷"öb6Æ÷Föâ6†ææVÅV–F÷Vã²VæFVf–æVFVçF–Â¶æ÷vââ¢ð¢—5ÇVv–ä÷Vâ†6†ææVÅV–BÂ6Æ÷BÂ6W76–öåV–B’°¢6öç7BÆ—7BÒF†—2çÇVv–åv–æF÷w2çfÇVS°¢–b†Æ—7BÓÓÒfö–B’&WGW&âfö–B°¢&WGW&âÆ—7Bç6öÖR‚‡r’Óârç6Æ÷BÓÓÒ6Æ÷Bbb6ÖUV–B‡ræ6†ææVÅV–BÂ6†ææVÅV–B’bb‡6W76–öåV–BÓÓÒfö–BÇÂ6ÖUV–B‡rç6W76–öåV–BÂ6W76–öåV–B’’“°¢Ð¢ò¢ ¢¢F†—2vRw2÷vâ–ç7Fæ6R†f7BC2’Âg&öÒF†RFEööåö–ç7FÅTäWG2–ââFBöâvRw0¢¢U$ÂÂvF6†VB6ò—G26—¦RföÆÆ÷w2ÅTäâVæFVf–æVF÷WG6–FRÅTäÂöâÅTäöÆFW"F†à¢¢–ç7Fæ6W2Â÷"v†VâæòÆ—fR–ç7Fæ6R†2F†B–Bâ72â–BFòÆöö²Wæ÷F†W"vRà¢ ¢¢W†×ÆP¢¢6öç7BÖRÒv—BÇVææwV’çF†—4–ç7Fæ6R‚“°¢¢–b†ÖR’6öç6öÆRæÆör†ÖRæFDöä–BÂÖRæ–ç7Fæ6T–BÂÖRçv–GF‚çfÇVRÂÖRæ†V–v‡BçfÇVR“°¢¢ð¢7–æ2F†—4–ç7Fæ6R†–ç7Fæ6T–BÒ–ç7Fæ6T–Dg&öÕW&Â‚’’°¢–b‚–ç7Fæ6T–BÇÂv—BF†—2æf–Æ&ÆR‚’’&WGW&âfö–B°¢6öç7B&WÇ’Òv—BF†—2æ6Æ–VçBç&rævWB‚"öwV’öFEööç2"Â²ÆWfVÇ3¢2Â&÷W'F–W3¢fÇ6RÂ6öÖÖæG3¢fÇ6RÒ“°¢f÷"†6öç7BFDöâöb&WÇ”6†–ÆG&Vâ‡&WÇ’’’°¢f÷"†6öç7BföÆFW"öb&WÇ”6†–ÆG&Vâ†FDöâ’’°¢–b†6†–ÆDæÖR†föÆFW"’ÓÒ&–ç7Fæ6W2"’6öçF–çVS°¢f÷"†6öç7B–ç7Fæ6Röb&WÇ”6†–ÆG&Vâ†föÆFW"’’°¢–b†6†–ÆDæÖR†–ç7Fæ6R’ÓÒ–ç7Fæ6T–B’6öçF–çVS°¢6öç7BæöFRÒæWrFDöä–ç7Fæ6R‡F†—2æ6Æ–VçBÂöwV’öFEööç2òG¶6†–ÆDæÖR†FDöâ—Òö–ç7Fæ6W2òG¶–ç7Fæ6T–GÖ“°¢v—BæöFRçvF6‚‚’ç&VG“°¢&WGW&âæöFS°¢Ð¢Ð¢Ð¢&WGW&âfö–B°¢Ð¢ò¢ ¢¢G'VRv†VâF†RVæv–æR†2ÅTäw2öwV–†f7B2’â&VBöæ6RW"6öææV7F–öã¢F†P¢¢&ö÷Bw26†–ÆG&Vâ&RÆ—7FVBÂ&V6W6RvWFöbÖ—76–æröwV–ç7vW'2·Ö†f7B’à¢ ¢¢W†×ÆP¢¢6öç7BF‡2Ò†v—BÇVææwV’æf–Æ&ÆR‚’’òv—BÇVææwV’æ6†ö÷6Tf–ÆW2‚’¢µÓ°¢¢ð¢f–Æ&ÆR‚’°¢F†—2ç&W6Væ6RóóÒF†—2æ6Æ–VçBç&rævWB‚"ò"Â²6†–ÆG&Vã¢G'VRÂ&÷W'F–W3¢fÇ6RÂ6öÖÖæG3¢fÇ6RÒ’çF†Vâ‚‡&WÇ’’Óâ6†–ÆDæÖW2‡&WÇ’’æ–æ6ÇVFW2‚&wV’"’’æ6F6‚‚†W'"’Óâ°¢F†—2ç&W6Væ6RÒfö–B°¢F‡&÷rW'#°¢Ò“°¢&WGW&âF†—2ç&W6Væ6S°¢Ð¢ò¢¢6öÖÖæG2vòFòöwV–Â6ò&VgW6RBöæ6RÂæ÷BgFW"F–ÖV÷WBÂv†Vâ—B—2'6VçBâ¢ð¢7–æ2÷7B†6öÖÖæBÂ–ÆöB’°¢–b‚v—BF†—2æf–Æ&ÆR‚’’F‡&÷ræWrVç7W÷'FVB†ÇVææwV’âG¶6öÖÖæGÓ¢F†—2Væv–æR†2æòöwV’††VFÆW72Væv–æR’â6†V6²ÇVææwV’æf–Æ&ÆR‚’f—'7Bæ“°¢&WGW&â7WW"ç÷7B†6öÖÖæBÂ–ÆöB“°¢Ð¢ò¢¢F†RÖ–âv–æF÷râ¢ð¢vWBÖ–â‚’°¢&WGW&âF†—2çv–æF÷w2æ'”–B‚&Ö–â"’óòæWrwV•v–æF÷r‡F†—2æ6Æ–VçBÂ"öwV’÷v–æF÷w2öÖ–â"“°¢Ð¢ò¢ ¢¢7v—F6‚F†RÖ–âv–æF÷r†÷"æ÷F†W"6öçFW‡Bw2v–æF÷r’FòvRÂ÷F–öæÆÇ’Bf–Wp¢¢–ç6–FR—BÂæB&W6öÇfRöæ6RF†Rv–æF÷rw2vV6†÷w2—B†f7B#3b’âÅTäç7vW'2v—F‚æð¢¢FFÂ6òF†Rv–æF÷rw2vV—2F†R6öæf—&ÖF–öââÖ–æ–Ö—6VBv–æF÷r—2&W7F÷&VBæ@¢¢7v—F6†VBÖöÖVçBÆFW"Âv†–6‚F†—2v—G2f÷"âÅTä&VgW6W2vR—B6ææ÷B7v—F6‚FòÀ¢¢ÇVæÆ–ÖöærF†VÒÂv—F‚V7'bæ–çfÆ–E÷fÇVVÂæBöæRF†—2v–æF÷r÷"ÅTä'V–Æ@¢¢Æ6·2v—F‚V7'bææ÷Eö–×ÆVÖVçFVFà¢ ¢¢F†R6V6öæB&wVÖVçB—2F†R6öçFW‡BG—R†vÖ–âv’÷"´Æ–æ²6WEvT÷F–öç7Òà¢ ¢¢W†×ÆP¢¢v—BÇVææwV’ç6WEvR‚vÖ—†W"r“°¢¢ÇVææwV’æÖ–âçvRçfÇVS²òòvÖ—†W"p¢¢v—BÇVææwV’ç6WEvR‚wVæ—fW'6RrÂ²&÷WFS¢v–æFW‚÷6†÷v66Sö¶–æCÖFFöârÒ“°¢¢ð¢7–æ26WEvR‡vRÂ÷F–öç2Ò·Ò’°¢6öç7B²6öçFW‡EG—RÒ&Ö–â"Â&÷WFRÒÒG—Vöb÷F–öç2ÓÓÒ'7G&–ær"ò²6öçFW‡EG—S¢÷F–öç2Ò¢÷F–öç3°¢v—BF†—2ç÷7B‚'6WE÷vR"Â&÷WFRÓÓÒfö–Bò²vRÂ6öçFW‡E÷G—S¢6öçFW‡EG—RÒ¢²vRÂ6öçFW‡E÷G—S¢6öçFW‡EG—RÂ&÷WFRÒ“°¢6öç7BF‚ÒöwV’÷v–æF÷w2òG¶6öçFW‡EG—WÖ°¢6öç7B6†÷vâÒF†—2æ6Æ–VçBç7F÷&Ræ6VÆÂ‡F‚Â'vR"“°¢v—B6WGFÆR‚‚’Óâ6†÷vâçfÇVRÓÓÒvRÂ'6WEvR"Â°¢F‚À¢&Vg&W6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&RæÆöB‡F‚Â²6†–ÆG&Vã¢fÇ6RÂ6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÂ&÷f–ÇFW#¢²'vR%ÒÒ’À¢fÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚¢Ò“°¢Ð¢÷VåW&Â‡W&Â’°¢&WGW&âF†—2ç÷7B‚&÷Vå÷W&Â"Â²W&ÂÒ“°¢Ð¢ò¢¢&WfVÂf–ÆR÷"föÆFW"–âf–æFW"òW‡Æ÷&W"â¢ð¢&WfVÅF‚‡F‚’°¢&WGW&âF†—2ç÷7B‚'&WfVÅ÷F‚"Â²F‚Ò“°¢Ð¢÷Vå6WGF–æw2‚’°¢&WGW&âF†—2ç÷7B‚&÷Vå÷6WGF–æw2"“°¢Ð¢÷VåÇVv–äÖævW"‚’°¢&WGW&âF†—2ç÷7B‚&÷Vå÷ÇVv–åöÖævW""“°¢Ð¢6†÷tfVVF&6²‚’°¢&WGW&âF†—2ç÷7B‚'6†÷uöfVVF&6²"“°¢Ð¢6†÷u6W76–öä–äf–æFW"‡6W76–öå6¶vUV–B’°¢&WGW&âF†—2ç÷7B‚'6†÷u÷6W76–öåö–åöf–æFW""Â6W76–öå6¶vUV–Bò²6W76–öå÷6¶vU÷V–C¢6W76–öå6¶vUV–BÒ¢·Ò“°¢Ð¢6†÷tFDöâ†–B’°¢&WGW&âF†—2ç÷7B‚'6†÷uöFEööâ"Â²–BÒ“°¢Ð¢ò¢ ¢¢–ç7FÆÂFBöç2–çFòÅTäÂ2ÅTäw2FBöâ6†÷v66RFöW2†f7B#‚’âv—fP¢¢²–BÖÂ6†÷v66R6¶vR–B÷"F†R–BöbâFBöâ–âöæR†—G2v†öÆR6¶vP¢¢–ç7FÆÇ2’Â÷"²W&ÂÖ¢V&Æ–2v—D‡V"&Wò†‡GG3¢òöv—F‡V"æ6öÒóÆ÷væW#âóÇ&Wóæ²F†P¢¢66†VÖRÂwwræÂæv—FæBF‚–ç6–FRF†R&Wò&RFöÆW&FVB’Âv†÷6RÆFW7B&VÆV6P¢¢ÅTäÆ—7G2–âF†R6†÷v66RæB–ç7FÆÇ2WfW'’æÇVæFFöæöc²÷"vöövÆRG&—fR6†&P¢¢Æ–æ²FòæÇVæFFöæ†‡GG3¢òöG&—fRævöövÆRæ6öÒöf–ÆRöBóÆ–Câ÷f–Ws÷W7×6†&–æv’Âà¢¢”6Æ÷VBG&—fRöæR†‡GG3¢ò÷wwræ–6Æ÷VBæ6öÒö–6Æ÷VFG&—fRóÆ–Câ3ÆæÖSæ’÷"G&÷&÷‚öæP¢¢†‡GG3¢ò÷wwræG&÷&÷‚æ6öÒ÷66Âöf’óÆ–CâóÆæÖSã÷&Æ¶W“ÓÆ¶W“âfFÃÓ’Âv†–6‚ÅTäF÷væÆöG0¢¢æB–ç7FÆÇ2âF†Rf–ÆR†2Fò&R6†&VBv—F‚ç–öæRv†ò†2F†RÆ–æ³¢ÅTäFöW2æ÷@¢¢6–vâ–âFòvöövÆRÂ”6Æ÷VB÷"G&÷&÷‚âV—F†W"v’ÅTä6·2F†RW6W"FòFBF†RFBöç2Â÷ ¢¢&WÆ6Rv†B—2–ç7FÆÆVBÂ6òF†RW6W"Çv—26öæf—&×2âW&ÂF†B–ç7FÆÇ2æB—2æ÷@¢¢öæRöbF†R6†÷v66Rw2÷vâ&W÷2—26fVBÂæBÅTäÆ—7G2—B–â—G26†÷v66Rg&öÐ¢¢F†VâöâÂFò–ç7FÆÂv–ã²´Æ–æ²&VÖ÷fTFDöçÒf÷&vWG2—Bà¢ ¢¢&W6öÇfW22ÅTä7F'G2Âæ÷Böæ6R–ç7FÆÆVC¢vF6‚´Æ–æ²FDöç7Òf÷"F†R&W7VÇBâ¢¢&Wòv†÷6RÆFW7B&VÆV6R†2æ÷F†–ærÅTä6â–ç7FÆÂÂ÷"6†&VBf–ÆRF†B—2æ÷@¢¢6†&VBv—F‚ç–öæRÂföÆFW"Â÷"æ÷BâFBöâÂ—2öæÇ’f÷VæB÷WBgFW"F†—2&W6öÇfW2ÂæBÅTäFVÆÇ2F†RW6W"â&V¦V7G2v—F‚ÇVæäW'&÷&v†÷6R6öFV—0¢¢V7'bæ–çfÆ–E÷fÇVVf÷"â–Bæò6†÷v66R6¶vR†2ÂW&ÂF†B—2æ÷Bv—D‡V ¢¢&Wò÷"G&—fRÂ”6Æ÷VBG&—fR÷"G&÷&÷‚f–ÆRÆ–æ²Â÷"&÷F‚v—fVã²V7'bæÖ—76–æuöf–VÆFf÷"æV—F†W#²V7'bçFöõöÖç•÷&WVW7G6v†–ÆP¢¢F†B6¶vR—2Ç&VG’–ç7FÆÆ–ærâÅTäv—F†÷WBF†R6öÖÖæB†âöÆFW"öæRÂ÷"öæP¢¢v—F†÷WB—G2FBöâ6†÷v66R’&V¦V7G2v—F‚ÇVæåVç7W÷'FVFà¢ ¢¢W†×ÆP¢¢v—BÇVææwV’æ–ç7FÆÄFDöâ‡²W&Ã¢v‡GG3¢òöv—F‡V"æ6öÒ÷VVF–òÖÆ'2÷f–FVò×v–æF÷rrÒ“°¢¢v—BÇVææwV’æ–ç7FÆÄFDöâ‡²W&Ã¢v‡GG3¢òöG&—fRævöövÆRæ6öÒöf–ÆRöBóÆ–Câ÷f–Ws÷W7×6†&–ærrÒ“°¢¢v—BÇVææwV’æ–ç7FÆÄFDöâ‡²W&Ã¢v‡GG3¢ò÷wwræ–6Æ÷VBæ6öÒö–6Æ÷VFG&—fRóÆ–Câ6×’ÖFBÖöârÒ“°¢¢v—BÇVææwV’æ–ç7FÆÄFDöâ‡²W&Ã¢v‡GG3¢ò÷wwræG&÷&÷‚æ6öÒ÷66Âöf’óÆ–Câö×’ÖFBÖöâæÇVæFFöã÷&Æ¶W“ÓÆ¶W“âfFÃÓrÒ“°¢¢v—BÇVææwV’æ–ç7FÆÄFDöâ‡²–C¢wVVF–òÖÆ'2æÖ–F’Öæ÷FF–öârÒ“°¢¢ð¢7–æ2–ç7FÆÄFDöâ†g&öÒ’°¢v—BF†—2ç÷7B‚&–ç7FÆÅöFEööâ"Âg&öÒ’æ6F6‚†öÆFW$ÇVæ‚&–ç7FÆÄFDöâ"Â&–ç7FÆÅöFEööâ"’“°¢Ð¢ò¢ ¢¢f÷&vWBÆ–æ²´Æ–æ²–ç7FÆÄFDöçÒ†÷"ÅTäw2”Õõ%BU$Â’6fVBÂ2&VÖ÷fRg&öÐ¢¢6†÷v66R–âÅTäFöW2†f7B#‚’â–F—2F†R6¶vRw2–BVæFW ¢¢öwV’÷6†÷v66R÷6¶vW6Â÷"F†R–BöbâFBöâ–â—Bâ—G2Æ—7F–ærÆVfW2ÅTäw0¢¢6†÷v66Ræ÷ræBBF†RæW‡BÆVæ6ƒ²F†R–ç7FÆÆVBFBöâ—2æ÷BF÷V6†VBâ&V¦V7G2v—F€¢¢ÇVæäW'&÷&v†÷6R6öFV—2V7'bæ–çfÆ–E÷fÇVVf÷"â–Bæò6†÷v66R6¶vP¢¢†2ÂV7'bææ÷E÷W&Ö—GFVFf÷"6¶vRöbF†R6†÷v66Rw2÷vâ&W÷2Âæ@¢¢V7'bæÖ—76–æuöf–VÆFv—F‚æò–BâÅTäv—F†÷WBF†R6öÖÖæB&V¦V7G2v—F€¢¢ÇVæåVç7W÷'FVFà¢ ¢¢W†×ÆP¢¢v—BÇVææwV’ç&VÖ÷fTFDöâ‚v6öÒçVVF–òçvW'G•öÖ–F’r“°¢¢ð¢7–æ2&VÖ÷fTFDöâ†–B’°¢v—BF†—2ç÷7B‚'&VÖ÷fUöFEööâ"Â²–BÒ’æ6F6‚†öÆFW$ÇVæ‚'&VÖ÷fTFDöâ"Â'&VÖ÷fUöFEööâ"’“°¢Ð¢ò¢ ¢¢6²F†RW6W"Fò&VÖ÷fRâ–ç7FÆÆVBFBöâ†f7B3’âÅTä6†÷w2—G2÷vâ&ö×B‚%&VÖ÷fP¢¢%f–FVòv–æF÷r#ò"’Â6òvR6âæWfW"&VÖ÷fRöæR6–ÆVçFÇ’â–bF†RW6W"w&VW2ÂÅTä6Æ÷6W0¢¢F†RFBöâv†W&WfW"—B6†÷w2ÂFVÆWFW2—G2föÆFW"–âF†RFBöç2föÆFW"‡v—F‚WfW'’÷F†W ¢¢FBöâ–ç7FÆÆVB–âF†BföÆFW"Âv†–6‚F†R&ö×BæÖW2’æB&W66ç2Â6ò—BÆVfW0¢¢´Æ–æ²FDöç7ÒââFBöâ–ç7FÆÆVBv—F‚VÖ'V–ÆFW"–ç7FÆÆöâÖ4õ2—27–ÖÆ–æ³¢ÅTä¢¢&VÖ÷fW2öæÇ’F†RÆ–æ²ÂæWfW"–÷W"&ö¦V7Bà¢ ¢¢&W6öÇfW22F†R&ö×B÷Vç2Âæ÷Böæ6R&VÖ÷fVC¢vF6‚´Æ–æ²FDöç7Òf÷"F†R&W7VÇB†—@¢¢7F—2F†W&R–bF†RW6W"6æ6VÇ2’â&V¦V7G2v—F‚ÇVæäW'&÷&v†÷6R6öFV—0¢¢V7'bæ–çfÆ–E÷fÇVVf÷"â–Bæ÷B–â´Æ–æ²FDöç7ÒÂV7'bææ÷E÷W&Ö—GFVFf÷"âFBöà¢¢'V–ÇB–çFòÅTäÂV7'bçFöõöÖç•÷&WVW7G6v†–ÆRÅTä—2Ç&VG’6¶–ærÂæ@¢¢V7'bæÖ—76–æuöf–VÆFv—F‚æò–BâÅTäv—F†÷WBF†R6öÖÖæB&V¦V7G2v—F€¢¢ÇVæåVç7W÷'FVFà¢ ¢¢W†×ÆP¢¢v—BÇVææwV’çVæ–ç7FÆÄFDöâ‚v6öÒçVVF–òçf–FVõ÷v–æF÷rr“°¢¢ð¢7–æ2Væ–ç7FÆÄFDöâ†–B’°¢v—BF†—2ç÷7B‚'Væ–ç7FÆÅöFEööâ"Â²–BÒ’æ6F6‚†öÆFW$ÇVæ‚'Væ–ç7FÆÄFDöâ"Â'Væ–ç7FÆÅöFEööâ"’“°¢Ð¢ò¢ ¢¢÷VâF†RVF—F÷"v–æF÷röbF†RÇVv–â–â6Æ÷FöâG&6²÷"'W2Â26Æ–6¶–ær—B–à¢¢ÅTäw2Ö—†W"FöW2†÷"'&–ær—BFòF†Rg&öçB’âÅTäç7vW'2&Vf÷&RF†Rv–æF÷r÷Vç2Âæ@¢¢âV×G’6Æ÷B÷Vç2æ÷F†–æs¢VffV7Bæ÷VäVF—F÷"‚–v—G2f÷"F†Rv–æF÷ræB6—26òà¢¢6W76–öåV–FFVfVÇG2FòF†R6W76–öâ–âÅTäw2v–æF÷râ6öçFW‡EG—VæÖW2F†RÅTäv–æF÷p¢¢Fò÷Vâ—Bg&öÒ†Ö–æ'’FVfVÇC²âFBöâ–ââÇFW&æFRv–æF÷r76W2—G2÷vâÂ7V6€¢¢2ÇEó“²v–æF÷rF†B—2æ÷B÷Vâ&V¦V7G2v—F‚V7'bæ–çfÆ–Eöö&¦V7FÂæBæÖRÅTä¢¢FöW2æ÷B¶æ÷rÖVç2Ö–æ†f7Bs‚’âÅTäv—F†÷WBF†R6öÖÖæB&V¦V7G2v—F€¢¢ÇVæåVç7W÷'FVFà¢ ¢¢W†×ÆP¢¢v—BÇVææwV’ç6†÷uÇVv–â‡G&6²æ–BÂvVffV7Eór“°¢¢v—BÇVææwV’ç6†÷uÇVv–â‡G&6²æ–BÂvVffV7EórÂ²6öçFW‡EG—S¢vÇEórÒ“°¢¢ð¢6†÷uÇVv–â†6†ææVÅV–BÂ6Æ÷BÂ÷F–öç2Ò·Ò’°¢&WGW&âF†—2çÇVv–åv–æF÷r‚'6†÷u÷ÇVv–â"Â'6†÷uÇVv–â"ÂÇVv–å–ÆöB†6†ææVÅV–BÂ6Æ÷BÂ÷F–öç2ç6W76–öåV–BÂ÷F–öç2æ6öçFW‡EG—R’Â÷F–öç2æ6öçFW‡EG—R“°¢Ð¢ò¢ ¢¢6Æ÷6RF†RVF—F÷"v–æF÷röbF†RÇVv–â–â6Æ÷FÂ–b—B—2÷Vââ6VR´Æ–æ²6†÷uÇVv–çÒà¢ ¢¢W†×ÆP¢¢v—BÇVææwV’æ†–FUÇVv–â‡G&6²æ–BÂvVffV7Eór“°¢¢v—BÇVææwV’æ†–FUÇVv–â‡G&6²æ–BÂvVffV7EórÂ²6öçFW‡EG—S¢vÇEórÒ“°¢¢ð¢†–FUÇVv–â†6†ææVÅV–BÂ6Æ÷BÂ÷F–öç2Ò·Ò’°¢&WGW&âF†—2çÇVv–åv–æF÷r‚&†–FU÷ÇVv–â"Â&†–FUÇVv–â"ÂÇVv–å–ÆöB†6†ææVÅV–BÂ6Æ÷BÂ÷F–öç2ç6W76–öåV–BÂ÷F–öç2æ6öçFW‡EG—R’Â÷F–öç2æ6öçFW‡EG—R“°¢Ð¢ò¢ ¢¢÷7B6†÷u÷ÇVv–âò†–FU÷ÇVv–ââÅTäç7vW'2V7'bæ–çfÆ–Eöö&¦V7F&÷F‚v†Vâ—B†2æð¢¢7V6‚6öÖÖæBæBv†VâF†RæÖVBv–æF÷r—2æ÷B÷Vâ†f7Bs‚“¢FVÆÂF†VÒ'B'¢¢v†WF†W"öwV’÷v–æF÷w6Æ—7G2F†Rv–æF÷rà¢¢ð¢7–æ2ÇVv–åv–æF÷r†6öÖÖæBÂÖWF†öBÂ–ÆöBÂ6öçFW‡EG—R’°¢G'’°¢&WGW&âv—BF†—2ç÷7B†6öÖÖæBÂ–ÆöB“°¢Ò6F6‚†W'"’°¢–b†W'"–ç7Fæ6VöbTW'&÷"bbW'"æ6öFRÓÓÒ'V7'bæ–çfÆ–Eöö&¦V7B"bb6öçFW‡EG—RÓÒfö–Bbb6öçFW‡EG—RÓÒ&Ö–â"bbõâ†VF—F÷'ÆÇEõÆB·ÆVF—F÷%õÆB²’BòçFW7B†6öçFW‡EG—R’’°¢6öç7Bv–æF÷w2Òv—BF†—2çv—&RævWB‚"öwV’÷v–æF÷w2"Â²6†–ÆG&Vã¢G'VRÂ&÷W'F–W3¢fÇ6RÂ6öÖÖæG3¢fÇ6RÒ’æ6F6‚‚‚’Óâfö–B“°¢6öç7B÷Vã"Ò‡v–æF÷w3òæ6†–ÆG&VâóòµÒ’ç6öÖR‚†2’Óâ2çF‚ÓÓÒ6öçFW‡EG—R“°¢–b‚÷Vã"’F‡&÷ræWrTW'&÷"‚'V7'bæ–çfÆ–Eöö&¦V7B"ÂÇVææwV’âG¶ÖWF†öGÓ¢ÅTä†2æò÷VâG¶6öçFW‡EG—WÒv–æF÷vÂ²6ÖC¢'÷7B"ÂFƒ¢öwV’òG¶6öÖÖæGÖÒ“°¢Ð¢&WGW&âöÆFW$ÇVæ†ÖWF†öBÂ6öÖÖæB’†W'"“°¢Ð¢Ð¢ò¢¢'VâÅTä&6²6öÖÖæB'’–Bv—F‚W‡G&f–VÆG22—G2FFâW66R†F6‚â¢ð¢W†V7WFR†6öÖÖæBÂFFÒ·Ò’°¢&WGW&âF†—2ç÷7B‚&W†V7WFR"Â²ââæFFÂ6öÖÖæBÒ“°¢Ð¢ò¢ ¢¢ÅTäw2æF—fR÷VâÖf–ÆRF–Æörâ&W6öÇfW2FòF†R6†÷6Vâ¢¦'6öÇWFRF‡2¢¢Â÷"µÖ–`¢¢6æ6VÆÆVBâf–ÇFW'6&Rv–ÆF6&G27V6‚2²r¢çvbrÂr¢æ–c²¢æ–fbuÖà¢ ¢¢F†—2—2F†R¢§F‚&÷WFR¢¢Ââ÷F–Ö—¦F–öâf÷"vWGF–ærf–ÆW2–çFòF†R6W76–öã¢F†P¢¢Væv–æR&VG2F†RF‡2g&öÒF—6²†6W76–öâæ–×÷'EF‚‚–Â6W76–öâæ–×÷'Df–ÆR‚–’Â6òF†P¢¢'—FW2æWfW"72F‡&÷Vv‚F†RvRâF†RvR—G6VÆb6ææ÷B&VBF†W6RF‡3²fWF6† ¢¢æB„…"&VgW6RF†VÒâæVVG2öwV–‡´Æ–æ²wV’æf–Æ&ÆWÒ’æBæF—fRVæv–æRF†B6à¢¢6VRF†Rf–ÆRà¢ ¢¢vçBF†RVF–ò–âF†RvR†FV6öFRÂVF—F–öâÂ6Æ–6R“òFòæ÷BW6RF†—3¢W6P¢¢Æ–çWBG—SÒ&f–ÆR#æÂv†–6‚v—fW2f–ÆVö&¦V7G2WfW'—v†W&RÂæ@¢¢6W76–öâçWÆöDf–ÆR‡²'—FW3¢f–ÆRÒ–FòWBöæR–çFòF†R6W76–öâà¢ ¢¢W†×ÆP¢¢6öç7B·F…ÒÒv—BÇVææwV’æ6†ö÷6Tf–ÆW2‡²f–ÇFW'3¢²r¢çvbuÒÒ“°¢¢–b‡F‚’v—B6W76–öâæ–×÷'EF‚‡F‚“°¢¢ð¢6†ö÷6Tf–ÆW2†÷F–öç2Ò·Ò’°¢6öç7B–ÆöBÒ·Ó°¢–b†÷F–öç2çF—FÆRÓÒfö–B’–ÆöE²'F—FÆR%ÒÒ÷F–öç2çF—FÆS°¢–b†÷F–öç2æf–ÇFW'2ÓÒfö–B’–ÆöE²&f–ÇFW'2%ÒÒ÷F–öç2æf–ÇFW'3°¢–b†÷F–öç2æÆÆ÷t×VÇF—ÆRÓÒfö–B’–ÆöE²&ÆÆ÷uö×VÇF—ÆR%ÒÒ÷F–öç2æÆÆ÷t×VÇF—ÆS°¢–b†÷F–öç2æFVfVÇEF‚ÓÒfö–B’–ÆöE²&FVfVÇE÷F‚%ÒÒ÷F–öç2æFVfVÇEFƒ°¢&WGW&âF†—2æF–Æör‚'6†÷uö÷VåöF–Æör"Â–ÆöBÂ'&VÆV6Uöf–ÆUö6†ö÷6W""Â÷F–öç2çF–ÖV÷WD×2“°¢Ð¢ò¢ ¢¢ÅTäw2æF—fRföÆFW"F–Æörâ&W6öÇfW2FòF†R6†÷6VâföÆFW'2r¢¦'6öÇWFRF‡2¢¢Â÷"µÖ ¢¢–b6æ6VÆÆVBâF‚&÷WFRÆ–¶R´Æ–æ²6†ö÷6Tf–ÆW7Ó¢†æBF†RF‡2Fð¢¢´Æ–æ²Æ—7Df–ÆW7Ò÷"F†RVæv–æRÂæ÷BFòfWF6†âÅTäF†Vâ6·2F†RW6W"Âöæ6Rf÷"ÆÂF†P¢¢föÆFW'2–6¶VBÂv†WF†W"WfW'’FBöâÖ’&VBF†VÒ†f7B32’â–bF†W’ÆÆ÷r—BÂV6€¢¢&V6öÖW2&ÆW76VBföÆFW#¢´Æ–æ²Æ—7Df–ÆW7Ò&VG2—BæBWfW'’föÆFW"–ç6–FR—BÂg&öÒæ÷röà¢¢æBgFW"ÅTä&W7F'G2â–bæ÷BÂ–÷R7F–ÆÂvWBF†RF‡2†f÷"6W76–öâæ–×÷'EF‚‚–’Â'W@¢¢´Æ–æ²Æ—7Df–ÆW7Ò&VgW6W2F†VÓ²6†V6²´Æ–æ²&ÆW76VDföÆFW'7Òâæ÷F†–ær—26¶VBf÷"föÆFW ¢¢Ç&VG’&ÆW76VB÷"–ç6–FRöæRâæVVG2öwV–‡´Æ–æ²wV’æf–Æ&ÆWÒ’æB¢¢ÅTäF†B†2F†RF–Æör†f7Bb“²âöÆFW"öæR&V¦V7G2v—F‚ÇVæåVç7W÷'FVFà¢ ¢¢W†×ÆP¢¢6öç7B¶föÆFW%ÒÒv—BÇVææwV’æ6†ö÷6TföÆFW'2‡²F—FÆS¢t6†ö÷6R6×ÆRföÆFW"rÒ“°¢¢–b†föÆFW"’6öç6öÆRæÆör†v—BÇVææwV’æÆ—7Df–ÆW2†föÆFW"’“°¢¢ð¢6†ö÷6TföÆFW'2†÷F–öç2Ò·Ò’°¢6öç7B–ÆöBÒ·Ó°¢–b†÷F–öç2çF—FÆRÓÒfö–B’–ÆöE²'F—FÆR%ÒÒ÷F–öç2çF—FÆS°¢–b†÷F–öç2æÆÆ÷t×VÇF—ÆRÓÒfö–B’–ÆöE²&ÆÆ÷uö×VÇF—ÆR%ÒÒ÷F–öç2æÆÆ÷t×VÇF—ÆS°¢–b†÷F–öç2æFVfVÇEF‚ÓÒfö–B’–ÆöE²&FVfVÇE÷F‚%ÒÒ÷F–öç2æFVfVÇEFƒ°¢&WGW&âF†—2æF–Æör‚'6†÷uöföÆFW%öF–Æör"Â–ÆöBÂ'&VÆV6Uöf–ÆUö6†ö÷6W""Â÷F–öç2çF–ÖV÷WD×2’æ6F6‚†öÆFW$ÇVæ‚&6†ö÷6TföÆFW'2"Â'6†÷uöföÆFW%öF–Æör"’“°¢Ð¢ò¢ ¢¢F†Rf–ÆW2æBföÆFW'2F—&V7FÇ’–ç6–FRF†RföÆFW"BF†Â2ÅTä6VW2F†RF—6²†f7@¢¢b’â†–FFVâVçG&–W2&RÆVgB÷WC²F†R&W7B&R–âæGW&Â÷&FW"Â2ÅTäw2÷vâ'&÷w6W'0¢¢6÷'C¢66R–væ÷&VBÂæBçVÖ&W'2'’fÇVRÂ6òF¶S&6öÖW2&Vf÷&RF¶SâF†×W7@¢¢&R'6öÇWFRà¢ ¢¢ÅTäÆ—7G2öæÇ’F†R&ÆW76VBföÆFW'2‡´Æ–æ²&ÆW76VDföÆFW'7Ò’æBF†RföÆFW'2–ç6–FRF†VÓ ¢¢öæR–6¶VBv—F‚´Æ–æ²6†ö÷6TföÆFW'7Ò÷"G&÷VBöââFBöâ†ÇVææöåF„G&÷‚–’æ@¢¢ÆÆ÷vVB–âÅTäw2&ö×BÂÆÆ÷vVBF‡&÷Vv‚´Æ–æ²FD&ÆW76VDföÆFW'ÒÂ÷"FFVB–â6WGF–æw2à¢¢FBöç2âdôÄDU%2âÅTä¢¢&VÖVÖ&W'2F†VÒ7&÷72&W7F'G2ÂBÖ÷7BcB‡F†RöÆFW7B&Rf÷&v÷GFVâf—'7B’ÂVçF–ÂF†P¢¢W6W"&VÖ÷fW2F†VÒF†W&RâF†W’&RÅTä×v–FRÂæ÷BW"FBöââF‚—2§VFvVBv†W&R—@¢¢&VÆÇ’—2Â6òâæ÷"Æ–æ²÷WBöb&ÆW76VBföÆFW"—2&VgW6VBÂæB6ò—2†–FFVà¢¢föÆFW"–ç6–FRöæR†æv—F’âf÷"WfW'—F†–ær&VÆ÷r¢¢föÆFW"–âöæR6ÆÂÂW6R´Æ–æ²Æ—7DÆÄf–ÆW7Òà¢ ¢¢&V¦V7G2v—F‚ÇVæäW'&÷&v†÷6R6öFV—2V7'bææ÷E÷W&Ö—GFVFv†VâF†—2æ÷B–à¢¢w&çFVBföÆFW"‡v†WF†W"÷"æ÷Bç—F†–ær—2F†W&S¢6²v—F‚´Æ–æ²6†ö÷6TföÆFW'7Ò’À¢¢V7'bæf–ÆW7—7FVÕöW'&÷&v†Vâæ÷F†–ær—2BF†÷"—B6ææ÷B&R&VBÂæ@¢¢V7'bæ–çfÆ–E÷fÇVVv†VâF†—2&VÆF—fR÷"æÖW2f–ÆRââöÆFW"ÅTäv—F†÷W@¢¢F†R6öÖÖæB&V¦V7G2v—F‚ÇVæåVç7W÷'FVF²âöÆFW"ÅTäÆ—7G2ç’föÆFW"à¢ ¢¢W†×ÆP¢¢6öç7B¶föÆFW%ÒÒv—BÇVææwV’æ6†ö÷6TföÆFW'2‡²F—FÆS¢t6†ö÷6R6×ÆRföÆFW"rÒ“°¢¢f÷"†6öç7BVçG'’öbföÆFW"òv—BÇVææwV’æÆ—7Df–ÆW2†föÆFW"’¢µÒ’°¢¢–b‚VçG'’æ—4F—&V7F÷'’bbVçG'’ææÖRæVæG5v—F‚‚rçvbr’’v—B6W76–öâæ–×÷'EF‚†VçG'’çF‚“°¢¢Ð¢¢ð¢7–æ2Æ—7Df–ÆW2‡F‚’°¢6öç7B&WÇ’Òv—BF†—2ç÷7B‚&Æ—7Eöf–ÆW2"Â²F‚Ò’æ6F6‚†öÆFW$ÇVæ‚&Æ—7Df–ÆW2"Â&Æ—7Eöf–ÆW2"’“°¢&WGW&â‡&WÇ“òæf–ÆW2óòµÒ’æÖ‚†b’Óâ‡²æÖS¢bææÖRÂFƒ¢bçF‚Â—4F—&V7F÷'“¢bæ—5öF—&V7F÷'’Ò’“°¢Ð¢ò¢ ¢¢WfW'—F†–ær&VÆ÷rF†RföÆFW"BF†ÂWfW'’föÆFW"–ç6–FR—B–æ6ÇVFVB†f7B32“¢V6€¢¢föÆFW"w2VçG'’—2föÆÆ÷vVB'’—G2÷vâ6öçFVçG2ÂV6‚ÆWfVÂ–â´Æ–æ²Æ—7Df–ÆW7Òr÷&FW"À¢¢æBWfW'’VçG'’†2—G2&VÆF—fUF†â†–FFVâf–ÆW2æBföÆFW'2&RÆVgB÷WBÂæBÆ–æ°¢¢FòföÆFW"—2Æ—7FVB'WBæ÷BföÆÆ÷vVBâG'Væ6FVF—2G'VRv†VâÅTä7F÷VBB—G0¢¢Æ–Ö—BƒÃVçG&–W2Â÷"R6V6öæG2öb&VF–ær“²Æ—7BföÆFW"gW'F†W"F÷vâFò6VRF†R&W7BâF†×W7B&R¢¢&ÆW76VBföÆFW"÷"–ç6–FRöæRÂv—F‚F†R6ÖRW'&÷'22´Æ–æ²Æ—7Df–ÆW7ÒâÅTäF†@¢¢6ææ÷BÆ—7B&V7W'6—fVÇ’&V¦V7G2v—F‚ÇVæåVç7W÷'FVFà¢ ¢¢W†×ÆP¢¢6öç7B²f–ÆW2ÒÒv—BÇVææwV’æÆ—7DÆÄf–ÆW2‚rõW6W'2öÖRõ6×ÆW2r“°¢¢6öç7BÆö÷2Òf–ÆW2æf–ÇFW"‚†b’Óâbæ—4F—&V7F÷'’bbbç&VÆF—fUF‚ç7F'G5v—F‚‚tÆö÷2òr’“°¢¢ð¢7–æ2Æ—7DÆÄf–ÆW2‡F‚’°¢6öç7B&WÇ’Òv—BF†—2ç÷7B‚&Æ—7Eöf–ÆW2"Â²F‚Â&V7W'6—fS¢G'VRÒ’æ6F6‚†öÆFW$ÇVæ‚&Æ—7DÆÄf–ÆW2"Â&Æ—7Eöf–ÆW2"’“°¢–b‡G—Vöb&WÇ“òçG'Væ6FVBÓÒ&&ööÆVâ"’F‡&÷ræWrVç7W÷'FVB‚&ÇVææwV’æÆ—7DÆÄf–ÆW3¢F†—2ÅTäÆ—7G2öæRföÆFW"BF–ÖS²—BæVVG2æWvW"ÅTäâW6RÆ—7Df–ÆW2â"“°¢6öç7Bf–ÆW2Ò‡&WÇ’æf–ÆW2óòµÒ’æÖ‚†b’Óâ‡²æÖS¢bææÖRÂFƒ¢bçF‚Â—4F—&V7F÷'“¢bæ—5öF—&V7F÷'’Â&VÆF—fUFƒ¢bç&VÆF—fU÷F‚óòbææÖRÒ’“°¢&WGW&â²f–ÆW2ÂG'Væ6FVC¢&WÇ’çG'Væ6FVBÓ°¢Ð¢ò¢ ¢¢6²F†RW6W"FòÆWBWfW'’FBöâ&VBF†RföÆFW"BF†æBWfW'’föÆFW"–ç6–FR—BÀ¢¢Ö¶–ær—B&ÆW76VBföÆFW"†f7B32’âÅTä6†÷w2—G2÷vâ&ö×B‚$âFBöâvçG2Fò&V@¢¢F†RföÆFW"âââ"’Âv—F‚DôâuBÄÄõr2F†RFVfVÇBÂ6òvR6âæWfW"&ÆW72öæP¢¢6–ÆVçFÇ’â&W6öÇfW22F†R&ö×B÷Vç2Âæ÷Böæ6Rç7vW&VC¢vF6‚´Æ–æ²&ÆW76VDföÆFW'7Ð¢¢†gFW"´Æ–æ²vF6„&ÆW76VDföÆFW'7Ò’f÷"F†R&W7VÇBâ&W6öÇfW2Böæ6RÂv—F†÷WB6¶–ærÂv†Và¢¢F†RföÆFW"—2Ç&VG’&ÆW76VB÷"–ç6–FRöæRF†B—2à¢ ¢¢ÅTäæWfW"6·2f÷"föÆFW"Föò'&öBf÷"öæRç7vW#¢F—6²w2&ö÷BÂF†R†öÖRföÆFW"÷ ¢¢föÆFW"†öÆF–ær—B†õW6W'6’Â÷"âôÆ–'&'–²6²f÷"föÆFW"–ç6–FRöæR–ç7FV@¢¢†âô×W6–6’âöæ6RF†RW6W"6—2DôâuBÄÄõrÂÅTäFöW2æ÷B6²f÷"F†BföÆFW"v–âVçF–À¢¢—B&W7F'G2âF†RW6W"6â7F–ÆÂFBç’föÆFW"–â6WGF–æw2âFBöç2âdôÄDU%2à¢ ¢¢&V¦V7G2v—F‚ÇVæäW'&÷&v†÷6R6öFV—2V7'bæ–çfÆ–E÷fÇVVf÷"&VÆF—fRF‚÷ ¢¢f–ÆRÂV7'bæf–ÆW7—7FVÕöW'&÷&v†Vâæ÷F†–ær—2BF†ÂV7'bææ÷E÷W&Ö—GFVF ¢¢‡v—F†÷WB6¶–ær’f÷"föÆFW"Föò'&öB÷"öæRF†RW6W"&VgW6VBF†—26W76–öâÂæ@¢¢V7'bçFöõöÖç•÷&WVW7G6v†–ÆRÅTä—2Ç&VG’6¶–ærâÅTäv—F†÷WBF†R6öÖÖæ@¢¢&V¦V7G2v—F‚ÇVæåVç7W÷'FVFà¢ ¢¢W†×ÆP¢¢v—BÇVææwV’çvF6„&ÆW76VDföÆFW'2‚“°¢¢v—BÇVææwV’æFD&ÆW76VDföÆFW"‚rõW6W'2öÖRõ6×ÆW2r“°¢¢ÇVææwV’æ&ÆW76VDföÆFW'2æöä6†ævR‚‚’Óâ6öç6öÆRæÆör†ÇVææwV’æ&ÆW76VDföÆFW'2çfÇVR’“°¢¢ð¢7–æ2FD&ÆW76VDföÆFW"‡F‚’°¢v—BF†—2ç÷7B‚&FEö&ÆW76VEöföÆFW""Â²F‚Ò’æ6F6‚†öÆFW$ÇVæ‚&FD&ÆW76VDföÆFW""Â&FEö&ÆW76VEöföÆFW""’“°¢Ð¢ò¢ ¢¢7F÷ÆWGF–ærFBöç2&VB&ÆW76VBföÆFW"†f7B32’Âv—F†÷WB6¶–æs¢&VÖ÷f–ær66W70¢¢æVVG2æò6öç6VçBâF†×W7B&RöæRöb´Æ–æ²&ÆW76VDföÆFW'7Ó²föÆFW"–ç6–FRöæR6ææ÷@¢¢&R&VÖ÷fVBöâ—G2÷vââ´Æ–æ²&ÆW76VDföÆFW'7Ò†26†ævVB'’F†RF–ÖRF†—2&W6öÇfW2à¢¢&V¦V7G2v—F‚ÇVæäW'&÷&v†÷6R6öFV—2V7'bæ–çfÆ–E÷fÇVVf÷"ç’÷F†W"F‚â¢¢ÅTäv—F†÷WBF†R6öÖÖæB&V¦V7G2v—F‚ÇVæåVç7W÷'FVFà¢ ¢¢W†×ÆP¢¢f÷"†6öç7BföÆFW"öbÇVææwV’æ&ÆW76VDföÆFW'2çfÇVRóòµÒ’v—BÇVææwV’ç&VÖ÷fT&ÆW76VDföÆFW"†föÆFW"“°¢¢ð¢7–æ2&VÖ÷fT&ÆW76VDföÆFW"‡F‚’°¢v—BF†—2ç÷7B‚'&VÖ÷fUö&ÆW76VEöföÆFW""Â²F‚Ò’æ6F6‚†öÆFW$ÇVæ‚'&VÖ÷fT&ÆW76VDföÆFW""Â'&VÖ÷fUö&ÆW76VEöföÆFW""’“°¢Ð¢ò¢ ¢¢F†RU$Â–÷W"FBöâw2vRÆöG2Æö6Âf–ÆRg&öÒÂv—fVâ—G2'6öÇWFRF††g&öÐ¢¢´Æ–æ²6†ö÷6Tf–ÆW7ÒÂ´Æ–æ²Æ—7Df–ÆW7ÒÂÇVææöåF„G&÷‚–Â÷"F‚–÷R6fVBÂ6’–à¢¢6W76–öâç7F÷&vV’â6WB—B2Çf–FVóæÂÆVF–óæ÷"Æ–Ösæ7&6Â÷"&VBF†R'—FW0¢¢v—F‚„ÔÄ‡GG&WVW7B†f7BB’âF†—2—2†÷rvRÆ—2÷"&VG2f–ÆR—B¶æ÷w2öæÇ’'¢¢F‚à¢ ¢¢ç’f–ÆR–â&ÆW76VBföÆFW"‡´Æ–æ²&ÆW76VDföÆFW'7Ò’—26W'fVBv†FWfW"—G2G—S¢¥4ôâÀ¢¢FW‡BÂ–ÖvW2ÂDg22vVÆÂ2ÖVF–†f7B32’â†–FFVâf–ÆW2&VÆ÷rF†R&ÆW76VBföÆFW ¢¢†æv—FÂæVçf’æBÆ–æ·2F†BÆVB÷WBöb—B&Ræ÷Bâ÷WG6–FRF†R&ÆW76VBföÆFW'2öæÇ¢¢VF–òÂf–FVòæBÔ”D’&R6W'fVBÂ2&VÆ÷rà¢ ¢¢FDöä–F—2–÷W"Öæ–fW7Bw2–F¢F†Rf–ÆR—26W'fVBFòF†BFBöâw2vW2öæÇ’âöà¢¢Ö4õ2F†RU$Â—2VÖ6öçFVçC¢òóÇ–÷W"FBöãâóÇFƒææB7W÷'G2'—FR&ævW2Â6òÖVF–¢¢6VV·2v—F†÷WB&VF–ærF†Rv†öÆRf–ÆS²öâv–æF÷w2—B—2f–ÆS¢òòöU$ÂÂv†–6‚ÖVF–¢¢VÆVÖVçG2æB„ÔÄ‡GG&WVW7BÆöB'WBfWF6‚‚–&VgW6W2â6²v–à¢¢gFW"WfW'’&VÆöC¢ÅTäf÷&vWG2F†Rf–ÆW2—B6W'fVBv†Vâ—BV—G2à¢ ¢¢÷WG6–FRF†R&ÆW76VBföÆFW'2öæÇ’&VÂÖVF–—26W'fVBâÅTäföÆÆ÷w2Æ–æ·2æB6†V6·2F†Rf–ÆRF†W’ÆVBFó¢—BæVVG0¢¢âVF–òÂf–FVò÷"Ô”D’W‡FVç6–öâ†×FÂÓGfÂÖ÷fÂvV&ÖÂöwfÂvfÂ–fÀ¢¢–ffÂ×6ÂÓFÂfÆ6ÂövvÂövÂ÷W6ÂÖ–FÂÖ–F–’æBF†Bf÷&ÖBw0¢¢6–væGW&R–â—G2f—'7B'—FW2†ÕF†Ff÷"7FæF&BÔ”D’f–ÆR’â&V¦V7G2v—F‚¢¢ÇVæäW'&÷&v†÷6R6öFV—2V7'bæ–çfÆ–E÷fÇVVf÷"&VÆF—fRF‚ÂföÆFW"Â÷"¢¢f–ÆR÷WG6–FRF†R&ÆW76VBföÆFW'2F†B—2æ÷BVF–òÂf–FVò÷"Ô”D“²V7'bæf–ÆW7—7FVÕöW'&÷&v†Và¢¢æ÷F†–ær—2BF††6W76–öâ÷VæVBöâæ÷F†W"6ö×WFW"Âf–ÆRÖ÷fVB’÷"—B6ææ÷@¢¢&R&VC²V7'bææ÷Eö–ç7FÆÆVFv†VâFDöä–FæÖW2æò–ç7FÆÆVBFBöâv—F‚Æö6À¢¢vRâÅTäv—F†÷WBF†R6öÖÖæB&V¦V7G2v—F‚ÇVæåVç7W÷'FVFà¢ ¢¢W†×ÆP¢¢6öç7B·F…ÒÒv—BÇVææwV’æ6†ö÷6Tf–ÆW2‡²f–ÇFW'3¢²r¢æÖ÷c²¢æ×BuÒÒ“°¢¢–b‡F‚’f–FVòç7&2Òv—BÇVææwV’ç6W'fTÖVF–f–ÆR‚v6öÒæW†×ÆRæ×’ÖFBÖöârÂF‚“°¢¢ð¢7–æ26W'fTÖVF–f–ÆR†FDöä–BÂF‚’°¢6öç7Bv6ÒÒF†—2æ6Æ–VçBçv6Ó°¢–b‡v6Ò’&WGW&â6W'fUv6ÔÖVF–f–ÆR‡v6ÒæÖöGVÆRäe2ÂFDöä–BÂF‚“°¢6öç7B&WÇ’Òv—BF†—2ç÷7B‚'6W'fUöÖVF–öf–ÆR"Â²FEööåö–C¢FDöä–BÂF‚Ò’æ6F6‚†öÆFW$ÇVæ‚'6W'fTÖVF–f–ÆR"Â'6W'fUöÖVF–öf–ÆR"’“°¢–b‡G—Vöb&WÇ“òçW&ÂÓÒ'7G&–ær"’F‡&÷ræWrTW'&÷"‚'V7'bæFVfVÇEöW'&÷""Â'6W'fUöÖVF–öf–ÆS¢ÅTä&WÆ–VBæòW&Â"Â²6ÖC¢'÷7B"ÂFƒ¢"öwV’÷6W'fUöÖVF–öf–ÆR"Ò“°¢&WGW&â&WÇ’çW&Ã°¢Ð¢ò¢ ¢¢ÅTäw2æF—fR6fRF–Æörâ&W6öÇfW2FòF†R6†÷6Vâ'6öÇWFRF‚Â÷"VæFVf–æVF–`¢¢6æ6VÆÆVBâÆ–¶R´Æ–æ²6†ö÷6Tf–ÆW7ÒF†RF‚—2f÷"F†RVæv–æR†f÷"W†×ÆR&VæFW"w0¢¢÷WGWEF‡6“²F†RvR6ææ÷Bw&—FRFò—Bà¢ ¢¢W†×ÆP¢¢6öç7BF‚Òv—BÇVææwV’æ6†ö÷6U6fUF‚‡²W‡FVç6–öç3¢²wvbuÒÒ“°¢¢ð¢7–æ26†ö÷6U6fUF‚†÷F–öç2Ò·Ò’°¢6öç7B–ÆöBÒ·Ó°¢–b†÷F–öç2æFVfVÇEF‚ÓÒfö–B’–ÆöE²&FVfVÇE÷F‚%ÒÒ÷F–öç2æFVfVÇEFƒ°¢–b†÷F–öç2æW‡FVç6–öç2ÓÒfö–B’–ÆöE²&W‡FVç6–öç2%ÒÒ÷F–öç2æW‡FVç6–öç3°¢6öç7Bf–ÆW2Òv—BF†—2æF–Æör‚'6†÷u÷6fUöF–Æör"Â–ÆöBÂ²'&VÆV6Uöf–ÆUö6†ö÷6W""Â'&VÆV6U÷6fUöF–Æör%ÒÂ÷F–öç2çF–ÖV÷WD×2“°¢&WGW&âf–ÆW5³Ó°¢Ð¢ò¢¢6†÷r&öw&W72F6²–âÅTäâ6ÆÂ&öw&W72‚–v—F‚âãÂF†VâFöæR‚–â¢ð¢7–æ27F'EF6²‡F—FÆRÂ÷F–öç2Ò·Ò’°¢6öç7BF6µV–BÒ&æFöÕV–B‚“°¢6öç7B–ÆöBÒ²F6µ÷V–C¢F6µV–BÂF—FÆRÓ°¢–b†÷F–öç2ææF—fU&öw&W74&"ÓÒfö–B’–ÆöE²'W6UöæF—fU÷&öw&W75ö&"%ÒÒ÷F–öç2ææF—fU&öw&W74&#°¢v—BF†—2ç÷7B‚&FE÷F6²"Â–ÆöB“°¢&WGW&â°¢&öw&W73¢‡W&6VçB’ÓâF†—2ç÷7B‚'WFFU÷F6²"Â²F6µ÷V–C¢F6µV–BÂW&6VçEö6ö×ÆWFS¢W&6VçBÒ’çF†Vâ‚‚’Óâfö–B’À¢FöæS¢‚’ÓâF†—2ç÷7B‚'&VÖ÷fU÷F6²"Â²F6µ÷V–C¢F6µV–BÒ’çF†Vâ‚‚’Óâfö–B¢Ó°¢Ð¢ò¢ ¢¢†öÆB&6²ÅTäw2ÖöFÂ&öw&W72F–Æörv†–ÆRF†—2vR6†÷w2—G2÷vâ&öw&W72T’Âæ@¢¢6Æ÷6RöæRÇ&VG’÷Vâ†f7B##2’âF†R†öÆB—2×v–FS¢—Bv—F††öÆG2F†RF–ÆöröbWfW'¢¢F6²'WBöæR7F'FVBv—F‚æF—fU&öw&W74&&â&VÆV6R—Bg&öÒf–æÆÇ–²vF6†Föp¢¢&VÆV6W2—BgFW"Ö„×6†FVfVÇBGvòÖ–çWFW2’ÂæB6òFöW2F†RvRvö–ærv’v†Vâ—@¢¢7F–ÆÂ6ââÅTäFöW2æ÷BG&÷âFBöâw2†öÆBv†VâF†RFBöâ6Æ÷6W2†f7B##B’à¢ ¢¢W†×ÆP¢¢6öç7B†öÆBÒv—BÇVææwV’ç7W&W75&öw&W72‚“°¢¢G'’°¢¢v—Bv÷&²‚“°¢¢Òf–æÆÇ’°¢¢v—B†öÆBç&VÆV6R‚“°¢¢Ð¢¢ð¢7W&W75&öw&W72†÷F–öç2Ò·Ò’°¢&WGW&â7W&W75&öw&W72‚†6öÖÖæBÂ–ÆöB’ÓâF†—2ç÷7B†6öÖÖæBÂ–ÆöB’æ6F6‚†öÆFW$ÇVæ‚'7W&W75&öw&W72"Â6öÖÖæB’’Â&æFöÕV–B‚’Â÷F–öç2“°¢Ð¢7–æ2F–Æör†6öÖÖæBÂ–ÆöBÂ&VÆV6S"ÂF–ÖV÷WD×2Ò¢fSB’°¢6öç7B&WÇ’Òv—BF†—2ç÷7B†6öÖÖæBÂ–ÆöB“°¢6öç7BV–BÒG—Vöb&WÇ’ÓÓÒ'7G&–ær"ò&WÇ’¢&WÇ“òçV–C°¢–b‚V–B’&WGW&âµÓ°¢6öç7BæöFRÒöwV’öf–ÆUö6†ö÷6W"òG·V–GÖ°¢6öç7B7FGW2ÒF†—2æ6Æ–VçBç7F÷&Ræ6VÆÂ†æöFRÂ'7FGW2"“°¢6öç7Bf–ÆW2ÒF†—2æ6Æ–VçBç7F÷&Ræ6VÆÂ†æöFRÂ&f–ÆW2"“°¢6öç7BvF6‚ÒF†—2æ6Æ–VçBç7F÷&RçvF6‚†æöFRÂ²ÆöC¢²fÆGfÇVS¢G'VRÂ6öÖÖæG3¢fÇ6RÒÒ“°¢G'’°¢v—BvF6‚ç&VG“°¢v—BæWr&öÖ—6R‚‡&W6öÇfRÂ&V¦V7B’Óâ°¢6öç7BF–ÖW"Ò6WEF–ÖV÷WB‚‚’Óâ°¢Vç7V"‚“°¢&V¦V7B†æWr&WVW7EF–ÖV÷WB†6öÖÖæBÂæöFRÂF–ÖV÷WD×2’“°¢ÒÂF–ÖV÷WD×2“°¢6öç7B6†V6²Ò‚’Óâ°¢6öç7B2Ò7FGW2çfÇVS°¢–b‡2ÓÓÒ'6VÆV7FVB"ÇÂ2ÓÓÒ&6æ6VÆÆVB"’°¢6ÆV%F–ÖV÷WB‡F–ÖW"“°¢Vç7V"‚“°¢&W6öÇfR‚“°¢Ð¢Ó°¢6öç7BVç7V"Ò7FGW2æöä6†ævR†6†V6²“°¢6†V6²‚“°¢Ò“°¢&WGW&â7FGW2çfÇVRÓÓÒ'6VÆV7FVB"ò†f–ÆW2çfÇVRóòµÒ’æÖ‚†b’ÓâbçF‚’¢µÓ°¢Òf–æÆÇ’°¢vF6‚ç&VÆV6R‚“°¢f÷"†6öç7BæÖRöbG—Vöb&VÆV6S"ÓÓÒ'7G&–ær"ò·&VÆV6S%Ò¢&VÆV6S"’°¢–b†v—BF†—2ç÷7B†æÖRÂ²V–BÒ’çF†Vâ‚‚’ÓâG'VRÂ‚’ÓâfÇ6R’’'&V³°¢Ð¢Ð¢Ð¢Ó°¢gVæ7F–öâöÆFW$ÇVæ†ÖWF†öBÂ6öÖÖæB’°¢&WGW&â†W'"’Óâ°¢–b†W'"–ç7Fæ6VöbTW'&÷"bbW'"æ6öFRÓÓÒ'V7'bæ–çfÆ–Eöö&¦V7B"’°¢F‡&÷ræWrVç7W÷'FVB†ÇVææwV’âG¶ÖWF†öGÓ¢F†—2ÅTä†2æòöwV’òG¶6öÖÖæGÓ²—BæVVG2æWvW"ÅTäæ“°¢Ð¢F‡&÷rW'#°¢Ó°¢Ð¢gVæ7F–öâÇVv–å–ÆöB†6†ææVÅV–BÂ6Æ÷BÂ6W76–öåV–BÂ6öçFW‡EG—R’°¢6öç7B–ÆöBÒ²6†ææVÅ÷V–C¢6†ææVÅV–BÂ–ç6W'E÷G—S¢6Æ÷BÓ°¢–b‡6W76–öåV–BÓÒfö–B’–ÆöE²'6W76–öå÷V–B%ÒÒ6W76–öåV–C°¢–b†6öçFW‡EG—RÓÒfö–B’–ÆöE²&6öçFW‡E÷G—R%ÒÒ6öçFW‡EG—S°¢&WGW&â–ÆöC°¢Ð¢gVæ7F–öâ6ÖUV–B†Â"’°¢&WGW&âç&WÆ6TÆÂ‚"Ò"Â""’çFôÆ÷vW$66R‚’ÓÓÒ"ç&WÆ6TÆÂ‚"Ò"Â""’çFôÆ÷vW$66R‚“°¢Ð¢gVæ7F–öâ&æFöÕV–B‚’°¢6öç7BrÒvÆö&ÅF†—3°¢6öç7B&rÒræ7'—Fóòç&æFöÕUT”Còâ‚’óòG´FFRææ÷r‚’çFõ7G&–ærƒb—ÒG´ÖF‚ç&æFöÒ‚’çFõ7G&–ærƒb’ç6Æ–6Rƒ"—Ö°¢&WGW&â&rç&WÆ6TÆÂ‚"Ò"Â""“°¢Ð¢gVæ7F–öâ–ç7Fæ6T–Dg&öÕW&Â‚’°¢6öç7B6V&6ƒ"ÒvÆö&ÅF†—2æÆö6F–öãòç6V&6ƒ°¢–b‡G—Vöb6V&6ƒ"ÓÒ'7G&–ær"’&WGW&âfö–B°¢&WGW&âæWrU$Å6V&6…&×2‡6V&6ƒ"’ævWB‚&FEööåö–ç7B"’óòfö–B°¢Ð¢gVæ7F–öâ&WÇ”6†–ÆG&Vâ‡&WÇ’’°¢6öç7B6†–ÆG&VâÒG—Vöb&WÇ’ÓÓÒ&ö&¦V7B"bb&WÇ’ÓÒçVÆÂò&WÇ’æ6†–ÆG&Vâ¢fö–B°¢&WGW&â'&’æ—4'&’†6†–ÆG&Vâ’ò6†–ÆG&Vâæf–ÇFW"‚†2’ÓâG—Vöb2ÓÓÒ&ö&¦V7B"bb2ÓÒçVÆÂ’¢µÓ°¢Ð¢gVæ7F–öâ6†–ÆDæÖR†6†–ÆB’°¢6öç7B&rÒ6†–ÆBçF‚óò6†–ÆBææÖS°¢&WGW&âG—Vöb&rÓÓÒ'7G&–ær"ò&rç6Æ–6R‡&ræÆ7D–æFW„öb‚"ò"’²’¢"#°¢Ð ¢òò7&2öÖöFVÂöFBÖöâÖ6FVv÷&–W2çG0¢f"DEôôåô4DTtõ$”U2Ò°¢²æÖS¢$’FööÇ2"ÂFW67&—F–öã¢$FBöç2F†BW6Râ’ÖöFVÂ÷"vVçB2F†R6÷&RfVGW&S¢76—7FçG2F†Bç7vW"VW7F–öç2&÷WB–÷W"6W76–öâÂvVæW&FR÷"G&ç6f÷&ÒÖFW&–Âg&öÒ&ö×BÂ÷"6''’÷WBF6·2öâ–÷W"&V†Æbâ"ÒÀ¢²æÖS¢$6öçG&öÂ"ÂFW67&—F–öã¢$FBöç2F†B6öçG&öÂ6öÖWF†–ær„ÅTäÂÇVv–ç2Â÷F†W"’g&öÒ7W7FöÒ–çFW&f6S¢FBöâT’Â†&Gv&R6öçG&öÆÆW'2æB7W&f6W2ÂæB6öçG&öÂ7W&f6R&÷Fö6öÇ2â"ÒÀ¢²æÖS¢$7&VFR"ÂFW67&—F–öã¢$FBöç2f÷"7F'F–ær6öÖWF†–æræWs¢–FVvVæW&F÷'2Â6†÷&BæBÖVÆöG’†VÇW'2Â&VBæBGFW&âÖ¶W'2ÂÇ—&–2æB'&ævVÖVçB&ö×G2ÂæB÷F†W"6¶WF6†–ærFööÇ2â"ÒÀ¢²æÖS¢$Ô”D’"ÂFW67&—F–öã¢$FBöç2F†BvVæW&FRÂ&ö6W72Â&÷WFR÷"VF—BÔ”D’FF¢'Vvv–F÷'2ÂVçF—¦W'2Â‡VÖæ—¦W'2æBÔ”D’Ö–ærFööÇ2â"ÒÀ¢²æÖS¢%&V6÷&F–ær"ÂFW67&—F–öã¢$FBöç2F†B7W÷'B6GW&–ærVF–òæBÔ”D“¢F¶RÖævVÖVçBÂVæ6‚æB6ö×†VÇW'2Â–çWBæBÖöæ—F÷&–ær6WGWÂæB6÷VçBÖ–â÷"6Æ–6²FööÇ2â"ÒÀ¢²æÖS¢$VF—F–ær"ÂFW67&—F–öã¢$FBöç2F†B6†ævRW†—7F–ærÖFW&–ÂöâF†RF–ÖVÆ–æS¢6Æ—6Æ–6–ærÂ&V'&æv–ærÂfFW2ÂF–ÖRæB—F6‚F§W7FÖVçG2ÂæB&F6‚VF—G27&÷726Æ—2æBG&6·2â"ÒÀ¢²æÖS¢$Ö—†–ærbÖ7FW&–ær"ÂFW67&—F–öã¢$FBöç2F†B6†RF†R6÷VæBöbÖ—‚÷"Ö7FW#¢ÆWfVÂæBâ&Ææ6–ærÂUæBG–æÖ–72†VÇW'2Â&VfW&Væ6RæBÆ÷VFæW72FööÇ2ÂæBÖWFW&–ær'V–ÇBf÷"Ö—‚FV6—6–öç2â"ÒÀ¢²æÖS¢%v÷&¶fÆ÷r"ÂFW67&—F–öã¢$FBöç2F†B6fR7FW3¢WFöÖF–öâöb&WVFVBF6·2Â6W76–öâ6WGWæBFV×ÆFW2ÂG&6²æÖ–æræB÷&væ—¦–ærÂ6†÷'F7WG2æBÖ7&÷2ÂæB÷F†W"6W76–öâFööÇ2â"ÒÀ¢²æÖS¢%6W76–öâÖævVÖVçB"ÂFW67&—F–öã¢$FBöç2F†B6†÷rv†B—2–â6W76–öâæB†VÇ¶VW—B–â÷&FW#¢6W76–öâ7FG2ÂG&6²æBÇVv–â7VÖÖ&–W2ÂfW'6–öâæB&ö¦V7Bæ÷FW2ÂæBVF—G2öbv†B6W76–öâ6öçF–ç2â"ÒÀ¢²æÖS¢$–×÷'BbW‡÷'B"ÂFW67&—F–öã¢$FBöç2F†BÖ÷fRÖFW&–Â–âæB÷WBöbÅTä¢f–ÆRæB7FVÒW‡÷'BÂf÷&ÖB6öçfW'6–öâÂ6×ÆRÆ–'&'’æBvV"6÷W&6R–×÷'BÂæBW†6†ævRv—F‚÷F†W"2â"ÒÀ¢²æÖS¢$VGV6F–öâ"ÂFW67&—F–öã¢$FBöç2f÷"ÆV&æ–æræBFV6†–ær×W6–2æBÅTä¢ÆW76öç2æBGWF÷&–Ç2ÂV"G&–æ–ærÂF†V÷'’æB&7F–6RFööÇ2ÂæBf—7VÂwV–FW2F†B6†÷rv†B—2Æ––ærâ"ÒÀ¢²æÖS¢%WF–Æ—G’"ÂFW67&—F–öã¢%6ÖÆÂ6–ævÆR×W'÷6RFBöç2æBWfW'—F†–ærF†BFöW2æ÷Bf—B&÷fS¢7W7FöÒF—7Æ—2æBæVÇ2ÂæB÷F†W"vVæW&Â†VÇW'2â"Ð¢Ó°¢gVæ7F–öâ—4FDöä6FVv÷'’†æÖR’°¢&WGW&âG—VöbæÖRÓÓÒ'7G&–ær"bbDEôôåô4DTtõ$”U2ç6öÖR‚†2’Óâ2ææÖRÓÓÒæÖR“°¢Ð¢f"´U•tõ$E2Ò°¢$’FööÇ2#¢µ²&’"Â%ÒÂ²&vVçB"Â%ÒÂ²&76—7FçB"Â%ÒÂ²&ÆÆÒ"Â%ÒÂ²&wB"Â%ÒÂ²&6ÆVFR"Â%ÒÂ²&6†F&÷B"Â%ÒÂ²'&ö×B"ÂÒÂ²&vVæW&F—fR"ÂÒÂ²&Ö6†–æRÆV&æ–ær"Â%ÒÂ²&ÖöFVÂ"ÂÒÂ²&æGW&ÂÆæwVvR"Â%ÕÒÀ¢6öçG&öÃ¢µ²&6öçG&öÂ7W&f6R"Â%ÒÂ²&6öçG&öÆÆW""Â%ÒÂ²&†&Gv&R"ÂÒÂ²&fFW""ÂÒÂ²&¶æö""ÂÒÂ²'&VÖ÷FR"ÂÒÂ²&÷62"Â%ÒÂ²&Ö6¶–R"Â%ÒÂ²&‡V’"Â%ÒÂ²&6öç6öÆR"ÂÒÂ²&6†ææVÂ7G&—"ÂÒÂ²'†öæR"ÂÒÂ²'F&ÆWB"ÂÒÂ²'ÇVv–â&ÖWFW""ÂÒÂ²&6öçG&öÂ"ÂÕÒÀ¢7&VFS¢µ²&–FV"ÂÒÂ²&6†÷&B"Â%ÒÂ²&ÖVÆöG’"Â%ÒÂ²&&VB"ÂÒÂ²&G'VÒGFW&â"Â%ÒÂ²'GFW&â"ÂÒÂ²&Ç—&–2"Â%ÒÂ²'6öæww&—F–ær"Â%ÒÂ²'6¶WF6‚"ÂÒÂ²'&öw&W76–öâ"Â%ÒÂ²&6ö×÷2¢"ÂÒÂ²&vVæW&F÷""ÂÒÂ²&–ç7—&F–öâ"Â%ÕÒÀ¢Ô”D“¢µ²&Ö–F’"Â%ÒÂ²&'Vvv–B¢"Â%ÒÂ²'VçF—¢¢"Â%ÒÂ²&‡VÖæ—¢¢"Â%ÒÂ²'fVÆö6—G’"ÂÒÂ²&æ÷FR"ÂÒÂ²'7—6W‚"Â%ÒÂ²&62"ÂÒÂ²'–æò&öÆÂ"ÂÒÂ²&æ÷FF–öâ"ÂÕÒÀ¢&V6÷&F–æs¢µ²'&V6÷&B"Â%ÒÂ²'F¶R"ÂÒÂ²'Væ6‚"Â%ÒÂ²&6ö×"ÂÒÂ²&–çWB"ÂÒÂ²&Ööæ—F÷""ÂÒÂ²&6÷VçBÖ–â"Â%ÒÂ²&6÷VçB–â"Â%ÒÂ²&6Æ–6²"ÂÒÂ²&ÖWG&öæöÖR"Â%ÒÂ²&&Ò"ÂÒÂ²&6GW&R"ÂÕÒÀ¢VF—F–æs¢µ²&VF—B"ÂÒÂ²&6Æ—"ÂÒÂ²'6Æ–6R"Â%ÒÂ²'7Æ—B"ÂÒÂ²'G&–Ò"ÂÒÂ²&fFR"Â%ÒÂ²&7&÷76fFR"Â%ÒÂ²'&V'&ær¢"ÂÒÂ²'F–ÖVÆ–æR"ÂÒÂ²'F–ÖR7G&WF6‚"Â%ÒÂ²'—F6‚"ÂÒÂ²&çVFvR"ÂÒÂ²&&F6‚"ÂÕÒÀ¢$Ö—†–ærbÖ7FW&–ær#¢µ²&Ö—‚"Â%ÒÂ²&Ö7FW""Â%ÒÂ²&W"Â%ÒÂ²&6ö×&W76÷""ÂÒÂ²&G–æÖ–72"ÂÒÂ²&Æ÷VFæW72"Â%ÒÂ²&ÇVg2"Â%ÒÂ²&ÖWFW""ÂÒÂ²&ÖWFW&–ær"Â%ÒÂ²'â"ÂÒÂ²&ÆWfVÂ"ÂÒÂ²&v–â"ÂÒÂ²'&VfW&Væ6R"ÂÒÂ²'6VæB"ÂÒÂ²&'W2"ÂÒÂ²'&WfW&""ÂÕÒÀ¢v÷&¶fÆ÷s¢µ²'v÷&¶fÆ÷r"Â%ÒÂ²&WFöÖB¢"ÂÒÂ²&Ö7&ò"Â%ÒÂ²'6†÷'F7WB"Â%ÒÂ²'FV×ÆFR"Â%ÒÂ²'&VæÖR"ÂÒÂ²&æÖ–ær"ÂÒÂ²&÷&væ—¢¢"ÂÒÂ²&6öÆ÷""ÂÒÂ²'6WGW"ÂÒÂ²&&F6‚"ÂÒÂ²'&WVB"ÂÒÂ²&†÷F¶W’"Â%ÕÒÀ¢%6W76–öâÖævVÖVçB#¢µ²'6W76–öâ"ÂÒÂ²'7FG2"Â%ÒÂ²'7FF—7F–2¢"Â%ÒÂ²'7VÖÖ'’"ÂÒÂ²&VF—B"Â%ÒÂ²&–çfVçF÷'’"Â%ÒÂ²'fW'6–öâ"ÂÒÂ²&æ÷FW2"ÂÒÂ²'&ö¦V7B"ÂÒÂ²&÷fW'f–Wr"ÂÒÂ²'&W÷'B"ÂÕÒÀ¢$–×÷'BbW‡÷'B#¢µ²&–×÷'B"Â%ÒÂ²&W‡÷'B"Â%ÒÂ²'7FVÒ"Â%ÒÂ²&&÷Væ6R"Â%ÒÂ²'&VæFW""ÂÒÂ²&6öçfW'B"Â%ÒÂ²&f÷&ÖB"ÂÒÂ²'6×ÆR"ÂÒÂ²&Æ–'&'’"ÂÒÂ²&F÷væÆöB"ÂÒÂ²'WÆöB"ÂÒÂ²&f–ÆR"ÂÒÂ²'6†&R"ÂÕÒÀ¢VGV6F–öã¢µ²&VGV6F–öâ"Â%ÒÂ²&VGV6F–öæÂ"Â%ÒÂ²&ÆV&â¢"Â%ÒÂ²&ÆW76öâ"Â%ÒÂ²'FV6‚¢"Â%ÒÂ²'GWF÷&–Â"Â%ÒÂ²&V"G&–æ–ær"Â%ÒÂ²'7GVFVçB"Â%ÒÂ²&6÷W'6R"ÂÒÂ²'V—¢"Â%ÒÂ²'&7F–6R"ÂÒÂ²'F†V÷'’"ÂÒÂ²&W†W&6—6R"ÂÕÒÀ¢WF–Æ—G“¢µ²'WF–Æ—G’"Â%ÒÂ²&F—7Æ’"ÂÒÂ²'æVÂ"ÂÒÂ²&6Æö6²"ÂÒÂ²'F–ÖW""ÂÒÂ²&†VÇW""ÂÒÂ²'f–WvW""ÂÒÂ²'f–FVò"ÂÒÂ²&æ÷FWB"ÂÒÂ²&6Æ7VÆF÷""Â%ÒÂ²'GVæW""ÂÕÐ¢Ó°¢gVæ7F–öâW66U&VtW‡‡2’°¢&WGW&â2ç&WÆ6R‚õ²â¢³õâG·Ò‚—ÅµÅÕÅÅÒörÂ%ÅÂBb"“°¢Ð¢gVæ7F–öâ7VvvW7DFDöä6FVv÷&–W2‡FW‡BÂÖ‚Ò2’°¢6öç7BÆ÷vW"ÒFW‡BçFôÆ÷vW$66R‚“°¢6öç7B66÷&VBÒµÓ°¢DEôôåô4DTtõ$”U2æf÷$V6‚‚‡²æÖRÒÂ÷&FW"’Óâ°¢ÆWB66÷&RÒ°¢f÷"†6öç7B·v÷&BÂvV–v‡EÒöb´U•tõ$E5¶æÖUÒ’°¢6öç7BGFW&âÒv÷&BæVæG5v—F‚‚"¢"’òW66U&VtW‡‡v÷&Bç6Æ–6RƒÂÓ’’¢G¶W66U&VtW‡‡v÷&B—Òƒó§7ÆW7ÆGÆVGÆ–æwÇ'ÆW'ÆW'7Ç'2“òƒò¶×£Ó•Ò–°¢6öç7BÖF6†W2ÒÆ÷vW"æÖF6‚†æWr&VtW‡†ƒóÂ¶×£Ó•Ò’G·GFW&çÖÂ&r"’“°¢–b†ÖF6†W2’66÷&R³ÒvV–v‡B¢ÖF6†W2æÆVæwFƒ°¢Ð¢–b‡66÷&Râ’66÷&VBçW6‚‡²æÖRÂ66÷&RÂ÷&FW"Ò“°¢Ò“°¢66÷&VBç6÷'B‚†Â"’Óâ"ç66÷&RÒç66÷&RÇÂæ÷&FW"Ò"æ÷&FW"“°¢6öç7B&W7BÒ66÷&VBç6Æ–6RƒÂÖF‚æÖ‚ƒÂÖ‚’’æÖ‚‡2’Óâ2ææÖR“°¢&WGW&â&W7BæÆVæwF‚ò&W7B¢²%WF–Æ—G’%Ó°¢Ð ¢òò7&2öÖöFVÂöFWf–6W2çG0¢f"”åUEôäÅ•4•5ô´”äE2Ò²'6–væÅöÆWfVÂ"Â'FV×ò"Â&–ç7G'VÖVçB"Â'7FW&VõöFWFV7B%Ó°¢f"FWf–6T–çWBÒ6Æ72W‡FVæG2æöFR°¢ò¢¢F†R–çWBw2V–C²F†R6ÖR2´Æ–æ²æöFRæ–GÒâ¢ð¢V–C°¢æÖS°¢ò¢¢F†RVæv–æRw2ö&¦V7BG—RÂ–çWFâ¢ð¢G—S°¢ò¢¢Ööæö÷"7FW&Vöâ¢ð¢7FVÔf÷&ÖC°¢ò¢¢V–BöbF†RFWf–6RF†R–çWB&VÆöæw2Fò†FWf–6Uö–F’â¢ð¢FWf–6T–C°¢FWf–6TæÖS°¢ò¢¢F†RFWf–6Rw26†ææVÂçVÖ&W'2F†—2–çWB&VG2Âg&öÒ†FWf–6Uö6†ææVÇ6’â¢ð¢FWf–6T6†ææVÇ3°¢ò¢¢F†R†&Gv&Rw26†ææVÂ–æFW‚Æ—7B†6†ææVÄ–æFW†’Â2F†RG&—fW"&W÷'G2—Bâ¢ð¢6†ææVÄ–æFWƒ°¢ò¢¢F†R†&Gv&Rw2’ôòG—W2†”õG—V’Âf÷"W†×ÆR²$Ö–2%Ö²V×G’f÷"Æ–âG&—fW"â¢ð¢–õG—S°¢ò¢¢G'VRv†–ÆRG&6²–âç’÷Vâ6W76–öâ&V6÷&G2g&öÒF†—2–çWB†f7BƒR’â¢ð¢–åW6S°¢ò¢ ¢¢F†R–çWBw2FW67&—F–öâ2ÅTä6fW2—Bv—F‚G&6²†–õöFW66“¢æÖVÂ7FVÕöf÷&ÖFÀ¢¢FWf–6Uö6†ææVÇ6Â”õG—VÂ6†ææVÄ–æFW†ÂæÖVÂFWf–6T‡t”FÂ†&Gv&Uö–æFW†à¢¢&VBÖöæÇ’†W&Rà¢¢ð¢–ôFW63°¢ò¢¢6–væÅöÆWfVÅöæÇ—6—5öVæ&ÆVFâGW&â—Böâv—F‚´Æ–æ²vF6„æÇ—6—7Òâ¢ð¢6–væÄÆWfVÄæÇ—6—4Væ&ÆVC°¢ò¢¢FV×õöæÇ—6—5öVæ&ÆVFâ¢ð¢FV×ôæÇ—6—4Væ&ÆVC°¢ò¢¢–ç7G'VÖVçEöæÇ—6—5öVæ&ÆVFâ¢ð¢–ç7G'VÖVçDæÇ—6—4Væ&ÆVC°¢ò¢¢7FW&VõöFWFV7EöæÇ—6—5öVæ&ÆVFâ¢ð¢7FW&VôFWFV7DæÇ—6—4Væ&ÆVC°¢ò¢ ¢¢F†R–çWBw2V²6–æ6RF†RÆ7B&W7VÇBÂ2Æ–æV"v–âƒâãÂÒgVÆÂ66ÆR’Âv†–ÆP¢¢6–væÂÖÆWfVÂæÇ—6—2—2öââÓCF„ÅTäw2D"fÆö÷"’ÖVç2æò&W7VÇC¢F†RæÇ—6—2—2öfbÀ¢¢÷"F†R–çWB—2&VÆ÷r—G26–ÆVæ6RF‡&W6†öÆB†f7Bƒr’à¢¢ð¢6–væÄÆWfVÅV³°¢ò¢¢FWFV7FVBFV×ò–â%Òv†–ÆRFV×òæÇ—6—2—2öã²ÖVç2æöæRFWFV7FVB†f7Bƒr’â¢ð¢FV×ó°¢ò¢¢FWFV7FVB–ç7G'VÖVçBæÖRv†–ÆR–ç7G'VÖVçBæÇ—6—2—2öã²çVÆÆÖVç2æöæR†f7Bƒr’â¢ð¢–ç7G'VÖVçC°¢ò¢¢G'VRv†Vâ7FW&VòÖFWFV7BæÇ—6—2†V'27FW&Vò6÷W&6S²fÇ6RÇ6òÖVç2æò&W7VÇB†f7Bƒr’â¢ð¢7FW&VôFWFV7C°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂF‚’°¢7WW"†6Æ–VçBÂF‚“°¢F†—2çV–BÒF†—2ç&÷‚'V–B"“°¢F†—2ææÖRÒF†—2ç&÷‚&æÖR"“°¢F†—2çG—RÒF†—2ç&÷‚'G—R"“°¢F†—2ç7FVÔf÷&ÖBÒF†—2ç&÷‚'7FVÕöf÷&ÖB"“°¢F†—2æFWf–6T–BÒF†—2ç&÷‚&FWf–6Uö–B"“°¢F†—2æFWf–6TæÖRÒF†—2ç&÷‚&FWf–6UöæÖR"“°¢F†—2æFWf–6T6†ææVÇ2ÒF†—2ç&÷‚&FWf–6Uö6†ææVÇ2"“°¢F†—2æ6†ææVÄ–æFW‚ÒF†—2ç&÷‚$6†ææVÄ–æFW‚"“°¢F†—2æ–õG—RÒF†—2ç&÷‚$”õG—R"“°¢F†—2æ–åW6RÒF†—2ç&÷‚&–å÷W6R"“°¢F†—2æ–ôFW62ÒF†—2ç&÷‚&–õöFW62"“°¢F†—2ç6–væÄÆWfVÄæÇ—6—4Væ&ÆVBÒF†—2ç&÷‚'6–væÅöÆWfVÅöæÇ—6—5öVæ&ÆVB"“°¢F†—2çFV×ôæÇ—6—4Væ&ÆVBÒF†—2ç&÷‚'FV×õöæÇ—6—5öVæ&ÆVB"“°¢F†—2æ–ç7G'VÖVçDæÇ—6—4Væ&ÆVBÒF†—2ç&÷‚&–ç7G'VÖVçEöæÇ—6—5öVæ&ÆVB"“°¢F†—2ç7FW&VôFWFV7DæÇ—6—4Væ&ÆVBÒF†—2ç&÷‚'7FW&VõöFWFV7EöæÇ—6—5öVæ&ÆVB"“°¢F†—2ç6–væÄÆWfVÅV²ÒF†—2ç&÷‚'6–væÅöÆWfVÅ÷V²"“°¢F†—2çFV×òÒF†—2ç&÷‚'FV×ò"“°¢F†—2æ–ç7G'VÖVçBÒF†—2ç&÷‚&–ç7G'VÖVçB"“°¢F†—2ç7FW&VôFWFV7BÒF†—2ç&÷‚'7FW&VõöFWFV7B"“°¢Ð¢ò¢ ¢¢GW&ââ–çWBæÇ—6—2öâf÷"2Æöær2–÷R†öÆB—BÂæBvF6‚F†—2–çWB6ò—G2&W7VÇ@¢¢&÷föÆÆ÷w2F†RVæv–æRâ&VÆV6R‚–GW&ç2—B&6²öfbà¢ ¢¢F†RÆ¶–æCåöæÇ—6—5öVæ&ÆVF7v—F6‚—26†&VBVæv–æR7FFS¢ÅTäw2÷vâuT’ÂWFòv–âæ@¢¢÷F†W"6Æ–VçG2W6RF†R6ÖRöæR†f7Bƒb’â6òF†R4D²&VfW&Væ6RÖ6÷VçG2†öÆG2W"6öææV7F–öà¢¢æB–çWBÂ&VG2F†R7v—F6‚&Vf÷&RF†Rf—'7B†öÆBÂæBGW&ç2—BöâöæÇ’–b—Bv2öfc²v†Và¢¢F†RÆ7B†öÆB—2&VÆV6VB—BGW&ç2—Böfbv–âöæÇ’–b—Bv2F†RöæRF†BGW&æVB—Böâà¢¢7v—F6‚6öÖVöæRVÇ6R†Böâ—2ÆVgBöââæ÷F†W"6Æ–VçBÂ÷"WFòv–âf–æ—6†–ærÂ6â7F–ÆÀ¢¢GW&â—Böfbv†–ÆR–÷R†öÆB—B†f7Bƒ‚“²vF6‚6–væÄÆWfVÄæÇ—6—4Væ&ÆVF†æBg&–VæG2¢¢–bF†BÖGFW'2à¢ ¢¢&VG–&V¦V7G2–bF†Rw&—FR—2&VgW6VC²&VÆV6RF†R†öÆBç—v’à¢ ¢¢W†×ÆP¢¢6öç7B†öÆBÒ–çWBçvF6„æÇ—6—2‚w6–væÅöÆWfVÂr“°¢¢v—B†öÆBç&VG“°¢¢6öç7BöfbÒ–çWBç6–væÄÆWfVÅV²æöä6†ævR‚‚’ÓâÖWFW"çfÇVRÒÖF‚æÖ‚ƒÂ–çWBç6–væÄÆWfVÅV²çfÇVRóò’“°¢¢òòÆFW ¢¢öfb‚“°¢¢†öÆBç&VÆV6R‚“°¢¢ð¢vF6„æÇ—6—2†¶–æB’°¢F†—2æ76W'DÆ—fR‚“°¢–b‚”åUEôäÅ•4•5ô´”äE2æ–æ6ÇVFW2†¶–æB’’F‡&÷ræWrG—TW'&÷"†vF6„æÇ—6—3¢Væ¶æ÷vâæÇ—6—2rGµ7G&–ær†¶–æB—Òv“°¢&WGW&â†öÆDæÇ—6—2‡F†—2æ6Æ–VçBÂF†—2çF‚Â¶–æB“°¢Ð¢ò¢ ¢¢F†R–çWB2F†RÆ–â&V6÷&B´Æ–æ²6Æ–VçBæVF–ô–çWG7Ò&WGW&ç2Âg&öÒF†R7W'&VçB&÷2à¢ ¢¢W†×ÆP¢¢6öç7B&÷w2ÒFWf–6Ræ–çWG2æ—FV×2æÖ‚†’’Óâ’ç6æ6†÷B‚’“°¢¢ð¢6æ6†÷B‚’°¢&WGW&âö&¦V7Bæg&VW¦R‡°¢V–C¢F†—2æ–BÀ¢æÖS¢F†—2ææÖRçfÇVRóòF†—2æ–BÀ¢7FVÔf÷&ÖC¢F†—2ç7FVÔf÷&ÖBçfÇVRóò&Ööæò"À¢FWf–6T–C¢F†—2æFWf–6T–BçfÇVRóòFWf–6UV–Döb‡F†—2çF‚’À¢–åW6S¢F†—2æ–åW6RçfÇVRÓÓÒG'VP¢Ò“°¢Ð¢Ó°¢f"FWf–6T–çWG2Ò6Æ72W‡FVæG26öÆÆV7F–öâ°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂFWf–6UF‚’°¢7WW"†6Æ–VçBÂG¶FWf–6UF‡Òö–çWG6Â‡’ÓâæWrFWf–6T–çWB†6Æ–VçBÂ’Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢Ð¢ò¢ ¢¢7V'67&–&RFòF†R–çWG2æBÆöBF†VÒâ&V7W'6—fRVæÆW72²&V7W'6—fS¢fÇ6RÖÂv†–6€¢¢föÆÆ÷w2öæÇ’–çWG26öÖ–æræBvö–ærâ6ÆÂ&VÆV6Vv†VâFöæRà¢ ¢¢W†×ÆP¢¢6öç7BrÒFWf–6Ræ–çWG2çvF6‚‚“°¢¢v—Brç&VG“°¢¢ð¢vF6‚†÷F–öç2Ò·Ò’°¢&WGW&â7WW"çvF6‚‡²&V7W'6—fS¢÷F–öç2ç&V7W'6—fRóòG'VRÒ“°¢Ð¢Ó°¢f"FWf–6T÷WGWBÒ6Æ72W‡FVæG2æöFR°¢V–C°¢æÖS°¢ò¢¢F†RVæv–æRw2ö&¦V7BG—RÂ÷WGWFâ¢ð¢G—S°¢ò¢¢Ööæö÷"7FW&Vöâ¢ð¢7FVÔf÷&ÖC°¢ò¢ ¢¢F†R†&Gv&Rw2’ôòG—W2†”õG—V’Âf÷"W†×ÆR²$7G&Å&ööÒ%Öf÷"âöÆÆòw2Ööæ—F÷ ¢¢÷WGWC²V×G’f÷"Æ–âG&—fW"†f7Bƒ’’à¢¢ð¢–õG—S°¢FWf–6T–C°¢FWf–6TæÖS°¢FWf–6T6†ææVÇ3°¢6†ææVÄ–æFWƒ°¢–åW6S°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂF‚’°¢7WW"†6Æ–VçBÂF‚“°¢F†—2çV–BÒF†—2ç&÷‚'V–B"“°¢F†—2ææÖRÒF†—2ç&÷‚&æÖR"“°¢F†—2çG—RÒF†—2ç&÷‚'G—R"“°¢F†—2ç7FVÔf÷&ÖBÒF†—2ç&÷‚'7FVÕöf÷&ÖB"“°¢F†—2æ–õG—RÒF†—2ç&÷‚$”õG—R"“°¢F†—2æFWf–6T–BÒF†—2ç&÷‚&FWf–6Uö–B"“°¢F†—2æFWf–6TæÖRÒF†—2ç&÷‚&FWf–6UöæÖR"“°¢F†—2æFWf–6T6†ææVÇ2ÒF†—2ç&÷‚&FWf–6Uö6†ææVÇ2"“°¢F†—2æ6†ææVÄ–æFW‚ÒF†—2ç&÷‚$6†ææVÄ–æFW‚"“°¢F†—2æ–åW6RÒF†—2ç&÷‚&–å÷W6R"“°¢Ð¢Ó°¢f"FWf–6T÷WGWG2Ò6Æ72W‡FVæG26öÆÆV7F–öâ°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂFWf–6UF‚’°¢7WW"†6Æ–VçBÂG¶FWf–6UF‡Òö÷WGWG6Â‡’ÓâæWrFWf–6T÷WGWB†6Æ–VçBÂ’Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢Ð¢ò¢ ¢¢7V'67&–&RFòF†R÷WGWG2æBÆöBF†VÓ²&V7W'6—fRVæÆW72²&V7W'6—fS¢fÇ6RÖà¢ ¢¢W†×ÆP¢¢6öç7BrÒFWf–6Ræ÷WGWG2çvF6‚‚“°¢¢v—Brç&VG“°¢¢ð¢vF6‚†÷F–öç2Ò·Ò’°¢&WGW&â7WW"çvF6‚‡²&V7W'6—fS¢÷F–öç2ç&V7W'6—fRóòG'VRÒ“°¢Ð¢Ó°¢f"7F—fTVF–ôVæv–æRÒ6Æ72°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçB’°¢F†—2æ6Æ–VçBÒ6Æ–VçC°¢F†—2æ–æfòÒ6Æ–VçBç7F÷&Ræ6VÆÂ‚"ò"Â&7F—fUöVF–õöVæv–æR"“°¢F†—2æVæ&ÆVBÒFW&—fVB…·F†—2æ–æfõÒÂ‚’ÓâF†—2æ–æfòçfÇVSòæVæ&ÆVBÂ²F—7F–æ7C¢G'VRÒ“°¢F†—2æVæv–æUG—RÒFW&—fVB…·F†—2æ–æfõÒÂ‚’ÓâF†—2æ–æfòçfÇVSòæVF–õöVæv–æU÷G—RÂ²F—7F–æ7C¢G'VRÒ“°¢F†—2æFWf–6W2ÒFW&—fVB…·F†—2æ–æfõÒÂ‚’ÓâF†—2æ–æfòçfÇVSòæFWf–6W2Â²F—7F–æ7C¢G'VRÒ“°¢Ð¢6Æ–VçC°¢ò¢¢F†Rv†öÆRfÇVRÂ2ÅTä6VæG2—Bâ¢ð¢–æfó°¢ò¢¢–æfòæVæ&ÆVFâ¢ð¢Væ&ÆVC°¢ò¢¢–æfòæVF–õöVæv–æU÷G—Vâ¢ð¢Væv–æUG—S°¢ò¢¢–æfòæFWf–6W6â¢ð¢FWf–6W3°¢ÆöF–æs°¢ò¢ ¢¢&VBF†RfÇVRöæ6RâÆFW"6ÆÇ2&WGW&âF†R6ÖR&öÖ—6Rà¢ ¢¢W†×ÆP¢¢v—BÇVææ7F—fTVF–ôVæv–æRæÆöB‚“°¢¢ÇVææ7F—fTVF–ôVæv–æRæVæv–æUG—RçfÇVS²òòvöÆÆòp¢¢ð¢ÆöB‚’°¢F†—2æÆöF–æróóÒF†—2æ6Æ–VçBç7F÷&RæÆöB…D…ô5D•dUôTät”äR’çF†Vâ‚‚’Óâfö–B“°¢&WGW&âF†—2æÆöF–æs°¢Ð¢ò¢ ¢¢7V'67&–&RFòF†R&÷W'G’æB&VB—BÂ6òF†R&÷2föÆÆ÷rÅTäâ&Vf6÷VçFVBF‡&÷Vv‚F†P¢¢7F÷&S²6ÆÂ&VÆV6Vv†VâFöæRà¢ ¢¢W†×ÆP¢¢6öç7BrÒÇVææ7F—fTVF–ôVæv–æRçvF6‚‚“°¢¢v—Brç&VG“°¢¢ð¢vF6‚‚’°¢6öç7BrÒF†—2æ6Æ–VçBç7F÷&RçvF6‚…D…ô5D•dUôTät”äRÂ²ÆöC¢·ÒÒ“°¢F†—2æÆöF–æróóÒrç&VG“°¢&WGW&âs°¢Ð¢ò¢ ¢¢G'VRv†VâF†RVæv–æR—2'Vææ–æræBW6W2G&—fW&¢â–Bg&öÒÇVææG&—fW'2æ6öææV7FVF ¢¢†VF–ôFWf–6T–æfòæ–F’÷"F†RVçG'’—G6VÆbâæ÷BöFWf–6W2óÇV–CæV–C¢F†÷6RæÖRFWf–6P¢¢FF&6W2Âæ÷BG&—fW'2†f7B“’âfÇ6R&Vf÷&RF†RfÇVR—2ÆöFVBà¢ ¢¢W†×ÆP¢¢v—BÇVææG&—fW'2æÆöB‚“°¢¢v—BÇVææ7F—fTVF–ôVæv–æRæÆöB‚“°¢¢6öç7BÆ—fRÒ†ÇVææG&—fW'2æ6öææV7FVBçfÇVRóòµÒ’æf–ÇFW"‚†B’ÓâÇVææ7F—fTVF–ôVæv–æRæ—4FWf–6T7F—fR†B’“°¢¢ð¢—4FWf–6T7F—fR†G&—fW"’°¢6öç7B–BÒG—VöbG&—fW"ÓÓÒ'7G&–ær"òG&—fW"¢G&—fW"æ–C°¢6öç7B–æfòÒF†—2æ–æfòçfÇVS°¢–b‚–æfòÇÂ–æfòæVæ&ÆVBÓÓÒfÇ6R’&WGW&âfÇ6S°¢&WGW&â†–æfòæFWf–6W2óòµÒ’ç6öÖR‚†B’ÓâBæ–BÓÓÒ–B“°¢Ð¢Ó°¢f"D…ô5D•dUôTät”äRÒ"ö7F—fUöVF–õöVæv–æR#°¢gVæ7F–öâFWf–6UV–Döb†–çWEF‚’°¢&WGW&â–çWEF‚ç7Æ—B‚"ò"•³%Òóò"#°¢Ð¢f"†öÆG4'”6Æ–VçBÒò¢õõU$Uõò¢òæWrvV´Ö‚“°¢f"FV&F÷vç4'”6Æ–VçBÒò¢õõU$Uõò¢òæWrvV´Ö‚“°¢gVæ7F–öâ†öÆDæÇ—6—2†6Æ–VçBÂ–çWEF‚Â¶–æB’°¢6öç7BfÆs"ÒG¶¶–æGÕöæÇ—6—5öVæ&ÆVF°¢6öç7B¶W’ÒG¶–çWEF‡×ÂG¶¶–æGÖ°¢ÆWB†öÆG2Ò†öÆG4'”6Æ–VçBævWB†6Æ–VçB“°¢–b‚†öÆG2’†öÆG4'”6Æ–VçBç6WB†6Æ–VçBÂ†öÆG2Òò¢õõU$Uõò¢òæWrÖ‚’“°¢ÆWBFV&F÷vç2ÒFV&F÷vç4'”6Æ–VçBævWB†6Æ–VçB“°¢–b‚FV&F÷vç2’FV&F÷vç4'”6Æ–VçBç6WB†6Æ–VçBÂFV&F÷vç2Òò¢õõU$Uõò¢òæWrÖ‚’“°¢ÆWB†öÆBÒ†öÆG2ævWB†¶W’“°¢–b‚†öÆB’°¢6öç7B7F÷&RÒ6Æ–VçBç7F÷&S°¢6öç7BrÒ7F÷&RçvF6‚†–çWEF‚Â²ÆöC¢²fÆGfÇVS¢G'VRÂ6öÖÖæG3¢fÇ6RÂ6†–ÆG&Vã¢fÇ6RÒÒ“°¢6öç7B&Wf–÷W3"ÒFV&F÷vç2ævWB†¶W’’óò&öÖ—6Rç&W6öÇfR‚“°¢6öç7BÖFRÒ²&Vg3¢Â÷væVC¢fÇ6RÂVçvF6ƒ¢rç&VÆV6RÂ&VG“¢&öÖ—6Rç&W6öÇfR‚’Ó°¢ÖFRç&VG’Ò&Wf–÷W3"çF†Vâ‚‚’Óârç&VG’’çF†Vâ†7–æ2‚’Óâ°¢v—B7F÷&RæÆöB†G¶–çWEF‡ÒòG¶fÆs'Ö“°¢–b‡7F÷&Ræ6VÆÂ†–çWEF‚ÂfÆs"’çfÇVRÓÓÒG'VR’&WGW&ã°¢v—B7F÷&Rç6WB†–çWEF‚ÂfÆs"ÂG'VR“°¢ÖFRæ÷væVBÒG'VS°¢Ò“°¢†öÆBÒÖFS°¢†öÆG2ç6WB†¶W’Â†öÆB“°¢Ð¢†öÆBç&Vg2²³°¢6öç7B‚Ò†öÆC°¢ÆWB&VÆV6VBÒfÇ6S°¢&WGW&â°¢&VG“¢‚ç&VG’À¢&VÆV6S¢‚’Óâ°¢–b‡&VÆV6VB’&WGW&ã°¢&VÆV6VBÒG'VS°¢–b‚ÒÖ‚ç&Vg2â’&WGW&ã°¢–b††öÆG2ævWB†¶W’’ÓÓÒ‚’†öÆG2æFVÆWFR†¶W’“°¢6öç7BFV&F÷vâÒ‚ç&VG’æ6F6‚‚‚’Óâfö–B’çF†Vâ†7–æ2‚’Óâ°¢–b†‚æ÷væVB’v—B6Æ–VçBç7F÷&Rç6WB†–çWEF‚ÂfÆs"ÂfÇ6R“°¢Ò’æ6F6‚‚‚’Óâfö–B’æf–æÆÇ’‚‚’Óâ°¢‚çVçvF6‚‚“°¢–b‡FV&F÷vç2ævWB†¶W’’ÓÓÒFV&F÷vâ’FV&F÷vç2æFVÆWFR†¶W’“°¢Ò“°¢FV&F÷vç2ç6WB†¶W’ÂFV&F÷vâ“°¢Ð¢Ó°¢Ð ¢òò7&2öÖöFVÂ÷7—7FVÒçG0¢f"G&—fW'2Ò6Æ72W‡FVæG2æöFR°¢6öææV7FVC°¢Vç7W÷'FVC°¢6×ÆU&FW3°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçB’°¢7WW"†6Æ–VçBÂ"öG&—fW'2"“°¢F†—2æ6öææV7FVBÒF†—2ç&÷‚&6öææV7FVB"“°¢F†—2çVç7W÷'FVBÒF†—2ç&÷‚'Vç7W÷'FVB"“°¢F†—2ç6×ÆU&FW2ÒF†—2ç&÷‚'6×ÆU÷&FW2"“°¢Ð¢Ó°¢f"FWf–6RÒ6Æ72W‡FVæG2æöFR°¢æÖS°¢FWf–6UG—S°¢öæÆ–æS°¢6×ÆU&FS°¢6Æö6µ6÷W&6S°¢ò¢ ¢¢F†RFWf–6Rw2VF–ò–çWG2ÂÆ—fR†f7BƒR’â–çWG2çvF6‚‚–föÆÆ÷w2†÷GÇVrÂ–å÷W6Væ@¢¢æÇ—6—2&W7VÇG2à¢ ¢¢W†×ÆP¢¢6öç7BrÒFWf–6Ræ–çWG2çvF6‚‚“°¢¢v—Brç&VG“°¢¢FWf–6Ræ–çWG2æ—FV×2æÖ‚†’’Óâ’ææÖRçfÇVR“°¢¢ð¢–çWG3°¢ò¢ ¢¢F†RFWf–6Rw2VF–ò÷WGWG2†f7Bƒ’’à¢ ¢¢W†×ÆP¢¢v—BFWf–6Ræ÷WGWG2æÆöB‚“°¢¢FWf–6Ræ÷WGWG2æ—FV×2æÖ‚†ò’Óâ¶òææÖRçfÇVRÂòç7FVÔf÷&ÖBçfÇVUÒ“°¢¢ð¢÷WGWG3°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂF‚’°¢7WW"†6Æ–VçBÂF‚“°¢F†—2æ–çWG2ÒæWrFWf–6T–çWG2†6Æ–VçBÂF‚“°¢F†—2æ÷WGWG2ÒæWrFWf–6T÷WGWG2†6Æ–VçBÂF‚“°¢F†—2ææÖRÒF†—2ç&÷‚&æÖR"“°¢F†—2æFWf–6UG—RÒF†—2ç&÷‚&FWf–6U÷G—R"“°¢F†—2æöæÆ–æRÒF†—2ç&÷‚&öæÆ–æR"“°¢F†—2ç6×ÆU&FRÒF†—2ç&÷‚'6×ÆU÷&FR"“°¢F†—2æ6Æö6µ6÷W&6RÒF†—2ç&÷‚&6Æö6µ÷6÷W&6R"“°¢Ð¢&VÆV6R‚’°¢F†—2æ–çWG2æF—7÷6R‚“°¢F†—2æ÷WGWG2æF—7÷6R‚“°¢Ð¢Ó°¢f"FWf–6W2Ò6Æ72W‡FVæG26öÆÆV7F–öâ°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçB’°¢7WW"†6Æ–VçBÂ"öFWf–6W2"Â‡’ÓâæWrFWf–6R†6Æ–VçBÂ’Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢Ð¢Ó°¢f"ÅTäôDUd”4UõT”C"Ò&C3vS–Cc“3SC–#f#F6fCSCC2#°¢f"4UTDõôÔ”D•ôDUd”4U2Òò¢õõU$Uõò¢òæWr6WB…²$ÆÂ"Â$æöæR%Ò“°¢f"Ö–F•÷'BÒ6Æ72W‡FVæG2æöFR°¢V–C°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂF‚’°¢7WW"†6Æ–VçBÂF‚“°¢F†—2çV–BÒF†—2ç&÷‚'V–B"“°¢Ð¢ò¢¢G'VRf÷"÷'BF†B6VæG2FòF†RFWf–6RÂfÇ6Rf÷"öæRF†B&V6V—fW2g&öÒ—Bâ¢ð¢vWB—4÷WGWB‚’°¢&WGW&âF†—2çF‚æ–æ6ÇVFW2‚"ö÷WGWE÷÷'G2ò"“°¢Ð¢Ó°¢f"Ö–F”FWf–6RÒ6Æ72W‡FVæG2æöFR°¢æÖS°¢ò¢¢æ÷&ÖÆf÷"Æ–âÔ”D’FWf–6S²çVÆÆf÷"ÆÆæBæöæVâ¢ð¢Ö–F”FWf–6UG—S°¢Ö–F”FWf–6TÖöFS°¢ò¢¢Ö–ÆÆ—6V6öæG2ÅTä6†–gG2Ô”D’6VçBFòF†—2FWf–6Râ¢ð¢÷WGWDÆFVæW73°¢Ö–F”6Æö6´vVæW&F–öäVæ&ÆVC°¢ò¢¢f÷"W†×ÆR6öæsâ¢ð¢Ö–F”6Æö6´vVæW&F–öäÖöFS°¢Ö–F”6Æö6´vVæW&F–öäöfg6WD×3°¢ò¢¢·7FGW2ÂFFÂFF%ÖöbF†RÆ7Bæ÷FRÅTä&V6V—fVBg&öÒ—C²³#SRÂ#SRÂ#SUÖ&Vf÷&Rç’â¢ð¢Æ7DÖ–F”æ÷FS°¢ò¢¢·7FGW2ÂFFÂFF%ÖöbF†RÆ7B6öçG&öÆÆW"ÅTä&V6V—fVBg&öÒ—C²³#SRÂ#SRÂ#SUÖ&Vf÷&Rç’â¢ð¢Æ7DÖ–F”6öçG&öÃ°¢ò¢ ¢¢÷'G2F†B&V6V—fRÔ”D’g&öÒF†RFWf–6RâÆÆæBæöæV†fRöæRFöòâV×G’öâÅTä¢¢F†BFöW2æ÷BV&Æ—6‚÷'G2†f7B#2’à¢¢ð¢–çWE÷'G3°¢ò¢¢÷'G2F†B6VæBÔ”D’FòF†RFWf–6S²V×G’f÷"FWf–6Rv—F‚æòÔ”D’÷WB†f7B#2’â¢ð¢÷WGWE÷'G3°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂF‚’°¢7WW"†6Æ–VçBÂF‚“°¢F†—2ææÖRÒF†—2ç&÷‚&æÖR"“°¢F†—2æÖ–F”FWf–6UG—RÒF†—2ç&÷‚&Ö–F•öFWf–6U÷G—R"“°¢F†—2æÖ–F”FWf–6TÖöFRÒF†—2ç&÷‚&Ö–F•öFWf–6UöÖöFR"“°¢F†—2æ÷WGWDÆFVæW72ÒF†—2ç&÷‚&÷WGWEöÆFVæW72"“°¢F†—2æÖ–F”6Æö6´vVæW&F–öäVæ&ÆVBÒF†—2ç&÷‚&Ö–F•ö6Æö6µövVæW&F–öåöVæ&ÆVB"“°¢F†—2æÖ–F”6Æö6´vVæW&F–öäÖöFRÒF†—2ç&÷‚&Ö–F•ö6Æö6µövVæW&F–öåöÖöFR"“°¢F†—2æÖ–F”6Æö6´vVæW&F–öäöfg6WD×2ÒF†—2ç&÷‚&Ö–F•ö6Æö6µövVæW&F–öåööfg6WEö×2"“°¢F†—2æÆ7DÖ–F”æ÷FRÒF†—2ç&÷‚&Æ7EöÖ–F•öæ÷FR"“°¢F†—2æÆ7DÖ–F”6öçG&öÂÒF†—2ç&÷‚&Æ7EöÖ–F•ö6öçG&öÂ"“°¢6öç7B÷'D÷F–öç2Ò²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÓ°¢F†—2æ–çWE÷'G2ÒæWr6öÆÆV7F–öâ†6Æ–VçBÂG·F‡Òö–çWE÷÷'G6Â‡’ÓâæWrÖ–F•÷'B†6Æ–VçBÂ’Â÷'D÷F–öç2“°¢F†—2æ÷WGWE÷'G2ÒæWr6öÆÆV7F–öâ†6Æ–VçBÂG·F‡Òö÷WGWE÷÷'G6Â‡’ÓâæWrÖ–F•÷'B†6Æ–VçBÂ’Â÷'D÷F–öç2“°¢Ð¢ò¢¢F†RFWf–6Rw2f—'7B–çWB÷'BâÅTäv—fW2FWf–6RBÖ÷7BöæRâ¢ð¢vWB–çWE÷'B‚’°¢&WGW&âF†—2æ–çWE÷'G2æ—FV×5³Ó°¢Ð¢ò¢¢F†RFWf–6Rw2f—'7B÷WGWB÷'BÂ÷"VæFVf–æVFv†Vâ—B†2æòÔ”D’÷WBâ¢ð¢vWB÷WGWE÷'B‚’°¢&WGW&âF†—2æ÷WGWE÷'G2æ—FV×5³Ó°¢Ð¢&VÆV6R‚’°¢F†—2æ–çWE÷'G2æF—7÷6R‚“°¢F†—2æ÷WGWE÷'G2æF—7÷6R‚“°¢Ð¢ò¢¢fÇ6Rf÷"ÅTäw2ÆÆæBæöæVVçG&–W2ÂG'VRf÷"FWf–6RF†BW†—7G2â¢ð¢vWB—5‡—6–6Â‚’°¢6öç7BæÖRÒF†—2ææÖRçfÇVS°¢&WGW&âæÖRÓÒfö–Bbb4UTDõôÔ”D•ôDUd”4U2æ†2†æÖR“°¢Ð¢Ó°¢f"Ö–F”FWf–6W2Ò6Æ72W‡FVæG26öÆÆV7F–öâ°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçB’°¢7WW"†6Æ–VçBÂöFWf–6W2òG´ÅTäôDUd”4UõT”C'ÒöÖ–F–Â‡’ÓâæWrÖ–F”FWf–6R†6Æ–VçBÂ’Â²ÆWfVÇ3¢BÂ6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢Ð¢ò¢ ¢¢6ÆÆVBv†VâFWf–6R—2FFVB÷"&VÖ÷fVBÂæBÇ6òv†VâFWf–6Rw2æÖR÷"÷'G2'&—fP¢¢÷"6†ævRâFWf–6RF†B6öÖW2öæÆ–æR—2ææ÷Væ6VB&Vf÷&R—G2æÖRæB÷'G2†f7B#2’À¢¢6òÆ—7FVæW"F†BæVVG2–çWE÷'F÷"÷WGWE÷'Fv÷VÆB÷F†W'v—6RÖ—72—Bà¢ ¢¢W†×ÆP¢¢ÇVææÖ–F”FWf–6W2æöä6†ævR‚‚’Óâ°¢¢6öç7B–çWG2ÒÇVææÖ–F”FWf–6W2æ—FV×2æf–ÇFW"‚†B’ÓâBæ—5‡—6–6ÂbbBæ–çWE÷'B“°¢¢G&r†–çWG2“°¢¢Ò“°¢¢ð¢öä6†ævR†Æ—7FVæW"’°¢6öç7BW$FWf–6RÒò¢õõU$Uõò¢òæWrÖ‚“°¢6öç7BföÆÆ÷rÒ‚’Óâ°¢6öç7B7W'&VçBÒæWr6WB‡F†—2æ—FV×2“°¢f÷"†6öç7B¶FWf–6RÂöfg5ÒöbW$FWf–6R’°¢–b†7W'&VçBæ†2†FWf–6R’’6öçF–çVS°¢f÷"†6öç7Böfböböfg2’öfb‚“°¢W$FWf–6RæFVÆWFR†FWf–6R“°¢Ð¢f÷"†6öç7BFWf–6Röb7W'&VçB’°¢–b‡W$FWf–6Ræ†2†FWf–6R’’6öçF–çVS°¢W$FWf–6Rç6WB†FWf–6RÂ¶FWf–6RææÖRæöä6†ævR†Æ—7FVæW"’ÂFWf–6Ræ–çWE÷'G2æöä6†ævR†Æ—7FVæW"’ÂFWf–6Ræ÷WGWE÷'G2æöä6†ævR†Æ—7FVæW"•Ò“°¢Ð¢Ó°¢6öç7BöfdÖVÖ&W'2Ò7WW"æöä6†ævR‚‚’Óâ°¢föÆÆ÷r‚“°¢Æ—7FVæW"‚“°¢Ò“°¢föÆÆ÷r‚“°¢&WGW&â‚’Óâ°¢öfdÖVÖ&W'2‚“°¢f÷"†6öç7Böfg2öbW$FWf–6RçfÇVW2‚’’f÷"†6öç7Böfböböfg2’öfb‚“°¢W$FWf–6Ræ6ÆV"‚“°¢Ó°¢Ð¢Ó°¢f"&VfW&Væ6W2Ò6Æ72W‡FVæG2æöFR°¢–ô'VffW%6—¦S°¢Æ”g&öÕ7F÷Æö6F–öã°¢&V6÷&D×WFS°¢ÖWG&öæöÖU6÷VæC°¢ÖWG&öæöÖU6÷VæG3°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçB’°¢7WW"†6Æ–VçBÂ"÷&VfW&Væ6W2"“°¢F†—2æ–ô'VffW%6—¦RÒF†—2çw&—F&ÆU&÷‚&–õö'VffW%÷6—¦R"“°¢F†—2çÆ”g&öÕ7F÷Æö6F–öâÒF†—2çw&—F&ÆU&÷‚'Æ•ög&öÕ÷7F÷öÆö6F–öâ"“°¢F†—2ç&V6÷&D×WFRÒF†—2çw&—F&ÆU&÷‚'&V6÷&Eö×WFR"“°¢F†—2æÖWG&öæöÖU6÷VæBÒF†—2çw&—F&ÆU&÷‚&ÖWG&öæöÖU÷6÷VæB"“°¢F†—2æÖWG&öæöÖU6÷VæG2ÒF†—2ç&÷‚&ÖWG&öæöÖU÷6÷VæG2"“°¢Ð¢ò¢ ¢¢F†R&VfW&Væ6W2VæFW"6öçFW‡BæÖV¢F†R6ÖRfÇVW22ÇVæç7F÷&vRæ6öçFW‡B†æÖR–à¢ ¢¢FW&V6FVBW6RÇVæç7F÷&vRæ6öçFW‡B†æÖR–Âv†–6‚Ç6ò†2&VÖ÷fR†¶W’–âfÇVW2w&—GFVà¢¢V—F†W"v’&RF†R6ÖRfÇVW2†f7B#3"’à¢ ¢¢W†×ÆP¢¢òò&Vf÷&P¢¢6öç7B&Vg2ÒÇVæç&VfW&Væ6W2æ6öçFW‡B‚v6öÒæW†×ÆRæ×’ÖFBÖöâr“°¢¢òòæ÷p¢¢6öç7B7F÷&RÒÇVæç7F÷&vRæ6öçFW‡B‚v6öÒæW†×ÆRæ×’ÖFBÖöâr“°¢¢ð¢6öçFW‡B†æÖR’°¢&WGW&âæWr&VfW&Væ6T6öçFW‡B‡F†—2æ6Æ–VçBÂæÖR“°¢Ð¢Ó°¢f"&VæFW"Ò6Æ72W‡FVæG2æöFR°¢7FFS°¢ò¢¢âãÂ2F†RVæv–æR&W÷'G2—Bâ´Æ–æ²&öw&W77Ò—2F†Râãf–Wrâ¢ð¢W&6VçD6ö×ÆWFS°¢W'&÷$ÖW76vS°¢æÖS°¢&VæFW%G—S°¢ò¢¢6V6öæG2ÆVgBÂ2F†RVæv–æRW7F–ÖFW2—C²'6VçBf÷"âöffÆ–æR&VæFW"â¢ð¢F–ÖU&VÖ–æ–æs°¢ò¢¢G'VRf÷"âöffÆ–æR†f7FW"F†â&VÂF–ÖR’&VæFW"Âv†–6‚&W÷'G2æòF–ÖR&VÖ–æ–ærâ¢ð¢—4öffÆ–æS°¢F÷FÅ6×ÆW3°¢ò¢¢âãÂ&VG’f÷"Ç&öw&W73æVÆVÖVçBâ¢ð¢&öw&W73°¢ò¢¢†÷rF†R&VæFW"VæFVBÂöæ6R´Æ–æ²föÆÆ÷wÒ6r—C¢¶WBgFW"ÅTäG&÷2F†RæöFR†f7BCB’â¢ð¢VæFVC°¢7F÷föÆÆ÷v–æs°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂF‚’°¢7WW"†6Æ–VçBÂF‚“°¢F†—2ç7FFRÒF†—2ç&÷‚'7FFR"“°¢F†—2çW&6VçD6ö×ÆWFRÒF†—2ç&÷‚'W&6VçEö6ö×ÆWFR"“°¢F†—2æW'&÷$ÖW76vRÒF†—2ç&÷‚&W'&÷%öÖW76vR"“°¢F†—2ææÖRÒF†—2ç&÷‚&æÖR"“°¢F†—2ç&VæFW%G—RÒF†—2ç&÷‚'G—R"“°¢F†—2çF–ÖU&VÖ–æ–ærÒF†—2ç&÷‚'F–ÖU÷&VÖ–æ–ær"“°¢F†—2æ—4öffÆ–æRÒF†—2ç&÷‚'&VæFW%ö—5ööffÆ–æR"“°¢F†—2çF÷FÅ6×ÆW2ÒF†—2ç&÷‚'F÷FÅ÷6×ÆW2"“°¢F†—2ç&öw&W72ÒFW&—fVB…·F†—2çW&6VçD6ö×ÆWFUÒÂ‚’Óâ‡F†—2çW&6VçD6ö×ÆWFRçfÇVRóò’ò“°¢Ð¢ò¢¢6ö×ÆWFVFÂ&÷'FVF÷"f–ÆVF¢æ÷F†–ærÖ÷&Rv–ÆÂ†Vââ¢ð¢vWB—5FW&Ö–æÂ‚’°¢6öç7B2ÒF†—2ç7FFRçfÇVS°¢&WGW&â2ÓÓÒ&6ö×ÆWFVB"ÇÂ2ÓÓÒ&&÷'FVB"ÇÂ2ÓÓÒ&f–ÆVB#°¢Ð¢ò¢ ¢¢–çFW&æÂföÆÆ÷r÷&VæFW'6g&öÒæ÷rVçF–ÂF†—2&VæFW"VæG2ÂæB¶VW†÷r—BVæFVBÂ6ð¢¢´Æ–æ²FöæWÒ7F–ÆÂ¶æ÷w2gFW"ÅTäG&÷26†÷'B&VæFW"w2æöFR†f7BCB’â6W76–öâæ&÷Væ6R‚–À¢¢&÷Væ6TÖ–â‚–æBW‡÷'DÖ–â‚–6ÆÂ—B&Vf÷&RF†R&VæFW"6âf–æ—6‚à¢¢ð¢7–æ2föÆÆ÷r‚’°¢–b‡F†—2ç7F÷föÆÆ÷v–ærÇÂF†—2æVæFVB’&WGW&ã°¢6öç7BvF6‚ÒF†—2æ6Æ–VçBç7F÷&RçvF6‚‚"÷&VæFW'2"Â²&V7W'6—fS¢G'VRÂÆöC¢fÇ6RÒ“°¢6öç7BFW&Ö–æÂÒò¢õõU$Uõò¢òæWr6WB…²&6ö×ÆWFVB"Â&&÷'FVB"Â&f–ÆVB%Ò“°¢ÆWBW'&÷"ÒçVÆÃ°¢6öç7BöfbÒF†—2æ6Æ–VçBç7F÷&RæöäWfVçB‚†R’Óâ°¢–b†RçF‚ÓÓÒG·F†—2çF‡ÒöW'&÷%öÖW76vVbbG—VöbRæFFÓÓÒ'7G&–ær"’W'&÷"ÒRæFF°¢–b†RçF‚ÓÓÒG·F†—2çF‡Ò÷7FFVbbG—VöbRæFFÓÓÒ'7G&–ær"bbFW&Ö–æÂæ†2†RæFF’’°¢F†—2æVæFVBóóÒ²7FFS¢RæFFÂW'&÷#¢W'&÷"óòF†—2æW'&÷$ÖW76vRçfÇVRóòçVÆÂÓ°¢VWVTÖ–7&÷F6²‚‚’ÓâF†—2ç7F÷föÆÆ÷v–æsòâ‚’“°¢Ð¢–b†Ræ÷W&F–öâÓÓÒ'&VÖ÷fVB"bb†RçF‚ÓÓÒF†—2çF‚ÇÂRçF‚ÓÓÒ"÷&VæFW'2"’’VWVTÖ–7&÷F6²‚‚’ÓâF†—2ç7F÷föÆÆ÷v–æsòâ‚’“°¢Ò“°¢6öç7BF–ÖW"Ò6WEF–ÖV÷WB‚‚’ÓâF†—2ç7F÷föÆÆ÷v–æsòâ‚’Âc¢fSB“°¢F–ÖW"çVç&Vcòâ‚“°¢F†—2ç7F÷föÆÆ÷v–ærÒ‚’Óâ°¢6ÆV%F–ÖV÷WB‡F–ÖW"“°¢öfb‚“°¢vF6‚ç&VÆV6R‚“°¢F†—2ç7F÷föÆÆ÷v–ærÒfö–B°¢Ó°¢v—BvF6‚ç&VG“°¢Ð¢ò¢ ¢¢&W6öÇfRv†VâF†R&VæFW"6ö×ÆWFW3²&V¦V7Bv†Vâ—B—2&÷'FVBÂf–Ç2Â÷"F†RVæv–æP¢¢&VÖ÷fW2F†RæöFR&Vf÷&R—Bv26VVâFòf–æ—6‚â&VæFW"g&öÒ6W76–öâæ&÷Væ6R‚–À¢¢&÷Væ6TÖ–â‚–÷"W‡÷'DÖ–â‚–—2föÆÆ÷vVBg&öÒ—G27F'BÂ6òWfVâ6†÷'BöæRF†BÅTä¢¢G&÷2Böæ6R†f7BCB’&W6öÇfW3²öæRf÷VæBæ÷F†W"v’†ÇVæç&VæFW'6’—2föÆÆ÷vVBöæÇ¢¢g&öÒF†—26ÆÂÂæB6â7F–ÆÂ&V¦V7Bv—F‚&VÖ÷fVFF†÷Vv‚—G2÷WGWBv2w&—GFVâà¢ ¢¢W†×ÆP¢¢6öç7B²&VæFW"ÒÒv—B6W76–öâæ&÷Væ6TÖ–â‡²÷WGWEF‚Â&ævRÒ“°¢¢v—B&VæFW"æFöæR‚“°¢¢ð¢FöæR‡F–ÖV÷WD×2Ò¢fSB’°¢6öç7BVæFVBÒF†—2æVæFVC°¢–b†VæFVB’°¢–b†VæFVBç7FFRÓÓÒ&6ö×ÆWFVB"’&WGW&â&öÖ—6Rç&W6öÇfR‚“°¢&WGW&â&öÖ—6Rç&V¦V7B†æWrTW'&÷"†VæFVBç7FFRÂ&VæFW"G·F†—2ææÖRçfÇVRóòF†—2æ–GÒG¶VæFVBç7FFWÒG¶VæFVBæW'&÷"ò¢G¶VæFVBæW'&÷'Ö¢"'ÖÂ²Fƒ¢F†—2çF‚Ò’“°¢Ð¢6öç7BvF6‚ÒF†—2æ6Æ–VçBç7F÷&RçvF6‚‚"÷&VæFW'2"Â²&V7W'6—fS¢G'VRÂÆöC¢fÇ6RÒ“°¢&WGW&âæWr&öÖ—6R‚‡&W6öÇfRÂ&V¦V7B’Óâ°¢ÆWBf–æ—6‚Ò‚’Óâfö–B°¢6öç7B6WGFÆS"Ò‚’Óâ°¢6öç7B2ÒF†—2ç7FFRçfÇVS°¢–b‡2ÓÓÒ&6ö×ÆWFVB"’°¢f–æ—6‚‚“°¢&W6öÇfR‚“°¢&WGW&âG'VS°¢Ð¢–b‡2ÓÓÒ&&÷'FVB"ÇÂ2ÓÓÒ&f–ÆVB"’°¢f–æ—6‚‚“°¢&V¦V7B†æWrTW'&÷"‡2Â&VæFW"G·F†—2ææÖRçfÇVRóòF†—2æ–GÒG·7ÒG·F†—2æW'&÷$ÖW76vRçfÇVRò¢G·F†—2æW'&÷$ÖW76vRçfÇVWÖ¢"'ÖÂ²Fƒ¢F†—2çF‚Ò’“°¢&WGW&âG'VS°¢Ð¢&WGW&âfÇ6S°¢Ó°¢6öç7BF–ÖW"Ò6WEF–ÖV÷WB‚‚’Óâ°¢f–æ—6‚‚“°¢&V¦V7B†æWrTW'&÷"‚&æõöVffV7B"Â&VæFW"G·F†—2æ–GÒF–Bæ÷B6WGFÆRv—F†–âG·F–ÖV÷WD×7Ò×6Â²Fƒ¢F†—2çF‚Ò’“°¢ÒÂF–ÖV÷WD×2“°¢6öç7Böfe7FFRÒF†—2ç7FFRæöä6†ævR‚‚’Óâ6WGFÆS"‚’“°¢6öç7B&VæFW'2ÒF†—2æ6Æ–VçBç7F÷&Ræ6†–ÆG&Vâ‚"÷&VæFW'2"“°¢6öç7Böfd6†–ÆG&VâÒ&VæFW'2æöä6†ævR‚‚’Óâ°¢–b‡6WGFÆS"‚’’&WGW&ã°¢–b‚‡&VæFW'2çfÇVRóòµÒ’æ–æ6ÇVFW2‡F†—2æ–B’’°¢f–æ—6‚‚“°¢–b‡F†—2æVæFVCòç7FFRÓÓÒ&6ö×ÆWFVB"’&WGW&â&W6öÇfR‚“°¢–b‡F†—2æVæFVB’&WGW&â&V¦V7B†æWrTW'&÷"‡F†—2æVæFVBç7FFRÂ&VæFW"G·F†—2ææÖRçfÇVRóòF†—2æ–GÒG·F†—2æVæFVBç7FFWÒG·F†—2æVæFVBæW'&÷"ò¢G·F†—2æVæFVBæW'&÷'Ö¢"'ÖÂ²Fƒ¢F†—2çF‚Ò’“°¢&V¦V7B†æWrTW'&÷"‚'&VÖ÷fVB"Â&VæFW"G·F†—2æ–GÒv2&VÖ÷fVB&Vf÷&R—Bv26VVâFòf–æ—6†Â²Fƒ¢F†—2çF‚Ò’“°¢Ð¢Ò“°¢f–æ—6‚Ò‚’Óâ°¢6ÆV%F–ÖV÷WB‡F–ÖW"“°¢öfe7FFR‚“°¢öfd6†–ÆG&Vâ‚“°¢vF6‚ç&VÆV6R‚“°¢Ó°¢6WGFÆS"‚“°¢Ò“°¢Ð¢&÷'B‚’°¢&WGW&âF†—2çv—&Rç÷7B‚"÷&VæFW'2ö&÷'B"Â²V–C¢F†—2æ–BÒ“°¢Ð¢FVÆWFR‚’°¢&WGW&âF†—2çv—&Rç÷7B‚"÷&VæFW'2öFVÆWFR"Â²V–C¢F†—2æ–BÒ“°¢Ð¢Ó°¢f"&VæFW'2Ò6Æ72W‡FVæG26öÆÆV7F–öâ°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçB’°¢7WW"†6Æ–VçBÂ"÷&VæFW'2"Â‡’ÓâæWr&VæFW"†6Æ–VçBÂ’Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢Ð¢Ó°¢f"¦ö"Ò6Æ72W‡FVæG2æöFR°¢V–C°¢ò¢¢æ–ÂWV–Bƒ3"¦W&÷2’v†VâF†R¦ö"&VÆöæw2Fòæò6W76–öââ¢ð¢6W76–öåV–C°¢¦ö%G—S°¢ò¢¢VWVVBÂ'Vææ–ærÂ6æ6VÆ–ærÂ6ö×ÆWFVBÂf–ÆVBÂ6æ6VÆVFâ¢ð¢7FGW3°¢7FvS°¢W'&÷#°¢v&æ–æs°¢ò¢¢G&6²V–BF†R¦ö"F&vWG2Âv†Vâç’â¢ð¢F&vWEV–C°¢6æ6VÆÆ&ÆS°¢W&6VçD6ö×ÆWFS°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂF‚’°¢7WW"†6Æ–VçBÂF‚“°¢F†—2çV–BÒF†—2ç&÷‚'V–B"“°¢F†—2ç6W76–öåV–BÒF†—2ç&÷‚'6W76–öå÷V–B"“°¢F†—2æ¦ö%G—RÒF†—2ç&÷‚&¦ö%÷G—R"“°¢F†—2ç7FGW2ÒF†—2ç&÷‚'7FGW2"“°¢F†—2ç7FvRÒF†—2ç&÷‚'7FvR"“°¢F†—2æW'&÷"ÒF†—2ç&÷‚&W'&÷""“°¢F†—2çv&æ–ærÒF†—2ç&÷‚'v&æ–ær"“°¢F†—2çF&vWEV–BÒF†—2ç&÷‚'F&vWE÷V–B"“°¢F†—2æ6æ6VÆÆ&ÆRÒF†—2ç&÷‚&6æ6VÆÆ&ÆR"“°¢F†—2çW&6VçD6ö×ÆWFRÒF†—2ç&÷‚'W&6VçEö6ö×ÆWFR"“°¢Ð¢vWB—5FW&Ö–æÂ‚’°¢6öç7B2ÒF†—2ç7FGW2çfÇVS°¢&WGW&â2ÓÓÒ&6ö×ÆWFVB"ÇÂ2ÓÓÒ&f–ÆVB"ÇÂ2ÓÓÒ&6æ6VÆVB#°¢Ð¢ò¢ ¢¢&W6öÇfRv—F‚F†R¦ö"w2Æ7B6æ6†÷Bv†Vâ—B6ö×ÆWFW2†V×G“¢G'VVv†VâÅTäf÷Væ@¢¢æ÷F†–ærÂ¦ö"ææõ÷&W7VÇF“²&V¦V7Bv—F‚TW'&÷&v†÷6R6öFR—2F†R¦ö"w2W'&÷"Â÷ ¢¢6æ6VÆVFÂ&VÖ÷fVF†G&÷VBv—F†÷WBâVæF–ær’÷"F–ÖV÷WFÂ2WfW'’4D²v—BF†B'Vç0¢¢÷WBöbF–ÖR&V¦V7G2†ÇVæå&WVW7EF–ÖV÷WF6'&–W2F†R6ÖR6öFR’âF†RVæF–ær—0¢¢ÆF6†VB2—B'&—fW2Â6òF†—2ç7vW'2WfVâgFW"ÅTä&VÖ÷fVBF†RæöFRÂ&÷f–FVBF†P¢¢4D²v2vF6†–ærö¦ö'6v†VâF†R¦ö"VæFVB†f7B#’à¢ ¢¢W†×ÆP¢¢6öç7B&W7VÇBÒv—B¦ö"æFöæR‚“°¢¢–b‡&W7VÇBæV×G’’6öç6öÆRæÆör‚væ÷F†–ærf÷VæBr“°¢¢ð¢FöæR‡F–ÖV÷WD×2Ò3¢fSB’°¢6öç7BG&6¶W"Ò¦ö%G&6¶W"‡F†—2æ6Æ–VçB“°¢6öç7B6WGFÆVDV&Ç’ÒG&6¶W"æVæFVB‡F†—2æ–B“°¢–b‡6WGFÆVDV&Ç’’&WGW&â÷WF6öÖTöb‡6WGFÆVDV&Ç’“°¢6öç7B&VÆV6S"ÒG&6¶W"æ7V—&R‚“°¢&WGW&âæWr&öÖ—6R‚‡&W6öÇfRÂ&V¦V7B’Óâ°¢ÆWBf–æ—6†VBÒfÇ6S°¢6öç7Bf–æ—6‚Ò†¦ö"Â&VÖ÷fVBÂW'&÷"’Óâ°¢–b†f–æ—6†VB’&WGW&ã°¢f–æ—6†VBÒG'VS°¢6ÆV%F–ÖV÷WB‡F–ÖW"“°¢öfb‚“°¢&VÆV6S"‚“°¢–b†W'&÷"’&WGW&â&V¦V7B†W'&÷"“°¢–b†¦ö"bb—5FW&Ö–æÄ¦ö%7FGW2†¦ö"ç7FGW2’’&WGW&âfö–B÷WF6öÖTöb†¦ö"’çF†Vâ‡&W6öÇfRÂ&V¦V7B“°¢–b‡&VÖ÷fVB’&V¦V7B†æWrTW'&÷"‚'&VÖ÷fVB"Â¦ö"G·F†—2æ–GÒv2&VÖ÷fVB&Vf÷&R—Bv26VVâFòf–æ—6†Â²Fƒ¢F†—2çF‚Ò’“°¢Ó°¢6öç7BF–ÖW"Ò6WEF–ÖV÷WB‚‚’Óâf–æ—6‚‡fö–BÂfÇ6RÂæWrTW'&÷"‚'F–ÖV÷WB"Â¦ö"G·F†—2æ–GÒF–Bæ÷Bf–æ—6‚v—F†–âG·F–ÖV÷WD×7Ò×6Â²Fƒ¢F†—2çF‚Ò’’ÂF–ÖV÷WD×2“°¢6öç7B6VVBÒ°¢6W76–öåV–C¢F†—2ç6W76–öåV–BçfÇVRÀ¢¦ö%G—S¢F†—2æ¦ö%G—RçfÇVRÀ¢7FGW3¢F†—2ç7FGW2çfÇVRÀ¢W'&÷#¢F†—2æW'&÷"çfÇVRÀ¢W&6VçD6ö×ÆWFS¢F†—2çW&6VçD6ö×ÆWFRçfÇVP¢Ó°¢6öç7BöfbÒG&6¶W"çv—Df÷"‡F†—2æ–BÂ6VVBÂ†¦ö"Â&VÖ÷fVB’Óâf–æ—6‚†¦ö"Â&VÖ÷fVB’“°¢–b†—5FW&Ö–æÄ¦ö%7FGW2‡F†—2ç7FGW2çfÇVR’’&WGW&âf–æ—6‚‡G&6¶W"ç6æ6†÷B‡F†—2æ–B’ÂfÇ6R“°¢F†—2çv—&RævWB‡F†—2çF‚Â²6†–ÆG&Vã¢fÇ6RÂ6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ’çF†Vâ€¢‡&WÇ’’Óâ°¢6öç7BÆFRÒG&6¶W"æVæFVB‡F†—2æ–B“°¢–b†ÆFR’&WGW&âf–æ—6‚†ÆFRÂG'VR“°¢6öç7BvöæRÒ&WÇ’ÇÂG—Vöb&WÇ’ÓÓÒ&ö&¦V7B"bbö&¦V7Bæ¶W—2‡&WÇ’’æÆVæwF‚ÓÓÒ°¢–b†vöæR’6WEF–ÖV÷WB‚‚’Óâf–æ—6‚‡G&6¶W"æVæFVB‡F†—2æ–B’óòG&6¶W"ç6æ6†÷B‡F†—2æ–B’ÂG'VR’Â“°¢ÒÀ¢‚’Óâfö–B ¢“°¢Ò“°¢Ð¢6æ6VÂ‚’°¢&WGW&âF†—2ç÷7B‚&6öÖÖæG2ö6æ6VÅö¦ö""Â·Ò“°¢Ð¢Ó°¢gVæ7F–öâ÷WF6öÖTöb†¦ö"’°¢6öç7BòÒ¦ö$÷WF6öÖR†¦ö"“°¢&WGW&â'&W7VÇB"–âòò&öÖ—6Rç&W6öÇfR†òç&W7VÇB’¢&öÖ—6Rç&V¦V7B†òæW'&÷"“°¢Ð¢f"¦ö'2Ò6Æ72W‡FVæG26öÆÆV7F–öâ°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçB’°¢7WW"†6Æ–VçBÂ"ö¦ö'2"Â‡’ÓâæWr¦ö"†6Æ–VçBÂ’Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢Ð¢Ó° ¢òò7&2öÖöFVÂ÷6VæBÖÖ–F’çG0¢f"5DEU5ôäõDUôôdbÒ#ƒ°¢f"5DEU5ôäõDUôôâÒCC°¢f"5DEU5ô4ôåE$ôÅô4„ätRÒsc°¢f"5DEU5õ$ôu$Õô4„ätRÒ“#°¢f"45ô$äµõ4TÄT5EôÕ4"Ò°¢f"45ô$äµõ4TÄT5EôÅ4"Ò3#°¢gVæ7F–öâ÷WGWE÷'EV–B‡F&vWB’°¢–b‡G—VöbF&vWBÓÓÒ'7G&–ær"’°¢–b‚F&vWB’F‡&÷ræWrTW'&÷"‚&–çfÆ–E÷fÇVR"Â&÷WGWB÷'BV–B×W7Bæ÷B&RV×G’"“°¢&WGW&âF&vWC°¢Ð¢6öç7B÷'BÒF&vWB–ç7Fæ6VöbÖ–F”FWf–6RòF&vWBæ÷WGWE÷'B¢F&vWC°¢–b‚÷'B’F‡&÷ræWrTW'&÷"‚&æ÷Eöf÷VæB"ÂÔ”D’FWf–6RG·F&vWBææÖRçfÇVRóòF&vWBæ–GÒ†2æò÷WGWB÷'FÂ²Fƒ¢F&vWBçF‚Ò“°¢–b‚‡÷'B–ç7Fæ6VöbÖ–F•÷'B’ÇÂ÷'Bæ—4÷WGWB’F‡&÷ræWrTW'&÷"‚&–çfÆ–E÷fÇVR"ÂG·÷'BçF‡Ò—2â–çWB÷'C²Ô”D’6âöæÇ’&R6VçBFòâ÷WGWB÷'FÂ²Fƒ¢÷'BçF‚Ò“°¢6öç7BV–BÒ÷'BçV–BçfÇVS°¢–b‚V–B’F‡&÷ræWrTW'&÷"‚&æ÷Eöf÷VæB"ÂG·÷'BçF‡Ò†2æòV–BÆöFVC²ÆöBÇVææÖ–F”FWf–6W2f—'7FÂ²Fƒ¢÷'BçF‚Ò“°¢&WGW&âV–C°¢Ð¢gVæ7F–öâ7FGW4'—FR‡fÇVR’°¢–b‡G—VöbfÇVRÓÒ&çVÖ&W""ÇÂçVÖ&W"æ—4–çFVvW"‡fÇVR’ÇÂfÇVRÂ#‚ÇÂfÇVRâ#SR’°¢F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â'7FGW2'—FR×W7B&Râ–çFVvW"ƒƒÓ†fb"“°¢Ð¢&WGW&âfÇVS°¢Ð¢f"Ô…õ5•4U…ô%•DU2ÒcSS3c°¢gVæ7F–öâ7—6W„'—FW2‡fÇVR’°¢–b‚'&’æ—4'&’‡fÇVR’bb‡fÇVR–ç7Fæ6VöbV–çC„'&’’’F‡&÷ræWrTW'&÷"‚&–çfÆ–E÷fÇVR"Â'7—6W‚×W7B&Râ'&’öb'—FW2"“°¢6öç7B'—FW2Ò'&’æg&öÒ‡fÇVR“°¢–b†'—FW2æÆVæwF‚Â"ÇÂ'—FW2æÆVæwF‚âÔ…õ5•4U…ô%•DU2’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â7—6W‚×W7B&R"ÒG´Ô…õ5•4U…ô%•DU7Ò'—FW6“°¢–b†'—FW5³ÒÓÒ#CÇÂ'—FW5¶'—FW2æÆVæwF‚ÒÒÓÒ#Cr’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â'7—6W‚×W7B7F'Bv—F‚†cæBVæBv—F‚†cr"“°¢'—FW2æf÷$V6‚‚†"Â’’Óâ°¢–b†’âbb’Â'—FW2æÆVæwF‚Òbb‡G—Vöb"ÓÒ&çVÖ&W""ÇÂçVÖ&W"æ—4–çFVvW"†"’ÇÂ"ÂÇÂ"â#r’’°¢F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â7—6W‚FF'—FRG¶—Ò×W7B&Râ–çFVvW"Ó#v“°¢Ð¢Ò“°¢&WGW&â'—FW3°¢Ð¢gVæ7F–öâ6†ææVÄöb‡fÇVR’°¢–b‡G—VöbfÇVRÓÒ&çVÖ&W""ÇÂçVÖ&W"æ—4–çFVvW"‡fÇVR’ÇÂfÇVRÂÇÂfÇVRâR’°¢F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â&6†ææVÂ×W7B&Râ–çFVvW"ÓR"“°¢Ð¢&WGW&âfÇVS°¢Ð¢gVæ7F–öâ6†V6¶VB†'V–ÆBÂF†Vâ’°¢ÆWBfÇVS°¢G'’°¢fÇVRÒ'V–ÆB‚“°¢Ò6F6‚†R’°¢&WGW&â&öÖ—6Rç&V¦V7B†R“°¢Ð¢&WGW&âF†Vâ‡fÇVR“°¢Ð¢f"6VæDÖ–F’Ò6Æ72°¢6öç7G'V7F÷"†6Æ–VçB’°¢F†—2æ6Æ–VçBÒ6Æ–VçC°¢Ð¢6Æ–VçC°¢ò¢ ¢¢6VæBæ÷FRÖöâ÷"æ÷FRÖöfböâ6†ææVÂFòöæRG&6²â—BÇ6ò†æG2F†Ræ÷FRFòÅTäw0¢¢&V6÷&B–çWB†&V6÷&EöVæ&ÆVF’Â6ò&V6÷&BÖVæ&ÆVBG&6·2†V"—BFöòà¢ ¢¢W†×ÆP¢¢v—BÖ–F’ç6VæDÖ–F”æ÷FR‡6W76–öâçV–BÂG&6²æ–BÂcÂÂG'VR“²òòæ÷FRÖöà¢¢v—BÖ–F’ç6VæDÖ–F”æ÷FR‡6W76–öâçV–BÂG&6²æ–BÂcÂÂfÇ6R“²òòæ÷FRÖöf`¢¢ð¢6VæDÖ–F”æ÷FR‡6W76–öåV–BÂG&6µV–BÂæ÷FRÂfVÆö6—G’Âæ÷FTöâ’°¢&WGW&âF†—2ç6VæDÖ–F’‡6W76–öåV–BÂG&6µV–BÂæ÷FTöâò5DEU5ôäõDUôôâ¢5DEU5ôäõDUôôdbÂæ÷FRÂfVÆö6—G’“°¢Ð¢ò¢ ¢¢6VæBç’2Ö'—FRÔ”D’ÖW76vRFòöæRG&6³¢—F6‚&VæBÂ6†ææVÂ&W77W&RæBç—F†–ærVÇ6P¢¢æ÷Bw&VB†W&RâF†R6†ææVÂ—2–âF†R7FGW2'—FRw2Æ÷ræ–&&ÆRà¢ ¢¢W†×ÆP¢¢v—BÖ–F’ç6VæDÖ–F’‡6W76–öâçV–BÂG&6²æ–BÂ†SÂƒÂƒC“²òò—F6‚&VæB6VçG&P¢¢ð¢6VæDÖ–F’‡6W76–öåV–BÂG&6µV–BÂ'—FSÂ'—FSÂ'—FS"’°¢&WGW&â6†V6¶VB€¢‚’Óâ‡²6W76–öå÷V–C¢6W76–öåV–BÂG&6µ÷V–C¢G&6µV–BÂ'—FUó¢7FGW4'—FR†'—FS’Â'—FUó¢Ö–F”'—FR†'—FSÂ&FF'—FR"’Â'—FUó#¢Ö–F”'—FR†'—FS"Â&FF'—FR""’Â&V6÷&EöVæ&ÆVC¢G'VRÒ’À¢‡–ÆöB’ÓâF†—2ç÷7B‚'6VæEöÖ–F’"Â–ÆöB¢“°¢Ð¢ò¢ ¢¢6VæBF†R6ÖRæ÷FRÖöâ÷"æ÷FRÖöfbFò6WfW&ÂG&6·2âÅTäw2÷vâ×VÇF’×G&6²f÷&ÒFVÆ—fW'0¢¢F†Ræ÷FR'WBç7vW'2V7'bæ–çfÆ–E÷&÷W'G–WfW'’F–ÖR†f7B’’Â6òF†—26VæG2öæP¢¢ÖW76vRW"G&6²–ç7FVBÂæB†æG2F†Ræ÷FRFòF†R&V6÷&B–çWBöæ6Rv†Vâç’VçG'¢¢6·2f÷"—BÂv†–6‚—2v†BÅTäw2f÷&ÒFöW2à¢ ¢¢W†×ÆP¢¢v—BÖ–F’ç6VæDæ÷FUFõG&6·2‡6W76–öâçV–BÂ°¢¢²G&6µV–C¢–æòæ–BÂ&V6÷&DVæ&ÆS¢G'VRÒÀ¢¢²G&6µV–C¢Bæ–BÒÀ¢¢ÒÂcÂÂG'VR“°¢¢ð¢6VæDæ÷FUFõG&6·2‡6W76–öåV–BÂG&6·2Âæ÷FRÂfVÆö6—G’Âæ÷FTöâ’°¢&WGW&â6†V6¶VB€¢‚’Óâ°¢–b‚G&6·2æÆVæwF‚’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â'6VæDæ÷FUFõG&6·2‚“¢v—fRBÆV7BöæRG&6²"“°¢6öç7B'—FW2Ò²'—FUó¢æ÷FTöâò5DEU5ôäõDUôôâ¢5DEU5ôäõDUôôdbÂ'—FUó¢Ö–F”'—FR†æ÷FRÂ&æ÷FR"’Â'—FUó#¢Ö–F”'—FR‡fVÆö6—G’Â'fVÆö6—G’"’Ó°¢6öç7B&V6÷&DBÒG&6·2æf–æD–æFW‚‚‡B’ÓâBç&V6÷&DVæ&ÆRÓÓÒG'VR“°¢&WGW&âG&6·2æÖ‚‡BÂ’’Óâ‡²6W76–öå÷V–C¢6W76–öåV–BÂG&6µ÷V–C¢BçG&6µV–BÂââæ'—FW2Â&V6÷&EöVæ&ÆVC¢’ÓÓÒ&V6÷&DBÒ’“°¢ÒÀ¢7–æ2‡–ÆöG2’Óâ°¢v—B&öÖ—6RæÆÂ‡–ÆöG2æÖ‚‡’ÓâF†—2ç÷7B‚'6VæEöÖ–F’"Â’’“°¢Ð¢“°¢Ð¢ò¢ ¢¢6VæB6öçG&öÂ6†ævRFòG&6²à¢ ¢¢&Ò6öçG&öÆÆW"42çVÖ&W"ÂÓ#rƒrföÇVÖRÂâÂcB7W7F–â’à¢¢&ÒfÇVR42fÇVRÂÓ#rà¢¢&Ò6†ææVÂÔ”D’6†ææVÂÂÓRâFVfVÇBà¢ ¢¢W†×ÆP¢¢v—BÖ–F’ç6VæD6öçG&öÆÆW"‡6W76–öâçV–BÂG&6²æ–BÂcBÂ#r“²òò7W7F–âF÷và¢¢ð¢6VæD6öçG&öÆÆW"‡6W76–öåV–BÂG&6µV–BÂ6öçG&öÆÆW"ÂfÇVRÂ6†ææVÂÒ’°¢&WGW&â6†V6¶VB€¢‚’Óâ5DEU5ô4ôåE$ôÅô4„ätRÂ6†ææVÄöb†6†ææVÂ’À¢‡7FGW2’ÓâF†—2ç6VæDÖ–F’‡6W76–öåV–BÂG&6µV–BÂ7FGW2Â6öçG&öÆÆW"ÂfÇVR¢“°¢Ð¢ò¢ ¢¢6VæB&öw&Ò6†ævRFòG&6²ÂgFW"&æ²6VÆV7BÕ4"æBÅ4"„42æB423"’v†Và¢¢V—F†W"&æ²—2v—fVã²F†RöæRÆVgB÷WB—26VçB2âF†RÖW76vW2vò–â÷&FW"ÂöæRB¢¢F–ÖRÂ6òæ÷F†W"6VæFW"öâF†R6ÖRG&6²6÷VÆBÆæB&WGvVVâF†VÒà¢ ¢¢W†×ÆP¢¢v—BÖ–F’ç6VæE&öw&Ô6†ævR‡6W76–öâçV–BÂG&6²æ–BÂ“²òò&öw&ÒöæÇ¢¢v—BÖ–F’ç6VæE&öw&Ô6†ævR‡6W76–öâçV–BÂG&6²æ–BÂRÂÂ"“²òò&æ²ó"Â&öw&ÒP¢¢ð¢6VæE&öw&Ô6†ævR‡6W76–öåV–BÂG&6µV–BÂ&öw&ÒÂ&æ´Õ4"Â&æ´Å4"’°¢&WGW&â6†V6¶VB€¢‚’Óâ°¢Ö–F”'—FR‡&öw&ÒÂ'&öw&Ò"“°¢–b†&æ´Õ4"ÓÒfö–B’Ö–F”'—FR†&æ´Õ4"Â&&æ´Õ4""“°¢–b†&æ´Å4"ÓÒfö–B’Ö–F”'—FR†&æ´Å4"Â&&æ´Å4""“°¢&WGW&â&æ´Õ4"ÓÒfö–BÇÂ&æ´Å4"ÓÒfö–B°¢ÒÀ¢7–æ2†æVVG4&æ²’Óâ°¢–b†æVVG4&æ²’°¢v—BF†—2ç6VæDÖ–F’‡6W76–öåV–BÂG&6µV–BÂ5DEU5ô4ôåE$ôÅô4„ätRÂ45ô$äµõ4TÄT5EôÕ4"Â&æ´Õ4"óò“°¢v—BF†—2ç6VæDÖ–F’‡6W76–öåV–BÂG&6µV–BÂ5DEU5ô4ôåE$ôÅô4„ätRÂ45ô$äµõ4TÄT5EôÅ4"Â&æ´Å4"óò“°¢Ð¢v—BF†—2ç6VæDÖ–F’‡6W76–öåV–BÂG&6µV–BÂ5DEU5õ$ôu$Õô4„ätRÂ&öw&ÒÂ“°¢Ð¢“°¢Ð¢ò¢ ¢¢æ–3¢6VæBÆÂæ÷FW2öfbFòWfW'’Ô”D’Ö6&ÆRG&6²æB6öææV7FVBÔ”D’FWf–6RÂ–âWfW'¢¢6W76–öâà¢ ¢¢W†×ÆP¢¢v—BÖ–F’ç6VæDÆÄæ÷FW4öfb‚“°¢¢ð¢7–æ26VæDÆÄæ÷FW4öfb‚’°¢v—BF†—2æ6Æ–VçBç&rç÷7B‚"÷6W76–öç2÷6VæEöÖ–F•öÆÅöæ÷FW5ööfb"Â·Ò“°¢Ð¢ò¢ ¢¢6VæBæ÷FRÖöâ÷"æ÷FRÖöfböâ6†ææVÂFòÔ”D’–çWB6÷W&6R'’æÖRÂ2F†÷Vv‚—B6ÖP¢¢g&öÒF†BFWf–6RÂ'—76–ærG&6²&÷WF–ærâ—BvöW2–çFòÅTäÂæ÷B÷WBFòF†RFWf–6S²Fð¢¢Æ’F†R†&Gv&RW6R´Æ–æ²6VæDæ÷FUFô÷WGWGÒâÅTäç7vW'27V66W72f÷"æÖR—BFöW2æ÷@¢¢¶æ÷r†f7B‚’Â6òG—òf–Ç26–ÆVçFÇ’à¢ ¢¢W†×ÆP¢¢v—BÖ–F’ç6VæDFWf–6Tæ÷FR‚t”2G&—fW"'W2rÂcÂÂG'VR“°¢¢ð¢6VæDFWf–6Tæ÷FR†Ö–F”–çWE6÷W&6RÂæ÷FRÂfVÆö6—G’Âæ÷FTöâ’°¢&WGW&â6†V6¶VB€¢‚’Óâ‡²Ö–F•ö–çWE÷6÷W&6S¢Ö–F”–çWE6÷W&6RÂ'—FUó¢æ÷FTöâò5DEU5ôäõDUôôâ¢5DEU5ôäõDUôôdbÂ'—FUó¢Ö–F”'—FR†æ÷FRÂ&æ÷FR"’Â'—FUó#¢Ö–F”'—FR‡fVÆö6—G’Â'fVÆö6—G’"’Ò’À¢‡–ÆöB’ÓâF†—2ç÷7B‚'6VæEöÖ–F’"Â–ÆöB¢“°¢Ð¢ò¢ ¢¢6VæBç’2Ö'—FRÔ”D’ÖW76vR÷WBöbÔ”D’FWf–6Rw2÷WGWB÷'BÂFòF†R†&Gv&R&F†W ¢¢F†âG&6²†f7B#B’âF†R6†ææVÂ—2–âF†R7FGW2'—FRw2Æ÷ræ–&&ÆRâÅTäç7vW'0¢¢7V66W72v†FWfW"F†RV–BÂ6ò÷'BF†B†2vöæR‡F†RFWf–6Rv2VçÇVvvVBÂ÷"ÅTä¢¢&W7F'FVBæBvfR—BæWrV–B’f–Ç26–ÆVçFÇ“¢Æöö²F†RFWf–6RW'’æÖRV6‚6W76–öâà¢ ¢¢W†×ÆP¢¢v—BÇVææÖ–F”FWf–6W2æÆöB‚“°¢¢6öç7B7–çF‚ÒÇVææÖ–F”FWf–6W2æ—FV×2æf–æB‚†B’ÓâBææÖRçfÇVRÓÓÒuföÇBƒsbr“°¢¢–b‡7–çFƒòæ÷WGWE÷'B’v—BÖ–F’ç6VæDÖ–F•Fô÷WGWB‡7–çF‚Â†SÂƒÂƒC“²òò—F6‚&VæB6VçG&P¢¢ð¢6VæDÖ–F•Fô÷WGWB†÷WGWBÂ'—FSÂ'—FSÂ'—FS"’°¢&WGW&â6†V6¶VB€¢‚’Óâ‡²Ö–F•ö–çWE÷6÷W&6S¢÷WGWE÷'EV–B†÷WGWB’Â'—FUó¢7FGW4'—FR†'—FS’Â'—FUó¢Ö–F”'—FR†'—FSÂ&FF'—FR"’Â'—FUó#¢Ö–F”'—FR†'—FS"Â&FF'—FR""’Ò’À¢‡–ÆöB’ÓâF†—2ç÷7B‚'6VæEöÖ–F’"Â–ÆöB¢“°¢Ð¢ò¢ ¢¢6VæBv†öÆR7—4W‚ÖW76vR÷WBöbÔ”D’FWf–6Rw2÷WGWB÷'BÂFòF†R†&Gv&R†f7BC“ ¢¢†cÂFF'—FW2Ó#rÂ†cvÂBÖ÷7BcB´"âÖW76vRF†B'&V·2F†÷6R'VÆW2&V¦V7G0¢¢v—F‚÷WEööe÷&ævV&Vf÷&R&V6†–ærÅTäâ2v—F‚´Æ–æ²6VæDÖ–F•Fô÷WGWGÒÂ÷'BF†B†0¢¢vöæRf–Ç26–ÆVçFÇ’ÂæBÅTä'V–ÆBv—F†÷WB7—4W‚ç7vW'2V7'bæ–çfÆ–E÷&÷W'G–à¢ ¢¢W†×ÆP¢¢v—BÇVææÖ–F”FWf–6W2æÆöB‚“°¢¢6öç7B7–çF‚ÒÇVææÖ–F”FWf–6W2æ—FV×2æf–æB‚†B’ÓâBææÖRçfÇVRÓÓÒtEƒrr“°¢¢–b‡7–çFƒòæ÷WGWE÷'B’v—BÖ–F’ç6VæE7—4W…Fô÷WGWB‡7–çF‚Â³†cÂƒvRÂƒvbÂƒbÂƒÂ†cuÒ“²òò–FVçF—G’&WVW7@¢¢ð¢6VæE7—4W…Fô÷WGWB†÷WGWBÂ7—6W‚’°¢&WGW&â6†V6¶VB€¢‚’Óâ‡²Ö–F•ö–çWE÷6÷W&6S¢÷WGWE÷'EV–B†÷WGWB’Â7—6Wƒ¢7—6W„'—FW2‡7—6W‚’Ò’À¢‡–ÆöB’ÓâF†—2ç÷7B‚'6VæEöÖ–F’"Â–ÆöB¢“°¢Ð¢ò¢ ¢¢6VæBæ÷FRÖöâ÷"æ÷FRÖöfb÷WBöbÔ”D’FWf–6Rw2÷WGWB÷'Bà¢ ¢¢&Ò6†ææVÂÔ”D’6†ææVÂÂÓRâFVfVÇBà¢ ¢¢W†×ÆP¢¢v—BÖ–F’ç6VæDæ÷FUFô÷WGWB‡7–çF‚ÂcÂÂG'VR“²òòæ÷FRÖöâÂÖ–FFÆR0¢¢v—BÖ–F’ç6VæDæ÷FUFô÷WGWB‡7–çF‚ÂcÂÂfÇ6R“²òòæ÷FRÖöf`¢¢ð¢6VæDæ÷FUFô÷WGWB†÷WGWBÂæ÷FRÂfVÆö6—G’Âæ÷FTöâÂ6†ææVÂÒ’°¢&WGW&â6†V6¶VB€¢‚’Óâ†æ÷FTöâò5DEU5ôäõDUôôâ¢5DEU5ôäõDUôôdb’Â6†ææVÄöb†6†ææVÂ’À¢‡7FGW2’ÓâF†—2ç6VæDÖ–F•Fô÷WGWB†÷WGWBÂ7FGW2Âæ÷FRÂfVÆö6—G’¢“°¢Ð¢ò¢ ¢¢6VæB6öçG&öÂ6†ævR÷WBöbÔ”D’FWf–6Rw2÷WGWB÷'Bà¢ ¢¢&Ò6öçG&öÆÆW"42çVÖ&W"ÂÓ#rƒrföÇVÖRÂâÂcB7W7F–â’à¢¢&ÒfÇVR42fÇVRÂÓ#rà¢¢&Ò6†ææVÂÔ”D’6†ææVÂÂÓRâFVfVÇBà¢ ¢¢W†×ÆP¢¢v—BÖ–F’ç6VæD6öçG&öÆÆW%Fô÷WGWB‡7–çF‚ÂrÂ“²òòföÇVÖP¢¢ð¢6VæD6öçG&öÆÆW%Fô÷WGWB†÷WGWBÂ6öçG&öÆÆW"ÂfÇVRÂ6†ææVÂÒ’°¢&WGW&â6†V6¶VB€¢‚’Óâ5DEU5ô4ôåE$ôÅô4„ätRÂ6†ææVÄöb†6†ææVÂ’À¢‡7FGW2’ÓâF†—2ç6VæDÖ–F•Fô÷WGWB†÷WGWBÂ7FGW2Â6öçG&öÆÆW"ÂfÇVR¢“°¢Ð¢ò¢ ¢¢6VæB&öw&Ò6†ævR÷WBöbÔ”D’FWf–6Rw2÷WGWB÷'BÂgFW"&æ²6VÆV7BÕ4"æBÅ4 ¢¢„42æB423"’v†VâV—F†W"&æ²—2v—fVã²F†RöæRÆVgB÷WB—26VçB2à¢ ¢¢&Ò6†ææVÂÔ”D’6†ææVÂÂÓRâFVfVÇBà¢ ¢¢W†×ÆP¢¢v—BÖ–F’ç6VæE&öw&Ô6†ævUFô÷WGWB‡7–çF‚ÂRÂÂ"“²òò&æ²ó"Â&öw&ÒP¢¢ð¢6VæE&öw&Ô6†ævUFô÷WGWB†÷WGWBÂ&öw&ÒÂ&æ´Õ4"Â&æ´Å4"Â6†ææVÂÒ’°¢&WGW&â6†V6¶VB€¢‚’Óâ°¢Ö–F”'—FR‡&öw&ÒÂ'&öw&Ò"“°¢–b†&æ´Õ4"ÓÒfö–B’Ö–F”'—FR†&æ´Õ4"Â&&æ´Õ4""“°¢–b†&æ´Å4"ÓÒfö–B’Ö–F”'—FR†&æ´Å4"Â&&æ´Å4""“°¢&WGW&â²V–C¢÷WGWE÷'EV–B†÷WGWB’Â6†ææVÃ¢6†ææVÄöb†6†ææVÂ’ÂæVVG4&æ³¢&æ´Õ4"ÓÒfö–BÇÂ&æ´Å4"ÓÒfö–BÓ°¢ÒÀ¢7–æ2‡²V–BÂ6†ææVÃ¢6‚ÂæVVG4&æ²Ò’Óâ°¢–b†æVVG4&æ²’°¢v—BF†—2ç6VæDÖ–F•Fô÷WGWB‡V–BÂ5DEU5ô4ôåE$ôÅô4„ätRÂ6‚Â45ô$äµõ4TÄT5EôÕ4"Â&æ´Õ4"óò“°¢v—BF†—2ç6VæDÖ–F•Fô÷WGWB‡V–BÂ5DEU5ô4ôåE$ôÅô4„ätRÂ6‚Â45ô$äµõ4TÄT5EôÅ4"Â&æ´Å4"óò“°¢Ð¢v—BF†—2ç6VæDÖ–F•Fô÷WGWB‡V–BÂ5DEU5õ$ôu$Õô4„ätRÂ6‚Â&öw&ÒÂ“°¢Ð¢“°¢Ð¢7–æ2÷7B†6öÖÖæBÂ–ÆöB’°¢v—BF†—2æ6Æ–VçBç&rç÷7B†÷6W76–öç2òG¶6öÖÖæGÖÂ–ÆöB“°¢Ð¢Ó° ¢òò7&2öÖöFVÂöÖ–F’Ö–çWBçG0¢f"ÄÅôDUd”4UôäÔRÒ$ÆÂ#°¢gVæ7F–öâ—4&F6‚‡b’°¢&WGW&âG—VöbbÓÓÒ&ö&¦V7B"bbbÓÒçVÆÂbbG—Vöbbç6WÓÓÒ&çVÖ&W""bb'&’æ—4'&’‡bæWfVçG2“°¢Ð¢gVæ7F–öâG—Töb‡7FGW2ÂFF"’°¢7v—F6‚‡7FGW2b#C’°¢66R#ƒ ¢&WGW&â&æ÷FTöfb#°¢66RCC ¢&WGW&âFF"ÓÓÒò&æ÷FTöfb"¢&æ÷FTöâ#°¢66Rc ¢&WGW&â'öÇ•&W77W&R#°¢66Rsc ¢&WGW&â&6öçG&öÄ6†ævR#°¢66R“# ¢&WGW&â'&öw&Ô6†ævR#°¢66R#ƒ ¢&WGW&â&6†ææVÅ&W77W&R#°¢FVfVÇC ¢&WGW&â'—F6„&VæB#°¢Ð¢Ð¢gVæ7F–öâ—57—4W‚†'—FW2’°¢–b‚'&’æ—4'&’†'—FW2’ÇÂ'—FW2æÆVæwF‚Â"ÇÂ'—FW5³ÒÓÒ#CÇÂ'—FW5¶'—FW2æÆVæwF‚ÒÒÓÒ#Cr’&WGW&âfÇ6S°¢&WGW&â'—FW2æWfW'’‚†"Â’’ÓâG—Vöb"ÓÓÒ&çVÖ&W""bbçVÖ&W"æ—4–çFVvW"†"’bb†’ÓÓÒÇÂ’ÓÓÒ'—FW2æÆVæwF‚ÒòG'VR¢"ãÒbb"Â#‚’“°¢Ð¢gVæ7F–öâFV6öFTÖ–F”WfVçG2†WfVçG2Â÷'BÂ7—6W‚ÒfÇ6R’°¢6öç7B÷WBÒµÓ°¢f÷"†6öç7BRöbWfVçG2’°¢–b‡7—6W‚bb'&’æ—4'&’†R’bbRæÆVæwF‚ÓÓÒ2bbU³ÒÓÓÒ#CbbG—VöbU³ÒÓÓÒ&çVÖ&W""bb—57—4W‚†U³%Ò’’°¢÷WBçW6‚„ö&¦V7Bæg&VW¦R‡²G—S¢'7—6W‚"Â7FGW3¢#CÂ6†ææVÃ¢ÓÂFF¢ÂFF#¢Â7—6Wƒ¢ö&¦V7Bæg&VW¦R…²ââæU³%ÕÒ’ÂF–ÖS¢U³ÒÂ÷'BÒ’“°¢6öçF–çVS°¢Ð¢–b‚'&’æ—4'&’†R’ÇÂRæÆVæwF‚ÂB’6öçF–çVS°¢6öç7B·F–ÖRÂ7FGW2ÂFFÂFF%ÒÒS°¢–b‡G—VöbF–ÖRÓÒ&çVÖ&W""ÇÂG—Vöb7FGW2ÓÒ&çVÖ&W""ÇÂG—VöbFFÓÒ&çVÖ&W""ÇÂG—VöbFF"ÓÒ&çVÖ&W""’6öçF–çVS°¢–b‡7FGW2Â#‚ÇÂ7FGW2â#3’’6öçF–çVS°¢÷WBçW6‚„ö&¦V7Bæg&VW¦R‡²G—S¢G—Töb‡7FGW2ÂFF"’Â7FGW2Â6†ææVÃ¢7FGW2bRÂFFÂFF"ÂF–ÖRÂ÷'BÒ’“°¢Ð¢&WGW&â÷WC°¢Ð¢f"Ö–F”–çWBÒ6Æ72°¢6öç7G'V7F÷"†6Æ–VçB’°¢F†—2æ6Æ–VçBÒ6Æ–VçC°¢Ð¢6Æ–VçC°¢ò¢ ¢¢6ÆÂ†æFÆW&v—F‚WfW'’ÖW76vRF&vWF6VæG2ÅTäÂ–â'&—fÂ÷&FW"ÂVçF–ÂF†R&WGW&æV@¢¢gVæ7F–öâ—26ÆÆVBâF&vWF—2´Æ–æ²Ö–F”FWf–6WÒg&öÒÇVææÖ–F”FWf–6W6†ÆöB—@¢¢f—'7B’ÂöæRöb—G2–çWB÷'G2Â÷"vÆÂvf÷"WfW'’FWf–6RâF‡&÷w2æ÷Eöf÷VæFf÷"¢¢FWf–6Rv—F‚æòÔ”D’–âÂ÷"f÷"vÆÂv&Vf÷&RÇVææÖ–F”FWf–6W6†2ÆöFVBà¢ ¢¢Ô”D’FWf–6RV–G26†ævRv†VâÅTä&W7F'G2†f7B#2’Â6òâFBöâF†B&VÖVÖ&W'2FWf–6P¢¢6†÷VÆB&VÖVÖ&W"—G2æÖRæBÆöö²—BWv–âà¢ ¢¢W†×ÆP¢¢v—BÇVææÖ–F”FWf–6W2æÆöB‚“°¢¢6öç7B–çWBÒæWrÇVæäÖ–F”–çWB†ÇVæ“°¢¢6öç7B7F÷Ò–çWBæÆ—7FVâ‚vÆÂrÂ†Ò’Óâ6öç6öÆRæÆör†ÒçG—RÂÒæ6†ææVÂÂÒæFFÂÒæFF"’“°¢¢ð¢Æ—7FVâ‡F&vWBÂ†æFÆW"Â÷F–öç2Ò·Ò’°¢6öç7B÷'BÒF†—2æ–çWE÷'B‡F&vWB“°¢6öç7BF‚ÒG·÷'BçF‡ÒöÖ–F•öWfVçG6°¢ÆWBÆ7E6W°¢ÆWBÆ7DG&÷VC°¢&WGW&âF†—2æ6Æ–VçBç&rç7V'67&–&R‡F‚Â†WfVçB’Óâ°¢–b†WfVçBçF‚ÓÒF‚ÇÂWfVçBæ÷W&F–öâÓÒfö–BÇÂ—4&F6‚†WfVçBæFF’’&WGW&ã°¢6öç7B²6WÂG&÷VBÒÂWfVçG2ÒÒWfVçBæFF°¢6öç7BÖ—76VBÒÆ7E6WÓÒfö–Bbb6WâÆ7E6W²ò6WÒÆ7E6WÒ¢°¢6öç7BæWvÇ”G&÷VBÒÆ7DG&÷VBÓÒfö–BbbG&÷VBâÆ7DG&÷VC°¢Æ7E6WÒ6W°¢Æ7DG&÷VBÒG&÷VC°¢–b†Ö—76VBâÇÂæWvÇ”G&÷VB’÷F–öç2æöävòâ‡²Ö—76VBÂG&÷VBÒ“°¢f÷"†6öç7BÖW76vRöbFV6öFTÖ–F”WfVçG2†WfVçG2Â÷'BÂ÷F–öç2ç7—6W‚ÓÓÒG'VR’’†æFÆW"†ÖW76vR“°¢Ò“°¢Ð¢ò¢ ¢¢æ÷FRÖöç2æBæ÷FRÖöfg2g&öÒF&vWFÂ2†æ÷FRÂfVÆö6—G’Âæ÷FTöâÂÖW76vR–âæ÷FRÖöà¢¢v—F‚fVÆö6—G’'&—fW22æ÷FRÖöfbâ6ÖRF&vWG2æB'VÆW22´Æ–æ²Æ—7FVçÒà¢ ¢¢W†×ÆP¢¢6öç7B7F÷Ò–çWBæöäæ÷FR†¶W—2Â†æ÷FRÂfVÆö6—G’Âöâ’Óâ°¢¢–b†öâ’Æ–v‡G2æÆ–v‡B†æ÷FRÂfVÆö6—G’“²VÇ6RÆ–v‡G2æ6ÆV"†æ÷FR“°¢¢Ò“°¢¢ð¢öäæ÷FR‡F&vWBÂ†æFÆW"Â÷F–öç2’°¢&WGW&âF†—2æÆ—7FVâ€¢F&vWBÀ¢†Ò’Óâ°¢–b†ÒçG—RÓÓÒ&æ÷FTöâ"ÇÂÒçG—RÓÓÒ&æ÷FTöfb"’†æFÆW"†ÒæFFÂÒæFF"ÂÒçG—RÓÓÒ&æ÷FTöâ"ÂÒ“°¢ÒÀ¢÷F–öç0¢“°¢Ð¢ò¢ ¢¢6öçG&öÆÆW"6†ævW2g&öÒF&vWFÂ2†6öçG&öÆÆW"ÂfÇVRÂÖW76vR–â6ÖRF&vWG2æ@¢¢'VÆW22´Æ–æ²Æ—7FVçÒà¢ ¢¢W†×ÆP¢¢6öç7B7F÷Ò–çWBæöä6öçG&öÄ6†ævR†¶W—2Â†62ÂfÇVR’Óâ°¢¢–b†62ÓÓÒ’ÖöEv†VVÂçfÇVRÒ7G&–ær‡fÇVR“°¢¢Ò“°¢¢ð¢öä6öçG&öÄ6†ævR‡F&vWBÂ†æFÆW"Â÷F–öç2’°¢&WGW&âF†—2æÆ—7FVâ€¢F&vWBÀ¢†Ò’Óâ°¢–b†ÒçG—RÓÓÒ&6öçG&öÄ6†ævR"’†æFÆW"†ÒæFFÂÒæFF"ÂÒ“°¢ÒÀ¢÷F–öç0¢“°¢Ð¢ò¢ ¢¢v†öÆR7—4W‚ÖW76vW2g&öÒF&vWFÂ2†'—FW2ÂÖW76vR–Â'—FW6'Vææ–ærg&öÒ†cFð¢¢†cvâÅTä¦ö–ç27—4W‚F†B'&—fW2–â–V6W2æBG&÷2öæR÷fW"cB´"†6÷VçFVB–à¢¢öävw2G&÷VF’â6ÖRF&vWG2æB'VÆW22´Æ–æ²Æ—7FVçÒâÅTä'V–ÆG2v—F†÷WB7—4W€¢¢–çWB6VæBæöæR†f7B3‚’à¢ ¢¢W†×ÆP¢¢v—BÇVææÖ–F”FWf–6W2æÆöB‚“°¢¢6öç7B–çWBÒæWrÇVæäÖ–F”–çWB†ÇVæ“°¢¢6öç7B7–çF‚ÒÇVææÖ–F”FWf–6W2æ—FV×2æf–æB‚†B’ÓâBææÖRçfÇVRÓÓÒtEƒrr“°¢¢6öç7B7F÷Ò–çWBæöå7—4W‚‡7–çF‚Â†'—FW2’Óâ°¢¢–b†'—FW5³ÒÓÓÒƒC2’6öç6öÆRæÆör‚u–Ö†7—4W‚ÂrÂ'—FW2æÆVæwF‚Âv'—FW2r“°¢¢Ò“°¢¢ð¢öå7—4W‚‡F&vWBÂ†æFÆW"Â÷F–öç2Ò·Ò’°¢&WGW&âF†—2æÆ—7FVâ€¢F&vWBÀ¢†Ò’Óâ°¢–b†ÒçG—RÓÓÒ'7—6W‚"bbÒç7—6W‚’†æFÆW"†Òç7—6W‚ÂÒ“°¢ÒÀ¢²ââæ÷F–öç2Â7—6Wƒ¢G'VRÐ¢“°¢Ð¢–çWE÷'B‡F&vWB’°¢–b‡F&vWBÓÓÒ&ÆÂ"’°¢6öç7BÆÂÒF†—2æ6Æ–VçBæÖ–F”FWf–6W2æ—FV×2æf–æB‚†B’ÓâBææÖRçfÇVRÓÓÒÄÅôDUd”4UôäÔR“°¢–b‚ÆÃòæ–çWE÷'B’F‡&÷ræWrTW'&÷"‚&æ÷Eöf÷VæB"Â$Ô”D’FWf–6RtÆÂr†2æò–çWB÷'C²ÆöBÇVææÖ–F”FWf–6W2f—'7B"“°¢&WGW&âÆÂæ–çWE÷'C°¢Ð¢–b‡F&vWB–ç7Fæ6VöbÖ–F”FWf–6R’°¢6öç7B÷'BÒF&vWBæ–çWE÷'C°¢–b‚÷'B’F‡&÷ræWrTW'&÷"‚&æ÷Eöf÷VæB"ÂÔ”D’FWf–6RG·F&vWBææÖRçfÇVRóòF&vWBæ–GÒ†2æò–çWB÷'FÂ²Fƒ¢F&vWBçF‚Ò“°¢&WGW&â÷'C°¢Ð¢–b‚‡F&vWB–ç7Fæ6VöbÖ–F•÷'B’ÇÂF&vWBæ—4÷WGWB’°¢F‡&÷ræWrTW'&÷"‚&–çfÆ–E÷fÇVR"ÂG·F&vWBçF‡Ò—2â÷WGWB÷'C²Ô”D’6âöæÇ’&R&V6V—fVBöââ–çWB÷'FÂ²Fƒ¢F&vWBçF‚Ò“°¢Ð¢&WGW&âF&vWC°¢Ð¢Ó° ¢òò7&2öÖöFVÂ÷vW'G’ÖÖ–F’çG0¢f"äõDUôôde4UE2Ò°¢¢À¢s¢À¢3¢"À¢S¢2À¢C¢BÀ¢c¢RÀ¢C¢bÀ¢s¢rÀ¢“¢‚À¢ƒ¢’À¢S¢À¢£¢À¢³¢"À¢ó¢2À¢Ã¢BÀ¢¢RÀ¢#²#¢`¢Ó°¢f"ô5DdUôÔ”âÒ°¢f"ô5DdUôÔ‚Ò“°¢f"dTÄô4•E•õ5DUÒƒ°¢f"dTÄô4•E•ôÔ”âÒ°¢f"dTÄô4•E•ôÔ‚Ò#s°¢f"6Æ×Ò‡bÂÖ–âÂÖ‚’ÓâÖF‚æÖ–â†Ö‚ÂÖF‚æÖ‚†Ö–âÂÖF‚ç&÷VæB‡b’’“°¢gVæ7F–öâ—4VF—F&ÆS"‡F&vWB’°¢6öç7BVÂÒF&vWC°¢–b‚VÂÇÂG—VöbVÂçFtæÖRÓÒ'7G&–ær"’&WGW&âfÇ6S°¢–b†VÂæ—46öçFVçDVF—F&ÆR’&WGW&âG'VS°¢6öç7BFrÒVÂçFtæÖRçFõWW$66R‚“°¢–b‡FrÓÓÒ%DU…D$T"ÇÂFrÓÓÒ%4TÄT5B"’&WGW&âG'VS°¢–b‡FrÓÒ$”åUB"’&WGW&âfÇ6S°¢6öç7BG—RÒ†VÂçG—Róò'FW‡B"’çFôÆ÷vW$66R‚“°¢&WGW&â²&'WGFöâ"Â&6†V6¶&÷‚"Â'&F–ò"Â'&ævR"Â&6öÆ÷""Â&f–ÆR"Â&–ÖvR"Â'&W6WB"Â'7V&Ö—B%Òæ–æ6ÇVFW2‡G—R“°¢Ð¢f"¶W”öbÒ†R’ÓâRæ¶W’æÆVæwF‚ÓÓÒòRæ¶W’çFõWW$66R‚’¢Ræ¶W“°¢f"vW'G”Ö–F’Ò6Æ72°¢6öç7G'V7F÷"‡6VæDÖ–F’’°¢F†—2ç6VæDÖ–F’Ò6VæDÖ–F“°¢6öç7B66†VGVÆW"Ò6VæDÖ–F’æ6Æ–VçBç7F÷&Rç66†VGVÆW#°¢F†—2æö7FfT6VÆÂÒæWr6VÆÂ‡66†VGVÆW"ÂB“°¢F†—2çfVÆö6—G”6VÆÂÒæWr6VÆÂ‡66†VGVÆW"Â“°¢F†—2æö7FfRÒw&—F&ÆR‡F†—2æö7FfT6VÆÂÂ7–æ2‡b’Óâfö–BF†—2æö7FfT6VÆÂçWFFR†6Æ×‡bÂô5DdUôÔ”âÂô5DdUôÔ‚’’“°¢F†—2çfVÆö6—G’Òw&—F&ÆR‡F†—2çfVÆö6—G”6VÆÂÂ7–æ2‡b’Óâfö–BF†—2çfVÆö6—G”6VÆÂçWFFR†6Æ×‡bÂdTÄô4•E•ôÔ”âÂdTÄô4•E•ôÔ‚’’“°¢Ð¢6VæDÖ–F“°¢ò¢¢F†Rö7FfRF†Ræ÷FR¶W—2Æ’ÂÓ’â—22–âF†—2ö7FfRâ6WF6Æ×2â¢ð¢ö7FfS°¢ò¢¢F†Ræ÷FRÖöâfVÆö6—G’ÂÓ#râ6WF6Æ×2â¢ð¢fVÆö6—G“°¢ö7FfT6VÆÃ°¢fVÆö6—G”6VÆÃ°¢ò¢¢†VÆBæ÷FW2'’¶W“¢7W&W76W2¶W’&WVBæB6VæG2F†R&–v‡Bæ÷FRÖöfböâ¶W—Wâ¢ð¢†VÆDæ÷FW2Òò¢õõU$Uõò¢òæWrÖ‚“°¢ò¢ ¢¢†æFÆR¶W–F÷vââ&WGW&ç2G'VRÂ†f–ær6ÆÆVB&WfVçDFVfVÇB‚–Âv†VâF†R¶W’v2æ÷FP¢¢÷"6öçG&öÂ¶W“²&WVBöb†VÆBæ÷FR¶W’—26Æ–ÖVB'WBæ÷B&WÆ–VBà¢ ¢¢W†×ÆP¢¢Fö7VÖVçBæFDWfVçDÆ—7FVæW"‚v¶W–F÷vârÂ†R’ÓâvW'G’æ†æFÆT¶W”F÷vâ†RÂ6W76–öâçV–BÂG&6²æ–B’“°¢¢ð¢†æFÆT¶W”F÷vâ†RÂ6W76–öåV–BÂG&6µV–B’°¢&WGW&âF†—2æ¶W”F÷vâ†RÂ†æ÷FRÂfVÆö6—G’Âæ÷FTöâ’ÓâF†—2ç6VæDÖ–F’ç6VæDÖ–F”æ÷FR‡6W76–öåV–BÂG&6µV–BÂæ÷FRÂfVÆö6—G’Âæ÷FTöâ’“°¢Ð¢ò¢ ¢¢†æFÆR¶W–F÷vâÂÆ––ærF†Ræ÷FR÷WBöbÔ”D’FWf–6Rw2÷WGWB÷'B&F†W"F†âöâ¢¢G&6²†f7B#B’â6ÖR¶W—2æB&WGW&âfÇVR2´Æ–æ²†æFÆT¶W”F÷vçÓ²F†Ræ÷FRÖöfböà¢¢¶W—WvöW2FòF†R6ÖR÷'Bà¢ ¢¢&Ò6†ææVÂÔ”D’6†ææVÂÂÓRâFVfVÇBà¢ ¢¢W†×ÆP¢¢v—BÇVææÖ–F”FWf–6W2æÆöB‚“°¢¢6öç7B7–çF‚ÒÇVææÖ–F”FWf–6W2æ—FV×2æf–æB‚†B’ÓâBææÖRçfÇVRÓÓÒuföÇBƒsbr“°¢¢Fö7VÖVçBæFDWfVçDÆ—7FVæW"‚v¶W–F÷vârÂ†R’Óâ7–çFƒòæ÷WGWE÷'BbbvW'G’æ†æFÆT¶W”F÷våFô÷WGWB†RÂ7–çF‚’“°¢¢ð¢†æFÆT¶W”F÷våFô÷WGWB†RÂ÷WGWBÂ6†ææVÂÒ’°¢&WGW&âF†—2æ¶W”F÷vâ†RÂ†æ÷FRÂfVÆö6—G’Âæ÷FTöâ’ÓâF†—2ç6VæDÖ–F’ç6VæDæ÷FUFô÷WGWB†÷WGWBÂæ÷FRÂfVÆö6—G’Âæ÷FTöâÂ6†ææVÂ’“°¢Ð¢¶W”F÷vâ†RÂ6VæB’°¢–b†RæÖWF¶W’ÇÂRæ7G&Ä¶W’ÇÂRæÇD¶W’ÇÂRæ—46ö×÷6–ærÇÂ—4VF—F&ÆS"†RçF&vWB’’&WGW&âfÇ6S°¢6öç7B¶W’Ò¶W”öb†R“°¢6öç7Bö7FfRÒF†—2æö7FfT6VÆÂçfÇVRóòC°¢6öç7BfVÆö6—G’ÒF†—2çfVÆö6—G”6VÆÂçfÇVRóò°¢7v—F6‚†¶W’’°¢66R%¢# ¢F†—2æö7FfT6VÆÂçWFFR„ÖF‚æÖ–â„ô5DdUôÔ‚Âö7FfR²’“°¢Rç&WfVçDFVfVÇB‚“°¢&WGW&âG'VS°¢66R%‚# ¢F†—2æö7FfT6VÆÂçWFFR„ÖF‚æÖ‚„ô5DdUôÔ”âÂö7FfRÒ’“°¢Rç&WfVçDFVfVÇB‚“°¢&WGW&âG'VS°¢66R$2# ¢F†—2çfVÆö6—G”6VÆÂçWFFR„ÖF‚æÖ–â…dTÄô4•E•ôÔ‚ÂfVÆö6—G’²dTÄô4•E•õ5DU’“°¢Rç&WfVçDFVfVÇB‚“°¢&WGW&âG'VS°¢66R%b# ¢F†—2çfVÆö6—G”6VÆÂçWFFR„ÖF‚æÖ‚…dTÄô4•E•ôÔ”âÂfVÆö6—G’ÒdTÄô4•E•õ5DU’“°¢Rç&WfVçDFVfVÇB‚“°¢&WGW&âG'VS°¢Ð¢6öç7Böfg6WBÒäõDUôôde4UE5¶¶W•Ó°¢–b†öfg6WBÓÓÒfö–B’&WGW&âfÇ6S°¢Rç&WfVçDFVfVÇB‚“°¢–b‡F†—2æ†VÆDæ÷FW2æ†2†¶W’’’&WGW&âG'VS°¢6öç7Bæ÷FRÒö7FfR¢"²öfg6WC°¢F†—2æ†VÆDæ÷FW2ç6WB†¶W’Â²&VÆV6S¢‚’Óâ6VæB†æ÷FRÂÂfÇ6R’Ò“°¢fö–B6VæB†æ÷FRÂfVÆö6—G’ÂG'VR’æ6F6‚‡v&ã"“°¢&WGW&âG'VS°¢Ð¢ò¢ ¢¢†æFÆR¶W—Wâ&WGW&ç2G'VRÂ†f–ær6ÆÆVB&WfVçDFVfVÇB‚–Âv†Vâ—B&VÆV6VB†VÆ@¢¢æ÷FRâF†Ræ÷FRÖöfbvöW2FòF†RG&6²÷"÷WGWBæB—F6‚F†Ræ÷FRÖöâvVçBFòÂWfVâ–bF†P¢¢ö7FfR÷"F†RF&vWB6†ævVBv†–ÆR—Bv2†VÆBà¢ ¢¢W†×ÆP¢¢Fö7VÖVçBæFDWfVçDÆ—7FVæW"‚v¶W—WrÂ†R’ÓâvW'G’æ†æFÆT¶W•W†R’“°¢¢ð¢†æFÆT¶W•W†R’°¢6öç7B¶W’Ò¶W”öb†R“°¢6öç7B†VÆBÒF†—2æ†VÆDæ÷FW2ævWB†¶W’“°¢–b††VÆBÓÓÒfö–B’&WGW&âfÇ6S°¢F†—2æ†VÆDæ÷FW2æFVÆWFR†¶W’“°¢Rç&WfVçDFVfVÇB‚“°¢fö–B†VÆBç&VÆV6R‚’æ6F6‚‡v&ã"“°¢&WGW&âG'VS°¢Ð¢ò¢ ¢¢6VæBæ÷FRÖöfbf÷"WfW'’†VÆBæ÷FRâ6ÆÂ—Bv†VâF†RvRÆ÷6W2fö7W2Âv†–6‚7vÆÆ÷w0¢¢F†R¶W—W2à¢ ¢¢W†×ÆP¢¢v–æF÷ræFDWfVçDÆ—7FVæW"‚v&ÇW"rÂ‚’ÓâvW'G’ç&VÆV6TÆÂ‚’“°¢¢ð¢&VÆV6TÆÂ‚’°¢6öç7B†VÆBÒ²ââçF†—2æ†VÆDæ÷FW2çfÇVW2‚•Ó°¢F†—2æ†VÆDæ÷FW2æ6ÆV"‚“°¢f÷"†6öç7B‚öb†VÆB’fö–B‚ç&VÆV6R‚’æ6F6‚‡v&ã"“°¢Ð¢ò¢¢f÷&vWB†VÆBæ÷FW2v—F†÷WB6VæF–æræ÷FRÖöfg2ÂgFW"F†R6öææV7F–öâv2&WÆ6VBâ¢ð¢&W6WD6öææV7F–öâ‚’°¢F†—2æ†VÆDæ÷FW2æ6ÆV"‚“°¢Ð¢ò¢¢&VÆV6RWfW'’†VÆBæ÷FRæBf÷&vWBF†VÒâ¢ð¢FW7G&÷’‚’°¢F†—2ç&VÆV6TÆÂ‚“°¢Ð¢Ó°¢gVæ7F–öâv&ã"†W'&÷"’°¢6öç6öÆRçv&â‚$ÇVæåvW'G”Ö–F’6VæBf–ÆVC¢"ÂW'&÷"“°¢Ð ¢òò7&2öÖöFVÂ÷ÇVv–ç2çG0¢gVæ7F–öâÇVv–åfW'6–öäÖVWG2†–ç7FÆÆVC"ÂÖ–åfW'6–öâ’°¢–b‚Ö–åfW'6–öâ’&WGW&âG'VS°¢–b‚–ç7FÆÆVC"ÇÂdU%4”ôâçFW7B†–ç7FÆÆVC"’’&WGW&âfÇ6S°¢6öç7BÒ–ç7FÆÆVC"ç7Æ—B‚"â"’æÖ„çVÖ&W"“°¢6öç7B"ÒÖ–åfW'6–öâç7Æ—B‚"â"’æÖ„çVÖ&W"“°¢f÷"†ÆWB’Ò²’ÂÖF‚æÖ‚†æÆVæwF‚Â"æÆVæwF‚“²’²²’°¢6öç7B‚Ò¶•Òóò°¢6öç7B’Ò%¶•Òóò°¢–b‡‚ÓÒ’’&WGW&â‚â“°¢Ð¢&WGW&âG'VS°¢Ð¢f"dU%4”ôâÒõåÆB²…ÂåÆB²’¢Bó°¢f"ÇVv–âÒ6Æ72W‡FVæG2æöFR°¢ÇVv–ä–C°¢æÖS°¢fW'6–öã°¢FW67&—F–öã°¢–ç7FÆÆVC°¢ff÷&—FS°¢ò¢¢G'VVöfÇ6Vv†VâÆ–6Vç6–ærÆ–W3²çVÆÆf÷"ÇVv–ç2v—F†÷WBTÆ–6Vç6–ærâ¢ð¢WF†÷&—¦VC°¢Öæ–fW7C°¢FVfVÇE&W6WEV–C°¢ò¢ ¢¢F†RÇVv–âw2f÷&ÖB2ÅTäFV6–FW2—B†6Fµ÷G—VÂf7Bsr’â&VfW"—BFò&VF–ærF†P¢¢–C¢TÖÖFRe5C2÷"Rw&W"—2wVG‚vÇF†÷Vv‚—G2–B6—2çg7C2æ÷"æRæà¢¢VæFVf–æVFVçF–ÂÆöFVBÂæBöâÅTäF†BFöW2æ÷B&W÷'B—Bà¢ ¢¢W†×ÆP¢¢6öç7BF†—&E'G’ÒÇVæçÇVv–ç2æ—FV×2æf–ÇFW"‚‡’Óâ²wg7BrÂwg7C2rÂvRuÒæ–æ6ÇVFW2‡ç6FµG—RçfÇVRóòrr’“°¢¢ð¢6FµG—S°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂF‚’°¢7WW"†6Æ–VçBÂF‚“°¢F†—2çÇVv–ä–BÒF†—2ç&÷‚'ÇVv–åö–B"“°¢F†—2ææÖRÒF†—2ç&÷‚&æÖR"“°¢F†—2çfW'6–öâÒF†—2ç&÷‚'fW'6–öâ"“°¢F†—2æFW67&—F–öâÒF†—2ç&÷‚&FW67&—F–öâ"“°¢F†—2æ–ç7FÆÆVBÒF†—2ç&÷‚&–ç7FÆÆVB"“°¢F†—2æff÷&—FRÒF†—2ç&÷‚&ff÷&—FR"“°¢F†—2æWF†÷&—¦VBÒF†—2ç&÷‚&WF†÷&—¦VB"“°¢F†—2æÖæ–fW7BÒF†—2ç&÷‚&Öæ–fW7B"“°¢F†—2æFVfVÇE&W6WEV–BÒF†—2ç&÷‚&FVfVÇE÷&W6WE÷V–B"“°¢F†—2ç6FµG—RÒF†—2ç&÷‚'6Fµ÷G—R"“°¢Ð¢vWBÖçVf7GW&W"‚’°¢&WGW&âF†—2æÖæ–fW7BçfÇVSòæÖçVf7GW&W#°¢Ð¢ò¢ ¢¢v†WF†W"—B—2–ç7FÆÆVBBÖ–åfW'6–öæ÷"ÆFW"Â2ÅTä6†V6·2âFBöâw0¢¢&WV—&W5÷ÇVv–ç6†f7BC‚’â&VG2F†RÆöFVB´Æ–æ²–ç7FÆÆVGÒæB´Æ–æ²fW'6–öçÒà¢ ¢¢W†×ÆP¢¢6öç7Bö²ÒÇVæçÇVv–ç2æ'”–B‚v6öÒæWfVçFf–VÆBçg7C2æ6ÆW‚r“òæ—4DÆV7B‚sãBã2r’óòfÇ6S°¢¢ð¢—4DÆV7B†Ö–åfW'6–öâ’°¢&WGW&âF†—2æ–ç7FÆÆVBçfÇVRÓÓÒG'VRbbÇVv–åfW'6–öäÖVWG2‡F†—2çfW'6–öâçfÇVRÂÖ–åfW'6–öâ“°¢Ð¢vWB6FVv÷&–W2‚’°¢&WGW&âF†—2æÖæ–fW7BçfÇVSòæ6FVv÷&–W2óòµÓ°¢Ð¢Ó°¢f"ÇVv–ç2Ò6Æ72W‡FVæG26öÆÆV7F–öâ°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçB’°¢7WW"†6Æ–VçBÂ"÷ÇVv–ç2"Â‡’ÓâæWrÇVv–â†6Æ–VçBÂ’Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢Ð¢ò¢¢66RÖ–ç6Vç6—F—fRÖF6‚öâæÖRÂ6†÷'BæÖW2ÂÖçVf7GW&W"÷"–Bâ¢ð¢f–æB‡VW'’’°¢6öç7BÒVW'’çFôÆ÷vW$66R‚“°¢&WGW&âF†—2æ—FV×2æf–ÇFW"‚‡’Óâ°¢6öç7BÒÒæÖæ–fW7BçfÇVS°¢&WGW&â‡ææÖRçfÇVRóò""’çFôÆ÷vW$66R‚’æ–æ6ÇVFW2‡’ÇÂæ–BçFôÆ÷vW$66R‚’æ–æ6ÇVFW2‡’ÇÂ†ÓòæÖçVf7GW&W"óò""’çFôÆ÷vW$66R‚’æ–æ6ÇVFW2‡’ÇÂ†Óòç6†÷'EöæÖW2óòµÒ’ç6öÖR‚‡2’Óâ2çFôÆ÷vW$66R‚’æ–æ6ÇVFW2‡’“°¢Ò“°¢Ð¢'”6FVv÷'’†6FVv÷'’’°¢&WGW&âF†—2æ—FV×2æf–ÇFW"‚‡’Óâæ6FVv÷&–W2æ–æ6ÇVFW2†6FVv÷'’’“°¢Ð¢ò¢ ¢¢F†R&WV—&VÖVçG6F†RÆöFVB6FÆörFöW2æ÷BÖVWBÂ2ÅTäFV6–FW2†f7BC‚“¢æöæRöb¢¢&WV—&VÖVçBw2ÇVv–åö–F—2–ç7FÆÆVBB—G2Ö–å÷fW'6–öæ÷"ÆFW"â72âFBöâw0¢¢´Æ–æ²FDöâç&WV—&W5ÇVv–ç7Ó²v—F‚&Æö6¶–ætöæÇ–ÂF†RöæW2æ÷BÖ&¶VB÷F–öæÆÂv†–6€¢¢&Rv†B¶VW2ÅTäg&öÒ÷Væ–ær—BâÆöBF†R6FÆörf—'7Bà¢ ¢¢W†×ÆP¢¢v—BÇVæçÇVv–ç2æÆöB‚“°¢¢6öç7BÖRÒÇVææwV’æFDöç2æ'”–B‚v6öÒæWfVçFf–VÆBæ6Æ–æw’ÖW‚ÖFFöâr“°¢¢f÷"†6öç7B"öbÇVæçÇVv–ç2çVæÖWE&WV—&VÖVçG2†ÖSòç&WV—&W5ÇVv–ç2çfÇVRóòµÒ’’°¢¢6öç6öÆRçv&â†æVVG2G·"ææÖWÒG·"æÖ–å÷fW'6–öâòG·"æÖ–å÷fW'6–öçÖ¢rwÖ“°¢¢Ð¢¢ð¢VæÖWE&WV—&VÖVçG2‡&WV—&VÖVçG2Â÷F–öç2Ò·Ò’°¢&WGW&â&WV—&VÖVçG2æf–ÇFW"€¢‡"’Óâ†÷F–öç2æ&Æö6¶–ætöæÇ’bb"æ÷F–öæÂ’bb"çÇVv–åö–Bç6öÖR‚†–B’ÓâF†—2æ'”–B†–B“òæ—4DÆV7B‡"æÖ–å÷fW'6–öâ’ÓÓÒG'VR¢“°¢Ð¢ò¢¢ÆÂ6FVv÷&–W2–âF†R6FÆörÂ6÷'FVBâ¢ð¢vWB6FVv÷&–W2‚’°¢6öç7B6WBÒò¢õõU$Uõò¢òæWr6WB‚“°¢f÷"†6öç7BöbF†—2æ—FV×2’f÷"†6öç7B2öbæ6FVv÷&–W2’6WBæFB†2“°¢&WGW&â²ââç6WEÒç6÷'B‚“°¢Ð¢ò¢ ¢¢6²ÅTäf÷"F†R–ç7FÆÆVBÇVv–ç2ÖF6†–ær6V&6‚Â6FVv÷&–W2æBff÷&—FW2Â6÷'FVB'¢¢æÖR†f7B#r’âv—F‚–ç6W'EG—VÂöæÇ’F†÷6RÅTäw2ÇVv–ç2'&÷w6W"öffW'2f÷"F†B6Æ÷C ¢¢â–ç7G'VÖVçB6Æ÷BF¶W2–ç7G'VÖVçG2ÂâVffV7B6Æ÷BVffV7G2ÂæBv—F‚6†ææVÅV–FöæÇ¢¢ÇVv–ç2F†B'Vâ–âF†R6†ææVÂw2f÷&ÖBâÅTäÆ–W2F†R'VÆW3²F†R6FÆöræVVBæ÷B&P¢¢ÆöFVBâÅTäv—F†÷WBF†RVW'’&V¦V7G2v—F‚ÇVæåVç7W÷'FVFà¢ ¢¢W†×ÆP¢¢6öç7BW2Òv—BÇVæçÇVv–ç2çVW'’‡²6FVv÷&–W3¢²tUuÒÂ6V&6ƒ¢wVÇFV2rÒ“°¢¢6öç7B–ç7G'VÖVçG2Òv—BÇVæçÇVv–ç2çVW'’‡²–ç6W'EG—S¢v–ç7G'VÖVçBrÒ“°¢¢v—BG&6²æVffV7G2æ'”–B‚vVffV7Eór’ç6WEÇVv–â†W5³ÒçÇVv–ä–B“°¢¢ð¢7–æ2VW'’†÷F–öç2Ò·Ò’°¢6öç7B–ÆöBÒ·Ó°¢–b†÷F–öç2ç6V&6‚ÓÒfö–B’–ÆöE²'6V&6‚%ÒÒ÷F–öç2ç6V&6ƒ°¢–b†÷F–öç2æ6FVv÷&–W2ÓÒfö–B’–ÆöE²&6FVv÷&–W2%ÒÒ²ââæ÷F–öç2æ6FVv÷&–W5Ó°¢–b†÷F–öç2æff÷&—FW4öæÇ’ÓÒfö–B’–ÆöE²&ff÷&—FR%ÒÒ÷F–öç2æff÷&—FW4öæÇ“°¢–b†÷F–öç2æ–ç6W'EG—RÓÒfö–B’–ÆöE²&–ç6W'E÷G—R%ÒÒ÷F–öç2æ–ç6W'EG—S°¢–b†÷F–öç2ç6W76–öåV–BÓÒfö–B’–ÆöE²'6W76–öå÷V–B%ÒÒ÷F–öç2ç6W76–öåV–C°¢–b†÷F–öç2æ6†ææVÅV–BÓÒfö–B’–ÆöE²&6†ææVÅ÷V–B%ÒÒ÷F–öç2æ6†ææVÅV–C°¢–b†÷F–öç2æÆ–Ö—BÓÒfö–B’–ÆöE²&Æ–Ö—B%ÒÒ÷F–öç2æÆ–Ö—C°¢ÆWB&WÇ“°¢G'’°¢&WÇ’Òv—BF†—2æ6Æ–VçBç&rç÷7B‚"÷ÇVv–ç2÷VW'’"Â–ÆöB“°¢Ò6F6‚†W'"’°¢–b†W'"–ç7Fæ6VöbTW'&÷"bbW'"æ6öFRÓÓÒ'V7'bæ–çfÆ–Eöö&¦V7B"’F‡&÷ræWrVç7W÷'FVB‚&ÇVæçÇVv–ç2çVW'“¢F†—2ÅTä†2æò÷ÇVv–ç2÷VW'“²—BæVVG2æWvW"ÅTäâ"“°¢F‡&÷rW'#°¢Ð¢&WGW&â‡&WÇ“òçÇVv–ç2óòµÒ’æÖ‚‡’Óâ‡°¢ÇVv–ä–C¢7G&–ær‡²'ÇVv–åö–B%Òóò""’À¢æÖS¢7G&–ær‡²&æÖR%Òóò""’À¢ÖçVf7GW&W#¢7G&–ær‡²&ÖçVf7GW&W"%Òóò""’À¢6FVv÷&–W3¢'&’æ—4'&’‡²&6FVv÷&–W2%Ò’ò²&6FVv÷&–W2%ÒæÖ…7G&–ær’¢µÒÀ¢ff÷&—FS¢²&ff÷&—FR%ÒÓÓÒG'VP¢Ò’“°¢Ð¢ò¢¢6²F†RVæv–æRFò&W66â–ç7FÆÆVBÇVv–ç2â¢ð¢&W66â‚’°¢&WGW&âF†—2æ6Æ–VçBç&rç÷7B‚"÷ÇVv–ç2÷&W66â"“°¢Ð¢Ó° ¢òò7&2öÖöFVÂ÷&W6WG2çG0¢f"E$4µõ$U4UEô4DTtõ$”U2Ò²$VF–ò"Â$–ç7G'VÖVçB"Â$'W2"Â$×VÇF’ÕG&6²%Ó°¢f"Duôu$õUõt•EôÕ2Ò6S3°¢f"„”DDTåõE$4µõDu2Òò¢õõU$Uõò¢òæWr6WB…²ââåE$4µõ$U4UEô4DTtõ$”U2Â$ÆÂ%Ò“°¢f"&W6WG2Ò6Æ72W‡FVæG2æöFR°¢–ç7G'VÖVçDÆ—7C°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçB’°¢7WW"†6Æ–VçBÂ"÷&W6WG2"“°¢Ð¢ò¢ ¢¢VW'’F†R&W6WBFF&6R†f7B“‚’â6öÇVÖæ"öâF†Rv—&S²&÷w2†W&Râ6V&6‚æBFw0¢¢6öÖ&–æS¢&÷r×W7BÖF6‚&÷F‚†f7B#’à¢ ¢¢W†×ÆP¢¢6öç7B&÷w2Òv—BÇVæç&W6WG2çVW'’‡²ÇVv–ä–C¢wVVF–õ÷’rÂ6V&6ƒ¢tUrÒ“°¢¢&÷w5³ÓòçV–C²&÷w5³ÓòææÖS²&÷w5³Óòæf7F÷'“°¢¢6öç7B6ÆVâÒv—BÇVæç&W6WG2çVW'’‡²ÇVv–ä–BÂFw3¢²t6ÆVârÂt¦§¢uÒÂv—F…Fw3¢G'VRÒ“°¢¢6ÆVå³ÓòçFw3²òò²t6ÆVârÂt¦§¢rÂââåÐ¢¢ð¢7–æ2VW'’†÷F–öç2Ò·Ò’°¢6öç7B–ÆöBÒ·Ó°¢–b†÷F–öç2çÇVv–ä–BÓÒfö–B’–ÆöE²'ÇVv–åö–B%ÒÒ÷F–öç2çÇVv–ä–C°¢–b†÷F–öç2æFWf–6UG—T–BÓÒfö–B’–ÆöE²&FWf–6U÷G—Uö–B%ÒÒ÷F–öç2æFWf–6UG—T–C°¢–b†÷F–öç2ç6V&6‚ÓÒfö–B’–ÆöE²'6V&6‚%ÒÒ÷F–öç2ç6V&6ƒ°¢–b†÷F–öç2çFw2ÓÒfö–B’–ÆöE²'Fr%ÒÒG—Vöb÷F–öç2çFw2ÓÓÒ'7G&–ær"ò÷F–öç2çFw2¢²ââæ÷F–öç2çFw5Ó°¢–b†÷F–öç2æÖF6„ç•FrÓÒfö–B’–ÆöE²'Væ–öâ%ÒÒ÷F–öç2æÖF6„ç•Fs°¢–b†÷F–öç2çv—F…Fw2’–ÆöE²'Fw2%ÒÒG'VS°¢–b†÷F–öç2æff÷&—FRÓÒfö–B’–ÆöE²&ff÷&—FR%ÒÒ÷F–öç2æff÷&—FS°¢–b†÷F–öç2æÆ–Ö—BÓÒfö–B’–ÆöE²&Æ–Ö—B%ÒÒ÷F–öç2æÆ–Ö—C°¢–b†÷F–öç2æ–æ6ÇVFT–ç7G'VÖVçE&W6WG2ÓÒfö–B’–ÆöE²&–æ6ÇVFUö–ç7G'VÖVçE÷&W6WG2%ÒÒ÷F–öç2æ–æ6ÇVFT–ç7G'VÖVçE&W6WG3°¢6öç7B&WÇ’Òv—BF†—2ç÷7B‚'VW'’"Â–ÆöB“°¢6öç7B&÷w2Ò&÷w4g&öÒ‡&WÇ“òç&W7VÇG2“°¢–b‡&÷w2ç6öÖR‚‡"’Óâ"æ—4–ç7G'VÖVçE&W6WB’’v—BF†—2ææÖUÇVv–ç2‡&÷w2“°¢–b†÷F–öç2çv—F„FW67&—F–öç2bb&÷w2æÆVæwF‚’v—BF†—2æFW67&–&U&÷w2‡&÷w2Â÷F–öç2“°¢&WGW&â&÷w3°¢Ð¢ò¢ ¢¢f–ÆÂV6‚&÷rw2FW67&—F–öæg&öÒ—G2&W6WBæöFR†f7BsR“¢F†RVW'’FöW2æ÷@¢¢&WGW&â—BÂ6ò&VBV6‚÷væW"w2&W6WG6föÆFW"öæ6RÂFW67&—F–öâöæÇ’à¢¢ð¢7–æ2FW67&–&U&÷w2‡&÷w2Â÷F–öç2’°¢6öç7B÷væW'2Òò¢õõU$Uõò¢òæWrÖ‚“°¢f÷"†6öç7B&÷röb&÷w2’°¢6öç7B÷væW"Ò&W6WD÷væW"‡&÷rÂ÷F–öç2çÇVv–ä–BÂ÷F–öç2æFWf–6UG—T–B“°¢÷væW'2ç6WB†÷væW"Â²ââæ÷væW'2ævWB†÷væW"’óòµÒÂ&÷uÒ“°¢Ð¢v—B&öÖ—6RæÆÂ€¢²ââæ÷væW'5ÒæÖ†7–æ2…¶÷væW"ÂÆ—7EÒ’Óâ°¢6öç7B&WÇ’Òv—BF†—2çv—&RævWB†G¶÷væW'Ò÷&W6WG6Â²6†–ÆG&Vã¢G'VRÂÆWfVÇ3¢"Â&÷W'F–W3¢G'VRÂ6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÂ&÷f–ÇFW#¢²&FW67&—F–öâ%ÒÒ“°¢6öç7B'•V–BÒò¢õõU$Uõò¢òæWrÖ‚“°¢f÷"†6öç7B6†–ÆBöb&WÇ“òæ6†–ÆG&VâóòµÒ’–b†6†–ÆBçF‚’'•V–Bç6WB†6†–ÆBçF‚ç6Æ–6R†6†–ÆBçF‚æÆ7D–æFW„öb‚"ò"’²’Â6†–ÆBç&÷W'F–W3òå²&FW67&—F–öâ%Ò“°¢f÷"†6öç7B&÷röbÆ—7B’°¢6öç7BFW‡BÒ'•V–BævWB‡&÷rçV–B“°¢&÷ræFW67&—F–öâÒG—VöbFW‡BÓÓÒ'7G&–ær"òFW‡B¢"#°¢Ð¢Ò¢“°¢Ð¢ò¢ ¢¢Ö&²&W6WBff÷&—FRÂ÷"æ÷B†f7BsR“¢w&—FRöb—G2ff÷&—FVÂv†–6‚ÅTä¶VW0¢¢W"÷væW"âÇVv–âw2&W6WB—2VæFW"—G2ÇVv–ã¢72ÇVv–ä–F‡F†RöæR–÷RVW&–V@¢¢v—F‚’Â÷"&÷rF†B6'&–W2öæR†â–ç7G'VÖVçB&W6WB–âG&6²VW'’’âç—F†–ærVÇ6R—0¢¢F¶Vâ2G&6²&W6WBâ&÷r76VB–â†2—G2ff÷&—FVWFFVBöæ6RÅTä66WG2à¢ ¢¢W†×ÆP¢¢6öç7B·&÷uÒÒv—BÇVæç&W6WG2çVW'’‡²ÇVv–ä–C¢wVVF–õ÷’rÂ6V&6ƒ¢ufö6ÂrÒ“°¢¢v—BÇVæç&W6WG2ç6WDff÷&—FR‡&÷rÂG'VRÂ²ÇVv–ä–C¢wVVF–õ÷’rÒ“°¢¢6öç7B·G&6µÒÒv—BÇVæç&W6WG2çVW'’‡²FWf–6UG—T–C¢wG&6²rÂ6V&6ƒ¢t&72&–rrÒ“°¢¢v—BÇVæç&W6WG2ç6WDff÷&—FR‡G&6²ÂG'VR“°¢¢ð¢7–æ26WDff÷&—FR‡&W6WBÂff÷&—FRÂ÷F–öç2Ò·Ò’°¢6öç7B&÷rÒG—Vöb&W6WBÓÓÒ'7G&–ær"ò²V–C¢&W6WBÒ¢&W6WC°¢6öç7B÷væW"Ò&W6WD÷væW"‡&÷rÂ÷F–öç2çÇVv–ä–BÂ÷F–öç2æFWf–6UG—T–B“°¢v—BF†—2çv—&Rç6WB†G¶÷væW'Ò÷&W6WG2òG·&÷rçV–GÒöff÷&—FVÂff÷&—FR“°¢–b‡G—Vöb&W6WBÓÒ'7G&–ær"’&W6WBæff÷&—FRÒff÷&—FS°¢Ð¢ò¢ ¢¢F†RÇVv–ç2G&6²&W6WBW6W2Â2ÅTäw2&W6WB'&÷w6W"6†V6·2F†VÒ&Vf÷&RÇ––æp¢¢öæR†f7Bsb“¢&VBg&öÒF†R&W6WBw26¶vRÂ÷v÷&·76R÷6W76–öç2óÇV–Cæâ&W6öÇfW2Fð¢¢VæFVf–æVFv†VâÅTä&W÷'G2æòÆ—7B†æ÷BG&6²&W6WBÂ÷"âöÆFW"ÅTä“¢F†BÖVç0¢¢Væ¶æ÷vâÂæ÷B&æòÇVv–ç2"à¢ ¢¢W†×ÆP¢¢6öç7BæVVG2Òv—BÇVæç&W6WG2çG&6µ&W6WEÇVv–ç2‡&÷r“°¢¢6öç7BÖ—76–ærÒæVVG3òæf–ÇFW"‚‡’ÓâÇVæçÇVv–ç2æ'”–B‡çÇVv–ä–B“òæ–ç7FÆÆVBçfÇVR’óòµÓ°¢¢ð¢7–æ2G&6µ&W6WEÇVv–ç2‡&W6WB’°¢6öç7BV–BÒG—Vöb&W6WBÓÓÒ'7G&–ær"ò&W6WB¢&W6WBçV–C°¢6öç7B&WÇ’Òv—BF†—2çv—&RævWB†÷v÷&·76R÷6W76–öç2òG·V–GÖÂ²&÷W'F–W3¢G'VRÂ6†–ÆG&Vã¢fÇ6RÂ6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÂ&÷f–ÇFW#¢²'ÇVv–ç2%ÒÒ“°¢ÆWB&rÒ&WÇ“òç&÷W'F–W3òå²'ÇVv–ç2%Ó°¢–b‡G—Vöb&rÓÓÒ'7G&–ær"’°¢G'’°¢&rÒ¥4ôâç'6R‡&r“°¢Ò6F6‚°¢&WGW&âfö–B°¢Ð¢Ð¢–b‚'&’æ—4'&’‡&r’’&WGW&âfö–B°¢&WGW&â&ræf–ÇFW"‚†R’ÓâG—VöbSòçÇVv–åö–BÓÓÒ'7G&–ær"bbRçÇVv–åö–BÓÒ""’æÖ‚†R’Óâ‡²ÇVv–ä–C¢RçÇVv–åö–BÂæÖS¢G—VöbRææÖRÓÓÒ'7G&–ær"òRææÖR¢""Ò’“°¢Ð¢ò¢¢v—fRV6‚–ç7G'VÖVçB&W6WB—G2ÇVv–âÂ'’F†R&W6WBföÆFW"F†B†öÆG2—B†f7B3"’â¢ð¢7–æ2æÖUÇVv–ç2‡&÷w2’°¢6öç7B6÷W&6W2Òv—BF†—2æ–ç7G'VÖVçG2‚“°¢f÷"†6öç7B&÷röb&÷w2’°¢–b‚&÷ræ—4–ç7G'VÖVçE&W6WB’6öçF–çVS°¢ÆWB&W7C°¢f÷"†6öç7B6÷W&6Röb6÷W&6W2’°¢f÷"†6öç7B&ö÷Böb6÷W&6Rç&ö÷G2’°¢6öç7B–ç6–FRÒ&÷rçF‚ÓÓÒ&ö÷BÇÂ&÷rçF‚ç7F'G5v—F‚†G·&ö÷GÒö“°¢–b†–ç6–FRbb&ö÷BæÆVæwF‚â†&W7CòæÆVæwF‚óòÓ’’&W7BÒ²6÷W&6RÂÆVæwFƒ¢&ö÷BæÆVæwF‚Ó°¢Ð¢Ð¢–b†&W7B’°¢&÷rçÇVv–ä–BÒ&W7Bç6÷W&6RçÇVv–ä–C°¢&÷rçÇVv–äæÖRÒ&W7Bç6÷W&6RææÖS°¢Ð¢Ð¢Ð¢ò¢ ¢¢F†R–ç7FÆÆVB–ç7G'VÖVçG2v—F‚F†V—"&W6WBföÆFW'2Â&VBöæ6RæB¶WC¢ÅTäw2÷và¢¢'&÷w6W"6·2f÷"F†R6ÖRÆ—7Bâ´Æ–æ²f÷&vWD–ç7G'VÖVçG7Ò&VG2—Bv–âæW‡BF–ÖRà¢¢ð¢–ç7G'VÖVçG2‚’°¢–b‚F†—2æ–ç7G'VÖVçDÆ—7B’°¢6öç7B&VF–ærÒ†7–æ2‚’Óâ°¢6öç7BÇVv–ç2Òv—BF†—2æ6Æ–VçBçÇVv–ç2çVW'’‡²–ç6W'EG—S¢&–ç7G'VÖVçB"Ò’æ6F6‚‚‚’ÓâµÒ“°¢&WGW&â&öÖ—6RæÆÂ€¢ÇVv–ç2æf–ÇFW"‚‡’ÓâFG&W76&ÆR‡çÇVv–ä–B’’æÖ†7–æ2‡’Óâ°¢6öç7BæöFRÒv—Bv—F†–â‡F†—2çv—&RævWB†÷&W6WG2÷ÇVv–ç2òG·çÇVv–ä–GÖÂ²&÷W'F–W3¢G'VRÂ6†–ÆG&Vã¢fÇ6RÂ6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÂ&÷f–ÇFW#¢²&f7F÷'•÷&ö÷B"Â'W6W%÷&ö÷B%ÒÒ’ÂçVÆÂ“°¢6öç7B&ö÷G2Ò¶æöFSòç&÷W'F–W3òå²&f7F÷'•÷&ö÷B%ÒÂæöFSòç&÷W'F–W3òå²'W6W%÷&ö÷B%ÕÒæf–ÇFW"‚‡"’ÓâG—Vöb"ÓÓÒ'7G&–ær"bb"ÓÒ""’æÖ‚‡"’Óâ"ç&WÆ6R‚õÂò²BòÂ""’“°¢&WGW&â²ÇVv–ä–C¢çÇVv–ä–BÂæÖS¢ææÖRÂ&ö÷G2Ó°¢Ò¢“°¢Ò’‚“°¢&VF–æræ6F6‚‚‚’ÓâF†—2æ–ç7G'VÖVçDÆ—7BÒfö–B“°¢F†—2æ–ç7G'VÖVçDÆ—7BÒ&VF–æs°¢Ð¢&WGW&âF†—2æ–ç7G'VÖVçDÆ—7C°¢Ð¢ò¢¢&VBF†R–ç7FÆÆVB–ç7G'VÖVçG2v–âöâF†RæW‡BVW'’Âf÷"W†×ÆRgFW"öæRv2–ç7FÆÆVBâ¢ð¢f÷&vWD–ç7G'VÖVçG2‚’°¢F†—2æ–ç7G'VÖVçDÆ—7BÒfö–B°¢Ð¢ò¢ ¢¢F†RÇVv–âw2&W6WBæÖRW†7FÇ’æÖV†66RÖ–ç6Vç6—F—fR’Â÷"VæFVf–æVFâv†VâF†P¢¢Æ–'&'’†öÆG2W6W"&W6WBæBf7F÷'’&W6WBöbF†R6ÖRæÖRÂF†RW6W"öæRv–ç2À¢¢ÖF6†–ærv†BÅTäw2&W6WB'&÷w6W"÷Vç2à¢ ¢¢W†×ÆP¢¢6öç7B&W6WBÒv—BÇVæç&W6WG2æf–æB‚wVVF–õ÷’rÂsBÔ&æBUr“°¢¢&W6WCòçV–C°¢¢ð¢7–æ2f–æB‡ÇVv–ä–BÂæÖR’°¢6öç7B&÷w2Òv—BF†—2çVW'’‡²ÇVv–ä–BÂ6V&6ƒ¢æÖRÒ“°¢6öç7BÒæÖRçG&–Ò‚’çFôÆ÷vW$66R‚“°¢6öç7BæÖVBÒ&÷w2æf–ÇFW"‚‡"’Óâ"ææÖRçG&–Ò‚’çFôÆ÷vW$66R‚’ÓÓÒ“°¢&WGW&âæÖVBæf–æB‚‡"’Óâ"æf7F÷'’’óòæÖVE³Ó°¢Ð¢ò¢ ¢¢F†RÇVv–âw2Frw&÷W2Â–âÅTäw2÷&FW"†f7B#’âV×G’f÷"ÇVv–âv†÷6R&W6WG0¢¢&Ræ÷BFvvVBà¢ ¢¢W†×ÆP¢¢6öç7Bw&÷W2Òv—BÇVæç&W6WG2çFtw&÷W2‚wVVF–õ÷&F—6UöwV—F%÷7GVF–òr“°¢¢w&÷W2æÖ‚†r’ÓârææÖR“²òò²uE•RrÂttTå$RrÂtDU45$•D”ôâuÐ¢¢ð¢7–æ2Ftw&÷W2‡ÇVv–ä–B’°¢&WGW&âF†—2æw&÷W4B†÷&W6WG2÷ÇVv–ç2òG·ÇVv–ä–GÒö6FVv÷&–W6“°¢Ð¢ò¢ ¢¢F†RFrw&÷W2ÅTäw2G&6²&W6WB'&÷w6W"6†÷w3¢F†RG&6²&W6WG2r÷vâw&÷W2æBWfW'¢¢–ç7FÆÆVB–ç7G'VÖVçBÇVv–âw2ÂÖW&vVB'’w&÷WæÖRÂv—F†÷WBF†R6FVv÷'’Fw2†VF–öÀ¢¢–ç7G'VÖVçFÂ'W6Â×VÇF’ÕG&6¶’Âv†–6‚´Æ–æ²E$4µõ$U4UEô4DTtõ$”U7ÒÆ—7G2†f7B3"’à¢ ¢¢W†×ÆP¢¢6öç7Bw&÷W2Òv—BÇVæç&W6WG2çG&6µFtw&÷W2‚“°¢¢w&÷W2æÖ‚†r’ÓârææÖR“²òò²ttTå$RrÂuE•RrÂââåÐ¢¢ð¢7–æ2G&6µFtw&÷W2‚’°¢6öç7B–ç7G'VÖVçG2Òv—BF†—2æ–ç7G'VÖVçG2‚“°¢6öç7B6÷W&6W2Ò¶÷&W6WG2öFWf–6W2÷G&6²ö6FVv÷&–W6Âââæ–ç7G'VÖVçG2æÖ‚‡’Óâ÷&W6WG2÷ÇVv–ç2òG·çÇVv–ä–GÒö6FVv÷&–W6•Ó°¢6öç7BÆÂÒ†v—B&öÖ—6RæÆÂ‡6÷W&6W2æÖ‚‡F‚’Óâv—F†–â‡F†—2æw&÷W4B‡F‚’ÂµÒ’’’’æfÆB‚“°¢6öç7B'”æÖRÒò¢õõU$Uõò¢òæWrÖ‚“°¢f÷"†6öç7Bw&÷WöbÆÂ’°¢6öç7BFw2Òw&÷WçFw2æf–ÇFW"‚‡B’Óâ„”DDTåõE$4µõDu2æ†2‡B’“°¢6öç7B6VVâÒ'”æÖRævWB†w&÷WææÖR“°¢–b‡6VVâ’6VVâçFw2çW6‚‚ââçFw2æf–ÇFW"‚‡B’Óâ6VVâçFw2æ–æ6ÇVFW2‡B’’“°¢VÇ6R'”æÖRç6WB†w&÷WææÖRÂ²ââæw&÷WÂFw3¢²ââææWr6WB‡Fw2•ÒÒ“°¢Ð¢&WGW&â²ââæ'”æÖRçfÇVW2‚•Òæf–ÇFW"‚†r’ÓârçFw2æÆVæwF‚â“°¢Ð¢7–æ2w&÷W4B‡F‚’°¢6öç7BG&VRÒv—BF†—2çv—&RævWB‡F‚Â²&V7W'6—fS¢G'VRÂ6†–ÆG&Vã¢G'VRÂ&÷W'F–W3¢G'VRÂ6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢6öç7Bw&÷W2ÒµÓ°¢f÷"†6öç7B6FVv÷'’öbG&VSòæ6†–ÆG&VâóòµÒ’°¢6öç7B7V'2Ò6FVv÷'’æ6†–ÆG&Vãòæf–æB‚†2’Óâ2çF‚ÓÓÒ'7V%ö6FVv÷&–W2"“°¢f÷"†6öç7B7V"öb7V'3òæ6†–ÆG&VâóòµÒ’°¢6öç7BFtföÆFW"Ò7V"æ6†–ÆG&Vãòæf–æB‚†2’Óâ2çF‚ÓÓÒ'Fw2"“°¢w&÷W2çW6‚‡°¢V–C¢7G&–ær‡7V"ç&÷W'F–W3òå²'V–B%Òóò7V"çF‚óò""’À¢æÖS¢7G&–ær‡7V"ç&÷W'F–W3òå²&æÖR%Òóò""’À¢6FVv÷'“¢7G&–ær†6FVv÷'’ç&÷W'F–W3òå²&æÖR%Òóò""’À¢6FVv÷'•V–C¢7G&–ær†6FVv÷'’ç&÷W'F–W3òå²'V–B%Òóò6FVv÷'’çF‚óò""’À¢Fw3¢‡FtföÆFW#òæ6†–ÆG&VâóòµÒ’æÖ‚‡B’ÓâBç&÷W'F–W3òå²'Fr%Ò’æf–ÇFW"‚‡B’ÓâG—VöbBÓÓÒ'7G&–ær"bbBÓÒ""¢Ò“°¢Ð¢Ð¢&WGW&âw&÷W3°¢Ð¢ò¢ ¢¢&W6WG2T76—7FçB&V6öÖÖVæG2f÷"g&VRFW‡BÂ&W7Bf—'7BÂf—fRBÖ÷7B†f7B#’âæVVG0¢¢T76—7FçB6öææV7FVBFòÅTä‡´Æ–æ²76—7FçBæVæ&ÆVGÒ’ÂæBâ–ç7Fæ6RöbF†RÇVv–à¢¢7&VFVB6–æ6R—B6öææV7FVBÂv†–6‚—2v†VâÅTä'V–ÆG2F†RÇVv–âw26V&6‚–æFW‚â÷F†W'v—6P¢¢F†—2&V¦V7G2v—F‚F†RVæv–æRw26öFS¢VçVæ¶æ÷væ†æò76—7FçB’À¢¢76—7FçBç&W6WE÷6V&6…öæ÷Eö–æ—F–Æ—¦VEöW'&÷&†æò–æFW‚–WB’Â÷ ¢¢76—7FçBæ–çWEö6Æ76–f–W%÷&V¦V7FVF‡FW‡BF†R76—7FçBv–ÆÂæ÷B6V&6‚öâ’âV×G’FW‡@¢¢&W6öÇfW2FòµÖv—F†÷WB6¶–ærà¢ ¢¢W†×ÆP¢¢6öç7B&V72Òv—BÇVæç&W6WG2ç&V6öÖÖVæB‚wVVF–õ÷&F—6UöwV—F%÷7GVF–òrÂwv&Ò¦§¢6ÆVâr“°¢¢v—B6Æ÷BæÆöE&W6WB‡&V75³ÒçV–B“°¢¢ð¢7–æ2&V6öÖÖVæB‡ÇVv–ä–BÂFW‡B’°¢–b‡FW‡BçG&–Ò‚’ÓÓÒ""’&WGW&âµÓ°¢6öç7B&WÇ’Òv—BF†—2ç÷7B‚'&W6WE÷&V6öÖÖVæFF–öç2"Â²ÇVv–åö–C¢ÇVv–ä–BÂVW'“¢FW‡BÒ“°¢6öç7B&W7VÇG2Ò'&’æ—4'&’‡&WÇ“òç&W7VÇG2’ò&WÇ’ç&W7VÇG2¢µÓ°¢&WGW&â&W7VÇG2æf–ÇFW"‚‡"’ÓâG—Vöb%²'&W6WE÷WV–B%ÒÓÓÒ'7G&–ær"bb%²'&W6WE÷WV–B%ÒÓÒ""’æÖ‚‡"’Óâ°¢6öç7B&V2Ò²V–C¢7G&–ær‡%²'&W6WE÷WV–B%Ò’ÂæÖS¢7G&–ær‡%²'&W6WEöæÖR%Òóò""’Â66÷&S¢çVÖ&W"‡%²''&e÷66÷&R%Òóò’Ó°¢–b‡G—Vöb%²&¶W—v÷&E÷66÷&R%ÒÓÓÒ&çVÖ&W""’&V2æ¶W—v÷&E66÷&RÒ%²&¶W—v÷&E÷66÷&R%Ó°¢–b‡G—Vöb%²'6VÖçF–5÷66÷&R%ÒÓÓÒ&çVÖ&W""’&V2ç6VÖçF–566÷&RÒ%²'6VÖçF–5÷66÷&R%Ó°¢&WGW&â&V3°¢Ò“°¢Ð¢ò¢ ¢¢Æ—fR&W6WB6VÆV7F–öâ÷fW"öæRÇVv–ã¢6WB6V&6†æBFw6Â&VB&W6WG6æ@¢¢&V6öÖÖVæFF–öç6â&WVW7G2&RFV&÷Væ6VBæB&WÇ’F†BæWvW"öæR÷fW'Föö²—0¢¢G&÷VBÂ6òF†RÆ—7G2Çv—2ÖF6‚F†R–çWG2â&V6öÖÖVæFF–öç26öÖRg&öÒF†R6V&6‚FW‡BÀ¢¢¶VWöæÇ’&W6WG26''––ærF†R6VÆV7FVBFw2‡6òv—F‚Fw26VÆV7FVBF†W&R6â&RfWvW ¢¢F†âF†R76—7FçBw2f—fR’ÂæB7F’V×G’v†–ÆRT76—7FçB—2æ÷B6öææV7FVBâ&VgW6V@¢¢&WVW7BÆVfW2F†VÒV×G’æB—G26öFR–â&V6öÖÖVæFF–öäW'&÷&â6ÆÂF—7÷6R‚–v†VâFöæRà¢ ¢¢W†×ÆP¢¢6öç7B6VÂÒÇVæç&W6WG2ç6VÆV7F–öâ‚wVVF–õ÷&F—6UöwV—F%÷7GVF–òr“°¢¢v—B6VÂç&VG’‚“°¢¢6VÂæw&÷W2çfÇVS²òòFrw&÷W2f÷"F†R6†—0¢¢v—B6VÂç6V&6‚ç6WB‚wv&Òr“°¢¢v—B6VÂçFövvÆUFr‚t6ÆVâr“°¢¢v—B6VÂç6WGFÆVB‚“°¢¢6VÂç&W6WG2æ—FV×2æÖ‚‡’ÓâææÖR“²òòæÖW26öçF–æ–ær'v&Ò"ÂFvvVB6ÆVà¢¢6VÂç&V6öÖÖVæFF–öç2æ—FV×5³ÓòææÖS²òòF†R76—7FçBw2&W7BÖF6‚ÂFvvVB6ÆVà¢¢v—B6Æ÷BæÆöE&W6WB‡6VÂç&W6WG2æ—FV×5³ÒçV–B“°¢¢6VÂæF—7÷6R‚“°¢¢ð¢6VÆV7F–öâ‡ÇVv–ä–BÂ÷F–öç2Ò·Ò’°¢&WGW&âæWr&W6WE6VÆV7F–öâ‡F†—2æ6Æ–VçBÂÇVv–ä–BÂ÷F–öç2“°¢Ð¢ò¢ ¢¢Æ—fR6VÆV7F–öâ÷fW"G&6²&W6WG2Â2ÅTäw2G&6²&W6WB'&÷w6W"öffW'2F†VÓ¢¢¢6FVv÷'–†öæRöb´Æ–æ²E$4µõ$U4UEô4DTtõ$”U7ÒÂ÷"çVÆÆf÷"ÆÂ’ÂFw2ÂæB6V&6€¢¢FW‡Bâv—F‚æò6FVv÷'’÷"–ç7G'VÖVçFÂ–ç7FÆÆVB–ç7G'VÖVçBÇVv–ç2r&W6WG2&RÆ—7FV@¢¢FöòÂÖ&¶VB—4–ç7G'VÖVçE&W6WF†f7B3"’â72&÷rFò´Æ–æ²6W76–öâææWuG&6´g&öÕ&W6WGÐ¢¢FòÖ¶RG&6²g&öÒ—BÂ÷"Fò´Æ–æ²G&6²æÆöE&W6WGÒFòÇ’—BFòG&6²â6ÆÀ¢¢F—7÷6R‚–v†VâFöæRà¢ ¢¢W†×ÆP¢¢6öç7B6VÂÒÇVæç&W6WG2çG&6µ6VÆV7F–öâ‡²6FVv÷'“¢t–ç7G'VÖVçBrÒ“°¢¢v—B6VÂç&VG’‚“°¢¢v—B6VÂç6V&6‚ç6WB‚w–æòr“°¢¢v—B6VÂç6WGFÆVB‚“°¢¢6öç7B·G&6µÒÒv—B6W76–öâææWuG&6´g&öÕ&W6WB‡6VÂç&W6WG2æ—FV×5³Ò“°¢¢v—BG&6²æÆöE&W6WB‡6VÂç&W6WG2æ—FV×5³Ò“²òò&WÆ6R—Bv—F‚æ÷F†W ¢¢6VÂæF—7÷6R‚“°¢¢ð¢G&6µ6VÆV7F–öâ†÷F–öç2Ò·Ò’°¢&WGW&âæWrG&6µ&W6WE6VÆV7F–öâ‡F†—2æ6Æ–VçBÂ÷F–öç2“°¢Ð¢Ó°¢f"76—7FçBÒ6Æ72W‡FVæG2æöFR°¢ò¢¢G'VRv†–ÆRT76—7FçB—26öææV7FVBFòÅTäâ¢ð¢Væ&ÆVC°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçB’°¢7WW"†6Æ–VçBÂ"ö76—7FçB"“°¢F†—2æVæ&ÆVBÒF†—2ç&÷‚&Væ&ÆVB"“°¢Ð¢Ó°¢f"&W6WE6VÆV7F–öä&6RÒ6Æ72°¢6öç7G'V7F÷"†6Æ–VçBÂ&6R’°¢F†—2æ6Æ–VçBÒ6Æ–VçC°¢F†—2æ&6RÒ&6S°¢6öç7B66†VGVÆW"Ò6Æ–VçBç7F÷&Rç66†VGVÆW#°¢F†—2ç&W6WG4’Ò6Æ–VçBç&W6WG3°¢F†—2ç6V&6„6VÆÂÒæWr6VÆÂ‡66†VGVÆW"Â""“°¢F†—2çFw46VÆÂÒæWr6VÆÂ‡66†VGVÆW"ÂµÒ“°¢F†—2æw&÷W46VÆÂÒæWr6VÆÂ‡66†VGVÆW"ÂµÒ“°¢F†—2ç&W6WG46VÆÂÒæWr6VÆÂ‡66†VGVÆW"ÂµÒ“°¢F†—2æÆöF–æt6VÆÂÒæWr6VÆÂ‡66†VGVÆW"ÂfÇ6R“°¢F†—2æW'&÷$6VÆÂÒæWr6VÆÂ‡66†VGVÆW"ÂçVÆÂ“°¢F†—2ç6V&6‚ÒF†—2æ–çWB‡F†—2ç6V&6„6VÆÂ“°¢F†—2çFw2ÒF†—2æ–çWB‡F†—2çFw46VÆÂ“°¢F†—2æw&÷W2ÒF†—2æw&÷W46VÆÃ°¢F†—2ç&W6WG2ÒÆ—7Döb‡F†—2ç&W6WG46VÆÂÂ‡&÷r’Óâ&÷rçV–B“°¢F†—2æÆöF–ærÒF†—2æÆöF–æt6VÆÃ°¢F†—2æW'&÷"ÒF†—2æW'&÷$6VÆÃ°¢Ð¢6Æ–VçC°¢&6S°¢ò¢¢6V&6‚FW‡Bâf–ÇFW'2&W6WG6'’æÖS²f÷"ÇVv–âw2&W6WG2Â—B—2Ç6òv†B&V6öÖÖVæFF–öç2&R6¶VBf÷"â¢ð¢6V&6ƒ°¢ò¢¢6VÆV7FVBFw2â¢ð¢Fw3°¢ò¢¢F†RFrw&÷W2Âöæ6R´Æ–æ²&VG—Òâ¢ð¢w&÷W3°¢ò¢¢&W6WG2ÖF6†–ærF†R6V&6‚FW‡BæBFw2Âv—F‚F†V—"Fw2â¢ð¢&W6WG3°¢ò¢¢G'VRv†–ÆR&WVW7B—2–âfÆ–v‡B÷"v—F–ærâ¢ð¢ÆöF–æs°¢ò¢¢F†RÆ7BÆ—7BVW'’w2f–ÇW&RÂ÷"çVÆÆâ¢ð¢W'&÷#°¢6V&6„6VÆÃ°¢Fw46VÆÃ°¢w&÷W46VÆÃ°¢&W6WG46VÆÃ°¢ÆöF–æt6VÆÃ°¢W'&÷$6VÆÃ°¢&W6WG4“°¢&VÆV6W2ÒµÓ°¢F–ÖW'2Òò¢õõU$Uõò¢òæWrÖ‚“°¢vVç2Òò¢õõU$Uõò¢òæWrÖ‚“°¢–äfÆ–v‡BÒ°¢v—FW'2ÒµÓ°¢&VG•&öÖ—6S°¢—4F—7÷6VBÒfÇ6S°¢ò¢¢w&—F&ÆR–çWB÷fW"6VÆÆ¢6WGF–æræWrfÇVRVW&–W2v–ââ¢ð¢–çWB†6VÆÂ’°¢&WGW&âw&—F&ÆR†6VÆÂÂ7–æ2‡fÇVR’Óâ°¢–b†6VÆÂçWFFR‡fÇVR’’F†—2æ6†ævVB‚“°¢Ò“°¢Ð¢ò¢ ¢¢&VBF†RFrw&÷W2æBF†Rf—'7BÆ—7B†æBÂf÷"ÇVv–âw2&W6WG2Â7F'BföÆÆ÷v–ærT¢¢76—7FçBw26öææV7F–öâ’â–FV×÷FVçBà¢ ¢¢W†×ÆP¢¢v—B6VÂç&VG’‚“°¢¢ð¢&VG’‚’°¢F†—2ç&VG•&öÖ—6RóóÒF†—2ç7F'B‚“°¢&WGW&âF†—2ç&VG•&öÖ—6S°¢Ð¢7–æ27F'B‚’°¢6öç7Bw&÷W2ÒF†—2çG&6²‡F†—2æÆöDw&÷W2‚’æ6F6‚‚‚’ÓâµÒ’“°¢F†—2ç66†VGVÆR‚'VW'’"ÂÂ†7W'&VçB’ÓâF†—2ç'VåVW'’†7W'&VçB’“°¢F†—2æw&÷W46VÆÂçWFFR†v—Bw&÷W2“°¢v—BF†—2ç6WGFÆVB‚“°¢Ð¢ò¢ ¢¢FBFvFòF†R6VÆV7F–öâÂ÷"&VÖ÷fR—B–b6VÆV7FVBà¢ ¢¢W†×ÆP¢¢v—B6VÂçFövvÆUFr‚t6ÆVâr“°¢¢ð¢FövvÆUFr‡Fr’°¢6öç7Bæ÷rÒF†—2çFw46VÆÂçfÇVRóòµÓ°¢&WGW&âF†—2çFw2ç6WB†æ÷ræ–æ6ÇVFW2‡Fr’òæ÷ræf–ÇFW"‚‡B’ÓâBÓÒFr’¢²ââææ÷rÂFuÒ“°¢Ð¢ò¢¢6ÆV"F†R6V&6‚FW‡BæBF†R6VÆV7FVBFw2â¢ð¢7–æ26ÆV"‚’°¢6öç7B6V&6„Ö÷fVBÒF†—2ç6V&6„6VÆÂçWFFR‚""“°¢6öç7BFw4Ö÷fVBÒF†—2çFw46VÆÂçWFFR…µÒ“°¢–b‡6V&6„Ö÷fVBÇÂFw4Ö÷fVB’F†—2æ6†ævVB‚“°¢Ð¢ò¢¢VW'’v–âv—F‚F†R7W'&VçB–çWG2Âf÷"W†×ÆRgFW"&W6WG2vW&R6fVB÷"FVÆWFVBâ¢ð¢&Vg&W6‚‚’°¢F†—2æ6†ævVB‚“°¢Ð¢ò¢ ¢¢&W6öÇfW2öæ6Ræ÷F†–ær—2v—F–ær÷"–âfÆ–v‡BæBF†RÆ—7G2ÖF6‚F†R–çWG2à¢ ¢¢W†×ÆP¢¢v—B6VÂç6V&6‚ç6WB‚vÆ–öâr“°¢¢v—B6VÂç6WGFÆVB‚“°¢¢ð¢6WGFÆVB‚’°¢–b‡F†—2æ–FÆR’&WGW&âF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"ç6WGFÆVB‚“°¢&WGW&âæWr&öÖ—6R‚‡&W6öÇfR’ÓâF†—2çv—FW'2çW6‚‡&W6öÇfR’’çF†Vâ‚‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"ç6WGFÆVB‚’“°¢Ð¢ò¢¢7F÷föÆÆ÷v–æræBG&÷VæF–ær&WVW7G2â¢ð¢F—7÷6R‚’°¢–b‡F†—2æ—4F—7÷6VB’&WGW&ã°¢F†—2æ—4F—7÷6VBÒG'VS°¢f÷"†6öç7BF–ÖW"öbF†—2çF–ÖW'2çfÇVW2‚’’6ÆV%F–ÖV÷WB‡F–ÖW"“°¢F†—2çF–ÖW'2æ6ÆV"‚“°¢f÷"†6öç7B¶¶W’ÂvVåÒöbF†—2ævVç2’F†—2ævVç2ç6WB†¶W’ÂvVâ²“°¢f÷"†6öç7B&VÆV6S"öbF†—2ç&VÆV6W2ç7Æ–6Rƒ’’&VÆV6S"‚“°¢F†—2çv¶R‚“°¢Ð¢vWBF—7÷6VB‚’°¢&WGW&âF†—2æ—4F—7÷6VC°¢Ð¢vWB7F'FVB‚’°¢&WGW&âF†—2ç&VG•&öÖ—6RÓÒfö–B°¢Ð¢vWB–FÆR‚’°¢&WGW&âF†—2æ–äfÆ–v‡BÓÓÒbbF†—2çF–ÖW'2ç6—¦RÓÓÒ°¢Ð¢ò¢¢â–çWBÖ÷fVC¢VW'’v–âgFW"F†RV–WBF–ÖRâ¢ð¢6†ævVB‚’°¢–b‡F†—2æ—4F—7÷6VBÇÂF†—2ç7F'FVB’&WGW&ã°¢F†—2ç66†VGVÆR‚'VW'’"ÂF†—2æ&6RçVW'”FVÆ”×2óòÂ†7W'&VçB’ÓâF†—2ç'VåVW'’†7W'&VçB’“°¢Ð¢ò¢ ¢¢'Vâ¦ö&gFW"FVÆ”×6Â&WÆ6–ærVæF–ær¦ö"VæFW"F†R6ÖR¶W–â7W'&VçB‚–GW&ç0¢¢fÇ6Röæ6RæWvW"¦ö"f÷"F†R¶W’—266†VGVÆVBÂ6ò7FÆR&WÇ’6â&RG&÷VBà¢¢ð¢66†VGVÆR†¶W’ÂFVÆ”×2Â¦ö"’°¢–b‡F†—2æ—4F—7÷6VB’&WGW&ã°¢6ÆV%F–ÖV÷WB‡F†—2çF–ÖW'2ævWB†¶W’’“°¢6öç7BvVâÒ‡F†—2ævVç2ævWB†¶W’’óò’²°¢F†—2ævVç2ç6WB†¶W’ÂvVâ“°¢F†—2çF–ÖW'2ç6WB€¢¶W’À¢6WEF–ÖV÷WB‚‚’Óâ°¢F†—2çF–ÖW'2æFVÆWFR†¶W’“°¢fö–B¦ö"‚‚’ÓâF†—2ævVç2ævWB†¶W’’ÓÓÒvVâ’æf–æÆÇ’‚‚’ÓâF†—2çv¶R‚’“°¢ÒÂFVÆ”×2¢“°¢F†—2æÆöF–æt6VÆÂçWFFR‡G'VR“°¢Ð¢7–æ2'VåVW'’†7W'&VçB’°¢6öç7B÷F–öç2Ò²ââçF†—2æÆ—7EVW'’‚’Âv—F…Fw3¢G'VRÓ°¢–b‡F†—2æ&6RæÆ–Ö—BÓÒfö–B’÷F–öç2æÆ–Ö—BÒF†—2æ&6RæÆ–Ö—C°¢G'’°¢6öç7B&÷w2Òv—BF†—2çG&6²‡F†—2ç&W6WG4’çVW'’†÷F–öç2’“°¢–b‚7W'&VçB‚’’&WGW&ã°¢F†—2ç&W6WG46VÆÂçWFFR‡&÷w2“°¢F†—2æW'&÷$6VÆÂçWFFR†çVÆÂ“°¢Ò6F6‚†W'"’°¢–b‚7W'&VçB‚’’&WGW&ã°¢F†—2æW'&÷$6VÆÂçWFFR†4W'&÷"†W'"’“°¢Ð¢Ð¢ò¢¢6÷VçBv÷&¶2–âfÆ–v‡BVçF–Â—B6WGFÆW2â¢ð¢G&6²‡v÷&²’°¢F†—2æ–äfÆ–v‡B²³°¢&WGW&âv÷&²æf–æÆÇ’‚‚’Óâ°¢F†—2æ–äfÆ–v‡BÒÓ°¢F†—2çv¶R‚“°¢Ò“°¢Ð¢v¶R‚’°¢–b‚F†—2æ–FÆRbbF†—2æ—4F—7÷6VB’&WGW&ã°¢F†—2æÆöF–æt6VÆÂçWFFR†fÇ6R“°¢6öç7Bv—FW'2ÒF†—2çv—FW'2ç7Æ–6Rƒ“°¢f÷"†6öç7Bröbv—FW'2’r‚“°¢Ð¢Ó°¢f"&W6WE6VÆV7F–öâÒ6Æ72W‡FVæG2&W6WE6VÆV7F–öä&6R°¢ò¢¢–çFW&æÂW6R´Æ–æ²&W6WG2ç6VÆV7F–öçÒâ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂÇVv–ä–BÂ÷F–öç2Ò·Ò’°¢7WW"†6Æ–VçBÂ÷F–öç2“°¢F†—2çÇVv–ä–BÒÇVv–ä–C°¢F†—2æ÷F–öç2Ò÷F–öç3°¢6öç7B66†VGVÆW"Ò6Æ–VçBç7F÷&Rç66†VGVÆW#°¢F†—2æç”6VÆÂÒæWr6VÆÂ‡66†VGVÆW"ÂfÇ6R“°¢F†—2ç&V746VÆÂÒæWr6VÆÂ‡66†VGVÆW"ÂµÒ“°¢F†—2ç&V4W'&÷$6VÆÂÒæWr6VÆÂ‡66†VGVÆW"ÂçVÆÂ“°¢F†—2æÖF6„ç•FrÒF†—2æ–çWB‡F†—2æç”6VÆÂ“°¢F†—2ç&V6öÖÖVæFF–öç2ÒÆ—7Döb‡F†—2ç&V746VÆÂÂ‡&V2’Óâ&V2çV–B“°¢F†—2ç&V6öÖÖVæFF–öç4f–Æ&ÆRÒFW&—fVB…¶6Æ–VçBæ76—7FçBæVæ&ÆVEÒÂ‚’Óâ6Æ–VçBæ76—7FçBæVæ&ÆVBçfÇVRÓÓÒG'VR“°¢F†—2ç&V6öÖÖVæFF–öäW'&÷"ÒF†—2ç&V4W'&÷$6VÆÃ°¢Ð¢ÇVv–ä–C°¢÷F–öç3°¢ò¢¢ÖF6‚&W6WG26''––ærç’6VÆV7FVBFr&F†W"F†âÆÂöbF†VÒâFVfVÇBfÇ6Râ¢ð¢ÖF6„ç•Fs°¢ò¢¢T76—7FçBw2–6·2f÷"F†R6V&6‚FW‡BÂÖöær&W6WG26''––ærF†RFw2â&W7Bf—'7Bâ¢ð¢&V6öÖÖVæFF–öç3°¢ò¢¢G'VRv†–ÆRT76—7FçB—26öææV7FVBÂ6ò&V6öÖÖVæFF–öç26â6öÖRâ¢ð¢&V6öÖÖVæFF–öç4f–Æ&ÆS°¢ò¢¢F†RÆ7B&V6öÖÖVæFF–öâ&WVW7Bw2f–ÇW&RÂ÷"çVÆÆâ¢ð¢&V6öÖÖVæFF–öäW'&÷#°¢ç”6VÆÃ°¢&V746VÆÃ°¢&V4W'&÷$6VÆÃ°¢ò¢¢V–G26''––ærF†R6VÆV7FVBFw2Â'’Fr6VÆV7F–öâÂf÷"f–ÇFW&–ær&V6öÖÖVæFF–öç2â¢ð¢FvvVEV–G2Òò¢õõU$Uõò¢òæWrÖ‚“°¢ò¢¢VW'’v–âv—F‚F†R7W'&VçB–çWG2Âf÷"W†×ÆRgFW"&W6WG2vW&R6fVB÷"FVÆWFVBâ¢ð¢&Vg&W6‚‚’°¢F†—2çFvvVEV–G2æ6ÆV"‚“°¢7WW"ç&Vg&W6‚‚“°¢Ð¢7–æ27F'B‚’°¢–b‡F†—2çvçG5&V6öÖÖVæFF–öç2’°¢6öç7BvF6‚ÒF†—2æ6Æ–VçBæ76—7FçBçvF6‚‚“°¢F†—2ç&VÆV6W2çW6‚‡vF6‚ç&VÆV6R“°¢F†—2ç&VÆV6W2çW6‚‡F†—2æ6Æ–VçBæ76—7FçBæVæ&ÆVBæöä6†ævR‚‚’ÓâF†—2ç66†VGVÆU&V6öÖÖVæFF–öç2ƒ’’“°¢v—BvF6‚ç&VG’æ6F6‚‚‚’Óâ°¢Ò“°¢Ð¢v—B7WW"ç7F'B‚“°¢Ð¢ÆöDw&÷W2‚’°¢&WGW&âF†—2ç&W6WG4’çFtw&÷W2‡F†—2çÇVv–ä–B“°¢Ð¢Æ—7EVW'’‚’°¢6öç7BFw2ÒF†—2çFw46VÆÂçfÇVRóòµÓ°¢6öç7B÷F–öç2Ò²ÇVv–ä–C¢F†—2çÇVv–ä–BÂ6V&6ƒ¢F†—2ç6V&6„6VÆÂçfÇVRóò""Ó°¢–b‡Fw2æÆVæwF‚â’°¢÷F–öç2çFw2ÒFw3°¢÷F–öç2æÖF6„ç•FrÒF†—2æç”6VÆÂçfÇVRÓÓÒG'VS°¢Ð¢&WGW&â÷F–öç3°¢Ð¢6†ævVB‚’°¢7WW"æ6†ævVB‚“°¢F†—2ç66†VGVÆU&V6öÖÖVæFF–öç2‡F†—2æ÷F–öç2ç&V6öÖÖVæDFVÆ”×2óò3“°¢Ð¢vWBvçG5&V6öÖÖVæFF–öç2‚’°¢&WGW&âF†—2æ÷F–öç2ç&V6öÖÖVæBÓÒfÇ6S°¢Ð¢66†VGVÆU&V6öÖÖVæFF–öç2†FVÆ”×2’°¢–b‚F†—2ç7F'FVB’&WGW&ã°¢F†—2ç66†VGVÆR‚'&V6öÖÖVæB"ÂFVÆ”×2Â†7W'&VçB’ÓâF†—2ç'Vå&V6öÖÖVæFF–öç2†7W'&VçB’“°¢Ð¢7–æ2'Vå&V6öÖÖVæFF–öç2†7W'&VçB’°¢6öç7BFW‡BÒ‡F†—2ç6V&6„6VÆÂçfÇVRóò""’çG&–Ò‚“°¢–b‚F†—2çvçG5&V6öÖÖVæFF–öç2ÇÂFW‡BÓÓÒ""ÇÂF†—2æ6Æ–VçBæ76—7FçBæVæ&ÆVBçfÇVRÓÒG'VR’°¢F†—2ç&V746VÆÂçWFFR…µÒ“°¢F†—2ç&V4W'&÷$6VÆÂçWFFR†çVÆÂ“°¢&WGW&ã°¢Ð¢6öç7BFw2ÒF†—2çFw46VÆÂçfÇVRóòµÓ°¢6öç7Bç’ÒF†—2æç”6VÆÂçfÇVRÓÓÒG'VS°¢G'’°¢6öç7B·&V72ÂÆÆ÷vVEÒÒv—BF†—2çG&6²…&öÖ—6RæÆÂ…·F†—2ç&W6WG4’ç&V6öÖÖVæB‡F†—2çÇVv–ä–BÂFW‡B’ÂFw2æÆVæwF‚âòF†—2çFvvVB‡Fw2Âç’’¢&öÖ—6Rç&W6öÇfR‡fö–B•Ò’“°¢–b‚7W'&VçB‚’’&WGW&ã°¢6öç7B¶WBÒÆÆ÷vVBò&V72æf–ÇFW"‚‡"’ÓâÆÆ÷vVBæ†2‡"çV–B’’¢&V73°¢F†—2ç&V746VÆÂçWFFR†¶WBç6Æ–6RƒÂF†—2æ÷F–öç2æÖ…&V6öÖÖVæFF–öç2óòR’“°¢F†—2ç&V4W'&÷$6VÆÂçWFFR†çVÆÂ“°¢Ò6F6‚†W'"’°¢–b‚7W'&VçB‚’’&WGW&ã°¢F†—2ç&V746VÆÂçWFFR…µÒ“°¢F†—2ç&V4W'&÷$6VÆÂçWFFR†4W'&÷"†W'"’“°¢Ð¢Ð¢ò¢¢WfW'’&W6WBV–B6''––ærFw6Â–væ÷&–ærF†R6V&6‚FW‡Bâ66†VBW"Fr6VÆV7F–öââ¢ð¢FvvVB‡Fw2Âç’’°¢6öç7B¶W’Ò¥4ôâç7G&–æv–g’…¶ç’Â²ââçFw5Òç6÷'B‚•Ò“°¢ÆWBf÷VæBÒF†—2çFvvVEV–G2ævWB†¶W’“°¢–b‚f÷VæB’°¢f÷VæBÒF†—2ç&W6WG4’çVW'’‡²ÇVv–ä–C¢F†—2çÇVv–ä–BÂFw2ÂÖF6„ç•Fs¢ç’Ò’çF†Vâ‚‡&÷w2’ÓâæWr6WB‡&÷w2æÖ‚‡"’Óâ"çV–B’’“°¢f÷VæBæ6F6‚‚‚’ÓâF†—2çFvvVEV–G2æFVÆWFR†¶W’’“°¢F†—2çFvvVEV–G2ç6WB†¶W’Âf÷VæB“°¢Ð¢&WGW&âf÷VæC°¢Ð¢Ó°¢f"G&6µ&W6WE6VÆV7F–öâÒ6Æ72W‡FVæG2&W6WE6VÆV7F–öä&6R°¢ò¢ ¢¢F†R6FVv÷'’ÂöæRöb´Æ–æ²E$4µõ$U4UEô4DTtõ$”U7ÒÂ÷"çVÆÆf÷"ÆÂöbF†VÒâv—F€¢¢çVÆÆ÷"–ç7G'VÖVçFÂ–ç7G'VÖVçBÇVv–ç2r&W6WG2&RÆ—7FVBFöò†f7B3"’à¢¢ð¢6FVv÷'“°¢6FVv÷'”6VÆÃ°¢ò¢¢–çFW&æÂW6R´Æ–æ²&W6WG2çG&6µ6VÆV7F–öçÒâ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂ÷F–öç2Ò·Ò’°¢7WW"†6Æ–VçBÂ÷F–öç2“°¢F†—2æ6FVv÷'”6VÆÂÒæWr6VÆÂ†6Æ–VçBç7F÷&Rç66†VGVÆW"Â÷F–öç2æ6FVv÷'’óòçVÆÂ“°¢F†—2æ6FVv÷'’ÒF†—2æ–çWB‡F†—2æ6FVv÷'”6VÆÂ“°¢Ð¢ò¢¢VW'’v–âv—F‚F†R7W'&VçB–çWG2ÂæB&VBF†R–ç7FÆÆVB–ç7G'VÖVçG2v–ââ¢ð¢&Vg&W6‚‚’°¢F†—2ç&W6WG4’æf÷&vWD–ç7G'VÖVçG2‚“°¢7WW"ç&Vg&W6‚‚“°¢Ð¢ò¢¢G'VRv†VâF†R7W'&VçB6FVv÷'’Æ—7G2–ç7G'VÖVçBÇVv–ç2r&W6WG22vVÆÂâ¢ð¢vWB–æ6ÇVFW4–ç7G'VÖVçE&W6WG2‚’°¢6öç7B6FVv÷'’ÒF†—2æ6FVv÷'”6VÆÂçfÇVRóòçVÆÃ°¢&WGW&â6FVv÷'’ÓÓÒçVÆÂÇÂ6FVv÷'’ÓÓÒ$–ç7G'VÖVçB#°¢Ð¢ÆöDw&÷W2‚’°¢&WGW&âF†—2ç&W6WG4’çG&6µFtw&÷W2‚“°¢Ð¢Æ—7EVW'’‚’°¢6öç7B6FVv÷'’ÒF†—2æ6FVv÷'”6VÆÂçfÇVRóòçVÆÃ°¢6öç7BFw2Ò²ââæ6FVv÷'’ò¶6FVv÷'•Ò¢µÒÂââçF†—2çFw46VÆÂçfÇVRóòµÕÓ°¢6öç7B÷F–öç2Ò²FWf–6UG—T–C¢'G&6²"Â6V&6ƒ¢F†—2ç6V&6„6VÆÂçfÇVRóò""Â–æ6ÇVFT–ç7G'VÖVçE&W6WG3¢F†—2æ–æ6ÇVFW4–ç7G'VÖVçE&W6WG2Ó°¢–b‡Fw2æÆVæwF‚â’÷F–öç2çFw2ÒFw3°¢&WGW&â÷F–öç3°¢Ð¢Ó°¢gVæ7F–öâFG&W76&ÆR‡ÇVv–ä–B’°¢&WGW&âÇVv–ä–BÓÒ""bbÇVv–ä–BÓÓÒÇVv–ä–BçG&–Ò‚“°¢Ð¢gVæ7F–öâv—F†–â‡v÷&²ÂfÆÆ&6²’°¢ÆWBF–ÖW#°¢6öç7BÆFRÒæWr&öÖ—6R‚‡&W6öÇfR’ÓâF–ÖW"Ò6WEF–ÖV÷WB‚‚’Óâ&W6öÇfR†fÆÆ&6²’ÂDuôu$õUõt•EôÕ2’“°¢&WGW&â&öÖ—6Rç&6R…·v÷&²æ6F6‚‚‚’ÓâfÆÆ&6²’ÂÆFUÒ’æf–æÆÇ’‚‚’Óâ6ÆV%F–ÖV÷WB‡F–ÖW"’“°¢Ð¢gVæ7F–öâ&W6WD÷væW"‡&÷rÂÇVv–ä–BÂFWf–6UG—T–B’°¢6öç7BÇVv–âÒÇVv–ä–Bóò&÷rçÇVv–ä–C°¢–b‡ÇVv–â’&WGW&â÷&W6WG2÷ÇVv–ç2òG·ÇVv–çÖ°¢&WGW&â÷&W6WG2öFWf–6W2òG¶FWf–6UG—T–Bóò'G&6²'Ö°¢Ð¢gVæ7F–öâ4W'&÷"†W'"’°¢&WGW&âW'"–ç7Fæ6VöbTW'&÷"òW'"¢æWrTW'&÷"‚'Væ¶æ÷vâ"ÂW'"–ç7Fæ6VöbW'&÷"òW'"æÖW76vR¢7G&–ær†W'"’“°¢Ð¢gVæ7F–öâ&÷w4g&öÒ‡&W7VÇG2’°¢–b‚&W7VÇG2’&WGW&âµÓ°¢6öç7BâÒG—Vöb&W7VÇG2æçVÕ÷&÷w2ÓÓÒ&çVÖ&W""ò&W7VÇG2æçVÕ÷&÷w2¢&W7VÇG5²'V–B%ÓòæÆVæwF‚óò°¢6öç7B6öÂÒ†æÖRÂ’ÂfÆÆ&6²’Óâ°¢6öç7B'"Ò&W7VÇG5¶æÖUÓ°¢&WGW&â'&’æ—4'&’†'"’bb'%¶•ÒÓÒfö–Bò'%¶•Ò¢fÆÆ&6³°¢Ó°¢6öç7Bv—F…Fw2Ò'&’æ—4'&’‡&W7VÇG5²'Fw2%Ò“°¢6öç7Bv—F„–ç7G'VÖVçBÒ'&’æ—4'&’‡&W7VÇG5²&—5ö–ç7G'VÖVçE÷&W6WB%Ò“°¢6öç7B&÷w2ÒµÓ°¢f÷"†ÆWB’Ò²’Âã²’²²’°¢6öç7B&÷rÒ°¢V–C¢6öÂ‚'V–B"Â’Â""’À¢æÖS¢6öÂ‚&æÖR"Â’Â""’À¢fW'6–öã¢6öÂ‚'fW'6–öâ"Â’Â’À¢òòF†RVæv–æR6VæG2ff÷&—FRæBf7F÷'’2ó–çFVvW'2†f7B“‚’à¢ff÷&—FS¢&ööÆVâ†6öÂ‚&ff÷&—FR"Â’Â’’À¢f7F÷'“¢&ööÆVâ†6öÂ‚&f7F÷'’"Â’Â’’À¢Fƒ¢6öÂ‚'F‚"Â’Â""¢Ó°¢–b‡v—F…Fw2’&÷rçFw2Ò6öÂ‚'Fw2"Â’ÂµÒ“°¢–b‡v—F„–ç7G'VÖVçB’&÷ræ—4–ç7G'VÖVçE&W6WBÒ&ööÆVâ†6öÂ‚&—5ö–ç7G'VÖVçE÷&W6WB"Â’ÂfÇ6R’“°¢&÷w2çW6‚‡&÷r“°¢Ð¢&WGW&â&÷w3°¢Ð ¢òò7&2öÖöFVÂö×W6–6ÂçG0¢f"FV×ôWfVçBÒ6Æ72W‡FVæG2æöFR°¢F–6³°¢ò¢¢6V6öæG2BF†—2WfVçBÂ2F†RVæv–æR6ö×WFVB—Bâ¢ð¢F–ÖS°¢ò¢¢%Òg&öÒF†—2WfVçBöââw&—F&ÆS¢ÅTäw2÷vâFV×òf–VÆB6WG2—BF—&V7FÇ’†f7B“R’â¢ð¢FV×ó°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂF‚’°¢7WW"†6Æ–VçBÂF‚“°¢F†—2çF–6²ÒF†—2ç&÷‚'F–6²"“°¢F†—2çF–ÖRÒF†—2ç&÷‚'F–ÖR"“°¢F†—2çFV×òÒF†—2çw&—F&ÆU&÷‚'FV×ò"“°¢Ð¢Ó°¢f"F–ÖU6–væGW&RÒ6Æ72W‡FVæG2æöFR°¢F–6³°¢&#°¢çVÖW&F÷#°¢FVæöÖ–æF÷#°¢'F–Ã°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂF‚’°¢7WW"†6Æ–VçBÂF‚“°¢F†—2çF–6²ÒF†—2ç&÷‚'F–6²"“°¢F†—2æ&"ÒF†—2ç&÷‚&&""“°¢F†—2æçVÖW&F÷"ÒF†—2ç&÷‚&çVÖW&F÷""“°¢F†—2æFVæöÖ–æF÷"ÒF†—2ç&÷‚&FVæöÖ–æF÷""“°¢F†—2ç'F–ÂÒF†—2ç&÷‚''F–Â"“°¢Ð¢ò¢¢F–6·2–âöæR&"öbF†—26–væGW&Râ¢ð¢vWBF–6·5W$&"‚’°¢6öç7BâÒF†—2æçVÖW&F÷"çfÇVRóòC°¢6öç7BBÒF†—2æFVæöÖ–æF÷"çfÇVRóòC°¢&WGW&ââ¢…D”4µ5õU%ô$TB¢BòB“°¢Ð¢ò¢¢F–6·2–âöæR&VBöbF†—26–væGW&Râ¢ð¢vWBF–6·5W$&VB‚’°¢6öç7BBÒF†—2æFVæöÖ–æF÷"çfÇVRóòC°¢&WGW&âD”4µ5õU%ô$TB¢BòC°¢Ð¢Ó°¢f"¶W•6–væGW&RÒ6Æ72W‡FVæG2æöFR°¢F–6³°¢ò¢¢÷6—F—fRf÷"6†'2ÂæVvF—fRf÷"fÆG2â¢ð¢6†'4æDfÆG3°¢—4Ö–æ÷#°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂF‚’°¢7WW"†6Æ–VçBÂF‚“°¢F†—2çF–6²ÒF†—2ç&÷‚'F–6²"“°¢F†—2ç6†'4æDfÆG2ÒF†—2ç&÷‚'6†'5öæEöfÆG2"“°¢F†—2æ—4Ö–æ÷"ÒF†—2ç&÷‚&—5öÖ–æ÷""“°¢Ð¢Ó°¢f"F–ÖVÆ–æRÒ6Æ72°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"‡FV×÷2Â6–væGW&W2Â7V'67&–&RÒ‚’Óâ‚’Óâ°¢Ò’°¢F†—2çFV×÷2ÒFV×÷3°¢F†—2ç6–væGW&W2Ò6–væGW&W3°¢F†—2ç7V'67&–&RÒ7V'67&–&S°¢Ð¢FV×÷3°¢6–væGW&W3°¢7V'67&–&S°¢ò¢ ¢¢6ÆÆVBv†VâFV×òWfVçB÷"F–ÖR6–væGW&R—2FFVBÂ&VÖ÷fVB÷"VF—FVB†FV×òVF—@¢¢&Ww&—FW2âW†—7F–ærWfVçBw2FV×öÂ6òFV×ôÖæöä6†ævVÆöæRFöW2æ÷B6VR—B’Âæ@¢¢v†VâF†RÖ2f–æ—6‚ÆöF–ærÂ6òç—F†–ær6ö×WFVBg&öÒF†—2F–ÖVÆ–æR†&'Æ&VBÂ6V6öæG2À¢¢6Æ—ÆVæwF‡2ÆææVBg&öÒF†RFV×ò’6†÷VÆB&R&V6ö×WFVBâÖ&¶W"æ&$&VFæ@¢¢Ö&¶W"ç6V6öæG6Ç&VG’föÆÆ÷r—Bà¢ ¢¢W†×ÆP¢¢6W76–öâæ×W6–6ÂçF–ÖVÆ–æRæöä6†ævR‚‚’Óâ&VG&u'VÆW"‚’“°¢¢6W76–öâæ×W6–6ÂçF–ÖVÆ–æRæöä6†ævR‚‚’Óâ†'ÒçFW‡D6öçFVçBÒG·6W76–öâæ×W6–6ÂçFV×ôB‡6W76–öâçG&ç7÷'BçF–6²—Ò%Ö’“°¢¢ð¢öä6†ævR†Æ—7FVæW"’°¢&WGW&âF†—2ç7V'67&–&R†Æ—7FVæW"“°¢Ð¢ò¢ ¢¢v†WF†W"F†RFV×òÖ†2BÆV7BöæRWfVçBv†÷6RF–6²æB%Ò†fRÆöFVBÂ6ð¢¢´Æ–æ²FV×ôGÒÂ´Æ–æ²6V6öæG7ÒæB´Æ–æ²F–6´E6V6öæG7Ò6âç7vW"âVçF–ÂF†VâF†W’F‡&÷p¢¢Væf–Æ&ÆV&F†W"F†â77VÖRFV×òâ´Æ–æ²öä6†ævWÒf—&W2v†Vâ—B&V6öÖW2G'VRà¢ ¢¢W†×ÆP¢¢6öç7B'ÒÒF–ÖVÆ–æRçFV×ôÆöFVBòF–ÖVÆ–æRçFV×ôB‡F–6²’¢VæFVf–æVC°¢¢ð¢vWBFV×ôÆöFVB‚’°¢&WGW&âF†—2ç&VF&ÆUFV×÷2‚’æÆVæwF‚â°¢Ð¢ò¢¢FV×òWfVçG2v†÷6RF–6²æB%Ò†fR&÷F‚ÆöFVBÂ–âF–6²÷&FW"â¢ð¢&VF&ÆUFV×÷2‚’°¢6öç7B&÷w2ÒµÓ°¢f÷"†6öç7BBöbF†—2çFV×÷2‚’’°¢6öç7BF–6²ÒBçF–6²çfÇVS°¢6öç7BFV×òÒBçFV×òçfÇVS°¢–b‡G—VöbF–6²ÓÓÒ&çVÖ&W""bbG—VöbFV×òÓÓÒ&çVÖ&W""bbçVÖ&W"æ—4f–æ—FR‡FV×ò’bbFV×òâ’&÷w2çW6‚‡²F–6²ÂFV×òÒ“°¢Ð¢&WGW&â&÷w2ç6÷'B‚†Â"’ÓâçF–6²Ò"çF–6²“°¢Ð¢ò¢¢´Æ–æ²&VF&ÆUFV×÷7ÒÂ÷"Væf–Æ&ÆVv†VâF†W&R&RæöæS¢æWfW"wVW76VBFV×òâ¢ð¢6÷'FVEFV×÷2‡v†B’°¢6öç7B&÷w2ÒF†—2ç&VF&ÆUFV×÷2‚“°¢–b‡&÷w2æÆVæwF‚ÓÓÒ’°¢F‡&÷ræWrTW'&÷"‚'Væf–Æ&ÆR"ÂF–ÖVÆ–æRâG·v†GÒ‚“¢F†RFV×òÖ—2æ÷BÆöFVC²v—B6W76–öâç&VG’‚’†÷"6W76–öâæ×W6–6Âç&VG’‚’’f—'7F“°¢Ð¢&WGW&â&÷w3°¢Ð¢6÷'FVE6–væGW&W2‚’°¢&WGW&âF†—2ç6–væGW&W2‚’æÖ‚‡2’Óâ‡²F–6³¢2çF–6²çfÇVRóòÂ&#¢2æ&"çfÇVRóòÂã¢2æçVÖW&F÷"çfÇVRóòBÂC¢2æFVæöÖ–æF÷"çfÇVRóòBÒ’’ç6÷'B‚†Â"’ÓâçF–6²Ò"çF–6²“°¢Ð¢ò¢ ¢¢%Ò–âVffV7BBF–6¶¢F†RÆ7BFV×òWfVçBB÷"&Vf÷&R—BÂ÷"F†Rf—'7BWfVçBw2v†Và¢¢F–6¶—2&Vf÷&RF†VÒÆÂâF‡&÷w2Væf–Æ&ÆVv†–ÆRF†RFV×òÖ—2æ÷BÆöFV@¢¢‡´Æ–æ²FV×ôÆöFVGÒ“²—BæWfW"77VÖW2#à¢ ¢¢W†×ÆP¢¢v—B6W76–öâæ×W6–6Âç&VG’‚“°¢¢6W76–öâæ×W6–6ÂçF–ÖVÆ–æRçFV×ôB‡6W76–öâçG&ç7÷'BçF–6²“²òò“ ¢¢ð¢FV×ôB‡F–6²’°¢6öç7BFV×÷2ÒF†—2ç6÷'FVEFV×÷2‚'FV×ôB"“°¢ÆWBFV×òÒFV×÷5³ÒçFV×ó°¢f÷"†6öç7BBöbFV×÷2’°¢–b‡BçF–6²ÃÒF–6²’FV×òÒBçFV×ó°¢VÇ6R'&V³°¢Ð¢&WGW&âFV×ó°¢Ð¢ò¢ ¢¢F–6·2Fò6V6öæG2Â–çFVw&F–ærF†RFV×òÖ†6öç7FçBFV×ò&WGvVVâWfVçG2’âF‡&÷w0¢¢Væf–Æ&ÆVv†–ÆRF†RFV×òÖ—2æ÷BÆöFVB‡´Æ–æ²FV×ôÆöFVGÒ’à¢ ¢¢W†×ÆP¢¢F–ÖVÆ–æRç6V6öæG2„ÇVæåD”4µ5õU%ô$TB¢‚“²òòBB#%ÒÂRã33>(
bB“ ¢¢ð¢6V6öæG2‡F–6²’°¢6öç7BFV×÷2ÒF†—2ç6÷'FVEFV×÷2‚'6V6öæG2"“°¢ÆWB6V6öæG2Ò°¢ÆWBBÒ°¢ÆWBFV×òÒFV×÷5³ÒçFV×ó°¢f÷"†6öç7BBöbFV×÷2’°¢–b‡BçF–6²ãÒF–6²’'&V³°¢–b‡BçF–6²âB’°¢6V6öæG2³Ò‡BçF–6²ÒB’òD”4µ5õU%ô$TB¢ƒcòFV×ò“°¢BÒBçF–6³°¢Ð¢FV×òÒBçFV×ó°¢Ð¢6V6öæG2³Ò‡F–6²ÒB’òD”4µ5õU%ô$TB¢ƒcòFV×ò“°¢&WGW&â6V6öæG3°¢Ð¢ò¢ ¢¢F†R–çfW'6Röb´Æ–æ²&$&VGÓ¢F†RF–6²&'Æ&VGÇF–6²÷6—F–öâÆæG2öââ&VF ¢¢FVfVÇG2FòæBF–6¶FòÂ6òF–6´B‡²&#¢’Ò–—2F†RF÷væ&VBöb&"’æ@¢¢ÖF6†W2´Æ–æ²F–6´D&'Òà¢ ¢¢W†×ÆP¢¢6öç7BF–6²ÒF–ÖVÆ–æRçF–6´B‡²&#¢RÂ&VC¢2ÂF–6³¢Ò“°¢¢F–ÖVÆ–æRæ&$&VB‡F–6²“²òò²&#¢RÂ&VC¢2ÂF–6³¢Ð¢¢ð¢F–6´B†B’°¢6öç7B6–w2ÒF†—2ç6÷'FVE6–væGW&W2‚“°¢6öç7BÆ–6&ÆRÒ6–w2æf–ÇFW"‚‡2’Óâ2æ&"ÃÒBæ&"“°¢6öç7B6–rÒÆ–6&ÆRæB‚Ó’óò²F–6³¢Â&#¢Âã¢BÂC¢BÓ°¢6öç7B&VEF–6·2ÒD”4µ5õU%ô$TB¢Bò6–ræC°¢&WGW&â6–rçF–6²²†Bæ&"Ò6–ræ&"’¢&VEF–6·2¢6–ræâ²‚†Bæ&VBóò’Ò’¢&VEF–6·2²†BçF–6²óò“°¢Ð¢ò¢ ¢¢F†R–çfW'6Röb´Æ–æ²6V6öæG7Ó¢F†RF–6²vÆÂÖ6Æö6²öfg6WBÆæG2öâÂvÆ¶–ærF†R6ÖP¢¢FV×òÖâW6R—BFòÆ6R6Æ—F†B×W7BÆ’Vç7G&WF6†VB(	B—G27â–âF–6·0¢¢FWVæG2öâF†RFV×òv†W&R—B6—G2âF‡&÷w2Væf–Æ&ÆVv†–ÆRF†RFV×òÖ—2æ÷@¢¢ÆöFVB‡´Æ–æ²FV×ôÆöFVGÒ’à¢ ¢¢W†×ÆP¢¢6öç7B7F'BÒB¢ÇVæåD”4µ5õU%ô$TC°¢¢6öç7B7F÷ÒF–ÖVÆ–æRçF–6´E6V6öæG2‡F–ÖVÆ–æRç6V6öæG2‡7F'B’²6÷W&6RæÆVæwF‚çfÇVRòS’“°¢¢ð¢F–6´E6V6öæG2‡6V6öæG2’°¢6öç7BFV×÷2ÒF†—2ç6÷'FVEFV×÷2‚'F–6´E6V6öæG2"“°¢–b‚‡6V6öæG2â’’&WGW&â°¢ÆWBVÆ6VBÒ°¢ÆWBBÒ°¢ÆWBFV×òÒFV×÷5³ÒçFV×ó°¢f÷"†6öç7BBöbFV×÷2’°¢–b‡BçF–6²ÃÒB’°¢FV×òÒBçFV×ó°¢6öçF–çVS°¢Ð¢6öç7B7å6V6öæG2Ò‡BçF–6²ÒB’òD”4µ5õU%ô$TB¢ƒcòFV×ò“°¢–b†VÆ6VB²7å6V6öæG2ãÒ6V6öæG2’&WGW&âB²‡6V6öæG2ÒVÆ6VB’òƒcòFV×ò’¢D”4µ5õU%ô$TC°¢VÆ6VB³Ò7å6V6öæG3°¢BÒBçF–6³°¢FV×òÒBçFV×ó°¢Ð¢&WGW&âB²‡6V6öæG2ÒVÆ6VB’òƒcòFV×ò’¢D”4µ5õU%ô$TC°¢Ð¢ò¢ ¢¢&"Â&VBƒÖ&6VB’æBF†RVæv–æRF–6·2ÆVgB÷fW"v—F†–âF†R&VBBF–6¶Â†öæ÷W&–æp¢¢F–ÖR6–væGW&R6†ævW2â6ÖRVæ—G22Æö6F–öâæ&%ö&VFÂ6ò—B76W27G&–v‡BFð¢¢´Æ–æ²f÷&ÖD&$&VGÒ†÷"ÇVææf÷&ÖD&$&VF’v—F‚æò6öçfW'6–öâà¢ ¢¢W†×ÆP¢¢F–ÖVÆ–æRæ&$&VB„ÇVæåD”4µ5õU%ô$TB¢R²ÇVæåD”4µ5õU%ôD•5Ä•õD”4²¢#“²òò²&#¢"Â&VC¢"ÂF–6³¢%óóóÐ¢¢ð¢&$&VB‡F–6²’°¢6öç7B6–w2ÒF†—2ç6÷'FVE6–væGW&W2‚“°¢ÆWB6–rÒ6–w2æf–æB‚‡2’Óâ2çF–6²ÃÒF–6²’ò6–w2æf–ÇFW"‚‡2’Óâ2çF–6²ÃÒF–6²’æB‚Ó’¢²F–6³¢Â&#¢Âã¢BÂC¢BÓ°¢–b‡6–w2æÆVæwF‚ÓÓÒ’6–rÒ²F–6³¢Â&#¢Âã¢BÂC¢BÓ°¢6öç7B&VEF–6·2ÒD”4µ5õU%ô$TB¢Bò6–ræC°¢6öç7B&%F–6·2Ò&VEF–6·2¢6–ræã°¢6öç7B&VÂÒÖF‚æÖ‚ƒÂF–6²Ò6–rçF–6²“°¢6öç7B&"Ò6–ræ&"²ÖF‚æfÆö÷"‡&VÂò&%F–6·2“°¢6öç7B–ä&"Ò&VÂR&%F–6·3°¢6öç7B&VBÒ²ÖF‚æfÆö÷"†–ä&"ò&VEF–6·2“°¢&WGW&â²&"Â&VBÂF–6³¢–ä&"R&VEF–6·2Ó°¢Ð¢ò¢ ¢¢F–6¶2ÅTäw2&'Æ&VB6÷VçFW"6†÷w2—BÂÃÃv—F‚F—7Æ’F–6·2ƒ“cW"&VB“ ¢¢ÇVææf÷&ÖD&$&VB‡F–ÖVÆ–æRæ&$&VB‡F–6²’––âöæR6ÆÂà¢ ¢¢W†×ÆP¢¢F–ÖVÆ–æRæf÷&ÖD&$&VB†Ö&¶W"æÆö6F–öâçfÇVR“²òò#WÃ7Ã#C ¢¢ð¢f÷&ÖD&$&VB‡F–6²’°¢&WGW&âf÷&ÖD&$&VB‡F–6²ÓÓÒfö–Bòfö–B¢F†—2æ&$&VB‡F–6²’“°¢Ð¢ò¢ ¢¢ÅTäw2w&–BÆ–æW2†f7B#s2’g&öÒ7F'EF–6¶WFò'WBæ÷B–æ6ÇVF–ær7F÷F–6¶Â–âF–6°¢¢÷&FW#¢F†R7WBö–çG2f÷"w&–FÂv†–6‚F¶W2F†RfÇVW2öb6öçFW‡Bæw&–F†v&"vÀ¢¢v&VBvÂsó"v(
bsócBv’ÂæBÖöF–f–W&ÂF†÷6Röb6öçFW‡Bæw&–DÖöF–f–W&â2–âÅTäÀ¢¢F†RÆ–æW27F'Bv–âBWfW'’&#¢æ÷FRw&–B7FW2g&öÒF†R&"Æ–æRæBF†RÆ7B7FW—0¢¢7WB6†÷'BBF†RæW‡B&"Âv&VBv—2F†RF–ÖR6–væGW&Rw2&VB†âV–v‡F‚–âbó‚’Âæ@¢¢F÷GFVBæBG&—ÆWB6†ævRæ÷FRw&–Bw27FW‡F†W’ÆVfRv&"væBv&VBvÆöæR’à¢¢w7v–ærv76W2Æ–æW22wG&—ÆWBvFöW2Â2ÅTäw2w&–BFöW2âw'VÆW"vföÆÆ÷w2ÅTäw0¢¢¦ööÒÂ6ò—B†2æòÆ–æW2öb—G2÷vã¢—BF‡&÷w2÷WEööe÷&ævVÂ2FöW27âöb÷fW ¢¢ÃÃÆ–æW2à¢ ¢¢W†×ÆP¢¢6öç7B7G‚Ò6W76–öâæ6öçFW‡C°¢¢6öç7B7WG2ÒF–ÖVÆ–æRæw&–EF–6·2†7G‚ç6VÆV7F–öå7F'BçfÇVRÂ7G‚ç6VÆV7F–öå7F÷çfÇVRÂsó‚r“°¢¢òòBF†Rw&–BF†RW6W"–6¶VC ¢¢F–ÖVÆ–æRæw&–EF–6·2‡7F'BÂ7F÷Â7G‚æw&–BçfÇVR2ÇVæäw&–EfÇVRÂ7G‚æw&–DÖöF–f–W"çfÇVR“°¢¢ð¢w&–EF–6·2‡7F'EF–6²Â7F÷F–6²Âw&–BÂÖöF–f–W"Ò&æ÷&ÖÂ"’°¢&WV—&UF–6²‡7F'EF–6²Â'7F'EF–6²"“°¢&WV—&UF–6²‡7F÷F–6²Â'7F÷F–6²"“°¢6öç7Bæ÷FRÒu$”EôäõDUõD”4µ5¶w&–EÓ°¢–b†w&–BÓÒ&&""bbw&–BÓÒ&&VB"bbæ÷FRÓÓÒfö–B’°¢F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Âw&–EF–6·2‚“¢w&–BG´¥4ôâç7G&–æv–g’†w&–B—Ò†2æòÆ–æW2öb—G2÷vã²v—fR&"Â&VB÷"ó"FòócF“°¢Ð¢–b‚u$”EôÔôD”d”U%2æ–æ6ÇVFW2†ÖöF–f–W"’’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Âw&–EF–6·2‚“¢ÖöF–f–W"G´¥4ôâç7G&–æv–g’†ÖöF–f–W"—Ò—2æ÷BöæRöbG´u$”EôÔôD”d”U%2æ¦ö–â‚"Â"—Ö“°¢6öç7BÆ–æW2ÒµÓ°¢–b‡7F÷F–6²ÃÒ7F'EF–6²’&WGW&âÆ–æW3°¢6öç7B7FWÒæ÷FRÓÓÒfö–Bòfö–B¢ÖöF–f–W"ÓÓÒ&F÷GFVB"òæ÷FR²æ÷FRò"¢ÖöF–f–W"ÓÓÒ&æ÷&ÖÂ"òæ÷FR¢æ÷FR¢"ò3°¢f÷"†ÆWB&"ÒF†—2æ&$&VB‡7F'EF–6²’æ&#²²&"²²’°¢6öç7B&%7F'BÒF†—2çF–6´D&"†&"“°¢–b†&%7F'BãÒ7F÷F–6²’'&V³°¢6öç7BæW‡D&"ÒF†—2çF–6´D&"†&"²“°¢6öç7BWfW'’Òw&–BÓÓÒ&&""òæW‡D&"Ò&%7F'B¢w&–BÓÓÒ&&VB"òD”4µ5õU%ô$TB¢BòF†—2ç6–væGW&TD&"†&"’æB¢7FW°¢f÷"†ÆWBF–6²Ò&%7F'C²F–6²ÂæW‡D&"bbF–6²Â7F÷F–6³²F–6²³ÒWfW'’’°¢–b‡F–6²ãÒ7F'EF–6²’Æ–æW2çW6‚„ÖF‚ç&÷VæB‡F–6²’“°¢–b†Æ–æW2æÆVæwF‚âÔ…ôu$”EôÄ”äU2’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Âw&–EF–6·2‚“¢Ö÷&RF†âG´Ô…ôu$”EôÄ”äU7ÒÆ–æW3²v—fR6†÷'FW"7â÷"6ö'6W"w&–F“°¢Ð¢Ð¢&WGW&âÆ–æW3°¢Ð¢ò¢¢F†RF–ÖR6–væGW&R–âVffV7BB&&â¢ð¢6–væGW&TD&"†&"’°¢ÆWB6–rÒ²F–6³¢Â&#¢Âã¢BÂC¢BÓ°¢f÷"†6öç7B2öbF†—2ç6÷'FVE6–væGW&W2‚’’°¢–b‡2æ&"ÃÒ&"’6–rÒ3°¢VÇ6R'&V³°¢Ð¢&WGW&â6–s°¢Ð¢ò¢¢F–6²BF†R7F'Böb&&ƒÖ&6VB’â¢ð¢F–6´D&"†&"’°¢6öç7B6–w2ÒF†—2ç6÷'FVE6–væGW&W2‚“°¢ÆWB6–rÒ²F–6³¢Â&#¢Âã¢BÂC¢BÓ°¢f÷"†6öç7B2öb6–w2’°¢–b‡2æ&"ÃÒ&"’6–rÒ3°¢VÇ6R'&V³°¢Ð¢6öç7B&%F–6·2ÒD”4µ5õU%ô$TB¢Bò6–ræB¢6–ræã°¢&WGW&â6–rçF–6²²†&"Ò6–ræ&"’¢&%F–6·3°¢Ð¢Ó°¢f"u$”EôäõDUõD”4µ2Ò°¢#ó"#¢D”4µ5õU%ô$TB¢"À¢#óB#¢D”4µ5õU%ô$TBÀ¢#ó‚#¢D”4µ5õU%ô$TBò"À¢#ób#¢D”4µ5õU%ô$TBòBÀ¢#ó3"#¢D”4µ5õU%ô$TBò‚À¢#ócB#¢D”4µ5õU%ô$TBò`¢Ó°¢f"u$”EôÔôD”d”U%2Ò²&æ÷&ÖÂ"Â&F÷GFVB"Â'G&—ÆWB"Â'7v–ær%Ó°¢f"Ô…ôu$”EôÄ”äU2ÒSc°¢f"×W6–6ÂÒ6Æ72°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂ6W76–öåF‚Â6W76–öåV–BÂG&ç67F–öâÒ…öæÖRÂfâ’Óâfâ‚’’°¢F†—2æ6Æ–VçBÒ6Æ–VçC°¢F†—2ç6W76–öåF‚Ò6W76–öåFƒ°¢F†—2ç6W76–öåV–BÒ6W76–öåV–C°¢F†—2çG&ç67F–öâÒG&ç67F–öã°¢6öç7B÷G2Ò²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÓ°¢F†—2çFV×ôÖÒæWr6öÆÆV7F–öâ†6Æ–VçBÂG·6W76–öåF‡Ò÷FV×õöÖÂ‡’ÓâæWrFV×ôWfVçB†6Æ–VçBÂ’Â÷G2“°¢F†—2çF–ÖU6–væGW&W2ÒæWr6öÆÆV7F–öâ†6Æ–VçBÂG·6W76–öåF‡Ò÷F–ÖU÷6–væGW&W6Â‡’ÓâæWrF–ÖU6–væGW&R†6Æ–VçBÂ’Â÷G2“°¢F†—2æ¶W•6–væGW&W2ÒæWr6öÆÆV7F–öâ†6Æ–VçBÂG·6W76–öåF‡Òö¶W•÷6–væGW&W6Â‡’ÓâæWr¶W•6–væGW&R†6Æ–VçBÂ’Â÷G2“°¢F†—2æ6†÷&G2ÒæWr6†÷&G2†6Æ–VçBÂ6W76–öåF‚Â6W76–öåV–B“°¢F†—2çF–ÖVÆ–æRÒæWrF–ÖVÆ–æR€¢‚’ÓâF†—2çFV×ôÖæ—FV×2À¢‚’ÓâF†—2çF–ÖU6–væGW&W2æ—FV×2À¢†Æ—7FVæW"’ÓâF†—2æöäÖ46†ævR†Æ—7FVæW"¢“°¢Ð¢6Æ–VçC°¢6W76–öåFƒ°¢6W76–öåV–C°¢G&ç67F–öã°¢FV×ôÖ°¢F–ÖU6–væGW&W3°¢¶W•6–væGW&W3°¢ò¢¢ÅTäw26†÷&B'VÆW"â¢ð¢6†÷&G3°¢F–ÖVÆ–æS°¢&VG•&öÖ—6S°¢ò¢¢föÆÆ÷rÖVÖ&W'6†—öb&÷F‚Ö2æBF†Rf–VÆG2F†RF–ÖVÆ–æR&VG2g&öÒV6‚&÷râ¢ð¢öäÖ46†ævR†Æ—7FVæW"’°¢ÆWB&÷w2ÒµÓ°¢6öç7BföÆÆ÷rÒ‚’Óâ°¢f÷"†6öç7BRöb&÷w2’R‚“°¢&÷w2Ò°¢ââçF†—2çFV×ôÖæ—FV×2æfÆDÖ‚‡B’Óâ·BçF–6²ÂBçFV×õÒæÖ‚‡’Óâæöä6†ævR†Æ—7FVæW"’’’À¢ââçF†—2çF–ÖU6–væGW&W2æ—FV×2æfÆDÖ‚‡2’Óâ·2çF–6²Â2æ&"Â2æçVÖW&F÷"Â2æFVæöÖ–æF÷%ÒæÖ‚‡’Óâæöä6†ævR†Æ—7FVæW"’’¢Ó°¢Ó°¢6öç7BÖVÖ&W'6†—Ò‚’Óâ°¢föÆÆ÷r‚“°¢Æ—7FVæW"‚“°¢Ó°¢föÆÆ÷r‚“°¢6öç7BöfeFV×÷2ÒF†—2çFV×ôÖæöä6†ævR†ÖVÖ&W'6†—“°¢6öç7Böfe6–væGW&W2ÒF†—2çF–ÖU6–væGW&W2æöä6†ævR†ÖVÖ&W'6†—“°¢&WGW&â‚’Óâ°¢öfeFV×÷2‚“°¢öfe6–væGW&W2‚“°¢f÷"†6öç7BRöb&÷w2’R‚“°¢&÷w2ÒµÓ°¢Ó°¢Ð¢ò¢¢ÆöBF†RF‡&VRÖ2æBF†R6†÷&B'VÆW"â–FV×÷FVçBâ¢ð¢&VG’‚’°¢F†—2ç&VG•&öÖ—6RóóÒf÷&vWDöäf–ÇW&R€¢&öÖ—6RæÆÂ…·F†—2çFV×ôÖæÆöB‚’ÂF†—2çF–ÖU6–væGW&W2æÆöB‚’ÂF†—2æ¶W•6–væGW&W2æÆöB‚’ÂF†—2æ6†÷&G2æÆöB‚•Ò’çF†Vâ‚‚’Óâfö–B’À¢†f–ÆVB’Óâ°¢–b‡F†—2ç&VG•&öÖ—6RÓÓÒf–ÆVB’F†—2ç&VG•&öÖ—6RÒfö–B°¢Ð¢“°¢&WGW&âF†—2ç&VG•&öÖ—6S°¢Ð¢ò¢ ¢¢%Ò–âVffV7BBF–6¶²6VR´Æ–æ²F–ÖVÆ–æRçFV×ôGÒâF‡&÷w2Væf–Æ&ÆVVçF–À¢¢´Æ–æ²&VG—Ò†2ÆöFVBF†RFV×òÖÂ&F†W"F†â77VÖR#à¢ ¢¢W†×ÆP¢¢v—B6W76–öâæ×W6–6Âç&VG’‚“°¢¢6W76–öâæ×W6–6ÂçFV×ôBƒ“²òòF†R6W76–öâFV×ð¢¢ð¢FV×ôB‡F–6²’°¢&WGW&âF†—2çF–ÖVÆ–æRçFV×ôB‡F–6²“°¢Ð¢÷7B†6öÖÖæBÂ–ÆöB’°¢&WGW&âF†—2æ6Æ–VçBç&rç÷7B†G·F†—2ç6W76–öåF‡ÒòG¶6öÖÖæGÖÂ²6W76–öå÷V–C¢F†—2ç6W76–öåV–BÂââç–ÆöBÒ“°¢Ð¢ò¢ ¢¢F†RFV×òWfVçB–âVffV7BBF–6¶¢F†RÆ7BöæRB÷"&Vf÷&R—BÂ÷"F†Rf—'7Bv†VâF†P¢¢F–6²—2&Vf÷&RF†VÒÆÂâVæFVf–æVFöæÇ’v†–ÆRF†RÖ—2V×G’÷"VæÆöFVBà¢ ¢¢W†×ÆP¢¢6öç7B&÷rÒ6W76–öâæ×W6–6ÂçFV×ôWfVçDB‡6W76–öâçG&ç7÷'BçF–6²“°¢¢ð¢FV×ôWfVçDB‡F–6²’°¢6öç7B&÷w2Ò²ââçF†—2çFV×ôÖæ—FV×5Òæf–ÇFW"‚‡B’ÓâBçF–6²çfÇVRÓÒfö–B’ç6÷'B‚†Â"’ÓâçF–6²çfÇVRÒ"çF–6²çfÇVR“°¢ÆWB&÷rÒ&÷w5³Ó°¢f÷"†6öç7BBöb&÷w2’°¢–b‡BçF–6²çfÇVRÃÒF–6²’&÷rÒC°¢VÇ6R'&V³°¢Ð¢&WGW&â&÷s°¢Ð¢ò¢ ¢¢6†ævRF†RFV×ò–âVffV7BBF–6¶Fò'ÖÂ2ÅTäw2÷vâFV×òf–VÆBFöW3¢—Bw&—FW0¢¢F†RFV×ööbF†BFV×òWfVçB&F†W"F†âFF–æröæR†f7B“R’â–â6–ævÆR×FV×ò6W76–öà¢¢F†B—2F†R6W76–öâFV×òâ&V¦V7G2v—F‚÷WEööe÷&ævVf÷"æöâ×÷6—F—fR÷"æöâÖf–æ—FP¢¢%ÒÂæBæ÷Eöf÷VæFv†VâF†RÖ†2æòWfVçG2–WBà¢ ¢¢W†×ÆP¢¢v—B6W76–öâæ×W6–6Âç&VG’‚“°¢¢v—B6W76–öâæ×W6–6Âç6WEFV×ô–äVffV7DBƒ“bÂ6W76–öâçG&ç7÷'BçF–6²“°¢¢ð¢7–æ26WEFV×ô–äVffV7DB†'ÒÂF–6²’°¢–b‚çVÖ&W"æ—4f–æ—FR†'Ò’ÇÂ'ÒÃÒ’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â'6WEFV×ô–äVffV7DB‚“¢'Ò×W7B&Rf–æ—FRçVÖ&W"â"“°¢6öç7B&÷rÒF†—2çFV×ôWfVçDB‡F–6²“°¢–b‚&÷r’F‡&÷ræWrTW'&÷"‚&æ÷Eöf÷VæB"Â'6WEFV×ô–äVffV7DB‚“¢F†RFV×òÖ†2æòWfVçG3²v—B×W6–6Âç&VG’‚’f—'7B"“°¢v—B&÷rçFV×òç6WB†'Ò“°¢Ð¢ò¢ ¢¢FBFV×òWfVçBBF–6²v—F‚6WE÷FV×ö†FVfVÇC¢F†R6W76–öâ7F'B’âöâF†RÖV7W&V@¢¢'V–ÆB6WE÷FV×öç7vW&VBFWf–6RæFF&6UöW'&÷&²Fò6†ævRF†RFV×ò–âVffV7BÂW6P¢¢´Æ–æ²6WEFV×ô–äVffV7DGÒà¢¢ð¢6WEFV×ò†'ÒÂF–6²Ò’°¢&WGW&âF†—2ç÷7B‚'6WE÷FV×ò"Â²FV×ó¢'ÒÂF–6²Ò“°¢Ð¢FVÆWFUFV×ò‡F–6²’°¢&WGW&âF†—2ç÷7B‚&FVÆWFU÷FV×ò"Â²F–6²Ò“°¢Ð¢ò¢¢6WBF†RF–ÖR6–væGW&Rg&öÒ&&ƒÖ&6VB’â¢ð¢6WEF–ÖU6–væGW&R†çVÖW&F÷"ÂFVæöÖ–æF÷"Â&"Ò’°¢&WGW&âF†—2ç÷7B‚'6WE÷F–ÖU÷6–væGW&R"Â²çVÖW&F÷"ÂFVæöÖ–æF÷"Â&"Ò“°¢Ð¢ò¢ ¢¢6WBF†R¶W’g&öÒF–6¶†FVfVÇC¢F†R6W76–öâ7F'B’æB&W6öÇfRFò—G2&÷röæ6R—B—2–à¢¢´Æ–æ²¶W•6–væGW&W7ÒâÅTä¶VW2öæR¶W’6–væGW&RW"F–6²Â6òöæRÇ&VG’BF–6¶—0¢¢&Ww&—GFVâ–âÆ6R‡F†R6ÖR&÷r’Âæ÷B¦ö–æVB'’6V6öæB†f7B2’âöæRVæFòVçG'’â6†'4æDfÆG6—2âãr6†'2ÂÓââÓp¢¢fÆG2Âf÷"2Ö¦÷"÷"Ö–æ÷"â&V¦V7G2v—F‚÷WEööe÷&ævV&Vf÷&Rç—F†–ær—26VçBf÷"¢¢fÇVR÷WG6–FRF†÷6RÂæöâÖ&ööÆVâ—4Ö–æ÷&÷"æöâÖ–çFVvW"F–6²à¢ ¢¢W†×ÆP¢¢v—B6W76–öâæ×W6–6Âç&VG’‚“°¢¢v—B6W76–öâæ×W6–6Âç6WD¶W•6–væGW&R‚Ó2ÂG'VR“²òò2Ö–æ÷"g&öÒF†R7F'@¢¢6W76–öâæ×W6–6Âæ¶W•6–væGW&TB‡6W76–öâçG&ç7÷'BçF–6²“òç6†'4æDfÆG2çfÇVS²òòÓ0¢¢ð¢7–æ26WD¶W•6–væGW&R‡6†'4æDfÆG2Â—4Ö–æ÷"ÂF–6²Ò’°¢&WV—&UF–6²‡F–6²Â&¶W’6–væGW&RF–6²"“°¢–b‚çVÖ&W"æ—4–çFVvW"‡6†'4æDfÆG2’ÇÂ6†'4æDfÆG2ÂÓrÇÂ6†'4æDfÆG2âr’°¢F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â'6WD¶W•6–væGW&R‚“¢6†'4æDfÆG2×W7B&Râ–çFVvW"g&öÒÓr†fÆG2’Fòr‡6†'2’"“°¢Ð¢–b‡G—Vöb—4Ö–æ÷"ÓÒ&&ööÆVâ"’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â'6WD¶W•6–væGW&R‚“¢—4Ö–æ÷"×W7B&R&ööÆVâ"“°¢v—BF†—2ç÷7B‚'6WEö¶W•÷6–væGW&R"Â²F–6²Â6†'5öæEöfÆG3¢6†'4æDfÆG2Â—5öÖ–æ÷#¢—4Ö–æ÷"Ò“°¢6öç7B—4—BÒ†²’Óâ²çF–6²çfÇVRÓÓÒF–6²bb²ç6†'4æDfÆG2çfÇVRÓÓÒ6†'4æDfÆG2bb²æ—4Ö–æ÷"çfÇVRÓÓÒ—4Ö–æ÷#°¢v—B6WGFÆR‚‚’ÓâF†—2æ¶W•6–væGW&W2æ—FV×2ç6öÖR†—4—B’Â'6WB¶W’6–væGW&R"Â°¢Fƒ¢F†—2æ¶W•6–væGW&W2çF‚À¢&Vg&W6ƒ¢‚’ÓâF†—2æ¶W•6–væGW&W2ç&VÆöB‚’À¢fÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚¢Ò“°¢&WGW&âF†—2æ¶W•6–væGW&W2æ—FV×2æf–æB†—4—B“°¢Ð¢ò¢ ¢¢F†R¶W’6–væGW&R–âVffV7BBF–6¶¢F†RÆ7BöæRB÷"&Vf÷&R—BâVæFVf–æVFv†Và¢¢æöæR—2Â÷"F†RÆ—7B—2æ÷BÆöFVB†v—B×W6–6Âç&VG’‚–f—'7B’à¢ ¢¢W†×ÆP¢¢6öç7B¶W’Ò6W76–öâæ×W6–6Âæ¶W•6–væGW&TB‡6W76–öâçG&ç7÷'BçF–6²“°¢¢¶W’bbG¶¶W’ç6†'4æDfÆG2çfÇVWÒG¶¶W’æ—4Ö–æ÷"çfÇVRòvÖ–æ÷"r¢vÖ¦÷"wÖ°¢¢ð¢¶W•6–væGW&TB‡F–6²’°¢ÆWBf÷VæC°¢f÷"†6öç7B²öbF†—2æ¶W•6–væGW&W2æ—FV×2’°¢6öç7BBÒ²çF–6²çfÇVS°¢–b†BÓÓÒfö–BÇÂBâF–6²’6öçF–çVS°¢–b†f÷VæBÓÓÒfö–BÇÂBâf÷VæBçF–6²çfÇVR’f÷VæBÒ³°¢Ð¢&WGW&âf÷VæC°¢Ð¢ò¢ ¢¢FVÆWFRF†RF–ÖR6–væGW&RF†B7F'G2B&&æB&W6öÇfRöæ6R—B†2ÆVg@¢¢´Æ–æ²F–ÖU6–væGW&W7ÒâF†R6–væGW&W2gFW"—B¶VWF†V—"&"çVÖ&W'2æBÖ÷fRFòF†P¢¢F–6·2F†RV&Æ–W"6–væGW&Ræ÷rv—fW2F†VÒÂ2ÅTäw2'VÆW"FöW2†f7BSB’âöæRVæFð¢¢VçG'’â&V¦V7G2v—F‚æ÷Eöf÷VæFv†VâæòÆöFVB6–væGW&R7F'G2B&&„ÅTäç7vW'0¢¢7V66W72æB6†ævW2æ÷F†–ær’ÂæBv—F‚÷WEööe÷&ævVf÷"F†R6W76–öâw2f—'7B6–væGW&RÀ¢¢v†–6‚WfW'’&"—26÷VçFVBg&öÒà¢ ¢¢W†×ÆP¢¢v—B6W76–öâæ×W6–6Âç&VG’‚“°¢¢v—B6W76–öâæ×W6–6Âç6WEF–ÖU6–væGW&Rƒ2ÂBÂ’“°¢¢v—B6W76–öâæ×W6–6ÂæFVÆWFUF–ÖU6–væGW&Rƒ’“²òò&6²FòF†R6–væGW&R&Vf÷&R&"¢¢ð¢7–æ2FVÆWFUF–ÖU6–væGW&R†&"’°¢–b‚çVÖ&W"æ—4–çFVvW"†&"’’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â&FVÆWFUF–ÖU6–væGW&R‚“¢&"×W7B&Râ–çFVvW""“°¢6öç7B&÷w2Ò²ââçF†—2çF–ÖU6–væGW&W2æ—FV×5Òæf–ÇFW"‚‡2’Óâ2çF–6²çfÇVRÓÒfö–B’ç6÷'B‚†Â"’ÓâçF–6²çfÇVRÒ"çF–6²çfÇVR“°¢6öç7B&÷rÒ&÷w2æf–æB‚‡2’Óâ2æ&"çfÇVRÓÓÒ&"“°¢–b‚&÷r’F‡&÷ræWrTW'&÷"‚&æ÷Eöf÷VæB"ÂFVÆWFUF–ÖU6–væGW&R‚“¢æòF–ÖR6–væGW&R7F'G2B&"G¶&'Ó²v—B×W6–6Âç&VG’‚’f—'7F“°¢–b‡&÷rÓÓÒ&÷w5³Ò’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â&FVÆWFUF–ÖU6–væGW&R‚“¢F†Rf—'7BF–ÖR6–væGW&R6ææ÷B&RFVÆWFVC²6WB—B–ç7FVB"“°¢v—BF†—2ç÷7B‚&FVÆWFU÷F–ÖU÷6–væGW&R"Â²&"Ò“°¢v—B6WGFÆR‚‚’ÓâF†—2çF–ÖU6–væGW&W2æ—FV×2ç6öÖR‚‡2’Óâ2æ&"çfÇVRÓÓÒ&"’Â&FVÆWFRF–ÖR6–væGW&R"Â°¢Fƒ¢F†—2çF–ÖU6–væGW&W2çF‚À¢&Vg&W6ƒ¢‚’ÓâF†—2çF–ÖU6–væGW&W2ç&VÆöB‚’À¢fÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚¢Ò“°¢Ð¢ò¢ ¢¢FVÆWFRF†R¶W’6–væGW&RBF–6¶æB&W6öÇfRöæ6R—B†2ÆVgB´Æ–æ²¶W•6–væGW&W7Òà¢¢öæRVæFòVçG'’â&V¦V7G2v—F‚÷WEööe÷&ævVf÷"F–6²ÂF†R6W76–öâw2¶W’Âv†–6‚ÅTä¢¢&VgW6W2FòFVÆWFR†6†ævR—Bv—F‚´Æ–æ²6WD¶W•6–væGW&WÒ’ÂæBv—F‚æ÷Eöf÷VæFv†Vâæð¢¢ÆöFVB¶W’6–væGW&R—2BF–6¶†f7BSB’à¢ ¢¢W†×ÆP¢¢v—B6W76–öâæ×W6–6Âç&VG’‚“°¢¢6öç7B¶W’Ò6W76–öâæ×W6–6Âæ¶W•6–væGW&TB‡6W76–öâçG&ç7÷'BçF–6²“°¢¢–b†¶W’bb¶W’çF–6²çfÇVRÓÒ’v—B6W76–öâæ×W6–6ÂæFVÆWFT¶W•6–væGW&R†¶W’çF–6²çfÇVR“°¢¢ð¢7–æ2FVÆWFT¶W•6–væGW&R‡F–6²’°¢&WV—&UF–6²‡F–6²Â&¶W’6–væGW&RF–6²"“°¢–b‡F–6²ÓÓÒ’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â&FVÆWFT¶W•6–væGW&R‚“¢F†R¶W’BF–6²6ææ÷B&RFVÆWFVC²6WB—B–ç7FVB"“°¢–b‚F†—2æ¶W•6–væGW&W2æ—FV×2ç6öÖR‚†²’Óâ²çF–6²çfÇVRÓÓÒF–6²’’F‡&÷ræWrTW'&÷"‚&æ÷Eöf÷VæB"ÂFVÆWFT¶W•6–væGW&R‚“¢æò¶W’6–væGW&RBF–6²G·F–6·Ó²v—B×W6–6Âç&VG’‚’f—'7F“°¢v—BF†—2ç÷7B‚&FVÆWFUö¶W•÷6–væGW&R"Â²F–6²Ò“°¢v—B6WGFÆR‚‚’ÓâF†—2æ¶W•6–væGW&W2æ—FV×2ç6öÖR‚†²’Óâ²çF–6²çfÇVRÓÓÒF–6²’Â&FVÆWFR¶W’6–væGW&R"Â°¢Fƒ¢F†—2æ¶W•6–væGW&W2çF‚À¢&Vg&W6ƒ¢‚’ÓâF†—2æ¶W•6–væGW&W2ç&VÆöB‚’À¢fÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚¢Ò“°¢Ð¢ò¢¢Ö÷fR&"öæRFòF–6¶â¢ð¢6WD&$öæR‡F–6²’°¢&WGW&âF†—2ç÷7B‚'6WEö&%ööæR"Â²F–6²Ò“°¢Ð¢6WGFÆT6†÷&G2†FöæRÂv†B’°¢&WGW&â6WGFÆR†FöæRÂv†BÂ°¢Fƒ¢F†—2æ6†÷&G2çF‚À¢&Vg&W6ƒ¢‚’ÓâF†—2æ6†÷&G2ç&VÆöB‚’À¢fÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚¢Ò“°¢Ð¢†46†÷&B‡F–6²ÂæÖRÂg&W6‚Ò‚’ÓâG'VR’°¢6öç7BvçFVBÒæ÷&ÖÆ—¦T6†÷&DæÖS"†æÖR“°¢&WGW&âF†—2æ6†÷&G2æ—FV×2ç6öÖR‚†2’Óâ2æÆö6F–öâçfÇVRÓÓÒF–6²bb2ææÖRçfÇVRÓÓÒvçFVBbbg&W6‚†2’“°¢Ð¢ò¢ ¢¢FB6†÷&BFòF†R6†÷&B'VÆW"BF–6¶æB&W6öÇfRFò—Böæ6R—B—2–â´Æ–æ²6†÷&G7Òà¢¢6†÷&BÇ&VG’BF–6¶—2&WÆ6VBÂ2–âÅTä†f7B’âöæRVæFòVçG'’à¢ ¢¢W†×ÆP¢¢6öç7B6†÷&BÒv—B6W76–öâæ×W6–6ÂæFD6†÷&B„ÇVæåt„ôÄUôäõDR¢BÂtÓrr“°¢¢ð¢7–æ2FD6†÷&B‡F–6²ÂæÖR’°¢&WV—&UF–6²‡F–6²Â&6†÷&BF–6²"“°¢–b‡G—VöbæÖRÓÒ'7G&–ær"ÇÂæÖRçG&–Ò‚’ÓÓÒ""’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â&6†÷&BæÖR×W7B&RæöâÖV×G’6†÷&BæÖR"“°¢6öç7B&Vf÷&RÒæWr6WB‡F†—2æ6†÷&G2æ—FV×2æÖ‚†2’Óâ2æ–B’“°¢v—BF†—2ç÷7B‚'6WEö6†÷&B"Â²Æö6F–öã¢F–6²ÂæÖRÒ“°¢6öç7Bg&W6‚Ò†2’Óâ&Vf÷&Ræ†2†2æ–B“°¢v—BF†—2ç6WGFÆT6†÷&G2‚‚’ÓâF†—2æ†46†÷&B‡F–6²ÂæÖRÂg&W6‚’Â&FB6†÷&B"“°¢&WGW&âF†—2æ6†÷&G2æ—FV×2æf–æB‚†2’Óâ2æÆö6F–öâçfÇVRÓÓÒF–6²bbg&W6‚†2’“°¢Ð¢ò¢ ¢¢w&—FR6†÷&B&öw&W76–öâ2öæRVæFòVçG'’âV6‚6†÷&B&WÆ6W2ç’6†÷&BB—G2F–6²à¢¢v—F‚&WÆ6U&ævS¢·7F'BÂ7F÷ÖÂWfW'’÷F†W"6†÷&Bg&öÒ7F'FWFò†æ÷B–æ6ÇVF–ær¢¢7F÷—2FVÆWFVBf—'7BÂ6òF†R7â†öÆG2W†7FÇ’F†R&öw&W76–öââ6†÷&G2Ç&VG’öâF†P¢¢'VÆW"26¶VB&Ræ÷B&Ww&—GFVâÂæB6ÆÂF†B6†ævW2æ÷F†–ærÖ¶W2æòVæFòVçG'’à¢¢&W6öÇfW2öæ6R´Æ–æ²6†÷&G7Ò6†÷w2F†R&W7VÇBà¢ ¢¢W†×ÆP¢¢6öç7B&"ÒÇVæåt„ôÄUôäõDS°¢¢v—B6W76–öâæ×W6–6Âç6WD6†÷&G2€¢¢²t2rÂtÒrÂtbrÂtruÒæÖ‚†æÖRÂ’’Óâ‡²F–6³¢’¢&"ÂæÖRÒ’’À¢¢²&WÆ6U&ævS¢³ÂB¢&%ÒÒÀ¢¢“°¢¢ð¢7–æ26WD6†÷&G2†6†÷&G2Â÷F–öç2Ò·Ò’°¢6†V6´6†÷&E7V72†6†÷&G2“°¢6öç7B&ævRÒ÷F–öç2ç&WÆ6U&ævS°¢–b‡&ævR’°¢&WV—&UF–6²‡&ævU³ÒÂ'&WÆ6U&ævR7F'B"“°¢&WV—&UF–6²‡&ævU³ÒÂ'&WÆ6U&ævR7F÷"“°¢Ð¢6öç7BF–6·2ÒæWr6WB†6†÷&G2æÖ‚†2’Óâ2çF–6²’“°¢6öç7B–å&ævRÒ†2’Óâ&ævRÓÒfö–Bbb†2æÆö6F–öâçfÇVRóò’ãÒ&ævU³Òbb†2æÆö6F–öâçfÇVRóò’Â&ævU³Ó°¢6öç7B7FÆRÒF†—2æ6†÷&G2æ—FV×2æf–ÇFW"‚†2’Óâ–å&ævR†2’bbF–6·2æ†2†2æÆö6F–öâçfÇVRóò’“°¢6öç7B7FÆT–G2ÒæWr6WB‡7FÆRæÖ‚†2’Óâ2æ–B’“°¢6öç7Bw&—FW2Ò6†÷&G2æf–ÇFW"‚†2’ÓâF†—2æ†46†÷&B†2çF–6²Â2ææÖR’“°¢–b‡7FÆRæÆVæwF‚ÓÓÒbbw&—FW2æÆVæwF‚ÓÓÒ’&WGW&ã°¢v—BF†—2çG&ç67F–öâ†÷F–öç2çVæFôæÖRóò%6WB6†÷&G2"Â7–æ2‚’Óâ°¢f÷"†6öç7B2öb7FÆR’v—BF†—2ç÷7B‚&FVÆWFUö6†÷&B"Â²&÷v–C¢2ç&÷v–BçfÇVRóòçVÖ&W"†2æ–B’Ò“°¢f÷"†6öç7B2öbw&—FW2’v—BF†—2ç÷7B‚'6WEö6†÷&B"Â²Æö6F–öã¢2çF–6²ÂæÖS¢2ææÖRÒ“°¢Ò“°¢v—BF†—2ç6WGFÆT6†÷&G2€¢‚’Óâ6†÷&G2æWfW'’‚†2’ÓâF†—2æ†46†÷&B†2çF–6²Â2ææÖR’’bbF†—2æ6†÷&G2æ—FV×2ç6öÖR‚†2’Óâ7FÆT–G2æ†2†2æ–B’’À¢'6WB6†÷&G2 ¢“°¢Ð¢ò¢ ¢¢FVÆWFRWfW'’6†÷&BöâF†R'VÆW"2öæRVæFòVçG'’‚$6ÆV"6†÷&G2"’à¢ ¢¢W†×ÆRv—B6W76–öâæ×W6–6Âæ6ÆV$6†÷&G2‚“°¢¢ð¢7–æ26ÆV$6†÷&G2‚’°¢v—BF†—2ç÷7B‚&FVÆWFUö6†÷&B"Â²ÆÃ¢G'VRÒ“°¢v—BF†—2ç6WGFÆT6†÷&G2‚‚’ÓâF†—2æ6†÷&G2æ—FV×2æÆVæwF‚ÓÓÒÂ&6ÆV"6†÷&G2"“°¢Ð¢ò¢¢–çFW&æÂ¢ð¢F—7÷6R‚’°¢F†—2æ6†÷&G2æF—7÷6R‚“°¢F†—2çFV×ôÖæF—7÷6R‚“°¢F†—2çF–ÖU6–væGW&W2æF—7÷6R‚“°¢F†—2æ¶W•6–væGW&W2æF—7÷6R‚“°¢Ð¢Ó° ¢òò7&2öÖöFVÂ÷v÷&·76RçG0¢f"6W76–öå6¶vRÒ6Æ72W‡FVæG2æöFR°¢V–C°¢f–ÆTæÖS°¢F—&V7F÷'•Fƒ°¢6W76–öåG—S°¢f7F÷'“°¢ff÷&—FS°¢6öÖÖVçG3°¢7&VFVC°¢ÖöF–f–VC°¢Æ7D÷VæVC°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂF‚’°¢7WW"†6Æ–VçBÂF‚“°¢F†—2çV–BÒF†—2ç&÷‚'V–B"“°¢F†—2æf–ÆTæÖRÒF†—2ç&÷‚&f–ÆUöæÖR"“°¢F†—2æF—&V7F÷'•F‚ÒF†—2ç&÷‚&F—&V7F÷'•÷F‚"“°¢F†—2ç6W76–öåG—RÒF†—2ç&÷‚'6W76–öå÷G—R"“°¢F†—2æf7F÷'’ÒF†—2ç&÷‚&f7F÷'’"“°¢F†—2æff÷&—FRÒF†—2çw&—F&ÆU&÷‚&ff÷&—FR"“°¢F†—2æ6öÖÖVçG2ÒF†—2çw&—F&ÆU&÷‚&6öÖÖVçG2"“°¢F†—2æ7&VFVBÒF†—2ç&÷‚&7&VFVB"“°¢F†—2æÖöF–f–VBÒF†—2ç&÷‚&ÖöF–f–VB"“°¢F†—2æÆ7D÷VæVBÒF†—2ç&÷‚&Æ7Eö÷VæVB"“°¢Ð¢ò¢¢F—7Æ’æÖRv—F†÷WBF†RæÇVæ÷"æÇVæFV×ÆFVW‡FVç6–öââ¢ð¢vWBæÖR‚’°¢&WGW&â‡F†—2æf–ÆTæÖRçfÇVRóòF†—2æ–B’ç&WÆ6R‚õÂæÇVæ‡FV×ÆFR“òBòÂ""“°¢Ð¢Ó°¢f"v÷&·76RÒ6Æ72W‡FVæG2æöFR°¢ò¢¢ÆÂ6¶vW2âÆ&vS²&VfW"´Æ–æ²VW'—Ò÷"´Æ–æ²&V6VçGÒVæÆW72–÷RæVVBÆ—fRWFFW2â¢ð¢6¶vW3°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçB’°¢7WW"†6Æ–VçBÂ"÷v÷&·76R"“°¢F†—2ç6¶vW2ÒæWr6öÆÆV7F–öâ†6Æ–VçBÂ"÷v÷&·76R÷6W76–öç2"Â‡’ÓâæWr6W76–öå6¶vR†6Æ–VçBÂ’Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢Ð¢ò¢¢VW'’F†Rv÷&·76RFF&6Râ6öÇVÖæ"öâF†Rv—&S²&÷w2†W&Râ¢ð¢7–æ2VW'’†÷F–öç2Ò·Ò’°¢6öç7B–ÆöBÒ²F&ÆUö–C¢÷F–öç2çF&ÆRóò'6W76–öç2"ÂFw3¢G'VRÂ–æ6ÇVFUööæÆ–æS¢G'VRÓ°¢–b†÷F–öç2ç6W76–öå6¶vUV–BÓÒfö–B’–ÆöE²'6W76–öå÷6¶vU÷V–B%ÒÒ÷F–öç2ç6W76–öå6¶vUV–C°¢–b†÷F–öç2æf7F÷'’ÓÒfö–B’–ÆöE²&f7F÷'’%ÒÒ÷F–öç2æf7F÷'“°¢–b†÷F–öç2æff÷&—FRÓÒfö–B’–ÆöE²&ff÷&—FR%ÒÒ÷F–öç2æff÷&—FS°¢–b†÷F–öç2çFw2ÓÒfö–B’–ÆöE²'Fr%ÒÒ÷F–öç2çFw3°¢–b†÷F–öç2æç•FrÓÒfö–B’–ÆöE²'Væ–öâ%ÒÒ÷F–öç2æç•Fs°¢–b†÷F–öç2ç6V&6‚ÓÒfö–B’–ÆöE²'6V&6‚%ÒÒ÷F–öç2ç6V&6ƒ°¢–b†÷F–öç2æ÷&FW$'’ÓÒfö–B’–ÆöE²&÷&FW%ö'’%ÒÒ÷F–öç2æ÷&FW$'“°¢–b†÷F–öç2æ÷&FW$2ÓÒfö–B’–ÆöE²&÷&FW%ö2%ÒÒ÷F–öç2æ÷&FW$3°¢–b†÷F–öç2æÆ7D÷VæVDÖ–âÓÒfö–B’–ÆöE²&Æ7Eö÷VæVEöÖ–â%ÒÒ÷F–öç2æÆ7D÷VæVDÖ–ã°¢–b†÷F–öç2æÆ–Ö—BÓÒfö–B’–ÆöE²&Æ–Ö—B%ÒÒ÷F–öç2æÆ–Ö—C°¢6öç7B&WÇ’Òv—BF†—2ç÷7B‚'VW'’"Â–ÆöB“°¢&WGW&â&÷w4g&öÓ"‡&WÇ“òç&W7VÇG2“°¢Ð¢ò¢¢Ö÷7B&V6VçFÇ’÷VæVB6¶vW2ÂæWvW7Bf—'7Bâ¢ð¢&V6VçB†Æ–Ö—BÒ#’°¢&WGW&âF†—2çVW'’‡²÷&FW$'“¢&Æ7Eö÷VæVB"Â÷&FW$3¢&FW62"ÂÆ–Ö—BÒ“°¢Ð¢ò¢ ¢¢F†R6W76–öâFV×ÆFW2†æÇVæFV×ÆFV6¶vW2’öâF—6²Âf÷ ¢¢6W76–öç2æ7&VFTg&öÕFV×ÆFR‚–âFV×ÆFRw2V–F—27F÷&VB–ç6–FRF†R6¶vRÂ6ò—B—0¢¢F†R6ÖRöâWfW'’Ö6†–æRæB7W'f—fW2&VæÖRà¢ ¢¢Fv¶VW2F†RFV×ÆFW26''––ærF†BFrÂæBf7F÷'–F†RöæW2ÅTä6†—2†G'VV¢¢÷"F†RW6W"w2†fÇ6V“²ÅTäf–ÇFW'2&÷F‚—G6VÆb†f7Bc"’âÅTä&W7F×2—G2f7F÷'¢¢FV×ÆFW2rV–G2v†Vâ—B—2'V–ÇBÂ6òFr—2F†R7FVF–W"v’Fòf–æBöæRöbF†÷6Rà¢ ¢¢W†×ÆP¢¢6öç7BFV×ÆFRÒ†v—BÇVæçv÷&·76RçFV×ÆFW2‚’’æf–æB‚‡B’ÓâBçV–BÓÓÒÕ•õDTÕÄDUõT”B“°¢¢–b‡FV×ÆFR’v—BÇVæç6W76–öç2æ7&VFTg&öÕFV×ÆFR‡²FV×ÆFU6¶vUV–C¢FV×ÆFRçV–BÂæÖS¢t×’6öærrÒ“°¢¢6öç7B¶'&ö6‡W&UÒÒv—BÇVæçv÷&·76RçFV×ÆFW2‡²Fs¢v'&ö6‡W&RrÂf7F÷'“¢G'VRÒ“°¢¢ð¢7–æ2FV×ÆFW2†÷F–öç2Ò·Ò’°¢6öç7B–ÆöBÒ²F&ÆUö–C¢'6W76–öç2"Â6W76–öå÷G—S¢'6W76–öå÷FV×ÆFR"ÂFw3¢G'VRÂ–æ6ÇVFUööæÆ–æS¢G'VRÓ°¢–b†÷F–öç2çFrÓÒfö–B’°¢–b‡G—Vöb÷F–öç2çFrÓÒ'7G&–ær"ÇÂ÷F–öç2çFrçG&–Ò‚’ÓÓÒ""’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â'FV×ÆFW2‚“¢Fr×W7B&RæöâÖV×G’7G&–ær"“°¢–ÆöE²'Fr%ÒÒ÷F–öç2çFs°¢Ð¢–b†÷F–öç2æf7F÷'’ÓÒfö–B’–ÆöE²&f7F÷'’%ÒÒ÷F–öç2æf7F÷'“°¢6öç7B&WÇ’Òv—BF†—2ç÷7B‚'VW'’"Â–ÆöB“°¢&WGW&â&÷w4g&öÓ"‡&WÇ“òç&W7VÇG2’æf–ÇFW"‚‡&÷r’Óâ&÷ræöæÆ–æRbb—56W76–öåFV×ÆFR‡&÷rç6W76–öåG—R’bb†÷F–öç2æf7F÷'’ÓÓÒfö–BÇÂ&÷ræf7F÷'’ÓÓÒ÷F–öç2æf7F÷'’’“°¢Ð¢ò¢ ¢¢Fr6W76–öâ6¶vRÂ2FV×ÆFR÷"6W76–öâ—2FvvVBf÷"´Æ–æ²FV×ÆFW7Òæ@¢¢´Æ–æ²VW'—ÒFòf–æB†f7Bc’âÅTäw&—FW2F†RFr–çFòF†R6¶vRw2ÖWFFFÂ6ò—@¢¢G&fVÇ2v—F‚—Bâ&V¦V7G2v—F‚V7'bç&VEööæÇ•÷&÷W'G–f÷"f7F÷'’6¶vRæ@¢¢FWf–6RæFF&6UöW'&÷&f÷"âVæ¶æ÷vâöæRà¢ ¢¢W†×ÆRv—BÇVæçv÷&·76RæFEFr‡6W76–öâç6W76–öå6¶vUV–BçfÇVRÂv'&ö6‡W&Rr“°¢¢ð¢7–æ2FEFr‡6¶vUV–BÂFr’°¢–b‡G—Vöb6¶vUV–BÓÒ'7G&–ær"ÇÂ6¶vUV–BÓÓÒ""’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â&FEFr‚“¢6¶vUV–B×W7B&R6W76–öâ6¶vRV–B"“°¢–b‡G—VöbFrÓÒ'7G&–ær"ÇÂFrçG&–Ò‚’ÓÓÒ""’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â&FEFr‚“¢Fr×W7B&RæöâÖV×G’7G&–ær"“°¢v—BF†—2ç÷7B‚&FE÷Fr"Â²FrÂ6W76–öå÷6¶vU÷V–C¢6¶vUV–BÒ“°¢Ð¢ò¢ ¢¢F†RÖ÷7B&V6VçFÇ’÷VæVB6¶vW22Æ—fRÆ—7BÂæWvW7Bf—'7BÂv—F‚÷Vå6W76–öåV–Föà¢¢F†R&÷w2F†B&R÷Vâæ÷râ—BVW&–W2v–âv†VæWfW"6W76–öâ—2÷VæVBÂ6Æ÷6VB÷ ¢¢7v—F6†VBFò„ÅTäÖ÷fW2Æ7Eö÷VæVFF†Vâ’ÂæBöâ&Vg&W6‚‚–â6ÆÂF—7÷6R‚–v†Và¢¢FöæRà¢ ¢¢W†×ÆP¢¢6öç7B&V6VçBÒv—BÇVæçv÷&·76Rç&V6VçDÆ—7Bƒ“°¢¢6öç7BG&rÒ‚’ÓâÆ—7Bç&WÆ6T6†–ÆG&Vâ‚ââç&V6VçBæ—FV×2æÖ‚‡"’Óâ&÷r‡"ææÖRÂ"æ÷Vå6W76–öåV–BÓÒVæFVf–æVB’’“°¢¢&V6VçBæöä6†ævR†G&r“°¢¢G&r‚“°¢¢ð¢7–æ2&V6VçDÆ—7B†Æ–Ö—BÒ#’°¢6öç7BÆ—7BÒæWr&V6VçE6W76–öç2‡F†—2ÂÆ–Ö—B“°¢v—BÆ—7Bç7F'B‚“°¢&WGW&âÆ—7C°¢Ð¢ò¢ ¢¢v†BFVÆWFUVçW6VDÖVF–v÷VÆB&VÖ÷fRg&öÒ6¶vRÂv—F†÷WB&VÖ÷f–ærç—F†–ær„ÅTäw0¢¢&RÖfÆ–v‡BÂf7B#C’âVçW6VEV–G6æB¶WFæVVBÅTäF†BÆ—7G2f–ÆW3²âöÆFW"öæP¢¢ç7vW'2F†R6÷VçG2öæÇ’æBÆVfW2&÷F‚VæFVf–æVFà¢ ¢¢ÅTä¶VW2f–ÆRF†BF†R6W76–öâW6W2æ÷rÂF†BVæFò÷"6fVBfW'6–öâ6÷VÆB'&–æp¢¢&6²Â÷"F†BöæÇ’âWFòÖ&6·WW6W3²¶WFv—fW2F†R&V6öâf÷"V6‚à¢ ¢¢W†×ÆP¢¢6öç7BÆâÒv—BÇVæçv÷&·76RçVçW6VDÖVF–‡6W76–öâç6W76–öå6¶vUV–BçfÇVR“°¢¢ÆâçVçW6VD6÷VçC²òòf–ÆW2F†Bv÷VÆBvð¢¢ÆâçVçW6VEV–G3òæÖ‚‡V–B’Óâ6÷W&6W2æ'”–B‡V–B“òæF—7Æ”æÖRçfÇVR“°¢¢Æâæ¶WCòæf–ÇFW"‚†²’Óâ²ç&V6öâÓÓÒwVæFòr“²òòg&VVB'’6ÆV&–ærVæFð¢¢ð¢7–æ2VçW6VDÖVF–‡6¶vUV–BÂ÷F–öç2Ò·Ò’°¢6öç7B¶rÒ&WV—&U6¶vUV–B‡6¶vUV–BÂ'VçW6VDÖVF–"“°¢6öç7B–ÆöBÒ²6W76–öå÷6¶vU÷V–C¢¶rÂ&UöfÆ–v‡C¢G'VRÓ°¢–b†÷F–öç2æ6ÆV%VæFò’–ÆöE²&6ÆV%÷VæFò%ÒÒG'VS°¢&WGW&âVçW6VDÖVF–g&öÒ†v—BF†—2ç÷7B‚&FVÆWFU÷VçW6VEöÖVF–"Â–ÆöB’“°¢Ð¢ò¢ ¢¢&VÖ÷fR6¶vRw2VçW6VBVF–òf–ÆW2„ÅTäw2FVÆWFRVçW6VBÖVF–Âf7B#C’â'’FVfVÇ@¢¢F†W’vòFòF†RG&6‚Â–â#Ç6W76–öãâ…VçW6VBÖVF–’"föÆFW#²FõG&6ƒ¢fÇ6VFVÆWFW2F†VÐ¢¢f÷"vööBâ6ÆV%VæFöf—'7B6ÆV'2F†R6W76–öâw2VæFò†—7F÷'’Â6òf–ÆW2öæÇ’VæFò¶WBvð¢¢Föó²FVÆWFTWFô&6·W6Ç6ò&VÖ÷fW2F†RWFòÖ&6·W2F†B&RÆÂF†BW6W2f–ÆRÀ¢¢v†W&RÅTäÆÆ÷w2—Bâç7vW'2v†Bv2&VÖ÷fVBà¢ ¢¢W†×ÆP¢¢6öç7BFöæRÒv—BÇVæçv÷&·76RæFVÆWFUVçW6VDÖVF–‡¶uV–BÂ²FõG&6ƒ¢G'VRÒ“°¢¢6öç6öÆRæÆör†G¶FöæRçVçW6VD6÷VçGÒf–ÆW2Ö÷fVBFòF†RG&6†“°¢¢ð¢7–æ2FVÆWFUVçW6VDÖVF–‡6¶vUV–BÂ÷F–öç2Ò·Ò’°¢6öç7B¶rÒ&WV—&U6¶vUV–B‡6¶vUV–BÂ&FVÆWFUVçW6VDÖVF–"“°¢6öç7B–ÆöBÒ²6W76–öå÷6¶vU÷V–C¢¶rÂW&ÖæVçFÇ•öFVÆWFS¢÷F–öç2çFõG&6‚ÓÓÒfÇ6RÓ°¢–b†÷F–öç2æ6ÆV%VæFò’–ÆöE²&6ÆV%÷VæFò%ÒÒG'VS°¢–b†÷F–öç2æFVÆWFTWFô&6·W2’–ÆöE²&FVÆWFUöWFõö&6·W2%ÒÒG'VS°¢&WGW&âVçW6VDÖVF–g&öÒ†v—BF†—2ç÷7B‚&FVÆWFU÷VçW6VEöÖVF–"Â–ÆöB’“°¢Ð¢ò¢¢gVÆÂ×FW‡B6V&6‚÷fW"6W76–öâÖWFFFâ¢ð¢7–æ26V&6‚‡FW‡B’°¢&WGW&âF†—2ç÷7B‚&gVÆÅ÷FW‡E÷6V&6‚"Â²6V&6…÷FW‡C¢FW‡BÒ“°¢Ð¢&VÆV6R‚’°¢F†—2ç6¶vW2æF—7÷6R‚“°¢Ð¢Ó°¢gVæ7F–öâ&WV—&U6¶vUV–B‡6¶vUV–BÂv†B’°¢–b‡G—Vöb6¶vUV–BÓÒ'7G&–ær"ÇÂ6¶vUV–BçG&–Ò‚’ÓÓÒ""’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"ÂG·v†GÒ‚“¢6¶vUV–B×W7B&R6W76–öâ6¶vRV–F“°¢&WGW&â6¶vUV–Bç&WÆ6TÆÂ‚"Ò"Â""“°¢Ð¢gVæ7F–öâVçW6VDÖVF–g&öÒ‡&WÇ’’°¢6öç7B"Ò&WÇ’óò·Ó°¢6öç7BçVÓ"Ò‡b’ÓâG—VöbbÓÓÒ&çVÖ&W""òb¢°¢6öç7BVçW6VBÒ'&’æ—4'&’‡%²'VçW6VEöf–ÆW2%Ò’ò%²'VçW6VEöf–ÆW2%Òæf–ÇFW"‚‡R’ÓâG—VöbRÓÓÒ'7G&–ær"’¢fö–B°¢6öç7B¶WBÒ'&’æ—4'&’‡%²&¶WEöf–ÆW2%Ò’ò%²&¶WEöf–ÆW2%ÒæfÆDÖ‚†²’Óâ°¢6öç7BRÒ³°¢&WGW&âRbbG—VöbRçV–BÓÓÒ'7G&–ær"ò´ö&¦V7Bæg&VW¦R‡²V–C¢RçV–BÂ&V6öã¢G—VöbRç&V6öâÓÓÒ'7G&–ær"òRç&V6öâ¢'Væ¶æ÷vâ"Ò•Ò¢µÓ°¢Ò’¢fö–B°¢&WGW&âö&¦V7Bæg&VW¦R‡°¢F÷FÄf–ÆW3¢çVÓ"‡%²'F÷FÅöf–ÆW2%Ò’À¢VçW6VD6÷VçC¢çVÓ"‡%²'F÷FÅ÷VçW6VEöf–ÆW2%Ò’À¢öæÇ”–ä&6·W46÷VçC¢çVÓ"‡%²&f–ÆW5ööæÇ•ö–åö&6·W2%Ò’À¢VçW6VEV–G3¢VçW6VBbbö&¦V7Bæg&VW¦R‡VçW6VB’À¢¶WC¢¶WBbbö&¦V7Bæg&VW¦R†¶WB¢Ò“°¢Ð¢f"&V6VçE6W76–öç2Ò6Æ72°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"‡v÷&·76RÂÆ–Ö—B’°¢F†—2çv÷&·76RÒv÷&·76S°¢F†—2æÆ–Ö—BÒÆ–Ö—C°¢Ð¢v÷&·76S°¢Æ–Ö—C°¢&÷w2ÒµÓ°¢Æ—7FVæW'2Òò¢õõU$Uõò¢òæWr6WB‚“°¢&VÆV6W2ÒµÓ°¢F–ÖW#°¢vVæW&F–öâÒ°¢F—7÷6VBÒfÇ6S°¢ò¢¢–çFW&æÂ¢ð¢7–æ27F'B‚’°¢6öç7B6W76–öç2ÒF†—2çv÷&·76Ræ6Æ–VçBç6W76–öç3°¢v—B6W76–öç2ç&VG’‚“°¢6öç7Bv–âÒ‚’ÓâF†—2ç66†VGVÆR‚“°¢F†—2ç&VÆV6W2çW6‚‡6W76–öç2æöä6†ævR†v–â’Â6W76–öç2æfö7W6VEV–Bæöä6†ævR†v–â’“°¢v—BF†—2ç&Vg&W6‚‚“°¢Ð¢vWB—FV×2‚’°¢&WGW&âF†—2ç&÷w3°¢Ð¢vWBfÇVR‚’°¢&WGW&âF†—2ç&÷w3°¢Ð¢'”–B‡6¶vUV–B’°¢6öç7BvçBÒ6¶vUV–Bç&WÆ6TÆÂ‚"Ò"Â""’çFôÆ÷vW$66R‚“°¢&WGW&âF†—2ç&÷w2æf–æB‚‡"’Óâ"çV–Bç&WÆ6TÆÂ‚"Ò"Â""’çFôÆ÷vW$66R‚’ÓÓÒvçB“°¢Ð¢öä6†ævR†Æ—7FVæW"’°¢F†—2æÆ—7FVæW'2æFB†Æ—7FVæW"“°¢&WGW&â‚’Óâ°¢F†—2æÆ—7FVæW'2æFVÆWFR†Æ—7FVæW"“°¢Ó°¢Ð¢ò¢¢VW'’v–âæ÷râ¢ð¢7–æ2&Vg&W6‚‚’°¢6öç7BvVæW&F–öâÒ²·F†—2ævVæW&F–öã°¢6öç7B&÷w2Òv—BF†—2çv÷&·76Rç&V6VçB‡F†—2æÆ–Ö—B“°¢–b‡F†—2æF—7÷6VBÇÂvVæW&F–öâÓÒF†—2ævVæW&F–öâ’&WGW&ã°¢6öç7B6W76–öç2ÒF†—2çv÷&·76Ræ6Æ–VçBç6W76–öç3°¢v—B&öÖ—6RæÆÂ‡6W76–öç2æ—FV×2æÖ‚‡2’Óâ2ç6W76–öå6¶vUV–BçfÇVRÓÓÒfö–BòF†—2çv÷&·76Ræ6Æ–VçBç7F÷&RæÆöB‡2çF‚Â²6†–ÆG&Vã¢fÇ6RÂ6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ’æ6F6‚‚‚’Óâfö–B’¢fö–B’“°¢–b‡F†—2æF—7÷6VBÇÂvVæW&F–öâÓÒF†—2ævVæW&F–öâ’&WGW&ã°¢6öç7BæW‡BÒ&÷w2æÖ‚‡"’Óâö&¦V7Bæg&VW¦R‡²ââç"Â÷Vå6W76–öåV–C¢6W76–öç2æ'•6¶vUV–B‡"çV–B“òçV–BÒ’“°¢–b„¥4ôâç7G&–æv–g’†æW‡B’ÓÓÒ¥4ôâç7G&–æv–g’‡F†—2ç&÷w2’’&WGW&ã°¢F†—2ç&÷w2Òö&¦V7Bæg&VW¦R†æW‡B“°¢f÷"†6öç7BÂöb²ââçF†—2æÆ—7FVæW'5Ò’Â‚“°¢Ð¢ò¢¢7F÷föÆÆ÷v–ærâ¢ð¢F—7÷6R‚’°¢F†—2æF—7÷6VBÒG'VS°¢–b‡F†—2çF–ÖW"’6ÆV%F–ÖV÷WB‡F†—2çF–ÖW"“°¢f÷"†6öç7B"öbF†—2ç&VÆV6W2ç7Æ–6Rƒ’’"‚“°¢F†—2æÆ—7FVæW'2æ6ÆV"‚“°¢Ð¢ò¢¢ÅTäw&—FW2Æ7Eö÷VæVF26W76–öâ÷Vç3²VW'’ÖöÖVçBgFW"F†R6†ævRÂöæ6Râ¢ð¢66†VGVÆR‚’°¢–b‡F†—2æF—7÷6VB’&WGW&ã°¢–b‡F†—2çF–ÖW"’6ÆV%F–ÖV÷WB‡F†—2çF–ÖW"“°¢F†—2çF–ÖW"Ò6WEF–ÖV÷WB‚‚’Óâ°¢F†—2çF–ÖW"Òfö–B°¢fö–BF†—2ç&Vg&W6‚‚’æ6F6‚‚‚’Óâfö–B“°¢ÒÂS“°¢Ð¢Ó°¢gVæ7F–öâ—56W76–öåFV×ÆFR‡6W76–öåG—R’°¢&WGW&â6W76–öåG—RÓÓÒ2ÇÂ6W76–öåG—RÓÓÒ'FV×ÆFR"ÇÂ6W76–öåG—RÓÓÒ'6W76–öå÷FV×ÆFR#°¢Ð¢gVæ7F–öâ&÷w4g&öÓ"‡&W7VÇG2’°¢–b‚&W7VÇG2’&WGW&âµÓ°¢6öç7BâÒG—Vöb&W7VÇG2æçVÕ÷&÷w2ÓÓÒ&çVÖ&W""ò&W7VÇG2æçVÕ÷&÷w2¢&W7VÇG5²'V–B%ÓòæÆVæwF‚óò°¢6öç7B6öÂÒ†æÖRÂ’ÂfÆÆ&6²’Óâ°¢6öç7B'"Ò&W7VÇG5¶æÖUÓ°¢&WGW&â'&’æ—4'&’†'"’bb'%¶•ÒÓÒfö–Bò'%¶•Ò¢fÆÆ&6³°¢Ó°¢6öç7B&÷w2ÒµÓ°¢f÷"†ÆWB’Ò²’Âã²’²²’°¢&÷w2çW6‚‡°¢V–C¢6öÂ‚'V–B"Â’Â""’À¢æÖS¢6öÂ‚&æÖR"Â’Â""’ç&WÆ6R‚õÂæÇVæ‡FV×ÆFR“òBòÂ""’À¢Fƒ¢6öÂ‚'F‚"Â’Â""’À¢öæÆ–æS¢6öÂ‚&f–ÆUööæÆ–æR"Â’ÂG'VR’À¢6W76–öåG—S¢6öÂ‚'6W76–öå÷G—R"Â’Â’À¢f7F÷'“¢6öÂ‚&f7F÷'’"Â’ÂfÇ6R’À¢ff÷&—FS¢6öÂ‚&ff÷&—FR"Â’ÂfÇ6R’À¢7&VFVC¢6öÂ‚&7&VFVB"Â’Â’À¢ÖöF–f–VC¢6öÂ‚&ÖöF–f–VB"Â’Â’À¢Æ7D÷VæVC¢6öÂ‚&Æ7Eö÷VæVB"Â’Â’À¢Fw3¢6öÂ‚'Fw2"Â’ÂµÒ¢Ò“°¢Ð¢&WGW&â&÷w3°¢Ð ¢òò7&2öÖöFVÂöWFòÖv–âçG0¢f"WFôv–ä6†ææVÂÒ6Æ72W‡FVæG2æöFR°¢6W76–öåV–C°¢ò¢¢F†RG&6²†6†ææVÂ’V–Bâ¢ð¢6†ææVÅV–C°¢ò¢¢F†R–çWBw2V²2Æ–æV"v–âÂÖ—'&÷&VBg&öÒF†R–çWBw26–væÅöÆWfVÅ÷V¶†f7Bƒr’â¢ð¢6–væÄÆWfVÅV³°¢ò¢¢FWFV7FVB–ç7G'VÖVçBÂv†VâÅTäw2–ç7G'VÖVçBæÇ—6—2—2öâf÷"&V6÷&F–æs²VÇ6R'6VçBâ¢ð¢–ç7G'VÖVçC°¢ò¢¢FWFV7FVBFV×ò–â%ÒÂv†VâÅTäw2FV×òæÇ—6—2—2öâf÷"&V6÷&F–æs²VÇ6R'6VçBâ¢ð¢FV×ó°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂF‚’°¢7WW"†6Æ–VçBÂF‚“°¢F†—2ç6W76–öåV–BÒF†—2ç&÷‚'6W76–öå÷V–B"“°¢F†—2æ6†ææVÅV–BÒF†—2ç&÷‚&6†ææVÅ÷V–B"“°¢F†—2ç6–væÄÆWfVÅV²ÒF†—2ç&÷‚'6–væÅöÆWfVÅ÷V²"“°¢F†—2æ–ç7G'VÖVçBÒF†—2ç&÷‚&–ç7G'VÖVçB"“°¢F†—2çFV×òÒF†—2ç&÷‚'FV×ò"“°¢Ð¢Ó°¢f"WFôv–âÒ6Æ72W‡FVæG2æöFR°¢ò¢¢F†R6W'f–6Rw27FFRâ¢ð¢7FGW3°¢ò¢¢‡VÖâ×&VF&ÆR7FGW2Æ–æRÂ2ÅTä6†÷w2—Bâ¢ð¢7FGW57G#°¢ò¢¢W‡G&–æf÷&ÖF–öâf÷"F†R7W'&VçB7FGW2â¢ð¢–æfó°¢ò¢¢6V6öæG2öbÆ—7FVæ–ærÆVgB–âF†R7W'&VçB72â¢ð¢6÷VçDF÷vã°¢ò¢¢F†R6†ææVÇ2WFòv–â—2Æ—7FVæ–ærFòÂv—F‚F†V—"Æ—fRV·2â¢ð¢6†ææVÇ3°¢&W6Væ6S°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçB’°¢7WW"†6Æ–VçBÂ"öWFõöv–â"“°¢F†—2ç7FGW2ÒF†—2ç&÷‚'7FGW2"“°¢F†—2ç7FGW57G"ÒF†—2ç&÷‚'7FGW5÷7G""“°¢F†—2æ–æfòÒF†—2ç&÷‚&–æfò"“°¢F†—2æ6÷VçDF÷vâÒF†—2ç&÷‚&6÷VçEöF÷vâ"“°¢F†—2æ6†ææVÇ2ÒæWr6öÆÆV7F–öâ†6Æ–VçBÂ"öWFõöv–âö6†ææVÇ2"Â‡’ÓâæWrWFôv–ä6†ææVÂ†6Æ–VçBÂ’Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢Ð¢ò¢ ¢¢v†WF†W"F†—2ÅTä†2F†RWFòv–â6W'f–6S¢G'VRv†VâöÆ—7G2WFõöv–æ†f7B“’à¢¢66†VBöæ6Rç7vW&VBà¢ ¢¢W†×ÆP¢¢–b‚†v—BÇVææWFôv–âæf–Æ&ÆR‚’’’'WGFöâæ†–FFVâÒG'VS°¢¢ð¢f–Æ&ÆR‚’°¢F†—2ç&W6Væ6RóóÒF†—2æ6Æ–VçBç&rævWB‚"ò"Â²6†–ÆG&Vã¢G'VRÂ&÷W'F–W3¢fÇ6RÂ6öÖÖæG3¢fÇ6RÒ’çF†Vâ‚‡&WÇ’’Óâ6†–ÆDæÖW2‡&WÇ’’æ–æ6ÇVFW2‚&WFõöv–â"’’æ6F6‚‚†W'"’Óâ°¢F†—2ç&W6Væ6RÒfö–B°¢F‡&÷rW'#°¢Ò“°¢&WGW&âF†—2ç&W6Væ6S°¢Ð¢ò¢ ¢¢7V'67&–&RFòF†R6W'f–6R&V7W'6—fVÇ’æBÆöB—BÂ6òF†R7FGW2æBF†R6†ææVÇ2v—F€¢¢F†V—"V·2föÆÆ÷rÅTäâ6ÆÂ&VÆV6Vv†VâFöæRà¢ ¢¢W†×ÆP¢¢6öç7BrÒÇVææWFôv–âçvF6‚‚“°¢¢v—Brç&VG“°¢¢ð¢vF6‚†÷F–öç2Ò·Ò’°¢6öç7BrÒF†—2æ6Æ–VçBç7F÷&RçvF6‚‡F†—2çF‚Â²&V7W'6—fS¢÷F–öç2ç&V7W'6—fRóòG'VRÂÆöC¢²fÆGfÇVS¢G'VRÂ6öÖÖæG3¢fÇ6RÒÒ“°¢fö–BF†—2æ6†ææVÇ2æÆöB‚’æ6F6‚‚‚’Óâfö–B“°¢&WGW&âs°¢Ð¢ò¢ ¢¢F†R6†ææVÂWFòv–â—2Æ—7FVæ–ærFòf÷"F&vWFÂ–bç’à¢ ¢¢W†×ÆP¢¢6öç7BÆ—7FVæ–ærÒÇVææWFôv–âæ6†ææVÄf÷"‡G&6²’ÓÒVæFVf–æVC°¢¢ð¢6†ææVÄf÷"‡F&vWB’°¢6öç7B²6W76–öåV–BÂ6†ææVÅV–BÒÒ¶W”öc"‡F&vWB“°¢&WGW&âF†—2æ6†ææVÇ2æ—FV×2æf–æB‚†2’Óâ2ç6W76–öåV–BçfÇVRÓÓÒ6W76–öåV–Bbb2æ6†ææVÅV–BçfÇVRÓÓÒ6†ææVÅV–B“°¢Ð¢ò¢ ¢¢7F'BWFòv–âöâG&6³¢÷7BöWFõöv–â÷7F'EöWFõöv–â·6W76–öå÷V–BÂ6†ææVÅ÷V–BÀ¢¢WFõ÷7F'BÂGW&F–öçÖ†f7B“"’âÅTäFG26†ææVÂVæFW"6†ææVÇ6ÂGW&ç2öâF†R–çWBw0¢¢6–væÂÖÆWfVÂæÇ—6—2f÷"—BÂæB‡v—F‚WFõ7F'F’7F'G2Æ—7FVæ–ærâ7F'F–ær6†ææVÀ¢¢F†B—2Ç&VG’Æ—7FVæ–ær6†ævW2æ÷F†–ærâÅTäç7vW'2&Vf÷&R—B7G2æBFöW2æ÷B&VgW6P¢¢G&6²v†÷6R–çWB6ææ÷BF¶R'C¢6†V6²G&6²ç7W÷'G4WFôv–æf—'7Bà¢ ¢¢W†×ÆP¢¢v—BÇVææWFôv–âç7F'B‡G&6²Â²GW&F–öã¢‚Ò“°¢¢ð¢7–æ27F'B‡F&vWBÂ÷F–öç2Ò·Ò’°¢6öç7B²6W76–öåV–BÂ6†ææVÅV–BÒÒ¶W”öc"‡F&vWB“°¢6öç7B&öG’Ò²6W76–öå÷V–C¢6W76–öåV–BÂ6†ææVÅ÷V–C¢6†ææVÅV–BÂWFõ÷7F'C¢÷F–öç2æWFõ7F'BóòG'VRÓ°¢–b†÷F–öç2æGW&F–öâÓÒfö–B’°¢–b‚çVÖ&W"æ—4–çFVvW"†÷F–öç2æGW&F–öâ’ÇÂ÷F–öç2æGW&F–öâÂ’F‡&÷ræWr&ævTW'&÷"‚&WFôv–âç7F'C¢GW&F–öâ—2v†öÆR6V6öæG2Â÷"Ö÷&R"“°¢–b†÷F–öç2æGW&F–öââ’&öG•²&GW&F–öâ%ÒÒ÷F–öç2æGW&F–öã°¢Ð¢v—BF†—2ç÷7B‚'7F'EöWFõöv–â"Â&öG’“°¢Ð¢ò¢ ¢¢7F÷WFòv–âöâG&6³¢÷7BöWFõöv–â÷7F÷öWFõöv–â·6W76–öå÷V–BÂ6†ææVÅ÷V–GÖ ¢¢†f7B“2’â—G26†ææVÂvöW2ÂæBF†R–çWBw26–væÂÖÆWfVÂæÇ—6—2—2GW&æVBöfbà¢ ¢¢W†×ÆP¢¢v—BÇVææWFôv–âç7F÷‡G&6²“°¢¢ð¢7–æ27F÷‡F&vWB’°¢6öç7B²6W76–öåV–BÂ6†ææVÅV–BÒÒ¶W”öc"‡F&vWB“°¢v—BF†—2ç÷7B‚'7F÷öWFõöv–â"Â²6W76–öå÷V–C¢6W76–öåV–BÂ6†ææVÅ÷V–C¢6†ææVÅV–BÒ“°¢Ð¢ò¢ ¢¢7F÷WFòv–âöâWfW'’6†ææVÂÂv†öWfW"7F'FVB—C¢7F÷öWFõöv–â¶ÆÃ¢G'VWÖ†f7B“2’à¢ ¢¢W†×ÆP¢¢v—BÇVææWFôv–âç7F÷ÆÂ‚“°¢¢ð¢7–æ27F÷ÆÂ‚’°¢v—BF†—2ç÷7B‚'7F÷öWFõöv–â"Â²ÆÃ¢G'VRÒ“°¢Ð¢Ó°¢gVæ7F–öâ¶W”öc"‡F&vWB’°¢&WGW&â&6†ææVÅV–B"–âF&vWBò²6W76–öåV–C¢F&vWBç6W76–öåV–BÂ6†ææVÅV–C¢F&vWBæ6†ææVÅV–BÒ¢²6W76–öåV–C¢F&vWBç6W76–öåV–BÂ6†ææVÅV–C¢F&vWBæ–BÓ°¢Ð ¢òò7&2öÖöFVÂö÷&FW"çG0¢gVæ7F–öâÆææVD÷&FW"‡&÷w2ÂÖ÷fVBÂæ6†÷"’°¢6öç7B&VçDöc"ÒæWrÖ‡&÷w2æÖ‚‡"’Óâ·"æ–BÂ"æföÆFW%V–EÒ’“°¢6öç7B6†–ÆG&VäöbÒ‡&VçBÂÆ—7B’ÓâÆ—7Bæf–ÇFW"‚†–B’Óâ‡&VçDöc"ævWB†–B’óòçVÆÂ’ÓÓÒ&VçB“°¢6öç7BfÆBÒ&÷w2æÖ‚‡"’Óâ"æ–B“°¢6öç7B&Æö6²ÒµÓ°¢6öç7BFBÒ†–B’Óâ°¢–b†&Æö6²æ–æ6ÇVFW2†–B’’&WGW&ã°¢&Æö6²çW6‚†–B“°¢f÷"†6öç7B6†–ÆBöb6†–ÆG&Väöb†–BÂfÆB’’FB†6†–ÆB“°¢Ó°¢f÷"†6öç7B–BöbÖ÷fVB’FB†–B“°¢6öç7B&W7BÒfÆBæf–ÇFW"‚†–B’Óâ&Æö6²æ–æ6ÇVFW2†–B’“°¢6öç7BBÒæ6†÷"ÓÓÒçVÆÂò¢&W7Bæ–æFW„öb†æ6†÷"’²°¢6öç7B7Æ–6VBÒæ6†÷"ÓÒçVÆÂbbBÓÓÒò²ââç&W7BÂââæ&Æö6µÒ¢²ââç&W7Bç6Æ–6RƒÂB’Âââæ&Æö6²Âââç&W7Bç6Æ–6R†B•Ó°¢6öç7B÷WBÒµÓ°¢6öç7BvÆ²Ò‡&VçB’Óâ°¢f÷"†6öç7B–Böb6†–ÆG&Väöb‡&VçBÂ7Æ–6VB’’°¢–b†÷WBæ–æ6ÇVFW2†–B’’6öçF–çVS°¢÷WBçW6‚†–B“°¢vÆ²†–B“°¢Ð¢Ó°¢vÆ²†çVÆÂ“°¢f÷"†6öç7B–Böb7Æ–6VB’–b‚÷WBæ–æ6ÇVFW2†–B’’÷WBçW6‚†–B“°¢&WGW&â÷WC°¢Ð ¢òò7&2öÖöFVÂ÷6W76–öâçG0¢f"5•5DTÕõE$4µõE•U2Òò¢õõU$Uõò¢òæWr6WB…²&6Æ–6²"Â&6÷VçEö–â%Ò“°¢f"5Ä•EôdôÄDU%2Òò¢õõU$Uõò¢òæWr6WB…²'Æ–Æ—7G2"Â'G&6·2"Â&'W6W2%Ò“°¢f"4U54”ôåôU„4ÅTDTEôäÔU2Ò²&ÖWFW'2%Ó°¢f"$TEô4ôä5U%$Tä5’ÒC°¢f"$T4õ$EôÄôõôÔ$t”åõD”4µ2ÒD”4µ5õU%ô$TB¢C°¢f"$T4õ$Eõ5DõôÔ$t”åõ4T4ôäE2Ò°¢f"4Ä•õ$õ2Ò²'V–B"Â&æÖR"Â'7F'B"Â'7F÷"Â'6÷W&6U÷7F'B"Â'6÷W&6U÷7F÷"Â'6÷W&6U÷V–B"Â&6Æ—÷G—R"Â&v–â"Â&'—72"Â'&VæFW%÷6÷W&6U÷V–B"Â'&VæFW%÷7FFR"Â&Ö–F•÷6÷W&6U÷7F'B%Ó°¢f"6W76–öâÒ6Æ72W‡FVæG2æöFR°¢V–C°¢æÖS°¢ÆöFVC°¢&VDöæÇ“°¢6W76–öå6¶vUV–C°¢6W76–öå6¶vUFƒ°¢6åVæFó°¢6å&VFó°¢ò¢ ¢¢F†RV–BöbF†R7W'&VçBVæFòVçG'’ÂF†RöæRF†RæW‡BVæFòv÷VÆBVæFó¢—BÖ÷fW2FòæWp¢¢VçG'’v†VââVF—B—2&V6÷&FVBÂæB&6²æBf÷'F‚öâWfW'’VæFò÷"&VFòâçVÆÆv—F‚æð¢¢VçG'’FòVæFòâF÷V6†VB6öçG&öÂw&—FRw2VçG'’—2&V6÷&FVB&÷WB×2gFW"F†Rw&—FP¢¢&W6öÇfW2†f7B#S’â&VBÖöæÇ“¢ÅTä&VgW6W2w&—FR†f7B#ƒ“²W6R´Æ–æ²VæFõF÷Òà¢¢ð¢VæFõV–C°¢ò¢ ¢¢F†RVæFò†—7F÷'’Â÷&–v–âf—'7B–â&÷v–B÷&FW#¢F†RÆ–VBVçG&–W2æBF†÷6RâVæFð¢¢ÆVgBFò&VFòÂV6‚v—F‚—G2´Æ–æ²VæFôVçG'’ç7FFWÒ†f7B#ƒ’âVçG&–W2g&öÒWfW'’6Æ–Vç@¢¢V"âv—B6W76–öâçVæFô†—7F÷'’æÆöB‚–&Vf÷&RF†Rf—'7B&VBà¢ ¢¢W†×ÆP¢¢v—B6W76–öâçVæFô†—7F÷'’æÆöB‚“°¢¢6W76–öâçVæFô†—7F÷'’æ—FV×2æÖ‚†R’ÓâG¶Rç7FFRçfÇVRÓÓÒv7W'&VçBròsâr¢rwÒG¶RææÖRçfÇVWÖ“°¢¢ð¢vWBVæFô†—7F÷'’‚’°¢F†—2çVæFô6öÆÆV7F–öâóóÒæWr6öÆÆV7F–öâ‡F†—2æ6Æ–VçBÂG·F†—2çF‡Ò÷VæFõ÷VWVW6Â‡’ÓâæWrVæFôVçG'’‡F†—2æ6Æ–VçBÂÂF†—2æ7W'&VçEVæFõ&÷v–B’Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢&WGW&âF†—2çVæFô6öÆÆV7F–öã°¢Ð¢VæFô6öÆÆV7F–öã°¢7W'&VçEVæFõ&÷v–C°¢6†ævT6÷VçC°¢ò¢ ¢¢F†R6W76–öâw26öÆòÖöFRÂw&—F&ÆR†f7BSr’âÅTä&VgW6W2ç’fÇVR'WBF†RGvð¢¢´Æ–æ²6öÆôÖöFW×2âæ÷BVæFö&ÆRà¢ ¢¢W†×ÆRv—B6W76–öâç6öÆôÖöFRç6WB‚vW†6ÇW6—fRr“°¢¢ð¢6öÆôÖöFS°¢FV×ôW7F&Æ—6†VC°¢6öÖÖæE7FGW3°¢6öÖÖæEW&6VçD6ö×ÆWFS°¢G&ç7÷'C°¢G&6·3°¢'W6W3°¢ò¢¢ÆÂÆ–Æ—7G2‡F¶RÆæW2’–âF†R6W76–öã²V6‚æÖW2—G2G&6²â¢ð¢Æ–Æ—7G3°¢ò¢¢FV×òÖÂF–ÖRæB¶W’6–væGW&W2ÂæBF–6²ö&"÷6V6öæG26öçfW'6–öââ¢ð¢×W6–6Ã°¢Ö&¶W'3°¢ò¢¢F†R6W76–öâw2Ç—&–72Â'VÆW"æBG&ç67&–&VB†f7BS"’â¢ð¢Ç—&–73°¢ò¢¢Ö—‚ÂVF—BÂÇVv–âæB6VæBw&÷W2†f7G2#RÓ#‚’âæ÷BÆöFVB'’&VG’‚–¢v—B6W76–öâæw&÷W2æÆöB‚–â¢ð¢w&÷W3°¢ò¢¢FFFBöç2¶VWv—F‚F†—26W76–öâÂ'’&WfW'6RÔDå26öçFW‡B†f7B#’’â¢ð¢7F÷&vS°¢ò¢¢VF—B6öçFW‡G2†Ö–æÂVF—F÷&ÂÇEóÆãæ’â¢ð¢6öçFW‡G3°¢ò¢¢F†RÖ–æVF—B6öçFW‡C¢6VÆV7F–öâÂ¦ööÒæBF†R6öçFW‡BVF—B6öÖÖæG2â¢ð¢6öçFW‡C°¢ò¢ ¢¢F¶W2&V–ær&V6÷&FVB&–v‡Bæ÷rÂöâWfW'’&ÖVBG&6²Â&Vf÷&RF†W’&V6öÖR6Æ—3¢V6‚v—F€¢¢—G2w&÷v–ær7F÷Â—G2VF–òf–ÆRw2vfVf÷&ÒÂ÷"—G2Ô”D’6òf"†f7BC’’à¢¢ð¢&V6÷&EF¶W3°¢ò¢ ¢¢F†RG&6²F†RW6W"—2v÷&¶–æröã¢F†RÖ–â6öçFW‡Bw2Æ7E6VÆV7FVEG&6¶ÂVÇ6RF†Rf—'7@¢¢6VÆV7FVBG&6²ÂVÇ6RF†Rf—'7Bf—6–&ÆRG&6²âVæFVf–æVFöæÇ’v†VâF†R6W76–öâ†2æð¢¢f—6–&ÆRG&6²âæ÷F–f–W2v†VâF†Rç7vW"Ö÷fW2FòF–ffW&VçBG&6²Âæ÷BöâWfW'¢¢6VÆV7F–öâw&—FRâF†RÆ7BfÆÆ&6²föÆÆ÷w2G&6·2&V–ærFFVBæB&VÖ÷fVBÂæ÷B&V÷&FW"à¢¢f÷"â7F–öâF†B×W7BF÷V6‚öæÇ’F†R6†ææVÂF†RW6W"–6¶VBÂW6R´Æ–æ²fö7W6VD6†ææVÇÒà¢ ¢¢W†×ÆP¢¢6öç7BG&rÒ‚’Óâ†Æ&VÂçFW‡D6öçFVçBÒ6W76–öâæfö7W6VEG&6²çfÇVSòææÖRçfÇVRóòtæòG&6²r“°¢¢6W76–öâæfö7W6VEG&6²æöä6†ævR†G&r“°¢¢G&r‚“°¢¢ð¢fö7W6VEG&6³°¢ò¢ ¢¢ÅTäw2fö7W6VB6†ææVÂÂF†RöæR—G2fö7W26†ææVÂ7G&—6†÷w3¢F†RÖ–â6öçFW‡Bw0¢¢Æ7E6VÆV7FVEG&6¶&W6öÇfVBFò´Æ–æ²G&6·Ò÷"´Æ–æ²'W7ÒâVæFVf–æVFv†Vâæ÷F†–æp¢¢†2&VVâfö7W6VB÷"F†R6†ææVÂ—2vöæRâVæÆ–¶R´Æ–æ²fö7W6VEG&6·Ò—B6÷fW'2'W6W2æ@¢¢æWfW"fÆÇ2&6²Fòæ÷F†W"6†ææVÂÂ6ò—B7V—G2â7F–öâF†B6†÷VÆBF÷V6‚öæÇ’F†P¢¢6†ææVÂF†RW6W"–6¶VBâÅTä¶VW2F†Rfö7W2v†VâF†R6VÆV7F–öâ—26ÆV&VB†f7B#C‚“ ¢¢6†V6²6öçFW‡Bç6VÆV7F–öåG&6·6Föò–bF†R6†ææVÂ×W7B7F–ÆÂ&R6VÆV7FVBà¢ ¢¢W†×ÆP¢¢6öç7B×WFTfö7W6VBÒ7–æ2‚’Óâ°¢¢6öç7B6†ææVÂÒ6W76–öâæfö7W6VD6†ææVÂçfÇVS°¢¢–b‚6†ææVÂ’&WGW&ã²òòæ÷F†–ærfö7W6VC¢Fòæ÷F†–ær&F†W"F†âwVW70¢¢v—B6†ææVÂæ×WFRçFövvÆR‚“²òò÷"6†ææVÂæ×WFRç&VÂç6WB‡G'VR’f÷"âW‡Æ–6—B7FFP¢¢Ó°¢¢6W76–öâæfö7W6VD6†ææVÂæöä6†ævR‚‚’Óâ†'WGFöâæF—6&ÆVBÒ6W76–öâæfö7W6VD6†ææVÂçfÇVR’“°¢¢ð¢fö7W6VD6†ææVÃ°¢6÷W&6W46öÆÆV7F–öã°¢6÷W&6W5&VÆV6S°¢vF6…&VÆV6S°¢&VG•&öÖ—6S°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçBÂV–B’°¢7WW"†6Æ–VçBÂ÷6W76–öç2òG·V–GÖ“°¢F†—2çV–BÒV–C°¢F†—2ææÖRÒF†—2çw&—F&ÆU&÷‚&æÖR"“°¢F†—2æÆöFVBÒF†—2ç&÷‚&ÆöFVB"“°¢F†—2ç&VDöæÇ’ÒF†—2ç&÷‚'&VEööæÇ’"“°¢F†—2ç6W76–öå6¶vUV–BÒF†—2ç&÷‚'6W76–öå÷6¶vU÷V–B"“°¢F†—2ç6W76–öå6¶vUF‚ÒF†—2ç&÷‚'6W76–öå÷6¶vU÷F‚"“°¢F†—2æ6åVæFòÒF†—2ç&÷‚&6å÷VæFò"“°¢F†—2æ6å&VFòÒF†—2ç&÷‚&6å÷&VFò"“°¢F†—2çVæFõV–BÒF†—2ç&÷‚'VæFõ÷V–B"“°¢F†—2æ7W'&VçEVæFõ&÷v–BÒ7W'&VçEVæFõ&÷v–B‚‚’ÓâF†—2çVæFô†—7F÷'’ÂF†—2çVæFõV–B“°¢F†—2æ6†ævT6÷VçBÒF†—2ç&÷‚&6†ævUö6÷VçB"“°¢F†—2ç6öÆôÖöFRÒF†—2çw&—F&ÆU&÷‚'6öÆõöÖöFR"“°¢F†—2çFV×ôW7F&Æ—6†VBÒF†—2ç&÷‚'FV×õöW7F&Æ—6†VB"“°¢F†—2æ6öÖÖæE7FGW2ÒF†—2ç&÷‚&6öÖÖæE÷7FGW2"“°¢F†—2æ6öÖÖæEW&6VçD6ö×ÆWFRÒF†—2ç&÷‚&6öÖÖæE÷W&6VçEö6ö×ÆWFR"“°¢F†—2çG&ç7÷'BÒæWrG&ç7÷'B†6Æ–VçBÂF†—2çF‚Â‚’ÓâF†—2æ×W6–6Â“°¢F†—2çG&6·2ÒæWr6öÆÆV7F–öâ†6Æ–VçBÂG·F†—2çF‡Ò÷G&6·6Â‡’ÓâæWrG&6²†6Æ–VçBÂÂV–B’Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢F†—2æ'W6W2ÒæWr6öÆÆV7F–öâ†6Æ–VçBÂG·F†—2çF‡Òö'W6W6Â‡’ÓâæWr'W2†6Æ–VçBÂÂV–B’Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢F†—2çÆ–Æ—7G2ÒæWr6öÆÆV7F–öâ†6Æ–VçBÂG·F†—2çF‡Ò÷Æ–Æ—7G6Â‡’ÓâæWrÆ–Æ—7B†6Æ–VçBÂÂV–BÂ‚’ÓâF†—2çG&ç67F–öäÖöFRÂ‚’ÓâF†—2æ×W6–6Â’Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢F†—2æ×W6–6ÂÒæWr×W6–6Â†6Æ–VçBÂF†—2çF‚ÂV–BÂ†æÖRÂfâ’ÓâF†—2çG&ç67F–öâ†æÖRÂfâ’“°¢F†—2æÖ&¶W'2ÒæWrÖ&¶W'2†6Æ–VçBÂF†—2çF‚ÂV–BÂ‚’ÓâF†—2æ×W6–6ÂçF–ÖVÆ–æR“°¢F†—2æÇ—&–72ÒæWrÇ—&–72†6Æ–VçBÂF†—2çF‚“°¢F†—2æw&÷W2ÒæWrw&÷W2†6Æ–VçBÂF†—2çF‚ÂV–B“°¢F†—2ç7F÷&vRÒæWr6W76–öå7F÷&vR†6Æ–VçBÂF†—2çF‚“°¢F†—2æ6öçFW‡G2ÒæWr6öÆÆV7F–öâ†6Æ–VçBÂG·F†—2çF‡Òö6öçFW‡G6Â‡’ÓâæWr6öçFW‡B†6Æ–VçBÂÂV–B’Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢F†—2æ6öçFW‡BÒæWr6öçFW‡B†6Æ–VçBÂG·F†—2çF‡Òö6öçFW‡G2öÖ–æÂV–B“°¢F†—2ç&V6÷&EF¶W2ÒæWr&V6÷&EF¶W2†6Æ–VçBÂF†—2çF‚“°¢6öç7Bfö7W6VD–BÒFW&—fVB…·F†—2æ6öçFW‡BæÆ7E6VÆV7FVEG&6²ÂF†—2æ6öçFW‡Bç6VÆV7F–öåG&6·2ÂF†—2çG&6·5ÒÂ‚’ÓâF†—2æfö7W6VEG&6´–B‚’Â²F—7F–æ7C¢G'VRÒ“°¢F†—2æfö7W6VEG&6²ÒFW&—fVB…¶fö7W6VD–EÒÂ‚’Óâ°¢6öç7B–BÒfö7W6VD–BçfÇVS°¢&WGW&â–BÓÓÒfö–Bòfö–B¢F†—2çG&6·2æ'”–B†–B“°¢Ò“°¢6öç7B6†ææVÄ–BÒFW&—fVB…·F†—2æ6öçFW‡BæÆ7E6VÆV7FVEG&6²ÂF†—2çG&6·2ÂF†—2æ'W6W5ÒÂ‚’ÓâF†—2æfö7W6VD6†ææVÄ–B‚’Â²F—7F–æ7C¢G'VRÒ“°¢F†—2æfö7W6VD6†ææVÂÒFW&—fVB…¶6†ææVÄ–EÒÂ‚’Óâ°¢6öç7B–BÒ6†ææVÄ–BçfÇVS°¢&WGW&â–BÓÓÒfö–Bòfö–B¢F†—2çG&6·2æ'”–B†–B’óòF†—2æ'W6W2æ'”–B†–B“°¢Ò“°¢Ð¢ò¢¢F†RV–B&V†–æB´Æ–æ²fö7W6VD6†ææVÇÓ¢Æ7E6VÆV7FVEG&6¶v†–ÆR—BæÖW2G&6²÷"'W2â¢ð¢fö7W6VD6†ææVÄ–B‚’°¢6öç7B–BÒF†—2æ6öçFW‡BæÆ7E6VÆV7FVEG&6²çfÇVS°¢–b‡G—Vöb–BÓÒ'7G&–ær"’&WGW&âfö–B°¢&WGW&âF†—2çG&6·2æ'”–B†–B’ÓÒfö–BÇÂF†—2æ'W6W2æ'”–B†–B’ÓÒfö–Bò–B¢fö–B°¢Ð¢ò¢¢F†RV–B&V†–æB´Æ–æ²fö7W6VEG&6·Ó²V–BF†BæÖW2æòG&6²†'W2ÂFVÆWFVBG&6²’—26¶—VBâ¢ð¢fö7W6VEG&6´–B‚’°¢6öç7B—5G&6²Ò†–B’ÓâG—Vöb–BÓÓÒ'7G&–ær"bbF†—2çG&6·2æ'”–B†–B’ÓÒfö–B°¢6öç7BÆ7BÒF†—2æ6öçFW‡BæÆ7E6VÆV7FVEG&6²çfÇVS°¢–b†—5G&6²†Æ7B’’&WGW&âÆ7C°¢6öç7B6VÆV7FVBÒF†—2æ6öçFW‡Bç6VÆV7F–öåG&6·2çfÇVS°¢6öç7Bf—'7BÒ'&’æ—4'&’‡6VÆV7FVB’ò6VÆV7FVBæf–æB†—5G&6²’¢fö–B°¢&WGW&âf—'7BóòF†—2çf—6–&ÆUG&6·5³Óòæ–C°¢Ð¢ò¢ ¢¢7V'67&–&RFòF†Rv†öÆR6W76–öâæBÆöB—G2&÷W'F–W2ÂG&6·2æB'W6W2à¢¢–FV×÷FVçC²&W6öÇfW2v†VâF†R–æ—F–Â7FFR—2–âF†R6VÆÇ2à¢¢ð¢&VG’‚’°¢F†—2ç&VG•&öÖ—6RóóÒF†—2ç7F'E&VG’‚“°¢&WGW&âF†—2ç&VG•&öÖ—6S°¢Ð¢7F'E&VG’‚’°¢6öç7BvF6‚ÒF†—2æ6Æ–VçBç7F÷&RçvF6‚‡F†—2çF‚Â²&V7W'6—fS¢G'VRÂW†6ÇVFVDæÖW3¢4U54”ôåôU„4ÅTDTEôäÔU2ÂÆöC¢fÇ6RÒ“°¢F†—2çvF6…&VÆV6RÒvF6‚ç&VÆV6S°¢6öç7B&VG’ÒF†—2æÆöEG&VR‚’çF†Vâ‚‚’Óâ&öÖ—6RæÆÂ…·F†—2çG&6·2æÆöB‚’ÂF†—2æ'W6W2æÆöB‚’ÂF†—2çÆ–Æ—7G2æÆöB‚’ÂF†—2æ×W6–6Âç&VG’‚’ÂF†—2æÖ&¶W'2æÆöB‚’ÂF†—2æ6öçFW‡G2æÆöB‚’ÂF†—2ç&V6÷&EF¶W2æÆöB‚’ÂF†—2æ6Æ–VçBæwV’çvF6…ÇVv–åv–æF÷w2‚•Ò’’çF†Vâ‚‚’Óâfö–B“°¢&WGW&âf÷&vWDöäf–ÇW&R‡&VG’Â†f–ÆVB’Óâ°¢–b‡F†—2ç&VG•&öÖ—6RÓÒf–ÆVB’&WGW&ã°¢vF6‚ç&VÆV6R‚“°¢–b‡F†—2çvF6…&VÆV6RÓÓÒvF6‚ç&VÆV6R’F†—2çvF6…&VÆV6RÒfö–B°¢F†—2ç&VG•&öÖ—6RÒfö–B°¢Ò“°¢Ð¢ò¢ ¢¢&VBF†Rv†öÆR6W76–öâ7V'G&VR2´Æ–æ²&VG—ÒæVVG2—BÂ–V6RBF–ÖS¢F†R6W76–öà¢¢æöFRv—F‚—G2föÆFW"æÖW2ÂF†VâV6‚föÆFW"Âv—F‚F†RföÆFW'2F†Bw&÷rv—F‚F†P¢¢6W76–öâ‡´Æ–æ²5Ä•EôdôÄDU%7Ò’&VBöæRÖVÖ&W"BF–ÖRâBÖ÷7@¢¢´Æ–æ²$TEô4ôä5U%$Tä5—Ò&VG2&R–âfÆ–v‡BÂ6òÅTäw2Ö–âF‡&VB—2g&VR&WGvVVâF†VÒà¢¢ð¢7–æ2ÆöEG&VR‚’°¢6öç7B7F÷&RÒF†—2æ6Æ–VçBç7F÷&S°¢6öç7B÷G2Ò²fÆGfÇVS¢G'VRÂ6öÖÖæG3¢fÇ6RÓ°¢v—B7F÷&RæÆöB‡F†—2çF‚Â²ââæ÷G2ÂÆWfVÇ3¢Ò“°¢6öç7BföÆFW'2Ò7F÷&Ræ6†–ÆG&Vâ‡F†—2çF‚’çfÇVRóòµÓ°¢6öç7BÖVÖ&W%&VG2ÒµÓ°¢v—B–åööÂ†föÆFW'2Â$TEô4ôä5U%$Tä5’Â7–æ2†föÆFW"’Óâ°¢6öç7BF‚ÒG·F†—2çF‡ÒòG¶föÆFW'Ö°¢–b‚5Ä•EôdôÄDU%2æ†2†föÆFW"’’°¢v—B7F÷&RæÆöB‡F‚Â²ââæ÷G2Â&V7W'6—fS¢G'VRÒ“°¢&WGW&ã°¢Ð¢v—B7F÷&RæÆöB‡F‚Â²ââæ÷G2ÂÆWfVÇ3¢Ò“°¢f÷"†6öç7BæÖRöb7F÷&Ræ6†–ÆG&Vâ‡F‚’çfÇVRóòµÒ’ÖVÖ&W%&VG2çW6‚†G·F‡ÒòG¶æÖWÖ“°¢Ò“°¢v—B–åööÂ†ÖVÖ&W%&VG2Â$TEô4ôä5U%$Tä5’Â7–æ2‡F‚’Óâ°¢v—B7F÷&RæÆöB‡F‚Â²ââæ÷G2Â&V7W'6—fS¢G'VRÒ“°¢6öç7B²æöFRÂæÖRÒÒ7Æ—EF‚‡F‚“°¢–b‚‡7F÷&Ræ6†–ÆG&Vâ†æöFR’çfÇVRóòµÒ’æ–æ6ÇVFW2†æÖR’’7F÷&Ræf÷&vWB‡F‚“°¢Ò“°¢Ð¢ò¢ ¢¢6÷W&6RVF–òf–ÆW2öbF†—26W76–öâÂVæFW"÷v÷&·76R÷6W76–öç2óÇ6¶vRV–CâöVF–öà¢¢VæFVf–æVFVçF–ÂF†R6W76–öâw26¶vRV–B—2¶æ÷vâ†gFW"&VG’‚–’à¢¢ð¢vWB6÷W&6W2‚’°¢6öç7B¶rÒF†—2ç6W76–öå6¶vUV–BçfÇVS°¢–b‚¶r’&WGW&âfö–B°¢–b‚F†—2ç6÷W&6W46öÆÆV7F–öâÇÂF†—2ç6÷W&6W46öÆÆV7F–öâçF‚æ–æ6ÇVFW2‡¶r’’°¢F†—2ç6÷W&6W46öÆÆV7F–öãòæF—7÷6R‚“°¢F†—2ç6÷W&6W5&VÆV6Sòâ‚“°¢F†—2ç6÷W&6W46öÆÆV7F–öâÒæWr6öÆÆV7F–öâ‡F†—2æ6Æ–VçBÂ÷v÷&·76R÷6W76–öç2òG·¶wÒöVF–öÂ‡’ÓâæWrVF–õ6÷W&6R‡F†—2æ6Æ–VçBÂ’Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢F†—2ç6÷W&6W5&VÆV6RÒF†—2ç6÷W&6W46öÆÆV7F–öâçvF6‚‚’ç&VÆV6S°¢Ð¢&WGW&âF†—2ç6÷W&6W46öÆÆV7F–öã°¢Ð¢ò¢ ¢¢F†R6W76–öâw26÷W&6Rf–ÆW2ÂÆöFVBæB&VG“¢v—G2f÷"&VG’‚–‡v†–6‚'&–æw2F†P¢¢6¶vRV–B’ÂÆöG2F†RföÆFW"æBWfW'’ÖVÖ&W"w2&÷W'F–W2ÂæB¶VW2föÆÆ÷v–ær—Bà¢ ¢¢W†×ÆP¢¢6öç7B6÷W&6W2Òv—B6W76–öâæÆöE6÷W&6W2‚“°¢¢6÷W&6W2æ—FV×2æÖ‚‡2’Óâ2æF—7Æ”æÖRçfÇVR“°¢¢6÷W&6W2æöäç”6†ævR‚‚’Óâ&VæFW"‡6÷W&6W2æ—FV×2’Â²&÷3¢²væÖRrÂvÆVæwF‚uÒÒ“°¢¢ð¢7–æ2ÆöE6÷W&6W2‚’°¢v—BF†—2ç&VG’‚“°¢6öç7B6÷W&6W2ÒF†—2ç6÷W&6W3°¢–b‚6÷W&6W2’F‡&÷ræWrTW'&÷"‚'Væf–Æ&ÆR"Â&ÆöE6÷W&6W2‚“¢ÅTäF–Bæ÷B&W÷'BF†R6W76–öâ6¶vRV–B"Â²Fƒ¢F†—2çF‚Ò“°¢v—B6÷W&6W2æÆöB‚“°¢v—B6÷W&6W2æÖVÖ&W'5&VG’‚“°¢v—BF†—2æ6Æ–VçBç6WGFÆVB‚“°¢&WGW&â6÷W&6W3°¢Ð¢ò¢ ¢¢6÷W&6Rf–ÆRw2'6öÇWFRF‚öâF—6²Âg&öÒF†R6W76–öâw26¶vRF‚†f7B#3’“ ¢¢Ç6¶vSâöVF–òóÇV–CâçvfÂ÷"Ç6¶vSâ÷&VæFW'2ö6Æ—2óÇV–Câçvff÷"&VæFW&–ærà¢¢7–æ6‡&öæ÷W2Â6òG&w7F'F†æFÆW"6âW6R—BâVæFVf–æVF&Vf÷&R&VG’‚–à¢ ¢¢W†×ÆP¢¢6öç7BF‚Ò6W76–öâç6÷W&6UF‚‡6÷W&6R“°¢¢–b‡F‚’v—BÇVææwV’ç&WfVÅF‚‡F‚“°¢¢ð¢6÷W&6UF‚‡6÷W&6R’°¢6öç7B¶rÒF†—2ç6W76–öå6¶vUF‚çfÇVS°¢–b‚¶r’&WGW&âfö–B°¢6öç7BÖVÖ&W"ÒG—Vöb6÷W&6RÓÓÒ'7G&–ær"òF†—2ç6÷W&6W3òæ'”–B‡6÷W&6R’¢6÷W&6S°¢6öç7BV–BÒG—Vöb6÷W&6RÓÓÒ'7G&–ær"ò6÷W&6R¢6÷W&6Ræ–C°¢&WGW&â6÷W&6Tf–ÆUF‚‡¶rÂV–BÂÖVÖ&W#òæ—5&VæFW"óòfÇ6R“°¢Ð¢ò¢ ¢¢F†R6W76–öâw2÷vâ6¶vR–âF†Rv÷&·76R†æÖRÂföÆFW"Âff÷W&—FRÂ6öÖÖVçG2’ÂÆöFVBÀ¢¢v—F†÷WBÆöF–ærWfW'’6¶vR†v÷&·76Rç6¶vW6’à¢ ¢¢W†×ÆP¢¢6öç7B¶rÒv—B6W76–öâç6¶vR‚“°¢¢¶rææÖS²¶ræF—&V7F÷'•F‚çfÇVS²v—B¶ræff÷&—FRç6WB‡G'VR“°¢¢ð¢7–æ26¶vR‚’°¢v—BF†—2ç&VG’‚“°¢6öç7BV–BÒF†—2ç6W76–öå6¶vUV–BçfÇVS°¢–b‚V–B’F‡&÷ræWrTW'&÷"‚'Væf–Æ&ÆR"Â'6¶vR‚“¢ÅTäF–Bæ÷B&W÷'BF†R6W76–öâ6¶vRV–B"Â²Fƒ¢F†—2çF‚Ò“°¢–b‡F†—2ç6¶vTæöFSòæ–BÓÒV–B’°¢F†—2ç6¶vTæöFSòæF—7÷6R‚“°¢F†—2ç6¶vTæöFRÒæWr6W76–öå6¶vR‡F†—2æ6Æ–VçBÂ÷v÷&·76R÷6W76–öç2òG·V–GÖ“°¢Ð¢v—BF†—2ç6¶vTæöFRæÆöB‡²6†–ÆG&Vã¢fÇ6RÂ6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢&WGW&âF†—2ç6¶vTæöFS°¢Ð¢6¶vTæöFS°¢ò¢ ¢¢v†–6‚G&6·2æB6Æ—2W6RV6‚6÷W&6Rf–ÆRÂÆ—fS¢—BföÆÆ÷w26Æ—2&V–ærFFVBÂFVÆWFVBÀ¢¢&VæFW&VB÷"ö–çFVBBæ÷F†W"f–ÆRÂæBG&6·27v—F6†–ærÆ–Æ—7G2âÆöG2WfW'¢¢Æ–Æ—7Bw26Æ—2f—'7Bâ6ÆÂF—7÷6R‚–öâ—Bv†VâFöæRà¢ ¢¢W†×ÆP¢¢6öç7BW6vRÒv—B6W76–öâç6÷W&6UW6vR‚“°¢¢W6vRæ'”–B‡6÷W&6Ræ–B“òçG&6µV–G2æÖ‚‡B’Óâ6W76–öâçG&6·2æ'”–B‡B“òææÖRçfÇVR“°¢¢W6vRæ—5W6VB‡6÷W&6Ræ–B“°¢¢W6vRæöä6†ævR‚‚’Óâ&VæFW"‚’“°¢¢ð¢6÷W&6UW6vR‚’°¢&WGW&âæWr6÷W&6UW6vR‡F†—2’ç7F'B‚“°¢Ð¢ò¢¢F†R7F—fRÆ–Æ—7BöbG&6²Âöæ6RÆ–Æ—7G2&RÆöFVBâ¢ð¢Æ–Æ—7Df÷"‡G&6²’°¢6öç7BV–BÒG&6²çÆ–Æ—7EV–BçfÇVS°¢&WGW&âV–BòF†—2çÆ–Æ—7G2æ'”–B‡V–B’¢fö–B°¢Ð¢ò¢ ¢¢ö–çBÅTäw2VF—B6VÆV7F–öâBG&6·2öâF†RF–ÖVÆ–æRÂ26Æ–6¶–ær–âÅTäw2F–ÖVÆ–æRFöW3 ¢¢F†RG&6·2ÂF†V—"7F—fRÆ–Æ—7G2æBfö7W2F–ÖVÆ–æVÂæBF†R&ævRv†Vâv—fVâ‡F†P¢¢7W'&VçBöæR—2¶WB÷F†W'v—6R’âF†Vâ6öçFW‡Bæ7WB‚–Â6÷’‚–Â7FR‚–Â6ÆV"‚–æ@¢¢GWÆ–6FR‚–7BöâF†B&ævRöbF†÷6RG&6·2ÂæB7FRÆæG2BF†R&ævR7F'@¢¢†f7BS’âæòVæFòVçG'’âW6R—B&Vf÷&RâVF—B6öÖÖæBv†VâF†RW6W"†2æ÷B§W7@¢¢6VÆV7FVB–âÅTäw2÷vâF–ÖVÆ–æS¢ÅTäw26VÆV7F–öâÖ’æÖR÷F†W"G&6·2Â÷"F†RÖ—†W"à¢ ¢¢W†×ÆP¢¢v—B6W76–öâç6VÆV7EF–ÖVÆ–æR‡²G&6·3¢·G&6µÒÂ7F'EF–6³¢&"ƒR’Â7F÷F–6³¢&"ƒ’’Ò“°¢¢v—B6W76–öâæ6öçFW‡Bæ6÷’‚“°¢¢v—B6W76–öâç6VÆV7EF–ÖVÆ–æR‡²G&6·3¢¶÷F†W%ÒÂ7F'EF–6³¢&"ƒr’Ò“°¢¢v—B6W76–öâæ6öçFW‡Bç7FR‚“°¢¢ð¢7–æ26VÆV7EF–ÖVÆ–æR†÷F–öç2’°¢6öç7B–G2Ò÷F–öç2çG&6·2æÖ‚‡B’ÓâG—VöbBÓÓÒ'7G&–ær"òB¢Bæ–B“°¢6öç7BÆ–Æ—7G2ÒµÓ°¢f÷"†6öç7B–Böb–G2’°¢6öç7BG&6²ÒF†—2çG&6·2æ'”–B†–B“°¢6öç7BÆæRÒG&6²bbF†—2çÆ–Æ—7Df÷"‡G&6²“°¢–b†ÆæR’Æ–Æ—7G2çW6‚†ÆæRæ–B“°¢Ð¢v—BF†—2æ6öçFW‡Bç6VÆV7B‡°¢G&6µV–G3¢–G2À¢Æ–Æ—7EV–G3¢Æ–Æ—7G2À¢fö7W3¢'F–ÖVÆ–æR"À¢ââæ÷F–öç2ç7F'EF–6²ÓÒfö–Bò²7F'EF–6³¢÷F–öç2ç7F'EF–6²Ò¢·ÒÀ¢ââæ÷F–öç2ç7F÷F–6²ÓÒfö–Bò²7F÷F–6³¢÷F–öç2ç7F÷F–6²Ò¢·Ð¢Ò“°¢Ð¢ò¢¢F†RÖ7FW"'W2Âöæ6R'W6W2&RÆöFVBâ¢ð¢vWBÖ7FW"‚’°¢&WGW&âF†—2æ'W6W2æ—FV×2æf–æB‚†"’Óâ"æ—4Ö7FW"“°¢Ð¢ò¢ ¢¢ÅTäw26Æ–6²†ÖWG&öæöÖR’G&6²Âöæ6RG&6·2&RÆöFVC¢F†R7—7FVÒG&6²v—F€¢¢G&6µG—Vv6Æ–6²vâVæFVf–æVF&Vf÷&RF†Vââ—G2÷WGWG2&RF†R6Æ–6²w2Ö–âæ@¢¢7VR6VæG2à¢ ¢¢W†×ÆP¢¢v—B6W76–öâçG&6·2æÆöB‚“°¢¢6öç7B6Æ–6²Ò6W76–öâæ6Æ–6µG&6³°¢¢Æ&VÂçFW‡D6öçFVçBÒ6Æ–6²òG¶6Æ–6²ææÖRçfÇVWÓ¢G¶6Æ–6²æ÷WGWG2æ—FV×2æÆVæwF‡Ò÷WGWG6¢tæò6Æ–6²G&6²s°¢¢ð¢vWB6Æ–6µG&6²‚’°¢&WGW&âF†—2çG&6·2æ—FV×2æf–æB‚‡B’ÓâBçG&6µG—RçfÇVRÓÓÒ&6Æ–6²"“°¢Ð¢ò¢ ¢¢ÅTäw26÷VçBÖ–âG&6²Âöæ6RG&6·2&RÆöFVC¢F†R7—7FVÒG&6²v—F‚G&6µG—V ¢¢v6÷VçEö–âvâVæFVf–æVF&Vf÷&RF†Vâà¢ ¢¢W†×ÆP¢¢v—B6W76–öâçG&6·2æÆöB‚“°¢¢Æ&VÂçFW‡D6öçFVçBÒ6W76–öâæ6÷VçD–åG&6³òææÖRçfÇVRóòrs°¢¢ð¢vWB6÷VçD–åG&6²‚’°¢&WGW&âF†—2çG&6·2æ—FV×2æf–æB‚‡B’ÓâBçG&6µG—RçfÇVRÓÓÒ&6÷VçEö–â"“°¢Ð¢ò¢ ¢¢WfW'’G&6²æB'W2–âÅTäw2÷&FW"†f7B3r“¢öæR÷&FW&'Vç2âäâ7&÷72&÷F‚ÂV6€¢¢föÆFW"föÆÆ÷vVBBöæ6R'’WfW'—F†–ær–ç6–FR—BâF†—2–æ6ÇVFW2ÅTäw27—7FVÒG&6·0¢¢†6Æ–6²Â6÷VçBÖ–â’æB'W6W2†Ö7FW"Â7VW2“²f–ÇFW"öâG&6µG—VæB'W5G—Vf÷"v†@¢¢vR6†÷w2â´Æ–æ²G&6·4–ä÷&FW'Ò—2F†R6ÖR÷&FW"v—F‚F†R'W6W2ÆVgB÷WBà¢ ¢¢W†×ÆP¢¢òòÅTäw2G&6²Æ—7B2â–æFVçFVB÷WFÆ–æRà¢¢6öç7BFWF‚Ò†6‚’Óâ†6ƒòæföÆFW%V–BçfÇVRò²FWF‚‡6W76–öâæ'W6W2æ'”–B†6‚æföÆFW%V–BçfÇVR’’¢“°¢¢f÷"†6öç7B6‚öb6W76–öâæ6†ææVÇ4–ä÷&FW"’6öç6öÆRæÆör‚rrç&WVB†FWF‚†6‚’’²6‚ææÖRçfÇVR“°¢¢ð¢vWB6†ææVÇ4–ä÷&FW"‚’°¢&WGW&â²ââçF†—2çG&6·2æ—FV×2ÂââçF†—2æ'W6W2æ—FV×5Òç6÷'B‚†Â"’Óâ†æ÷&FW"çfÇVRóò’Ò†"æ÷&FW"çfÇVRóò’“°¢Ð¢ò¢¢G&6·26÷'FVB'’F†V—"÷&FW&¶W“²'W6W2æBföÆFW'2Âv†–6‚6†&R—BÂ&RÆVgB÷WB†f7B3r’â¢ð¢vWBG&6·4–ä÷&FW"‚’°¢&WGW&â²ââçF†—2çG&6·2æ—FV×5Òç6÷'B‚†Â"’Óâ†æ÷&FW"çfÇVRóò’Ò†"æ÷&FW"çfÇVRóò’“°¢Ð¢ò¢ ¢¢G&6·2W6W"6VW3¢G&6·4–ä÷&FW&v—F†÷WBÅTäw27—7FVÒ6Æ–6¶æB6÷VçEö–æG&6·0¢¢†f7B#‚’à¢¢ð¢vWBf—6–&ÆUG&6·2‚’°¢&WGW&âF†—2çG&6·4–ä÷&FW"æf–ÇFW"‚‡B’Óâ5•5DTÕõE$4µõE•U2æ†2‡BçG&6µG—RçfÇVRóò""’“°¢Ð¢òòÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¢òò6öÖÖæG0¢òòÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¢ò¢ ¢¢7&VFRG&6·2–âöæRVæFò7FWÂæB&W6öÇfRFòF†VÒöæ6RF†W’&RÆ—7FVB–à¢¢´Æ–æ²G&6·7Òv—F‚F†V—"&÷W'F–W2ÆöFVC¢öæR´Æ–æ²G&6·ÒÂ÷"6÷VçFöbF†VÒâÅTä¢¢ç7vW'2F†RæWrV–G2†f7B3R’Â6òæ÷F†–ær†2Fò&Rf÷VæB'’æÖRà¢ ¢¢–ç6–FR&F6‚´Æ–æ²G&ç67F–öçÒÅTä†öÆG2F†RæWrG&6·2&6²VçF–ÂF†R6öÖÖ—B†f7G0¢¢sBÂ3R’Â6òF†—2&W6öÇfW2Böæ6RFòG&6·2v†÷6R–F—26WBæBv†÷6R&÷2&V@¢¢VæFVf–æVFVçF–ÂF†VââF†W’&RF†Rö&¦V7G26W76–öâçG&6·6Æ—7G2gFW"F†R6öÖÖ—Bà¢ ¢¢W†×ÆP¢¢6öç7B¶&75ÒÒv—B6W76–öâææWuG&6²‡²æÖS¢t&72rÂ7FVÔf÷&ÖC¢vÖöæòrÒ“°¢¢&72ææÖRçfÇVS²òòt&72p¢ ¢¢W†×ÆP¢¢òòG&6²æB—G26Æ—2öæRVæFòVçG'’à¢¢v—B6W76–öâçG&ç67F–öâ‚tFBÆö÷rÂ7–æ2‚’Óâ°¢¢6öç7B·G&6µÒÒv—B6W76–öâææWuG&6²‡²æÖS¢tÆö÷rÂ7FVÔf÷&ÖC¢w7FW&VòrÒ“°¢¢v—B6W76–öâæ–ç6W'D6Æ—‡²G&6µV–C¢G&6²æ–BÂ6÷W&6UV–BÂ7F'EF–6³¢Â7F÷F–6³¢ÇVæåt„ôÄUôäõDRÂ6÷W&6U7F÷ç3¢&S’Ò“°¢¢Ò“°¢¢ð¢7–æ2æWuG&6²†÷F–öç2Ò·Ò’°¢6öç7B–ÆöBÒ²V–C¢F†—2çV–BÂæÖS¢÷F–öç2ææÖRóò%VçF—FÆVB"ÂG&6µ÷G—S¢÷F–öç2çG&6µG—Róò&VF–ò"Â7FVÕöf÷&ÖC¢÷F–öç2ç7FVÔf÷&ÖBóò&Ööæò"Ó°¢–b†÷F–öç2æ6÷VçBÓÒfö–B’–ÆöE²&6÷VçB%ÒÒ÷F–öç2æ6÷VçC°¢–b†÷F–öç2æÖ¶TæÖUVæ—VRÓÒfö–B’–ÆöE²&Ö¶UöæÖU÷Væ—VR%ÒÒ÷F–öç2æÖ¶TæÖUVæ—VS°¢–b†÷F–öç2æföÆFW%V–BÓÒfö–B’–ÆöE²&föÆFW%÷V–B%ÒÒ÷F–öç2æföÆFW%V–C°¢6öç7BV–G2Ò&WÇ•V–G2†v—BF†—2ç÷7B‚&æWu÷G&6²"Â–ÆöB’“°¢–b‡V–G2æÆVæwF‚ÓÓÒ’F‡&÷ræWrTW'&÷"‚&–çfÆ–E÷&W7öç6R"Â&æWu÷G&6²ç7vW&VBv—F†÷WBG&6²V–B"Â²Fƒ¢G·F†—2çF‡ÒöæWu÷G&6¶Ò“°¢&WGW&âF†—2ç&W6öÇfUG&6·2‡V–G2“°¢Ð¢ò¢¢F†RG&6·2æWu÷G&6¶ÖFS¢Æ—7FVBæBÆöFVBÂ÷"†æFÆW2–ç6–FR&F6‚â¢ð¢7–æ2&W6öÇfUG&6·2‡V–G2’°¢–b‡F†—2çG&ç67F–öäÖöFRÓÓÒ&&F6‚"’&WGW&âV–G2æÖ‚‡V–B’ÓâF†—2çG&6·2æÖVÖ&W"‡V–B’“°¢v—B6WGFÆR‚‚’ÓâV–G2æWfW'’‚‡V–B’ÓâF†—2çG&6·2æ'”–B‡V–B’ÓÒfö–BÇÂF†—2æ'W6W2æ'”–B‡V–B’ÓÒfö–B’Â&æWrG&6·2"Â°¢Fƒ¢G·F†—2çF‡Ò÷G&6·6À¢&Vg&W6ƒ¢‚’Óâ&öÖ—6RæÆÂ…·F†—2çG&6·2ç&VÆöB‚’ÂF†—2æ'W6W2ç&VÆöB‚•Ò’çF†Vâ‚‚’Óâfö–B’À¢fÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚¢Ò“°¢v—BF†—2çG&6·2æÖVÖ&W'5&VG’‚“°¢v—BF†—2æ6Æ–VçBç6WGFÆVB‚“°¢&WGW&âV–G2æÖ‚‡V–B’ÓâF†—2çG&6·2æ'”–B‡V–B’’æf–ÇFW"‚‡B’ÓâBÓÒfö–B“°¢Ð¢ò¢ ¢¢7&VFRâW‚'W2†æWu÷G&6¶v—F‚G&6µ÷G—S¢&'W2&Âf7Bƒ2’–âöæRVæFò7FWÂæ@¢¢&W6öÇfRFòF†R´Æ–æ²'W7Òöæ6R—B—2Æ—7FVB–â´Æ–æ²'W6W7Òv—F‚—G2&÷W'F–W2ÆöFVBà¢ ¢¢W†×ÆP¢¢6öç7B&WfW&"Òv—B6W76–öâææWt'W2‡²æÖS¢u&WfW&"rÒ“°¢¢v—BG&6²æ÷WGWG2æ'”–B‚w6VæEór’æ76–vâ‡&WfW&"“°¢¢ð¢7–æ2æWt'W2†÷F–öç2Ò·Ò’°¢&WGW&âF†—2æ7&VFT'W2‡²V–C¢F†—2çV–BÂæÖS¢÷F–öç2ææÖRóò$'W2"ÂG&6µ÷G—S¢&'W2"Â7FVÕöf÷&ÖC¢÷F–öç2ç7FVÔf÷&ÖBóò'7FW&Vò"ÒÂ&æWr'W2"“°¢Ð¢ò¢¢÷7BæWu÷G&6¶f÷"'W2æB&W6öÇfRFò—BÂÆ—7FVBæBÆöFVBâ¢ð¢7–æ27&VFT'W2‡–ÆöBÂv†B’°¢6öç7B&WÇ’Òv—BF†—2ç÷7B‚&æWu÷G&6²"Â–ÆöB“°¢6öç7BV–BÒ&WÇ“òçV–C°¢–b‡G—VöbV–BÓÒ'7G&–ær"ÇÂV–B’F‡&÷ræWrTW'&÷"‚&–çfÆ–E÷&W7öç6R"Â&æWu÷G&6²ç7vW&VBv—F†÷WB'W2V–B"Â²Fƒ¢G·F†—2çF‡ÒöæWu÷G&6¶Ò“°¢v—B6WGFÆR‚‚’ÓâF†—2æ'W6W2æ'”–B‡V–B’ÓÒfö–BÂv†BÂ°¢Fƒ¢G·F†—2çF‡Òö'W6W6À¢&Vg&W6ƒ¢‚’ÓâF†—2æ'W6W2ç&VÆöB‚’À¢fÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚¢Ò“°¢v—BF†—2æ'W6W2æÖVÖ&W'5&VG’‚“°¢&WGW&âF†—2æ'W6W2æ'”–B‡V–B“°¢Ð¢ò¢ ¢¢7&VFRföÆFW"G&6²–âöæRVæFò7FWÂæB&W6öÇfRFò—Böæ6R—B—2Æ—7FVB–à¢¢´Æ–æ²'W6W7Òv—F‚—G2&÷W'F–W2ÆöFVB†f7B3b’âföÆFW"—2âW‚'W2v†÷6P¢¢´Æ–æ²'W2æföÆFW$ÖöFWÒ—2æ÷BvæöæRvÂ6ò—B—2´Æ–æ²'W7Òv—F‚—4föÆFW&G'VRâ—BvöW0¢¢Æ7B–âF†R6W76–öâÂ÷"f—'7B–ç6–FRföÆFW%V–F†f7B3r’âW@¢¢G&6·2–â—Bv—F‚æWuG&6²‡²föÆFW%V–BÒ–÷"´Æ–æ²Ö÷fUFôföÆFW'Ó²Æ—7BF†VÒv—F€¢¢´Æ–æ²föÆFW$6öçFVçG7Òà¢ ¢¢F‡&÷w2µTW'&÷'ÒFWf–6RæFF&6UöW'&÷&v†VâföÆFW%V–F—2æ÷BföÆFW"à¢¢W†×ÆP¢¢6öç7BG'V×2Òv—B6W76–öâææWtföÆFW"‡²æÖS¢tG'V×2rÒ“°¢¢6öç7B¶¶–6²Â6æ&UÒÒv—B6W76–öâææWuG&6²‡²æÖS¢tG'VÒrÂ6÷VçC¢"ÂÖ¶TæÖUVæ—VS¢G'VRÂföÆFW%V–C¢G'V×2æ–BÒ“°¢ ¢¢W†×ÆP¢¢òòföÆFW"F†BöæÇ’w&÷W2Â–ç6–FRæ÷F†W"föÆFW"à¢¢6öç7BW&2Òv—B6W76–öâææWtföÆFW"‡²æÖS¢uW&2rÂÖöFS¢v6öçF–æW"rÂföÆFW%V–C¢G'V×2æ–BÒ“°¢¢ð¢7–æ2æWtföÆFW"†÷F–öç2Ò·Ò’°¢6öç7BÖöFRÒ÷F–öç2æÖöFRóò'7VÖÖ–ær#°¢–b†ÖöFRÓÒ'7VÖÖ–ær"bbÖöFRÓÒ&6öçF–æW""’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"ÂæWtföÆFW"‚“¢Væ¶æ÷vâÖöFRGµ7G&–ær†ÖöFR—ÖÂ²Fƒ¢G·F†—2çF‡ÒöæWu÷G&6¶Ò“°¢6öç7B–ÆöBÒ²V–C¢F†—2çV–BÂæÖS¢÷F–öç2ææÖRóò$föÆFW""ÂG&6µ÷G—S¢&'W2"Â7FVÕöf÷&ÖC¢÷F–öç2ç7FVÔf÷&ÖBóò'7FW&Vò"ÂföÆFW%öÖöFS¢ÖöFRÓ°¢–b†÷F–öç2æföÆFW%V–BÓÒfö–B’–ÆöE²&föÆFW%÷V–B%ÒÒ÷F–öç2æföÆFW%V–C°¢6öç7B'W2Òv—BF†—2æ7&VFT'W2‡–ÆöBÂ&æWrföÆFW""“°¢v—B6WGFÆR‚‚’Óâ'W2ææÖRçfÇVRÓÒfö–Bbb'W2æföÆFW$ÖöFRçfÇVRÓÓÒÖöFRbb†÷F–öç2æföÆFW%V–BÓÓÒfö–BÇÂ'W2æföÆFW%V–BçfÇVRÓÓÒ÷F–öç2æföÆFW%V–B’Â&æWrföÆFW""Â°¢Fƒ¢'W2çF‚À¢&Vg&W6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&RæÆöB†'W2çF‚Â²6†–ÆG&Vã¢fÇ6RÂ6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ’À¢fÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚¢Ò“°¢&WGW&â'W3°¢Ð¢ò¢ ¢¢F†RföÆFW"G&6·2Â–âæò'F–7VÆ"÷&FW#¢F†R'W6W2v†÷6RföÆFW"ÖöFR—2æ÷BvæöæRvà¢¢W6R´Æ–æ²föÆFW$6öçFVçG7Òf÷"F†R†–W&&6‡’à¢ ¢¢W†×ÆP¢¢f÷"†6öç7BföÆFW"öb6W76–öâæföÆFW'2’6öç6öÆRæÆör†föÆFW"ææÖRçfÇVRÂföÆFW"æföÆFW$ÖöFRçfÇVR“°¢¢ð¢vWBföÆFW'2‚’°¢&WGW&âF†—2æ'W6W2æ—FV×2æf–ÇFW"‚†"’Óâ"æ—4föÆFW"“°¢Ð¢ò¢ ¢¢F†RG&6·2æB'W6W2F—&V7FÇ’–ç6–FRföÆFW&Â÷"BF†R6W76–öâ&ö÷Bf÷"çVÆÆÂ6÷'FV@¢¢'’F†V—"÷&FW&âF†V—"÷vâföÆFW%V–FæÖW2F†RföÆFW"âBF†R&ö÷BF†—2–æ6ÇVFW0¢¢ÅTäw27—7FVÒG&6·2æB'W6W2†6Æ–6²Â6÷VçBÖ–âÂÖ7FW"Â7VW2’à¢ ¢¢W†×ÆP¢¢6öç7BvÆ²Ò†föÆFW"ÂFWF‚Ò’Óâ°¢¢f÷"†6öç7B6‚öb6W76–öâæföÆFW$6öçFVçG2†föÆFW"’’°¢¢6öç6öÆRæÆör‚rrç&WVB†FWF‚’²6‚ææÖRçfÇVR“°¢¢–b†6‚–ç7Fæ6VöbÇVæä'W2bb6‚æ—4föÆFW"’vÆ²†6‚ÂFWF‚²“°¢¢Ð¢¢Ó°¢¢vÆ²†çVÆÂ“°¢¢ð¢föÆFW$6öçFVçG2†föÆFW"’°¢6öç7B–BÒföÆFW"ÓÓÒçVÆÂòçVÆÂ¢G—VöbföÆFW"ÓÓÒ'7G&–ær"òföÆFW"¢föÆFW"æ–C°¢6öç7B–ç6–FRÒ†2’Óâ†2æföÆFW%V–BçfÇVRóòçVÆÂ’ÓÓÒ–C°¢&WGW&â²ââçF†—2çG&6·2æ—FV×2æf–ÇFW"†–ç6–FR’ÂââçF†—2æ'W6W2æ—FV×2æf–ÇFW"†–ç6–FR•Òç6÷'B‚†Â"’Óâ†æ÷&FW"çfÇVRóò’Ò†"æ÷&FW"çfÇVRóò’“°¢Ð¢ò¢ ¢¢Ö÷fRG&6·2æB'W6W2†föÆFW'2FöòÂv—F‚WfW'—F†–ær–ç6–FRF†VÒ’–çFòföÆFW&Â÷"Fð¢¢F†R6W76–öâ&ö÷Bv—F‚çVÆÆÂ–âöæRVæFò7FW„ÅTäw2Ö÷fU÷FõöföÆFW&Âf7B3b’Âæ@¢¢&W6öÇfRöæ6RV6‚öæRw2´Æ–æ²6†ææVÂæföÆFW%V–GÒ6†÷w2—BâF†W’vòf—'7B–âF†RföÆFW"Â÷ ¢¢gFW"÷F–öç2ægFW&†f7B3r“²´Æ–æ²&V÷&FW'ÒÖ÷fW2F†VÒv—F†–â—BâÅTä&W&÷WFW2F†RÖ–â÷WGW@¢¢öbWfW'—F†–ærÖ÷fVBFòF†RæV&W7B7VÖÖ–ærföÆFW"—B—2æ÷r–âÂVÇ6RF†RÖ7FW"à¢ ¢¢F‡&÷w2µTW'&÷'ÒV7'bæ–çfÆ–E÷fÇVVv†VâföÆFW&—2æ÷BföÆFW"Â÷"v÷VÆBVæBW ¢¢–ç6–FR—G6VÆbà¢¢W†×ÆP¢¢6öç7Bfö6Ç2Òv—B6W76–öâææWtföÆFW"‡²æÖS¢ufö6Ç2rÒ“°¢¢v—B6W76–öâæÖ÷fUFôföÆFW"…¶ÆVBÂ†&Ööç•ÒÂfö6Ç2“°¢¢v—B6W76–öâæÖ÷fUFôföÆFW"…¶†&Ööç•ÒÂçVÆÂ“²òò&6²FòF†R&ö÷@¢¢ð¢7–æ2Ö÷fUFôföÆFW"†—FV×2ÂföÆFW"Â÷F–öç2Ò·Ò’°¢6öç7B–G2Ò—FV×2æÖ‚†’’ÓâG—Vöb’ÓÓÒ'7G&–ær"ò’¢’æ–B“°¢–b†–G2æÆVæwF‚ÓÓÒ’&WGW&ã°¢6öç7BföÆFW%V–BÒföÆFW"ÓÓÒçVÆÂòçVÆÂ¢G—VöbföÆFW"ÓÓÒ'7G&–ær"òföÆFW"¢föÆFW"æ–C°¢6öç7Bæ6†÷"Ò÷F–öç2ægFW"ÓÓÒfö–BÇÂ÷F–öç2ægFW"ÓÓÒçVÆÂòçVÆÂ¢G—Vöb÷F–öç2ægFW"ÓÓÒ'7G&–ær"ò÷F–öç2ægFW"¢÷F–öç2ægFW"æ–C°¢6öç7B–ÆöBÒ²6W76–öå÷V–C¢F†—2çV–BÂgFW%÷V–G3¢–G2Ó°¢–b†föÆFW%V–B’–ÆöE²&föÆFW%÷V–B%ÒÒföÆFW%V–C°¢–b†æ6†÷"ÓÒçVÆÂ’–ÆöE²&&Vf÷&U÷V–B%ÒÒæ6†÷#°¢6öç7B&VçDöc"ÒæWrÖ‡F†—2æ6†ææVÇ4–ä÷&FW"æÖ‚†2’Óâ¶2æ–BÂ2æföÆFW%V–BçfÇVRóòçVÆÅÒ’“°¢6öç7BF÷ÆWfVÂÒ–G2æf–ÇFW"‚†–B’Óâ°¢f÷"†ÆWBbÒ&VçDöc"ævWB†–B’óòçVÆÃ²c²bÒ&VçDöc"ævWB†b’óòçVÆÂ’–b†–G2æ–æ6ÇVFW2†b’’&WGW&âfÇ6S°¢&WGW&âG'VS°¢Ò“°¢6öç7B¶æ÷vâÒF÷ÆWfVÂæWfW'’‚†–B’Óâ&VçDöc"æ†2†–B’’bb†æ6†÷"ÓÓÒçVÆÂÇÂ&VçDöc"æ†2†æ6†÷"’“°¢6öç7B&÷w2ÒF†—2æ6†ææVÇ4–ä÷&FW"æÖ‚†2’Óâ‡²–C¢2æ–BÂföÆFW%V–C¢F÷ÆWfVÂæ–æ6ÇVFW2†2æ–B’òföÆFW%V–B¢2æföÆFW%V–BçfÇVRóòçVÆÂÒ’“°¢6öç7BW‡V7FVBÒÆææVD÷&FW"‡&÷w2ÂF÷ÆWfVÂÂæ6†÷"’æ¦ö–â‚“°¢v—BF†—2ç÷7B‚'G&6·2öÖ÷fU÷FõöföÆFW""Â–ÆöB“°¢–b‡F†—2çG&ç67F–öäÖöFRÓÓÒ&&F6‚"’&WGW&ã°¢6öç7B6†ææVÇ2Ò‚’ÓâF÷ÆWfVÂæÖ‚†–B’ÓâF†—2çG&6·2æ'”–B†–B’óòF†—2æ'W6W2æ'”–B†–B’“°¢6öç7BÆ6VBÒ‚’Óâ6†ææVÇ2‚’æWfW'’‚†2’Óâ2ÓÓÒfö–BÇÂ†2æföÆFW%V–BçfÇVRóòçVÆÂ’ÓÓÒföÆFW%V–B“°¢v—B6WGFÆR‚‚’ÓâÆ6VB‚’bb‚¶æ÷vâÇÂF†—2æ6†ææVÇ4–ä÷&FW"æÖ‚†2’Óâ2æ–B’æ¦ö–â‚’ÓÓÒW‡V7FVB’Â&Ö÷fRFòföÆFW""Â°¢Fƒ¢G·F†—2çF‡Ò÷G&6·6À¢&Vg&W6ƒ¢‚’Óâ&öÖ—6RæÆÂ…·F†—2çG&6·2ç&VÆöB‚’ÂF†—2æ'W6W2ç&VÆöB‚•Ò’çF†Vâ‚‚’Óâfö–B’À¢fÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚¢Ò“°¢Ð¢ò¢ ¢¢Ö÷fRG&6·2æB'W6W2Fò§W7BgFW"gFW&Â÷"f—'7BÂ–âöæRVæFò7FW„ÅTäw0¢¢6†ævUö÷&FW&Âf7B3r’ÂæB&W6öÇfRöæ6R´Æ–æ²6†ææVÇ4–ä÷&FW'Ò6†÷w2F†RæWr÷&FW"à¢¢F†R—FV×2¶VWF†V—"÷&FW"ÖöærF†V×6VÇfW22v—fVâÂæBföÆFW"Ö÷fW2v—F‚WfW'—F†–æp¢¢–ç6–FR—Bà¢ ¢¢æ÷F†–ær6†ævW2föÆFW#¢ÅTä¶VW2V6‚föÆFW"w26öçFVçG2FövWF†W"&–v‡BgFW"—BÂ6òà¢¢æ6†÷"–ç6–FRæ÷F†W"föÆFW"öæÇ’FV6–FW2v†W&RF†R—FVÒÆæG2Ööær—G2÷vâ6–&Æ–æw2à¢¢W6R´Æ–æ²Ö÷fUFôföÆFW'ÒFò6†ævRföÆFW"âÅTäç7vW'2F†R6ÖRv†WF†W"÷"æ÷Bç—F†–æp¢¢Ö÷fVBÂ6òâ–BF†—26W76–öâFöW2æ÷BÆ—7B&V¦V7G2†W&R&F†W"F†âFö–æræ÷F†–ærà¢ ¢¢F‡&÷w2µTW'&÷'Ò÷WEööe÷&ævVf÷"G&6²÷"'W2†÷"æ6†÷"’F†R6W76–öâFöW2æ÷BÆ—7Bà¢¢W†×ÆP¢¢òòWBF†R&72§W7BgFW"F†RG'V×2ÂF†VâF†Rfö6Âf—'7Bà¢¢v—B6W76–öâç&V÷&FW"…¶&75ÒÂ²gFW#¢G'V×2Ò“°¢¢v—B6W76–öâç&V÷&FW"…·fö6ÅÒ“°¢¢ð¢7–æ2&V÷&FW"†—FV×2Â÷F–öç2Ò·Ò’°¢6öç7B–G2Ò—FV×2æÖ‚†’’ÓâG—Vöb’ÓÓÒ'7G&–ær"ò’¢’æ–B“°¢–b†–G2æÆVæwF‚ÓÓÒ’&WGW&ã°¢6öç7Bæ6†÷"Ò÷F–öç2ægFW"ÓÓÒfö–BÇÂ÷F–öç2ægFW"ÓÓÒçVÆÂòçVÆÂ¢G—Vöb÷F–öç2ægFW"ÓÓÒ'7G&–ær"ò÷F–öç2ægFW"¢÷F–öç2ægFW"æ–C°¢6öç7BÆ—7FVBÒ†–B’ÓâF†—2çG&6·2æ'”–B†–B’ÓÒfö–BÇÂF†—2æ'W6W2æ'”–B†–B’ÓÒfö–B°¢f÷"†6öç7B–Böbæ6†÷"ÓÓÒçVÆÂò–G2¢²ââæ–G2Âæ6†÷%Ò’°¢–b‚Æ—7FVB†–B’’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â&V÷&FW"‚“¢æòG&6²÷"'W2G¶–GÒ–âF†—26W76–öæÂ²Fƒ¢G·F†—2çF‡Ò÷G&6·2ö6†ævUö÷&FW&Ò“°¢Ð¢6öç7B7W'&VçBÒ‚’ÓâF†—2æ6†ææVÇ4–ä÷&FW"æÖ‚†2’Óâ‡²–C¢2æ–BÂföÆFW%V–C¢2æföÆFW%V–BçfÇVRóòçVÆÂÒ’“°¢6öç7BW‡V7FVBÒÆææVD÷&FW"†7W'&VçB‚’Â–G2Âæ6†÷"’æ¦ö–â‚“°¢6öç7B–ÆöBÒ²6W76–öå÷V–C¢F†—2çV–BÂgFW%÷V–G3¢–G2Ó°¢–b†æ6†÷"ÓÒçVÆÂ’–ÆöE²&&Vf÷&U÷V–B%ÒÒæ6†÷#°¢v—BF†—2ç÷7B‚'G&6·2ö6†ævUö÷&FW""Â–ÆöB“°¢–b‡F†—2çG&ç67F–öäÖöFRÓÓÒ&&F6‚"’&WGW&ã°¢v—B6WGFÆR‚‚’Óâ7W'&VçB‚’æÖ‚‡"’Óâ"æ–B’æ¦ö–â‚’ÓÓÒW‡V7FVBÂ'&V÷&FW""Â°¢Fƒ¢G·F†—2çF‡Ò÷G&6·6À¢&Vg&W6ƒ¢‚’Óâ&öÖ—6RæÆÂ…·F†—2çG&6·2ç&VÆöB‚’ÂF†—2æ'W6W2ç&VÆöB‚•Ò’çF†Vâ‚‚’Óâfö–B’À¢fÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚¢Ò“°¢Ð¢ò¢ ¢¢Ö¶RG&6²g&öÒ&W6WB–âöæRVæFò7FW†f7B3"’Â2ÅTäw2æWrG&6²g&öÒ&W6W@¢¢FöW2ÂæB&W6öÇfRFòF†RæWrG&6·2öæ6RF†W’&RÆ—7FVB–â´Æ–æ²G&6·7Òv—F‚F†V— ¢¢&÷W'F–W2ÆöFVBâF†R&W6WB—2&÷rg&öÒ´Æ–æ²&W6WG2çG&6µ6VÆV7F–öçÒ÷ ¢¢ÇVæç&W6WG2çVW'’‡²FWf–6UG—T–C¢wG&6²rÂ–æ6ÇVFT–ç7G'VÖVçE&W6WG3¢G'VRÒ– ¢ ¢¢ÒG&6²&W6WBÖ¶W2—G2G&6·2v—F‚—G2ÇVv–ç2æB6WGF–æw3¢öæRæÖVBæÖVÂ÷ ¢¢f÷"×VÇF’×G&6²&W6WB6WfW&ÂÂ¶VW–ærF†RæÖW26fVB–â—C²Ö7FW"'W2&W6W@¢¢ÆöG2öçFòF†RÖ7FW"'W2æBÖ¶W2æöæRÂ6òµÖ°¢¢Òâ–ç7G'VÖVçBÇVv–âw2&W6WBÖ¶W27FW&Vò–ç7G'VÖVçBG&6²v—F‚F†RÇVv–âöâ—BÀ¢¢öâF†B&W6WC²âVffV7BÇVv–âw2&W6WBâVF–òG&6²v—F‚F†RÇVv–âà¢ ¢¢ÅTä6VÆV7G2F†RæWrG&6·2â&V¦V7G2v—F‚FWf–6RæFF&6UöW'&÷&f÷"âVæ¶æ÷vâ&W6WBà¢ ¢¢W†×ÆP¢¢6öç7B6VÂÒÇVæç&W6WG2çG&6µ6VÆV7F–öâ‡²6FVv÷'“¢t–ç7G'VÖVçBrÒ“°¢¢v—B6VÂç&VG’‚“°¢¢6öç7B·G&6µÒÒv—B6W76–öâææWuG&6´g&öÕ&W6WB‡6VÂç&W6WG2æ—FV×5³Ò“°¢¢G&6²ææÖRçfÇVS²òòF†R&W6WBw2æÖP¢¢ð¢7–æ2æWuG&6´g&öÕ&W6WB‡&W6WBÂ÷F–öç2Ò·Ò’°¢6öç7B–ÆöBÒ²V–C¢F†—2çV–BÂæÖS¢÷F–öç2ææÖRóò&W6WBææÖRÂ&W6WE÷V–C¢&W6WBçV–BÂ6÷VçC¢ÂÖ¶UöæÖU÷Væ—VS¢÷F–öç2æÖ¶TæÖUVæ—VRóòG'VRÓ°¢–b†÷F–öç2æ&Vf÷&UV–BÓÒfö–B’–ÆöE²&&Vf÷&U÷V–B%ÒÒ÷F–öç2æ&Vf÷&UV–C°¢–b†÷F–öç2æföÆFW%V–BÓÒfö–B’–ÆöE²&föÆFW%÷V–B%ÒÒ÷F–öç2æföÆFW%V–C°¢–b†÷F–öç2ç7FVÔf÷&ÖBÓÒfö–B’–ÆöE²'7FVÕöf÷&ÖB%ÒÒ÷F–öç2ç7FVÔf÷&ÖC°¢6öç7BV–G2Ò&WÇ•V–G2†v—BF†—2ç÷7B‚&æWu÷G&6²"Â–ÆöB’“°¢–b‡V–G2æÆVæwF‚ÓÓÒ’&WGW&âµÓ°¢&WGW&âF†—2ç&W6öÇfUG&6·2‡V–G2“°¢Ð¢ò¢ ¢¢VæFòF†RÆ7B6÷VçF7FW2ÂæB&W6öÇfRöæ6RÅTä†2W6†VBv†BF†RVæFò&W7F÷&VBÂ6ð¢¢F†RÖöFVÂ&VG2F†R&W7F÷&VBfÇVW2âÅTäç7vW'2VæFö&Vf÷&R—BW6†W2F†VÒÂæB&V6÷&G0¢¢öæR×6†÷B6öçG&öÂw&—FRw2÷vâVæFòVçG'’&÷WB×2gFW"F†Rw&—FR&W6öÇfW2†f7B#S“ ¢¢âVæFò7G&–v‡BgFW"7V6‚w&—FRg&öÒF†—26Æ–VçBf—'7Bv—G2f÷"F†BVçG'’Â6ò—@¢¢VæFöW2F†Rw&—FRæBæ÷BF†R7FW&Vf÷&R—BâV6‚v—B—26VBB"2à¢ ¢¢W†×ÆP¢¢v—BG&6²æv–âç&VÂç6WB‚Ób“°¢¢v—B6W76–öâçVæFò‚“°¢¢G&6²æv–âç&VÂçfÇVS²òòv–à¢¢ð¢VæFò†6÷VçBÒ’°¢&WGW&âF†—2çVæFô÷%&VFò‚'VæFò"Â6÷VçB“°¢Ð¢ò¢ ¢¢&VFòF†RÆ7B6÷VçFVæFöæR7FW2Â&W6öÇf–æröæ6RÅTä†2W6†VBv†B6†ævVBÂ0¢¢´Æ–æ²VæF÷ÒFöW2à¢ ¢¢W†×ÆP¢¢v—B6W76–öâçVæFò‚“°¢¢v—B6W76–öâç&VFò‚“°¢¢ð¢&VFò†6÷VçBÒ’°¢&WGW&âF†—2çVæFô÷%&VFò‚'&VFò"Â6÷VçB“°¢Ð¢ò¢ ¢¢VæFò÷"&VFòVçF–ÂV–F—2F†R7W'&VçBVçG'’Â–âöæRVæFö÷"&VFö6öÖÖæBÂ26Æ–6¶–æp¢¢Æ–æRöbÅTäw2VæFò†—7F÷'’FöW2†f7B#ƒ’âÆöG2´Æ–æ²VæFô†—7F÷'—Ò–bæVVFVBâ&W6öÇfW0¢¢öæ6R´Æ–æ²VæFõV–GÒ—2V–FæBÅTä†2W6†VBv†B6†ævVC²æ÷F†–ær—26VçBv†Vâ—@¢¢Ç&VG’—2â&V¦V7G2v—F‚æ÷Eöf÷VæFf÷"V–Bæ÷B–âF†R†—7F÷'’ÂæBv—F‚VæFõ÷7F÷VF ¢¢†æÖ–ærF†RVçG'’ÅTä7F÷VBöâ’v†VâÅTäVæG2VÇ6Wv†W&Rà¢ ¢¢W†×ÆP¢¢v—B6W76–öâçVæFô†—7F÷'’æÆöB‚“°¢¢6öç7B7FW2Ò6W76–öâçVæFô†—7F÷'’æ—FV×3°¢¢v—B6W76–öâçVæFõFò‡7FW5·7FW2æÆVæwF‚Ò5Òæ–B“²òòGvò7FW2&6²Â–âöæR6öÖÖæ@¢¢ð¢7–æ2VæFõFò‡V–B’°¢v—BF†—2ç&VG’‚“°¢6öç7B†—7F÷'’ÒF†—2çVæFô†—7F÷'“°¢v—B†—7F÷'’æÆöB‚“°¢v—B†—7F÷'’æÖVÖ&W'5&VG’‚“°¢v—BVæFôVçG&–W5&V6÷&FVB‡F†—2æ6Æ–VçBÂF†—2çV–B“°¢6öç7Bv†W&RÒ²Fƒ¢G·F†—2çF‡Ò÷VæFõ÷VWVW6Ó°¢6öç7BF&vWBÒ†—7F÷'’æ'”–B‡V–B“°¢–b‚F&vWBÇÂF&vWBç&÷v–BçfÇVRÓÓÒfö–B’F‡&÷ræWrTW'&÷"‚&æ÷Eöf÷VæB"ÂVæFõFò‚“¢æòVæFòVçG'’G·V–GÒ–âF†—26W76–öæÂv†W&R“°¢–b‡F†—2çVæFõV–BçfÇVRÓÓÒfö–B’F‡&÷ræWrTW'&÷"‚'Væf–Æ&ÆR"Â'VæFõFò‚“¢ÅTä†2æ÷B&W÷'FVBF†R6W76–öâw2VæFõ÷V–B"Â²Fƒ¢F†—2çF‚Ò“°¢6öç7BBÒ‡R’Óâ†—7F÷'’æ'”–B‡RóòTäDõôõ$”t”åõT”B“°¢6öç7B7W'&VçBÒB‡F†—2çVæFõV–BçfÇVR“òç&÷v–BçfÇVS°¢–b†7W'&VçBÓÓÒfö–B’F‡&÷ræWrTW'&÷"‚&æ÷Eöf÷VæB"ÂVæFõFò‚“¢F†R7W'&VçBVæFòVçG'’Gµ7G&–ær‡F†—2çVæFõV–BçfÇVR—Ò—2æ÷B–âF†R†—7F÷'–Âv†W&R“°¢6öç7BvöÂÒF&vWBç&÷v–BçfÇVS°¢–b†vöÂÓÓÒ7W'&VçB’&WGW&ã°¢6öç7BÆòÒÖF‚æÖ–â†vöÂÂ7W'&VçB“°¢6öç7B†’ÒÖF‚æÖ‚†vöÂÂ7W'&VçB“°¢6öç7B7FW2Ò†—7F÷'’æ—FV×2æf–ÇFW"‚†R’Óâ†Rç&÷v–BçfÇVRóòÓ’âÆòbb†Rç&÷v–BçfÇVRóòÓ’ÃÒ†’’æÆVæwFƒ°¢6öç7B&WÇ’Òv—BF†—2çVæFô÷%&VFò†vöÂÂ7W'&VçBò'VæFò"¢'&VFò"Â7FW2“°¢6öç7BÆæFVBÒ&WÇ“òçV–C°¢–b†ÆæFVBÓÒV–Bbb†ÆæFVBÓÓÒfö–Bbb‡F†—2çVæFõV–BçfÇVRóòTäDõôõ$”t”åõT”B’ÓÓÒV–B’’°¢6öç7BæÖRÒÆæFVBÓÓÒfö–Bòfö–B¢B†ÆæFVB“òææÖRçfÇVS°¢F‡&÷ræWrTW'&÷"‚'VæFõ÷7F÷VB"ÂVæFõFò‚“¢ÅTä7F÷VBöâG¶æÖRò"G¶æÖWÒ"‚G¶ÆæFVGÒ–¢7G&–ær†ÆæFVBóòF†—2çVæFõV–BçfÇVR—ÒÂæ÷BG·V–GÖÂ²Fƒ¢F†—2çF‚Ò“°¢Ð¢v—B6WGFÆR‚‚’Óâ‡F†—2çVæFõV–BçfÇVRóòTäDõôõ$”t”åõT”B’ÓÓÒV–BÂ'VæFõFò‚’"Â²Fƒ¢F†—2çF‚ÂF—7÷6VC¢‚’ÓâF†—2æF—7÷6VBÒ“°¢Ð¢7–æ2VæFô÷%&VFò†6öÖÖæBÂ6÷VçB’°¢v—BVæFôVçG&–W5&V6÷&FVB‡F†—2æ6Æ–VçBÂF†—2çV–B“°¢6öç7BföÆÆ÷rÒF†—2çVæFõV–BçfÇVRÓÒfö–BbbF†—2çG&ç67F–öäÖöFS°¢6öç7BW6†W2ÒföÆÆ÷ròföÆÆ÷uVæFò‡F†—2æ6Æ–VçBç7F÷&RÂF†—2çF‚’¢fö–B°¢G'’°¢6öç7B&WÇ’Òv—BF†—2ç÷7B†6öÖÖæBÂ²6W76–öå÷V–C¢F†—2çV–BÂ6÷VçBÒ“°¢–b‡W6†W2bb&WÇ’ÓÒçVÆÂbb&WÇ’ÓÒfö–B’°¢v—BW6†W2ç6WGFÆVB‚“°¢v—BF†—2æ6Æ–VçBç6WGFÆVB‚“°¢Ð¢&WGW&â&WÇ“°¢Òf–æÆÇ’°¢W6†W3òç7F÷‚“°¢Ð¢Ð¢ò¢¢6fR†6öÖÖ—B’F†R6W76–öââ¢ð¢6fR†÷F–öç2Ò·Ò’°¢6öç7B–ÆöBÒ²6W76–öå÷V–C¢F†—2çV–BÓ°¢–b†÷F–öç2æÆ&VÂÓÒfö–B’–ÆöE²&Æ&VÂ%ÒÒ÷F–öç2æÆ&VÃ°¢–b†÷F–öç2æ6öÖÖVçG2ÓÒfö–B’–ÆöE²&6öÖÖVçG2%ÒÒ÷F–öç2æ6öÖÖVçG3°¢&WGW&âF†—2ç÷7B‚'6fU÷6W76–öâ"Â–ÆöB“°¢Ð¢ò¢ ¢¢'Vâfæ2öæRVæFö&ÆR7FWâ&÷'G2†F—66&F–ærVæF–ær6†ævW2’–bfæF‡&÷w2à¢¢6ÆÆVBv†–ÆRG&ç67F–öâ—2Ç&VG’÷VâÂfæ'Vç2–ç6–FRF†BöæS¢w&W'2F†B&F6€¢¢F†V—"÷vâ7FW2†÷WGWBç&WF&vWF’F†Vâ¦ö–âF†R6ÆÆW"w2VæFòVçG'’–ç7FVBöbæW7F–ærà¢ ¢¢&F6‚‡F†RFVfVÇB’†öÆG2ÅTäw2W6†W2VçF–ÂF†R6öÖÖ—BÂ6òF†RÖöFVÂ6†÷w2F†RVF—G0¢¢öæÇ’öæ6RF†—2&W6öÇfW2âv—F‚6öçF–çV÷W6ÂWfW'’6öÖÖæB&WÆ6W2F†RöæR&Vf÷&R—@¢¢‡6VR´Æ–æ²G&ç67F–öä÷F–öç2æ6öçF–çV÷W7Ò’à¢ ¢¢W†×ÆP¢¢v—B6W76–öâçG&ç67F–öâ‚u&VæÖRÆÂrÂ7–æ2‚’Óâ°¢¢f÷"†6öç7BBöb6W76–öâçG&6·2æ—FV×2’v—BBææÖRç6WB†G·BææÖRçfÇVWÒ†Ö—‚–“°¢¢Ò“°¢ ¢¢W†×ÆP¢¢òò&Ww&—FR6Æ—w2æ÷FW22öæRVæFò7FW¢FVÆWFRF†RöÆBöæW2Âw&—FRF†RæWröæW2à¢¢v—B6W76–öâçG&ç67F–öâ‚t‡VÖæ—¦RrÂ7–æ2‚’Óâ°¢¢6öç7BöÆBÒ6Æ—æÖ–F’ææ÷FW2æ—FV×3°¢¢v—B6Æ—æÖ–F’æFVÆWFTæ÷FW2†öÆB“°¢¢v—B6Æ—æFDæ÷FW2†öÆBæÖ‚†â’Óâ‡²—F6ƒ¢âç—F6‚ÂF–6³¢ÖF‚æÖ‚ƒÂâç7F'EF–6²²ÖF‚ç&÷VæB‚„ÖF‚ç&æFöÒ‚’ÒãR’¢C’’ÂÆVæwF…F–6·3¢âç7F÷F–6²Òâç7F'EF–6²ÂfVÆö6—G“¢âçfVÆö6—G’Ò’’“°¢¢Ò“°¢¢v—B6Æ—æÖ–F’ç&Vg&W6‚‚“°¢¢ð¢7–æ2G&ç67F–öâ†æÖRÂfâÂ÷F–öç2Ò·Ò’°¢–b‡F†—2çG&ç67F–öäÖöFR’&WGW&âfâ‚“°¢6öç7B6öçF–çV÷W2Ò÷F–öç2æ6öçF–çV÷W2óòfÇ6S°¢6öç7B–ÆöBÒ²6W76–öå÷V–C¢F†—2çV–BÂæÖRÂ—5ö6öçF–çV÷W3¢6öçF–çV÷W2Ó°¢–b†6öçF–çV÷W2’–ÆöE²'6VæG5÷VæFõöæ÷F–f–6F–öç2%ÒÒG'VS°¢v—BF†—2ç÷7B‚&&Vv–å÷G&ç67F–öâ"Â–ÆöB“°¢6öç7B÷Vã"ÒF†—2æ6Æ–VçBæ÷VåG&ç67F–öç3°¢÷Vã"ç6WB‡F†—2çV–BÂ6öçF–çV÷W2ò&6öçF–çV÷W2"¢&&F6‚"“°¢6öç7BvRÒvÆö&ÅF†—3°¢6öç7BöåvT†–FRÒ‚’Óâ°¢–b†÷Vã"ævWB‡F†—2çV–B’ÓÓÒfö–B’&WGW&ã°¢÷Vã"æFVÆWFR‡F†—2çV–B“°¢F†—2ç÷7B‚&&÷'E÷G&ç67F–öâ"Â²6W76–öå÷V–C¢F†—2çV–BÒ’æ6F6‚‚‚’Óâfö–B“°¢Ó°¢vRæFDWfVçDÆ—7FVæW#òâ‚'vV†–FR"ÂöåvT†–FR“°¢G'’°¢6öç7B&W7VÇBÒv—Bfâ‚“°¢÷Vã"æFVÆWFR‡F†—2çV–B“°¢v—BF†—2ç÷7B‚&6öÖÖ—E÷G&ç67F–öâ"Â²6W76–öå÷V–C¢F†—2çV–BÒ“°¢&WGW&â&W7VÇC°¢Ò6F6‚†W'"’°¢÷Vã"æFVÆWFR‡F†—2çV–B“°¢v—BF†—2ç÷7B‚&&÷'E÷G&ç67F–öâ"Â²6W76–öå÷V–C¢F†—2çV–BÒ’æ6F6‚‚‚’Óâfö–B“°¢F‡&÷rW'#°¢Òf–æÆÇ’°¢vRç&VÖ÷fTWfVçDÆ—7FVæW#òâ‚'vV†–FR"ÂöåvT†–FR“°¢Ð¢Ð¢ò¢ ¢¢&÷'BF†R6W76–öâw2÷VâG&ç67F–öâÂFò&V6÷fW"g&öÒöæR6Æ–VçBÆVgB÷Vã¢ÅTä¶VW0¢¢G&ç67F–öâ÷VâgFW"F†RvRF†B&Vvâ—B&VÆöG2÷"F—66öææV7G2†f7B#C’’Âæ@¢¢VF—G27V6‚26WEö–ç6W'G6F†Vâç7vW"V7'bæ–çfÆ–Eöö&¦V7Fâ&W6öÇfW2G'VVv†VâöæP¢¢v2÷VâæB—2æ÷r&÷'FVBÂfÇ6Vv†VâæöæRv2âÅTä&÷'G2F†R6W76–öâw2æWvW7@¢¢G&ç67F–öâv†–6†WfW"6Æ–VçB&Vvâ—BÂ6òF†—26âVæBæ÷F†W"6Æ–VçBw2&F6ƒ¢W6R—BFð¢¢&V6÷fW"Âæ÷BFòVæB–÷W"÷vâ´Æ–æ²G&ç67F–öçÒ‡F‡&÷rg&öÒ—G2gVæ7F–öâ–ç7FVB’à¢ ¢¢W†×ÆP¢¢G'’°¢¢v—B6Æ÷Bç6WEÇVv–â‚v6öÒçVVF–òçVG‚ãsbr“°¢¢Ò6F6‚†W'"’°¢¢–b†W'"æ6öFRÓÓÒwV7'bæ–çfÆ–Eöö&¦V7Brbb†v—B6W76–öâæ&÷'EG&ç67F–öâ‚’’’v—B6Æ÷Bç6WEÇVv–â‚v6öÒçVVF–òçVG‚ãsbr“°¢¢VÇ6RF‡&÷rW'#°¢¢Ð¢¢ð¢7–æ2&÷'EG&ç67F–öâ‚’°¢F†—2æ6Æ–VçBæ÷VåG&ç67F–öç2æFVÆWFR‡F†—2çV–B“°¢G'’°¢v—BF†—2ç÷7B‚&&÷'E÷G&ç67F–öâ"Â²6W76–öå÷V–C¢F†—2çV–BÒ“°¢&WGW&âG'VS°¢Ò6F6‚†W'"’°¢–b†W'"–ç7Fæ6VöbTW'&÷"bbW'"æ6öFRÓÓÒ'V7'bæ–çfÆ–Eöö&¦V7B"’&WGW&âfÇ6S°¢F‡&÷rW'#°¢Ð¢Ð¢ò¢ ¢¢ÆöBÇVv–ç2öâ6WfW&ÂG&6·2÷"'W6W22öæRVæFò7FWÂæB&W6öÇfRFòF†V—"6Æ÷G2öæ6P¢¢WfW'’öæR†2ÆöFVBâF†R–ç6W'G2vò÷WB–ç6–FR&F6‚G&ç67F–öâÂæBF†Rv—B6öÖW0¢¢gFW"F†R6öÖÖ—BÂ6–æ6RÅTä†öÆG2F†R6Æ÷G2rW6†W2VçF–ÂF†Vâ†f7BsB’âV6‚VçG'¢¢F¶W2—G26†ææVÂw2f—'7BV×G’VffV7B6Æ÷BF†BâV&Æ–W"VçG'’†2æ÷BF¶VâÂ÷"F†P¢¢6Æ÷B—BæÖW2âæ÷F†–ær—26VçBv†Vâ6†ææVÂ†2æòg&VR6Æ÷B†Væf–Æ&ÆV’÷"Gvð¢¢VçG&–W2æÖRF†R6ÖR6Æ÷B†–çfÆ–E÷6Æ÷F’âÇVv–âF†Bf–Ç2FòÆöB&V¦V7G2v—F‚—G0¢¢ÇVv–åöW'&÷&2F†R6öFR†f÷"W†×ÆRÖ—†W"æÖ—76–æu÷ÇVrÖ–æ’gFW"F†R6öÖÖ—C²F†P¢¢÷F†W'27F’ÆöFVBâ–ç6–FRG&ç67F–öâöb–÷W"÷vâÂF†R–ç6W'G2¦ö–â—BæBF†—0¢¢&W6öÇfW2v—F†÷WBv—F–æs¢v—BgFW"–÷W"6öÖÖ—Bv—F‚´Æ–æ²VffV7Bçv—Df÷%ÇVv–çÒà¢ ¢¢W†×ÆP¢¢6öç7B6Æ÷G2Òv—B6W76–öâæ–ç6W'EÇVv–ç2€¢¢6W76–öâçG&6·2æ—FV×2æÖ‚‡G&6²’Óâ‡²6†ææVÃ¢G&6²ÂÇVv–ä–C¢wVVF–õöæWfUós2rÒ’’À¢¢²æÖS¢tæWfRöâWfW'’G&6²rÒÀ¢¢“°¢¢v—B&öÖ—6RæÆÂ‡6Æ÷G2æÖ‚‡2’Óâ2æ6öçG&öÇ2æÆöB‚’’“°¢¢6Æ÷G5³Òç&×2æÖ‚‡’ÓâææÖRçfÇVR“°¢¢ð¢7–æ2–ç6W'EÇVv–ç2†–ç6W'G2Â÷F–öç2Ò·Ò’°¢6öç7BF¶VâÒò¢õõU$Uõò¢òæWr6WB‚“°¢6öç7BÆâÒµÓ°¢f÷"†6öç7B–ç6W'Böb–ç6W'G2’°¢v—B–ç6W'Bæ6†ææVÂæVffV7G2æÆöB‚“°¢6öç7B²6†ææVÂÒÒ–ç6W'C°¢6öç7B6Æ÷BÒ–ç6W'Bç6Æ÷Bò6†ææVÂæVffV7G2æ'”–B†–ç6W'Bç6Æ÷B’¢6†ææVÂæVffV7E6Æ÷G2æf–æB‚†R’ÓâRæ—4V×G’bbF¶Vâæ†2†R’“°¢6öç7Bv†W&RÒ6†ææVÂææÖRçfÇVRóò6†ææVÂæ–C°¢–b‚6Æ÷B’F‡&÷ræWrTW'&÷"‚'Væf–Æ&ÆR"Â–ç6W'EÇVv–ç2‚“¢G·v†W&WÒ†2G¶–ç6W'Bç6Æ÷Bòæò6Æ÷BG¶–ç6W'Bç6Æ÷GÖ¢&æòV×G’VffV7B6Æ÷B'ÖÂ²Fƒ¢6†ææVÂçF‚Ò“°¢–b‡F¶Vâæ†2‡6Æ÷B’’F‡&÷ræWrTW'&÷"‚&–çfÆ–E÷6Æ÷B"Â–ç6W'EÇVv–ç2‚“¢GvòVçG&–W2ÆöB–çFòG·v†W&WÒG·6Æ÷Bæ–GÖÂ²Fƒ¢6Æ÷BçF‚Ò“°¢F¶VâæFB‡6Æ÷B“°¢ÆâçW6‚‡²6Æ÷BÂ–ç6W'BÒ“°¢Ð¢6öç7B¦ö–æVBÒF†—2çG&ç67F–öäÖöFRÓÒfö–B°¢v—BF†—2çG&ç67F–öâ†÷F–öç2ææÖRóò$–ç6W'BÇVrÖ–ç2"Â7–æ2‚’Óâ°¢f÷"†6öç7B²6Æ÷BÂ–ç6W'BÒöbÆâ’°¢6öç7B²6†ææVÃ¢ö6†ææVÂÂÇVv–ä–BÂ6Æ÷C¢÷6Æ÷BÂââç&W6WBÒÒ–ç6W'C°¢v—B6Æ÷Bç6WEÇVv–â‡ÇVv–ä–BÂ²ââç&W6WBÂv—C¢fÇ6RÒ“°¢Ð¢Ò“°¢6öç7B6Æ÷G2ÒÆâæÖ‚‡’Óâç6Æ÷B“°¢–b†¦ö–æVB’&WGW&â6Æ÷G3°¢v—B&öÖ—6RæÆÂ‡ÆâæÖ‚‡²6Æ÷BÂ–ç6W'BÒ’Óâ6Æ÷Bçv—Df÷%ÇVv–â†÷F–öç2çF–ÖV÷WD×2Â–ç6W'BçÇVv–ä–B’’“°¢6öç7Bf–ÆVBÒÆâæf–æB‚‡²6Æ÷BÒ’Óâ6Æ÷BçÇVv–äW'&÷"çfÇVR“°¢–b†f–ÆVB’°¢6öç7BW'&÷"Òf–ÆVBç6Æ÷BçÇVv–äW'&÷"çfÇVS°¢F‡&÷ræWrTW'&÷"†W'&÷"Â–ç6W'EÇVv–ç2‚“¢G¶f–ÆVBæ–ç6W'BçÇVv–ä–GÒF–Bæ÷BÆöB–çFòG¶f–ÆVBç6Æ÷Bæ–GÓ¢G¶W'&÷'ÖÂ²Fƒ¢f–ÆVBç6Æ÷BçF‚Ò“°¢Ð¢&WGW&â6Æ÷G3°¢Ð¢ò¢¢G'VRv†–ÆR´Æ–æ²G&ç67F–öçÒ—2÷VâÂöbV—F†W"¶–æBâ¢ð¢vWB&F6†–ær‚’°¢&WGW&âF†—2çG&ç67F–öäÖöFRÓÒfö–B°¢Ð¢ò¢¢F†R¶–æBöb´Æ–æ²G&ç67F–öçÒ÷Vâæ÷rÂ÷"VæFVf–æVF÷WG6–FRöæRâ¢ð¢vWBG&ç67F–öäÖöFR‚’°¢&WGW&âF†—2æ6Æ–VçBæ÷VåG&ç67F–öç2ævWB‡F†—2çV–B“°¢Ð¢ò¢ ¢¢–ç6W'B6Æ—öçFòG&6²w27F—fRÆ–Æ—7BÂ÷"öçFòv—fVâÆ–Æ—7BÂ–âöæRVæFò7FWÀ¢¢æB&W6öÇfRFòF†RæWr´Æ–æ²6Æ—Òöæ6R—G2Æ–Æ—7BÆ—7G2—Bv—F‚—G2&÷W'F–W0¢¢ÆöFVBâÅTäç7vW'2F†R6Æ—w2V–BâF–ÖVÆ–æR÷6—F–öâ—2–âF–6·3²6÷W&6Röfg6WG2&P¢¢ææ÷6V6öæG2†f7Bb’à¢ ¢¢6÷W&6UV–F—2&WV—&VBf÷"WfW'’6Æ—G—RÂÔ”D’–æ6ÇVFVC¢ÅTäç7vW'0¢¢V7'bæ–çfÆ–E÷&÷W'G–v—F†÷WBöæR†f7B"’ââVF–ò÷"f–FVò6Æ—Ç6òæVVG2F†R'@¢¢öb—G26÷W&6R—BÆ—3¢6÷W&6U7F÷ç6†æB6÷W&6U7F'Dç6v†Vâæ÷B’Âææ÷6V6öæG2–çFð¢¢F†Rf–ÆRÂ6÷W&6RæÆVæwF‚çfÇVVf÷"ÆÂöb—BâÅTäv÷VÆB7F÷&RÖ—76–ær7â2âãÂ¢¢6Æ—F†BÆ—2'WBæWfW"G&w2—G2vfVf÷&ÒÂ6òF†R4D²&V¦V7G2F†R6ÆÂv—F€¢¢÷WEööe÷&ævV&Vf÷&R6VæF–ær—B†f7B#cB’âFò7F'BÔ”D’6Æ—öb–÷W"÷vâÂw&—FP¢¢—G2æ÷FW2v—F‚´Æ–æ²Æ–Æ—7Bæ7&VFTæ÷FW7ÒÂv†–6‚Ö¶W2F†R6Æ—âv—F‚6÷”öfF†RæWp¢¢6Æ——26÷’öbæ÷F†W"†—G2v–âÂfFW2Âv'2æBÔ”D’’ÂæBF†R6÷W&6RÂ—G2öfg6WG0¢¢æBF†RæÖRFVfVÇBFòF†B6Æ—w2†f7B3R’à¢ ¢¢–ç6–FR&F6‚´Æ–æ²G&ç67F–öçÒF†—2&W6öÇfW2Böæ6RFòF†R6Æ—v—F‚—G2–F6W@¢¢æB—G2&÷2VæFVf–æVFVçF–ÂF†R6öÖÖ—BÂ2´Æ–æ²æWuG&6·ÒFöW2à¢¢f÷"G&6²ÖFR–âF†B6ÖR&F6‚Âv—fRÆ–Æ—7EV–F÷"Ö¶RF†RG&6²&Vf÷&RF†R&F6ƒ ¢¢÷F†W'v—6RF†R4D²6·2ÅTäf÷"F†R6Æ—w2Æ–Æ—7Bv—F‚vWEö6Æ—ö–æföÂv†–6‚6â†æp¢¢ÅTä2ãã"æBV&Æ–W"VçF–Â—B—2f÷&6RV—B†f7B#S‚’à¢ ¢¢W†×ÆP¢¢6öç7B6Æ—Òv—B6W76–öâæ–ç6W'D6Æ—‡²G&6µV–C¢G&6²æ–BÂ6÷W&6UV–C¢6÷W&6Ræ–BÂ7F'EF–6³¢Â7F÷F–6³¢ÇVæåt„ôÄUôäõDRÂ6÷W&6U7F÷ç3¢6÷W&6RæÆVæwF‚çfÇVRÒ“°¢¢6Æ—ç7F'BçfÇVS²òò ¢ ¢¢W†×ÆP¢¢òò&WVB6Æ–6Rf÷W"&'2ÆFW"Â–âg&öçBöbv†B—2F†W&Rà¢¢6öç7Bv–âÒv—B6W76–öâæ–ç6W'D6Æ—‡²Æ–Æ—7EV–C¢ÆæRæ–BÂ6÷”öc¢6Æ–6RÂ7F'EF–6³¢6Æ–6Rç7F'BçfÇVR²B¢ÇVæåt„ôÄUôäõDRÂ7F÷F–6³¢6Æ–6Rç7F÷çfÇVR²B¢ÇVæåt„ôÄUôäõDRÒ“°¢¢ð¢7–æ2–ç6W'D6Æ—†÷F–öç2’°¢6öç7B6÷’Ò÷F–öç2æ6÷”öc°¢6öç7B6÷W&6UV–BÒ÷F–öç2ç6÷W&6UV–Bóò6÷“òç6÷W&6UV–BçfÇVS°¢6öç7B–ÆöBÒ²6W76–öå÷V–C¢F†—2çV–BÂ6÷W&6U÷V–C¢6÷W&6UV–Bóò""Â7F'C¢÷F–öç2ç7F'EF–6²Â7F÷¢÷F–öç2ç7F÷F–6²Ó°¢–b†÷F–öç2çG&6µV–BÓÒfö–B’–ÆöE²'G&6µ÷V–B%ÒÒ÷F–öç2çG&6µV–C°¢–b†÷F–öç2çÆ–Æ—7EV–BÓÒfö–B’–ÆöE²'Æ–Æ—7E÷V–B%ÒÒ÷F–öç2çÆ–Æ—7EV–C°¢ÆWB6÷W&6U7F'BÒ÷F–öç2ç6÷W&6U7F'Dç2óò6÷“òç6÷W&6U7F'BçfÇVS°¢6öç7B6÷W&6U7F÷Ò÷F–öç2ç6÷W&6U7F÷ç2óò6÷“òç6÷W&6U7F÷çfÇVS°¢6öç7BæÖRÒ÷F–öç2ææÖRóò6÷“òææÖRçfÇVS°¢6öç7B¶–æBÒ6÷’ò6÷’æ6Æ—G—RçfÇVR¢÷F–öç2æ6Æ—G—Róò&VF–ò#°¢–b†¶–æBÓÒ&Ö–F’"bb6÷W&6UV–B’°¢6÷W&6U7F'BóóÒ°¢6öç7Bv†W&RÒ²Fƒ¢G·F†—2çF‡Òö–ç6W'Eö6Æ—Ó°¢6öç7Bf—‚Ò&v—fR6÷W&6U7F÷ç2†æB6÷W&6U7F'Dç2–bæ÷B’Â–âææ÷6V6öæG3¢F†Rv†öÆRf–ÆR—26÷W&6U7F'Dç3¢Â6÷W&6U7F÷ç3¢6÷W&6RæÆVæwF‚çfÇVR#°¢–b‡6÷W&6U7F÷ÓÓÒfö–B’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â–ç6W'D6Æ—‚“¢æò6÷W&6R7ã²G¶f—‡ÖÂv†W&R“°¢–b‚çVÖ&W"æ—4f–æ—FR‡6÷W&6U7F'B’ÇÂ6÷W&6U7F'BÂ’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â–ç6W'D6Æ—‚“¢6÷W&6U7F'Dç2×W7B&R÷"Ö÷&S²G¶f—‡ÖÂv†W&R“°¢–b‚çVÖ&W"æ—4f–æ—FR‡6÷W&6U7F÷’ÇÂ6÷W&6U7F÷ÃÒ6÷W&6U7F'B’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â–ç6W'D6Æ—‚“¢6÷W&6U7F÷ç2×W7B&RgFW"6÷W&6U7F'Dç3²G¶f—‡ÖÂv†W&R“°¢Ð¢–b‡6÷W&6U7F'BÓÒfö–B’–ÆöE²'6÷W&6U÷7F'B%ÒÒ6÷W&6U7F'C°¢–b‡6÷W&6U7F÷ÓÒfö–B’–ÆöE²'6÷W&6U÷7F÷%ÒÒ6÷W&6U7F÷°¢–b†æÖRÓÒfö–B’–ÆöE²&æÖR%ÒÒæÖS°¢–b†÷F–öç2æ6Æ—G—RÓÒfö–B’–ÆöE²&6Æ—÷G—R%ÒÒ²VF–ó¢Âf–FVó¢ÂÖ–F“¢"Õ¶÷F–öç2æ6Æ—G—UÓ°¢–b†÷F–öç2æÆ–W"ÓÒfö–B’–ÆöE²&Æ–W"%ÒÒ÷F–öç2æÆ–W#°¢–b†÷F–öç2æÆVæwF„föÆÆ÷w2ÓÒfö–B’–ÆöE²&ÆVæwF…öföÆÆ÷w2%ÒÒ÷F–öç2æÆVæwF„föÆÆ÷w3°¢–b†÷F–öç2æÆuG—RÓÒfö–B’–ÆöE²&Æu÷G—R%ÒÒ÷F–öç2æÆuG—S°¢–b†6÷’’–ÆöE²&6Æ—÷V–B%ÒÒ6÷’æ–C°¢6öç7B·V–EÒÒ&WÇ•V–G2†v—BF†—2ç÷7B‚&–ç6W'Eö6Æ—"Â–ÆöB’“°¢–b‚V–B’F‡&÷ræWrTW'&÷"‚&–çfÆ–E÷&W7öç6R"Â&–ç6W'Eö6Æ—ç7vW&VBv—F†÷WB6Æ—V–B"Â²Fƒ¢G·F†—2çF‡Òö–ç6W'Eö6Æ—Ò“°¢ÆWBÆ–Æ—7EV–BÒ÷F–öç2çÆ–Æ—7EV–Bóò†÷F–öç2çG&6µV–BÓÒfö–BòF†—2çG&6·2æ'”–B†÷F–öç2çG&6µV–B“òçÆ–Æ—7EV–BçfÇVR¢fö–B“°¢–b‚Æ–Æ—7EV–B’°¢6öç7B–æfòÒv—BF†—2ç÷7B‚&vWEö6Æ—ö–æfò"Â²6W76–öå÷V–C¢F†—2çV–BÂ6Æ—÷V–C¢V–BÒ“°¢–b‡G—Vöb–æfóòçÆ–Æ—7E÷V–BÓÓÒ'7G&–ær"bb–æfòçÆ–Æ—7E÷V–B’Æ–Æ—7EV–BÒ–æfòçÆ–Æ—7E÷V–C°¢Ð¢–b‚Æ–Æ—7EV–B’F‡&÷ræWrTW'&÷"‚&–çfÆ–E÷&W7öç6R"Â–ç6W'Eö6Æ—ÖFRG·V–GÒÂ'WB—G2Æ–Æ—7B—2æ÷B¶æ÷væÂ²Fƒ¢G·F†—2çF‡Òö–ç6W'Eö6Æ—Ò“°¢6öç7B6Æ—2ÒF†—2çÆ–Æ—7G2æÖVÖ&W"‡Æ–Æ—7EV–B’æ6Æ—3°¢–b‡F†—2çG&ç67F–öäÖöFRÓÓÒ&&F6‚"’&WGW&â6Æ—2æÖVÖ&W"‡V–B“°¢v—B6Æ—2æÆöB‚“°¢v—B6WGFÆR‚‚’Óâ6Æ—2æ'”–B‡V–B’ÓÒfö–BÂ&–ç6W'B6Æ—"Â°¢Fƒ¢G·F†—2çF‡Ò÷Æ–Æ—7G2òG·Æ–Æ—7EV–GÒö6Æ—6À¢&Vg&W6ƒ¢‚’Óâ6Æ—2ç&VÆöB‚’À¢fÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚¢Ò“°¢v—B6Æ—2æÖVÖ&W'5&VG’‚“°¢v—BF†—2æ6Æ–VçBç6WGFÆVB‚“°¢&WGW&â6Æ—2æ'”–B‡V–B“°¢Ð¢ò¢¢7&VFRæWrÆ–Æ—7BfW'6–öâöâF†Rv—fVâG&6·2ÂV×G’÷"GWÆ–6F–ærF†R7W'&VçBöæRâ¢ð¢æWuÆ–Æ—7G2‡G&6µV–G2Â÷F–öç2Ò·Ò’°¢&WGW&âF†—2ç÷7B‚&æWu÷Æ–Æ—7G2"Â²6W76–öå÷V–C¢F†—2çV–BÂG&6µ÷V–C¢G&6µV–G2Â6öçFW‡E÷G—S¢&Ö–â"ÂGWÆ–6FS¢÷F–öç2æGWÆ–6FRóòfÇ6RÒ“°¢Ð¢ò¢¢Ö¶RÆ–Æ—7BfW'6–öâ7F—fRöâG&6²â¢ð¢6WEÆ–Æ—7B‡G&6µV–BÂfW'6–öâ’°¢&WGW&âF†—2ç÷7B‚'6WE÷Æ–Æ—7G2"Â²6W76–öå÷V–C¢F†—2çV–BÂG&6µ÷V–C¢·G&6µV–EÒÂfW'6–öâÂ6öçFW‡E÷G—S¢&Ö–â"Ò“°¢Ð¢ò¢¢FBÖ&¶W"BF–6¶â&W6öÇfW2FòF†R&WÇ’†²&÷v–BÖöâ7W'&VçBVæv–æW2’â¢ð¢ò¢ ¢¢FBÖ&¶W"BF–6¶æB&W6öÇfRöæ6R—B—2–â´Æ–æ²Ö&¶W'7Òâ6WEöÖ&¶W&ç7vW'0¢¢çVÆÆv†WF†W"÷"æ÷B—BF–Bç—F†–ær†f7Bs’Â6òF†RÆ—7B—2F†R&ööbà¢ ¢¢W†×ÆP¢¢v—B6W76–öâæFDÖ&¶W"„ÇVæåt„ôÄUôäõDR¢‚Ât6†÷'W2r“°¢¢ð¢7–æ2FDÖ&¶W"‡F–6²ÂæÖRÂ÷F–öç2Ò·Ò’°¢6öç7B–ÆöBÒ²6W76–öå÷V–C¢F†—2çV–BÂÆö6F–öã¢&WV—&UF–6²‡F–6²Â&Ö&¶W"F–6²"’ÂæÖRÓ°¢–b†÷F–öç2æ6öÆ÷"ÓÒfö–B’–ÆöE²&6öÆ÷"%ÒÒ÷F–öç2æ6öÆ÷#°¢–b†÷F–öç2æ6öÖÖVçG2ÓÒfö–B’–ÆöE²&6öÖÖVçG2%ÒÒ÷F–öç2æ6öÖÖVçG3°¢6öç7B&Vf÷&RÒæWr6WB‡F†—2æÖ&¶W'2æ—FV×2æÖ‚†Ò’ÓâÒæ–B’“°¢6öç7B&WÇ’Òv—BF†—2ç÷7B‚'6WEöÖ&¶W""Â–ÆöB“°¢v—B6WGFÆR‚‚’ÓâF†—2æÖ&¶W'2æ—FV×2ç6öÖR‚†Ò’Óâ&Vf÷&Ræ†2†Òæ–B’bbÒæÆö6F–öâçfÇVRÓÓÒF–6²bbÒææÖRçfÇVRÓÓÒæÖR’Â&FBÖ&¶W""Â°¢Fƒ¢G·F†—2çF‡ÒöÖ&¶W'6À¢&Vg&W6ƒ¢‚’ÓâF†—2æÖ&¶W'2ç&VÆöB‚’À¢fÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚¢Ò“°¢&WGW&â&WÇ“°¢Ð¢ò¢ ¢¢Ö÷fR÷"6÷’F†R6Æ—2–âF–6²&ævR†÷"F†R6öçFW‡B6VÆV7F–öâv†VâöÖ—GFVB’6òF†W¢¢7F'BBFõF–6¶à¢ ¢¢Æ–Æ—7G6Ö÷fW2F†VÒFò÷F†W"G&6·3¢V6‚VçG'’F¶W2F†R6Æ—2öbg&öÖ†Æ–Æ—7@¢¢÷"—G2V–B’FòFöâ—B&WÆ6W2G&6µV–G6Âv†–6‚ÅTäF†Vâ–væ÷&W2†f7BsB’à¢¢Ö÷fTWFöÖF–öæ6'&–W2F†RG&6·2rWFöÖF–öâ–âF†R&ævRÆöæs²ÆVgB÷WBÂÅTäföÆÆ÷w0¢¢F†R6öçFW‡Bw2÷vâ&WFöÖF–öâföÆÆ÷w2VF—B"6WGF–ærà¢ ¢¢W†×ÆP¢¢òòÖ÷fR&"öbF†Rfö6ÂFòF†RF÷V&ÆRG&6²ÂBF†R6ÖRF–ÖRà¢¢v—B6W76–öâæÖ÷fT6Æ—2ƒÂ°¢¢7F'EF–6³¢À¢¢7F÷F–6³¢ÇVæåt„ôÄUôäõDRÀ¢¢Æ–Æ—7G3¢·²g&öÓ¢6W76–öâçÆ–Æ—7Df÷"‡fö6Â’ÂFó¢6W76–öâçÆ–Æ—7Df÷"†F÷V&ÆR’ÕÒÀ¢¢Ò“°¢¢ð¢Ö÷fT6Æ—2‡FõF–6²Â÷F–öç2Ò·Ò’°¢6öç7B–ÆöBÒ²6W76–öå÷V–C¢F†—2çV–BÂ6öçFW‡E÷G—S¢÷F–öç2æ6öçFW‡EG—Róò&Ö–â"ÂÆö6F–öã¢FõF–6²Ó°¢–b†÷F–öç2ç7F'EF–6²ÓÒfö–B’–ÆöE²'7F'B%ÒÒ÷F–öç2ç7F'EF–6³°¢–b†÷F–öç2ç7F÷F–6²ÓÒfö–B’–ÆöE²'7F÷%ÒÒ÷F–öç2ç7F÷F–6³°¢–b†÷F–öç2çG&6µV–G2ÓÒfö–B’–ÆöE²'G&6µ÷V–B%ÒÒ÷F–öç2çG&6µV–G3°¢–b†÷F–öç2æ6÷’ÓÒfö–B’–ÆöE²&6÷’%ÒÒ÷F–öç2æ6÷“°¢–b†÷F–öç2æÖ÷fTWFöÖF–öâÓÒfö–B’–ÆöE²&Ö÷fUöWFöÖF–öâ%ÒÒ÷F–öç2æÖ÷fTWFöÖF–öã°¢–b†÷F–öç2çÆ–Æ—7G2ÓÒfö–Bbb÷F–öç2çÆ–Æ—7G2æÆVæwF‚â’°¢6öç7BV–Döc"Ò‡’ÓâG—VöbÓÓÒ'7G&–ær"ò¢æ–C°¢–ÆöE²'Æ–Æ—7G2%ÒÒ÷F–öç2çÆ–Æ—7G2æÖ‚†R’Óâ‡²6÷W&6U÷Æ–Æ—7C¢V–Döc"†Ræg&öÒ’ÂFW7F–æF–öå÷Æ–Æ—7C¢V–Döc"†RçFò’Ò’“°¢Ð¢&WGW&âF†—2ç÷7B‚&Ö÷fUö6Æ—2"Â–ÆöB“°¢Ð¢ò¢ ¢¢FVÆWFRÆ–Æ—7BfW'6–öç2–âöæRVæFò7FW†FVÆWFU÷Æ–Æ—7G6’ÂæB&W6öÇfRöæ6RF†W¢¢†fRÆVgB´Æ–æ²Æ–Æ—7G7Ò†f7Bs’âfW'6–öâG&6²—2W6–ær6â&RFVÆWFVBv†Và¢¢F†RG&6²†2æ÷F†W#¢F†RG&6²7v—F6†W2FòF†RfW'6–öâ&Vf÷&R—B†gFW"—BÂf÷"F†P¢¢f—'7B’âÅTäÇ6òÆ–W2—BFòF†RG&6·2VF—BÖw&÷WVBv—F‚F†VÒâFVÆWF–æræ÷F†–æp¢¢FVÆWF&ÆR†G&6²w2öæÇ’fW'6–öâ’&V¦V7G2v—F‚V7'bæ–çfÆ–E÷fÇVVà¢ ¢¢W†×ÆP¢¢6öç7BöÆBÒ6W76–öâçÆ–Æ—7G2æ—FV×2æf–ÇFW"‚‡’ÓâçG&6µV–BçfÇVRÓÓÒG&6²æ–Bbbæ–BÓÒG&6²çÆ–Æ—7EV–BçfÇVR“°¢¢v—B6W76–öâæFVÆWFUÆ–Æ—7G2†öÆB“°¢¢ð¢7–æ2FVÆWFUÆ–Æ—7G2‡Æ–Æ—7G2’°¢6öç7BV–G2ÒÆ–Æ—7G2æÖ‚‡’ÓâG—VöbÓÓÒ'7G&–ær"ò¢æ–B“°¢–b‚V–G2æÆVæwF‚’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â&FVÆWFUÆ–Æ—7G2‚“¢v—fRBÆV7BöæRÆ–Æ—7B"“°¢v—BF†—2çÆ–Æ—7G2æÆöB‚“°¢v—BF†—2ç÷7B‚&FVÆWFU÷Æ–Æ—7G2"Â²6W76–öå÷V–C¢F†—2çV–BÂ6öçFW‡E÷G—S¢&Ö–â"ÂÆ–Æ—7E÷V–C¢V–G2Ò“°¢v—BF†—2ç6WGFÆUÆ–Æ—7G4vöæR‡V–G2Â&FVÆWFRÆ–Æ—7G2"“°¢Ð¢ò¢ ¢¢FVÆWFRWfW'’Æ–Æ—7BfW'6–öâF†Rv—fVâG&6·2&Ræ÷BW6–ærÂ¶VW–ærF†RöæRV6‚Æ—0¢¢†FVÆWFU÷Æ–Æ—7G6v—F‚FVÆWFU÷VçW6VFÂv†–6‚Æ—7G2F†RfW'6–öç2Fò¶VWÂf7Bs’à¢¢&W6öÇfW2öæ6RF†W’†fRÆVgB´Æ–æ²Æ–Æ—7G7Òà¢ ¢¢W†×ÆP¢¢v—B6W76–öâæFVÆWFUVçW6VEÆ–Æ—7G2…·fö6ÂÂF÷V&ÆUÒ“°¢¢ð¢7–æ2FVÆWFUVçW6VEÆ–Æ—7G2‡G&6·2’°¢v—BF†—2çÆ–Æ—7G2æÆöB‚“°¢v—BF†—2çÆ–Æ—7G2æÖVÖ&W'5&VG’‚“°¢6öç7B–G2ÒG&6·2æÖ‚‡B’ÓâG—VöbBÓÓÒ'7G&–ær"òB¢Bæ–B“°¢6öç7B¶VWÒ–G2æÖ‚†–B’ÓâF†—2çG&6·2æ'”–B†–B“òçÆ–Æ—7EV–BçfÇVR’æf–ÇFW"‚‡R’ÓâG—VöbRÓÓÒ'7G&–ær"bbRÓÒ""“°¢–b†¶VWæÆVæwF‚ÓÒ–G2æÆVæwF‚’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â&FVÆWFUVçW6VEÆ–Æ—7G2‚“¢v—fRG&6·2öbF†—26W76–öâ"“°¢6öç7BFööÖVBÒF†—2çÆ–Æ—7G2æ—FV×2æf–ÇFW"‚‡’Óâ–G2æ–æ6ÇVFW2‡çG&6µV–BçfÇVRóò""’bb¶VWæ–æ6ÇVFW2‡æ–B’’æÖ‚‡’Óâæ–B“°¢–b‚FööÖVBæÆVæwF‚’&WGW&ã°¢v—BF†—2ç÷7B‚&FVÆWFU÷Æ–Æ—7G2"Â²6W76–öå÷V–C¢F†—2çV–BÂ6öçFW‡E÷G—S¢&Ö–â"ÂÆ–Æ—7E÷V–C¢¶VWÂFVÆWFU÷VçW6VC¢G'VRÒ“°¢v—BF†—2ç6WGFÆUÆ–Æ—7G4vöæR†FööÖVBÂ&FVÆWFRVçW6VBÆ–Æ—7G2"“°¢Ð¢7–æ26WGFÆUÆ–Æ—7G4vöæR‡V–G2Âv†B’°¢v—B6WGFÆR‚‚’ÓâV–G2æWfW'’‚‡R’ÓâF†—2çÆ–Æ—7G2æ'”–B‡R’ÓÓÒfö–B’Âv†BÂ°¢Fƒ¢G·F†—2çF‡Ò÷Æ–Æ—7G6À¢&Vg&W6ƒ¢‚’ÓâF†—2çÆ–Æ—7G2ç&VÆöB‚’À¢fÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚¢Ò“°¢Ð¢ò¢ ¢¢Ö¶RöæRVF–òG&6²W"FWf–6R–çWBÂV6‚&V6÷&F–ærg&öÒ—G2–çWBÂ–âöæRVæFò7FWÀ¢¢2ÅTäw2&7&VFRG&6·2g&öÒ–çWG2"FöW2†æWu÷G&6·5ög&öÕö–çWG6Âf7Bs"’Âæ@¢¢&W6öÇfRFòF†RæWrG&6·2öæ6RÆ—7FVBæBÆöFVBâV6‚—2æÖVBgFW"—G2–çWB†ÖFP¢¢Væ—VR’æBF¶W2F†R–çWBw27FVÒf÷&ÖBVæÆW727FVÔf÷&ÖF6—2÷F†W'v—6Rà¢¢&V6÷&DVæ&ÆV&×2F†VÓ²WFôv–æ7F'G2WFòv–âöâF†÷6RF†B7W÷'B—Bà¢ ¢¢–çWG2ÅTäFöW2æ÷BÖ¶RG&6·2f÷"‡FÆ¶&6²ÂÖöæ—F÷"ÂÆö÷&6²’&R6¶—VBâ&V6W6P¢¢ÅTäæWfW"ç7vW'2&WVW7Bv—F‚âVæ¶æ÷vâ–çWB÷"v—F‚æöæRÆVgBÂF†R4D²&VgW6W0¢¢F†÷6Rf—'7C¢Væ¶æ÷våö–çWFf÷"â–çWBæ÷B–âÇVææVF–ô–çWG2‚–Âæõö–çWG6v†Và¢¢æ÷F†–ær—2ÆVgBà¢ ¢¢W†×ÆP¢¢6öç7B–çWG2Òv—BÇVææVF–ô–çWG2‚“°¢¢6öç7BG&6·2Òv—B6W76–öâææWuG&6·4g&öÔ–çWG2‡²–çWEV–G3¢–çWG2ç6Æ–6RƒÂ"’æÖ‚†’’Óâ’çV–B’Â&V6÷&DVæ&ÆS¢G'VRÒ“°¢¢ð¢7–æ2æWuG&6·4g&öÔ–çWG2†÷F–öç2’°¢6öç7B¶æ÷vâÒv—BF†—2æ6Æ–VçBæVF–ô–çWG2‚“°¢f÷"†6öç7BV–Böb÷F–öç2æ–çWEV–G2’°¢–b‚¶æ÷vâç6öÖR‚†’’Óâ’çV–BÓÓÒV–B’’F‡&÷ræWrTW'&÷"‚'Væ¶æ÷våö–çWB"ÂæWuG&6·4g&öÔ–çWG2‚“¢æò–çWBG·V–GÖÂ²Fƒ¢G·F†—2çF‡ÒöæWu÷G&6·5ög&öÕö–çWG6Ò“°¢Ð¢–b‚÷F–öç2æ–çWEV–G2ç6öÖR‚‡V–B’ÓâWFô7&VFW5G&6³"†¶æ÷vâæf–æB‚†’’Óâ’çV–BÓÓÒV–B’ææÖR’’’°¢F‡&÷ræWrTW'&÷"‚&æõö–çWG2"Â&æWuG&6·4g&öÔ–çWG2‚“¢ÅTäÖ¶W2æòG&6²f÷"F†W6R–çWG2"Â²Fƒ¢G·F†—2çF‡ÒöæWu÷G&6·5ög&öÕö–çWG6Ò“°¢Ð¢6öç7B–ÆöBÒ²6W76–öå÷V–C¢F†—2çV–BÂ–çWE÷V–G3¢²ââæ÷F–öç2æ–çWEV–G5ÒÓ°¢–b†÷F–öç2ç&V6÷&DVæ&ÆRÓÒfö–B’–ÆöE²'&V6÷&EöVæ&ÆR%ÒÒ÷F–öç2ç&V6÷&DVæ&ÆS°¢–b†÷F–öç2æWFôv–âÓÒfö–B’–ÆöE²&WFõöv–â%ÒÒ÷F–öç2æWFôv–ã°¢–b†÷F–öç2ç7FVÔf÷&ÖBÓÒfö–B’–ÆöE²'7FVÕöf÷&ÖB%ÒÒ÷F–öç2ç7FVÔf÷&ÖC°¢6öç7B&WÇ’Òv—BF†—2ç÷7B‚&æWu÷G&6·5ög&öÕö–çWG2"Â–ÆöB“°¢6öç7BV–G2Ò'&’æ—4'&’‡&WÇ“òææWu÷G&6·2’ò&WÇ’ææWu÷G&6·2æf–ÇFW"‚‡R’ÓâG—VöbRÓÓÒ'7G&–ær"’¢µÓ°¢&WGW&âV–G2æÆVæwF‚òF†—2ç&W6öÇfUG&6·2‡V–G2’¢µÓ°¢Ð¢ò¢ ¢¢6WBF†R6†RæBö÷"7W'fGW&RöbfFW2Âv—fVâ26VræfFT–âçfÇVVò6VræfFT÷WBçfÇVV ¢¢g&öÒ´Æ–æ²Æ–Æ—7Bæ6ö×–ÆVD6Æ—7Ò‡72&÷F‚†ÇfW2öb7&÷76fFR’âÅTäw0¢¢6†ævUöfFUö7W'fGW&VÂöæRVæFò7FW²—BÇ6ò&V6†W2F†RÖF6†–ærfFW2öbG&6·2–âF†P¢¢6ÖRVF—Bw&÷Wâ7W'fGW&V—2ÓFòÂ&V–ærF†R6†Rw2÷vâ7W'fS²&W6WFWG2&6°¢¢Æövv—F‚7W'fGW&R†f7Br’à¢ ¢¢W†×ÆP¢¢6öç7B6VrÒÆæRæ6ö×–ÆVD6Æ—2æöd6Æ—†6Æ—æ–B•³Ó°¢¢v—B6W76–öâç6WDfFT7W'fR…·6VræfFT–âçfÇVUÒÂ²6†S¢vWVÅ÷÷vW"rÂ7W'fGW&S¢ã2Ò“°¢¢ð¢7–æ26WDfFT7W'fR†fFW2Â÷F–öç2’°¢6öç7BV–G2ÒfFW2æÖ‚†b’ÓâcòçV–B’æf–ÇFW"‚‡R’ÓâG—VöbRÓÓÒ'7G&–ær"bbRæÆVæwF‚â“°¢–b‚V–G2æÆVæwF‚’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â'6WDfFT7W'fR‚“¢v—fRBÆV7BöæRfFR"“°¢6öç7B6†RÒ&WV—&TfFU6†R†÷F–öç2ç6†RÂ'6WDfFT7W'fR‚’"“°¢6öç7B–ÆöBÒ²6W76–öå÷V–C¢F†—2çV–BÂfFW3¢V–G2Ó°¢–b†÷F–öç2ç&W6WB’–ÆöE²&FVfVÇB%ÒÒG'VS°¢–b‡6†R’–ÆöE²&fFU÷6†R%ÒÒ6†S°¢–b†÷F–öç2æ7W'fGW&RÓÒfö–B’°¢–b‚çVÖ&W"æ—4f–æ—FR†÷F–öç2æ7W'fGW&R’ÇÂ÷F–öç2æ7W'fGW&RÂÓÇÂ÷F–öç2æ7W'fGW&Râ’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â'6WDfFT7W'fR‚“¢7W'fGW&R×W7B&R&WGvVVâÓæB"“°¢–ÆöE²&fFUö7W'fGW&R%ÒÒ÷F–öç2æ7W'fGW&S°¢–ÆöE²&–æ—F–Åö7W'fGW&U÷fÇVW2%ÒÒV–G2æÖ‚‚’Óâ“°¢Ð¢–b‚÷F–öç2ç&W6WBbb6†Rbb÷F–öç2æ7W'fGW&RÓÓÒfö–B’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â'6WDfFT7W'fR‚“¢v—fR6†RÂ7W'fGW&R÷"&W6WB"“°¢v—BF†—2çv—&Rç÷7B†G·F†—2çF‡Òö6öçFW‡G2öÖ–âö6öÖÖæG2ö6†ævUöfFUö7W'fGW&VÂ–ÆöB“°¢Ð¢ò¢ ¢¢FVÆWFRG&6·2'’V–B–âöæRVæFò7FWÂæB&W6öÇfRöæ6RF†W’†fRÆVgB´Æ–æ²G&6·7Òà¢ ¢¢W†×ÆP¢¢v—B6W76–öâæFVÆWFUG&6·2…·67&F6‚æ–EÒ“°¢¢ð¢7–æ2FVÆWFUG&6·2‡G&6µV–G2’°¢6öç7B&WÇ’Òv—BF†—2ç÷7B‚&FVÆWFU÷G&6·2"Â²6W76–öå÷V–C¢F†—2çV–BÂG&6µ÷V–C¢G&6µV–G2Ò“°¢v—B6WGFÆR‚‚’ÓâG&6µV–G2æWfW'’‚†–B’ÓâF†—2çG&6·2æ'”–B†–B’ÓÓÒfö–BbbF†—2æ'W6W2æ'”–B†–B’ÓÓÒfö–B’Â&FVÆWFRG&6·2"Â°¢Fƒ¢G·F†—2çF‡Ò÷G&6·6À¢&Vg&W6ƒ¢‚’Óâ&öÖ—6RæÆÂ…·F†—2çG&6·2ç&VÆöB‚’ÂF†—2æ'W6W2ç&VÆöB‚•Ò’À¢fÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚¢Ò“°¢&WGW&â&WÇ“°¢Ð¢ò¢ ¢¢WÆöBf–ÆRF†RVæv–æR6ææ÷B&VBg&öÒF—6²Ò'&÷w6W"f–ÆVÂ÷"ç’'—FW2Ò–çFð¢¢F†—26W76–öâw26¶vR2æWrVF–ò6÷W&6RÂæB&W6öÇfRFò—Böæ6RF†Rv÷&·76P¢¢Æ—7G2—B†f7BC"’à¢ ¢¢F†—2—2F†R¢¤f–ÆR&÷WFR¢¢ÂæBF†RöæRF†Bv÷&·2WfW'—v†W&S¢–âÅTäæB–â'&÷w6W"À¢¢v—F‚æòöwV–âvWBF†Rf–ÆVg&öÒÆ–çWBG—SÒ&f–ÆR#æ÷"â…DÔÀ¢¢G&÷WfVçC²F†RvR6âFV6öFRæBVF—F–öâF†R6ÖRf–ÆVFöòâv†VâF†RvRöæÇ¢¢æVVG2F†Rf–ÆR–âF†R6W76–öâæB†2âVæv–æR×&VF&ÆRF‚†g&öÐ¢¢ÇVææwV’æ6†ö÷6Tf–ÆW2‚–÷"ÇVææöåF„G&÷‚–’Â´Æ–æ²–×÷'EF‡Ò—2F†Rf7FW"F€¢¢&÷WFS¢æ÷F†–ær—26÷–VBF‡&÷Vv‚F†RvRà¢ ¢¢F†R'—FW2vòW&6ScBÖVæ6öFVB–â6‡Væ´'—FW6–V6W2F‡&÷Vv‚F†RVæv–æRw0¢¢&Vv–æöG&ç6fW&öVæF†6W2Âv—F‚öå&öw&W76gFW"V6‚6‡Væ²âf–ÆVBG&ç6fW ¢¢—26æ6VÆÆVBÂ6ò†Æb×w&—GFVâf–ÆR—2æ÷BÆVgB&V†–æBâæò6Æ——2ÖFS¢72F†P¢¢&WGW&æVB6÷W&6Rw2–FFò´Æ–æ²–ç6W'D6Æ—Òf÷"F†BâÅTäf–ÆW2–FVçF–6Â'—FW2öæÇ¢¢öæ6S¢WÆöF–ærf–ÆRÇ&VG’–âF†R6W76–öâ&W6öÇfW2FòF†B6÷W&6R†f7BC"’âW6P¢¢´Æ–æ²–×÷'Df–ÆWÒ–ç7FV@¢¢v†VâÅTä6âÇ&VG’&VBF†RF‚—G6VÆbà¢ ¢¢–âÅTä2ãããCSƒ’æBV&Æ–W"Æ–çWBG—SÒ&f–ÆR#æ÷Vç2æ÷F†–ær†f7BB’Â6òöffW"à¢¢…DÔÂG&÷¦öæR2vVÆÃ¢¦öæRæöæG&÷Ò†R’Óâ²Rç&WfVçDFVfVÇB‚“²ÆöB†RæFFG&ç6fW"æf–ÆW5³Ò“²Ö ¢¢v—F‚¦öæRæöæG&v÷fW"Ò†R’ÓâRç&WfVçDFVfVÇB‚–à¢ ¢¢W†×ÆP¢¢6öç7B6÷W&6RÒv—B6W76–öâçWÆöDf–ÆR‡°¢¢'—FW3¢f–ÆT–çWBæf–ÆW5³ÒÀ¢¢öå&öw&W73¢‡6VçBÂF÷FÂ’Óâ†&"çfÇVRÒ6VçBòF÷FÂ’À¢¢Ò“°¢¢v—B6W76–öâæ–ç6W'D6Æ—‡²G&6µV–C¢G&6²æ–BÂ6÷W&6UV–C¢6÷W&6Ræ–BÂ7F'EF–6³¢Â7F÷F–6³¢B¢ÇVæåD”4µ5õU%ô$TBÂ6÷W&6U7F÷ç3¢6÷W&6RæÆVæwF‚çfÇVRÒ“°¢¢ð¢7–æ2WÆöDf–ÆR†÷F–öç2’°¢v—BF†—2ç&VG’‚“°¢6öç7B6÷W&6W2ÒF†—2ç6÷W&6W3°¢–b‚6÷W&6W2’F‡&÷ræWrTW'&÷"‚'Væf–Æ&ÆR"Â'WÆöDf–ÆR‚“¢F†R6W76–öâ6¶vRV–B—2æ÷B¶æ÷vâ–WB"Â²Fƒ¢F†—2çF‚Ò“°¢6öç7B¶rÒF†—2ç6W76–öå6¶vUV–BçfÇVS°¢6öç7BæÖRÒ÷F–öç2ææÖRóòf–ÆTæÖR†÷F–öç2æ'—FW2“°¢–b‚æÖR’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â'WÆöDf–ÆR‚“¢v—fRæÖRÂ÷"'—FW2F†B6''’öæR"Â²Fƒ¢F†—2çF‚Ò“°¢6öç7BFFÒv—BFô'—FW2†÷F–öç2æ'—FW2“°¢–b‚FFæÆVæwF‚’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â'WÆöDf–ÆR‚“¢F†Rf–ÆR—2V×G’"Â²Fƒ¢F†—2çF‚Ò“°¢6öç7B6‡Væ²ÒÖF‚æÖ‚ƒ#BÂÖF‚æÖ–â†÷F–öç2æ6‡Væ´'—FW2óò#Sb¢#BÂB¢#B¢#B’“°¢6öç7B&öG’Ò²6W76–öå÷6¶vU÷V–C¢¶rÂG—S¢&VF–ò"Ó°¢6öç7B–×÷'D–BÒÖF‚æfÆö÷"„ÖF‚ç&æFöÒ‚’¢#CsCƒ3cCr“°¢6öç7B÷7BÒ‡–ÆöB’ÓâF†—2çv—&Rç÷7B‚"÷v÷&·76Rö–×÷'Eöf–ÆR"Â²ââæ&öG’Â–×÷'Eö–C¢–×÷'D–BÂââç–ÆöBÒ“°¢6öç7B&VwVâÒv—B÷7B‡²†6S¢&&Vv–â"ÂæÖRÒ“°¢6öç7BV–BÒ&VwVãòçV–C°¢–b‡G—VöbV–BÓÒ'7G&–ær"’F‡&÷ræWrTW'&÷"‚&–çfÆ–E÷&W7öç6R"Â'WÆöDf–ÆR‚“¢–×÷'Eöf–ÆR&Vv–âç7vW&VBv—F†÷WBV–B"Â²Fƒ¢"÷v÷&·76Rö–×÷'Eöf–ÆR"Ò“°¢ÆWBVæFVC°¢G'’°¢f÷"†ÆWBöfg6WBÒ²öfg6WBÂFFæÆVæwFƒ²öfg6WB³Ò6‡Væ²’°¢v—B÷7B‡²†6S¢'G&ç6fW""ÂV–BÂf–ÆUöFF¢&6ScB†FFç7V&'&’†öfg6WBÂöfg6WB²6‡Væ²’’Ò“°¢÷F–öç2æöå&öw&W73òâ„ÖF‚æÖ–â†FFæÆVæwF‚Âöfg6WB²6‡Væ²’ÂFFæÆVæwF‚“°¢Ð¢VæFVBÒv—B÷7B‡²†6S¢&VæB"ÂV–BÂæÖRÒ“°¢Ò6F6‚†W'"’°¢v—B÷7B‡²†6S¢&6æ6VÂ"ÂV–BÂæÖRÒ’æ6F6‚‚‚’Óâfö–B“°¢F‡&÷rW'#°¢Ð¢6öç7Bf–ÆVBÒG—VöbVæFVCòçV–BÓÓÒ'7G&–ær"bbVæFVBçV–BòVæFVBçV–B¢V–C°¢&WGW&âF†—2æÆ—7FVE6÷W&6R†f–ÆVBÂ÷F–öç2çF–ÖV÷WD×2óò6SB“°¢Ð¢ò¢¢v—Bf÷"V–FFòV"–âF†Rv÷&·76RVF–òföÆFW"Â&R×&VF–ær—Bv†–ÆRv—F–ærâ¢ð¢7–æ2Æ—7FVE6÷W&6R‡V–BÂF–ÖV÷WD×2’°¢6öç7B6÷W&6W2ÒF†—2ç6÷W&6W3°¢–b‚6÷W&6W2’F‡&÷ræWrTW'&÷"‚'Væf–Æ&ÆR"Â'F†R6W76–öâ6¶vRV–BvVçBv’GW&–ærâ–×÷'B"Â²Fƒ¢F†—2çF‚Ò“°¢6öç7BFVFÆ–æRÒFFRææ÷r‚’²F–ÖV÷WD×3°¢f÷"ƒ²²’°¢6öç7Bf÷VæBÒ6÷W&6W2æ'”–B‡V–B“°¢–b†f÷VæB’&WGW&âf÷VæC°¢–b„FFRææ÷r‚’âFVFÆ–æR’F‡&÷ræWrTW'&÷"‚&æõöVffV7B"ÂF†Rv÷&·76RF–Bæ÷BÆ—7B6÷W&6RG·V–GÒv—F†–âG·F–ÖV÷WD×7Ò×6Â²Fƒ¢6÷W&6W2çF‚Ò“°¢v—BF†—2æ6Æ–VçBç7F÷&RæÆöB‡6÷W&6W2çF‚Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢–b‡6÷W&6W2ç&Vg&W6‚‚’ç6öÖR‚‡2’Óâ2æ–BÓÓÒV–B’’6öçF–çVS°¢v—BæWr&öÖ—6R‚‡"’Óâ6WEF–ÖV÷WB‡"ÂS’“°¢Ð¢Ð¢7–æ2–×÷'EF‚‡F‚Â÷F–öç2Ò·Ò’°¢6öç7BG—RÒ÷F–öç2çG—Róò&VF–ò#°¢–b‡G—RÓÒ&VF–ò"bbG—RÓÒ&Ö–F’"bbG—RÓÒ'f–FVò"’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â–×÷'EF‚‚“¢G—R×W7B&RvVF–òrÂvÖ–F’r÷"wf–FVòvÂ²Fƒ¢F†—2çF‚Ò“°¢v—BF†—2ç&VG’‚“°¢6öç7B6÷W&6W2ÒF†—2ç6÷W&6W3°¢–b‚6÷W&6W2’F‡&÷ræWrTW'&÷"‚'Væf–Æ&ÆR"Â&–×÷'EF‚‚“¢F†R6W76–öâ6¶vRV–B—2æ÷B¶æ÷vâ–WB"Â²Fƒ¢F†—2çF‚Ò“°¢6öç7BæÖRÒ÷F–öç2ææÖRóòF‚ç6Æ–6R„ÖF‚æÖ‚‡F‚æÆ7D–æFW„öb‚"ò"’ÂF‚æÆ7D–æFW„öb‚%ÅÂ"’’²“°¢–b‚æÖR’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â–×÷'EF‚‚“¢æòf–ÆRæÖR–âG´¥4ôâç7G&–æv–g’‡F‚—ÖÂ²Fƒ¢F†—2çF‚Ò“°¢6öç7B&WÇ’Òv—BF†—2çv—&Rç÷7B‚"÷v÷&·76Rö–×÷'Eöf–ÆR"Â°¢6W76–öå÷6¶vU÷V–C¢F†—2ç6W76–öå6¶vUV–BçfÇVRÀ¢G—RÀ¢–×÷'Eö–C¢ÖF‚æfÆö÷"„ÖF‚ç&æFöÒ‚’¢#CsCƒ3cCr’À¢†6S¢&Æö6Åö6÷’"À¢F‚À¢æÖP¢Ò“°¢6öç7BV–BÒ&WÇ“òçV–C°¢–b‡G—VöbV–BÓÒ'7G&–ær"’F‡&÷ræWrTW'&÷"‚&–çfÆ–E÷&W7öç6R"Â&–×÷'EF‚‚“¢–×÷'Eöf–ÆRÆö6Åö6÷’ç7vW&VBv—F†÷WBV–B"Â²Fƒ¢"÷v÷&·76Rö–×÷'Eöf–ÆR"Ò“°¢–b‡G—RÓÒ&VF–ò"’&WGW&â²V–BÂG—RÂæÖRÓ°¢&WGW&âF†—2æÆ—7FVE6÷W&6R‡V–BÂ÷F–öç2çF–ÖV÷WD×2óò6SB“°¢Ð¢ò¢ ¢¢ÅTäw2÷vâ–×÷'C¢F†Rf–ÆRâ–×÷'B7F–öââ–×÷'G2âVF–òÂÔ”D’÷"f–FVòf–ÆR@¢¢F†R6VÆV7F–öâ7F'BÂöçFòG&6µV–F÷"æWrG&6²ÂÖ¶–ær6Æ—2ÅTäFöW2à¢ ¢¢¢§F‚&÷WFR¢¢6öÖÖæB'Vâ'’ÅTäw2T’Â6ò—BæVVG2öwV–¢v—F†÷WB—B††VFÆW70¢¢Væv–æR’—B&V¦V7G2v—F‚ÇVæåVç7W÷'FVF†f7B2’âFòFB6÷W&6Rv—F†÷WB¢¢6Æ—Â÷"v—F†÷WBöwV–ÂW6R´Æ–æ²–×÷'EF‡Ó²f÷"'&÷w6W"f–ÆVÂ´Æ–æ²WÆöDf–ÆWÒà¢ ¢¢W†×ÆP¢¢6öç7B·F…ÒÒv—BÇVææwV’æ6†ö÷6Tf–ÆW2‡²f–ÇFW'3¢²r¢çvbrÂr¢æÖ–BuÒÒ“°¢¢–b‡F‚’v—B6W76–öâæ–×÷'Df–ÆR‡F‚ÂG&6²æ–B“°¢¢ð¢7–æ2–×÷'Df–ÆR‡F‚ÂG&6µV–B’°¢–b‚v—BF†—2æ6Æ–VçBæwV’æf–Æ&ÆR‚’’F‡&÷ræWrVç7W÷'FVB‚&–×÷'Df–ÆR‚“¢ÅTä–×÷'G2F‡&÷Vv‚—G2T’ÂæBF†—2Væv–æR†2æòöwV’âW6R6W76–öâæ–×÷'EF‚‚’Â÷"6W76–öâçWÆöDf–ÆR‚’f÷"f–ÆRâ"“°¢6öç7B–ÆöBÒ²F‚Ó°¢–b‡G&6µV–BÓÒfö–B’–ÆöE²'G&6µ÷V–B%ÒÒG&6µV–C°¢&WGW&âF†—2ç÷7B‚&–×÷'Eöf–ÆW2"Â–ÆöB“°¢Ð¢ò¢ ¢¢&÷Væ6R6†ææVÇ2F‡&÷Vv‚ÅTäw2&VæFW"Væv–æR†f7BCB’â&W6öÇfW2öæ6RF†R&VæFW"—0¢¢'Vææ–ærÂ6òF†R6ÆÆW"6âvF6‚&VæFW"ç&öw&W76æBv—B&VæFW"æFöæR‚–à¢ ¢¢v—F†÷WB÷WGWEF‡6F†Rf–æ—6†VBVF–ò—2FFVBFòF†R6W76–öâ26÷W&6W2ÂöæRW ¢¢6†ææVÂÂVæFW"F†R&WGW&æVBf–ÆUV–G6²v—F‚F†VÒ—B—2w&—GFVâFòF†÷6RF‡2–ç7FVBà¢ ¢¢W†×ÆP¢¢6öç7B²&VæFW"ÒÒv—B6W76–öâæ&÷Væ6R‡²6†ææVÅV–G3¢·fö6Âæ–EÒÂ&ævS¢²7F'EF–6³¢Â7F÷F–6³¢‚¢ÇVæåD”4µ5õU%ô$TBÒÒ“°¢¢v—B&VæFW"æFöæR‚“°¢¢ð¢7–æ2&÷Væ6R†÷F–öç2’°¢–b‚÷F–öç2æ6†ææVÅV–G2æÆVæwF‚’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â&&÷Væ6R‚“¢v—fRBÆV7BöæR6†ææVÂ"Â²Fƒ¢F†—2çF‚Ò“°¢–b†÷F–öç2æ÷WGWEF‡2bb÷F–öç2æ÷WGWEF‡2æÆVæwF‚ÓÒ÷F–öç2æ6†ææVÅV–G2æÆVæwF‚’°¢F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â&÷Væ6R‚“¢G¶÷F–öç2æ÷WGWEF‡2æÆVæwF‡Ò÷WGWEF‡2f÷"G¶÷F–öç2æ6†ææVÅV–G2æÆVæwF‡Ò6†ææVÇ6Â²Fƒ¢F†—2çF‚Ò“°¢Ð¢6öç7BG&6·2Ò·Ó°¢6öç7B'W6W2Ò·Ó°¢6öç7Bf–ÆW2Ò·Ó°¢6öç7Bf–ÆUV–G2ÒµÓ°¢÷F–öç2æ6†ææVÅV–G2æf÷$V6‚‚‡V–C"Â’’Óâ°¢6öç7Bf–ÆUV–BÒæWuV–B‚“°¢f–ÆUV–G2çW6‚†f–ÆUV–B“°¢–b‡F†—2çG&6·2æ'”–B‡V–C"’’G&6·5·V–C%ÒÒf–ÆUV–C°¢VÇ6R–b‡F†—2æ'W6W2æ'”–B‡V–C"’’'W6W5·V–C%ÒÒf–ÆUV–C°¢VÇ6RF‡&÷ræWrTW'&÷"‚&æ÷Eöf÷VæB"Â&÷Væ6R‚“¢æò6†ææVÂG·V–C'Ò–âF†—26W76–öæÂ²Fƒ¢F†—2çF‚Ò“°¢–b†÷F–öç2æ÷WGWEF‡2’f–ÆW5¶f–ÆUV–EÒÒ÷F–öç2æ÷WGWEF‡5¶•Ó°¢Ò“°¢6öç7BV–BÒæWuV–B‚“°¢6öç7BFEFõ6W76–öâÒ÷F–öç2æ÷WGWEF‡3°¢6öç7B&öG’Ò°¢V–BÀ¢G—S¢&&÷Væ6R"À¢æÖS¢÷F–öç2ææÖRóò$&÷Væ6R"À¢6W76–öå÷V–C¢F†—2çV–BÀ¢&VÅ÷F–ÖS¢÷F–öç2ç&VÅF–ÖRÓÓÒG'VRÀ¢FE÷Fõ÷6W76–öã¢FEFõ6W76–öâÀ¢&V6÷&E÷ö–çC¢÷F–öç2ç&V6÷&Eö–çBóò'÷7E÷â ¢Ó°¢–b„ö&¦V7Bæ¶W—2‡G&6·2’æÆVæwF‚’&öG•²'G&6·2%ÒÒG&6·3°¢–b„ö&¦V7Bæ¶W—2†'W6W2’æÆVæwF‚’&öG•²&'W6W2%ÒÒ'W6W3°¢–b†÷F–öç2æ÷WGWEF‡2’&öG•²&÷WGWE÷F‡2%ÒÒf–ÆW3°¢6öç7B&W7F÷&RÒv—BF†—2ç6VÆV7E&ævR†÷F–öç2ç&ævR“°¢G'’°¢v—BF†—2çv—&Rç÷7B‚"÷&VæFW'2öæWr"Â&öG’“°¢6öç7B&VæFW"ÒæWr&VæFW"‡F†—2æ6Æ–VçBÂ÷&VæFW'2òG·V–GÖ“°¢v—B&VæFW"æföÆÆ÷r‚“°¢v—BF†—2çv—&Rç÷7B‚"÷&VæFW'2÷7F'B"Â²V–BÒ“°¢v—B&VæFW"ç&VÆöB‡²6†–ÆG&Vã¢fÇ6RÂfÆGfÇVS¢G'VRÂ6öÖÖæG3¢fÇ6RÒ“°¢&WGW&â²&VæFW"Âf–ÆUV–G2Ó°¢Òf–æÆÇ’°¢v—B&W7F÷&R‚“°¢Ð¢Ð¢ò¢ ¢¢&VæFW"G&6¶†G&6²÷"'W2’g&öÒ7F'EF–6¶Fò7F÷F–6¶–çFòæWrVF–ò6÷W&6R–à¢¢F†—26W76–öâÂæB&W6öÇfRFò—Böæ6RF†R&VæFW"†2f–æ—6†VBæBF†Rv÷&·76RÆ—7G2—@¢¢†f7B#sB’âF†R6÷W&6R—2F†R&ævRw2ÆVæwFƒ²æòG&6²÷"6Æ——2ÖFRÂ6ò72—G2–F ¢¢Fò´Æ–æ²–ç6W'D6Æ—ÒFòÆ6R—Bâw&W"öb´Æ–æ²&÷Væ6WÓ¢F†RF–ÖVÆ–æR6VÆV7F–öâ—0¢¢6WBf÷"F†R&VæFW"æBWB&6²gFW"â&VæFW"F†B—2&÷'FVB÷"f–Ç2&V¦V7G20¢¢&VæFW"æFöæR‚–FöW2à¢ ¢¢W†×ÆP¢¢6öç7B"ÒÇVæåD”4µ5õU%ô$TC°¢¢6öç7B6÷W&6RÒv—B6W76–öâæ&÷Væ6U&ævR‡²G&6³¢fö6ÂÂ7F'EF–6³¢B¢"Â7F÷F–6³¢"¢"ÂæÖS¢ufö6Â&'2"Ó2rÒ“°¢¢v—B6W76–öâæ–ç6W'D6Æ—‡²G&6µV–C¢6÷’æ–BÂ6÷W&6UV–C¢6÷W&6Ræ–BÂ7F'EF–6³¢Â7F÷F–6³¢‚¢"Â6÷W&6U7F÷ç3¢6÷W&6RæÆVæwF‚çfÇVRÒ“°¢¢ð¢7–æ2&÷Væ6U&ævR†÷F–öç2’°¢&WV—&UF–6²†÷F–öç2ç7F'EF–6²Â'7F'EF–6²"“°¢&WV—&UF–6²†÷F–öç2ç7F÷F–6²Â'7F÷F–6²"“°¢–b‚†÷F–öç2ç7F÷F–6²â÷F–öç2ç7F'EF–6²’’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â&÷Væ6U&ævR‚“¢7F÷F–6²G¶÷F–öç2ç7F÷F–6·Ò—2æ÷BgFW"7F'EF–6²G¶÷F–öç2ç7F'EF–6·ÖÂ²Fƒ¢F†—2çF‚Ò“°¢6öç7B6†ææVÅV–BÒG—Vöb÷F–öç2çG&6²ÓÓÒ'7G&–ær"ò÷F–öç2çG&6²¢÷F–öç2çG&6²æ–C°¢v—BF†—2æÆöE6÷W&6W2‚“°¢6öç7B&÷Væ6T÷F–öç2Ò²6†ææVÅV–G3¢¶6†ææVÅV–EÒÂæÖS¢÷F–öç2ææÖRóò$&÷Væ6R"Â&ævS¢²7F'EF–6³¢÷F–öç2ç7F'EF–6²Â7F÷F–6³¢÷F–öç2ç7F÷F–6²ÒÓ°¢–b†÷F–öç2ç&V6÷&Eö–çBÓÒfö–B’&÷Væ6T÷F–öç2ç&V6÷&Eö–çBÒ÷F–öç2ç&V6÷&Eö–çC°¢–b†÷F–öç2ç&VÅF–ÖRÓÒfö–B’&÷Væ6T÷F–öç2ç&VÅF–ÖRÒ÷F–öç2ç&VÅF–ÖS°¢6öç7B²&VæFW"Âf–ÆUV–G2ÒÒv—BF†—2æ&÷Væ6R†&÷Væ6T÷F–öç2“°¢v—B&VæFW"æFöæR‚“°¢6öç7B6÷W&6RÒv—BF†—2æÆ—7FVE6÷W&6R†f–ÆUV–G5³ÒÂ÷F–öç2çF–ÖV÷WD×2óò6SB“°¢–b‡6÷W&6RæÆVæwF‚çfÇVRÓÓÒfö–B’v—B6÷W&6Rç&VÆöB‡²6†–ÆG&Vã¢fÇ6RÂ6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢&WGW&â6÷W&6S°¢Ð¢ò¢ ¢¢ÅTäw2÷vâW‡÷'B†W‡÷'E÷6W76–öæ“¢F†Rv†öÆR6W76–öâw2Ö–â'W2Â2âÕ2ƒCBã´‡¢À¢¢3#¶&—B÷2d%"’Â–çFòF†R6¶vRw2W‡÷'FVBf–ÆW6föÆFW"ÂæÖV@¢¢Ç6W76–öâæÖSâÒÖ–â÷WGWBçvfÇF†÷Vv‚—B—2âÕ2†f7B#S"’âF†R&WÇ’6'&–W0¢¢F†BF‚âÅTäF¶W2æò&ævRÂf÷&ÖBÂ6×ÆR&FR÷"&—G&FR†W&RÂ6ò&ævV&V¦V7G0¢¢v—F‚ÇVæåVç7W÷'FVF¢f÷"&ævRÂ÷"F‚öb–÷W"÷vâÂW6R´Æ–æ²&÷Væ6TÖ–çÒÂv†–6€¢¢w&—FW2tbà¢ ¢¢W†×ÆP¢¢6öç7B²&VæFW"Âf–ÆRÒÒv—B6W76–öâæW‡÷'DÖ–â‡²æÖS¢u&÷Vv‚Ö—‚rÒ“°¢¢v—B&VæFW"æFöæR‚“°¢¢ð¢7–æ2W‡÷'DÖ–â†÷F–öç2Ò·Ò’°¢–b†÷F–öç2ç&ævR’F‡&÷ræWrVç7W÷'FVB‚&W‡÷'DÖ–â‚“¢ÅTäw2W‡÷'B&VæFW'2F†Rv†öÆR6W76–öâæB–væ÷&W2&ævR†f7B#S"“²W6R6W76–öâæ&÷Væ6TÖ–â‡²&ævRÂ÷WGWEF‚Ò’"“°¢6öç7B&öG’Ò²6W76–öå÷V–C¢F†—2çV–BÂ&VÇF–ÖS¢÷F–öç2ç&VÅF–ÖRÓÓÒG'VRÓ°¢–b†÷F–öç2ææÖRÓÒfö–B’&öG•²&&÷Væ6UöæÖR%ÒÒ÷F–öç2ææÖS°¢6öç7B&WÇ’Òv—BF†—2ç÷7B‚&W‡÷'E÷6W76–öâ"Â&öG’“°¢6öç7BV–BÒ&WÇ“òç&VæFW%÷V–C°¢–b‡G—VöbV–BÓÒ'7G&–ær"ÇÂV–B’F‡&÷ræWrTW'&÷"‚&æõöVffV7B"Â&W‡÷'DÖ–â‚“¢ÅTäç7vW&VBv—F†÷WB&VæFW%÷V–B"Â²Fƒ¢F†—2çF‚Ò“°¢6öç7B&VæFW"ÒæWr&VæFW"‡F†—2æ6Æ–VçBÂ÷&VæFW'2òG·V–GÖ“°¢v—B&VæFW"æföÆÆ÷r‚“°¢v—B&VæFW"ç&VÆöB‡²6†–ÆG&Vã¢fÇ6RÂfÆGfÇVS¢G'VRÂ6öÖÖæG3¢fÇ6RÒ’æ6F6‚‚‚’Óâfö–B“°¢&WGW&â²&VæFW"Âf–ÆS¢G—Vöb&WÇ’æf–ÆRÓÓÒ'7G&–ær"ò&WÇ’æf–ÆR¢fö–BÓ°¢Ð¢ò¢ ¢¢&VæFW"F†RÖ–â'W2Fòtbf–ÆRB÷WGWEF†Â÷fW"&ævVv†Vâv—fVâ„ÅTä†öæ÷W'2¢¢&÷Væ6Rw2&ævRW†7FÇ’’Â&W7F÷&–ærF†RW6W"w26VÆV7F–öâgFW'v&G2âF†Rf–ÆR—23"Ö&—@¢¢fÆöBBF†RVæv–æRw26×ÆR&FRv—F‚F†RÖ–â'W2w26†ææVÇ3²ÅTäF¶W2æòf÷&ÖBÀ¢¢6×ÆR&FR÷"&—BFWF‚†f7B#S"’Â6ò6öçfW'B–âF†RFBöâf÷"ç—F†–ærVÇ6Râ&W6öÇfW0¢¢öæ6RF†R&VæFW"†27F'FVC²&VæFW"æFöæR‚–&W6öÇfW2v†Vâ—B6ö×ÆWFW2Â†÷vWfW"6†÷'Bà¢ ¢¢W†×ÆP¢¢6öç7B²&VæFW"Âf–ÆRÒÒv—B6W76–öâæ&÷Væ6TÖ–â‡°¢¢÷WGWEFƒ¢rõW6W'2öÖRô×W6–2ôW‡÷'G2óÒ–çG&òçvbrÀ¢¢&ævS¢²7F'EF–6³¢Ö&¶W"æÆö6F–öâçfÇVRÂ7F÷F–6³¢æW‡BæÆö6F–öâçfÇVRÒÀ¢¢Ò“°¢¢v—B&VæFW"æFöæR‚“°¢¢ð¢7–æ2&÷Væ6TÖ–â†÷F–öç2’°¢6öç7BF‚Ò÷F–öç2æ÷WGWEFƒ°¢–b‡G—VöbF‚ÓÒ'7G&–ær"ÇÂ‡F‚ç7F'G5v—F‚‚"ò"’ÇÂõå´Õ¦×¥Ó¥µÅÂõÒòçFW7B‡F‚’’’°¢F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â&÷Væ6TÖ–â‚“¢÷WGWEF‚×W7B&Râ'6öÇWFRF‚Âæ÷BG´¥4ôâç7G&–æv–g’‡F‚—ÖÂ²Fƒ¢F†—2çF‚Ò“°¢Ð¢v—BF†—2æ'W6W2æÆöB‚“°¢6öç7BÖ–âÒF†—2æÖ7FW#°¢–b‚Ö–â’F‡&÷ræWrTW'&÷"‚'Væf–Æ&ÆR"Â&&÷Væ6TÖ–â‚“¢F†R6W76–öâ†2æòÖ–â'W2"Â²Fƒ¢F†—2çF‚Ò“°¢6öç7B²&VæFW"ÒÒv—BF†—2æ&÷Væ6R‡°¢6†ææVÅV–G3¢¶Ö–âæ–EÒÀ¢÷WGWEF‡3¢·F…ÒÀ¢æÖS¢÷F–öç2ææÖRóò$Ö–â"À¢ââæ÷F–öç2ç&VÅF–ÖRÓÒfö–Bò²&VÅF–ÖS¢÷F–öç2ç&VÅF–ÖRÒ¢·ÒÀ¢ââæ÷F–öç2ç&ævRò²&ævS¢÷F–öç2ç&ævRÒ¢·Ð¢Ò“°¢&WGW&â²&VæFW"Âf–ÆS¢F‚Ó°¢Ð¢ò¢ ¢¢Ç’&ævV2F†RF–ÖVÆ–æR6VÆV7F–öâf÷"F†RGW&F–öâöb&VæFW"ÂæB†æB&6²¢¢gVæ7F–öâF†BWG2F†RW6W"w26VÆV7F–öâ&6²âæòÖ÷v†Vâæò&ævR—2v—fVâà¢¢ð¢7–æ26VÆV7E&ævR‡&ævR’°¢–b‚&ævR’&WGW&â7–æ2‚’Óâfö–B°¢6öç7B²7F'EF–6²Â7F÷F–6²ÒÒ&ævS°¢–b‚çVÖ&W"æ—4f–æ—FR‡7F'EF–6²’ÇÂçVÖ&W"æ—4f–æ—FR‡7F÷F–6²’ÇÂ7F'EF–6²ÂÇÂ7F÷F–6²ÃÒ7F'EF–6²’°¢F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â&ævRG·7F'EF–6·ÒââG·7F÷F–6·Ò—2æ÷B÷6—F—fRF–6²7æÂ²Fƒ¢F†—2çF‚Ò“°¢Ð¢v—BF†—2æ6öçFW‡G2æÆöB‚“°¢6öç7B6fVBÒ²7F'C¢F†—2æ6öçFW‡Bç6VÆV7F–öå7F'BçfÇVRÂ7F÷¢F†—2æ6öçFW‡Bç6VÆV7F–öå7F÷çfÇVRÓ°¢v—BF†—2æ6öçFW‡Bç6VÆV7B‡²7F'EF–6³¢ÖF‚ç&÷VæB‡7F'EF–6²’Â7F÷F–6³¢ÖF‚ç&÷VæB‡7F÷F–6²’Ò“°¢&WGW&â7–æ2‚’Óâ°¢–b‡6fVBç7F'BÓÓÒçVÆÂÇÂ6fVBç7F'BÓÓÒfö–BÇÂ6fVBç7F÷ÓÓÒçVÆÂÇÂ6fVBç7F÷ÓÓÒfö–B’&WGW&ã°¢v—BF†—2æ6öçFW‡Bç6VÆV7B‡²7F'EF–6³¢6fVBç7F'BÂ7F÷F–6³¢6fVBç7F÷Ò’æ6F6‚‚‚’Óâfö–B“°¢Ó°¢Ð¢ò¢ ¢¢&V6÷&BöæR72öçFòâVF–òG&6²æB&W6öÇfRFòF†Rf–æÆ—¦VBF¶Rà¢ ¢¢F†RfÆ÷rÖV7W&VBöâCSC2†f7BsR“¢&÷WFRæB&ÒF†RG&6²æB6öæf—&ÒF†R&Ò'’¢¢&VBÂ&öÆÂF†RG&ç7÷'B–â&V6÷&B‡w&—F–ærF†R6W76–öâw2&V6÷&EöVæ&ÆVF7F'G0¢¢Æ–&6²'’—G6VÆb’Âv—Bf÷"Væ6†VD–æ6òç’6÷VçBÖ–â—2÷fW"æB6GW&R†2&VÆÇ¢¢&VwVâÂ†öÆBf÷"6V6öæG6÷"VçF–Â6–væÆ&÷'G2ÂF†Vâ7F÷æBF—6&ÒâF†RF¶P¢¢f–æÆ—¦W2öçFòF†RG&6²w27F—fRÆ–Æ—7B26Æ—v†÷6R6÷W&6R—2&÷&âVæFW ¢¢Ç6W76–öãâ÷&V6÷&BöVF–òóÇV–CææBÖ–w&FW2FòF†Rv÷&·76RVF–òföÆFW"&÷WB†Æb¢¢6V6öæBÆFW"Â6òF†—2v—G2f÷"F†R6÷W&6RFò&RÆ—7FVBFöò(	BF†RF¶R—2G&v&ÆR'¢¢´Æ–æ²6Æ—VF–÷ÒF†RÖöÖVçB—B&W6öÇfW2à¢ ¢¢ÅTäVæ6†W2–âöæÇ’v†VâF†RVæ6‚ö–çBÆ–W2–ç6–FRÆö÷÷7F'BâæÆö÷÷7F÷ÂÆö÷–æröà¢¢÷"æ÷C²÷WG6–FR—BF†RG&ç7÷'B&öÆÇ2ÂF†R6÷VçBÖ–â6ö×ÆWFW2æBæ÷F†–ær—26GW&VBà¢¢—BÇ6ò7F÷26GW&–ærBÆö÷÷7F÷†f7B#s’âF†RÖ&·2&RF†W&Vf÷&Rv–FVæVBg&öÒF†P¢¢Væ6‚Fò7BF†RÆöævW7BF¶RF†R726âÖ¶R†6V6öæG6Â6VB'’Ö…6V6öæG6ÂBF†P¢¢6W76–öâw2FV×ò’ÂæBWB&6²öæ6RF†RG&ç7÷'B†27F÷VBà¢ ¢¢F†R6GW&R—2Çv—27F÷VBæBF†RG&6²F—6&ÖVBÂWfVâöâW'&÷"à¢ ¢¢W†×ÆP¢¢6öç7B–çWG2Òv—BÇVææVF–ô–çWG2‚“°¢¢6öç7BF¶RÒv—B6W76–öâç&V6÷&B‡²G&6³¢G'V×2Â–çWEV–C¢–çWG5³ÓòçV–BÂ6V6öæG3¢‚Ò“°¢¢6öç6öÆRæÆör‡F¶RææÖRçfÇVRÂF¶RæÆVæwF‚òÇVæåD”4µ5õU%ô$TBÂv&VG2r“°¢¢ð¢7–æ2&V6÷&B†÷F–öç2’°¢v—BF†—2ç&VG’‚“°¢6öç7BG&6²ÒG—Vöb÷F–öç2çG&6²ÓÓÒ'7G&–ær"òF†—2çG&6·2æ'”–B†÷F–öç2çG&6²’¢÷F–öç2çG&6³°¢–b‚G&6²’F‡&÷ræWrTW'&÷"‚&æ÷Eöf÷VæB"Â&V6÷&B‚“¢æòG&6²Gµ7G&–ær‡G—Vöb÷F–öç2çG&6²ÓÓÒ'7G&–ær"ò÷F–öç2çG&6²¢""—ÖÂ²Fƒ¢F†—2çF‚Ò“°¢–b‡G&6²çG&6µG—RçfÇVRÓÒ&VF–ò"’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â&V6÷&B‚“¢Gµ7G&–ær‡G&6²ææÖRçfÇVR—Ò—2æ÷BâVF–òG&6¶Â²Fƒ¢G&6²çF‚Ò“°¢6öç7BÆæRÒF†—2çÆ–Æ—7Df÷"‡G&6²“°¢–b‚ÆæR’F‡&÷ræWrTW'&÷"‚'Væf–Æ&ÆR"Â&V6÷&B‚“¢Gµ7G&–ær‡G&6²ææÖRçfÇVR—Ò†2æò7F—fRÆ–Æ—7FÂ²Fƒ¢G&6²çF‚Ò“°¢v—BÆæRæ6Æ—2æÆöB‚“°¢–b†÷F–öç2ç6V6öæG2ÓÓÒfö–Bbb÷F–öç2ç6–væÂ’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â'&V6÷&B‚“¢v—fR6V6öæG2Â6–væÂÂ÷"&÷F‚"Â²Fƒ¢F†—2çF‚Ò“°¢–b†÷F–öç2ç6V6öæG2ÓÒfö–Bbb‚çVÖ&W"æ—4f–æ—FR†÷F–öç2ç6V6öæG2’ÇÂ÷F–öç2ç6V6öæG2ÃÒ’’°¢F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â'&V6÷&B‚“¢6V6öæG2×W7B&Rw&VFW"F†â"Â²Fƒ¢F†—2çF‚Ò“°¢Ð¢–b†÷F–öç2æ–çWEV–BÓÒfö–B’v—BG&6²æ–çWDæöFUV–Bç6WB†÷F–öç2æ–çWEV–B“°¢v—BG&6²ç&V6÷&DVæ&ÆVBç6WB‡G'VR“°¢v—B6WGFÆR‚‚’ÓâG&6²ç&V6÷&DVæ&ÆVBçfÇVRÓÓÒG'VRÂ&&ÒG&6²"Â°¢Fƒ¢G&6²çF‚À¢&Vg&W6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&RæÆöB‡G&6²çF‚Â²6†–ÆG&Vã¢fÇ6RÂ6öÖÖæG3¢fÇ6RÂ&÷f–ÇFW#¢²'&V6÷&EöVæ&ÆVB%ÒÒ’À¢fÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚¢Ò“°¢v—BF†—2çG&ç7÷'BæÆö÷–ærç6WB†fÇ6R“°¢–b†÷F–öç2ç7F'EF–6²ÓÒfö–B’v—BF†—2çG&ç7÷'BçÆ•7F'Bç6WB‡&WV—&UF–6²†÷F–öç2ç7F'EF–6²Â'7F'EF–6²"’“°¢v—BF†—2æ6Æ–VçBç7F÷&RæÆöB‡F†—2çF‚Â²6†–ÆG&Vã¢fÇ6RÂ6öÖÖæG3¢fÇ6RÂ&÷f–ÇFW#¢²'Æ•÷7F'B"Â&Æö÷÷7F'B"Â&Æö÷÷7F÷%ÒÒ“°¢6öç7BVæ6„BÒ÷F–öç2ç7F'EF–6²óòF†—2çG&ç7÷'BçÆ•7F'BçfÇVRóò°¢6öç7BÆö÷v2Ò²7F'C¢F†—2çG&ç7÷'BæÆö÷7F'BçfÇVRÂ7F÷¢F†—2çG&ç7÷'BæÆö÷7F÷çfÇVRÓ°¢6öç7BÖ…6V6öæG2Ò÷F–öç2æÖ…6V6öæG2óòc°¢6öç7BF¶TVæBÒF†—2çF–6´gFW%6V6öæG2‡Væ6„BÂÖF‚æÖ–â†÷F–öç2ç6V6öæG2óòÖ…6V6öæG2ÂÖ…6V6öæG2’²$T4õ$Eõ5DõôÔ$t”åõ4T4ôäE2“°¢ÆWBv–FVæVBÒfÇ6S°¢–b†Æö÷v2ç7F'BÓÒfö–BbbÆö÷v2ç7F÷ÓÒfö–Bbb‡Væ6„BãÒÆö÷v2ç7F'BbbF¶TVæBÃÒÆö÷v2ç7F÷’’°¢v—BF†—2çG&ç7÷'Bç6WDÆö÷„ÖF‚æÖ–â†Æö÷v2ç7F'BÂVæ6„B’ÂÖF‚æÖ‚†Æö÷v2ç7F÷ÂF¶TVæB’“°¢v–FVæVBÒG'VS°¢Ð¢6öç7B&Vf÷&RÒæWr6WB†ÆæRæ6Æ—2æ—FV×2æÖ‚†2’Óâ2æ–B’“°¢ÆWB&öÆÆVBÒfÇ6S°¢G'’°¢v—BF†—2çG&ç7÷'Bç&V6÷&DVæ&ÆVBç6WB‡G'VR“°¢&öÆÆVBÒG'VS°¢v—B6WGFÆR‚‚’ÓâF†—2çG&ç7÷'BçVæ6†VD–âçfÇVRÓÓÒG'VRÂ'Væ6‚–â"Â°¢Fƒ¢F†—2çF‚À¢F–ÖV÷WD×3¢6SBÀ¢&Vg&W6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&RæÆöB‡F†—2çF‚Â²6†–ÆG&Vã¢fÇ6RÂ6öÖÖæG3¢fÇ6RÂ&÷f–ÇFW#¢²'Væ6†VEö–â"Â&6÷VçF–æuö–â"Â'Æ––ær%ÒÒ’À¢fÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚¢Ò“°¢v—B6GW&Uv–æF÷r†÷F–öç2ç6V6öæG2ÂÖ…6V6öæG2Â÷F–öç2ç6–væÂ“°¢Òf–æÆÇ’°¢6öç7B7F÷Ò7–æ2‚’Óâ°¢v—BF†—2çG&ç7÷'Bç&V6÷&DVæ&ÆVBç6WB†fÇ6R’æ6F6‚‚‚’Óâ°¢Ò“°¢v—BF†—2çG&ç7÷'BçÆ––ærç6WB†fÇ6R’æ6F6‚‚‚’Óâ°¢Ò“°¢Ó°¢–b‡&öÆÆVB’v—BF†—2çG&ç7÷'Bç7F÷–ær‡7F÷’æ6F6‚‚‚’Óâ°¢Ò“°¢VÇ6Rv—B7F÷‚“°¢v—BG&6²ç&V6÷&DVæ&ÆVBç6WB†fÇ6R’æ6F6‚‚‚’Óâ°¢Ò“°¢v—BF†—2æ6Æ–VçBç7F÷&RæÆöB‡G&6²çF‚Â²6†–ÆG&Vã¢fÇ6RÂ6öÖÖæG3¢fÇ6RÂ&÷f–ÇFW#¢²'&V6÷&EöVæ&ÆVB"Â'&V6÷&Eö×WFR"Â&–çWEöÖöæ—F÷""Â&–çWEöÖöæ—F÷%÷7FFR%ÒÒ’æ6F6‚‚‚’Óâ°¢Ò“°¢v—BF†—2æ6Æ–VçBç7F÷&RæÆöB‡F†—2çF‚Â²6†–ÆG&Vã¢fÇ6RÂ6öÖÖæG3¢fÇ6RÂ&÷f–ÇFW#¢²'&V6÷&EöVæ&ÆVB"Â'Æ––ær"Â'Væ6†VEö–â"Â&6÷VçF–æuö–â%ÒÒ’æ6F6‚‚‚’Óâ°¢Ò“°¢–b‡v–FVæVBbbÆö÷v2ç7F'BÓÒfö–BbbÆö÷v2ç7F÷ÓÒfö–B’v—BF†—2çG&ç7÷'Bç6WDÆö÷†Æö÷v2ç7F'BÂÆö÷v2ç7F÷’æ6F6‚‚‚’Óâ°¢Ò“°¢Ð¢ÆWBF¶S°¢v—B6WGFÆR€¢‚’Óâ°¢F¶RÒÆæRæ6Æ—2æ—FV×2æf–æB‚†2’Óâ&Vf÷&Ræ†2†2æ–B’bb&ööÆVâ†2ç6÷W&6UV–BçfÇVR’bb†2ç7F÷çfÇVRóò’â†2ç7F'BçfÇVRóò’“°¢&WGW&âF¶RÓÒfö–B°¢ÒÀ¢&f–æÆ—¦RF¶R"À¢°¢Fƒ¢G¶ÆæRçF‡Òö6Æ—6À¢F–ÖV÷WD×3¢†S2À¢&Vg&W6ƒ¢7–æ2‚’Óâ°¢v—BF†—2æ6Æ–VçBç7F÷&RæÆöB†G¶ÆæRçF‡Òö6Æ—6Â²ÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÂ&÷f–ÇFW#¢4Ä•õ$õ2Ò“°¢ÆæRæ6Æ—2ç&Vg&W6‚‚“°¢ÒÀ¢fÇW6ƒ¢‚’ÓâF†—2æ6Æ–VçBç7F÷&Rç66†VGVÆW"æfÇW6‚‚¢Ð¢“°¢6öç7B6÷W&6UV–BÒF¶Rç6÷W&6UV–BçfÇVS°¢–b‡6÷W&6UV–B’v—BF†—2æÆ—7FVE6÷W&6R‡6÷W&6UV–BÂ†S2’æ6F6‚‚‚’Óâfö–B“°¢&WGW&âF¶S°¢Ð¢ò¢ ¢¢F†RF–6²6V6öæG6gFW"F–6¶BF†R6W76–öâw2FV×òâ&Vf÷&RF†RFV×òÖ—2ÆöFVBÂ¢¢f7B““’%ÒÂ6ò7âÖV7W&VBv—F‚—B—2æWfW"Föò6†÷'Bà¢¢ð¢F–6´gFW%6V6öæG2‡F–6²Â6V6öæG2’°¢6öç7BF–ÖVÆ–æRÒF†—2æ×W6–6ÂçF–ÖVÆ–æS°¢–b‡F–ÖVÆ–æRçFV×ôÆöFVB’&WGW&âÖF‚æ6V–Â‡F–ÖVÆ–æRçF–6´E6V6öæG2‡F–ÖVÆ–æRç6V6öæG2‡F–6²’²6V6öæG2’“°¢&WGW&âF–6²²6V6öæG5FõF–6·2‡6V6öæG2Â““’“°¢Ð¢ò¢¢6Æ÷6RF†—26W76–öââ¢ð¢6Æ÷6R‚’°¢&WGW&âF†—2çv—&Rç÷7B‚"÷6W76–öç2ö6Æ÷6U÷6W76–öâ"Â²6W76–öå÷V–C¢F†—2çV–BÒ“°¢Ð¢&VÆV6R‚’°¢F†—2çG&6·2æF—7÷6R‚“°¢F†—2æ'W6W2æF—7÷6R‚“°¢F†—2çÆ–Æ—7G2æF—7÷6R‚“°¢F†—2æ×W6–6ÂæF—7÷6R‚“°¢F†—2æÖ&¶W'2æF—7÷6R‚“°¢F†—2æÇ—&–72æF—7÷6R‚“°¢F†—2æw&÷W2æF—7÷6R‚“°¢F†—2ç7F÷&vRæF—7÷6R‚“°¢F†—2æ6öçFW‡G2æF—7÷6R‚“°¢F†—2çVæFô6öÆÆV7F–öãòæF—7÷6R‚“°¢F†—2ç&V6÷&EF¶W2æF—7÷6R‚“°¢F†—2ç6÷W&6W46öÆÆV7F–öãòæF—7÷6R‚“°¢F†—2ç6÷W&6W5&VÆV6Sòâ‚“°¢F†—2ç6÷W&6W5&VÆV6RÒfö–B°¢F†—2ç6¶vTæöFSòæF—7÷6R‚“°¢F†—2ç6¶vTæöFRÒfö–B°¢F†—2çvF6…&VÆV6Sòâ‚“°¢F†—2çvF6…&VÆV6RÒfö–B°¢F†—2ç&VG•&öÖ—6RÒfö–B°¢F†—2æ6Æ–VçBç7F÷&Ræf÷&vWB‡F†—2çF‚“°¢Ð¢Ó°¢7–æ2gVæ7F–öâ–åööÂ†—FV×2ÂÆ–Ö—BÂfâ’°¢ÆWBæW‡BÒ°¢6öç7Bv÷&¶W"Ò7–æ2‚’Óâ°¢v†–ÆR†æW‡BÂ—FV×2æÆVæwF‚’v—Bfâ†—FV×5¶æW‡B²µÒ“°¢Ó°¢v—B&öÖ—6RæÆÂ„'&’æg&öÒ‡²ÆVæwFƒ¢ÖF‚æÖ–â†Æ–Ö—BÂ—FV×2æÆVæwF‚’ÒÂv÷&¶W"’“°¢Ð¢gVæ7F–öâ6GW&Uv–æF÷r‡6V6öæG2ÂÖ…6V6öæG2Â6–væÂ’°¢6öç7BFVFÆ–æRÒFFRææ÷r‚’²ÖF‚æÖ–â‡6V6öæG2óòÖ…6V6öæG2ÂÖ…6V6öæG2’¢S3°¢&WGW&âæWr&öÖ—6R‚‡&W6öÇfR’Óâ°¢ÆWBF–ÖW#°¢6öç7Bf–æ—6‚Ò‚’Óâ°¢–b‡F–ÖW"’6ÆV$–çFW'fÂ‡F–ÖW"“°¢6–væÃòç&VÖ÷fTWfVçDÆ—7FVæW"‚&&÷'B"Âf–æ—6‚“°¢&W6öÇfR‚“°¢Ó°¢–b‡6–væÃòæ&÷'FVB’&WGW&âf–æ—6‚‚“°¢6–væÃòæFDWfVçDÆ—7FVæW"‚&&÷'B"Âf–æ—6‚Â²öæ6S¢G'VRÒ“°¢F–ÖW"Ò6WD–çFW'fÂ‚‚’Óâ°¢–b„FFRææ÷r‚’ãÒFVFÆ–æR’f–æ—6‚‚“°¢ÒÂS“°¢Ò“°¢Ð¢7–æ2gVæ7F–öâFô'—FW2†–çWB’°¢–b†–çWB–ç7Fæ6VöbV–çC„'&’’&WGW&â–çWC°¢–b†–çWB–ç7Fæ6Vöb'&”'VffW"’&WGW&âæWrV–çC„'&’†–çWB“°¢&WGW&âæWrV–çC„'&’†v—B–çWBæ'&”'VffW"‚’“°¢Ð¢gVæ7F–öâf–ÆTæÖR†–çWB’°¢–b†–çWB–ç7Fæ6Vöb'&”'VffW"ÇÂ'&”'VffW"æ—5f–Wr†–çWB’’&WGW&âfö–B°¢6öç7BæÖRÒ–çWBææÖS°¢&WGW&âG—VöbæÖRÓÓÒ'7G&–ær"bbæÖRòæÖR¢fö–B°¢Ð¢gVæ7F–öâ&6ScB†'—FW2’°¢–b‡G—Vöb'VffW"ÓÒ'VæFVf–æVB"’&WGW&â'VffW"æg&öÒ†'—FW2æ'VffW"Â'—FW2æ'—FTöfg6WBÂ'—FW2æ'—FTÆVæwF‚’çFõ7G&–ær‚&&6ScB"“°¢ÆWB&–æ'’Ò"#°¢f÷"†ÆWB’Ò²’Â'—FW2æÆVæwFƒ²’³Ò3#sc‚’&–æ'’³Ò7G&–æræg&öÔ6†$6öFR‚ââæ'—FW2ç7V&'&’†’Â’²3#sc‚’“°¢&WGW&â'Fö†&–æ'’“°¢Ð¢gVæ7F–öâWFô7&VFW5G&6³"†æÖR’°¢6öç7BÆ÷vW"ÒæÖRçFôÆ÷vW$66R‚“°¢&WGW&âÆ÷vW"ÓÒ""bbÆ÷vW"ÓÒ&Ööâ"bb²'FÆ¶&6²"Â&Ööæ—F÷""Â&Ööâ"Â&Æö÷&6²%Òç6öÖR‚†b’ÓâÆ÷vW"æ–æ6ÇVFW2†b’“°¢Ð¢gVæ7F–öâæWuV–B‚’°¢&WGW&âvÆö&ÅF†—2æ7'—Fòç&æFöÕUT”B‚’ç&WÆ6TÆÂ‚"Ò"Â""“°¢Ð¢gVæ7F–öâ&WÇ•V–G2‡&WÇ’’°¢6öç7B&÷w2Ò'&’æ—4'&’‡&WÇ’’ò&WÇ’¢&WÇ’ò·&WÇ•Ò¢µÓ°¢&WGW&â&÷w2æÖ‚‡"’Óâ#òçV–B’æf–ÇFW"‚‡R’ÓâG—VöbRÓÓÒ'7G&–ær"bbRÓÒ""“°¢Ð ¢òò7&2öÖöFVÂ÷6W76–öç2çG0¢gVæ7F–öâæ÷&ÖÆ—¦U6¶vUV–B‡V–B’°¢&WGW&âG—VöbV–BÓÓÒ'7G&–ær"òV–Bç&WÆ6TÆÂ‚"Ò"Â""’çFôÆ÷vW$66R‚’¢"#°¢Ð¢f"äõõ4U54”ôåõT”BÒ##°¢gVæ7F–öâæWu6W76–öåV–B‚’°¢6öç7BWV–BÒvÆö&ÅF†—2æ7'—Fóòç&æFöÕUT”Còâ‚’óò'‡‡‡‡‡‡‡‚×‡‡‡‚ÓG‡‡‚×—‡‡‚×‡‡‡‡‡‡‡‡‡‡‡‚"ç&WÆ6R‚õ·‡•ÒörÂ†2’Óâ°¢6öç7B"ÒÖF‚ç&æFöÒ‚’¢bÂ°¢&WGW&â†2ÓÓÒ'‚"ò"¢"b2Â‚’çFõ7G&–ærƒb“°¢Ò“°¢&WGW&âWV–Bç&WÆ6TÆÂ‚"Ò"Â""“°¢Ð¢f"ÄTt5•ô•DTÕ5ôÔTÔ$U%2Ò²&'”–B"Â&ÖVÖ&W""Â&öä6†ævR"Â&öäç”6†ævR"Â&ÆöB"Â'&VÆöB"Â'vF6‚"Â&ÖVÖ&W'5&VG’%Ó°¢f"6W76–öç2Ò6Æ72W‡FVæG2æöFR°¢ò¢¢F†R÷Vâ6W76–öç2r6öÆÆV7F–öââ¢ð¢Æ—7C°¢ò¢¢´Æ–æ²—FV×7Òf÷"F†RÆ—7B—Bv2ÖFRg&öÒÂ6òF†R'&’7F—2F†R6ÖRVçF–ÂF†RÆ—7B6†ævW2â¢ð¢—FV×466†S°¢ò¢ ¢¢V–BöbF†Rfö7W6VB6W76–öâÂw&—F&ÆS²çVÆÆv†Vâæò6W76–öâ—2÷Vâ„ÅTä&W÷'G23 ¢¢¦W&÷2F†VâÂf7B#CR’à¢¢ð¢fö7W6VEV–C°¢ò¢¢F†Rfö7W6VB6W76–öâö&¦V7BÂv†Vâ—B—2ÖöærF†R÷VâöæW2â¢ð¢fö7W6VC°¢&VG•&öÖ—6S°¢ò¢¢G'VRöæ6R´Æ–æ²&VG—Ò†2&W6öÇfVC¢&Vf÷&R—BÂF†RÆ—7BæBfö7W2&Ræ÷B&VB–WBâ¢ð¢—5&VG’ÒfÇ6S°¢v&æVDæ÷E&VG’ÒfÇ6S°¢ò¢¢–çFW&æÂ¢ð¢6öç7G'V7F÷"†6Æ–VçB’°¢7WW"†6Æ–VçBÂ"÷6W76–öç2"“°¢F†—2æÆ—7BÒæWr6öÆÆV7F–öâ†6Æ–VçBÂ"÷6W76–öç2"Â…÷F‚ÂV–B’ÓâæWr6W76–öâ†6Æ–VçBÂV–B’Â²ÆWfVÇ3¢Â6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ“°¢6öç7B&tfö7W2ÒF†—2çw&—F&ÆU&÷‚&fö7W6VE÷6W76–öâ"“°¢F†—2æfö7W6VEV–BÒw&—F&ÆR€¢FW&—fVB…·&tfö7W5ÒÂ‚’Óâ&tfö7W2çfÇVRÓÓÒäõõ4U54”ôåõT”BòçVÆÂ¢&tfö7W2çfÇVR’À¢‡V–B’Óâ&tfö7W2ç6WB‡V–B¢“°¢F†—2æfö7W6VBÒFW&—fVB…·F†—2æfö7W6VEV–BÂF†—2æÆ—7EÒÂ‚’Óâ°¢6öç7BV–BÒF†—2æfö7W6VEV–BçfÇVS°¢&WGW&âV–BòF†—2æÆ—7Bæ'”–B‡V–B’¢fö–B°¢Ò“°¢Ð¢ò¢ ¢¢F†R÷Vâ6W76–öç2Â–âÅTäw2÷&FW"â&VBgFW"´Æ–æ²&VG—Òà¢ ¢¢W†×ÆP¢¢ÇVæç6W76–öç2æ—FV×2æÖ‚‡2’Óâ2ææÖRçfÇVR“°¢¢ð¢vWB—FV×2‚’°¢6öç7Bg&öÒÒF†—2æÆ—7Bæ—FV×3°¢–b‡F†—2æ—FV×466†Sòæg&öÒÓÓÒg&öÒ’&WGW&âF†—2æ—FV×466†Ræ—FV×3°¢6öç7B—FV×2Ò²ââæg&öÕÓ°¢6öç7BÆ—7BÒF†—2æÆ—7C°¢6öç7BW‡G&Ò°¢—FV×3¢²vWC¢‚’ÓâÆ—7Bæ—FV×2ÒÀ¢fÇVS¢²vWC¢‚’ÓâÆ—7Bæ—FV×2Ð¢Ó°¢f÷"†6öç7BæÖRöbÄTt5•ô•DTÕ5ôÔTÔ$U%2’°¢6öç7BfâÒÆ—7E¶æÖUÓ°¢W‡G&¶æÖUÒÒ²fÇVS¢‚ââæ&w2’ÓâfâæÇ’†Æ—7BÂ&w2’Ó°¢Ð¢ö&¦V7BæFVf–æU&÷W'F–W2†—FV×2ÂW‡G&“°¢ö&¦V7Bæg&VW¦R†—FV×2“°¢6öç7B&W7VÇBÒ—FV×3°¢F†—2æ—FV×466†RÒ²g&öÒÂ—FV×3¢&W7VÇBÓ°¢&WGW&â&W7VÇC°¢Ð¢ò¢¢F†R÷Vâ6W76–öç2Â2´Æ–æ²—FV×7Ó¢v†BÖ¶W2ÇVæç6W76–öç6ÇVæäÆ—7Fâ¢ð¢vWBfÇVR‚’°¢&WGW&âF†—2æÆ—7Bæ—FV×3°¢Ð¢ò¢ ¢¢F†R÷Vâ6W76–öâv—F‚V–B–FÂ÷"VæFVf–æVFà¢ ¢¢W†×ÆP¢¢6öç7B2ÒÇVæç6W76–öç2æ'”–B‡V–B“°¢¢ð¢'”–B†–B’°¢&WGW&âF†—2æÆ—7Bæ'”–B†–B“°¢Ð¢ò¢¢F†R6W76–öâf÷"V–B–FÂÖFRæ÷r–bÅTä†2æ÷BÆ—7FVB—B–WB‡6VR6öÆÆV7F–öâæÖVÖ&W&’â¢ð¢ÖVÖ&W"†–B’°¢&WGW&âF†—2æÆ—7BæÖVÖ&W"†–B“°¢Ð¢ò¢ ¢¢6ÆÆVBv†Vâ6W76–öâ÷Vç2÷"6Æ÷6W2à¢ ¢¢W†×ÆP¢¢ÇVæç6W76–öç2æöä6†ævR‚‚’Óâ&VæFW"†ÇVæç6W76–öç2æ—FV×2’“°¢¢ð¢öä6†ævR†Æ—7FVæW"’°¢&WGW&âF†—2æÆ—7Bæöä6†ævR†Æ—7FVæW"“°¢Ð¢ò¢ ¢¢6ÆÆVBv†Vâ6W76–öâ÷Vç2÷"6Æ÷6W2Â÷"v†Vâç’öbF†RæÖVB&÷2öbâ÷Vâ6W76–öà¢¢6†ævW2‡6VR6öÆÆV7F–öâæöäç”6†ævV’à¢ ¢¢W†×ÆP¢¢ÇVæç6W76–öç2æöäç”6†ævR‚‚’Óâ&VæFW"†ÇVæç6W76–öç2æ—FV×2’Â²&÷3¢²væÖRuÒÒ“°¢¢ð¢öäç”6†ævR†Æ—7FVæW"Â÷F–öç2Ò·Ò’°¢&WGW&âF†—2æÆ—7Bæöäç”6†ævR†Æ—7FVæW"Â÷F–öç2“°¢Ð¢ò¢¢&W6öÇfW2öæ6RWfW'’÷Vâ6W76–öâw2÷vâ&÷W'F–W2†fR&VVâ&VBâ¢ð¢ÖVÖ&W'5&VG’‚’°¢&WGW&âF†—2æÆ—7BæÖVÖ&W'5&VG’‚“°¢Ð¢ò¢¢&VBF†RÆ—7Böb÷Vâ6W76–öç2v–âÂ–væ÷&–ærv†B´Æ–æ²&VG—Ò&VBâ¢ð¢&VÆöDÆ—7B‚’°¢&WGW&âF†—2æÆ—7Bç&VÆöB‚“°¢Ð¢ò¢ ¢¢7V'67&–&RFò÷6W76–öç6æBÆöBF†RÆ—7BÂv—F‚V6‚÷Vâ6W76–öâw2÷vâ&÷W'F–W0¢¢†æÖRÂ6W76–öå6¶vUV–FÂÆöFVF’'WBæ÷B—G26öçFVçG2â–FV×÷FVçBâ6W76–öâ÷VæV@¢¢ÆFW"†2—G2&÷W'F–W2&VB2—BV'2†v—BÇVæç6WGFÆVB‚–v—G2f÷"F†B’à¢¢ð¢&VG’‚’°¢–b‚F†—2ç&VG•&öÖ—6R’°¢6öç7BvF6‚ÒF†—2æ6Æ–VçBç7F÷&RçvF6‚‚"÷6W76–öç2"Â²ÆöC¢²fÆGfÇVS¢G'VRÂ6öÖÖæG3¢fÇ6RÒÒ“°¢6öç7B&VG’ÒvF6‚ç&VG’çF†Vâ†7–æ2‚’Óâ°¢F†—2æÆ—7Bç&Vg&W6‚‚“°¢v—B&öÖ—6RæÆÂ‡F†—2æÆ—7Bæ—FV×2æÖ‚‡2’ÓâF†—2ç&VD†VFW"‡2’’“°¢F†—2æÆ—7Bæöä6†ævR‚‚’Óâ°¢f÷"†6öç7B2öbF†—2æÆ—7Bæ—FV×2’fö–BF†—2ç&VD†VFW"‡2“°¢F†—2ç&Vg&W6„fö7W2‚“°¢Ò“°¢F†—2æ—5&VG’ÒG'VS°¢Ò“°¢F†—2ç&VG•&öÖ—6RÒf÷&vWDöäf–ÇW&R‡&VG’Â†f–ÆVB’Óâ°¢–b‡F†—2ç&VG•&öÖ—6RÓÒf–ÆVB’&WGW&ã°¢vF6‚ç&VÆV6R‚“°¢F†—2ç&VG•&öÖ—6RÒfö–B°¢Ò“°¢Ð¢&WGW&âF†—2ç&VG•&öÖ—6S°¢Ð¢ò¢ ¢¢ÅTäFöW2æ÷BW6‚fö7W6VE÷6W76–öæv†Vâ6W76–öâ—2ÆöFVB÷fW"F†Rfö7W6VBöæR†f7@¢¢#CR’Â6òfö7W6VEV–Fv÷VÆB¶VWæÖ–ærF†R6Æ÷6VB6W76–öâæBfö7W6VFv÷VÆB&V@¢¢VæFVf–æVFâv†VâF†RÆ—7B6†ævW2æBfö7W6VEV–F—2æ÷B–â—BÂ&VB—Bv–âà¢¢ð¢&Vg&W6„fö7W2‚’°¢6öç7BV–BÒF†—2æfö7W6VEV–BçfÇVS°¢–b‚V–BÇÂF†—2æÆ—7Bæ'”–B‡V–B’’&WGW&ã°¢fö–BF†—2æ6Æ–VçBç7F÷&RæÆöB†G·F†—2çF‡Òöfö7W6VE÷6W76–öæ’æ6F6‚‚‚’Óâfö–B“°¢Ð¢†VFW'2Òò¢õõU$Uõò¢òæWrvVµ6WB‚“°¢ò¢¢&VB6W76–öâw2÷vâ&÷W'F–W2öæ6RÂ6ò6W76–öå6¶vUV–F—2¶æ÷vâv—F†÷WB&VG’‚–â¢ð¢&VD†VFW"‡6W76–öâ’°¢–b‡F†—2æ†VFW'2æ†2‡6W76–öâ’ÇÂ6W76–öâç6W76–öå6¶vUV–BçfÇVRÓÒfö–B’&WGW&â&öÖ—6Rç&W6öÇfR‚“°¢F†—2æ†VFW'2æFB‡6W76–öâ“°¢&WGW&âF†—2æ6Æ–VçBç7F÷&RæÆöB‡6W76–öâçF‚Â²6†–ÆG&Vã¢fÇ6RÂ6öÖÖæG3¢fÇ6RÂfÆGfÇVS¢G'VRÒ’çF†Vâ€¢‚’Óâfö–BÀ¢‚’Óâ°¢F†—2æ†VFW'2æFVÆWFR‡6W76–öâ“°¢Ð¢“°¢Ð¢ò¢ ¢¢F†R÷Vâ6W76–öâv†÷6R6¶vR—26¶vUV–FÂ÷"VæFVf–æVFâF6†W2æB66R&P¢¢–væ÷&VBÂ6òV–Bg&öÒv÷&·76Rç&V6VçB‚–÷"VW'’‚–ÖF6†W2†÷vWfW"—Bv2w&—GFVâà¢¢6ÆÂgFW"&VG’‚–à¢ ¢¢W†×ÆP¢¢v—BÇVæç6W76–öç2ç&VG’‚“°¢¢6öç7B÷VâÒÇVæç6W76–öç2æ'•6¶vUV–B‡&÷rçV–B“°¢¢–b†÷Vâ’v—BÇVæç6W76–öç2æfö7W6VEV–Bç6WB†÷VâçV–B“°¢¢VÇ6Rv—BÇVæç6W76–öç2æ÷Vâ‡&÷rçV–B“°¢¢ð¢'•6¶vUV–B‡6¶vUV–B’°¢6öç7BvçBÒæ÷&ÖÆ—¦U6¶vUV–B‡6¶vUV–B“°¢–b‚vçB’&WGW&âfö–B°¢&WGW&âF†—2æÆ—7Bæ—FV×2æf–æB‚‡2’Óâæ÷&ÖÆ—¦U6¶vUV–B‡2ç6W76–öå6¶vUV–BçfÇVR’ÓÓÒvçB“°¢Ð¢ò¢ ¢¢7v—F6‚FòF†R6W76–öâöb6¶vR–b—B—2÷VâÂVÇ6R÷Vâ—C¢F†R&÷VâF†—2"öb¢¢&V6VçB×6W76–öç2Æ—7Bà¢ ¢¢W†×ÆP¢¢&÷ræöæ6Æ–6²Ò‚’Óâfö–BÇVæç6W76–öç2æ÷Vä÷$fö7W2†VçG'’çV–B“°¢¢ð¢7–æ2÷Vä÷$fö7W2‡6¶vUV–BÂF–ÖV÷WD×2’°¢v—BF†—2ç&VG’‚“°¢6öç7B÷Vã"ÒF†—2æ'•6¶vUV–B‡6¶vUV–B“°¢–b‚÷Vã"’&WGW&âF†—2æ÷Vâ‡6¶vUV–BÂF–ÖV÷WD×2“°¢–b‡F†—2æfö7W6VEV–BçfÇVRÓÒ÷Vã"çV–B’v—BF†—2æfö7W6VEV–Bç6WB†÷Vã"çV–B“°¢&WGW&â÷Vã#°¢Ð¢ò¢ ¢¢F†Rfö7W6VB6W76–öâ÷"Âf–Æ–ærF†BÂF†Rf—'7B÷VâöæS²VæFVf–æVFv†Vâæò6W76–öâ—0¢¢÷Vââ6ÆÂ—BgFW"v—BÇVæç6W76–öç2ç&VG’‚–¢&Vf÷&RF†BF†RÆ—7B—2æ÷B&VBÂ6ò—@¢¢&VG2VæFVf–æVFWfVâv—F‚6W76–öâ÷VâÂæBv&ç2öæ6RF‡&÷Vv‚6öææV7B‚–w2Æövâfö7W6VF ¢¢æB—FV×6&VBV×G’&Vf÷&R&VG’‚–FöòÂv—F†÷WBv&æ–ærâv—BÇVæç6W76–öâ‚– ¢¢FöW2&÷F‚7FW2æB&V¦V7G2v—F‚ÇVæäæõ6W76–öä÷Væv†VâæöæR—2÷Vâà¢ ¢¢W†×ÆP¢¢v—BÇVæç6W76–öç2ç&VG’‚“°¢¢6öç7B6W76–öâÒÇVæç6W76–öç2æ7W'&VçB‚“°¢¢–b‚6W76–öâ’6öç6öÆRæÆör‚væò6W76–öâ÷Vâr“°¢¢ð¢7W'&VçB‚’°¢6öç7B6W76–öâÒF†—2æfö7W6VBçfÇVRóòF†—2æÆ—7Bæ—FV×5³Ó°¢–b‚6W76–öâbbF†—2æ—5&VG’bbF†—2çv&æVDæ÷E&VG’’°¢F†—2çv&æVDæ÷E&VG’ÒG'VS°¢F†—2æ6Æ–VçBæÆör‚'v&â"Â&ÇVæç6W76–öç2æ7W'&VçB‚’v26ÆÆVB&Vf÷&RÇVæç6W76–öç2ç&VG’‚’&W6öÇfVBÂ6ò—B&VG2VæFVf–æVBWfVâ–b6W76–öâ—2÷Vââ6ÆÂv—BÇVæç6W76–öç2ç&VG’‚’f—'7BÂ÷"W6Rv—BÇVæç6W76–öâ‚’â"“°¢Ð¢&WGW&â6W76–öã°¢Ð¢ò¢ ¢¢7&VFRæWr6W76–öâÂÆöB—BæBv—BVçF–ÂF†RVæv–æR&W÷'G2—BÆöFVBà¢ ¢¢W†×ÆP¢¢6öç7B2Òv—BÇVæç6W76–öç2æ7&VFR‡²æÖS¢tFVÖòrÒ“°¢ ¢¢òòâFBöâw2÷vâ6W76–öâÂf÷VæBv–â'’f—†VB6¶vRV–B†f7B#3r“ ¢¢6öç7B6W76–öå6¶vUV–BÒsvC63c–S&#†F3cVSFc#–3&CS6rs°¢¢6öç7B&÷rÒ†v—BÇVæçv÷&·76RçVW'’‚’’æf–æB‚‡"’Óâ"çV–BÓÓÒ6W76–öå6¶vUV–B“°¢¢6öç7B÷vâÒ&÷sòæöæÆ–æP¢¢òv—BÇVæç6W76–öç2æ÷Vâ‡6W76–öå6¶vUV–B¢¢¢v—BÇVæç6W76–öç2æ7&VFR‡²æÖS¢t×’FBöârÂ6W76–öå6¶vUV–BÒ“°¢¢ð¢7–æ27&VFR†÷F–öç2’°¢6öç7B–ÆöBÒ²æÖS¢÷F–öç2ææÖRÓ°¢–b†÷F–öç2æF—&V7F÷'•F‚ÓÒfö–B’–ÆöE²&F—&V7F÷'•÷F‚%ÒÒ÷F–öç2æF—&V7F÷'•Fƒ°¢–b†÷F–öç2ç6W76–öå6¶vUV–BÓÒfö–B’–ÆöE²'6W76–öå÷6¶vU÷V–B%ÒÒ÷F–öç2ç6W76–öå6¶vUV–Bç&WÆ6TÆÂ‚"Ò"Â""“°¢–b†÷F–öç2ç6W76–öåG—RÓÒfö–B’–ÆöE²'6W76–öå÷G—R%ÒÒ÷F–öç2ç6W76–öåG—S°¢–b†÷F–öç2ç7FæFÆöæT–BÓÒfö–B’–ÆöE²'7FæFÆöæUö–B%ÒÒ÷F–öç2ç7FæFÆöæT–C°¢6öç7B&WÇ’Òv—BF†—2ç÷7B‚&æWu÷6W76–öâ"Â–ÆöB“°¢6öç7BV–BÒ&WÇ“òç6W76–öå÷V–C°¢–b‚V–B’F‡&÷ræWrW'&÷"‚&æWu÷6W76–öâF–Bæ÷B&WGW&â6W76–öå÷V–B"“°¢&WGW&âF†—2æÆöE6W76–öâ‡V–BÂ÷F–öç2çF–ÖV÷WD×2“°¢Ð¢ò¢ ¢¢†–FFVâFVÆWFR6W76–öâ6¶vS¢ÅTä6Æ÷6W2—G2÷Vâ6W76–öç2ÂÖ÷fW2—G2föÆFW"FòF†P¢¢G&6‚æBG&÷2—Bg&öÒF†Rv÷&·76R†f7B#s‚’âÅTä&VgW6W2öæRF†B—2Æ––ærà¢ ¢¢W†×ÆP¢¢v—BÇVæç6W76–öç2æFVÆWFU6¶vR‚svC63c–S&#†F3cVSFc#–3&CS6rr“°¢¢ð¢7–æ2FVÆWFU6¶vR‡6W76–öå6¶vUV–B’°¢v—BF†—2ç÷7B‚&FVÆWFU÷6W76–öâ"Â²6W76–öå÷6¶vU÷V–C¢6W76–öå6¶vUV–Bç&WÆ6TÆÂ‚"Ò"Â""’Ò“°¢Ð¢ò¢¢÷VââW†—7F–ær6W76–öâ6¶vR'’—G2V–B‡6VR÷v÷&·76R÷6W76–öç6’â¢ð¢7–æ2÷Vâ‡6W76–öå6¶vUV–BÂF–ÖV÷WD×2’°¢6öç7B&WÇ’Òv—BF†—2ç÷7B‚&÷Vå÷6W76–öâ"Â²6W76–öå÷6¶vU÷V–C¢6W76–öå6¶vUV–Bç&WÆ6TÆÂ‚"Ò"Â""’Ò“°¢6öç7BV–BÒ&WÇ“òç6W76–öå÷V–C°¢–b‚V–B’F‡&÷ræWrW'&÷"‚&÷Vå÷6W76–öâF–Bæ÷B&WGW&â6W76–öå÷V–B"“°¢&WGW&âF†—2æÆöE6W76–öâ‡V–BÂF–ÖV÷WD×2“°¢Ð¢ò¢ ¢¢7&VFR6W76–öâ6÷–VBg&öÒ6W76–öâFV×ÆFR‡6VRv÷&·76RçFV×ÆFW2‚–’ÂÆöB—@¢¢æBv—BVçF–ÂF†RVæv–æR&W÷'G2—BÆöFVBâF†RæWr6W76–öâ—2—G2÷vâ6¶vS²F†P¢¢FV×ÆFR—2æWfW"6†ævVBà¢ ¢¢W†×ÆP¢¢6öç7B·FV×ÆFUÒÒv—BÇVæçv÷&·76RçFV×ÆFW2‚“°¢¢6öç7B6W76–öâÒv—BÇVæç6W76–öç2æ7&VFTg&öÕFV×ÆFR‡²FV×ÆFU6¶vUV–C¢FV×ÆFRçV–BÂæÖS¢t×’6öærrÒ“°¢¢6W76–öâç6W76–öå6¶vUV–BçfÇVS²òòF†R6÷’w2÷vâ6¶vRÂFò&V÷VâÆFW"v—F‚6W76–öç2æ÷Vâ‚¢¢ð¢7–æ27&VFTg&öÕFV×ÆFR†÷F–öç2’°¢6öç7BFV×ÆFUV–BÒ÷F–öç2çFV×ÆFU6¶vUV–Bç&WÆ6TÆÂ‚"Ò"Â""“°¢–b‚FV×ÆFUV–B’F‡&÷ræWrW'&÷"‚&7&VFTg&öÕFV×ÆFRæVVG2FV×ÆFU6¶vUV–B"“°¢6öç7B–ÆöBÒ²æÖS¢÷F–öç2ææÖRÂ6W76–öå÷V–C¢æWu6W76–öåV–B‚’Â6W76–öå÷6¶vU÷V–C¢FV×ÆFUV–BÂ&VEööæÇ“¢fÇ6RÓ°¢–b†÷F–öç2æF—&V7F÷'•F‚ÓÒfö–B’–ÆöE²'F‚%ÒÒ÷F–öç2æF—&V7F÷'•Fƒ°¢6öç7B&WÇ’Òv—BF†—2ç÷7B‚&æWu÷6W76–öåög&öÕ÷FV×ÆFR"Â–ÆöB“°¢&WGW&âF†—2æÆöE6W76–öâ‡&WÇ“òç6W76–öå÷V–BÇÂ–ÆöE²'6W76–öå÷V–B%ÒÂ÷F–öç2çF–ÖV÷WD×2“°¢Ð¢ò¢¢6Æ÷6R6W76–öâ'’V–Bâ¢ð¢6Æ÷6R‡V–B’°¢&WGW&âF†—2ç÷7B‚&6Æ÷6U÷6W76–öâ"Â²6W76–öå÷V–C¢V–BÒ“°¢Ð¢ò¢¢ÆöE÷6W76–öæF†Vâv—Bf÷"÷6W76–öç2óÇV–CâöÆöFVFFò&V6öÖRG'VR†f7BR’â¢ð¢7–æ2ÆöE6W76–öâ‡V–BÂF–ÖV÷WD×2ÒVS2’°¢v—BF†—2ç÷7B‚&ÆöE÷6W76–öâ"Â²6W76–öå÷V–C¢V–BÒ“°¢v—BF†—2ç&VG’‚“°¢v—BF†—2æ6Æ–VçBç7F÷&RæÆöB‚"÷6W76–öç2"Â²fÆGfÇVS¢G'VRÂ6öÖÖæG3¢fÇ6RÒ“°¢6öç7B6W76–öâÒF†—2æÆ—7Bæ'”–B‡V–B’óòæWr6W76–öâ‡F†—2æ6Æ–VçBÂV–B“°¢v—B6W76–öâç&VG’‚“°¢–b‡6W76–öâæÆöFVBçfÇVRÓÒG'VR’°¢v—BæWr&öÖ—6R‚‡&W6öÇfRÂ&V¦V7B’Óâ°¢6öç7BF–ÖW"Ò6WEF–ÖV÷WB‚‚’Óâ°¢Vç7V"‚“°¢&V¦V7B†æWr&WVW7EF–ÖV÷WB‚&ÆöE÷6W76–öâ"Â6W76–öâçF‚ÂF–ÖV÷WD×2’“°¢ÒÂF–ÖV÷WD×2“°¢6öç7BVç7V"Ò6W76–öâæÆöFVBæöä6†ævR‚‚’Óâ°¢–b‡6W76–öâæÆöFVBçfÇVRÓÓÒG'VR’°¢6ÆV%F–ÖV÷WB‡F–ÖW"“°¢Vç7V"‚“°¢&W6öÇfR‚“°¢Ð¢Ò“°¢fö–BF†—2æ6Æ–VçBç7F÷&RæÆöB†G·6W76–öâçF‡ÒöÆöFVF’æ6F6‚‚‚’Óâfö–B“°¢Ò“°¢Ð¢&WGW&â6W76–öã°¢Ð¢Ó° ¢òò7&2öÖöFVÂöv–âçG0¢gVæ7F–öâv–åFôF"†v–â’°¢–b‚†v–ââ’’&WGW&âÔ–æf–æ—G“°¢&WGW&â#¢ÖF‚æÆös†v–â“°¢Ð¢f"äTuô”äd”ä•E•ôD"ÒÓCC°¢gVæ7F–öâF%Fôv–â†F"’°¢&WGW&âF"ÃÒäTuô”äd”ä•E•ôD"ò¢ÖF‚ç÷rƒÂF"ò#“°¢Ð ¢òò7&2öÖöFVÂö–ç6W'B×6Æ÷G2çG0¢f"”å4U%EôÄ”5õ$Td•‚Ò&Æ–2â#°¢f"äÔTEõ4ÄõE2Ò°¢–ç7G'VÖVçC¢&–ç7G'VÖVçB"À¢FS¢'FR"À¢'W5ö–çWC¢&'W5ö–çWB"À¢6öç6öÆS¢&6öç6öÆR"À¢6†ææVÅ÷7G&—¢&6öç6öÆR"À¢&W6W'fVEó¢'&W6W'fVEó"À¢6–FV6†–åöf–ÇFW#¢'6–FV6†–åöf–ÇFW""À¢'W5ö6ö×&W76÷#¢&'W5ö6ö×&W76÷""À¢&öVF—F÷%÷&VæFW&W#¢&&öVF—F÷%÷&VæFW&W" ¢Ó°¢f"”äDU„TEõ4ÄõBÒõâ†VffV7GÆÖ–F—Ç&V6÷&Eög‚•ò…ÆB²’Bó°¢f"Ô…ô”äDU‚Ò²VffV7C¢cBÂÖ–F“¢cBÂ&V6÷&Eögƒ¢RÓ°¢gVæ7F–öâ'6U6Æ÷B†æÖR’°¢–b„ö&¦V7Bç&÷F÷G—Ræ†4÷vå&÷W'G’æ6ÆÂ„äÔTEõ4ÄõE2ÂæÖR’’&WGW&âäÔTEõ4ÄõE5¶æÖUÓ°¢6öç7BÒÒ”äDU„TEõ4ÄõBæW†V2†æÖR“°¢–b‚Ò’&WGW&âfö–B°¢&WGW&âçVÖ&W"†Õ³%Ò’ÃÒ„Ô…ô”äDU…¶Õ³ÕÒóòÓ’òæÖR¢fö–B°¢Ð¢gVæ7F–öâ—5&V6÷&Dg…6Æ÷B‡6Æ÷B’°¢&WGW&âõç&V6÷&Eög…õÆB²BòçFW7B‡6Æ÷B“°¢Ð¢gVæ7F–öâ—4–ç6W'DÆ–5ÇVv–ä–B‡ÇVv–ä–B’°¢&WGW&â–ç6W'E6Æ÷Df÷$Æ–2‡ÇVv–ä–B’ÓÒfö–B°¢Ð¢gVæ7F–öâ–ç6W'E6Æ÷Df÷$Æ–2‡ÇVv–ä–B’°¢–b‚ÇVv–ä–Bç7F'G5v—F‚„”å4U%EôÄ”5õ$Td•‚’’&WGW&âfö–B°¢&WGW&â'6U6Æ÷B‡ÇVv–ä–Bç6Æ–6R„”å4U%EôÄ”5õ$Td•‚æÆVæwF‚’“°¢Ð¢f"ÅTäô4„ääTÅõÅTt”åô”BÒ'VVF–õöÇVæö6†ææVÂ#°¢f"ÅTäôU…DTå4”ôåõÅTt”åô”E2Ò°¢'VVF–õöæWfUö6öç6öÆR"À¢'VVF–õö•÷7VÖÖ–ær"À¢'VVF–õö•÷f—6–öåöW‡B"À¢'VVF–õ÷GV&Uö6†ææVÅ÷7G&—öW‡B"À¢'VVF–õö•ó#SöW‡B"À¢'VVF–õö×W…öG%ó%öW‡B"À¢%TB’&V×"À¢'VVF–õö6Ö'&–FvUöW‡B"À¢'VVF–õ÷&†V"À¢'VVF–õö†&Gv&Uö–ç6W'B"À¢ÅTäô4„ääTÅõÅTt”åô”@¢Ó°¢gVæ7F–öâ—4ÇVæW‡FVç6–öåÇVv–ä–B‡ÇVv–ä–B’°¢&WGW&âÅTäôU…DTå4”ôåõÅTt”åô”E2æ–æ6ÇVFW2‡ÇVv–ä–B“°¢Ð¢gVæ7F–öâÇVv–äf÷&ÖB‡ÇVv–ä–B’°¢–b‡ÇVv–ä–Bæ–æ6ÇVFW2‚"çg7Bâ"’’&WGW&â'g7B#°¢–b‡ÇVv–ä–Bæ–æ6ÇVFW2‚"çg7C2â"’’&WGW&â'g7C2#°¢–b‡ÇVv–ä–Bæ–æ6ÇVFW2‚"æRâ"’’&WGW&â&R#°¢–b‡ÇVv–ä–Bç7F'G5v—F‚‚&6Æ÷VC¢"’’&WGW&â&6Æ÷VB#°¢–b‡ÇVv–ä–Bç7F'G5v—F‚‚&Æö6ÆÖÃ¢"’’&WGW&â&Æö6ÆÖÂ#°¢–b‡ÇVv–ä–Bç7F'G5v—F‚‚%TB"’’&WGW&â'VC"#°¢&WGW&â'VG‚#°¢Ð ¢òò7&2öÖöFVÂ÷fÇVRÖÆ—7G2çG0¢f"E$4µõE•U2Ò²&VF–ò"Â&–ç7G'VÖVçB"Â&Ö–F•öÖG&—‚"Â&'W2"Â&6Æ–6²"Â&6÷VçEö–â"Â&×VÇF•ö÷WGWB"Â'f–FVò%Ó°¢gVæ7F–öâ'6UG&6µG—R‡fÇVR’°¢&WGW&âE$4µõE•U2æ–æ6ÇVFW2‡fÇVR’òfÇVR¢fö–B°¢Ð¢f"Ô…ô5TUô%U4U2ÒcC°¢f"%U5õE•U2Ò²&Ö7FW""Â&W‚"Â&–çWB"Â'FÆ¶&6²"Â&Æö÷&6²"Â&†VG†öæR%Ó°¢gVæ7F–öâ'6T'W5G—R‡fÇVR’°¢–b„%U5õE•U2æ–æ6ÇVFW2‡fÇVR’’&WGW&âfÇVS°¢–b‡G—VöbfÇVRÓÒ'7G&–ær"’&WGW&âfö–B°¢6öç7BÒÒõæ7VUòƒÅ³Ó•ÕÆB¢’BòæW†V2‡fÇVR“°¢&WGW&âÒbbçVÖ&W"†Õ³Ò’ÂÔ…ô5TUô%U4U2òfÇVR¢fö–B°¢Ð¢f"dôÄDU%ôÔôDU2Ò²&æöæR"Â'7VÖÖ–ær"Â&6öçF–æW"%Ó°¢gVæ7F–öâ'6TföÆFW$ÖöFR‡fÇVR’°¢&WGW&âdôÄDU%ôÔôDU2æ–æ6ÇVFW2‡fÇVR’òfÇVR¢fö–B°¢Ð¢f"5DTÕôdõ$ÔE2Ò²&Ööæò"Â'7FW&Vò"Â#%ó"Â&Æ7""Â&Æ7'2"Â'VB"Â#Uó"Â#eó"Â#uó"Â#UóóB"Â#uóóB"Â#•óób%Ó°¢gVæ7F–öâ'6U7FVÔf÷&ÖB‡fÇVR’°¢&WGW&â5DTÕôdõ$ÔE2æ–æ6ÇVFW2‡fÇVR’òfÇVR¢fö–B°¢Ð¢f"4U54”ôåõE•U3"Ò²&FVfVÇB"Â&×VÇF’"Â&†—7F÷'’"Â'FV×ÆFR"Â'G&6µ÷&W6WB"Â&FWf–6UöÖ—†W""Â'föÇB"Â'7FæFÆöæR%Ó°¢gVæ7F–öâ'6U6W76–öåG—R‡fÇVR’°¢–b‡G—VöbfÇVRÓÓÒ&çVÖ&W""’&WGW&âçVÖ&W"æ—4–çFVvW"‡fÇVR’ò4U54”ôåõE•U3%·fÇVUÒ¢fö–B°¢&WGW&â4U54”ôåõE•U3"æ–æ6ÇVFW2‡fÇVR’òfÇVR¢fö–B°¢Ð¢f"„”DDTåõ4U54”ôåõE•U2Ò²&†—7F÷'’"Â'G&6µ÷&W6WB%Ó°¢gVæ7F–öâ—4†–FFVå6W76–öåG—R‡fÇVR’°¢6öç7BG—RÒ'6U6W76–öåG—R‡fÇVR“°¢&WGW&âG—RÓÒfö–Bbb„”DDTåõ4U54”ôåõE•U2æ–æ6ÇVFW2‡G—R“°¢Ð¢gVæ7F–öâ'6T6öçG&öÅG—R‡fÇVR’°¢&WGW&â4ôåE$ôÅõE•U2æ–æ6ÇVFW2‡fÇVR’òfÇVR¢fö–B°¢Ð ¢òò7&2öÖöFVÂöW'&÷"Ö6öFW2çG0¢f"W'&÷$6öFW2Ò°¢òòÅTäw2TæWB6W'fW ¢ò¢¢&÷W'G’æÖRF†RæöFRFöW2æ÷B†fRâ¢ð¢”ådÄ”Eõ$õU%E“¢'V7'bæ–çfÆ–E÷&÷W'G’"À¢ò¢¢fÇVRF†R6öÖÖæB÷"&÷W'G’&VgW6W2†âVæ¶æ÷vâV–BÂ&ævRÂ&BÖöFR’â¢ð¢”ådÄ”EõdÅTS¢'V7'bæ–çfÆ–E÷fÇVR"À¢ò¢¢æòæöFR÷"6öÖÖæBBF†RFƒ¢ögFVââöÆFW"ÅTäv—F†÷WBF†RfVGW&Râ¢ð¢”ådÄ”Eôô$¤T5C¢'V7'bæ–çfÆ–Eöö&¦V7B"À¢ò¢¢fÇVRöbF†Rw&öærG—Râ¢ð¢”ådÄ”EõE•S¢'V7'bæ–çfÆ–E÷G—R"À¢ò¢¢w&—FRFò&VBÖöæÇ’&÷W'G’â¢ð¢$TEôôäÅ“¢'V7'bç&VEööæÇ’"À¢ò¢¢6öÖÖæBÖ—76–ær&WV—&VBf–VÆBâ¢ð¢Ô•54”äuôd”TÄC¢'V7'bæÖ—76–æuöf–VÆB"À¢ò¢¢f–ÆR÷"föÆFW"6÷VÆBæ÷B&R&VB÷"w&—GFVââ¢ð¢d”ÄU5•5DTÕôU%$õ#¢'V7'bæf–ÆW7—7FVÕöW'&÷""À¢ò¢¢ÅTä—2'W7’v—F‚F†R6ÖR¶–æBöb&WVW7C²G'’v–âÆFW"â¢ð¢DôõôÔå•õ$UTU5E3¢'V7'bçFöõöÖç•÷&WVW7G2"À¢ò¢¢ÅTä—2'W7’v—F‚æ÷F†W"7FW²G'’v–ââ¢ð¢4ôeEt$Uô%U5“¢'V7'bç6ögGv&Uö'W7’"À¢ò¢¢v†BF†R&WVW7BæÖW2—2æ÷B–ç7FÆÆVB†âFBöâÂâÂÅTä—G6VÆbf÷"â&÷Vâ–âÅTä"’â¢ð¢äõEô”å5DÄÄTC¢'V7'bææ÷Eö–ç7FÆÆVB"À¢ò¢¢F†RW6W"†2æ÷BÆÆ÷vVB—B†f÷"W†×ÆRföÆFW"Æ—7Eöf–ÆW6v2æ÷Bw&çFVB’â¢ð¢äõEõU$Ô•EDTC¢'V7'bææ÷E÷W&Ö—GFVB"À¢ò¢¢F†R6öÖÖæBW†—7G2'WB—2æ÷B–×ÆVÖVçFVBöâF†—2Væv–æRâ¢ð¢äõEô”ÕÄTÔTåDTC¢'V7'bææ÷Eö–×ÆVÖVçFVB"À¢ò¢¢ÅTäw26F6‚ÖÆÂâ¢ð¢DTdTÅEôU%$õ#¢'V7'bæFVfVÇEöW'&÷""À¢òòÅTäw26W76–öâVæv–æP¢ò¢¢F†R6W76–öâFF&6R&VgW6VBF†R6†ævR†f÷"W†×ÆRföÆFW%÷V–FF†B—2æ÷BföÆFW"’â¢ð¢DD$4UôU%$õ#¢&FWf–6RæFF&6UöW'&÷""À¢ò¢¢f–ÆRF†R6W76–öâæVVG26÷VÆBæ÷B&Rf÷VæB÷"&VBâ¢ð¢DUd”4Uôd”ÄU5•5DTÕôU%$õ#¢&FWf–6Ræf–ÆW7—7FVÕöW'&÷""À¢ò¢¢â÷WGWB76–væÖVçBæÖW2'W2F†BæòÆöævW"W†—7G2â¢ð¢Ô•54”äuô%U3¢&FWf–6RæÖ—76–æuö'W2"À¢ò¢¢â76–væÖVçBæÖW2â–çWBF†BFöW2æ÷BW†—7Bâ¢ð¢Ô•54”äuô”åUC¢&FWf–6RæÖ—76–æuö–çWB"À¢ò¢¢â76–væÖVçBæÖW2â÷WGWBF†BFöW2æ÷BW†—7Bâ¢ð¢Ô•54”äuôõUEUC¢&FWf–6RæÖ—76–æuö÷WGWB"À¢ò¢¢F†R6W76–öâ6ææ÷B&Rw&—GFVâ‡&VBÖöæÇ’’â¢ð¢4U54”ôåôäõEõu$•D$ÄS¢&FWf–6Rç6W76–öåöæ÷E÷w&—F&ÆR"À¢ò¢¢âVF—BF†BæVVG26VÆV7F–öâv2v—fVâæöæRâ¢ð¢äõõ4TÄT5D”ôã¢&FWf–6Rææõ÷6VÆV7F–öâ"À¢ò¢¢âVF—B&ævRF†B—2V×G’÷"&WfW'6VBâ¢ð¢”ådÄ”Eõ$ätS¢&FWf–6Ræ–çfÆ–E÷&ævR"À¢òòÅTäw2Ö—†W ¢ò¢¢6Æ÷Bw2ÇVv–åöW'&÷&v†Vâ—G2ÇVrÖ–â—2æ÷B–ç7FÆÆVB†ÇVæåÅTt”åôU%$õ%ôÔ•54”äv’â¢ð¢Ô•54”äuõÅTt”ã¢&Ö—†W"æÖ—76–æu÷ÇVrÖ–â"À¢òòF†R4D²w2÷vâ‡6VRF†RÇVæäW'&÷&7V&6Æ76W2¢ò¢¢æòÅTäç7vW&VC¢ÇVæäæ÷E'Vææ–ævâ¢ð¢äõEõ%Tää”äs¢&æ÷E÷'Vææ–ær"À¢ò¢¢&WVW7Bv2æ÷Bç7vW&VB–âF–ÖS¢ÇVæå&WVW7EF–ÖV÷WFâ¢ð¢D”ÔTõUC¢'F–ÖV÷WB"À¢ò¢¢F†R6öææV7F–öâG&÷VC¢ÇVæä6öææV7F–öäÆ÷7Fâ¢ð¢D•44ôääT5DTC¢&F—66öææV7FVB"À¢ò¢¢F†RVæv–æRÆ6·2F†RfVGW&S¢ÇVæåVç7W÷'FVFâ¢ð¢Tå5Uõ%DTC¢'Vç7W÷'FVB"À¢ò¢¢æò6W76–öâ—2÷Vã¢ÇVæäæõ6W76–öä÷Væâ¢ð¢äõõ4U54”ôã¢&æõ÷6W76–öâ"À¢ò¢¢F†Rö&¦V7Bw2æöFRv2&VÖ÷fVC¢ÇVæäF—7÷6VFâ¢ð¢D•5õ4TC¢&F—7÷6VB"À¢ò¢¢â&wVÖVçBF†R4D²&VgW6W2&Vf÷&R6VæF–ærç—F†–ærâ¢ð¢õUEôôeõ$ätS¢&÷WEööe÷&ævR ¢Ó° ¢òò7&2öÖöFVÂöföÆFW"×G&VRçG0¢f"–DöbÒ‡&Vb’ÓâG—Vöb&VbÓÓÒ'7G&–ær"ò&Vb¢&Vbæ–C°¢gVæ7F–öâ—4föÆFW$6†ææVÂ†2’°¢6öç7BÖöFRÒ2æföÆFW$ÖöFSòçfÇVS°¢&WGW&âÖöFRÓÓÒ'7VÖÖ–ær"ÇÂÖöFRÓÓÒ&6öçF–æW"#°¢Ð¢gVæ7F–öâ6ö×&T÷&FW"†Â"’°¢–b†ÓÓÒfö–BÇÂÓÓÒçVÆÂ’&WGW&â"ÓÓÒfö–BÇÂ"ÓÓÒçVÆÂò¢°¢–b†"ÓÓÒfö–BÇÂ"ÓÓÒçVÆÂ’&WGW&âÓ°¢&WGW&âÒ#°¢Ð¢gVæ7F–öâföÆFW%G&VR‡6÷W&6R’°¢–b†—46†ææVÄÆ—7B‡6÷W&6R’’&WGW&âæWrföÆFW%G&VR‡6÷W&6R“°¢&WGW&âæWrföÆFW%G&VR…²ââç6÷W&6RçG&6·2æ—FV×2Âââç6÷W&6Ræ'W6W2æ—FV×5Ò“°¢Ð¢gVæ7F–öâ—46†ææVÄÆ—7B‡6÷W&6R’°¢&WGW&â'&’æ—4'&’‡6÷W&6R“°¢Ð¢f"föÆFW%G&VRÒ6Æ72°¢ò¢¢WfW'’&÷rÂFWF‚f—'7C¢föÆFW"6öÖW2&–v‡B&Vf÷&R—G26öçFVçG2Â6–&Æ–æw2'’÷&FW&â¢ð¢&÷w3°¢ò¢¢F†R&÷w2BF†R6W76–öâ&ö÷BÂ–â÷&FW"ÂæöÖÆ–W2G&vâF†W&R–æ6ÇVFVBâ¢ð¢&ö÷G3°¢ò¢¢WfW'—F†–ærÖÆf÷&ÖVB&÷WBF†RÆ–æ·3²V×G’f÷"vVÆÂÖf÷&ÖVB6W76–öââ¢ð¢æöÖÆ–W3°¢'”–BÒò¢õõU$Uõò¢òæWrÖ‚“°¢6†ææVÇ2Òò¢õõU$Uõò¢òæWrÖ‚“°¢ò¢¢–çFW&æÂW6R´Æ–æ²föÆFW%G&VWÒâ¢ð¢6öç7G'V7F÷"†6†ææVÇ2’°¢6öç7BæöÖÆ–W2ÒµÓ°¢6öç7B÷&FW&VBÒµÓ°¢f÷"†6öç7B2öb6†ææVÇ2’°¢–b‡F†—2æ6†ææVÇ2æ†2†2æ–B’’°¢æöÖÆ–W2çW6‚‡²¶–æC¢&GWÆ–6FRÖ–B"Â–C¢2æ–BÒ“°¢6öçF–çVS°¢Ð¢F†—2æ6†ææVÇ2ç6WB†2æ–BÂ2“°¢÷&FW&VBçW6‚†2“°¢Ð¢6öç7B&VçDöc"Òò¢õõU$Uõò¢òæWrÖ‚“°¢f÷"†6öç7B2öb÷&FW&VB’°¢6öç7B6Æ–ÖVBÒ2æföÆFW%V–BçfÇVRóòçVÆÃ°¢ÆWB&VçBÒçVÆÃ°¢–b†6Æ–ÖVBÓÓÒ2æ–B’æöÖÆ–W2çW6‚‡²¶–æC¢'6VÆb×&VçB"Â–C¢2æ–BÂföÆFW%V–C¢6Æ–ÖVBÒ“°¢VÇ6R–b†6Æ–ÖVBÓÒçVÆÂbb6Æ–ÖVBÓÒ""’°¢6öç7BföÆFW"ÒF†—2æ6†ææVÇ2ævWB†6Æ–ÖVB“°¢–b‚föÆFW"’æöÖÆ–W2çW6‚‡²¶–æC¢&FævÆ–ær×&VçB"Â–C¢2æ–BÂföÆFW%V–C¢6Æ–ÖVBÒ“°¢VÇ6R°¢&VçBÒ6Æ–ÖVC°¢–b‚—4föÆFW$6†ææVÂ†föÆFW"’’æöÖÆ–W2çW6‚‡²¶–æC¢&æöâÖföÆFW"×&VçB"Â–C¢2æ–BÂföÆFW%V–C¢6Æ–ÖVBÒ“°¢Ð¢Ð¢&VçDöc"ç6WB†2æ–BÂ&VçB“°¢Ð¢6öç7B–çWD–æFW‚ÒæWrÖ†÷&FW&VBæÖ‚†2Â’’Óâ¶2æ–BÂ•Ò’“°¢6öç7BFöæRÒò¢õõU$Uõò¢òæWr6WB‚“°¢f÷"†6öç7B2öb÷&FW&VB’°¢6öç7BF‚ÒµÓ°¢6öç7BBÒò¢õõU$Uõò¢òæWrÖ‚“°¢ÆWB7W'&VçBÒ2æ–C°¢v†–ÆR†7W'&VçBÓÒçVÆÂbbFöæRæ†2†7W'&VçB’’°¢6öç7B6VVâÒBævWB†7W'&VçB“°¢–b‡6VVâÓÒfö–B’°¢6öç7BÆö÷ÒF‚ç6Æ–6R‡6VVâ“°¢ÆWBVçG'’ÒÆö÷³Ó°¢f÷"†6öç7B–BöbÆö÷ç6Æ–6Rƒ’’°¢6öç7B6×Ò6ö×&T÷&FW"‡F†—2æ6†ææVÇ2ævWB†–B’æ÷&FW"çfÇVRÂF†—2æ6†ææVÇ2ævWB†VçG'’’æ÷&FW"çfÇVR“°¢–b†6×ÂÇÂ6×ÓÓÒbb–çWD–æFW‚ævWB†–B’Â–çWD–æFW‚ævWB†VçG'’’’VçG'’Ò–C°¢Ð¢æöÖÆ–W2çW6‚‡²¶–æC¢&7–6ÆR"Â–C¢VçG'’ÂföÆFW%V–C¢F†—2æ6†ææVÇ2ævWB†VçG'’’æföÆFW%V–BçfÇVRóò""Ò“°¢&VçDöc"ç6WB†VçG'’ÂçVÆÂ“°¢'&V³°¢Ð¢Bç6WB†7W'&VçBÂF‚æÆVæwF‚“°¢F‚çW6‚†7W'&VçB“°¢7W'&VçBÒ&VçDöc"ævWB†7W'&VçB’óòçVÆÃ°¢Ð¢f÷"†6öç7B–BöbF‚’FöæRæFB†–B“°¢Ð¢6öç7B6†–ÆG&VäöbÒò¢õõU$Uõò¢òæWrÖ‚“°¢f÷"†6öç7B2öb÷&FW&VB’°¢6öç7B&VçBÒ&VçDöc"ævWB†2æ–B’óòçVÆÃ°¢6öç7B6–&Æ–æw2Ò6†–ÆG&VäöbævWB‡&VçB“°¢–b‡6–&Æ–æw2’6–&Æ–æw2çW6‚†2“°¢VÇ6R6†–ÆG&Väöbç6WB‡&VçBÂ¶5Ò“°¢Ð¢f÷"†6öç7B6–&Æ–æw2öb6†–ÆG&VäöbçfÇVW2‚’’6–&Æ–æw2ç6÷'B‚†Â"’Óâ6ö×&T÷&FW"†æ÷&FW"çfÇVRÂ"æ÷&FW"çfÇVR’“°¢6öç7B&÷w2ÒµÓ°¢6öç7B&ö÷G2ÒµÓ°¢6öç7B6†–ÆD–G2Òò¢õõU$Uõò¢òæWrÖ‚“°¢6öç7B7F6²ÒµÓ°¢6öç7BW6‚Ò‡&VçD–BÂFWF‚’Óâ°¢6öç7B6–&Æ–æw2Ò6†–ÆG&VäöbævWB‡&VçD–B’óòµÓ°¢f÷"†ÆWB’Ò6–&Æ–æw2æÆVæwF‚Ò²’ãÒ²’ÒÒ’7F6²çW6‚‡²6†ææVÃ¢6–&Æ–æw5¶•ÒÂFWF‚Â&VçD–BÒ“°¢Ó°¢W6‚†çVÆÂÂ“°¢v†–ÆR‡7F6²æÆVæwF‚â’°¢6öç7B²6†ææVÂÂFWF‚Â&VçD–BÒÒ7F6²ç÷‚“°¢–b‡F†—2æ'”–Bæ†2†6†ææVÂæ–B’’6öçF–çVS°¢6öç7B¶–G2ÒµÓ°¢6†–ÆD–G2ç6WB†6†ææVÂæ–BÂ¶–G2“°¢6öç7B&÷rÒ²6†ææVÂÂ–C¢6†ææVÂæ–BÂFWF‚Â—4föÆFW#¢—4föÆFW$6†ææVÂ†6†ææVÂ’Â&VçD–BÂ6†–ÆD–G3¢¶–G2Ó°¢&÷w2çW6‚‡&÷r“°¢F†—2æ'”–Bç6WB‡&÷ræ–BÂ&÷r“°¢–b‡&VçD–BÓÓÒçVÆÂ’&ö÷G2çW6‚‡&÷r“°¢VÇ6R6†–ÆD–G2ævWB‡&VçD–B“òçW6‚‡&÷ræ–B“°¢W6‚†6†ææVÂæ–BÂFWF‚²“°¢Ð¢F†—2ç&÷w2Ò&÷w3°¢F†—2ç&ö÷G2Ò&ö÷G3°¢F†—2ææöÖÆ–W2ÒæöÖÆ–W3°¢Ð¢ò¢ ¢¢F†R&÷röbG&6²÷"'W2Â'’–B÷"ö&¦V7C²VæFVf–æVFv†Vâ—B—2æ÷B–âF†RG&VRà¢ ¢¢W†×ÆP¢¢G&VRç&÷r‡G&6²“òæFWFƒ²òò–ç6–FRF÷ÖÆWfVÂföÆFW ¢¢ð¢&÷r†6†ææVÂ’°¢&WGW&âF†—2æ'”–BævWB†–Döb†6†ææVÂ’“°¢Ð¢ò¢ ¢¢F†R&÷w2FòG&s¢´Æ–æ²&÷w7Òv—F†÷WBWfW'—F†–ær–ç6–FR6öÆÆ6VBföÆFW"Â6öÆÆ6V@¢¢föÆFW"–ç6–FRæ÷F†W"–æ6ÇVFVBÂæBv—F†÷WBv†Bf–ÇFW&&V¦V7G2à¢ ¢¢W†×ÆP¢¢6öç7B7G‚Ò6W76–öâæ6öçFW‡C°¢¢6öç7B&÷w2ÒG&VRçf—6–&ÆU&÷w2‡°¢¢6öÆÆ6VC¢7G‚æ6öÆÆ6VDföÆFW'2çfÇVRÀ¢¢f–ÇFW#¢‡"’Óâ‡"æ6†ææVÂ–ç7Fæ6VöbÇVæåG&6²bb²v6Æ–6²rÂv6÷VçEö–âuÒæ–æ6ÇVFW2‡"æ6†ææVÂçG&6µG—RçfÇVRóòrr’’À¢¢Ò“°¢¢ð¢f—6–&ÆU&÷w2†÷F–öç2Ò·Ò’°¢6öç7B6öÆÆ6VBÒæWr6WB†÷F–öç2æ6öÆÆ6VBóòµÒ“°¢6öç7B÷WBÒµÓ°¢ÆWB†–FT&VÆ÷rÒ–æf–æ—G“°¢f÷"†6öç7B&÷röbF†—2ç&÷w2’°¢–b‡&÷ræFWF‚ãÒ†–FT&VÆ÷r’6öçF–çVS°¢†–FT&VÆ÷rÒ–æf–æ—G“°¢–b‡&÷ræ—4föÆFW"bb6öÆÆ6VBæ†2‡&÷ræ–B’’†–FT&VÆ÷rÒ&÷ræFWF‚²°¢–b†÷F–öç2æf–ÇFW"bb÷F–öç2æf–ÇFW"‡&÷r’’6öçF–çVS°¢÷WBçW6‚‡&÷r“°¢Ð¢&WGW&â÷WC°¢Ð¢ò¢ ¢¢WfW'—F†–ær–ç6–FRföÆFW"ÂæW7FVBföÆFW'2r6öçFVçG2–æ6ÇVFVBÂ–â÷&FW#²F†RföÆFW ¢¢—G6VÆb—2ÆVgB÷WBâV×G’f÷"G&6²ÂâV×G’föÆFW"÷"âVæ¶æ÷vâ–Bà¢ ¢¢W†×ÆP¢¢6öç7B–ç6–FRÒG&VRæFW66VæFçG2†G'V×2’æÖ‚‡"’Óâ"æ6†ææVÂ“°¢¢ð¢FW66VæFçG2†föÆFW"’°¢6öç7B7F'BÒF†—2æ'”–BævWB†–Döb†föÆFW"’“°¢–b‚7F'B’&WGW&âµÓ°¢6öç7B÷WBÒµÓ°¢6öç7B7F6²Ò²ââç7F'Bæ6†–ÆD–G5Òç&WfW'6R‚“°¢v†–ÆR‡7F6²æÆVæwF‚â’°¢6öç7B&÷rÒF†—2æ'”–BævWB‡7F6²ç÷‚’“°¢–b‚&÷r’6öçF–çVS°¢÷WBçW6‚‡&÷r“°¢f÷"†ÆWB’Ò&÷ræ6†–ÆD–G2æÆVæwF‚Ò²’ãÒ²’ÒÒ’7F6²çW6‚‡&÷ræ6†–ÆD–G5¶•Ò“°¢Ð¢&WGW&â÷WC°¢Ð¢ò¢ ¢¢G&6²6VÆV7F–öâ2ÅTäv–FVç2—B†f7Bƒ"“¢6VÆV7FVBföÆFW"'&–æw2WfW'—F†–ær–ç6–FR—BÂ&–v‡@¢¢gFW"—Bâ÷&FW"—2¶WBÂGWÆ–6FW2&RG&÷VB†f—'7BÆ6Rv–ç2’ÂæB–G2æ÷B–âF†P¢¢G&VR&RG&÷VBà¢ ¢¢W†×ÆP¢¢6öç7B7G‚Ò6W76–öâæ6öçFW‡C°¢¢6öç7B–G2ÒG&VRæW‡æE6VÆV7F–öâ†7G‚ç6VÆV7F–öåG&6·2çfÇVRóòµÒ“°¢¢ð¢W‡æE6VÆV7F–öâ†–G2’°¢6öç7B÷WBÒµÓ°¢6öç7B6VVâÒò¢õõU$Uõò¢òæWr6WB‚“°¢6öç7BFBÒ†–B’Óâ°¢–b‚6VVâæ†2†–B’’°¢6VVâæFB†–B“°¢÷WBçW6‚†–B“°¢Ð¢Ó°¢f÷"†6öç7B&Vböb–G2’°¢6öç7B&÷rÒF†—2æ'”–BævWB†–Döb‡&Vb’“°¢–b‚&÷r’6öçF–çVS°¢FB‡&÷ræ–B“°¢–b‡&÷ræ—4föÆFW"’f÷"†6öç7BBöbF†—2æFW66VæFçG2‡&÷ræ–B’’FB†Bæ–B“°¢Ð¢&WGW&â÷WC°¢Ð¢ò¢ ¢¢F†R7VÖÖ–ærföÆFW"G&6²÷"'W2w2Ö–â÷WGWBvöW2FòÂ2ÅTä&÷WFW2—B†f7B3b“¢F†P¢¢æV&W7B7VÖÖ–ævföÆFW"&÷fR—BÂ76–ærF‡&÷Vv‚6öçF–æW&öæW3²çVÆÆf÷"F†RÖ7FW ¢¢†æò7VÖÖ–ærföÆFW"&÷fRÂ÷"6†ææVÂæ÷B–âF†RG&VR’â7VÖÖ–ærföÆFW"v—fW2F†RöæP¢¢&÷fR—BÂæWfW"—G6VÆbâ—BföÆÆ÷w2F†R6†ææVÇ2r÷vâföÆFW%V–FÆ–æ·2Â2ÅTäFöW2Âæ÷@¢¢F†R&R×&ö÷FVB&÷w2ÂæB7F÷2BÆö÷à¢ ¢¢W†×ÆP¢¢6öç7BF&vWBÒG&VRç7VÖÖ–ætföÆFW"‡G&6²“°¢¢Æ&VÂçFW‡D6öçFVçBÒF&vWBò(i"G·F&vWBææÖRçfÇVWÖ¢~(i"Ö7FW"s°¢¢ð¢7VÖÖ–ætföÆFW"†6†ææVÂ’°¢6öç7B7F'BÒF†—2æ6†ææVÇ2ævWB†–Döb†6†ææVÂ’“°¢–b‚7F'B’&WGW&âçVÆÃ°¢6öç7B6VVâÒò¢õõU$Uõò¢òæWr6WB…·7F'Bæ–EÒ“°¢ÆWB7W'&VçBÒ7F'BæföÆFW%V–BçfÇVRóòçVÆÃ°¢v†–ÆR†7W'&VçBbb6VVâæ†2†7W'&VçB’’°¢6VVâæFB†7W'&VçB“°¢6öç7BföÆFW"ÒF†—2æ6†ææVÇ2ævWB†7W'&VçB“°¢–b‚föÆFW"’&WGW&âçVÆÃ°¢–b†föÆFW"æföÆFW$ÖöFSòçfÇVRÓÓÒ'7VÖÖ–ær"’&WGW&âföÆFW#°¢7W'&VçBÒföÆFW"æföÆFW%V–BçfÇVRóòçVÆÃ°¢Ð¢&WGW&âçVÆÃ°¢Ð¢Ó° ¢òò7&2öÖöFVÂ÷6W76–öâ×6WGF–æw2çG0¢gVæ7F–öâ'6U&öÆÄGW&F–öâ‡fÇVR’°¢–b‡G—VöbfÇVRÓÒ'7G&–ær"’&WGW&âfö–B°¢6öç7B'G2ÒfÇVRç7Æ—B‚"Â"“°¢–b‡'G2æÆVæwF‚ÓÒ2’&WGW&âfö–B°¢6öç7B¶&'2Â&VG2ÂF–6·5ÒÒ'G2æÖ‚‡’ÓâçVÖ&W"‡çG&–Ò‚’’“°¢–b‚¶&'2Â&VG2ÂF–6·5ÒæWfW'’‚†â’ÓâçVÖ&W"æ—4–çFVvW"†â’’’&WGW&âfö–B°¢&WGW&â²&'2Â&VG2ÂF–6·2Ó°¢Ð¢gVæ7F–öâf÷&ÖE&öÆÄGW&F–öâ†GW&F–öâ’°¢6öç7B'G2Ò¶GW&F–öâæ&'2óòÂGW&F–öâæ&VG2óòÂGW&F–öâçF–6·2óòÓ°¢–b‚'G2æWfW'’‚†â’ÓâçVÖ&W"æ—4–çFVvW"†â’bbâãÒ’’F‡&÷ræWrTW'&÷"‚&÷WEööe÷&ævR"Â&f÷&ÖE&öÆÄGW&F–öâ‚“¢&'2Â&VG2æBF–6·2×W7B&R–çFVvW'2ãÒ"“°¢&WGW&â'G2æ¦ö–â‚"Â"“°¢Ð ¢òò7&2ö6Æ–VçB÷6V7&WG2çG0¢f"Ô…õ4T5$UEôäÔUôÄTäuD‚Ò#ƒ°¢f"Ô…õ4T5$UEô%•DU2Ò#Sc°¢f"äÔS"Òõå´Õ¦×£Ó’åòÕÒ²Bó°¢f"D”ÔTõUEôÕ2Ò6SC°¢f"VæF–æs"Òò¢õõU$Uõò¢òæWrÖ‚“°¢f"ÖVÖ÷'’Òò¢õõU$Uõò¢òæWrÖ‚“°¢f"æW‡D–BÒ°¢f"v&æVBÒfÇ6S°¢f"6V7&WG2Ò6Æ72°¢ò¢ ¢¢v¶W–6†–âv–ç6–FRÅTäF†B7F÷&W26V7&WG3²vÖVÖ÷'’vVÇ6Wv†W&RÂv†W&RfÇVW2Æ7@¢¢öæÇ’VçF–ÂF†RvR&VÆöG2âFVÆÂF†RW6W"v†Vâ—B—2vÖVÖ÷'’và¢ ¢¢W†×ÆP¢¢–b†ÇVæç6V7&WG2ç7F÷&vRÓÓÒvÖVÖ÷'’r’&ææW"çFW‡D6öçFVçBÒt¶W—2&R¶WBVçF–Â–÷R6Æ÷6RF†—2vRâs°¢¢ð¢vWB7F÷&vR‚’°¢&WGW&â'&–FvR‚’ò&¶W–6†–â"¢&ÖVÖ÷'’#°¢Ð¢ò¢ ¢¢F†RfÇVR7F÷&VBVæFW"æÖVÂ÷"çVÆÆ–bF†W&R—2æöæRà¢ ¢¢W†×ÆP¢¢6öç7B¶W’Òv—BÇVæç6V7&WG2ævWB‚v÷Væ’æ•ö¶W’r“°¢¢ð¢vWB†æÖR’°¢6†V6´æÖR†æÖR“°¢–b‚'&–FvR‚’’&WGW&â&öÖ—6Rç&W6öÇfR†ÖVÖ÷'’ævWB†æÖR’óòçVÆÂ“°¢&WGW&â&WVW7B‡²÷¢&vWB"ÂæÖRÒ“°¢Ð¢ò¢ ¢¢7F÷&RfÇVVVæFW"æÖVÂ&WÆ6–ærç’fÇVRÇ&VG’F†W&Rà¢ ¢¢W†×ÆP¢¢v—BÇVæç6V7&WG2ç6WB‚v÷Væ’æ•ö¶W’rÂ–çWBçfÇVR“°¢¢ð¢7–æ26WB†æÖRÂfÇVR’°¢6†V6´æÖR†æÖR“°¢–b‡G—VöbfÇVRÓÒ'7G&–ær"’F‡&÷ræWrTW'&÷"‚&–çfÆ–E÷&WVW7B"Â&ÇVæç6V7&WG2ç6WB‚“¢fÇVR×W7B&R7G&–ær"“°¢–b†æWrFW‡DVæ6öFW"‚’æVæ6öFR‡fÇVR’æÆVæwF‚âÔ…õ4T5$UEô%•DU2’°¢F‡&÷ræWrTW'&÷"‚'FöõöÆ&vR"ÂÇVæç6V7&WG2ç6WB‚“¢fÇVR—2÷fW"G´Ô…õ4T5$UEô%•DU7Ò'—FW6“°¢Ð¢–b‚'&–FvR‚’’°¢v&äÖVÖ÷'’‚“°¢ÖVÖ÷'’ç6WB†æÖRÂfÇVR“°¢&WGW&ã°¢Ð¢v—B&WVW7B‡²÷¢'6WB"ÂæÖRÂfÇVRÒ“°¢Ð¢ò¢ ¢¢&VÖ÷fRæÖVâ&VÖ÷f–æræÖRF†B—2æ÷B7F÷&VB7V66VVG2à¢ ¢¢W†×ÆP¢¢v—BÇVæç6V7&WG2æFVÆWFR‚v÷Væ’æ•ö¶W’r“°¢¢ð¢7–æ2FVÆWFR†æÖR’°¢6†V6´æÖR†æÖR“°¢–b‚'&–FvR‚’’°¢ÖVÖ÷'’æFVÆWFR†æÖR“°¢&WGW&ã°¢Ð¢v—B&WVW7B‡²÷¢&FVÆWFR"ÂæÖRÒ“°¢Ð¢Ó°¢gVæ7F–öâ'&–FvR‚’°¢6öç7B6VæBÒvÆö&ÅF†—2æÇVæ“òç6V7&WG5&WVW7C°¢&WGW&âG—Vöb6VæBÓÓÒ&gVæ7F–öâ"ò6VæB¢fö–B°¢Ð¢gVæ7F–öâ6†V6´æÖR†æÖR’°¢–b‡G—VöbæÖRÓÒ'7G&–ær"ÇÂæÖRæÆVæwF‚âÔ…õ4T5$UEôäÔUôÄTäuD‚ÇÂäÔS"çFW7B†æÖR’’°¢F‡&÷ræWrTW'&÷"‚&–çfÆ–EöæÖR"ÂÇVæç6V7&WG3¢"Gµ7G&–ær†æÖR—Ò"—2æ÷BfÆ–BæÖRƒÒG´Ô…õ4T5$UEôäÔUôÄTäuD‡ÒöbÕ¢×¢Ó’âòÒ–“°¢Ð¢Ð¢gVæ7F–öâv&äÖVÖ÷'’‚’°¢–b‡v&æVB’&WGW&ã°¢v&æVBÒG'VS°¢6öç6öÆRçv&â‚&ÇVæç6V7&WG3¢æòõ27&VFVçF–Â7F÷&R†W&R†æ÷B–ç6–FRÅTäÂ÷"ÅTä—2FöòöÆB“²6V7&WG2&R¶WB–âvRÖVÖ÷'’VçF–Â&VÆöBâ"“°¢Ð¢gVæ7F–öâ&WVW7B†&öG’’°¢6öç7B6VæBÒ'&–FvR‚“°¢–b‚6VæB’&WGW&â&öÖ—6Rç&V¦V7B†æWrTW'&÷"‚'Vç7W÷'FVB"Â&ÇVæç6V7&WG3¢F†RÅTä'&–FvRvVçBv’"’“°¢Æ—7FVâ‚“°¢6öç7B–BÒæW‡D–B²³°¢&WGW&âæWr&öÖ—6R‚‡&W6öÇfRÂ&V¦V7B’Óâ°¢6öç7BF–ÖW"Ò6WEF–ÖV÷WB‚‚’Óâ°¢VæF–æs"æFVÆWFR†–B“°¢&V¦V7B†æWr&WVW7EF–ÖV÷WB†6V7&WG2âG¶&öG’æ÷ÖÂ&öG’ææÖRÂD”ÔTõUEôÕ2’“°¢ÒÂD”ÔTõUEôÕ2“°¢VæF–æs"ç6WB†–BÂ²&W6öÇfRÂ&V¦V7BÂF–ÖW"Ò“°¢6VæB‡²–BÂââæ&öG’Ò“°¢Ò“°¢Ð¢gVæ7F–öâÆ—7FVâ‚’°¢6öç7BrÒvÆö&ÅF†—3°¢ræÇVæ†÷7BóóÒ·Ó°¢ræÇVæ†÷7Bç6V7&WG5&W7VÇBÒöå&W7VÇC°¢Ð¢gVæ7F–öâöå&W7VÇB‡&W7VÇB’°¢–b‡G—Vöb&W7VÇCòæ–BÓÒ&çVÖ&W""’&WGW&ã°¢6öç7BVçG'’ÒVæF–æs"ævWB‡&W7VÇBæ–B“°¢–b‚VçG'’’&WGW&ã°¢VæF–æs"æFVÆWFR‡&W7VÇBæ–B“°¢6ÆV%F–ÖV÷WB†VçG'’çF–ÖW"“°¢–b‡&W7VÇBæö²ÓÓÒG'VR’°¢VçG'’ç&W6öÇfR‡G—Vöb&W7VÇBçfÇVRÓÓÒ'7G&–ær"ò&W7VÇBçfÇVR¢çVÆÂ“°¢&WGW&ã°¢Ð¢6öç7B6öFRÒG—Vöb&W7VÇBæW'&÷"ÓÓÒ'7G&–ær"ò&W7VÇBæW'&÷"¢'7F÷&UöW'&÷"#°¢VçG'’ç&V¦V7B†æWrTW'&÷"†6öFRÂÇVæç6V7&WG3¢ÅTäç7vW&VBG¶6öFWÖ’“°¢Ð ¢òò7&2ö6Æ–VçBö6Æ–VçBçG0¢f"6Æ–VçBÒ6Æ72°¢ò¢¢F†RG&ç7÷'BâW66R†F6ƒ¢ÇVæç&rævWB‚r÷6W76–öç2r–â¢ð¢&s°¢ò¢¢F†RF‚Ö¶W–VBÖ—'&÷"F†RFöÖ–âö&¦V7G2&VBg&öÒâ¢ð¢7F÷&S°¢ò¢¢–çFW&æÂv†W&RF†R4D²w2÷vâv&æ–æw2vó¢6öææV7B‚–w2ÆövÂVÇ6RF†R6öç6öÆRâ¢ð¢ÆörÒ6öç6öÆTÆös°¢ò¢¢v†–6‚Væv–æRF†—26Æ–VçB—2FÆ¶–ærFó¢vÇVæv÷"vÖö6²vâ¢ð¢Væv–æS°¢ò¢¢6öææV7F–öâ7FGW22´Æ–æ²&÷Òâ¢ð¢7FGW3°¢ò¢¢÷Vâ6W76–öç2æBF†R6öÖÖæG2F†B7&VFR÷"÷VâF†VÒâ¢ð¢6W76–öç3°¢ò¢¢F†RÇVv–â6FÆör†÷ÇVv–ç6’â6ÆÂÆöB‚–öæ6R&Vf÷&R&VF–ærâ¢ð¢ÇVv–ç3°¢ò¢¢F†R&W6WBÆ–'&'’†÷&W6WG6“¢VW'’ÂFrw&÷W2Â&V6öÖÖVæFF–öç2ÂÆ—fR6VÆV7F–öââ¢ð¢&W6WG3°¢ò¢¢v†WF†W"T76—7FçB—26öææV7FVBFòÅTä†ö76—7FçF“²&W6WB&V6öÖÖVæFF–öç2æVVB—Bâ¢ð¢76—7FçC°¢ò¢¢6W76–öâ6¶vW2öâF—6²æBF†Rv÷&·76RVW'’â¢ð¢v÷&·76S°¢G&—fW'3°¢FWf–6W3°¢ò¢¢F†RÔ”D’FWf–6W2ÅTä6VW2†öFWf–6W2óÄÅTäâöÖ–F–’ÂÆÆæBæöæV–æ6ÇVFVBâ¢ð¢Ö–F”FWf–6W3°¢ò¢¢F†RVF–òVæv–æRÅTä—2'Vææ–æs¢öâ÷"öfbÂ—G2¶–æBÂF†RG&—fW'2—BW6W2†f7B“’â¢ð¢7F—fTVF–ôVæv–æS°¢ò¢¢ÅTäw2WFòv–â6W'f–6R†öWFõöv–æÂf7B“’â6†V6²f–Æ&ÆR‚–f—'7Bâ¢ð¢WFôv–ã°¢ò¢ ¢¢ÅTäw2W'&÷"æ÷F–6W2†f7B#3R’Â&VBÖöæÇ’âföÆÆ÷w2ÅTäöæ6RvF6†VBà¢ ¢¢W†×ÆP¢¢v—BÇVææW'&÷'2çvF6‚‚’ç&VG“°¢¢ÇVææW'&÷'2ç6÷'FVBæÖ‚†R’ÓâG¶RæÆWfVÂçfÇVWÓ¢G¶RçF—FÆRçfÇVWÖ“°¢¢ð¢W'&÷'3°¢&VfW&Væ6W3°¢ò¢ ¢¢vÆö&Â7F÷&vS¢6ÖÆÂ¥4ôâfÇVW2¶WBöâF†—26ö×WFW"7&÷726W76–öç2ÂÆVæ6†W2æ@¢¢WFFW2öbF†RFBöâ†f7G2#3"Â#cr’â6†&VC¢ç’FBöâ6â&VBç’6öçFW‡Bà¢ ¢¢W†×ÆP¢¢6öç7B7F÷&RÒÇVæç7F÷&vRæ6öçFW‡B‚v6öÒæW†×ÆRæ×’ÖFBÖöâr“°¢¢v—B7F÷&Rç6WB‚w&W6WG2rÂ&W6WG2“°¢¢ð¢7F÷&vS°¢&VæFW'3°¢¦ö'3°¢ò¢¢ÅTäw2†÷7B7W&f6R†F–Æöw2ÂvW2ÂFBöç2’âöæÇ’&W6VçB–ç6–FRÅTäâ¢ð¢wV“°¢ò¢¢’¶W—2æBFö¶Vç2–âF†Rõ27&VFVçF–Â7F÷&RÂ66÷VBFòF†—2FBöâ‡vRÖVÖ÷'’÷WG6–FRÅTä’â¢ð¢6V7&WG3°¢ò¢ ¢¢–çFW&æÂG&ç67F–öç2F†—26Æ–VçB†2÷VâÂ'’6W76–öâV–BâWfW'’´Æ–æ²6W76–öçÒf÷"¢¢V–B6†&W2—BÂ6ò6Æ÷B÷"G&6²6âFVÆÂ—B—2–ç6–FR&F6‚†f7BsB’à¢¢ð¢÷VåG&ç67F–öç2Òò¢õõU$Uõò¢òæWrÖ‚“°¢7FGW46VÆÃ°¢7FGW5Vç7V#°¢ò¢¢–çFW&æÂW6R´Æ–æ²6öææV7GÒâ¢ð¢6öç7G'V7F÷"‡÷'BÂVæv–æRÂ7F÷&RÒæWr7F÷&R‡÷'B’’°¢&Vv—7G'’çW6‚‡F†—2“°¢F†—2ç&rÒ÷'C°¢F†—2ç7F÷&RÒ7F÷&S°¢F†—2æVæv–æRÒVæv–æS°¢F†—2ç7FGW46VÆÂÒæWr6VÆÂ‡7F÷&Rç66†VGVÆW"Â÷'Bæ6öææV7FVBò&6öææV7FVB"¢&F—66öææV7FVB"“°¢F†—2ç7FGW2ÒF†—2ç7FGW46VÆÃ°¢F†—2ç7FGW5Vç7V"Ò÷'Bæöå7FGW2‚‡2’ÓâF†—2ç7FGW46VÆÂçWFFR‡2’“°¢F†—2ç6W76–öç2ÒæWr6W76–öç2‡F†—2“°¢F†—2çÇVv–ç2ÒæWrÇVv–ç2‡F†—2“°¢F†—2æ76—7FçBÒæWr76—7FçB‡F†—2“°¢F†—2ç&W6WG2ÒæWr&W6WG2‡F†—2“°¢F†—2çv÷&·76RÒæWrv÷&·76R‡F†—2“°¢F†—2æG&—fW'2ÒæWrG&—fW'2‡F†—2“°¢F†—2æFWf–6W2ÒæWrFWf–6W2‡F†—2“°¢F†—2æÖ–F”FWf–6W2ÒæWrÖ–F”FWf–6W2‡F†—2“°¢F†—2æ7F—fTVF–ôVæv–æRÒæWr7F—fTVF–ôVæv–æR‡F†—2“°¢F†—2æWFôv–âÒæWrWFôv–â‡F†—2“°¢F†—2æW'&÷'2ÒæWrW'&÷$æ÷F–6W2‡F†—2“°¢F†—2ç&VfW&Væ6W2ÒæWr&VfW&Væ6W2‡F†—2“°¢F†—2ç7F÷&vRÒæWrvÆö&Å7F÷&vR‡F†—2“°¢F†—2ç&VæFW'2ÒæWr&VæFW'2‡F†—2“°¢F†—2æ¦ö'2ÒæWr¦ö'2‡F†—2“°¢F†—2æwV’ÒæWrwV’‡F†—2“°¢F†—2ç6V7&WG2ÒæWr6V7&WG2‚“°¢Ð¢ò¢ ¢¢F†Rfö7W6VB6W76–öâ†÷"F†Rf—'7B÷VâöæR’Â7V'67&–&VBæBÆöFVBà¢ ¢¢v—F‚æò6W76–öâ÷Vâ—B&V¦V7G2Böæ6Rv—F‚´Æ–æ²æõ6W76–öä÷VçÒÂVæÆW72v—F—26WC ¢¢F†Vâ—Bv—G2f÷"F†RW6W"Fò÷Vâ÷"7&VFRöæRâÆöF–ær—2&÷VæFVB'’F–ÖV÷WD×6 ¢¢†FVfVÇBR×3²v—F‚v—FÂæòÆ–Ö—BVæÆW72v—fVâ’ÂgFW"v†–6‚—B&V¦V7G2v—F€¢¢&WVW7EF–ÖV÷WF&F†W"F†â†æv–ærà¢ ¢¢W†×ÆP¢¢6öç7B6W76–öâÒv—BÇVæç6W76–öâ‚“°¢¢6öç6öÆRæÆör‡6W76–öâææÖRçfÇVRÂ6W76–öâçG&6·2æ—FV×2æÆVæwF‚“°¢ ¢¢òòvRF†B÷Vç2&Vf÷&Rç’6W76–öâFöW3 ¢¢6öç7B2Òv—BÇVæç6W76–öâ‡²v—C¢G'VRÒ“°¢¢ð¢7–æ26W76–öâ†÷F–öç2Ò·Ò’°¢6öç7BF–ÖV÷WD×2Ò÷F–öç2çF–ÖV÷WD×2óò†÷F–öç2çv—Bò–æf–æ—G’¢VS2“°¢6öç7BFVFÆ–æRÒFFRææ÷r‚’²F–ÖV÷WD×3°¢6öç7B&÷VæFVBÒ‡v÷&²Âv†B’Óâ°¢6öç7BÆVgBÒFVFÆ–æRÒFFRææ÷r‚“°¢–b‚çVÖ&W"æ—4f–æ—FR†ÆVgB’’&WGW&âv÷&³°¢&WGW&âæWr&öÖ—6R‚‡&W6öÇfRÂ&V¦V7B’Óâ°¢6öç7BF–ÖW"Ò6WEF–ÖV÷WB‚‚’Óâ&V¦V7B†æWr&WVW7EF–ÖV÷WB‡v†BÂ"÷6W76–öç2"ÂF–ÖV÷WD×2’’ÂÖF‚æÖ‚ƒÂÆVgB’“°¢v÷&²çF†Vâ€¢‡b’Óâ°¢6ÆV%F–ÖV÷WB‡F–ÖW"“°¢&W6öÇfR‡b“°¢ÒÀ¢†R’Óâ°¢6ÆV%F–ÖV÷WB‡F–ÖW"“°¢&V¦V7B†R“°¢Ð¢“°¢Ò“°¢Ó°¢v—B&÷VæFVB‡F†—2ç6W76–öç2ç&VG’‚’Â'6W76–öâ"“°¢ÆWB7W'&VçBÒF†—2ç6W76–öç2æ7W'&VçB‚“°¢–b‚7W'&VçB’°¢–b‚÷F–öç2çv—B’F‡&÷ræWræõ6W76–öä÷Vâ‚“°¢7W'&VçBÒv—B&÷VæFVB€¢æWr&öÖ—6R‚‡&W6öÇfR’Óâ°¢6öç7B6†V6²Ò‚’Óâ°¢6öç7Bf÷VæBÒF†—2ç6W76–öç2æ7W'&VçB‚“°¢–b‚f÷VæB’&WGW&ã°¢7F÷—FV×2‚“°¢7F÷fö7W2‚“°¢&W6öÇfR†f÷VæB“°¢Ó°¢6öç7B7F÷—FV×2ÒF†—2ç6W76–öç2æöä6†ævR†6†V6²“°¢6öç7B7F÷fö7W2ÒF†—2ç6W76–öç2æfö7W6VBæöä6†ævR†6†V6²“°¢6†V6²‚“°¢Ò’À¢'6W76–öâ ¢“°¢Ð¢v—B&÷VæFVB†7W'&VçBç&VG’‚’Â'6W76–öâ"“°¢&WGW&â7W'&VçC°¢Ð¢ò¢ ¢¢F†RFWf–6R–çWG2G&6²6â&V6÷&Bg&öÒ†öFWf–6W2óÆFWf–6Sâö–çWG6Âf7Bsb’â76–và¢¢öæRv—F‚G&6²æ–çWDæöFUV–Bç6WB†–çWBçV–B–Â÷"72—BFò6W76–öâç&V6÷&B‚–à¢ ¢¢&VBöâV6‚6ÆÂæBæ÷B66†VC¢FWf–6W26öÖRæBvòÂæB–åW6V6†ævW22G&6·2&P¢¢&ÖVBâFòföÆÆ÷rF†÷6R6†ævW2ÂvF6‚FWf–6Ræ–çWG6öâV6‚öbÇVææFWf–6W6–ç7FV@¢¢†f7BƒR“²–çWBç6æ6†÷B‚–v—fW2F†R6ÖR&V6÷&Bà¢ ¢¢W†×ÆP¢¢6öç7B–çWG2Òv—BÇVææVF–ô–çWG2‚“°¢¢f÷"†6öç7B’öb–çWG2’6öç6öÆRæÆör†’ææÖRÂ’ç7FVÔf÷&ÖBÂ’æ–åW6Ròr†–âW6R’r¢rr“°¢¢v—BG&6²æ–çWDæöFUV–Bç6WB†–çWG5³ÒçV–B“°¢¢ð¢7–æ2VF–ô–çWG2‚’°¢6öç7BFWf–6W2Òv—BF†—2ç&rævWB‚"öFWf–6W2"Â²6†–ÆG&Vã¢G'VRÂ&÷W'F–W3¢fÇ6RÂ6öÖÖæG3¢fÇ6RÒ“°¢6öç7B÷WBÒµÓ°¢f÷"†6öç7BFWf–6Röb6†–ÆDæÖW3"†FWf–6W2’’°¢6öç7B–çWG2Òv—BF†—2ç&rævWB†öFWf–6W2òG¶FWf–6WÒö–çWG6Â²6†–ÆG&Vã¢G'VRÂÆWfVÇ3¢"Â6öÖÖæG3¢fÇ6RÂ&÷f–ÇFW#¢²&æÖR"Â'7FVÕöf÷&ÖB"Â&FWf–6Uö–B"Â&–å÷W6R%ÒÒ’æ6F6‚‚‚’Óâfö–B“°¢f÷"†6öç7B6†–ÆBöb6†–ÆDVçG&–W2†–çWG2’’°¢÷WBçW6‚€¢ö&¦V7Bæg&VW¦R‡°¢V–C¢6†–ÆBææÖRÀ¢æÖS¢G—Vöb6†–ÆBç&÷W'F–W5²&æÖR%ÒÓÓÒ'7G&–ær"ò6†–ÆBç&÷W'F–W5²&æÖR%Ò¢6†–ÆBææÖRÀ¢7FVÔf÷&ÖC¢G—Vöb6†–ÆBç&÷W'F–W5²'7FVÕöf÷&ÖB%ÒÓÓÒ'7G&–ær"ò6†–ÆBç&÷W'F–W5²'7FVÕöf÷&ÖB%Ò¢&Ööæò"À¢FWf–6T–C¢G—Vöb6†–ÆBç&÷W'F–W5²&FWf–6Uö–B%ÒÓÓÒ'7G&–ær"ò6†–ÆBç&÷W'F–W5²&FWf–6Uö–B%Ò¢FWf–6RÀ¢–åW6S¢6†–ÆBç&÷W'F–W5²&–å÷W6R%ÒÓÓÒG'VP¢Ò¢“°¢Ð¢Ð¢&WGW&â÷WC°¢Ð¢vWB6öææV7FVB‚’°¢&WGW&âF†—2ç&ræ6öææV7FVC°¢Ð¢ò¢ ¢¢F†R–âÖÖVÖ÷'’Væv–æRv†VâVæv–æRÓÓÒvÖö6²vÂf÷"G&—f–ærF†RvR26V6öæB6Æ–Vç@¢¢v÷VÆC¢ÇVææÖö6²ç6WEfÇVR‡F‚ÂvæÖRrÂtÆVBr–à¢¢ð¢vWBÖö6²‚’°¢&WGW&âF†—2ç&r–ç7Fæ6VöbÖö6µ÷'BòF†—2ç&ræVæv–æR¢fö–B°¢Ð¢ò¢ ¢¢F†R–â×vRv6ÒVæv–æR†VF–òÂW'6—7FVæ6RÂ†VÇF‚’v†VâVæv–æRÓÓÒwv6Òvà¢ ¢¢†–FFVà¢¢ð¢vWBv6Ò‚’°¢&WGW&âF†—2ç&r–ç7Fæ6Vöbv6Õ÷'BòF†—2ç&ræVæv–æR¢fö–B°¢Ð¢ò¢ ¢¢÷VâF†RFWbFööÇ3¢fÆöF–æræVÂv—F‚6öç6öÆR‡&r&WVW7G2ÂF†RVæv–æRw2÷WGWB¢¢æBf–ÆW2‡F†RVæv–æRw2f–ÆR7—7FVÒ’âf÷"âFBöâF†BöffW'2F†VÒg&öÒ—G2÷vâFV'Vp¢¢ÖVçS²öâöFV'VsÓF†R4D²Ç6òFG2'WGFöâF†B÷Vç2F†VÒ†FWeFööÇ4'WGFöæ’à¢¢ÆöG2F†RæVÂw267&—Bg&öÒ&W6–FRF†RVæv–æRöâf—'7BW6Râ&V¦V7G2v—F€¢¢ÇVæåVç7W÷'FVFöfbF†Rv6ÒVæv–æRà¢ ¢¢W†×ÆP¢¢–b†ÇVææVæv–æRÓÓÒwv6ÒrbbæWrU$Å6V&6…&×2†Æö6F–öâç6V&6‚’ævWB‚vFV'Vrr’ÓÓÒsr’°¢¢ÖVçRæFB‚tFWbFööÇ>(
brÂ‚’Óâfö–BÇVæç6†÷tFWeFööÇ2‚’“°¢¢Ð¢ ¢¢†–FFVà¢¢ð¢7–æ26†÷tFWeFööÇ2‚’°¢6öç7BVæv–æRÒF†—2çv6Ó°¢–b‚Væv–æR’F‡&÷ræWrVç7W÷'FVB‚'F†RFWbFööÇ2æVVBF†Rv6ÒVæv–æR"“°¢v—B6†÷tFWeFööÇ2†Væv–æR“°¢Ð¢ò¢ ¢¢6²â÷Vâ6W76–öâ–çFò¤•F†RW6W"6â¶VW¢—G2æÇVæ6¶vRföÆFW"âöâF†P¢¢v6ÒVæv–æRF†R6W76–öâÆ—fW2öæÇ’–âF†P¢¢'&÷w6W"Â6òF†—2—2†÷rW6W"F¶W2—Bv’†f7B#Sr’âF†RVæv–æRw&—FW2F†R6W76–öâw0¢¢FF&6R÷WBf—'7BÂ6òF†R¤•—27W'&VçBâ&W6öÇfW2v—F‚F†R¤•–âÖVÖ÷'“²6ÆÂ—G0¢¢6fR‚–FòF÷væÆöB—Bà¢ ¢¢&V¦V7G2v—F‚ÇVæåVç7W÷'FVFöfbF†Rv6ÒVæv–æR„ÅTä6fW2—G2÷vâ6W76–öç2’÷"öâà¢¢Væv–æRFöòöÆBFò¦—öæRÂæBv—F‚ÇVæäW'&÷&6öFVBFöõöÆ&vV†Ö÷&RF†à¢¢Ö„'—FW6’Â–æ6ö×ÆWFV†f–ÆR6÷VÆBæ÷B&R&VB’÷"F†RVæv–æRw2÷vâW'&÷"à¢ ¢¢6fR‚–×W7B'Vâ–ç6–FR6Æ–6³¢¦—†VBöbF–ÖRÂ÷"6†V6°¢¢æf–vF÷"çW6W$7F—fF–öâæ—47F—fVgFW"¦—–æræB6²f÷"6V6öæB6Æ–6²v†VâF†P¢¢f—'7BæòÆöævW"6÷VçG2à¢ ¢¢W†×ÆP¢¢F÷væÆöD'WGFöâæ†–FFVâÒÇVææVæv–æRÓÒwv6Òs°¢¢F÷væÆöD'WGFöâæöæ6Æ–6²Ò7–æ2‚’Óâ°¢¢6öç7B¦—Òv—BÇVæç¦—6W76–öâ‡6W76–öâ“°¢¢¦—ç6fR‚“°¢¢Ó°¢ ¢¢†–FFVà¢¢ð¢7–æ2¦—6W76–öâ‡6W76–öâÂ÷F–öç2Ò·Ò’°¢6öç7BVæv–æRÒF†—2çv6Ó°¢–b‚Væv–æR’F‡&÷ræWrVç7W÷'FVB‚'¦—–ær6W76–öâæVVG2F†Rv6ÒVæv–æR"“°¢&WGW&â¦—6W76–öâ†Væv–æRæÖöGVÆRåTF÷væÆöBÂ°¢V–C¢6W76–öâçV–BÀ¢æÖS¢6W76–öâææÖRçfÇVRÀ¢6¶vUV–C¢6W76–öâç6W76–öå6¶vUV–BçfÇVP¢ÒÂ÷F–öç2“°¢Ð¢ò¢ ¢¢FVÆ—fW"WfW'’VæF–ær6†ævRæ÷F–f–6F–öâæ÷rÂæB&W6öÇfRöæ6RF†W’†fR'Vââ†æG’–à¢¢FW7G3¢gFW"v—BVæv–æRç6WGFÆVB‚–F†R&÷§fÇVW2¢&RÇ&VG’7W'&VçBÂ'W@¢¢öä6†ævVÆ—7FVæW'2&R6öÆW66VBFòF†RæW‡Bg&ÖR(	BF†—2fÇW6†W2F†VÒ–ÖÖVF–FVÇ’Â6ð¢¢v—BVæv–æRç6WGFÆVB‚“²v—BÇVæç6WGFÆVB‚“¶—2FWFW&Ö–æ—7F–2v—F†÷WBv—F–ærf÷"¢¢&WVW7Dæ–ÖF–öäg&ÖR÷"F–ÖW"à¢ ¢¢—BÇ6òv—G2f÷"&VG2–âfÆ–v‡BÂ7V6‚2F†R&÷W'F–W2öbÖVÖ&W"F†RVæv–æR§W7@¢¢FFVB‡F†R6öÆÆV7F–öâ†öÆG2F†BÖVÖ&W"w2öä6†ævVVçF–ÂF†W’ÆæB’Â6òæWr6Æ—÷ ¢¢G&6²†2—G2fÇVW2v†VâF†—2&W6öÇfW2à¢¢ð¢7–æ26WGFÆVB‚’°¢f÷"†ÆWB&÷VæBÒ²&÷VæBÂƒ²&÷VæB²²’°¢F†—2ç7F÷&Rç66†VGVÆW"æfÇW6‚‚“°¢v—BF†—2ç7F÷&Rç66†VGVÆW"ç6WGFÆVB‚“°¢–b‚F†—2ç7F÷&RçVæF–æu&VG2’&WGW&ã°¢v—BF†—2ç7F÷&Rç&VG56WGFÆVB‚“°¢Ð¢Ð¢ò¢¢F—66öææV7BæB&VÆV6RWfW'—F†–ærâ¢ð¢7–æ26Æ÷6R‚’°¢6öç7BBÒ&Vv—7G'’æ–æFW„öb‡F†—2“°¢–b†BãÒ’&Vv—7G'’ç7Æ–6R†BÂ“°¢F†—2ç7FGW5Vç7V"‚“°¢v—BF†—2ç7F÷&Ræ6Æ÷6R‚“°¢v—BF†—2ç&ræ6Æ÷6R‚“°¢F†—2ç7FGW46VÆÂçWFFR‚&6Æ÷6VB"“°¢Ð¢Ó°¢f"&Vv—7G'’ÒµÓ°¢gVæ7F–öâ6Æ–VçG2‚’°¢&WGW&â²ââç&Vv—7G'•Ó°¢Ð¢gVæ7F–öâ6†–ÆDæÖW3"‡&WÇ’’°¢&WGW&â6†–ÆDVçG&–W2‡&WÇ’’æÖ‚†2’Óâ2ææÖR“°¢Ð¢gVæ7F–öâ6†–ÆDVçG&–W2‡&WÇ’’°¢–b‡G—Vöb&WÇ’ÓÒ&ö&¦V7B"ÇÂ&WÇ’ÓÓÒçVÆÂ’&WGW&âµÓ°¢6öç7B6†–ÆG&VâÒ&WÇ’æ6†–ÆG&Vã°¢–b‚'&’æ—4'&’†6†–ÆG&Vâ’’&WGW&âµÓ°¢6öç7B÷WBÒµÓ°¢f÷"†6öç7B6†–ÆBöb6†–ÆG&Vâ’°¢–b‡G—Vöb6†–ÆBÓÓÒ'7G&–ær"’°¢÷WBçW6‚‡²æÖS¢6†–ÆBÂ&÷W'F–W3¢·ÒÒ“°¢6öçF–çVS°¢Ð¢–b‡G—Vöb6†–ÆBÓÒ&ö&¦V7B"ÇÂ6†–ÆBÓÓÒçVÆÂ’6öçF–çVS°¢6öç7B&V6÷&BÒ6†–ÆC°¢6öç7B&rÒ&V6÷&E²'F‚%Òóò&V6÷&E²&æÖR%Òóò&V6÷&E²&–B%Ó°¢–b‡G—Vöb&rÓÒ'7G&–ær"’6öçF–çVS°¢6öç7BæÖRÒ&rç6Æ–6R‡&ræÆ7D–æFW„öb‚"ò"’²“°¢6öç7B&÷W'F–W2Ò·Ó°¢f÷"†6öç7B¶¶W’ÂfÇVUÒöbö&¦V7BæVçG&–W2‡&V6÷&B’’°¢–b†¶W’ÓÒ&6†–ÆG&Vâ"bb¶W’ÓÒ&6öÖÖæG2"bb¶W’ÓÒ'F‚"bb¶W’ÓÒ'&÷W'F–W2"’&÷W'F–W5¶¶W•ÒÒVçw&fÇVR‡fÇVR“°¢Ð¢6öç7BæW7FVBÒ&V6÷&E²'&÷W'F–W2%Ó°¢–b„'&’æ—4'&’†æW7FVB’’°¢f÷"†6öç7BVçG'’öbæW7FVB’°¢–b‡G—VöbVçG'’ÓÓÒ&ö&¦V7B"bbVçG'’ÓÒçVÆÂbbG—VöbVçG'’ææÖRÓÓÒ'7G&–ær"’°¢&÷W'F–W5¶VçG'’ææÖUÒÒVçw&fÇVR†VçG'’çfÇVR“°¢Ð¢Ð¢ÒVÇ6R–b‡G—VöbæW7FVBÓÓÒ&ö&¦V7B"bbæW7FVBÓÒçVÆÂ’°¢f÷"†6öç7B¶¶W’ÂfÇVUÒöbö&¦V7BæVçG&–W2†æW7FVB’’&÷W'F–W5¶¶W•ÒÒVçw&fÇVR‡fÇVR“°¢Ð¢÷WBçW6‚‡²æÖRÂ&÷W'F–W2Ò“°¢Ð¢&WGW&â÷WC°¢Ð¢gVæ7F–öâVçw&fÇVR‡fÇVR’°¢&WGW&âG—VöbfÇVRÓÓÒ&ö&¦V7B"bbfÇVRÓÒçVÆÂbb'&’æ—4'&’‡fÇVR’bb'fÇVR"–âfÇVRòfÇVRçfÇVR¢fÇVS°¢Ð ¢òò7&2ö6Æ–VçB÷&VBÖöæÇ’Öæ÷F–6RçG0¢f"$TEôôäÅ•ôäõD”4Uô”BÒ&ÇVæ×&VBÖöæÇ’Öæ÷F–6R#°¢f"$TEôôäÅ•õDU…BÒ%F†—2FBöâ—2÷Vâ–âæ÷F†W"F"ÂæBöæÇ’F†BF"6â6fR6†ævW2â6†ævW2–÷RÖ¶R–âF†—2F"vöâwB&R6fVBâ#°¢f"4„$TEõ$TEôôäÅ•õDU…BÒ$æ÷F†W"F"—26†&–ær7F÷&vRv—F‚F†—2öæRÂæBöæÇ’F†BF"6â6fR6†ævW2â6†ævW2–÷RÖ¶R–âF†—2F"vöâwB&R6fVBâ#°¢f"e$TTEõDU…BÒ$÷F†W"F'2†fR6Æ÷6VBâ&VÆöBFòÆÆ÷r6f–ær–âF†—2F"âæ÷FS¢–÷Rv–ÆÂÆ÷6Rç’6†ævW2ÖFR–âF†—2F"â#°¢f"tD4…ôÕ2Ò6S3°¢gVæ7F–öâ—5&VDöæÇ’†Væv–æR’°¢&WGW&âVæv–æRçW'6—7E7FGW2‚“òæÖöFRÓÓÒ'&VFöæÇ’#°¢Ð¢f"5E”ÄRÒ £¦†÷7B²ÆÃ¢–æ—F–Ã²Ð¢æ&"°¢÷6—F–öã¢f—†VC²F÷¢²ÆVgC¢²&–v‡C¢²¢Ö–æFWƒ¢#CsCƒ3cCc°¢F—7Æ“¢fÆWƒ²Æ–vâÖ—FV×3¢6VçFW#²v¢'ƒ°¢FF–æs¢‡‚'ƒ°¢föçC¢7‚óãB7—7FVÒ×V’ÂÖÆR×7—7FVÒÂ6ç2×6W&–c°¢6öÆ÷#¢6ffc²&6¶w&÷VæC¢&v&ƒ3Â3Â3BÂã“b“°¢&÷&FW"Ö&÷GFöÓ¢'‚6öÆ–B6S3°¢&÷‚×6†F÷s¢'‚'‚&v&ƒÂÂÂã3R“°§Ð¢æ&%¶†–FFVåÒ²F—7Æ“¢æöæS²Ð¢çFW‡B²fÆWƒ¢²Ð¦'WGFöâ°¢föçC¢–æ†W&—C²6öÆ÷#¢–æ†W&—C²7W'6÷#¢ö–çFW#°¢&6¶w&÷VæC¢G&ç7&VçC²&÷&FW#¢‚6öÆ–B&v&ƒ#SRÂ#SRÂ#SRÂã3R“²&÷&FW"×&F—W3¢““—ƒ°¢FF–æs¢'‚'ƒ°§Ð¦'WGFöå¶†–FFVåÒ²F—7Æ“¢æöæS²Ð¢æ6Æ÷6R²&÷&FW#¢æöæS²FF–æs¢'‚gƒ²föçB×6—¦S¢gƒ²Æ–æRÖ†V–v‡C¢²÷6—G“¢ãsS²Ð¢æ6Æ÷6S¦†÷fW"²÷6—G“¢²Ð¦°¢gVæ7F–öâ6†÷u&VDöæÇ”æ÷F–6R†Væv–æRÂVçbÒ·Ò’°¢–b‚—5&VDöæÇ’†Væv–æR’’&WGW&âfö–B°¢6öç7BFö2ÒvÆö&ÅF†—2æFö7VÖVçC°¢–b‚Fö2ÇÂFö2ævWDVÆVÖVçD'”–B…$TEôôäÅ•ôäõD”4Uô”B’’&WGW&âfö–B°¢6öç7B6—FRÒVæv–æRçW'6—7E7FGW2‚“òå²'6—FR%Ó°¢6öç7B'W7•FW‡BÒG—Vöb6—FRÓÓÒ'7G&–ær"bb6—FRÓÒ""ò$TEôôäÅ•õDU…B¢4„$TEõ$TEôôäÅ•õDU…C°¢6öç7B†÷7BÒFö2æ7&VFTVÆVÖVçB‚&F—b"“°¢†÷7Bæ–BÒ$TEôôäÅ•ôäõD”4Uô”C°¢6öç7B&ö÷BÒ†÷7BæGF6…6†F÷r‡²ÖöFS¢&÷Vâ"Ò“°¢6öç7B7G–ÆRÒFö2æ7&VFTVÆVÖVçB‚'7G–ÆR"“°¢7G–ÆRçFW‡D6öçFVçBÒ5E”ÄS°¢6öç7B&"ÒFö2æ7&VFTVÆVÖVçB‚&F—b"“°¢&"æ6Æ74æÖRÒ&&"#°¢&"ç6WDGG&–'WFR‚'&öÆR"Â'7FGW2"“°¢6öç7BFW‡BÒFö2æ7&VFTVÆVÖVçB‚'7â"“°¢FW‡Bæ6Æ74æÖRÒ'FW‡B#°¢FW‡BçFW‡D6öçFVçBÒ'W7•FW‡C°¢6öç7B&VÆöBÒFö2æ7&VFTVÆVÖVçB‚&'WGFöâ"“°¢&VÆöBçG—RÒ&'WGFöâ#°¢&VÆöBæ6Æ74æÖRÒ'&VÆöB#°¢&VÆöBçFW‡D6öçFVçBÒ%&VÆöB#°¢&VÆöBæ†–FFVâÒG'VS°¢6öç7B6Æ÷6RÒFö2æ7&VFTVÆVÖVçB‚&'WGFöâ"“°¢6Æ÷6RçG—RÒ&'WGFöâ#°¢6Æ÷6Ræ6Æ74æÖRÒ&6Æ÷6R#°¢6Æ÷6RçFW‡D6öçFVçBÒ%ÇS#sR#°¢6Æ÷6Rç6WDGG&–'WFR‚&&–ÖÆ&VÂ"Â$F—6Ö—72"“°¢&"æVæB‡FW‡BÂ&VÆöBÂ6Æ÷6R“°¢&ö÷BæVæB‡7G–ÆRÂ&"“°¢6öç7BFõ&VÆöBÒVçbç&VÆöBóò‚‚’ÓâvÆö&ÅF†—2æÆö6F–öãòç&VÆöB‚’“°¢&VÆöBæFDWfVçDÆ—7FVæW"‚&6Æ–6²"Â‚’ÓâFõ&VÆöB‚’“°¢6Æ÷6RæFDWfVçDÆ—7FVæW"‚&6Æ–6²"Â‚’Óâ°¢&"æ†–FFVâÒG'VS°¢Ò“°¢6öç7BGF6‚Ò‚’Óâ°¢–b‚†÷7Bæ—46öææV7FVB’Fö2æ&öG“òæVæD6†–ÆB††÷7B“°¢Ó°¢–b†Fö2æ&öG’’GF6‚‚“°¢VÇ6RFö2æFDWfVçDÆ—7FVæW"‚$DôÔ6öçFVçDÆöFVB"ÂGF6‚Â²öæ6S¢G'VRÒ“°¢ÆWB7FFRÒ&'W7’#°¢6öç7BÆö6²ÒVæv–æRç7F÷&TÆö6²‚“°¢6öç7BÆö6·2Ò&Æö6·2"–âVçbòVçbæÆö6·2¢vÆö&ÅF†—2ææf–vF÷#òæÆö6·3°¢6öç7B6†V6²Ò7–æ2‚’Óâ°¢–b‚Æö6²ÇÂÆö6·2’&WGW&ã°¢ÆWB†VÆC°¢G'’°¢6öç7B6æ6†÷BÒv—BÆö6·2çVW'’‚“°¢†VÆBÒ‡6æ6†÷Bæ†VÆBóòµÒ’ç6öÖR‚†Â’ÓâÂææÖRÓÓÒÆö6²“°¢Ò6F6‚°¢&WGW&ã°¢Ð¢6öç7BæW‡BÒ†VÆBò&'W7’"¢&g&VR#°¢–b†æW‡BÓÓÒ7FFR’&WGW&ã°¢7FFRÒæW‡C°¢FW‡BçFW‡D6öçFVçBÒæW‡BÓÓÒ&g&VR"òe$TTEõDU…B¢'W7•FW‡C°¢&VÆöBæ†–FFVâÒæW‡BÓÒ&g&VR#°¢–b†æW‡BÓÓÒ&g&VR"’&"æ†–FFVâÒfÇ6S°¢Ó°¢6öç7BF–ÖW"ÒÆö6²bbÆö6·2ò6WD–çFW'fÂ‚‚’Óâfö–B6†V6²‚’ÂVçbæ–çFW'fÄ×2óòtD4…ôÕ2’¢fö–B°¢&WGW&â°¢VÆVÖVçC¢†÷7BÀ¢vWB7FFR‚’°¢&WGW&â7FFS°¢ÒÀ¢6†V6²À¢F—7÷6R‚’°¢–b‡F–ÖW"ÓÒfö–B’6ÆV$–çFW'fÂ‡F–ÖW"“°¢Fö2ç&VÖ÷fTWfVçDÆ—7FVæW"‚$DôÔ6öçFVçDÆöFVB"ÂGF6‚“°¢†÷7Bç&VÖ÷fR‚“°¢Ð¢Ó°¢Ð ¢òò7&2ö6Æ–VçB÷vV"×6W76–öâçG0¢f"tT%õ4U54”ôåôÔUDÒ&ÇVæ×vV"×6W76–öâ#°¢gVæ7F–öâvUvV%6W76–öâ‚’°¢6öç7BFö2ÒvÆö&ÅF†—2æFö7VÖVçC°¢6öç7BÖWFÒFö3òçVW'•6VÆV7F÷#òâ†ÖWF¶æÖSÒ"GµtT%õ4U54”ôåôÔUDÒ%Ö“°¢6öç7BÖöFRÒÖWFòævWDGG&–'WFR‚&6öçFVçB"“°¢–b‚ÖWFÇÂÖöFRÓÒ&æWr"bbÖöFRÓÒ&g&W6‚"’&WGW&âfö–B°¢6öç7B6¶vUV–BÒ†ÖWFævWDGG&–'WFR‚&FF×6¶vR×V–B"’óò""’ç&WÆ6TÆÂ‚"Ò"Â""’çFôÆ÷vW$66R‚“°¢–b‚õå³Ó–Öe×³3'ÒBòçFW7B‡6¶vUV–B’’&WGW&âfö–B°¢6öç7BæÖRÒÖWFævWDGG&–'WFR‚&FFÖæÖR"“òçG&–Ò‚’ÇÂ%vV"6W76–öâ#°¢&WGW&â²ÖöFRÂ6¶vUV–BÂæÖRÓ°¢Ð¢7–æ2gVæ7F–öâVç7W&UvV%6W76–öâ†6Æ–VçBÂ&WVW7C"’°¢G'’°¢v—B6Æ–VçBç6W76–öç2ç&VG’‚“°¢–b†6Æ–VçBç6W76–öç2æ7W'&VçB‚’’&WGW&â'&W6VçB#°¢ÆWBÆ—7FVBÒfÇ6S°¢G'’°¢Æ—7FVBÒ†v—B6Æ–VçBçv÷&·76RçVW'’‚’’ç6öÖR‚‡&÷r’Óâ&÷rçV–Bç&WÆ6TÆÂ‚"Ò"Â""’çFôÆ÷vW$66R‚’ÓÓÒ&WVW7C"ç6¶vUV–Bbb&÷ræöæÆ–æR“°¢Ò6F6‚†W'"’°¢6Æ–VçBæÆör‚&FV'Vr"ÂvV"6W76–öã¢6÷VÆBæ÷BVW'’F†Rv÷&·76R‚G¶W'"æÖW76vWÒ“²7&VF–ærF†R6W76–öæ“°¢Ð¢–b†Æ—7FVBbb&WVW7C"æÖöFRÓÓÒ&æWr"’°¢G'’°¢v—B6Æ–VçBç6W76–öç2æ÷Vâ‡&WVW7C"ç6¶vUV–B“°¢&WGW&â&÷VæVB#°¢Ò6F6‚†W'"’°¢6Æ–VçBæÆör‚'v&â"ÂvV"6W76–öã¢6÷VÆBæ÷B&V÷Vâ"G·&WVW7C"ææÖWÒ"‚G¶W'"æÖW76vWÒ“²7&VF–æræWröæV“°¢v—B6Æ–VçBç6W76–öç2æ7&VFR‡²æÖS¢&WVW7C"ææÖRÒ“°¢&WGW&â&7&VFVB#°¢Ð¢Ð¢–b†Æ—7FVB’°¢G'’°¢v—B6Æ–VçBç6W76–öç2æFVÆWFU6¶vR‡&WVW7C"ç6¶vUV–B“°¢Ò6F6‚†W'"’°¢6Æ–VçBæÆör‚'v&â"ÂvV"6W76–öã¢6÷VÆBæ÷BFVÆWFRF†RÆ7B"G·&WVW7C"ææÖWÒ"‚G¶W'"æÖW76vWÒ“²7&VF–æræWröæR&W6–FR—F“°¢v—B6Æ–VçBç6W76–öç2æ7&VFR‡²æÖS¢&WVW7C"ææÖRÒ“°¢&WGW&â&7&VFVB#°¢Ð¢v—B6Æ–VçBç6W76–öç2æ7&VFR‡²æÖS¢&WVW7C"ææÖRÂ6W76–öå6¶vUV–C¢&WVW7C"ç6¶vUV–BÒ“°¢&WGW&â'&WÆ6VB#°¢Ð¢v—B6Æ–VçBç6W76–öç2æ7&VFR‡²æÖS¢&WVW7C"ææÖRÂ6W76–öå6¶vUV–C¢&WVW7C"ç6¶vUV–BÒ“°¢&WGW&â&7&VFVB#°¢Ò6F6‚†W'"’°¢6Æ–VçBæÆör‚'v&â"ÂvV"6W76–öã¢6÷VÆBæ÷B÷Vâ6W76–öâ‚G¶W'"æÖW76vWÒ–“°¢&WGW&â&f–ÆVB#°¢Ð¢Ð ¢òò7&2ö6Æ–VçBö6öææV7BçG0¢7–æ2gVæ7F–öâ6öææV7B†÷F–öç2Ò·Ò’°¢6öç7B6Æ–VçBÒv—B÷Vâ†÷F–öç2“°¢–b†÷F–öç2æÆörÓÒfö–B’6Æ–VçBæÆörÒ÷F–öç2æÆös°¢–b†6Æ–VçBæVæv–æRÓÓÒ'v6Ò"bb÷F–öç2ç÷'EòÓÓÒfö–B’°¢6öç7B&WVW7C"Ò÷F–öç2çvV%6W76–öâÓÓÒfö–BòvUvV%6W76–öâ‚’¢÷F–öç2çvV%6W76–öã°¢–b‡&WVW7C"’v—BVç7W&UvV%6W76–öâ†6Æ–VçBÂ&WVW7C"“°¢Ð¢&WGW&â6Æ–VçC°¢Ð¢7–æ2gVæ7F–öâ÷Vâ†÷F–öç2’°¢–b†÷F–öç2ç÷'Eò’°¢&WGW&âæWr6Æ–VçB†÷F–öç2ç÷'EòÂ÷F–öç2æVæv–æRóò&Öö6²"“°¢Ð¢6öç7Bg&öÔÆö6F–öâÒÆö6F–öä÷F–öç2‚“°¢–b†÷F–öç2æVæv–æRÓÓÒ&Öö6²"ÇÂ÷F–öç2æVæv–æRÓÓÒfö–Bbbg&öÔÆö6F–öâæVæv–æRÓÓÒ&Öö6²"’°¢6öç7B6WGWÒ÷F–öç2ç6WGWóòvÆö&ÅF†—2äÇVæÖö6µ6WGW°¢6öç7BVæv–æS"Ò6WGWòæWrÖö6´Væv–æR‚’¢Öö6´Væv–æRæFVÖò‚“°¢v—B6WGWòâ†Væv–æS"“°¢v—BVæv–æS"ç6WGFÆVB‚“°¢&WGW&âæWr6Æ–VçB†Væv–æS"ç÷'B‚’Â&Öö6²"“°¢Ð¢–b†÷F–öç2æVæv–æRÓÓÒ'v6Ò"ÇÂ÷F–öç2æVæv–æRÓÓÒfö–Bbbg&öÔÆö6F–öâæVæv–æRÓÓÒ'v6Ò"’°¢6öç7BFööÇ2ÒFWeFööÇ5&WVW7FVB‚“°¢6öç7B&ö÷BÒ²ââçFööÇ2ò²¶VW÷WGWC¢G'VRÒ¢·ÒÂââæ÷F–öç2çv6Òóò·ÒÓ°¢–b†÷F–öç2æVæv–æUW&ÂÓÒfö–B’&ö÷BæVæv–æUW&ÂÒ÷F–öç2æVæv–æUW&Ã°¢VÇ6R–b†g&öÔÆö6F–öâæVæv–æUW&ÂÓÒfö–B’&ö÷BæVæv–æUW&ÂÒg&öÔÆö6F–öâæVæv–æUW&Ã°¢–b†&ö÷Bç7F÷&RÓÓÒfö–Bbbg&öÔÆö6F–öâæVæv–æU7F÷&RÓÒfö–B’&ö÷Bç7F÷&RÒg&öÔÆö6F–öâæVæv–æU7F÷&S°¢6öç7BVæv–æS"Òv—B&ö÷Ev6ÔVæv–æR†&ö÷B“°¢6öç7B÷'C"ÒæWrv6Õ÷'B†Væv–æS"Â÷F–öç2ç&WVW7EF–ÖV÷WD×2ÓÒfö–Bò²&WVW7EF–ÖV÷WD×3¢÷F–öç2ç&WVW7EF–ÖV÷WD×2Ò¢·Ò“°¢–b‡FööÇ2bb÷F–öç2æFWeFööÇ4'WGFöâÓÒfÇ6R’FDFWeFööÇ4'WGFöâ†Væv–æS"“°¢–b†÷F–öç2ç&VDöæÇ”æ÷F–6RÓÒfÇ6R’6†÷u&VDöæÇ”æ÷F–6R†Væv–æS"“°¢&WGW&âæWr6Æ–VçB‡÷'C"Â'v6Ò"“°¢Ð¢6öç7B†÷7BÒ÷F–öç2æ†÷7Bóòg&öÔÆö6F–öâæ†÷7C°¢6öç7B÷'BÒ÷F–öç2ç÷'Bóòg&öÔÆö6F–öâç÷'BóòDTdTÅEôÅTäõõ%C°¢6öç7Bw4÷F–öç2Ò²÷'BÓ°¢–b†÷F–öç2çW&ÂÓÒfö–B’w4÷F–öç2çW&ÂÒ÷F–öç2çW&Ã°¢–b††÷7BÓÒfö–B’w4÷F–öç2æ†÷7BÒ†÷7C°¢–b†÷F–öç2ç&WVW7EF–ÖV÷WD×2ÓÒfö–B’w4÷F–öç2ç&WVW7EF–ÖV÷WD×2Ò÷F–öç2ç&WVW7EF–ÖV÷WD×3°¢–b†÷F–öç2åvV%6ö6¶WBÓÒfö–B’w4÷F–öç2åvV%6ö6¶WBÒ÷F–öç2åvV%6ö6¶WC°¢–b†÷F–öç2æÆörÓÒfö–B’w4÷F–öç2æÆörÒ÷F–öç2æÆös°¢6öç7Bw5÷'BÒæWrvV%6ö6¶WE÷'B‡w4÷F–öç2“°¢v—Bw5÷'Bæ÷Vâ‚“°¢6öç7BVæv–æRÒ÷F–öç2æVæv–æRóò&ÇVæ#°¢&WGW&âæWr6Æ–VçB‡w5÷'BÂVæv–æR“°¢Ð ¢òò7&2ö6Æ–VçB÷F‚ÖG&÷çG0¢f"&Vv—7FW&VBÒµÓ°¢f"–ç7FÆÆVC°¢f"&Wf–÷W3°¢gVæ7F–öâ6äG&÷F‡2‚’°¢&WGW&â†4æF—fT'&–FvR‚“°¢Ð¢gVæ7F–öâöåF„G&÷††æFÆW'2’°¢6öç7BrÒvÆö&ÅF†—3°¢6öç7B66WBÒræÇVæ“òç6WD66WG4f–ÆTG&÷3°¢–b‡G—Vöb66WBÓÒ&gVæ7F–öâ"’°¢F‡&÷ræWrVç7W÷'FVB‚&öåF„G&÷‚“¢æF—fRF‚G&÷2W†—7BöæÇ’–ç6–FRÅTäâW6Râ…DÔÂG&÷Æ—7FVæW"Âv†–6‚v—fW2f–ÆRö&¦V7G2â"“°¢Ð¢6öç7BVçG'’ÒG—Vöb†æFÆW'2ÓÓÒ&gVæ7F–öâ"ò²G&÷¢†æFÆW'2Ò¢†æFÆW'3°¢&Vv—7FW&VBçW6‚†VçG'’“°¢–ç7FÆÂ†r“°¢ÆWB7F—fRÒG'VS°¢&WGW&â‚’Óâ°¢–b‚7F—fR’&WGW&ã°¢7F—fRÒfÇ6S°¢6öç7B’Ò&Vv—7FW&VBæ–æFW„öb†VçG'’“°¢–b†’ãÒ’&Vv—7FW&VBç7Æ–6R†’Â“°¢–b‡&Vv—7FW&VBæÆVæwF‚ÓÓÒ’Væ–ç7FÆÂ†r“°¢Ó°¢Ð¢gVæ7F–öâ–ç7FÆÂ†r’°¢–b†–ç7FÆÆVBbbræÇVæ†÷7BÓÓÒ–ç7FÆÆVB’&WGW&ã°¢6öç7BV6‚Ò‡'Vã"’Óâ°¢f÷"†6öç7B‚öb²ââç&Vv—7FW&VEÒ’°¢G'’°¢'Vã"†‚“°¢Ò6F6‚†W'"’°¢6öç6öÆRçv&â‚$ÇVææöåF„G&÷¢†æFÆW"F‡&Wr"ÂW'"“°¢Ð¢Ð¢Ó°¢6öç7B†÷7BÒ°¢ââæræÇVæ†÷7BÀ¢f–ÆTG&tVçFW#¢†–æfò’ÓâV6‚‚†‚’Óâ‚æG&t÷fW#òâ‡FôG&÷†–æfò’’’À¢f–ÆTG&t÷fW#¢†–æfò’ÓâV6‚‚†‚’Óâ‚æG&t÷fW#òâ‡FôG&÷†–æfò’’’À¢f–ÆTG&tÆVfS¢‚’ÓâV6‚‚†‚’Óâ‚æG&tÆVfSòâ‚’’À¢f–ÆW4G&÷VC¢†–æfò’Óâ°¢6öç7BG&÷ÒFôG&÷†–æfò“°¢–b†G&÷çF‡2æÆVæwF‚’V6‚‚†‚’Óâ‚æG&÷†G&÷’“°¢Ð¢Ó°¢&Wf–÷W2ÒræÇVæ†÷7C°¢ræÇVæ†÷7BÒ†÷7C°¢–ç7FÆÆVBÒ†÷7C°¢ræÇVæ“òç6WD66WG4f–ÆTG&÷3òâ‡G'VR“°¢Ð¢gVæ7F–öâVæ–ç7FÆÂ†r’°¢ræÇVæ“òç6WD66WG4f–ÆTG&÷3òâ†fÇ6R“°¢–b†–ç7FÆÆVBbbræÇVæ†÷7BÓÓÒ–ç7FÆÆVB’°¢–b‡&Wf–÷W2’ræÇVæ†÷7BÒ&Wf–÷W3°¢VÇ6RFVÆWFRræÇVæ†÷7C°¢Ð¢–ç7FÆÆVBÒfö–B°¢&Wf–÷W2Òfö–B°¢Ð¢gVæ7F–öâFôG&÷†–æfò’°¢6öç7BòÒG—Vöb–æfòÓÓÒ&ö&¦V7B"bb–æfòÓÒçVÆÂò–æfò¢·Ó°¢&WGW&â°¢F‡3¢'&’æ—4'&’†òçF‡2’òòçF‡2æf–ÇFW"‚‡’ÓâG—VöbÓÓÒ'7G&–ær"’¢µÒÀ¢ƒ¢G—Vöbòç‚ÓÓÒ&çVÖ&W""òòç‚¢À¢“¢G—Vöbòç’ÓÓÒ&çVÖ&W""òòç’¢ ¢Ó°¢Ð ¢òò7&2ö6Æ–VçB÷6÷W&6RÖG&rçG0¢gVæ7F–öâ7F'E6÷W&6TG&r†WfVçBÂ—FV×2’°¢6öç7BF‡2ÒG&uF‡2†—FV×2“°¢–b‡F‡2æÆVæwF‚ÓÓÒ’F‡&÷ræWrTW'&÷"‚'Væf–Æ&ÆR"Â'7F'E6÷W&6TG&r‚“¢æòf–ÆRF‚FòG&r†—2F†R6W76–öâ&VG“ò’"“°¢6öç7BG&ç6fW"ÒWfVçBæFFG&ç6fW#°¢–b‚G&ç6fW"’F‡&÷ræWrTW'&÷"‚'Væf–Æ&ÆR"Â'7F'E6÷W&6TG&r‚“¢F†RWfVçB†2æòFFG&ç6fW#²6ÆÂ—Bg&öÒG&w7F'BÆ—7FVæW""“°¢G&ç6fW"ç6WDFF‚'FW‡B÷W&’ÖÆ—7B"ÂF‡2æÖ†f–ÆUW&Â’æ¦ö–â‚%Ç%Æâ"’“°¢G&ç6fW"ç6WDFF‚'FW‡B÷Æ–â"ÂF‡2æ¦ö–â‚%Æâ"’“°¢G&ç6fW"æVffV7DÆÆ÷vVBÒ&6÷’#°¢&WGW&âF‡3°¢Ð¢gVæ7F–öâG&uF‡2†—FV×2’°¢–b‚'F‚"–â—FV×2’&WGW&â‡G—Vöb—FV×2çF‚ÓÓÒ'7G&–ær"ò¶—FV×2çF…Ò¢²ââæ—FV×2çF…Ò’æf–ÇFW"‚‡’ÓâÓÒ""“°¢6öç7BÆ—7BÒ'&’æ—4'&’†—FV×2ç6÷W&6R’ò—FV×2ç6÷W&6R¢¶—FV×2ç6÷W&6UÓ°¢&WGW&âÆ—7BæÖ‚‡2’Óâ—FV×2ç6W76–öâç6÷W&6UF‚‡2’’æf–ÇFW"‚‡’ÓâG—VöbÓÓÒ'7G&–ær"“°¢Ð¢gVæ7F–öâf–ÆUW&Â‡F‚’°¢6öç7B÷6—‚ÒF‚ç&WÆ6TÆÂ‚%ÅÂ"Â"ò"“°¢6öç7Bv—F…&ö÷BÒõå´Õ¦×¥Ó¥ÂòòçFW7B‡÷6—‚’òòG·÷6—‡Ö¢÷6—ƒ°¢&WGW&âf–ÆS¢òòG·v—F…&ö÷Bç7Æ—B‚"ò"’æÖ‚‡6VrÂ’’Óâ’ÓÓÒbbõå´Õ¦×¥Ó¢BòçFW7B‡6Vr’ò6Vr¢Væ6öFUU$”6ö×öæVçB‡6Vr’’æ¦ö–â‚"ò"—Ö°¢Ð ¢òò7&2öÇVæçG0¢f"dU%4”ôã"Ò#2ãã2#°¢&WGW&âõ÷Fô6öÖÖöä¥2†vÆö&ÅöW‡÷'G2“°§Ò’‚“° 