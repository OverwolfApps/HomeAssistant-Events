/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/@overwolf/overwolf-api-ts/dist/index.js":
/*!**************************************************************!*\
  !*** ./node_modules/@overwolf/overwolf-api-ts/dist/index.js ***!
  \**************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(/*! ./ow-game-listener */ "./node_modules/@overwolf/overwolf-api-ts/dist/ow-game-listener.js"), exports);
__exportStar(__webpack_require__(/*! ./ow-games-events */ "./node_modules/@overwolf/overwolf-api-ts/dist/ow-games-events.js"), exports);
__exportStar(__webpack_require__(/*! ./ow-games */ "./node_modules/@overwolf/overwolf-api-ts/dist/ow-games.js"), exports);
__exportStar(__webpack_require__(/*! ./ow-hotkeys */ "./node_modules/@overwolf/overwolf-api-ts/dist/ow-hotkeys.js"), exports);
__exportStar(__webpack_require__(/*! ./ow-listener */ "./node_modules/@overwolf/overwolf-api-ts/dist/ow-listener.js"), exports);
__exportStar(__webpack_require__(/*! ./ow-window */ "./node_modules/@overwolf/overwolf-api-ts/dist/ow-window.js"), exports);


/***/ }),

/***/ "./node_modules/@overwolf/overwolf-api-ts/dist/ow-game-listener.js":
/*!*************************************************************************!*\
  !*** ./node_modules/@overwolf/overwolf-api-ts/dist/ow-game-listener.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.OWGameListener = void 0;
const ow_listener_1 = __webpack_require__(/*! ./ow-listener */ "./node_modules/@overwolf/overwolf-api-ts/dist/ow-listener.js");
class OWGameListener extends ow_listener_1.OWListener {
    constructor(delegate) {
        super(delegate);
        this.onGameInfoUpdated = (update) => {
            if (!update || !update.gameInfo) {
                return;
            }
            if (!update.runningChanged && !update.gameChanged) {
                return;
            }
            if (update.reason.includes("gameLaunched")) {
                if (this._delegate.onGameStarted) {
                    this._delegate.onGameStarted(update.gameInfo);
                }
            }
            else if (update.reason.includes("gameTerminated")) {
                if (this._delegate.onGameEnded) {
                    this._delegate.onGameEnded(update.gameInfo);
                }
            }
        };
        this.onRunningGameInfo = (info) => {
            if (!info) {
                return;
            }
            if (info.isRunning) {
                if (this._delegate.onGameStarted) {
                    this._delegate.onGameStarted(info);
                }
            }
        };
    }
    start() {
        super.start();
        overwolf.games.onGameInfoUpdated.addListener(this.onGameInfoUpdated);
        overwolf.games.getRunningGameInfo(this.onRunningGameInfo);
    }
    stop() {
        overwolf.games.onGameInfoUpdated.removeListener(this.onGameInfoUpdated);
    }
}
exports.OWGameListener = OWGameListener;


/***/ }),

/***/ "./node_modules/@overwolf/overwolf-api-ts/dist/ow-games-events.js":
/*!************************************************************************!*\
  !*** ./node_modules/@overwolf/overwolf-api-ts/dist/ow-games-events.js ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.OWGamesEvents = void 0;
const timer_1 = __webpack_require__(/*! ./timer */ "./node_modules/@overwolf/overwolf-api-ts/dist/timer.js");
class OWGamesEvents {
    constructor(delegate, requiredFeatures, featureRetries = 10) {
        this.onInfoUpdates = (info) => {
            this._delegate.onInfoUpdates(info.info);
        };
        this.onNewEvents = (e) => {
            this._delegate.onNewEvents(e);
        };
        this._delegate = delegate;
        this._requiredFeatures = requiredFeatures;
        this._featureRetries = featureRetries;
    }
    async getInfo() {
        return new Promise((resolve) => {
            overwolf.games.events.getInfo(resolve);
        });
    }
    async setRequiredFeatures() {
        let tries = 1, result;
        while (tries <= this._featureRetries) {
            result = await new Promise(resolve => {
                overwolf.games.events.setRequiredFeatures(this._requiredFeatures, resolve);
            });
            if (result && (result.success || result.status === 'success')) {
                console.log('setRequiredFeatures(): success: ' + JSON.stringify(result, null, 2));
                return (result.supportedFeatures.length > 0);
            }
            await timer_1.Timer.wait(3000);
            tries++;
        }
        console.warn('setRequiredFeatures(): failure after ' + tries + ' tries' + JSON.stringify(result, null, 2));
        return false;
    }
    registerEvents() {
        this.unRegisterEvents();
        overwolf.games.events.onInfoUpdates2.addListener(this.onInfoUpdates);
        overwolf.games.events.onNewEvents.addListener(this.onNewEvents);
    }
    unRegisterEvents() {
        overwolf.games.events.onInfoUpdates2.removeListener(this.onInfoUpdates);
        overwolf.games.events.onNewEvents.removeListener(this.onNewEvents);
    }
    async start() {
        console.log(`[ow-game-events] START`);
        this.registerEvents();
        await this.setRequiredFeatures();
        const result = await this.getInfo();
        if (result && result.res && (result.success || result.status === 'success')) {
            this.onInfoUpdates({ info: result.res });
        }
    }
    stop() {
        console.log(`[ow-game-events] STOP`);
        this.unRegisterEvents();
    }
}
exports.OWGamesEvents = OWGamesEvents;


/***/ }),

/***/ "./node_modules/@overwolf/overwolf-api-ts/dist/ow-games.js":
/*!*****************************************************************!*\
  !*** ./node_modules/@overwolf/overwolf-api-ts/dist/ow-games.js ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.OWGames = void 0;
class OWGames {
    static getRunningGameInfo() {
        return new Promise((resolve) => {
            overwolf.games.getRunningGameInfo(resolve);
        });
    }
    static classIdFromGameId(gameId) {
        let classId = Math.floor(gameId / 10);
        return classId;
    }
    static async getRecentlyPlayedGames(limit = 3) {
        return new Promise((resolve) => {
            if (!overwolf.games.getRecentlyPlayedGames) {
                return resolve(null);
            }
            overwolf.games.getRecentlyPlayedGames(limit, result => {
                resolve(result.games);
            });
        });
    }
    static async getGameDBInfo(gameClassId) {
        return new Promise((resolve) => {
            overwolf.games.getGameDBInfo(gameClassId, resolve);
        });
    }
}
exports.OWGames = OWGames;


/***/ }),

/***/ "./node_modules/@overwolf/overwolf-api-ts/dist/ow-hotkeys.js":
/*!*******************************************************************!*\
  !*** ./node_modules/@overwolf/overwolf-api-ts/dist/ow-hotkeys.js ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.OWHotkeys = void 0;
class OWHotkeys {
    constructor() { }
    static getHotkeyText(hotkeyId, gameId) {
        return new Promise(resolve => {
            overwolf.settings.hotkeys.get(result => {
                if (result && result.success) {
                    let hotkey;
                    if (gameId === undefined)
                        hotkey = result.globals.find(h => h.name === hotkeyId);
                    else if (result.games && result.games[gameId])
                        hotkey = result.games[gameId].find(h => h.name === hotkeyId);
                    if (hotkey)
                        return resolve(hotkey.binding);
                }
                resolve('UNASSIGNED');
            });
        });
    }
    static onHotkeyDown(hotkeyId, action) {
        overwolf.settings.hotkeys.onPressed.addListener((result) => {
            if (result && result.name === hotkeyId)
                action(result);
        });
    }
}
exports.OWHotkeys = OWHotkeys;


/***/ }),

/***/ "./node_modules/@overwolf/overwolf-api-ts/dist/ow-listener.js":
/*!********************************************************************!*\
  !*** ./node_modules/@overwolf/overwolf-api-ts/dist/ow-listener.js ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.OWListener = void 0;
class OWListener {
    constructor(delegate) {
        this._delegate = delegate;
    }
    start() {
        this.stop();
    }
}
exports.OWListener = OWListener;


/***/ }),

/***/ "./node_modules/@overwolf/overwolf-api-ts/dist/ow-window.js":
/*!******************************************************************!*\
  !*** ./node_modules/@overwolf/overwolf-api-ts/dist/ow-window.js ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.OWWindow = void 0;
class OWWindow {
    constructor(name = null) {
        this._name = name;
        this._id = null;
    }
    async restore() {
        let that = this;
        return new Promise(async (resolve) => {
            await that.assureObtained();
            let id = that._id;
            overwolf.windows.restore(id, result => {
                if (!result.success)
                    console.error(`[restore] - an error occurred, windowId=${id}, reason=${result.error}`);
                resolve();
            });
        });
    }
    async minimize() {
        let that = this;
        return new Promise(async (resolve) => {
            await that.assureObtained();
            let id = that._id;
            overwolf.windows.minimize(id, () => { });
            return resolve();
        });
    }
    async maximize() {
        let that = this;
        return new Promise(async (resolve) => {
            await that.assureObtained();
            let id = that._id;
            overwolf.windows.maximize(id, () => { });
            return resolve();
        });
    }
    async hide() {
        let that = this;
        return new Promise(async (resolve) => {
            await that.assureObtained();
            let id = that._id;
            overwolf.windows.hide(id, () => { });
            return resolve();
        });
    }
    async close() {
        let that = this;
        return new Promise(async (resolve) => {
            await that.assureObtained();
            let id = that._id;
            const result = await this.getWindowState();
            if (result.success &&
                (result.window_state !== 'closed')) {
                await this.internalClose();
            }
            return resolve();
        });
    }
    dragMove(elem) {
        elem.className = elem.className + ' draggable';
        elem.onmousedown = e => {
            e.preventDefault();
            overwolf.windows.dragMove(this._name);
        };
    }
    async getWindowState() {
        let that = this;
        return new Promise(async (resolve) => {
            await that.assureObtained();
            let id = that._id;
            overwolf.windows.getWindowState(id, resolve);
        });
    }
    static async getCurrentInfo() {
        return new Promise(async (resolve) => {
            overwolf.windows.getCurrentWindow(result => {
                resolve(result.window);
            });
        });
    }
    obtain() {
        return new Promise((resolve, reject) => {
            const cb = res => {
                if (res && (res.success || res.status === "success") && res.window && res.window.id) {
                    this._id = res.window.id;
                    if (!this._name) {
                        this._name = res.window.name;
                    }
                    resolve(res.window);
                }
                else {
                    this._id = null;
                    reject();
                }
            };
            if (!this._name) {
                overwolf.windows.getCurrentWindow(cb);
            }
            else {
                overwolf.windows.obtainDeclaredWindow(this._name, cb);
            }
        });
    }
    async assureObtained() {
        let that = this;
        return new Promise(async (resolve) => {
            await that.obtain();
            return resolve();
        });
    }
    async internalClose() {
        let that = this;
        return new Promise(async (resolve, reject) => {
            await that.assureObtained();
            let id = that._id;
            overwolf.windows.close(id, res => {
                if (res && res.success)
                    resolve();
                else
                    reject(res);
            });
        });
    }
}
exports.OWWindow = OWWindow;


/***/ }),

/***/ "./node_modules/@overwolf/overwolf-api-ts/dist/timer.js":
/*!**************************************************************!*\
  !*** ./node_modules/@overwolf/overwolf-api-ts/dist/timer.js ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Timer = void 0;
class Timer {
    static async wait(intervalInMS) {
        return new Promise(resolve => {
            setTimeout(resolve, intervalInMS);
        });
    }
    constructor(delegate, id) {
        this._timerId = null;
        this.handleTimerEvent = () => {
            this._timerId = null;
            this._delegate.onTimer(this._id);
        };
        this._delegate = delegate;
        this._id = id;
    }
    start(intervalInMS) {
        this.stop();
        this._timerId = setTimeout(this.handleTimerEvent, intervalInMS);
    }
    stop() {
        if (this._timerId == null) {
            return;
        }
        clearTimeout(this._timerId);
        this._timerId = null;
    }
}
exports.Timer = Timer;


/***/ }),

/***/ "./src/consts.ts":
/*!***********************!*\
  !*** ./src/consts.ts ***!
  \***********************/
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.windowNames = exports.interestingFeatures = void 0;
const interestingFeatures = {
    27860: ["gep_internal", "match_info", "game_info"],
    765: ["gep_internal", "game_info"],
    4688: ["gep_internal", "game_info", "match_info"],
    5426: [
        "gep_internal",
        "summoner_info",
        "gameMode",
        "teams",
        "gold",
        "minions",
        "matchState",
        "level",
        "kill",
        "death",
        "respawn",
        "assist",
        "abilities",
        "counters",
        "match_info",
        "live_client_data",
        "heal",
        "damage",
        "jungle_camps",
        "team_frames",
        "chat",
        "announcer",
        "panel_location",
    ],
    6350: ["gep_internal", "match_info"],
    7212: ["gep_internal", "kill", "death", "match_info", "me", "game_info"],
    7314: [
        "gep_internal",
        "party",
        "roster",
        "match_info",
        "game_state_changed",
        "match_ended",
        "kill",
        "assist",
        "death",
        "cs",
        "hero_attributes_skilled",
        "hero_ability_skilled",
        "hero_ability_used",
        "me",
        "game",
        "match_state_changed",
        "clock_time_changed",
        "game_state",
        "damage",
    ],
    8032: ["gep_internal", "game_info", "match_info", "counters", "mods"],
    8954: ["gep_internal", "game_info", "match_info"],
    9898: [
        "gep_internal",
        "collection",
        "scene_state",
        "decks",
        "match",
        "match_info",
        "arena",
    ],
    10798: [
        "gep_internal",
        "stats",
        "teamGoal",
        "opposingTeamGoal",
        "match",
        "roster",
        "me",
        "match_info",
        "death",
        "game_info",
        "training",
    ],
    10826: [
        "gep_internal",
        "game_info",
        "match",
        "roster",
        "kill",
        "death",
        "match_info",
        "me",
        "defuser",
    ],
    10844: [
        "gep_internal",
        "match_info",
        "kill",
        "death",
        "assist",
        "game_info",
        "roster",
    ],
    10902: [
        "gep_internal",
        "summoner_info",
        "game_flow",
        "champ_select",
        "lobby_info",
        "end_game",
        "lcu_info",
        "game_info",
    ],
    10906: [
        "gep_internal",
        "kill",
        "match",
        "rank",
        "death",
        "location",
        "me",
        "team",
        "phase",
        "map",
        "roster",
        "revived",
        "killer",
        "counters",
        "match_info",
        "victimName",
    ],
    13956: [
        "gep_internal",
        "match",
        "death",
        "abilities",
        "minions",
        "chat",
        "teams",
        "counters",
        "team_frames",
        "respawn",
        "match_info",
        "matchState",
        "damage",
        "summoner_info",
        "live_client_data",
    ],
    21216: [
        "gep_internal",
        "items",
        "kill",
        "match_info",
        "rank",
        "me",
        "phase",
        "location",
        "team",
        "killed",
        "killer",
        "revived",
        "death",
        "counters",
        "match",
        "map",
        "game_info",
    ],
    21308: ["gep_internal", "game_info", "match_info"],
    21404: [
        "gep_internal",
        "game_info",
        "match_info",
        "player",
        "location",
        "match",
        "feed",
        "connection",
        "kill",
        "death",
        "portal",
    ],
    21556: [
        "gep_internal",
        "match",
        "summoner_info",
        "matchState",
        "live_client_data",
        "match_info",
        "augments",
        "damage",
        "heal",
        "teams",
    ],
    21566: [
        "gep_internal",
        "match_state",
        "kill",
        "death",
        "me",
        "team",
        "revive",
        "rank",
        "location",
        "roster",
        "match_summary",
        "kill_feed",
        "damage",
        "inventory",
        "match_info",
        "game_info",
        "localization",
    ],
    21570: [
        "gep_internal",
        "match_info",
        "me",
        "roster",
        "store",
        "board",
        "bench",
        "carousel",
        "live_client_data",
    ],
    21620: ["gep_internal", "game_client_data", "match_info"],
    21634: ["gep_internal", "match_info", "game_info"],
    21640: ["gep_internal", "game_info", "me", "kill", "death", "match_info", "info"],
    21656: ["gep_internal", "game_info", "match_info"],
    21816: ["gep_internal", "game_info"],
    21848: ["gep_internal", "game_info", "match_info"],
    21854: [
        "gep_internal",
        "match_info",
        "game_info",
        "kill",
        "death",
        "assist",
    ],
    21864: ["gep_internal", "game_info", "match_info", "location"],
    21876: ["gep_internal", "match_info", "game_info", "me", "kill", "death"],
    22088: ["gep_internal", "game_info", "match_info", "location"],
    22176: ["gep_internal", "match_info", "game_info"],
    22328: ["gep_internal", "match_info", "game_info"],
    22584: ["gep_internal", "match_info"],
    22638: ["gep_internal", "match_info", "location"],
    22700: ["gep_internal", "match_info", "game_info", "location", "me"],
    22730: ["gep_internal", "match_info", "live_data", "match_start", "match_end", "kill", "death", "assist", "kill_feed", "round_start", "round_end"],
    22804: ["gep_internal", "game_info", "match_info"],
    22848: [
        "gep_internal",
        "summoner_info",
        "gameMode",
        "teams",
        "gold",
        "minions",
        "matchState",
        "level",
        "kill",
        "death",
        "respawn",
        "assist",
        "abilities",
        "counters",
        "match_info",
        "live_client_data",
        "heal",
        "damage",
        "jungle_camps",
        "team_frames",
        "chat",
        "announcer",
    ],
    22894: ["gep_internal", "match_info", "game_info"],
    23424: ["gep_internal", "match_info", "game_info"],
    23478: ["gep_internal", "game_info", "match_info"],
    23522: ["gep_internal", "game_info", "match_info"],
    23930: ["gep_internal", "game_info", "match_info"],
    23944: ["gep_internal", "game_info", "match_info", "location"],
    24000: ["gep_internal", "game_info", "match_info"],
    24110: ["gep_internal", "game_info", "match_info"],
    24300: ["gep_internal", "game_info", "match_info"],
    24346: ["gep_internal", "match_info", "game_info"],
    24482: ["gep_internal", "game_info", "match_info"],
    24504: ["gep_internal", "game_info", "match_info"],
    24542: ["gep_internal", "game_info", "match_info"],
    24548: ["gep_internal", "match_info", "game_info"],
    24886: ["gep_internal", "me", "match_info", "death", "kill", "game_info"],
    24890: ["gep_internal", "match_info", "game_info"],
    25446: ["gep_internal", "game_info", "match_info"],
    25448: ["gep_internal", "match_info", "game_info"],
    25610: ["gep_internal", "game_info", "match_info", "location"],
    25884: ["gep_internal", "match_info", "game_info"],
    25918: ["gep_internal", "match_info", "game_info"],
    26092: ["gep_internal", "game_info", "match_info"],
    26120: ["gep_internal", "game_info", "match_info"],
    26462: ["gep_internal", "game_info", "match_info"],
    26840: ["gep_internal", "game_info", "match_info"],
    215561: [
        "gep_internal",
        "live_client_data",
        "matchState",
        "summoner_info",
        "match",
        "match_info",
        "augments",
        "damage",
        "heal",
        "teams",
    ],
    215701: [
        "gep_internal",
        "live_client_data",
        "carousel",
        "bench",
        "board",
        "store",
        "roster",
        "me",
        "match_info",
        "augments",
    ],
    234241: ["gep_internal", "game_info", "match_info"],
};
exports.interestingFeatures = interestingFeatures;
const windowNames = {
    desktop: "desktop",
};
exports.windowNames = windowNames;


/***/ }),

/***/ "./src/services/config.ts":
/*!********************************!*\
  !*** ./src/services/config.ts ***!
  \********************************/
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Config = void 0;
class Config {
    static instance() {
        if (!Config._instance) {
            Config._instance = new Config();
        }
        return Config._instance;
    }
    constructor() {
        this._errors = {};
        this._webhookUrl = window.localStorage.webhook_url || "";
        const storedThrottle = new Number(window.localStorage.throttle).valueOf();
        if (isNaN(storedThrottle)) {
            this._throttle = 500;
        }
        else {
            this._throttle = storedThrottle;
        }
    }
    getWebhookUrl() {
        return this._webhookUrl;
    }
    getThrottle() {
        return this._throttle;
    }
    getErrors() {
        return this._errors;
    }
    isValid() {
        return this._webhookUrl != "" && Number.isInteger(this._throttle);
    }
    save(webhookUrl, throttle) {
        this._errors = {};
        if (!this._validateWebhookUrl(webhookUrl) ||
            !this._validateThrottle(throttle)) {
            return false;
        }
        this._webhookUrl = window.localStorage.webhook_url = webhookUrl;
        this._throttle = window.localStorage.throttle = new Number(throttle).valueOf();
        return true;
    }
    _validateWebhookUrl(value) {
        let value_url;
        try {
            value_url = new URL(value);
        }
        catch (_) {
            this._errors["webhook_url"] = "Value is not a valid URL";
            return false;
        }
        if (!(value_url.protocol == "https:" &&
            value_url.host == "hooks.nabu.casa") &&
            !(value_url.protocol == "http:" &&
                value_url.hostname.endsWith(".local"))) {
            this._errors["webhook_url"] =
                "Value must be a https://hooks.nabu.casa or .local URL";
            return false;
        }
        return true;
    }
    _validateThrottle(value) {
        let value_number = new Number(value).valueOf();
        if (isNaN(value_number)) {
            this._errors["throttle"] = "Throttle value is not a number";
            return false;
        }
        if (!Number.isInteger(value_number)) {
            this._errors["throttle"] =
                "Throttle value is not an integer. Please don't use decimals.";
            return false;
        }
        return true;
    }
}
exports.Config = Config;


/***/ }),

/***/ "./src/services/eventbus.ts":
/*!**********************************!*\
  !*** ./src/services/eventbus.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.EventBus = void 0;
class EventBus {
    constructor() {
        this._listeners = [];
    }
    addListener(eventHandler) {
        this._listeners.push(eventHandler);
    }
    removeListener(eventHandler) {
        const index = this._listeners.indexOf(eventHandler);
        if (index > -1) {
            this._listeners.splice(index, 1);
        }
    }
    trigger(eventName, eventValue) {
        this._listeners.forEach((listener) => listener(eventName, eventValue));
    }
}
exports.EventBus = EventBus;


/***/ }),

/***/ "./src/services/publisher.ts":
/*!***********************************!*\
  !*** ./src/services/publisher.ts ***!
  \***********************************/
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Publisher = void 0;
class Publisher {
    constructor(config) {
        this.active = false;
        this._events = [];
        this._config = config;
    }
    start() {
        this.active = true;
        this.setTimeout();
    }
    setTimeout() {
        this.timeout = setTimeout(() => {
            this.eventuallySend();
            if (this.active) {
                this.setTimeout();
            }
        }, this._config.getThrottle());
    }
    stop() {
        this.active = false;
        if (this.timeout) {
            clearTimeout(this.timeout);
        }
        this.timeout = null;
    }
    push(dataType, gameId, gameName, gameShortName, data) {
        this._events.push({
            type: dataType,
            gameId: gameId,
            gameName: gameName,
            gameShortName: gameShortName,
            data: data,
        });
    }
    eventuallySend() {
        const length = this._events.length;
        if (length > 0) {
            const self = this;
            const events = [];
            Array(length)
                .fill(null)
                .map(function () {
                events.push(self._events.shift());
            });
            fetch(this._config.getWebhookUrl(), {
                headers: { "Content-Type": "application/json" },
                method: "POST",
                body: JSON.stringify(events),
            }).catch(function (err) {
                overwolf.windows
                    .getMainWindow()
                    ._overwolfEventBus.trigger("log", "Error sending events: " + err);
            });
        }
    }
}
exports.Publisher = Publisher;


/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
var exports = __webpack_exports__;
/*!**************************************!*\
  !*** ./src/background/background.ts ***!
  \**************************************/

Object.defineProperty(exports, "__esModule", ({ value: true }));
const consts_1 = __webpack_require__(/*! ../consts */ "./src/consts.ts");
const overwolf_api_ts_1 = __webpack_require__(/*! @overwolf/overwolf-api-ts */ "./node_modules/@overwolf/overwolf-api-ts/dist/index.js");
const config_1 = __webpack_require__(/*! ../services/config */ "./src/services/config.ts");
const eventbus_1 = __webpack_require__(/*! ../services/eventbus */ "./src/services/eventbus.ts");
const publisher_1 = __webpack_require__(/*! ../services/publisher */ "./src/services/publisher.ts");
class BackgroundController {
    constructor() {
        this._currentGameId = null;
        this._currentGameName = "";
        this._currentGameShortName = "";
        this._config = config_1.Config.instance();
        this._desktopWindow = new overwolf_api_ts_1.OWWindow(consts_1.windowNames.desktop);
        this._eventBus = new eventbus_1.EventBus();
        this._publisher = new publisher_1.Publisher(this._config);
    }
    static instance() {
        if (BackgroundController._instance == null) {
            BackgroundController._instance = new BackgroundController();
        }
        return BackgroundController._instance;
    }
    async run() {
        window._overwolfEventBus = this._eventBus;
        this._desktopWindow.restore();
        overwolf.games.onGameInfoUpdated.addListener((e) => {
            this.onGameInfoUpdated(e);
        });
        overwolf.games.events.onError.addListener((e) => {
            this._eventBus.trigger("error", "APP: " + JSON.stringify(e));
        });
    }
    onGameInfoUpdated(e) {
        if (e && e.gameInfo) {
            if (e.gameInfo.isRunning == false) {
                if (this._gameEventHelper != null) {
                    this.stopListening(e);
                }
                return;
            }
            if (e.gameInfo.classId &&
                e.gameInfo.classId != this._currentGameId &&
                e.gameInfo.classId in consts_1.interestingFeatures &&
                this._gameEventHelper == null) {
                this.startListening(e.gameInfo.classId, e.gameInfo.title, e.gameInfo.shortTitle);
            }
        }
    }
    startListening(gameId, gameName, gameShortName) {
        if (this._config.isValid() == false) {
            return;
        }
        const unionFeatures = Array.from(new Set([
            ...(consts_1.interestingFeatures[gameId] || []),
            "gep_internal", "game_info", "match_info", "summoner_info", "gameMode", "teams", "gold", "minions", 
            "matchState", "level", "kill", "death", "respawn", "abilities", "counters", "live_client_data", 
            "heal", "damage", "jungle_camps", "team_frames", "chat", "announcer", "panel_location", "party", 
            "roster", "game_state_changed", "match_ended", "assist", "cs", "hero_attributes_skilled", 
            "hero_ability_skilled", "hero_ability_used", "me", "game", "match_state_changed", "clock_time_changed", 
            "game_state", "mods", "collection", "scene_state", "decks", "match", "arena", "stats", 
            "teamGoal", "opposingTeamGoal", "training", "defuser", "game_flow", "champ_select", "lobby_info", 
            "end_game", "lcu_info", "rank", "location", "team", "phase", "map", "revived", "killer", 
            "victimName", "items", "killed", "player", "feed", "connection", "portal", "augments", 
            "match_summary", "kill_feed", "inventory", "localization", "carousel", "bench", "board", 
            "store", "game_client_data", "match_start", "match_end", "headshot", "team_round_win", 
            "bomb_planted", "bomb_change", "reloading", "fired", "weapon_change", "weapon_acquired", 
            "info", "player_activity_change", "team_set", "replay", "mvp", "scoreboard", "daytime_changed", 
            "ward_purchase_cooldown_changed", "hero_leveled_up", "hero_respawned", "hero_buyback_info_changed", 
            "hero_boughtback", "hero_health_mana_info", "hero_status_effect_changed", "hero_ability_cooldown_changed", 
            "hero_ability_changed", "hero_item_cooldown_changed", "hero_item_changed", "hero_item_used", 
            "hero_item_consumed", "hero_item_charged", "hero_pool", "match_detected", "revive"
        ]));
        this._gameEventHelper = new overwolf_api_ts_1.OWGamesEvents({
            onInfoUpdates: this.publishInfo.bind(this),
            onNewEvents: this.publishEvent.bind(this),
        }, unionFeatures);
        this._publisher.start();
        this._currentGameId = gameId;
        this._currentGameName = gameName;
        this._currentGameShortName = gameShortName;
        this._publisher.push("game_start", gameId, gameName, gameShortName, { status: "started" });
        this._publisher.eventuallySend();
        this._gameEventHelper.start();
        this._eventBus.trigger("log", "APP: Game event listener started for title: " + gameName);
    }
    stopListening(e) {
        this._publisher.push("game_stop", this._currentGameId, this._currentGameName, this._currentGameShortName, e);
        this._publisher.eventuallySend();
        this._gameEventHelper.stop();
        this._publisher.stop();
        this._gameEventHelper = null;
        this._currentGameId = null;
        this._currentGameName = "";
        this._currentGameShortName = "";
        this._eventBus.trigger("log", "APP: Game event listener stopped: " + JSON.stringify(e));
    }
    publishInfo(data) {
        this._tryDecodeStringifiedJSON(data);
        this._eventBus.trigger("log", "INFO: " + JSON.stringify(data));
        this._publisher.push("info", this._currentGameId, this._currentGameName, this._currentGameShortName, data);
    }
    publishEvent(data) {
        this._tryDecodeStringifiedJSON(data);
        this._eventBus.trigger("log", "EVENT: " + JSON.stringify(data));
        this._publisher.push("event", this._currentGameId, this._currentGameName, this._currentGameShortName, data);
    }
    _tryDecodeStringifiedJSON(data) {
        for (let key in data) {
            if (typeof data[key] == "object") {
                this._tryDecodeStringifiedJSON(data[key]);
            }
            else if (typeof data[key] == "string") {
                try {
                    data[key] = JSON.parse(data[key]);
                }
                catch (_) { }
            }
        }
    }
}
BackgroundController._instance = null;

// Registration now done via WebSocket register event on connect
function connectToSettingsManager() {
  const appName = 'HomeAssistant Game Events';
  let smWs = null;
  const _connect = () => {
    try {
      smWs = new WebSocket('ws://127.0.0.1:60236');
      smWs.onopen = () => {
        console.log('[HomeAssistant-Events] Connected to Settings Manager WebSocket.');
        smWs.send(JSON.stringify({ event: 'register', app: appName, icon: 'icons/IconMouseOver.png', settings: [
          { key: 'webhook_url', label: 'HomeAssistant Webhook URL', description: 'The webhook URL of your HomeAssistant automation trigger.', type: 'text', category: 'General', default: '' },
          { key: 'throttle', label: 'Throttle (ms)', description: 'Minimum delay between event updates sent to HomeAssistant.', type: 'number', category: 'General', default: 500 }
        ] }));
        window.smWs = smWs; // expose for desktop.js
      };
      smWs.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data && data.event === 'settings-changed' && data.app === appName) {
            console.log('[HomeAssistant-Events] WS Settings update received:', JSON.stringify(data.values));
            applySettingsUpdate(data.values);
          }
        } catch (e) {
          console.error('[HomeAssistant-Events] Error parsing WS message:', e);
        }
      };
      smWs.onclose = () => {
        console.warn('[HomeAssistant-Events] Settings Manager WS disconnected. Reconnecting in 5s...');
        window.smWs = null;
        setTimeout(_connect, 5000);
      };
      smWs.onerror = () => {
        if (smWs) smWs.close();
      };
    } catch (err) {
      console.error('[HomeAssistant-Events] failed to connect to Settings Manager WS:', err);
      setTimeout(_connect, 5000);
    }
  };
  _connect();
}

function applySettingsUpdate(vals) {
  if (!vals) return;
  const updated = {};
  if (vals.webhook_url !== undefined) updated.webhook_url = vals.webhook_url;
  if (vals.throttle !== undefined) updated.throttle = parseInt(vals.throttle, 10);
  if (Object.keys(updated).length > 0) {
    const config = config_1.Config.instance();
    const oldWebhook = config.getWebhookUrl();
    const oldThrottle = config.getThrottle();
    const currentWebhook = updated.webhook_url !== undefined ? updated.webhook_url : oldWebhook;
    const currentThrottle = updated.throttle !== undefined ? updated.throttle : oldThrottle;
    if (currentWebhook !== oldWebhook || currentThrottle !== oldThrottle) {
      config.save(currentWebhook, currentThrottle);
      overwolf.windows.sendMessage('desktop', 'settings-changed', {}, () => {});
    }
  }
}

connectToSettingsManager();
BackgroundController.instance().run();

})();

/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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SUFBSSxDQUFDLEdBQUcsQ0FBQyxJQUFJLFFBQVEsRUFBRSxDQUFDO2dCQUV0QyxJQUFJLENBQUM7b0JBQ0QsSUFBSSxDQUFDLEdBQUcsQ0FBQyxHQUFHLElBQUksQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDO2dCQUNyQyxDQUFDO2dCQUFDLE9BQU8sQ0FBQyxFQUFFLENBQUMsRUFBQztZQUNsQixDQUFDO1FBQ0wsQ0FBQztJQUNMLENBQUM7O0FBbEtjLDhCQUFTLEdBQW1DLElBQUk7QUFxS25FLG9CQUFvQixDQUFDLFFBQVEsRUFBRSxDQUFDLEdBQUcsRUFBRSIsInNvdXJjZXMiOlsid2VicGFjazovL2hvbWVhc3Npc3RhbnQtd2ViaG9vay8uL25vZGVfbW9kdWxlcy9Ab3ZlcndvbGYvb3ZlcndvbGYtYXBpLXRzL2Rpc3QvaW5kZXguanMiLCJ3ZWJwYWNrOi8vaG9tZWFzc2lzdGFudC13ZWJob29rLy4vbm9kZV9tb2R1bGVzL0BvdmVyd29sZi9vdmVyd29sZi1hcGktdHMvZGlzdC9vdy1nYW1lLWxpc3RlbmVyLmpzIiwid2VicGFjazovL2hvbWVhc3Npc3RhbnQtd2ViaG9vay8uL25vZGVfbW9kdWxlcy9Ab3ZlcndvbGYvb3ZlcndvbGYtYXBpLXRzL2Rpc3Qvb3ctZ2FtZXMtZXZlbnRzLmpzIiwid2VicGFjazovL2hvbWVhc3Npc3RhbnQtd2ViaG9vay8uL25vZGVfbW9kdWxlcy9Ab3ZlcndvbGYvb3ZlcndvbGYtYXBpLXRzL2Rpc3Qvb3ctZ2FtZXMuanMiLCJ3ZWJwYWNrOi8vaG9tZWFzc2lzdGFudC13ZWJob29rLy4vbm9kZV9tb2R1bGVzL0BvdmVyd29sZi9vdmVyd29sZi1hcGktdHMvZGlzdC9vdy1ob3RrZXlzLmpzIiwid2VicGFjazovL2hvbWVhc3Npc3RhbnQtd2ViaG9vay8uL25vZGVfbW9kdWxlcy9Ab3ZlcndvbGYvb3ZlcndvbGYtYXBpLXRzL2Rpc3Qvb3ctbGlzdGVuZXIuanMiLCJ3ZWJwYWNrOi8vaG9tZWFzc2lzdGFudC13ZWJob29rLy4vbm9kZV9tb2R1bGVzL0BvdmVyd29sZi9vdmVyd29sZi1hcGktdHMvZGlzdC9vdy13aW5kb3cuanMiLCJ3ZWJwYWNrOi8vaG9tZWFzc2lzdGFudC13ZWJob29rLy4vbm9kZV9tb2R1bGVzL0BvdmVyd29sZi9vdmVyd29sZi1hcGktdHMvZGlzdC90aW1lci5qcyIsIndlYnBhY2s6Ly9ob21lYXNzaXN0YW50LXdlYmhvb2svLi9zcmMvY29uc3RzLnRzIiwid2VicGFjazovL2hvbWVhc3Npc3RhbnQtd2ViaG9vay8uL3NyYy9zZXJ2aWNlcy9jb25maWcudHMiLCJ3ZWJwYWNrOi8vaG9tZWFzc2lzdGFudC13ZWJob29rLy4vc3JjL3NlcnZpY2VzL2V2ZW50YnVzLnRzIiwid2VicGFjazovL2hvbWVhc3Npc3RhbnQtd2ViaG9vay8uL3NyYy9zZXJ2aWNlcy9wdWJsaXNoZXIudHMiLCJ3ZWJwYWNrOi8vaG9tZWFzc2lzdGFudC13ZWJob29rL3dlYnBhY2svYm9vdHN0cmFwIiwid2VicGFjazovL2hvbWVhc3Npc3RhbnQtd2ViaG9vay8uL3NyYy9iYWNrZ3JvdW5kL2JhY2tncm91bmQudHMiXSwic291cmNlc0NvbnRlbnQiOlsiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19jcmVhdGVCaW5kaW5nID0gKHRoaXMgJiYgdGhpcy5fX2NyZWF0ZUJpbmRpbmcpIHx8IChPYmplY3QuY3JlYXRlID8gKGZ1bmN0aW9uKG8sIG0sIGssIGsyKSB7XG4gICAgaWYgKGsyID09PSB1bmRlZmluZWQpIGsyID0gaztcbiAgICB2YXIgZGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IobSwgayk7XG4gICAgaWYgKCFkZXNjIHx8IChcImdldFwiIGluIGRlc2MgPyAhbS5fX2VzTW9kdWxlIDogZGVzYy53cml0YWJsZSB8fCBkZXNjLmNvbmZpZ3VyYWJsZSkpIHtcbiAgICAgIGRlc2MgPSB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24oKSB7IHJldHVybiBtW2tdOyB9IH07XG4gICAgfVxuICAgIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShvLCBrMiwgZGVzYyk7XG59KSA6IChmdW5jdGlvbihvLCBtLCBrLCBrMikge1xuICAgIGlmIChrMiA9PT0gdW5kZWZpbmVkKSBrMiA9IGs7XG4gICAgb1trMl0gPSBtW2tdO1xufSkpO1xudmFyIF9fZXhwb3J0U3RhciA9ICh0aGlzICYmIHRoaXMuX19leHBvcnRTdGFyKSB8fCBmdW5jdGlvbihtLCBleHBvcnRzKSB7XG4gICAgZm9yICh2YXIgcCBpbiBtKSBpZiAocCAhPT0gXCJkZWZhdWx0XCIgJiYgIU9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChleHBvcnRzLCBwKSkgX19jcmVhdGVCaW5kaW5nKGV4cG9ydHMsIG0sIHApO1xufTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbl9fZXhwb3J0U3RhcihyZXF1aXJlKFwiLi9vdy1nYW1lLWxpc3RlbmVyXCIpLCBleHBvcnRzKTtcbl9fZXhwb3J0U3RhcihyZXF1aXJlKFwiLi9vdy1nYW1lcy1ldmVudHNcIiksIGV4cG9ydHMpO1xuX19leHBvcnRTdGFyKHJlcXVpcmUoXCIuL293LWdhbWVzXCIpLCBleHBvcnRzKTtcbl9fZXhwb3J0U3RhcihyZXF1aXJlKFwiLi9vdy1ob3RrZXlzXCIpLCBleHBvcnRzKTtcbl9fZXhwb3J0U3RhcihyZXF1aXJlKFwiLi9vdy1saXN0ZW5lclwiKSwgZXhwb3J0cyk7XG5fX2V4cG9ydFN0YXIocmVxdWlyZShcIi4vb3ctd2luZG93XCIpLCBleHBvcnRzKTtcbiIsIlwidXNlIHN0cmljdFwiO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy5PV0dhbWVMaXN0ZW5lciA9IHZvaWQgMDtcbmNvbnN0IG93X2xpc3RlbmVyXzEgPSByZXF1aXJlKFwiLi9vdy1saXN0ZW5lclwiKTtcbmNsYXNzIE9XR2FtZUxpc3RlbmVyIGV4dGVuZHMgb3dfbGlzdGVuZXJfMS5PV0xpc3RlbmVyIHtcbiAgICBjb25zdHJ1Y3RvcihkZWxlZ2F0ZSkge1xuICAgICAgICBzdXBlcihkZWxlZ2F0ZSk7XG4gICAgICAgIHRoaXMub25HYW1lSW5mb1VwZGF0ZWQgPSAodXBkYXRlKSA9PiB7XG4gICAgICAgICAgICBpZiAoIXVwZGF0ZSB8fCAhdXBkYXRlLmdhbWVJbmZvKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKCF1cGRhdGUucnVubmluZ0NoYW5nZWQgJiYgIXVwZGF0ZS5nYW1lQ2hhbmdlZCkge1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh1cGRhdGUucmVhc29uLmluY2x1ZGVzKFwiZ2FtZUxhdW5jaGVkXCIpKSB7XG4gICAgICAgICAgICAgICAgaWYgKHRoaXMuX2RlbGVnYXRlLm9uR2FtZVN0YXJ0ZWQpIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5fZGVsZWdhdGUub25HYW1lU3RhcnRlZCh1cGRhdGUuZ2FtZUluZm8pO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGVsc2UgaWYgKHVwZGF0ZS5yZWFzb24uaW5jbHVkZXMoXCJnYW1lVGVybWluYXRlZFwiKSkge1xuICAgICAgICAgICAgICAgIGlmICh0aGlzLl9kZWxlZ2F0ZS5vbkdhbWVFbmRlZCkge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLl9kZWxlZ2F0ZS5vbkdhbWVFbmRlZCh1cGRhdGUuZ2FtZUluZm8pO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfTtcbiAgICAgICAgdGhpcy5vblJ1bm5pbmdHYW1lSW5mbyA9IChpbmZvKSA9PiB7XG4gICAgICAgICAgICBpZiAoIWluZm8pIHtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoaW5mby5pc1J1bm5pbmcpIHtcbiAgICAgICAgICAgICAgICBpZiAodGhpcy5fZGVsZWdhdGUub25HYW1lU3RhcnRlZCkge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLl9kZWxlZ2F0ZS5vbkdhbWVTdGFydGVkKGluZm8pO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfTtcbiAgICB9XG4gICAgc3RhcnQoKSB7XG4gICAgICAgIHN1cGVyLnN0YXJ0KCk7XG4gICAgICAgIG92ZXJ3b2xmLmdhbWVzLm9uR2FtZUluZm9VcGRhdGVkLmFkZExpc3RlbmVyKHRoaXMub25HYW1lSW5mb1VwZGF0ZWQpO1xuICAgICAgICBvdmVyd29sZi5nYW1lcy5nZXRSdW5uaW5nR2FtZUluZm8odGhpcy5vblJ1bm5pbmdHYW1lSW5mbyk7XG4gICAgfVxuICAgIHN0b3AoKSB7XG4gICAgICAgIG92ZXJ3b2xmLmdhbWVzLm9uR2FtZUluZm9VcGRhdGVkLnJlbW92ZUxpc3RlbmVyKHRoaXMub25HYW1lSW5mb1VwZGF0ZWQpO1xuICAgIH1cbn1cbmV4cG9ydHMuT1dHYW1lTGlzdGVuZXIgPSBPV0dhbWVMaXN0ZW5lcjtcbiIsIlwidXNlIHN0cmljdFwiO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy5PV0dhbWVzRXZlbnRzID0gdm9pZCAwO1xuY29uc3QgdGltZXJfMSA9IHJlcXVpcmUoXCIuL3RpbWVyXCIpO1xuY2xhc3MgT1dHYW1lc0V2ZW50cyB7XG4gICAgY29uc3RydWN0b3IoZGVsZWdhdGUsIHJlcXVpcmVkRmVhdHVyZXMsIGZlYXR1cmVSZXRyaWVzID0gMTApIHtcbiAgICAgICAgdGhpcy5vbkluZm9VcGRhdGVzID0gKGluZm8pID0+IHtcbiAgICAgICAgICAgIHRoaXMuX2RlbGVnYXRlLm9uSW5mb1VwZGF0ZXMoaW5mby5pbmZvKTtcbiAgICAgICAgfTtcbiAgICAgICAgdGhpcy5vbk5ld0V2ZW50cyA9IChlKSA9PiB7XG4gICAgICAgICAgICB0aGlzLl9kZWxlZ2F0ZS5vbk5ld0V2ZW50cyhlKTtcbiAgICAgICAgfTtcbiAgICAgICAgdGhpcy5fZGVsZWdhdGUgPSBkZWxlZ2F0ZTtcbiAgICAgICAgdGhpcy5fcmVxdWlyZWRGZWF0dXJlcyA9IHJlcXVpcmVkRmVhdHVyZXM7XG4gICAgICAgIHRoaXMuX2ZlYXR1cmVSZXRyaWVzID0gZmVhdHVyZVJldHJpZXM7XG4gICAgfVxuICAgIGFzeW5jIGdldEluZm8oKSB7XG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4ge1xuICAgICAgICAgICAgb3ZlcndvbGYuZ2FtZXMuZXZlbnRzLmdldEluZm8ocmVzb2x2ZSk7XG4gICAgICAgIH0pO1xuICAgIH1cbiAgICBhc3luYyBzZXRSZXF1aXJlZEZlYXR1cmVzKCkge1xuICAgICAgICBsZXQgdHJpZXMgPSAxLCByZXN1bHQ7XG4gICAgICAgIHdoaWxlICh0cmllcyA8PSB0aGlzLl9mZWF0dXJlUmV0cmllcykge1xuICAgICAgICAgICAgcmVzdWx0ID0gYXdhaXQgbmV3IFByb21pc2UocmVzb2x2ZSA9PiB7XG4gICAgICAgICAgICAgICAgb3ZlcndvbGYuZ2FtZXMuZXZlbnRzLnNldFJlcXVpcmVkRmVhdHVyZXModGhpcy5fcmVxdWlyZWRGZWF0dXJlcywgcmVzb2x2ZSk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIGlmIChyZXN1bHQuc3RhdHVzID09PSAnc3VjY2VzcycpIHtcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZygnc2V0UmVxdWlyZWRGZWF0dXJlcygpOiBzdWNjZXNzOiAnICsgSlNPTi5zdHJpbmdpZnkocmVzdWx0LCBudWxsLCAyKSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuIChyZXN1bHQuc3VwcG9ydGVkRmVhdHVyZXMubGVuZ3RoID4gMCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBhd2FpdCB0aW1lcl8xLlRpbWVyLndhaXQoMzAwMCk7XG4gICAgICAgICAgICB0cmllcysrO1xuICAgICAgICB9XG4gICAgICAgIGNvbnNvbGUud2Fybignc2V0UmVxdWlyZWRGZWF0dXJlcygpOiBmYWlsdXJlIGFmdGVyICcgKyB0cmllcyArICcgdHJpZXMnICsgSlNPTi5zdHJpbmdpZnkocmVzdWx0LCBudWxsLCAyKSk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgcmVnaXN0ZXJFdmVudHMoKSB7XG4gICAgICAgIHRoaXMudW5SZWdpc3RlckV2ZW50cygpO1xuICAgICAgICBvdmVyd29sZi5nYW1lcy5ldmVudHMub25JbmZvVXBkYXRlczIuYWRkTGlzdGVuZXIodGhpcy5vbkluZm9VcGRhdGVzKTtcbiAgICAgICAgb3ZlcndvbGYuZ2FtZXMuZXZlbnRzLm9uTmV3RXZlbnRzLmFkZExpc3RlbmVyKHRoaXMub25OZXdFdmVudHMpO1xuICAgIH1cbiAgICB1blJlZ2lzdGVyRXZlbnRzKCkge1xuICAgICAgICBvdmVyd29sZi5nYW1lcy5ldmVudHMub25JbmZvVXBkYXRlczIucmVtb3ZlTGlzdGVuZXIodGhpcy5vbkluZm9VcGRhdGVzKTtcbiAgICAgICAgb3ZlcndvbGYuZ2FtZXMuZXZlbnRzLm9uTmV3RXZlbnRzLnJlbW92ZUxpc3RlbmVyKHRoaXMub25OZXdFdmVudHMpO1xuICAgIH1cbiAgICBhc3luYyBzdGFydCgpIHtcbiAgICAgICAgY29uc29sZS5sb2coYFtvdy1nYW1lLWV2ZW50c10gU1RBUlRgKTtcbiAgICAgICAgdGhpcy5yZWdpc3RlckV2ZW50cygpO1xuICAgICAgICBhd2FpdCB0aGlzLnNldFJlcXVpcmVkRmVhdHVyZXMoKTtcbiAgICAgICAgY29uc3QgeyByZXMsIHN0YXR1cyB9ID0gYXdhaXQgdGhpcy5nZXRJbmZvKCk7XG4gICAgICAgIGlmIChyZXMgJiYgc3RhdHVzID09PSAnc3VjY2VzcycpIHtcbiAgICAgICAgICAgIHRoaXMub25JbmZvVXBkYXRlcyh7IGluZm86IHJlcyB9KTtcbiAgICAgICAgfVxuICAgIH1cbiAgICBzdG9wKCkge1xuICAgICAgICBjb25zb2xlLmxvZyhgW293LWdhbWUtZXZlbnRzXSBTVE9QYCk7XG4gICAgICAgIHRoaXMudW5SZWdpc3RlckV2ZW50cygpO1xuICAgIH1cbn1cbmV4cG9ydHMuT1dHYW1lc0V2ZW50cyA9IE9XR2FtZXNFdmVudHM7XG4iLCJcInVzZSBzdHJpY3RcIjtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMuT1dHYW1lcyA9IHZvaWQgMDtcbmNsYXNzIE9XR2FtZXMge1xuICAgIHN0YXRpYyBnZXRSdW5uaW5nR2FtZUluZm8oKSB7XG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4ge1xuICAgICAgICAgICAgb3ZlcndvbGYuZ2FtZXMuZ2V0UnVubmluZ0dhbWVJbmZvKHJlc29sdmUpO1xuICAgICAgICB9KTtcbiAgICB9XG4gICAgc3RhdGljIGNsYXNzSWRGcm9tR2FtZUlkKGdhbWVJZCkge1xuICAgICAgICBsZXQgY2xhc3NJZCA9IE1hdGguZmxvb3IoZ2FtZUlkIC8gMTApO1xuICAgICAgICByZXR1cm4gY2xhc3NJZDtcbiAgICB9XG4gICAgc3RhdGljIGFzeW5jIGdldFJlY2VudGx5UGxheWVkR2FtZXMobGltaXQgPSAzKSB7XG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4ge1xuICAgICAgICAgICAgaWYgKCFvdmVyd29sZi5nYW1lcy5nZXRSZWNlbnRseVBsYXllZEdhbWVzKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHJlc29sdmUobnVsbCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBvdmVyd29sZi5nYW1lcy5nZXRSZWNlbnRseVBsYXllZEdhbWVzKGxpbWl0LCByZXN1bHQgPT4ge1xuICAgICAgICAgICAgICAgIHJlc29sdmUocmVzdWx0LmdhbWVzKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9KTtcbiAgICB9XG4gICAgc3RhdGljIGFzeW5jIGdldEdhbWVEQkluZm8oZ2FtZUNsYXNzSWQpIHtcbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiB7XG4gICAgICAgICAgICBvdmVyd29sZi5nYW1lcy5nZXRHYW1lREJJbmZvKGdhbWVDbGFzc0lkLCByZXNvbHZlKTtcbiAgICAgICAgfSk7XG4gICAgfVxufVxuZXhwb3J0cy5PV0dhbWVzID0gT1dHYW1lcztcbiIsIlwidXNlIHN0cmljdFwiO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy5PV0hvdGtleXMgPSB2b2lkIDA7XG5jbGFzcyBPV0hvdGtleXMge1xuICAgIGNvbnN0cnVjdG9yKCkgeyB9XG4gICAgc3RhdGljIGdldEhvdGtleVRleHQoaG90a2V5SWQsIGdhbWVJZCkge1xuICAgICAgICByZXR1cm4gbmV3IFByb21pc2UocmVzb2x2ZSA9PiB7XG4gICAgICAgICAgICBvdmVyd29sZi5zZXR0aW5ncy5ob3RrZXlzLmdldChyZXN1bHQgPT4ge1xuICAgICAgICAgICAgICAgIGlmIChyZXN1bHQgJiYgcmVzdWx0LnN1Y2Nlc3MpIHtcbiAgICAgICAgICAgICAgICAgICAgbGV0IGhvdGtleTtcbiAgICAgICAgICAgICAgICAgICAgaWYgKGdhbWVJZCA9PT0gdW5kZWZpbmVkKVxuICAgICAgICAgICAgICAgICAgICAgICAgaG90a2V5ID0gcmVzdWx0Lmdsb2JhbHMuZmluZChoID0+IGgubmFtZSA9PT0gaG90a2V5SWQpO1xuICAgICAgICAgICAgICAgICAgICBlbHNlIGlmIChyZXN1bHQuZ2FtZXMgJiYgcmVzdWx0LmdhbWVzW2dhbWVJZF0pXG4gICAgICAgICAgICAgICAgICAgICAgICBob3RrZXkgPSByZXN1bHQuZ2FtZXNbZ2FtZUlkXS5maW5kKGggPT4gaC5uYW1lID09PSBob3RrZXlJZCk7XG4gICAgICAgICAgICAgICAgICAgIGlmIChob3RrZXkpXG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gcmVzb2x2ZShob3RrZXkuYmluZGluZyk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHJlc29sdmUoJ1VOQVNTSUdORUQnKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9KTtcbiAgICB9XG4gICAgc3RhdGljIG9uSG90a2V5RG93bihob3RrZXlJZCwgYWN0aW9uKSB7XG4gICAgICAgIG92ZXJ3b2xmLnNldHRpbmdzLmhvdGtleXMub25QcmVzc2VkLmFkZExpc3RlbmVyKChyZXN1bHQpID0+IHtcbiAgICAgICAgICAgIGlmIChyZXN1bHQgJiYgcmVzdWx0Lm5hbWUgPT09IGhvdGtleUlkKVxuICAgICAgICAgICAgICAgIGFjdGlvbihyZXN1bHQpO1xuICAgICAgICB9KTtcbiAgICB9XG59XG5leHBvcnRzLk9XSG90a2V5cyA9IE9XSG90a2V5cztcbiIsIlwidXNlIHN0cmljdFwiO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy5PV0xpc3RlbmVyID0gdm9pZCAwO1xuY2xhc3MgT1dMaXN0ZW5lciB7XG4gICAgY29uc3RydWN0b3IoZGVsZWdhdGUpIHtcbiAgICAgICAgdGhpcy5fZGVsZWdhdGUgPSBkZWxlZ2F0ZTtcbiAgICB9XG4gICAgc3RhcnQoKSB7XG4gICAgICAgIHRoaXMuc3RvcCgpO1xuICAgIH1cbn1cbmV4cG9ydHMuT1dMaXN0ZW5lciA9IE9XTGlzdGVuZXI7XG4iLCJcInVzZSBzdHJpY3RcIjtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMuT1dXaW5kb3cgPSB2b2lkIDA7XG5jbGFzcyBPV1dpbmRvdyB7XG4gICAgY29uc3RydWN0b3IobmFtZSA9IG51bGwpIHtcbiAgICAgICAgdGhpcy5fbmFtZSA9IG5hbWU7XG4gICAgICAgIHRoaXMuX2lkID0gbnVsbDtcbiAgICB9XG4gICAgYXN5bmMgcmVzdG9yZSgpIHtcbiAgICAgICAgbGV0IHRoYXQgPSB0aGlzO1xuICAgICAgICByZXR1cm4gbmV3IFByb21pc2UoYXN5bmMgKHJlc29sdmUpID0+IHtcbiAgICAgICAgICAgIGF3YWl0IHRoYXQuYXNzdXJlT2J0YWluZWQoKTtcbiAgICAgICAgICAgIGxldCBpZCA9IHRoYXQuX2lkO1xuICAgICAgICAgICAgb3ZlcndvbGYud2luZG93cy5yZXN0b3JlKGlkLCByZXN1bHQgPT4ge1xuICAgICAgICAgICAgICAgIGlmICghcmVzdWx0LnN1Y2Nlc3MpXG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoYFtyZXN0b3JlXSAtIGFuIGVycm9yIG9jY3VycmVkLCB3aW5kb3dJZD0ke2lkfSwgcmVhc29uPSR7cmVzdWx0LmVycm9yfWApO1xuICAgICAgICAgICAgICAgIHJlc29sdmUoKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9KTtcbiAgICB9XG4gICAgYXN5bmMgbWluaW1pemUoKSB7XG4gICAgICAgIGxldCB0aGF0ID0gdGhpcztcbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlKGFzeW5jIChyZXNvbHZlKSA9PiB7XG4gICAgICAgICAgICBhd2FpdCB0aGF0LmFzc3VyZU9idGFpbmVkKCk7XG4gICAgICAgICAgICBsZXQgaWQgPSB0aGF0Ll9pZDtcbiAgICAgICAgICAgIG92ZXJ3b2xmLndpbmRvd3MubWluaW1pemUoaWQsICgpID0+IHsgfSk7XG4gICAgICAgICAgICByZXR1cm4gcmVzb2x2ZSgpO1xuICAgICAgICB9KTtcbiAgICB9XG4gICAgYXN5bmMgbWF4aW1pemUoKSB7XG4gICAgICAgIGxldCB0aGF0ID0gdGhpcztcbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlKGFzeW5jIChyZXNvbHZlKSA9PiB7XG4gICAgICAgICAgICBhd2FpdCB0aGF0LmFzc3VyZU9idGFpbmVkKCk7XG4gICAgICAgICAgICBsZXQgaWQgPSB0aGF0Ll9pZDtcbiAgICAgICAgICAgIG92ZXJ3b2xmLndpbmRvd3MubWF4aW1pemUoaWQsICgpID0+IHsgfSk7XG4gICAgICAgICAgICByZXR1cm4gcmVzb2x2ZSgpO1xuICAgICAgICB9KTtcbiAgICB9XG4gICAgYXN5bmMgaGlkZSgpIHtcbiAgICAgICAgbGV0IHRoYXQgPSB0aGlzO1xuICAgICAgICByZXR1cm4gbmV3IFByb21pc2UoYXN5bmMgKHJlc29sdmUpID0+IHtcbiAgICAgICAgICAgIGF3YWl0IHRoYXQuYXNzdXJlT2J0YWluZWQoKTtcbiAgICAgICAgICAgIGxldCBpZCA9IHRoYXQuX2lkO1xuICAgICAgICAgICAgb3ZlcndvbGYud2luZG93cy5oaWRlKGlkLCAoKSA9PiB7IH0pO1xuICAgICAgICAgICAgcmV0dXJuIHJlc29sdmUoKTtcbiAgICAgICAgfSk7XG4gICAgfVxuICAgIGFzeW5jIGNsb3NlKCkge1xuICAgICAgICBsZXQgdGhhdCA9IHRoaXM7XG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZShhc3luYyAocmVzb2x2ZSkgPT4ge1xuICAgICAgICAgICAgYXdhaXQgdGhhdC5hc3N1cmVPYnRhaW5lZCgpO1xuICAgICAgICAgICAgbGV0IGlkID0gdGhhdC5faWQ7XG4gICAgICAgICAgICBjb25zdCByZXN1bHQgPSBhd2FpdCB0aGlzLmdldFdpbmRvd1N0YXRlKCk7XG4gICAgICAgICAgICBpZiAocmVzdWx0LnN1Y2Nlc3MgJiZcbiAgICAgICAgICAgICAgICAocmVzdWx0LndpbmRvd19zdGF0ZSAhPT0gJ2Nsb3NlZCcpKSB7XG4gICAgICAgICAgICAgICAgYXdhaXQgdGhpcy5pbnRlcm5hbENsb3NlKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm4gcmVzb2x2ZSgpO1xuICAgICAgICB9KTtcbiAgICB9XG4gICAgZHJhZ01vdmUoZWxlbSkge1xuICAgICAgICBlbGVtLmNsYXNzTmFtZSA9IGVsZW0uY2xhc3NOYW1lICsgJyBkcmFnZ2FibGUnO1xuICAgICAgICBlbGVtLm9ubW91c2Vkb3duID0gZSA9PiB7XG4gICAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgICBvdmVyd29sZi53aW5kb3dzLmRyYWdNb3ZlKHRoaXMuX25hbWUpO1xuICAgICAgICB9O1xuICAgIH1cbiAgICBhc3luYyBnZXRXaW5kb3dTdGF0ZSgpIHtcbiAgICAgICAgbGV0IHRoYXQgPSB0aGlzO1xuICAgICAgICByZXR1cm4gbmV3IFByb21pc2UoYXN5bmMgKHJlc29sdmUpID0+IHtcbiAgICAgICAgICAgIGF3YWl0IHRoYXQuYXNzdXJlT2J0YWluZWQoKTtcbiAgICAgICAgICAgIGxldCBpZCA9IHRoYXQuX2lkO1xuICAgICAgICAgICAgb3ZlcndvbGYud2luZG93cy5nZXRXaW5kb3dTdGF0ZShpZCwgcmVzb2x2ZSk7XG4gICAgICAgIH0pO1xuICAgIH1cbiAgICBzdGF0aWMgYXN5bmMgZ2V0Q3VycmVudEluZm8oKSB7XG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZShhc3luYyAocmVzb2x2ZSkgPT4ge1xuICAgICAgICAgICAgb3ZlcndvbGYud2luZG93cy5nZXRDdXJyZW50V2luZG93KHJlc3VsdCA9PiB7XG4gICAgICAgICAgICAgICAgcmVzb2x2ZShyZXN1bHQud2luZG93KTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9KTtcbiAgICB9XG4gICAgb2J0YWluKCkge1xuICAgICAgICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgY2IgPSByZXMgPT4ge1xuICAgICAgICAgICAgICAgIGlmIChyZXMgJiYgcmVzLnN0YXR1cyA9PT0gXCJzdWNjZXNzXCIgJiYgcmVzLndpbmRvdyAmJiByZXMud2luZG93LmlkKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuX2lkID0gcmVzLndpbmRvdy5pZDtcbiAgICAgICAgICAgICAgICAgICAgaWYgKCF0aGlzLl9uYW1lKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLl9uYW1lID0gcmVzLndpbmRvdy5uYW1lO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIHJlc29sdmUocmVzLndpbmRvdyk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLl9pZCA9IG51bGw7XG4gICAgICAgICAgICAgICAgICAgIHJlamVjdCgpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH07XG4gICAgICAgICAgICBpZiAoIXRoaXMuX25hbWUpIHtcbiAgICAgICAgICAgICAgICBvdmVyd29sZi53aW5kb3dzLmdldEN1cnJlbnRXaW5kb3coY2IpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgb3ZlcndvbGYud2luZG93cy5vYnRhaW5EZWNsYXJlZFdpbmRvdyh0aGlzLl9uYW1lLCBjYik7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cbiAgICBhc3luYyBhc3N1cmVPYnRhaW5lZCgpIHtcbiAgICAgICAgbGV0IHRoYXQgPSB0aGlzO1xuICAgICAgICByZXR1cm4gbmV3IFByb21pc2UoYXN5bmMgKHJlc29sdmUpID0+IHtcbiAgICAgICAgICAgIGF3YWl0IHRoYXQub2J0YWluKCk7XG4gICAgICAgICAgICByZXR1cm4gcmVzb2x2ZSgpO1xuICAgICAgICB9KTtcbiAgICB9XG4gICAgYXN5bmMgaW50ZXJuYWxDbG9zZSgpIHtcbiAgICAgICAgbGV0IHRoYXQgPSB0aGlzO1xuICAgICAgICByZXR1cm4gbmV3IFByb21pc2UoYXN5bmMgKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgICAgICAgICAgYXdhaXQgdGhhdC5hc3N1cmVPYnRhaW5lZCgpO1xuICAgICAgICAgICAgbGV0IGlkID0gdGhhdC5faWQ7XG4gICAgICAgICAgICBvdmVyd29sZi53aW5kb3dzLmNsb3NlKGlkLCByZXMgPT4ge1xuICAgICAgICAgICAgICAgIGlmIChyZXMgJiYgcmVzLnN1Y2Nlc3MpXG4gICAgICAgICAgICAgICAgICAgIHJlc29sdmUoKTtcbiAgICAgICAgICAgICAgICBlbHNlXG4gICAgICAgICAgICAgICAgICAgIHJlamVjdChyZXMpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0pO1xuICAgIH1cbn1cbmV4cG9ydHMuT1dXaW5kb3cgPSBPV1dpbmRvdztcbiIsIlwidXNlIHN0cmljdFwiO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy5UaW1lciA9IHZvaWQgMDtcbmNsYXNzIFRpbWVyIHtcbiAgICBzdGF0aWMgYXN5bmMgd2FpdChpbnRlcnZhbEluTVMpIHtcbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlKHJlc29sdmUgPT4ge1xuICAgICAgICAgICAgc2V0VGltZW91dChyZXNvbHZlLCBpbnRlcnZhbEluTVMpO1xuICAgICAgICB9KTtcbiAgICB9XG4gICAgY29uc3RydWN0b3IoZGVsZWdhdGUsIGlkKSB7XG4gICAgICAgIHRoaXMuX3RpbWVySWQgPSBudWxsO1xuICAgICAgICB0aGlzLmhhbmRsZVRpbWVyRXZlbnQgPSAoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLl90aW1lcklkID0gbnVsbDtcbiAgICAgICAgICAgIHRoaXMuX2RlbGVnYXRlLm9uVGltZXIodGhpcy5faWQpO1xuICAgICAgICB9O1xuICAgICAgICB0aGlzLl9kZWxlZ2F0ZSA9IGRlbGVnYXRlO1xuICAgICAgICB0aGlzLl9pZCA9IGlkO1xuICAgIH1cbiAgICBzdGFydChpbnRlcnZhbEluTVMpIHtcbiAgICAgICAgdGhpcy5zdG9wKCk7XG4gICAgICAgIHRoaXMuX3RpbWVySWQgPSBzZXRUaW1lb3V0KHRoaXMuaGFuZGxlVGltZXJFdmVudCwgaW50ZXJ2YWxJbk1TKTtcbiAgICB9XG4gICAgc3RvcCgpIHtcbiAgICAgICAgaWYgKHRoaXMuX3RpbWVySWQgPT0gbnVsbCkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGNsZWFyVGltZW91dCh0aGlzLl90aW1lcklkKTtcbiAgICAgICAgdGhpcy5fdGltZXJJZCA9IG51bGw7XG4gICAgfVxufVxuZXhwb3J0cy5UaW1lciA9IFRpbWVyO1xuIiwiY29uc3QgaW50ZXJlc3RpbmdGZWF0dXJlcyA9IHtcbiAgICA3NjU6IFtcImdlcF9pbnRlcm5hbFwiLCBcImdhbWVfaW5mb1wiXSxcbiAgICA0Njg4OiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJnYW1lX2luZm9cIiwgXCJtYXRjaF9pbmZvXCJdLFxuICAgIDU0MjY6IFtcbiAgICAgICAgXCJnZXBfaW50ZXJuYWxcIixcbiAgICAgICAgXCJzdW1tb25lcl9pbmZvXCIsXG4gICAgICAgIFwiZ2FtZU1vZGVcIixcbiAgICAgICAgXCJ0ZWFtc1wiLFxuICAgICAgICBcImdvbGRcIixcbiAgICAgICAgXCJtaW5pb25zXCIsXG4gICAgICAgIFwibWF0Y2hTdGF0ZVwiLFxuICAgICAgICBcImxldmVsXCIsXG4gICAgICAgIFwia2lsbFwiLFxuICAgICAgICBcImRlYXRoXCIsXG4gICAgICAgIFwicmVzcGF3blwiLFxuICAgICAgICBcImFzc2lzdFwiLFxuICAgICAgICBcImFiaWxpdGllc1wiLFxuICAgICAgICBcImNvdW50ZXJzXCIsXG4gICAgICAgIFwibWF0Y2hfaW5mb1wiLFxuICAgICAgICBcImxpdmVfY2xpZW50X2RhdGFcIixcbiAgICAgICAgXCJoZWFsXCIsXG4gICAgICAgIFwiZGFtYWdlXCIsXG4gICAgICAgIFwianVuZ2xlX2NhbXBzXCIsXG4gICAgICAgIFwidGVhbV9mcmFtZXNcIixcbiAgICAgICAgXCJjaGF0XCIsXG4gICAgICAgIFwiYW5ub3VuY2VyXCIsXG4gICAgICAgIFwicGFuZWxfbG9jYXRpb25cIixcbiAgICBdLFxuICAgIDYzNTA6IFtcImdlcF9pbnRlcm5hbFwiLCBcIm1hdGNoX2luZm9cIl0sXG4gICAgNzIxMjogW1wiZ2VwX2ludGVybmFsXCIsIFwia2lsbFwiLCBcImRlYXRoXCIsIFwibWF0Y2hfaW5mb1wiLCBcIm1lXCIsIFwiZ2FtZV9pbmZvXCJdLFxuICAgIDczMTQ6IFtcbiAgICAgICAgXCJnZXBfaW50ZXJuYWxcIixcbiAgICAgICAgXCJwYXJ0eVwiLFxuICAgICAgICBcInJvc3RlclwiLFxuICAgICAgICBcIm1hdGNoX2luZm9cIixcbiAgICAgICAgXCJnYW1lX3N0YXRlX2NoYW5nZWRcIixcbiAgICAgICAgXCJtYXRjaF9lbmRlZFwiLFxuICAgICAgICBcImtpbGxcIixcbiAgICAgICAgXCJhc3Npc3RcIixcbiAgICAgICAgXCJkZWF0aFwiLFxuICAgICAgICBcImNzXCIsXG4gICAgICAgIFwiaGVyb19hdHRyaWJ1dGVzX3NraWxsZWRcIixcbiAgICAgICAgXCJoZXJvX2FiaWxpdHlfc2tpbGxlZFwiLFxuICAgICAgICBcImhlcm9fYWJpbGl0eV91c2VkXCIsXG4gICAgICAgIFwibWVcIixcbiAgICAgICAgXCJnYW1lXCIsXG4gICAgICAgIFwibWF0Y2hfc3RhdGVfY2hhbmdlZFwiLFxuICAgICAgICBcImNsb2NrX3RpbWVfY2hhbmdlZFwiLFxuICAgICAgICBcImdhbWVfc3RhdGVcIixcbiAgICAgICAgXCJkYW1hZ2VcIixcbiAgICBdLFxuICAgIDgwMzI6IFtcImdlcF9pbnRlcm5hbFwiLCBcImdhbWVfaW5mb1wiLCBcIm1hdGNoX2luZm9cIiwgXCJjb3VudGVyc1wiLCBcIm1vZHNcIl0sXG4gICAgODk1NDogW1wiZ2VwX2ludGVybmFsXCIsIFwiZ2FtZV9pbmZvXCIsIFwibWF0Y2hfaW5mb1wiXSxcbiAgICA5ODk4OiBbXG4gICAgICAgIFwiZ2VwX2ludGVybmFsXCIsXG4gICAgICAgIFwiY29sbGVjdGlvblwiLFxuICAgICAgICBcInNjZW5lX3N0YXRlXCIsXG4gICAgICAgIFwiZGVja3NcIixcbiAgICAgICAgXCJtYXRjaFwiLFxuICAgICAgICBcIm1hdGNoX2luZm9cIixcbiAgICAgICAgXCJhcmVuYVwiLFxuICAgIF0sXG4gICAgMTA3OTg6IFtcbiAgICAgICAgXCJnZXBfaW50ZXJuYWxcIixcbiAgICAgICAgXCJzdGF0c1wiLFxuICAgICAgICBcInRlYW1Hb2FsXCIsXG4gICAgICAgIFwib3Bwb3NpbmdUZWFtR29hbFwiLFxuICAgICAgICBcIm1hdGNoXCIsXG4gICAgICAgIFwicm9zdGVyXCIsXG4gICAgICAgIFwibWVcIixcbiAgICAgICAgXCJtYXRjaF9pbmZvXCIsXG4gICAgICAgIFwiZGVhdGhcIixcbiAgICAgICAgXCJnYW1lX2luZm9cIixcbiAgICAgICAgXCJ0cmFpbmluZ1wiLFxuICAgIF0sXG4gICAgMTA4MjY6IFtcbiAgICAgICAgXCJnZXBfaW50ZXJuYWxcIixcbiAgICAgICAgXCJnYW1lX2luZm9cIixcbiAgICAgICAgXCJtYXRjaFwiLFxuICAgICAgICBcInJvc3RlclwiLFxuICAgICAgICBcImtpbGxcIixcbiAgICAgICAgXCJkZWF0aFwiLFxuICAgICAgICBcIm1hdGNoX2luZm9cIixcbiAgICAgICAgXCJtZVwiLFxuICAgICAgICBcImRlZnVzZXJcIixcbiAgICBdLFxuICAgIDEwODQ0OiBbXG4gICAgICAgIFwiZ2VwX2ludGVybmFsXCIsXG4gICAgICAgIFwibWF0Y2hfaW5mb1wiLFxuICAgICAgICBcImtpbGxcIixcbiAgICAgICAgXCJkZWF0aFwiLFxuICAgICAgICBcImFzc2lzdFwiLFxuICAgICAgICBcImdhbWVfaW5mb1wiLFxuICAgICAgICBcInJvc3RlclwiLFxuICAgIF0sXG4gICAgMTA5MDI6IFtcbiAgICAgICAgXCJnZXBfaW50ZXJuYWxcIixcbiAgICAgICAgXCJzdW1tb25lcl9pbmZvXCIsXG4gICAgICAgIFwiZ2FtZV9mbG93XCIsXG4gICAgICAgIFwiY2hhbXBfc2VsZWN0XCIsXG4gICAgICAgIFwibG9iYnlfaW5mb1wiLFxuICAgICAgICBcImVuZF9nYW1lXCIsXG4gICAgICAgIFwibGN1X2luZm9cIixcbiAgICAgICAgXCJnYW1lX2luZm9cIixcbiAgICBdLFxuICAgIDEwOTA2OiBbXG4gICAgICAgIFwiZ2VwX2ludGVybmFsXCIsXG4gICAgICAgIFwia2lsbFwiLFxuICAgICAgICBcIm1hdGNoXCIsXG4gICAgICAgIFwicmFua1wiLFxuICAgICAgICBcImRlYXRoXCIsXG4gICAgICAgIFwibG9jYXRpb25cIixcbiAgICAgICAgXCJtZVwiLFxuICAgICAgICBcInRlYW1cIixcbiAgICAgICAgXCJwaGFzZVwiLFxuICAgICAgICBcIm1hcFwiLFxuICAgICAgICBcInJvc3RlclwiLFxuICAgICAgICBcInJldml2ZWRcIixcbiAgICAgICAgXCJraWxsZXJcIixcbiAgICAgICAgXCJjb3VudGVyc1wiLFxuICAgICAgICBcIm1hdGNoX2luZm9cIixcbiAgICAgICAgXCJ2aWN0aW1OYW1lXCIsXG4gICAgXSxcbiAgICAvLyBMZWFndWUgb2YgbGVnZW5kczogU3dhcm1cbiAgICAvLyBzcGVjaWFsIGdhbWUgSUQsIHNlZSBodHRwczovL2Rldi5vdmVyd29sZi5jb20vb3ctbmF0aXZlL2xpdmUtZ2FtZS1kYXRhLWdlcC9zdXBwb3J0ZWQtZ2FtZXMvbGVhZ3VlLW9mLWxlZ2VuZHMtc3dhcm0vXG4gICAgMTM5NTY6IFtcbiAgICAgICAgXCJnZXBfaW50ZXJuYWxcIixcbiAgICAgICAgXCJtYXRjaFwiLFxuICAgICAgICBcImRlYXRoXCIsXG4gICAgICAgIFwiYWJpbGl0aWVzXCIsXG4gICAgICAgIFwibWluaW9uc1wiLFxuICAgICAgICBcImNoYXRcIixcbiAgICAgICAgXCJ0ZWFtc1wiLFxuICAgICAgICBcImNvdW50ZXJzXCIsXG4gICAgICAgIFwidGVhbV9mcmFtZXNcIixcbiAgICAgICAgXCJyZXNwYXduXCIsXG4gICAgICAgIFwibWF0Y2hfaW5mb1wiLFxuICAgICAgICBcIm1hdGNoU3RhdGVcIixcbiAgICAgICAgXCJkYW1hZ2VcIixcbiAgICAgICAgXCJzdW1tb25lcl9pbmZvXCIsXG4gICAgICAgIFwibGl2ZV9jbGllbnRfZGF0YVwiLFxuICAgIF0sXG4gICAgMjEyMTY6IFtcbiAgICAgICAgXCJnZXBfaW50ZXJuYWxcIixcbiAgICAgICAgXCJpdGVtc1wiLFxuICAgICAgICBcImtpbGxcIixcbiAgICAgICAgXCJtYXRjaF9pbmZvXCIsXG4gICAgICAgIFwicmFua1wiLFxuICAgICAgICBcIm1lXCIsXG4gICAgICAgIFwicGhhc2VcIixcbiAgICAgICAgXCJsb2NhdGlvblwiLFxuICAgICAgICBcInRlYW1cIixcbiAgICAgICAgXCJraWxsZWRcIixcbiAgICAgICAgXCJraWxsZXJcIixcbiAgICAgICAgXCJyZXZpdmVkXCIsXG4gICAgICAgIFwiZGVhdGhcIixcbiAgICAgICAgXCJjb3VudGVyc1wiLFxuICAgICAgICBcIm1hdGNoXCIsXG4gICAgICAgIFwibWFwXCIsXG4gICAgICAgIFwiZ2FtZV9pbmZvXCIsXG4gICAgXSxcbiAgICAyMTMwODogW1wiZ2VwX2ludGVybmFsXCIsIFwiZ2FtZV9pbmZvXCIsIFwibWF0Y2hfaW5mb1wiXSxcbiAgICAyMTQwNDogW1xuICAgICAgICBcImdlcF9pbnRlcm5hbFwiLFxuICAgICAgICBcImdhbWVfaW5mb1wiLFxuICAgICAgICBcIm1hdGNoX2luZm9cIixcbiAgICAgICAgXCJwbGF5ZXJcIixcbiAgICAgICAgXCJsb2NhdGlvblwiLFxuICAgICAgICBcIm1hdGNoXCIsXG4gICAgICAgIFwiZmVlZFwiLFxuICAgICAgICBcImNvbm5lY3Rpb25cIixcbiAgICAgICAgXCJraWxsXCIsXG4gICAgICAgIFwiZGVhdGhcIixcbiAgICAgICAgXCJwb3J0YWxcIixcbiAgICBdLFxuICAgIDIxNTU2OiBbXG4gICAgICAgIFwiZ2VwX2ludGVybmFsXCIsXG4gICAgICAgIFwibWF0Y2hcIixcbiAgICAgICAgXCJzdW1tb25lcl9pbmZvXCIsXG4gICAgICAgIFwibWF0Y2hTdGF0ZVwiLFxuICAgICAgICBcImxpdmVfY2xpZW50X2RhdGFcIixcbiAgICAgICAgXCJtYXRjaF9pbmZvXCIsXG4gICAgICAgIFwiYXVnbWVudHNcIixcbiAgICAgICAgXCJkYW1hZ2VcIixcbiAgICAgICAgXCJoZWFsXCIsXG4gICAgICAgIFwidGVhbXNcIixcbiAgICBdLFxuICAgIDIxNTY2OiBbXG4gICAgICAgIFwiZ2VwX2ludGVybmFsXCIsXG4gICAgICAgIFwibWF0Y2hfc3RhdGVcIixcbiAgICAgICAgXCJraWxsXCIsXG4gICAgICAgIFwiZGVhdGhcIixcbiAgICAgICAgXCJtZVwiLFxuICAgICAgICBcInRlYW1cIixcbiAgICAgICAgXCJyZXZpdmVcIixcbiAgICAgICAgXCJyYW5rXCIsXG4gICAgICAgIFwibG9jYXRpb25cIixcbiAgICAgICAgXCJyb3N0ZXJcIixcbiAgICAgICAgXCJtYXRjaF9zdW1tYXJ5XCIsXG4gICAgICAgIFwia2lsbF9mZWVkXCIsXG4gICAgICAgIFwiZGFtYWdlXCIsXG4gICAgICAgIFwiaW52ZW50b3J5XCIsXG4gICAgICAgIFwibWF0Y2hfaW5mb1wiLFxuICAgICAgICBcImdhbWVfaW5mb1wiLFxuICAgICAgICBcImxvY2FsaXphdGlvblwiLFxuICAgIF0sXG4gICAgMjE1NzA6IFtcbiAgICAgICAgXCJnZXBfaW50ZXJuYWxcIixcbiAgICAgICAgXCJtYXRjaF9pbmZvXCIsXG4gICAgICAgIFwibWVcIixcbiAgICAgICAgXCJyb3N0ZXJcIixcbiAgICAgICAgXCJzdG9yZVwiLFxuICAgICAgICBcImJvYXJkXCIsXG4gICAgICAgIFwiYmVuY2hcIixcbiAgICAgICAgXCJjYXJvdXNlbFwiLFxuICAgICAgICBcImxpdmVfY2xpZW50X2RhdGFcIixcbiAgICBdLFxuICAgIDIxNjIwOiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJnYW1lX2NsaWVudF9kYXRhXCIsIFwibWF0Y2hfaW5mb1wiXSxcbiAgICAyMTYzNDogW1wiZ2VwX2ludGVybmFsXCIsIFwibWF0Y2hfaW5mb1wiLCBcImdhbWVfaW5mb1wiXSxcbiAgICAyMTY0MDogW1wiZ2VwX2ludGVybmFsXCIsIFwiZ2FtZV9pbmZvXCIsIFwibWVcIiwgXCJraWxsXCIsIFwiZGVhdGhcIiwgXCJtYXRjaF9pbmZvXCJdLFxuICAgIDIxNjU2OiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJnYW1lX2luZm9cIiwgXCJtYXRjaF9pbmZvXCJdLFxuICAgIDIxODE2OiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJnYW1lX2luZm9cIl0sXG4gICAgMjE4NDg6IFtcImdlcF9pbnRlcm5hbFwiLCBcImdhbWVfaW5mb1wiLCBcIm1hdGNoX2luZm9cIl0sXG4gICAgMjE4NTQ6IFtcbiAgICAgICAgXCJnZXBfaW50ZXJuYWxcIixcbiAgICAgICAgXCJtYXRjaF9pbmZvXCIsXG4gICAgICAgIFwiZ2FtZV9pbmZvXCIsXG4gICAgICAgIFwia2lsbFwiLFxuICAgICAgICBcImRlYXRoXCIsXG4gICAgICAgIFwiYXNzaXN0XCIsXG4gICAgXSxcbiAgICAyMTg2NDogW1wiZ2VwX2ludGVybmFsXCIsIFwiZ2FtZV9pbmZvXCIsIFwibWF0Y2hfaW5mb1wiLCBcImxvY2F0aW9uXCJdLFxuICAgIDIxODc2OiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJtYXRjaF9pbmZvXCIsIFwiZ2FtZV9pbmZvXCIsIFwibWVcIiwgXCJraWxsXCIsIFwiZGVhdGhcIl0sXG4gICAgMjIwODg6IFtcImdlcF9pbnRlcm5hbFwiLCBcImdhbWVfaW5mb1wiLCBcIm1hdGNoX2luZm9cIiwgXCJsb2NhdGlvblwiXSxcbiAgICAyMjE3NjogW1wiZ2VwX2ludGVybmFsXCIsIFwibWF0Y2hfaW5mb1wiLCBcImdhbWVfaW5mb1wiXSxcbiAgICAyMjMyODogW1wiZ2VwX2ludGVybmFsXCIsIFwibWF0Y2hfaW5mb1wiLCBcImdhbWVfaW5mb1wiXSxcbiAgICAyMjU4NDogW1wiZ2VwX2ludGVybmFsXCIsIFwibWF0Y2hfaW5mb1wiXSxcbiAgICAyMjYzODogW1wiZ2VwX2ludGVybmFsXCIsIFwibWF0Y2hfaW5mb1wiLCBcImxvY2F0aW9uXCJdLFxuICAgIDIyNzAwOiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJtYXRjaF9pbmZvXCIsIFwiZ2FtZV9pbmZvXCIsIFwibG9jYXRpb25cIiwgXCJtZVwiXSxcbiAgICAyMjczMDogW1wiZ2VwX2ludGVybmFsXCIsIFwibWF0Y2hfaW5mb1wiLCBcImxpdmVfZGF0YVwiXSxcbiAgICAyMjgwNDogW1wiZ2VwX2ludGVybmFsXCIsIFwiZ2FtZV9pbmZvXCIsIFwibWF0Y2hfaW5mb1wiXSxcbiAgICAyMjg0ODogW1xuICAgICAgICBcImdlcF9pbnRlcm5hbFwiLFxuICAgICAgICBcInN1bW1vbmVyX2luZm9cIixcbiAgICAgICAgXCJnYW1lTW9kZVwiLFxuICAgICAgICBcInRlYW1zXCIsXG4gICAgICAgIFwiZ29sZFwiLFxuICAgICAgICBcIm1pbmlvbnNcIixcbiAgICAgICAgXCJtYXRjaFN0YXRlXCIsXG4gICAgICAgIFwibGV2ZWxcIixcbiAgICAgICAgXCJraWxsXCIsXG4gICAgICAgIFwiZGVhdGhcIixcbiAgICAgICAgXCJyZXNwYXduXCIsXG4gICAgICAgIFwiYXNzaXN0XCIsXG4gICAgICAgIFwiYWJpbGl0aWVzXCIsXG4gICAgICAgIFwiY291bnRlcnNcIixcbiAgICAgICAgXCJtYXRjaF9pbmZvXCIsXG4gICAgICAgIFwibGl2ZV9jbGllbnRfZGF0YVwiLFxuICAgICAgICBcImhlYWxcIixcbiAgICAgICAgXCJkYW1hZ2VcIixcbiAgICAgICAgXCJqdW5nbGVfY2FtcHNcIixcbiAgICAgICAgXCJ0ZWFtX2ZyYW1lc1wiLFxuICAgICAgICBcImNoYXRcIixcbiAgICAgICAgXCJhbm5vdW5jZXJcIixcbiAgICBdLFxuICAgIDIyODk0OiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJtYXRjaF9pbmZvXCIsIFwiZ2FtZV9pbmZvXCJdLFxuICAgIDIzNDI0OiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJtYXRjaF9pbmZvXCIsIFwiZ2FtZV9pbmZvXCJdLFxuICAgIDIzNDc4OiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJnYW1lX2luZm9cIiwgXCJtYXRjaF9pbmZvXCJdLFxuICAgIDIzNTIyOiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJnYW1lX2luZm9cIiwgXCJtYXRjaF9pbmZvXCJdLFxuICAgIDIzOTMwOiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJnYW1lX2luZm9cIiwgXCJtYXRjaF9pbmZvXCJdLFxuICAgIDIzOTQ0OiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJnYW1lX2luZm9cIiwgXCJtYXRjaF9pbmZvXCIsIFwibG9jYXRpb25cIl0sXG4gICAgMjQwMDA6IFtcImdlcF9pbnRlcm5hbFwiLCBcImdhbWVfaW5mb1wiLCBcIm1hdGNoX2luZm9cIl0sXG4gICAgMjQxMTA6IFtcImdlcF9pbnRlcm5hbFwiLCBcImdhbWVfaW5mb1wiLCBcIm1hdGNoX2luZm9cIl0sXG4gICAgMjQzMDA6IFtcImdlcF9pbnRlcm5hbFwiLCBcImdhbWVfaW5mb1wiLCBcIm1hdGNoX2luZm9cIl0sXG4gICAgMjQzNDY6IFtcImdlcF9pbnRlcm5hbFwiLCBcIm1hdGNoX2luZm9cIiwgXCJnYW1lX2luZm9cIl0sXG4gICAgMjQ0ODI6IFtcImdlcF9pbnRlcm5hbFwiLCBcImdhbWVfaW5mb1wiLCBcIm1hdGNoX2luZm9cIl0sXG4gICAgMjQ1MDQ6IFtcImdlcF9pbnRlcm5hbFwiLCBcImdhbWVfaW5mb1wiLCBcIm1hdGNoX2luZm9cIl0sXG4gICAgMjQ1NDI6IFtcImdlcF9pbnRlcm5hbFwiLCBcImdhbWVfaW5mb1wiLCBcIm1hdGNoX2luZm9cIl0sXG4gICAgMjQ1NDg6IFtcImdlcF9pbnRlcm5hbFwiLCBcIm1hdGNoX2luZm9cIiwgXCJnYW1lX2luZm9cIl0sXG4gICAgMjQ4ODY6IFtcImdlcF9pbnRlcm5hbFwiLCBcIm1lXCIsIFwibWF0Y2hfaW5mb1wiLCBcImRlYXRoXCIsIFwia2lsbFwiLCBcImdhbWVfaW5mb1wiXSxcbiAgICAyNDg5MDogW1wiZ2VwX2ludGVybmFsXCIsIFwibWF0Y2hfaW5mb1wiLCBcImdhbWVfaW5mb1wiXSxcbiAgICAyNTQ0NjogW1wiZ2VwX2ludGVybmFsXCIsIFwiZ2FtZV9pbmZvXCIsIFwibWF0Y2hfaW5mb1wiXSxcbiAgICAyNTQ0ODogW1wiZ2VwX2ludGVybmFsXCIsIFwibWF0Y2hfaW5mb1wiLCBcImdhbWVfaW5mb1wiXSxcbiAgICAyNTYxMDogW1wiZ2VwX2ludGVybmFsXCIsIFwiZ2FtZV9pbmZvXCIsIFwibWF0Y2hfaW5mb1wiLCBcImxvY2F0aW9uXCJdLFxuICAgIDI1ODg0OiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJtYXRjaF9pbmZvXCIsIFwiZ2FtZV9pbmZvXCJdLFxuICAgIDI1OTE4OiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJtYXRjaF9pbmZvXCIsIFwiZ2FtZV9pbmZvXCJdLFxuICAgIDI2MDkyOiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJnYW1lX2luZm9cIiwgXCJtYXRjaF9pbmZvXCJdLFxuICAgIDI2MTIwOiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJnYW1lX2luZm9cIiwgXCJtYXRjaF9pbmZvXCJdLFxuICAgIDI2NDYyOiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJnYW1lX2luZm9cIiwgXCJtYXRjaF9pbmZvXCJdLFxuICAgIDI2ODQwOiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJnYW1lX2luZm9cIiwgXCJtYXRjaF9pbmZvXCJdLFxuICAgIC8vIExlYWd1ZSBvZiBMZWdlbmRzOiBBcmVuYSBQQkUgKFB1YmxpYyBCZXRhIEVudmlyb25tZW50KVxuICAgIC8vIHNwZWNpYWwgZ2FtZSBJRCwgc2VlIGh0dHBzOi8vZGV2Lm92ZXJ3b2xmLmNvbS9vdy1uYXRpdmUvbGl2ZS1nYW1lLWRhdGEtZ2VwL3N1cHBvcnRlZC1nYW1lcy9sZWFndWUtb2YtbGVnZW5kcy1hcmVuYS8jZ2FtZS1ldmVudHMtc3RhdHVzXG4gICAgMjE1NTYxOiBbXG4gICAgICAgIFwiZ2VwX2ludGVybmFsXCIsXG4gICAgICAgIFwibGl2ZV9jbGllbnRfZGF0YVwiLFxuICAgICAgICBcIm1hdGNoU3RhdGVcIixcbiAgICAgICAgXCJzdW1tb25lcl9pbmZvXCIsXG4gICAgICAgIFwibWF0Y2hcIixcbiAgICAgICAgXCJtYXRjaF9pbmZvXCIsXG4gICAgICAgIFwiYXVnbWVudHNcIixcbiAgICAgICAgXCJkYW1hZ2VcIixcbiAgICAgICAgXCJoZWFsXCIsXG4gICAgICAgIFwidGVhbXNcIixcbiAgICBdLFxuICAgIC8vIFRlYW1maWdodCBUYWN0aWNzIFBCRSAoUHVibGljIEJldGEgRW52aXJvbm1lbnQpXG4gICAgLy8gc3BlY2lhbCBnYW1lIElELCBzZWUgaHR0cHM6Ly9kZXYub3ZlcndvbGYuY29tL293LW5hdGl2ZS9saXZlLWdhbWUtZGF0YS1nZXAvc3VwcG9ydGVkLWdhbWVzL3RlYW1maWdodC10YWN0aWNzL1xuICAgIDIxNTcwMTogW1xuICAgICAgICBcImdlcF9pbnRlcm5hbFwiLFxuICAgICAgICBcImxpdmVfY2xpZW50X2RhdGFcIixcbiAgICAgICAgXCJjYXJvdXNlbFwiLFxuICAgICAgICBcImJlbmNoXCIsXG4gICAgICAgIFwiYm9hcmRcIixcbiAgICAgICAgXCJzdG9yZVwiLFxuICAgICAgICBcInJvc3RlclwiLFxuICAgICAgICBcIm1lXCIsXG4gICAgICAgIFwibWF0Y2hfaW5mb1wiLFxuICAgICAgICBcImF1Z21lbnRzXCIsXG4gICAgXSxcbiAgICAyMzQyNDE6IFtcImdlcF9pbnRlcm5hbFwiLCBcImdhbWVfaW5mb1wiLCBcIm1hdGNoX2luZm9cIl0sXG59XG5cbmNvbnN0IHdpbmRvd05hbWVzID0ge1xuICAgIGRlc2t0b3A6IFwiZGVza3RvcFwiLFxufVxuXG5leHBvcnQgeyBpbnRlcmVzdGluZ0ZlYXR1cmVzLCB3aW5kb3dOYW1lcyB9XG4iLCJjbGFzcyBDb25maWcge1xuICAgIHByaXZhdGUgc3RhdGljIF9pbnN0YW5jZTogQ29uZmlnXG4gICAgcHJpdmF0ZSBfd2ViaG9va1VybDogc3RyaW5nXG4gICAgcHJpdmF0ZSBfdGhyb3R0bGU6IG51bWJlclxuICAgIHByaXZhdGUgX2Vycm9yczogeyBbbmFtZTogc3RyaW5nXTogc3RyaW5nIH0gPSB7fVxuXG4gICAgcHVibGljIHN0YXRpYyBpbnN0YW5jZSgpOiBDb25maWcge1xuICAgICAgICBpZiAoIUNvbmZpZy5faW5zdGFuY2UpIHtcbiAgICAgICAgICAgIENvbmZpZy5faW5zdGFuY2UgPSBuZXcgQ29uZmlnKClcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBDb25maWcuX2luc3RhbmNlXG4gICAgfVxuXG4gICAgY29uc3RydWN0b3IoKSB7XG4gICAgICAgIHRoaXMuX3dlYmhvb2tVcmwgPSB3aW5kb3cubG9jYWxTdG9yYWdlLndlYmhvb2tfdXJsIHx8IFwiXCJcblxuICAgICAgICBjb25zdCBzdG9yZWRUaHJvdHRsZSA9IG5ldyBOdW1iZXIoXG4gICAgICAgICAgICB3aW5kb3cubG9jYWxTdG9yYWdlLnRocm90dGxlXG4gICAgICAgICkudmFsdWVPZigpXG4gICAgICAgIGlmIChpc05hTihzdG9yZWRUaHJvdHRsZSkpIHtcbiAgICAgICAgICAgIHRoaXMuX3Rocm90dGxlID0gNTAwXG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLl90aHJvdHRsZSA9IHN0b3JlZFRocm90dGxlXG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwdWJsaWMgZ2V0V2ViaG9va1VybCgpOiBzdHJpbmcge1xuICAgICAgICByZXR1cm4gdGhpcy5fd2ViaG9va1VybFxuICAgIH1cblxuICAgIHB1YmxpYyBnZXRUaHJvdHRsZSgpOiBudW1iZXIge1xuICAgICAgICByZXR1cm4gdGhpcy5fdGhyb3R0bGVcbiAgICB9XG5cbiAgICBwdWJsaWMgZ2V0RXJyb3JzKCk6IHsgW25hbWU6IHN0cmluZ106IHN0cmluZyB9IHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX2Vycm9yc1xuICAgIH1cblxuICAgIHB1YmxpYyBpc1ZhbGlkKCk6IGJvb2xlYW4ge1xuICAgICAgICByZXR1cm4gdGhpcy5fd2ViaG9va1VybCAhPSBcIlwiICYmIE51bWJlci5pc0ludGVnZXIodGhpcy5fdGhyb3R0bGUpXG4gICAgfVxuXG4gICAgcHVibGljIHNhdmUod2ViaG9va1VybDogc3RyaW5nLCB0aHJvdHRsZTogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgICAgIC8vIGNsZWFuIGVycm9yc1xuICAgICAgICB0aGlzLl9lcnJvcnMgPSB7fVxuXG4gICAgICAgIC8vIHZhbGlkYXRlIGRhdGFcbiAgICAgICAgaWYgKFxuICAgICAgICAgICAgIXRoaXMuX3ZhbGlkYXRlV2ViaG9va1VybCh3ZWJob29rVXJsKSB8fFxuICAgICAgICAgICAgIXRoaXMuX3ZhbGlkYXRlVGhyb3R0bGUodGhyb3R0bGUpXG4gICAgICAgICkge1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlXG4gICAgICAgIH1cblxuICAgICAgICAvLyBzdG9yZSBuZXcsIHZhbGlkYXRlZCBkYXRhXG4gICAgICAgIHRoaXMuX3dlYmhvb2tVcmwgPSB3aW5kb3cubG9jYWxTdG9yYWdlLndlYmhvb2tfdXJsID0gd2ViaG9va1VybFxuICAgICAgICB0aGlzLl90aHJvdHRsZSA9IHdpbmRvdy5sb2NhbFN0b3JhZ2UudGhyb3R0bGUgPSBuZXcgTnVtYmVyKFxuICAgICAgICAgICAgdGhyb3R0bGVcbiAgICAgICAgKS52YWx1ZU9mKClcbiAgICAgICAgcmV0dXJuIHRydWVcbiAgICB9XG5cbiAgICBwcml2YXRlIF92YWxpZGF0ZVdlYmhvb2tVcmwodmFsdWU6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgICAgICBsZXQgdmFsdWVfdXJsOiBVUkxcblxuICAgICAgICAvLyBjaGVjayBmb3IgdmFsaWQgdXJsXG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICB2YWx1ZV91cmwgPSBuZXcgVVJMKHZhbHVlKVxuICAgICAgICB9IGNhdGNoIChfKSB7XG4gICAgICAgICAgICB0aGlzLl9lcnJvcnNbXCJ3ZWJob29rX3VybFwiXSA9IFwiVmFsdWUgaXMgbm90IGEgdmFsaWQgVVJMXCJcbiAgICAgICAgICAgIHJldHVybiBmYWxzZVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gY2hlY2sgaWYgbmFidSBjYXNhIG9yIGxvY2FsIGhvb2sgdXJsXG4gICAgICAgIGlmIChcbiAgICAgICAgICAgICEoXG4gICAgICAgICAgICAgICAgdmFsdWVfdXJsLnByb3RvY29sID09IFwiaHR0cHM6XCIgJiZcbiAgICAgICAgICAgICAgICB2YWx1ZV91cmwuaG9zdCA9PSBcImhvb2tzLm5hYnUuY2FzYVwiXG4gICAgICAgICAgICApICYmXG4gICAgICAgICAgICAhKFxuICAgICAgICAgICAgICAgIHZhbHVlX3VybC5wcm90b2NvbCA9PSBcImh0dHA6XCIgJiZcbiAgICAgICAgICAgICAgICB2YWx1ZV91cmwuaG9zdG5hbWUuZW5kc1dpdGgoXCIubG9jYWxcIilcbiAgICAgICAgICAgIClcbiAgICAgICAgKSB7XG4gICAgICAgICAgICB0aGlzLl9lcnJvcnNbXCJ3ZWJob29rX3VybFwiXSA9XG4gICAgICAgICAgICAgICAgXCJWYWx1ZSBtdXN0IGJlIGEgaHR0cHM6Ly9ob29rcy5uYWJ1LmNhc2Egb3IgLmxvY2FsIFVSTFwiXG4gICAgICAgICAgICByZXR1cm4gZmFsc2VcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFRPRE8gdGhpcyBkb2Vzbid0IHdvcmsgYXMgd2UncmUgbm90IGFzeW5jaHJvbm91c1xuICAgICAgICAvLyAvLyB0cnkgdG8gY29ubmVjdCB0aGUgdXJsXG4gICAgICAgIC8vIGxldCBzZWxmID0gdGhpc1xuICAgICAgICAvLyBmZXRjaCh2YWx1ZSwge1xuICAgICAgICAvLyAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICAvLyAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgLy8gICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KFt7IHRlc3Q6IHRydWUgfV0pLFxuICAgICAgICAvLyB9KS5jYXRjaChmdW5jdGlvbiAoZXJyKSB7XG4gICAgICAgIC8vICAgICBzZWxmLl9lcnJvcnNbXCJ3ZWJob29rX3VybFwiXSA9IFtcbiAgICAgICAgLy8gICAgICAgICBcIkNvdWxkIG5vdCBjb25uZWN0IHRvIFVSTCwgcGxlYXNlIG1ha2Ugc3VyZSB0aGUgXCIsXG4gICAgICAgIC8vICAgICAgICAgXCJIb21lQXNzaXN0YW50IGludGVncmF0aW9uIGlzIHByb3Blcmx5IHNldCB1cFwiLFxuICAgICAgICAvLyAgICAgXS5qb2luKClcbiAgICAgICAgLy8gICAgIHJldHVybiBmYWxzZVxuICAgICAgICAvLyB9KVxuXG4gICAgICAgIHJldHVybiB0cnVlXG4gICAgfVxuXG4gICAgcHJpdmF0ZSBfdmFsaWRhdGVUaHJvdHRsZSh2YWx1ZTogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgICAgIGxldCB2YWx1ZV9udW1iZXIgPSBuZXcgTnVtYmVyKHZhbHVlKS52YWx1ZU9mKClcbiAgICAgICAgaWYgKGlzTmFOKHZhbHVlX251bWJlcikpIHtcbiAgICAgICAgICAgIHRoaXMuX2Vycm9yc1tcInRocm90dGxlXCJdID0gXCJUaHJvdHRsZSB2YWx1ZSBpcyBub3QgYSBudW1iZXJcIlxuICAgICAgICAgICAgcmV0dXJuIGZhbHNlXG4gICAgICAgIH1cbiAgICAgICAgaWYgKCFOdW1iZXIuaXNJbnRlZ2VyKHZhbHVlX251bWJlcikpIHtcbiAgICAgICAgICAgIHRoaXMuX2Vycm9yc1tcInRocm90dGxlXCJdID1cbiAgICAgICAgICAgICAgICBcIlRocm90dGxlIHZhbHVlIGlzIG5vdCBhbiBpbnRlZ2VyLiBQbGVhc2UgZG9uJ3QgdXNlIGRlY2ltYWxzLlwiXG4gICAgICAgICAgICByZXR1cm4gZmFsc2VcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gdHJ1ZVxuICAgIH1cbn1cblxuZXhwb3J0IHsgQ29uZmlnIH1cbiIsIi8vIGRlcml2ZWQgZnJvbSBodHRwczovL2dpdGh1Yi5jb20vb3ZlcndvbGYvc2FtcGxlLWFwcC9ibG9iL21hc3Rlci9uYXRpdmUvc2NyaXB0cy9zZXJ2aWNlcy9ldmVudC1idXMuanNcblxuY2xhc3MgRXZlbnRCdXMge1xuICAgIHByaXZhdGUgX2xpc3RlbmVyczogRnVuY3Rpb25bXVxuXG4gICAgY29uc3RydWN0b3IoKSB7XG4gICAgICAgIHRoaXMuX2xpc3RlbmVycyA9IFtdXG4gICAgfVxuXG4gICAgYWRkTGlzdGVuZXIoZXZlbnRIYW5kbGVyOiBGdW5jdGlvbikge1xuICAgICAgICB0aGlzLl9saXN0ZW5lcnMucHVzaChldmVudEhhbmRsZXIpXG4gICAgfVxuXG4gICAgcmVtb3ZlTGlzdGVuZXIoZXZlbnRIYW5kbGVyOiBGdW5jdGlvbikge1xuICAgICAgICBjb25zdCBpbmRleCA9IHRoaXMuX2xpc3RlbmVycy5pbmRleE9mKGV2ZW50SGFuZGxlcilcblxuICAgICAgICBpZiAoaW5kZXggPiAtMSkge1xuICAgICAgICAgICAgdGhpcy5fbGlzdGVuZXJzLnNwbGljZShpbmRleCwgMSlcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHRyaWdnZXIoZXZlbnROYW1lOiBzdHJpbmcsIGV2ZW50VmFsdWU6IE9iamVjdCkge1xuICAgICAgICB0aGlzLl9saXN0ZW5lcnMuZm9yRWFjaCgobGlzdGVuZXIpID0+IGxpc3RlbmVyKGV2ZW50TmFtZSwgZXZlbnRWYWx1ZSkpXG4gICAgfVxufVxuXG5leHBvcnQgeyBFdmVudEJ1cyB9XG4iLCJpbXBvcnQgeyBDb25maWcgfSBmcm9tIFwiLi4vc2VydmljZXMvY29uZmlnXCJcblxuY2xhc3MgUHVibGlzaGVyIHtcbiAgICBwcml2YXRlIF9ldmVudHM6IE9iamVjdFtdXG4gICAgcHJpdmF0ZSBfY29uZmlnOiBDb25maWdcbiAgICBwcml2YXRlIGFjdGl2ZTogYm9vbGVhbiA9IGZhbHNlXG4gICAgcHJpdmF0ZSB0aW1lb3V0OiBOb2RlSlMuVGltZW91dFxuXG4gICAgY29uc3RydWN0b3IoY29uZmlnOiBDb25maWcpIHtcbiAgICAgICAgdGhpcy5fZXZlbnRzID0gW11cbiAgICAgICAgdGhpcy5fY29uZmlnID0gY29uZmlnXG4gICAgfVxuXG4gICAgcHVibGljIHN0YXJ0KCkge1xuICAgICAgICB0aGlzLmFjdGl2ZSA9IHRydWVcbiAgICAgICAgdGhpcy5zZXRUaW1lb3V0KClcbiAgICB9XG5cbiAgICBwcml2YXRlIHNldFRpbWVvdXQoKSB7XG4gICAgICAgIHRoaXMudGltZW91dCA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5ldmVudHVhbGx5U2VuZCgpXG4gICAgICAgICAgICBpZiAodGhpcy5hY3RpdmUpIHtcbiAgICAgICAgICAgICAgICB0aGlzLnNldFRpbWVvdXQoKVxuICAgICAgICAgICAgfVxuICAgICAgICB9LCB0aGlzLl9jb25maWcuZ2V0VGhyb3R0bGUoKSlcbiAgICB9XG5cbiAgICBwdWJsaWMgc3RvcCgpIHtcbiAgICAgICAgdGhpcy5hY3RpdmUgPSBmYWxzZVxuXG4gICAgICAgIGlmICh0aGlzLnRpbWVvdXQpIHtcbiAgICAgICAgICAgIGNsZWFyVGltZW91dCh0aGlzLnRpbWVvdXQpXG4gICAgICAgIH1cbiAgICAgICAgdGhpcy50aW1lb3V0ID0gbnVsbFxuICAgIH1cblxuICAgIHB1YmxpYyBwdXNoKFxuICAgICAgICBkYXRhVHlwZTogc3RyaW5nLFxuICAgICAgICBnYW1lSWQ6IG51bWJlcixcbiAgICAgICAgZ2FtZU5hbWU6IHN0cmluZyxcbiAgICAgICAgZ2FtZVNob3J0TmFtZTogc3RyaW5nLFxuICAgICAgICBkYXRhOiBPYmplY3RcbiAgICApIHtcbiAgICAgICAgdGhpcy5fZXZlbnRzLnB1c2goe1xuICAgICAgICAgICAgdHlwZTogZGF0YVR5cGUsXG4gICAgICAgICAgICBnYW1lSWQ6IGdhbWVJZCxcbiAgICAgICAgICAgIGdhbWVOYW1lOiBnYW1lTmFtZSxcbiAgICAgICAgICAgIGdhbWVTaG9ydE5hbWU6IGdhbWVTaG9ydE5hbWUsXG4gICAgICAgICAgICBkYXRhOiBkYXRhLFxuICAgICAgICB9KVxuICAgIH1cblxuICAgIHByaXZhdGUgZXZlbnR1YWxseVNlbmQoKSB7XG4gICAgICAgIGNvbnN0IGxlbmd0aDogbnVtYmVyID0gdGhpcy5fZXZlbnRzLmxlbmd0aFxuICAgICAgICBpZiAobGVuZ3RoID4gMCkge1xuICAgICAgICAgICAgLy8gcmVtb3ZlIHRoZSBlbGVtZW50cyBmcm9tIHRoZSBzdGFja1xuICAgICAgICAgICAgLy8gdGhpcyBtYWtlcyBzdXJlIHRoYXQgd2UgZG9uJ3QgYWNjaWRlbnRpYWxseSBkZWxldGVcbiAgICAgICAgICAgIC8vIGVsZW1lbnRzIHRoYXQgd2Ugd2lsbCBzZW5kIGluIHRoZSBuZXh0IHJ1blxuICAgICAgICAgICAgY29uc3Qgc2VsZiA9IHRoaXNcbiAgICAgICAgICAgIGNvbnN0IGV2ZW50czogT2JqZWN0W10gPSBbXVxuICAgICAgICAgICAgQXJyYXkobGVuZ3RoKVxuICAgICAgICAgICAgICAgIC5maWxsKG51bGwpXG4gICAgICAgICAgICAgICAgLm1hcChmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICAgIGV2ZW50cy5wdXNoKHNlbGYuX2V2ZW50cy5zaGlmdCgpKVxuICAgICAgICAgICAgICAgIH0pXG5cbiAgICAgICAgICAgIGZldGNoKHRoaXMuX2NvbmZpZy5nZXRXZWJob29rVXJsKCksIHtcbiAgICAgICAgICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgICAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeShldmVudHMpLFxuICAgICAgICAgICAgfSkuY2F0Y2goZnVuY3Rpb24gKGVycikge1xuICAgICAgICAgICAgICAgIG92ZXJ3b2xmLndpbmRvd3NcbiAgICAgICAgICAgICAgICAgICAgLmdldE1haW5XaW5kb3coKVxuICAgICAgICAgICAgICAgICAgICAuX292ZXJ3b2xmRXZlbnRCdXMudHJpZ2dlcihcbiAgICAgICAgICAgICAgICAgICAgICAgIFwibG9nXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICBcIkVycm9yIHNlbmRpbmcgZXZlbnRzOiBcIiArIGVyclxuICAgICAgICAgICAgICAgICAgICApXG4gICAgICAgICAgICB9KVxuICAgICAgICB9XG4gICAgfVxufVxuXG5leHBvcnQgeyBQdWJsaXNoZXIgfVxuIiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXS5jYWxsKG1vZHVsZS5leHBvcnRzLCBtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsImltcG9ydCB7IHdpbmRvd05hbWVzLCBpbnRlcmVzdGluZ0ZlYXR1cmVzIH0gZnJvbSBcIi4uL2NvbnN0c1wiXG5pbXBvcnQgeyBPV1dpbmRvdywgT1dHYW1lc0V2ZW50cyB9IGZyb20gXCJAb3ZlcndvbGYvb3ZlcndvbGYtYXBpLXRzXCJcbmltcG9ydCB7IENvbmZpZyB9IGZyb20gXCIuLi9zZXJ2aWNlcy9jb25maWdcIlxuaW1wb3J0IHsgRXZlbnRCdXMgfSBmcm9tIFwiLi4vc2VydmljZXMvZXZlbnRidXNcIlxuaW1wb3J0IHsgUHVibGlzaGVyIH0gZnJvbSBcIi4uL3NlcnZpY2VzL3B1Ymxpc2hlclwiXG5cbi8vIGRlY2xhcmUgdGhlIGV2ZW50YnVzIHByb3BlcnR5IHRvIGJlIHBhcnQgb2Ygb3VyIFdpbmRvdyBkZWZpbml0aW9uXG5kZWNsYXJlIGdsb2JhbCB7XG4gICAgaW50ZXJmYWNlIFdpbmRvdyB7XG4gICAgICAgIF9vdmVyd29sZkV2ZW50QnVzOiBFdmVudEJ1c1xuICAgIH1cbn1cblxuLy8gZGVmaW5lIGEgbnVsbGFibGUgdHlwZVxudHlwZSBOdWxsYWJsZTxUPiA9IFQgfCBudWxsXG5cbmNsYXNzIEJhY2tncm91bmRDb250cm9sbGVyIHtcbiAgICAvLyBzaW5nbGV0b24gaW5zdGFuY2UgaG9sZGVyXG4gICAgcHJpdmF0ZSBzdGF0aWMgX2luc3RhbmNlOiBOdWxsYWJsZTxCYWNrZ3JvdW5kQ29udHJvbGxlcj4gPSBudWxsXG5cbiAgICAvLyB0aGUgZ2FtZSBldmVudCBsaXN0ZW5lciB0aGF0IHdpbGwgYWN0dWFsbHkgY29ubmVjdCB0byB0aGUgZ2FtZVxuICAgIHByaXZhdGUgX2dhbWVFdmVudEhlbHBlcjogTnVsbGFibGU8T1dHYW1lc0V2ZW50cz5cblxuICAgIC8vIHJlbWVtYmVyIHdoaWNoIGdhbWUgd2FzIHRoZSBsYXN0IHdlIHN0YXJ0ZWQgbGlzdGVuaW5nIHRvXG4gICAgcHJpdmF0ZSBfY3VycmVudEdhbWVJZDogTnVsbGFibGU8bnVtYmVyPiA9IG51bGxcbiAgICBwcml2YXRlIF9jdXJyZW50R2FtZU5hbWU6IHN0cmluZyA9IFwiXCJcbiAgICBwcml2YXRlIF9jdXJyZW50R2FtZVNob3J0TmFtZTogc3RyaW5nID0gXCJcIlxuXG4gICAgLy8gaGVscGVyIG9iamVjdHNcbiAgICBwcml2YXRlIF9jb25maWc6IENvbmZpZ1xuICAgIHByaXZhdGUgX2Rlc2t0b3BXaW5kb3c6IE9XV2luZG93XG4gICAgcHJpdmF0ZSBfZXZlbnRCdXM6IEV2ZW50QnVzXG4gICAgcHJpdmF0ZSBfcHVibGlzaGVyOiBQdWJsaXNoZXJcblxuICAgIHByaXZhdGUgY29uc3RydWN0b3IoKSB7XG4gICAgICAgIHRoaXMuX2NvbmZpZyA9IENvbmZpZy5pbnN0YW5jZSgpXG4gICAgICAgIHRoaXMuX2Rlc2t0b3BXaW5kb3cgPSBuZXcgT1dXaW5kb3cod2luZG93TmFtZXMuZGVza3RvcClcbiAgICAgICAgdGhpcy5fZXZlbnRCdXMgPSBuZXcgRXZlbnRCdXMoKVxuICAgICAgICB0aGlzLl9wdWJsaXNoZXIgPSBuZXcgUHVibGlzaGVyKHRoaXMuX2NvbmZpZylcbiAgICB9XG5cbiAgICBwdWJsaWMgc3RhdGljIGluc3RhbmNlKCk6IEJhY2tncm91bmRDb250cm9sbGVyIHtcbiAgICAgICAgaWYgKEJhY2tncm91bmRDb250cm9sbGVyLl9pbnN0YW5jZSA9PSBudWxsKSB7XG4gICAgICAgICAgICBCYWNrZ3JvdW5kQ29udHJvbGxlci5faW5zdGFuY2UgPSBuZXcgQmFja2dyb3VuZENvbnRyb2xsZXIoKVxuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIEJhY2tncm91bmRDb250cm9sbGVyLl9pbnN0YW5jZVxuICAgIH1cblxuICAgIHB1YmxpYyBhc3luYyBydW4oKSB7XG4gICAgICAgIC8vIFRoZXNlIG9iamVjdHMgd2lsbCBiZSBhdmFpbGFibGUgdmlhIGNhbGxpbmdcbiAgICAgICAgLy8gb3ZlcndvbGYud2luZG93cy5nZXRNYWluV2luZG93KCkgaW4gb3RoZXIgd2luZG93c1xuICAgICAgICB3aW5kb3cuX292ZXJ3b2xmRXZlbnRCdXMgPSB0aGlzLl9ldmVudEJ1c1xuXG4gICAgICAgIC8vIFRPRE86IGRlY2lkZSB3aGVuIHRvIHJlc3RvcmUgdGhlIGRlc2t0b3Agd2luZG93XG4gICAgICAgIHRoaXMuX2Rlc2t0b3BXaW5kb3cucmVzdG9yZSgpXG5cbiAgICAgICAgLy8gd2FpdCBmb3IgZ2FtZXMgdG8gc3RhcnQvc3RvcFxuICAgICAgICBvdmVyd29sZi5nYW1lcy5vbkdhbWVJbmZvVXBkYXRlZC5hZGRMaXN0ZW5lcigoZSkgPT4ge1xuICAgICAgICAgICAgdGhpcy5vbkdhbWVJbmZvVXBkYXRlZChlKVxuICAgICAgICB9KVxuICAgICAgICAvLyBqdXN0IGZvcndhcmQgdGhlIGVycm9yIHRvIHRoZSBldmVudCBidXNcbiAgICAgICAgb3ZlcndvbGYuZ2FtZXMuZXZlbnRzLm9uRXJyb3IuYWRkTGlzdGVuZXIoKGUpID0+IHtcbiAgICAgICAgICAgIHRoaXMuX2V2ZW50QnVzLnRyaWdnZXIoXCJlcnJvclwiLCBcIkFQUDogXCIgKyBKU09OLnN0cmluZ2lmeShlKSlcbiAgICAgICAgfSlcbiAgICB9XG5cbiAgICBwcml2YXRlIG9uR2FtZUluZm9VcGRhdGVkKGUpIHtcbiAgICAgICAgLy8gZ2FtZSBpbmZvIGV2ZW50IHJlY2VpdmVkXG4gICAgICAgIGlmIChlICYmIGUuZ2FtZUluZm8pIHtcbiAgICAgICAgICAgIC8vIG5vIGdhbWUgcnVubmluZ1xuICAgICAgICAgICAgaWYgKGUuZ2FtZUluZm8uaXNSdW5uaW5nID09IGZhbHNlKSB7XG4gICAgICAgICAgICAgICAgLy8gdW5sb2FkIGxpc3RlbmVyIGlmIHN0aWxsIGFjdGl2ZVxuICAgICAgICAgICAgICAgIGlmICh0aGlzLl9nYW1lRXZlbnRIZWxwZXIgIT0gbnVsbCkge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnN0b3BMaXN0ZW5pbmcoZSlcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgcmV0dXJuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmIChcbiAgICAgICAgICAgICAgICAvLyBnYW1lIGlkIHNlbnRcbiAgICAgICAgICAgICAgICBlLmdhbWVJbmZvLmNsYXNzSWQgJiZcbiAgICAgICAgICAgICAgICAvLyBub3QgdGhlIGdhbWUgd2UncmUgY3VycmVudGx5IGxpc3RlbmluZyB0b1xuICAgICAgICAgICAgICAgIGUuZ2FtZUluZm8uY2xhc3NJZCAhPSB0aGlzLl9jdXJyZW50R2FtZUlkICYmXG4gICAgICAgICAgICAgICAgLy8gZ2FtZSBpcyBzdXBwb3J0ZWRcbiAgICAgICAgICAgICAgICBlLmdhbWVJbmZvLmNsYXNzSWQgaW4gaW50ZXJlc3RpbmdGZWF0dXJlcyAmJlxuICAgICAgICAgICAgICAgIC8vIG5vIGxpc3RlbmVyIHJ1bm5pbmdcbiAgICAgICAgICAgICAgICB0aGlzLl9nYW1lRXZlbnRIZWxwZXIgPT0gbnVsbFxuICAgICAgICAgICAgKSB7XG4gICAgICAgICAgICAgICAgLy8gc3RhcnQgbGlzdGVuaW5nXG4gICAgICAgICAgICAgICAgdGhpcy5zdGFydExpc3RlbmluZyhcbiAgICAgICAgICAgICAgICAgICAgZS5nYW1lSW5mby5jbGFzc0lkLFxuICAgICAgICAgICAgICAgICAgICBlLmdhbWVJbmZvLnRpdGxlLFxuICAgICAgICAgICAgICAgICAgICBlLmdhbWVJbmZvLnNob3J0VGl0bGVcbiAgICAgICAgICAgICAgICApXG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIHN0YXJ0TGlzdGVuaW5nKFxuICAgICAgICBnYW1lSWQ6IG51bWJlcixcbiAgICAgICAgZ2FtZU5hbWU6IHN0cmluZyxcbiAgICAgICAgZ2FtZVNob3J0TmFtZTogc3RyaW5nXG4gICAgKSB7XG4gICAgICAgIC8vIGNoZWNrIGlmIG91ciBjb25maWcgaXMgdmFsaWQgZm9yIHJlcG9ydGluZ1xuICAgICAgICBpZiAodGhpcy5fY29uZmlnLmlzVmFsaWQoKSA9PSBmYWxzZSkge1xuICAgICAgICAgICAgcmV0dXJuXG4gICAgICAgIH1cblxuICAgICAgICAvLyBzdWJzY3JpYmUgZ2FtZSBldmVudHNcbiAgICAgICAgdGhpcy5fZ2FtZUV2ZW50SGVscGVyID0gbmV3IE9XR2FtZXNFdmVudHMoXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgb25JbmZvVXBkYXRlczogdGhpcy5wdWJsaXNoSW5mby5iaW5kKHRoaXMpLFxuICAgICAgICAgICAgICAgIG9uTmV3RXZlbnRzOiB0aGlzLnB1Ymxpc2hFdmVudC5iaW5kKHRoaXMpLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGludGVyZXN0aW5nRmVhdHVyZXNbZ2FtZUlkXVxuICAgICAgICApXG4gICAgICAgIHRoaXMuX2dhbWVFdmVudEhlbHBlci5zdGFydCgpXG4gICAgICAgIHRoaXMuX3B1Ymxpc2hlci5zdGFydCgpXG4gICAgICAgIHRoaXMuX2N1cnJlbnRHYW1lSWQgPSBnYW1lSWRcbiAgICAgICAgdGhpcy5fY3VycmVudEdhbWVOYW1lID0gZ2FtZU5hbWVcbiAgICAgICAgdGhpcy5fY3VycmVudEdhbWVTaG9ydE5hbWUgPSBnYW1lU2hvcnROYW1lXG4gICAgICAgIHRoaXMuX2V2ZW50QnVzLnRyaWdnZXIoXG4gICAgICAgICAgICBcImxvZ1wiLFxuICAgICAgICAgICAgXCJBUFA6IEdhbWUgZXZlbnQgbGlzdGVuZXIgc3RhcnRlZCBmb3IgdGl0bGU6IFwiICsgZ2FtZU5hbWVcbiAgICAgICAgKVxuICAgIH1cblxuICAgIHByaXZhdGUgc3RvcExpc3RlbmluZyhlKSB7XG4gICAgICAgIHRoaXMuX2dhbWVFdmVudEhlbHBlci5zdG9wKClcbiAgICAgICAgdGhpcy5fcHVibGlzaGVyLnN0b3AoKVxuICAgICAgICB0aGlzLl9nYW1lRXZlbnRIZWxwZXIgPSBudWxsXG4gICAgICAgIHRoaXMuX2N1cnJlbnRHYW1lSWQgPSBudWxsXG4gICAgICAgIHRoaXMuX2N1cnJlbnRHYW1lTmFtZSA9IFwiXCJcbiAgICAgICAgdGhpcy5fY3VycmVudEdhbWVTaG9ydE5hbWUgPSBcIlwiXG4gICAgICAgIHRoaXMuX2V2ZW50QnVzLnRyaWdnZXIoXG4gICAgICAgICAgICBcImxvZ1wiLFxuICAgICAgICAgICAgXCJBUFA6IEdhbWUgZXZlbnQgbGlzdGVuZXIgc3RvcHBlZDogXCIgKyBKU09OLnN0cmluZ2lmeShlKVxuICAgICAgICApXG4gICAgfVxuXG4gICAgcHJpdmF0ZSBwdWJsaXNoSW5mbyhkYXRhOiBPYmplY3QpIHtcbiAgICAgICAgdGhpcy5fdHJ5RGVjb2RlU3RyaW5naWZpZWRKU09OKGRhdGEpXG4gICAgICAgIHRoaXMuX2V2ZW50QnVzLnRyaWdnZXIoXCJsb2dcIiwgXCJJTkZPOiBcIiArIEpTT04uc3RyaW5naWZ5KGRhdGEpKVxuXG4gICAgICAgIHRoaXMuX3B1Ymxpc2hlci5wdXNoKFxuICAgICAgICAgICAgXCJpbmZvXCIsXG4gICAgICAgICAgICB0aGlzLl9jdXJyZW50R2FtZUlkLFxuICAgICAgICAgICAgdGhpcy5fY3VycmVudEdhbWVOYW1lLFxuICAgICAgICAgICAgdGhpcy5fY3VycmVudEdhbWVTaG9ydE5hbWUsXG4gICAgICAgICAgICBkYXRhXG4gICAgICAgIClcbiAgICB9XG5cbiAgICBwcml2YXRlIHB1Ymxpc2hFdmVudChkYXRhOiBPYmplY3QpIHtcbiAgICAgICAgdGhpcy5fdHJ5RGVjb2RlU3RyaW5naWZpZWRKU09OKGRhdGEpXG4gICAgICAgIHRoaXMuX2V2ZW50QnVzLnRyaWdnZXIoXCJsb2dcIiwgXCJFVkVOVDogXCIgKyBKU09OLnN0cmluZ2lmeShkYXRhKSlcblxuICAgICAgICB0aGlzLl9wdWJsaXNoZXIucHVzaChcbiAgICAgICAgICAgIFwiZXZlbnRcIixcbiAgICAgICAgICAgIHRoaXMuX2N1cnJlbnRHYW1lSWQsXG4gICAgICAgICAgICB0aGlzLl9jdXJyZW50R2FtZU5hbWUsXG4gICAgICAgICAgICB0aGlzLl9jdXJyZW50R2FtZVNob3J0TmFtZSxcbiAgICAgICAgICAgIGRhdGFcbiAgICAgICAgKVxuICAgIH1cblxuICAgIHByaXZhdGUgX3RyeURlY29kZVN0cmluZ2lmaWVkSlNPTihkYXRhOiBPYmplY3QpIHtcbiAgICAgICAgLy8gc29tZSBmaWVsZHMgaW4gb3ZlcndvbGYgcmVzcG9uc2VzIGFyZSBzdHJpbmdpZmllZCBqc29uXG4gICAgICAgIC8vIHdlIHRyeSB0byBmaW5kIGFuZCBkZWNvZGUgdGhlbVxuICAgICAgICBmb3IgKGxldCBrZXkgaW4gZGF0YSkge1xuICAgICAgICAgICAgaWYgKHR5cGVvZiBkYXRhW2tleV0gPT0gXCJvYmplY3RcIikge1xuICAgICAgICAgICAgICAgIHRoaXMuX3RyeURlY29kZVN0cmluZ2lmaWVkSlNPTihkYXRhW2tleV0pXG4gICAgICAgICAgICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhW2tleV0gPT0gXCJzdHJpbmdcIikge1xuICAgICAgICAgICAgICAgIC8vIHRyeSB0byBwYXJzZSB0aGUgc3RyaW5nIGFzIGpzb25cbiAgICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgICAgICBkYXRhW2tleV0gPSBKU09OLnBhcnNlKGRhdGFba2V5XSlcbiAgICAgICAgICAgICAgICB9IGNhdGNoIChfKSB7fVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxufVxuXG5CYWNrZ3JvdW5kQ29udHJvbGxlci5pbnN0YW5jZSgpLnJ1bigpXG4iXSwibmFtZXMiOltdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9