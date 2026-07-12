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

/***/ "./src/AppWindow.ts":
/*!**************************!*\
  !*** ./src/AppWindow.ts ***!
  \**************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AppWindow = void 0;
const overwolf_api_ts_1 = __webpack_require__(/*! @overwolf/overwolf-api-ts */ "./node_modules/@overwolf/overwolf-api-ts/dist/index.js");
class AppWindow {
    constructor(windowName) {
        this.maximized = false;
        this.mainWindow = new overwolf_api_ts_1.OWWindow("background");
        this.currWindow = new overwolf_api_ts_1.OWWindow(windowName);
        const closeButton = document.getElementById("closeButton");
        const maximizeButton = document.getElementById("maximizeButton");
        const minimizeButton = document.getElementById("minimizeButton");
        const header = document.getElementById("header");
        this.setDrag(header);
        closeButton.addEventListener("click", (e) => {
            this.on_close(e);
            this.currWindow.close();
        });
        minimizeButton.addEventListener("click", (e) => {
            this.on_minimize(e);
            this.currWindow.minimize();
        });
        maximizeButton.addEventListener("click", (e) => {
            this.on_maximize(e);
            if (!this.maximized) {
                this.currWindow.maximize();
                maximizeButton.classList.remove("window-control-maximize");
                maximizeButton.classList.add("window-control-restore");
            }
            else {
                this.currWindow.restore();
                maximizeButton.classList.remove("window-control-restore");
                maximizeButton.classList.add("window-control-maximize");
            }
            this.maximized = !this.maximized;
        });
    }
    async getWindowState() {
        return await this.currWindow.getWindowState();
    }
    async setDrag(elem) {
        this.currWindow.dragMove(elem);
    }
    async on_close(e) {
        return;
    }
    async on_minimize(e) {
        return;
    }
    async on_maximize(e) {
        return;
    }
}
exports.AppWindow = AppWindow;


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
/*!********************************!*\
  !*** ./src/desktop/desktop.ts ***!
  \********************************/

Object.defineProperty(exports, "__esModule", ({ value: true }));
const AppWindow_1 = __webpack_require__(/*! ../AppWindow */ "./src/AppWindow.ts");
const consts_1 = __webpack_require__(/*! ../consts */ "./src/consts.ts");
const config_1 = __webpack_require__(/*! ../services/config */ "./src/services/config.ts");
class Desktop extends AppWindow_1.AppWindow {
    static instance() {
        if (!this._instance) {
            this._instance = new Desktop();
        }
        return this._instance;
    }
    constructor() {
        super(consts_1.windowNames.desktop);
        this._eventLog = null;
        this._overwolfEventBus = null;
        this._config = config_1.Config.instance();
        this._eventBusListenerBound = this._eventBusListener.bind(this);
    }
    async on_close(e) {
        if (this._overwolfEventBus != null) {
            this._overwolfEventBus.removeListener(this._eventBusListenerBound);
        }
    }
    async run() {
        this._overwolfEventBus =
            overwolf.windows.getMainWindow()._overwolfEventBus;
        if (this._overwolfEventBus != null) {
            this._overwolfEventBus.addListener(this._eventBusListenerBound);
        }
        this._registerFormHandler();
        this._registerClearHandler();
        this._eventLog = document.getElementById("eventlog");
    }
    _registerFormHandler() {
        const webhookUrlElement = document.getElementById("webhook_url");
        const throttleElement = document.getElementById("throttle");
        const saveButtonElement = document.getElementById("save");
        const formErrorElement = document.getElementById("form_error");
        const formSuccessElement = document.getElementById("form_success");
        webhookUrlElement.value = this._config.getWebhookUrl();
        throttleElement.value = this._config.getThrottle().toLocaleString();

        overwolf.windows.onMessage.addListener((message) => {
            if (message && message.id === 'settings-changed') {
                webhookUrlElement.value = this._config.getWebhookUrl();
                throttleElement.value = this._config.getThrottle().toLocaleString();
            }
        });

        saveButtonElement.onclick = (e) => {
            formSuccessElement.classList.remove("show");
            formErrorElement.classList.remove("show");
            Array.from(document.getElementsByClassName("form-error")).forEach(function (element, index, array) {
                element.innerHTML = "";
            });
            if (!this._config.save(webhookUrlElement.value, throttleElement.value)) {
                formErrorElement.classList.add("show");
                const errors = this._config.getErrors();
                for (let key in errors) {
                    let element = document.getElementById("error_" + key);
                    if (element != null) {
                        element.innerHTML = errors[key];
                    }
                }
            }
            else {
                formSuccessElement.classList.add("show");
                // Send settings update via the background page's WebSocket connection
                const bg = overwolf.windows.getMainWindow();
                if (bg && bg.smWs && bg.smWs.readyState === WebSocket.OPEN) {
                  const vals = { webhook_url: webhookUrlElement.value, throttle: parseInt(throttleElement.value, 10) };
                  console.log('[HomeAssistant-Events] UI sending WS set event to update settings:', vals);
                  bg.smWs.send(JSON.stringify({ event: 'set', app: 'HomeAssistant Game Events', values: vals }));
                }
            }
            return false;
        };
    }
    _registerClearHandler() {
        const clearButtonElement = document.getElementById("clear");
        clearButtonElement.onclick = (e) => {
            this._eventLog.innerHTML = "";
        };
    }
    _eventBusListener(eventName, eventValue) {
        switch (eventName) {
            case "log": {
                if (this._eventLog != null) {
                    const content = this._eventLog.innerHTML
                        .split("<br>", 100)
                        .join("<br>");
                    this._eventLog.innerHTML = eventValue + "<br>" + content;
                }
            }
        }
    }
}
Desktop.instance().run();

})();

/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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RSxXQUFXLEVBQUUsWUFBWSxDQUFDO0lBQ2xELEtBQUssRUFBRSxDQUFDLGNBQWMsRUFBRSxXQUFXLEVBQUUsWUFBWSxDQUFDO0lBQ2xELEtBQUssRUFBRSxDQUFDLGNBQWMsRUFBRSxXQUFXLEVBQUUsWUFBWSxFQUFFLFVBQVUsQ0FBQztJQUM5RCxLQUFLLEVBQUUsQ0FBQyxjQUFjLEVBQUUsV0FBVyxFQUFFLFlBQVksQ0FBQztJQUNsRCxLQUFLLEVBQUUsQ0FBQyxjQUFjLEVBQUUsV0FBVyxFQUFFLFlBQVksQ0FBQztJQUNsRCxLQUFLLEVBQUUsQ0FBQyxjQUFjLEVBQUUsV0FBVyxFQUFFLFlBQVksQ0FBQztJQUNsRCxLQUFLLEVBQUUsQ0FBQyxjQUFjLEVBQUUsWUFBWSxFQUFFLFdBQVcsQ0FBQztJQUNsRCxLQUFLLEVBQUUsQ0FBQyxjQUFjLEVBQUUsV0FBVyxFQUFFLFlBQVksQ0FBQztJQUNsRCxLQUFLLEVBQUUsQ0FBQyxjQUFjLEVBQUUsV0FBVyxFQUFFLFlBQVksQ0FBQztJQUNsRCxLQUFLLEVBQUUsQ0FBQyxjQUFjLEVBQUUsV0FBVyxFQUFFLFlBQVksQ0FBQztJQUNsRCxLQUFLLEVBQUUsQ0FBQyxjQUFjLEVBQUUsWUFBWSxFQUFFLFdBQVcsQ0FBQztJQUNsRCxLQUFLLEVBQUUsQ0FBQyxjQUFjLEVBQUUsSUFBSSxFQUFFLFlBQVksRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLFdBQVcsQ0FBQztJQUN6RSxLQUFLLEVBQUUsQ0FBQyxjQUFjLEVBQUUsWUFBWSxFQUFFLFdBQVcsQ0FBQztJQUNsRCxLQUFLLEVBQUUsQ0FBQyxjQUFjLEVBQUUsV0FBVyxFQUFFLFlBQVksQ0FBQztJQUNsRCxLQUFLLEVBQUUsQ0FBQyxjQUFjLEVBQUUsWUFBWSxFQUFFLFdBQVcsQ0FBQztJQUNsRCxLQUFLLEVBQUUsQ0FBQyxjQUFjLEVBQUUsV0FBVyxFQUFFLFlBQVksRUFBRSxVQUFVLENBQUM7SUFDOUQsS0FBSyxFQUFFLENBQUMsY0FBYyxFQUFFLFlBQVksRUFBRSxXQUFXLENBQUM7SUFDbEQsS0FBSyxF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RUQsT0FBTyxDQUFDLFFBQVEsRUFBRSxDQUFDLEdBQUcsRUFBRSIsInNvdXJjZXMiOlsid2VicGFjazovL2hvbWVhc3Npc3RhbnQtd2ViaG9vay8uL25vZGVfbW9kdWxlcy9Ab3ZlcndvbGYvb3ZlcndvbGYtYXBpLXRzL2Rpc3QvaW5kZXguanMiLCJ3ZWJwYWNrOi8vaG9tZWFzc2lzdGFudC13ZWJob29rLy4vbm9kZV9tb2R1bGVzL0BvdmVyd29sZi9vdmVyd29sZi1hcGktdHMvZGlzdC9vdy1nYW1lLWxpc3RlbmVyLmpzIiwid2VicGFjazovL2hvbWVhc3Npc3RhbnQtd2ViaG9vay8uL25vZGVfbW9kdWxlcy9Ab3ZlcndvbGYvb3ZlcndvbGYtYXBpLXRzL2Rpc3Qvb3ctZ2FtZXMtZXZlbnRzLmpzIiwid2VicGFjazovL2hvbWVhc3Npc3RhbnQtd2ViaG9vay8uL25vZGVfbW9kdWxlcy9Ab3ZlcndvbGYvb3ZlcndvbGYtYXBpLXRzL2Rpc3Qvb3ctZ2FtZXMuanMiLCJ3ZWJwYWNrOi8vaG9tZWFzc2lzdGFudC13ZWJob29rLy4vbm9kZV9tb2R1bGVzL0BvdmVyd29sZi9vdmVyd29sZi1hcGktdHMvZGlzdC9vdy1ob3RrZXlzLmpzIiwid2VicGFjazovL2hvbWVhc3Npc3RhbnQtd2ViaG9vay8uL25vZGVfbW9kdWxlcy9Ab3ZlcndvbGYvb3ZlcndvbGYtYXBpLXRzL2Rpc3Qvb3ctbGlzdGVuZXIuanMiLCJ3ZWJwYWNrOi8vaG9tZWFzc2lzdGFudC13ZWJob29rLy4vbm9kZV9tb2R1bGVzL0BvdmVyd29sZi9vdmVyd29sZi1hcGktdHMvZGlzdC9vdy13aW5kb3cuanMiLCJ3ZWJwYWNrOi8vaG9tZWFzc2lzdGFudC13ZWJob29rLy4vbm9kZV9tb2R1bGVzL0BvdmVyd29sZi9vdmVyd29sZi1hcGktdHMvZGlzdC90aW1lci5qcyIsIndlYnBhY2s6Ly9ob21lYXNzaXN0YW50LXdlYmhvb2svLi9zcmMvQXBwV2luZG93LnRzIiwid2VicGFjazovL2hvbWVhc3Npc3RhbnQtd2ViaG9vay8uL3NyYy9jb25zdHMudHMiLCJ3ZWJwYWNrOi8vaG9tZWFzc2lzdGFudC13ZWJob29rLy4vc3JjL3NlcnZpY2VzL2NvbmZpZy50cyIsIndlYnBhY2s6Ly9ob21lYXNzaXN0YW50LXdlYmhvb2svd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vaG9tZWFzc2lzdGFudC13ZWJob29rLy4vc3JjL2Rlc2t0b3AvZGVza3RvcC50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2NyZWF0ZUJpbmRpbmcgPSAodGhpcyAmJiB0aGlzLl9fY3JlYXRlQmluZGluZykgfHwgKE9iamVjdC5jcmVhdGUgPyAoZnVuY3Rpb24obywgbSwgaywgazIpIHtcbiAgICBpZiAoazIgPT09IHVuZGVmaW5lZCkgazIgPSBrO1xuICAgIHZhciBkZXNjID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihtLCBrKTtcbiAgICBpZiAoIWRlc2MgfHwgKFwiZ2V0XCIgaW4gZGVzYyA/ICFtLl9fZXNNb2R1bGUgOiBkZXNjLndyaXRhYmxlIHx8IGRlc2MuY29uZmlndXJhYmxlKSkge1xuICAgICAgZGVzYyA9IHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbigpIHsgcmV0dXJuIG1ba107IH0gfTtcbiAgICB9XG4gICAgT2JqZWN0LmRlZmluZVByb3BlcnR5KG8sIGsyLCBkZXNjKTtcbn0pIDogKGZ1bmN0aW9uKG8sIG0sIGssIGsyKSB7XG4gICAgaWYgKGsyID09PSB1bmRlZmluZWQpIGsyID0gaztcbiAgICBvW2syXSA9IG1ba107XG59KSk7XG52YXIgX19leHBvcnRTdGFyID0gKHRoaXMgJiYgdGhpcy5fX2V4cG9ydFN0YXIpIHx8IGZ1bmN0aW9uKG0sIGV4cG9ydHMpIHtcbiAgICBmb3IgKHZhciBwIGluIG0pIGlmIChwICE9PSBcImRlZmF1bHRcIiAmJiAhT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKGV4cG9ydHMsIHApKSBfX2NyZWF0ZUJpbmRpbmcoZXhwb3J0cywgbSwgcCk7XG59O1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuX19leHBvcnRTdGFyKHJlcXVpcmUoXCIuL293LWdhbWUtbGlzdGVuZXJcIiksIGV4cG9ydHMpO1xuX19leHBvcnRTdGFyKHJlcXVpcmUoXCIuL293LWdhbWVzLWV2ZW50c1wiKSwgZXhwb3J0cyk7XG5fX2V4cG9ydFN0YXIocmVxdWlyZShcIi4vb3ctZ2FtZXNcIiksIGV4cG9ydHMpO1xuX19leHBvcnRTdGFyKHJlcXVpcmUoXCIuL293LWhvdGtleXNcIiksIGV4cG9ydHMpO1xuX19leHBvcnRTdGFyKHJlcXVpcmUoXCIuL293LWxpc3RlbmVyXCIpLCBleHBvcnRzKTtcbl9fZXhwb3J0U3RhcihyZXF1aXJlKFwiLi9vdy13aW5kb3dcIiksIGV4cG9ydHMpO1xuIiwiXCJ1c2Ugc3RyaWN0XCI7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLk9XR2FtZUxpc3RlbmVyID0gdm9pZCAwO1xuY29uc3Qgb3dfbGlzdGVuZXJfMSA9IHJlcXVpcmUoXCIuL293LWxpc3RlbmVyXCIpO1xuY2xhc3MgT1dHYW1lTGlzdGVuZXIgZXh0ZW5kcyBvd19saXN0ZW5lcl8xLk9XTGlzdGVuZXIge1xuICAgIGNvbnN0cnVjdG9yKGRlbGVnYXRlKSB7XG4gICAgICAgIHN1cGVyKGRlbGVnYXRlKTtcbiAgICAgICAgdGhpcy5vbkdhbWVJbmZvVXBkYXRlZCA9ICh1cGRhdGUpID0+IHtcbiAgICAgICAgICAgIGlmICghdXBkYXRlIHx8ICF1cGRhdGUuZ2FtZUluZm8pIHtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoIXVwZGF0ZS5ydW5uaW5nQ2hhbmdlZCAmJiAhdXBkYXRlLmdhbWVDaGFuZ2VkKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKHVwZGF0ZS5yZWFzb24uaW5jbHVkZXMoXCJnYW1lTGF1bmNoZWRcIikpIHtcbiAgICAgICAgICAgICAgICBpZiAodGhpcy5fZGVsZWdhdGUub25HYW1lU3RhcnRlZCkge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLl9kZWxlZ2F0ZS5vbkdhbWVTdGFydGVkKHVwZGF0ZS5nYW1lSW5mbyk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxzZSBpZiAodXBkYXRlLnJlYXNvbi5pbmNsdWRlcyhcImdhbWVUZXJtaW5hdGVkXCIpKSB7XG4gICAgICAgICAgICAgICAgaWYgKHRoaXMuX2RlbGVnYXRlLm9uR2FtZUVuZGVkKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuX2RlbGVnYXRlLm9uR2FtZUVuZGVkKHVwZGF0ZS5nYW1lSW5mbyk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9O1xuICAgICAgICB0aGlzLm9uUnVubmluZ0dhbWVJbmZvID0gKGluZm8pID0+IHtcbiAgICAgICAgICAgIGlmICghaW5mbykge1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChpbmZvLmlzUnVubmluZykge1xuICAgICAgICAgICAgICAgIGlmICh0aGlzLl9kZWxlZ2F0ZS5vbkdhbWVTdGFydGVkKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuX2RlbGVnYXRlLm9uR2FtZVN0YXJ0ZWQoaW5mbyk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9O1xuICAgIH1cbiAgICBzdGFydCgpIHtcbiAgICAgICAgc3VwZXIuc3RhcnQoKTtcbiAgICAgICAgb3ZlcndvbGYuZ2FtZXMub25HYW1lSW5mb1VwZGF0ZWQuYWRkTGlzdGVuZXIodGhpcy5vbkdhbWVJbmZvVXBkYXRlZCk7XG4gICAgICAgIG92ZXJ3b2xmLmdhbWVzLmdldFJ1bm5pbmdHYW1lSW5mbyh0aGlzLm9uUnVubmluZ0dhbWVJbmZvKTtcbiAgICB9XG4gICAgc3RvcCgpIHtcbiAgICAgICAgb3ZlcndvbGYuZ2FtZXMub25HYW1lSW5mb1VwZGF0ZWQucmVtb3ZlTGlzdGVuZXIodGhpcy5vbkdhbWVJbmZvVXBkYXRlZCk7XG4gICAgfVxufVxuZXhwb3J0cy5PV0dhbWVMaXN0ZW5lciA9IE9XR2FtZUxpc3RlbmVyO1xuIiwiXCJ1c2Ugc3RyaWN0XCI7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLk9XR2FtZXNFdmVudHMgPSB2b2lkIDA7XG5jb25zdCB0aW1lcl8xID0gcmVxdWlyZShcIi4vdGltZXJcIik7XG5jbGFzcyBPV0dhbWVzRXZlbnRzIHtcbiAgICBjb25zdHJ1Y3RvcihkZWxlZ2F0ZSwgcmVxdWlyZWRGZWF0dXJlcywgZmVhdHVyZVJldHJpZXMgPSAxMCkge1xuICAgICAgICB0aGlzLm9uSW5mb1VwZGF0ZXMgPSAoaW5mbykgPT4ge1xuICAgICAgICAgICAgdGhpcy5fZGVsZWdhdGUub25JbmZvVXBkYXRlcyhpbmZvLmluZm8pO1xuICAgICAgICB9O1xuICAgICAgICB0aGlzLm9uTmV3RXZlbnRzID0gKGUpID0+IHtcbiAgICAgICAgICAgIHRoaXMuX2RlbGVnYXRlLm9uTmV3RXZlbnRzKGUpO1xuICAgICAgICB9O1xuICAgICAgICB0aGlzLl9kZWxlZ2F0ZSA9IGRlbGVnYXRlO1xuICAgICAgICB0aGlzLl9yZXF1aXJlZEZlYXR1cmVzID0gcmVxdWlyZWRGZWF0dXJlcztcbiAgICAgICAgdGhpcy5fZmVhdHVyZVJldHJpZXMgPSBmZWF0dXJlUmV0cmllcztcbiAgICB9XG4gICAgYXN5bmMgZ2V0SW5mbygpIHtcbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiB7XG4gICAgICAgICAgICBvdmVyd29sZi5nYW1lcy5ldmVudHMuZ2V0SW5mbyhyZXNvbHZlKTtcbiAgICAgICAgfSk7XG4gICAgfVxuICAgIGFzeW5jIHNldFJlcXVpcmVkRmVhdHVyZXMoKSB7XG4gICAgICAgIGxldCB0cmllcyA9IDEsIHJlc3VsdDtcbiAgICAgICAgd2hpbGUgKHRyaWVzIDw9IHRoaXMuX2ZlYXR1cmVSZXRyaWVzKSB7XG4gICAgICAgICAgICByZXN1bHQgPSBhd2FpdCBuZXcgUHJvbWlzZShyZXNvbHZlID0+IHtcbiAgICAgICAgICAgICAgICBvdmVyd29sZi5nYW1lcy5ldmVudHMuc2V0UmVxdWlyZWRGZWF0dXJlcyh0aGlzLl9yZXF1aXJlZEZlYXR1cmVzLCByZXNvbHZlKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgaWYgKHJlc3VsdC5zdGF0dXMgPT09ICdzdWNjZXNzJykge1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKCdzZXRSZXF1aXJlZEZlYXR1cmVzKCk6IHN1Y2Nlc3M6ICcgKyBKU09OLnN0cmluZ2lmeShyZXN1bHQsIG51bGwsIDIpKTtcbiAgICAgICAgICAgICAgICByZXR1cm4gKHJlc3VsdC5zdXBwb3J0ZWRGZWF0dXJlcy5sZW5ndGggPiAwKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGF3YWl0IHRpbWVyXzEuVGltZXIud2FpdCgzMDAwKTtcbiAgICAgICAgICAgIHRyaWVzKys7XG4gICAgICAgIH1cbiAgICAgICAgY29uc29sZS53YXJuKCdzZXRSZXF1aXJlZEZlYXR1cmVzKCk6IGZhaWx1cmUgYWZ0ZXIgJyArIHRyaWVzICsgJyB0cmllcycgKyBKU09OLnN0cmluZ2lmeShyZXN1bHQsIG51bGwsIDIpKTtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICByZWdpc3RlckV2ZW50cygpIHtcbiAgICAgICAgdGhpcy51blJlZ2lzdGVyRXZlbnRzKCk7XG4gICAgICAgIG92ZXJ3b2xmLmdhbWVzLmV2ZW50cy5vbkluZm9VcGRhdGVzMi5hZGRMaXN0ZW5lcih0aGlzLm9uSW5mb1VwZGF0ZXMpO1xuICAgICAgICBvdmVyd29sZi5nYW1lcy5ldmVudHMub25OZXdFdmVudHMuYWRkTGlzdGVuZXIodGhpcy5vbk5ld0V2ZW50cyk7XG4gICAgfVxuICAgIHVuUmVnaXN0ZXJFdmVudHMoKSB7XG4gICAgICAgIG92ZXJ3b2xmLmdhbWVzLmV2ZW50cy5vbkluZm9VcGRhdGVzMi5yZW1vdmVMaXN0ZW5lcih0aGlzLm9uSW5mb1VwZGF0ZXMpO1xuICAgICAgICBvdmVyd29sZi5nYW1lcy5ldmVudHMub25OZXdFdmVudHMucmVtb3ZlTGlzdGVuZXIodGhpcy5vbk5ld0V2ZW50cyk7XG4gICAgfVxuICAgIGFzeW5jIHN0YXJ0KCkge1xuICAgICAgICBjb25zb2xlLmxvZyhgW293LWdhbWUtZXZlbnRzXSBTVEFSVGApO1xuICAgICAgICB0aGlzLnJlZ2lzdGVyRXZlbnRzKCk7XG4gICAgICAgIGF3YWl0IHRoaXMuc2V0UmVxdWlyZWRGZWF0dXJlcygpO1xuICAgICAgICBjb25zdCB7IHJlcywgc3RhdHVzIH0gPSBhd2FpdCB0aGlzLmdldEluZm8oKTtcbiAgICAgICAgaWYgKHJlcyAmJiBzdGF0dXMgPT09ICdzdWNjZXNzJykge1xuICAgICAgICAgICAgdGhpcy5vbkluZm9VcGRhdGVzKHsgaW5mbzogcmVzIH0pO1xuICAgICAgICB9XG4gICAgfVxuICAgIHN0b3AoKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKGBbb3ctZ2FtZS1ldmVudHNdIFNUT1BgKTtcbiAgICAgICAgdGhpcy51blJlZ2lzdGVyRXZlbnRzKCk7XG4gICAgfVxufVxuZXhwb3J0cy5PV0dhbWVzRXZlbnRzID0gT1dHYW1lc0V2ZW50cztcbiIsIlwidXNlIHN0cmljdFwiO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy5PV0dhbWVzID0gdm9pZCAwO1xuY2xhc3MgT1dHYW1lcyB7XG4gICAgc3RhdGljIGdldFJ1bm5pbmdHYW1lSW5mbygpIHtcbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiB7XG4gICAgICAgICAgICBvdmVyd29sZi5nYW1lcy5nZXRSdW5uaW5nR2FtZUluZm8ocmVzb2x2ZSk7XG4gICAgICAgIH0pO1xuICAgIH1cbiAgICBzdGF0aWMgY2xhc3NJZEZyb21HYW1lSWQoZ2FtZUlkKSB7XG4gICAgICAgIGxldCBjbGFzc0lkID0gTWF0aC5mbG9vcihnYW1lSWQgLyAxMCk7XG4gICAgICAgIHJldHVybiBjbGFzc0lkO1xuICAgIH1cbiAgICBzdGF0aWMgYXN5bmMgZ2V0UmVjZW50bHlQbGF5ZWRHYW1lcyhsaW1pdCA9IDMpIHtcbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiB7XG4gICAgICAgICAgICBpZiAoIW92ZXJ3b2xmLmdhbWVzLmdldFJlY2VudGx5UGxheWVkR2FtZXMpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gcmVzb2x2ZShudWxsKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIG92ZXJ3b2xmLmdhbWVzLmdldFJlY2VudGx5UGxheWVkR2FtZXMobGltaXQsIHJlc3VsdCA9PiB7XG4gICAgICAgICAgICAgICAgcmVzb2x2ZShyZXN1bHQuZ2FtZXMpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0pO1xuICAgIH1cbiAgICBzdGF0aWMgYXN5bmMgZ2V0R2FtZURCSW5mbyhnYW1lQ2xhc3NJZCkge1xuICAgICAgICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUpID0+IHtcbiAgICAgICAgICAgIG92ZXJ3b2xmLmdhbWVzLmdldEdhbWVEQkluZm8oZ2FtZUNsYXNzSWQsIHJlc29sdmUpO1xuICAgICAgICB9KTtcbiAgICB9XG59XG5leHBvcnRzLk9XR2FtZXMgPSBPV0dhbWVzO1xuIiwiXCJ1c2Ugc3RyaWN0XCI7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLk9XSG90a2V5cyA9IHZvaWQgMDtcbmNsYXNzIE9XSG90a2V5cyB7XG4gICAgY29uc3RydWN0b3IoKSB7IH1cbiAgICBzdGF0aWMgZ2V0SG90a2V5VGV4dChob3RrZXlJZCwgZ2FtZUlkKSB7XG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZShyZXNvbHZlID0+IHtcbiAgICAgICAgICAgIG92ZXJ3b2xmLnNldHRpbmdzLmhvdGtleXMuZ2V0KHJlc3VsdCA9PiB7XG4gICAgICAgICAgICAgICAgaWYgKHJlc3VsdCAmJiByZXN1bHQuc3VjY2Vzcykge1xuICAgICAgICAgICAgICAgICAgICBsZXQgaG90a2V5O1xuICAgICAgICAgICAgICAgICAgICBpZiAoZ2FtZUlkID09PSB1bmRlZmluZWQpXG4gICAgICAgICAgICAgICAgICAgICAgICBob3RrZXkgPSByZXN1bHQuZ2xvYmFscy5maW5kKGggPT4gaC5uYW1lID09PSBob3RrZXlJZCk7XG4gICAgICAgICAgICAgICAgICAgIGVsc2UgaWYgKHJlc3VsdC5nYW1lcyAmJiByZXN1bHQuZ2FtZXNbZ2FtZUlkXSlcbiAgICAgICAgICAgICAgICAgICAgICAgIGhvdGtleSA9IHJlc3VsdC5nYW1lc1tnYW1lSWRdLmZpbmQoaCA9PiBoLm5hbWUgPT09IGhvdGtleUlkKTtcbiAgICAgICAgICAgICAgICAgICAgaWYgKGhvdGtleSlcbiAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiByZXNvbHZlKGhvdGtleS5iaW5kaW5nKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgcmVzb2x2ZSgnVU5BU1NJR05FRCcpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0pO1xuICAgIH1cbiAgICBzdGF0aWMgb25Ib3RrZXlEb3duKGhvdGtleUlkLCBhY3Rpb24pIHtcbiAgICAgICAgb3ZlcndvbGYuc2V0dGluZ3MuaG90a2V5cy5vblByZXNzZWQuYWRkTGlzdGVuZXIoKHJlc3VsdCkgPT4ge1xuICAgICAgICAgICAgaWYgKHJlc3VsdCAmJiByZXN1bHQubmFtZSA9PT0gaG90a2V5SWQpXG4gICAgICAgICAgICAgICAgYWN0aW9uKHJlc3VsdCk7XG4gICAgICAgIH0pO1xuICAgIH1cbn1cbmV4cG9ydHMuT1dIb3RrZXlzID0gT1dIb3RrZXlzO1xuIiwiXCJ1c2Ugc3RyaWN0XCI7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLk9XTGlzdGVuZXIgPSB2b2lkIDA7XG5jbGFzcyBPV0xpc3RlbmVyIHtcbiAgICBjb25zdHJ1Y3RvcihkZWxlZ2F0ZSkge1xuICAgICAgICB0aGlzLl9kZWxlZ2F0ZSA9IGRlbGVnYXRlO1xuICAgIH1cbiAgICBzdGFydCgpIHtcbiAgICAgICAgdGhpcy5zdG9wKCk7XG4gICAgfVxufVxuZXhwb3J0cy5PV0xpc3RlbmVyID0gT1dMaXN0ZW5lcjtcbiIsIlwidXNlIHN0cmljdFwiO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy5PV1dpbmRvdyA9IHZvaWQgMDtcbmNsYXNzIE9XV2luZG93IHtcbiAgICBjb25zdHJ1Y3RvcihuYW1lID0gbnVsbCkge1xuICAgICAgICB0aGlzLl9uYW1lID0gbmFtZTtcbiAgICAgICAgdGhpcy5faWQgPSBudWxsO1xuICAgIH1cbiAgICBhc3luYyByZXN0b3JlKCkge1xuICAgICAgICBsZXQgdGhhdCA9IHRoaXM7XG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZShhc3luYyAocmVzb2x2ZSkgPT4ge1xuICAgICAgICAgICAgYXdhaXQgdGhhdC5hc3N1cmVPYnRhaW5lZCgpO1xuICAgICAgICAgICAgbGV0IGlkID0gdGhhdC5faWQ7XG4gICAgICAgICAgICBvdmVyd29sZi53aW5kb3dzLnJlc3RvcmUoaWQsIHJlc3VsdCA9PiB7XG4gICAgICAgICAgICAgICAgaWYgKCFyZXN1bHQuc3VjY2VzcylcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5lcnJvcihgW3Jlc3RvcmVdIC0gYW4gZXJyb3Igb2NjdXJyZWQsIHdpbmRvd0lkPSR7aWR9LCByZWFzb249JHtyZXN1bHQuZXJyb3J9YCk7XG4gICAgICAgICAgICAgICAgcmVzb2x2ZSgpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0pO1xuICAgIH1cbiAgICBhc3luYyBtaW5pbWl6ZSgpIHtcbiAgICAgICAgbGV0IHRoYXQgPSB0aGlzO1xuICAgICAgICByZXR1cm4gbmV3IFByb21pc2UoYXN5bmMgKHJlc29sdmUpID0+IHtcbiAgICAgICAgICAgIGF3YWl0IHRoYXQuYXNzdXJlT2J0YWluZWQoKTtcbiAgICAgICAgICAgIGxldCBpZCA9IHRoYXQuX2lkO1xuICAgICAgICAgICAgb3ZlcndvbGYud2luZG93cy5taW5pbWl6ZShpZCwgKCkgPT4geyB9KTtcbiAgICAgICAgICAgIHJldHVybiByZXNvbHZlKCk7XG4gICAgICAgIH0pO1xuICAgIH1cbiAgICBhc3luYyBtYXhpbWl6ZSgpIHtcbiAgICAgICAgbGV0IHRoYXQgPSB0aGlzO1xuICAgICAgICByZXR1cm4gbmV3IFByb21pc2UoYXN5bmMgKHJlc29sdmUpID0+IHtcbiAgICAgICAgICAgIGF3YWl0IHRoYXQuYXNzdXJlT2J0YWluZWQoKTtcbiAgICAgICAgICAgIGxldCBpZCA9IHRoYXQuX2lkO1xuICAgICAgICAgICAgb3ZlcndvbGYud2luZG93cy5tYXhpbWl6ZShpZCwgKCkgPT4geyB9KTtcbiAgICAgICAgICAgIHJldHVybiByZXNvbHZlKCk7XG4gICAgICAgIH0pO1xuICAgIH1cbiAgICBhc3luYyBoaWRlKCkge1xuICAgICAgICBsZXQgdGhhdCA9IHRoaXM7XG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZShhc3luYyAocmVzb2x2ZSkgPT4ge1xuICAgICAgICAgICAgYXdhaXQgdGhhdC5hc3N1cmVPYnRhaW5lZCgpO1xuICAgICAgICAgICAgbGV0IGlkID0gdGhhdC5faWQ7XG4gICAgICAgICAgICBvdmVyd29sZi53aW5kb3dzLmhpZGUoaWQsICgpID0+IHsgfSk7XG4gICAgICAgICAgICByZXR1cm4gcmVzb2x2ZSgpO1xuICAgICAgICB9KTtcbiAgICB9XG4gICAgYXN5bmMgY2xvc2UoKSB7XG4gICAgICAgIGxldCB0aGF0ID0gdGhpcztcbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlKGFzeW5jIChyZXNvbHZlKSA9PiB7XG4gICAgICAgICAgICBhd2FpdCB0aGF0LmFzc3VyZU9idGFpbmVkKCk7XG4gICAgICAgICAgICBsZXQgaWQgPSB0aGF0Ll9pZDtcbiAgICAgICAgICAgIGNvbnN0IHJlc3VsdCA9IGF3YWl0IHRoaXMuZ2V0V2luZG93U3RhdGUoKTtcbiAgICAgICAgICAgIGlmIChyZXN1bHQuc3VjY2VzcyAmJlxuICAgICAgICAgICAgICAgIChyZXN1bHQud2luZG93X3N0YXRlICE9PSAnY2xvc2VkJykpIHtcbiAgICAgICAgICAgICAgICBhd2FpdCB0aGlzLmludGVybmFsQ2xvc2UoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybiByZXNvbHZlKCk7XG4gICAgICAgIH0pO1xuICAgIH1cbiAgICBkcmFnTW92ZShlbGVtKSB7XG4gICAgICAgIGVsZW0uY2xhc3NOYW1lID0gZWxlbS5jbGFzc05hbWUgKyAnIGRyYWdnYWJsZSc7XG4gICAgICAgIGVsZW0ub25tb3VzZWRvd24gPSBlID0+IHtcbiAgICAgICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgIG92ZXJ3b2xmLndpbmRvd3MuZHJhZ01vdmUodGhpcy5fbmFtZSk7XG4gICAgICAgIH07XG4gICAgfVxuICAgIGFzeW5jIGdldFdpbmRvd1N0YXRlKCkge1xuICAgICAgICBsZXQgdGhhdCA9IHRoaXM7XG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZShhc3luYyAocmVzb2x2ZSkgPT4ge1xuICAgICAgICAgICAgYXdhaXQgdGhhdC5hc3N1cmVPYnRhaW5lZCgpO1xuICAgICAgICAgICAgbGV0IGlkID0gdGhhdC5faWQ7XG4gICAgICAgICAgICBvdmVyd29sZi53aW5kb3dzLmdldFdpbmRvd1N0YXRlKGlkLCByZXNvbHZlKTtcbiAgICAgICAgfSk7XG4gICAgfVxuICAgIHN0YXRpYyBhc3luYyBnZXRDdXJyZW50SW5mbygpIHtcbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlKGFzeW5jIChyZXNvbHZlKSA9PiB7XG4gICAgICAgICAgICBvdmVyd29sZi53aW5kb3dzLmdldEN1cnJlbnRXaW5kb3cocmVzdWx0ID0+IHtcbiAgICAgICAgICAgICAgICByZXNvbHZlKHJlc3VsdC53aW5kb3cpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0pO1xuICAgIH1cbiAgICBvYnRhaW4oKSB7XG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgICAgICAgICBjb25zdCBjYiA9IHJlcyA9PiB7XG4gICAgICAgICAgICAgICAgaWYgKHJlcyAmJiByZXMuc3RhdHVzID09PSBcInN1Y2Nlc3NcIiAmJiByZXMud2luZG93ICYmIHJlcy53aW5kb3cuaWQpIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5faWQgPSByZXMud2luZG93LmlkO1xuICAgICAgICAgICAgICAgICAgICBpZiAoIXRoaXMuX25hbWUpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuX25hbWUgPSByZXMud2luZG93Lm5hbWU7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZShyZXMud2luZG93KTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuX2lkID0gbnVsbDtcbiAgICAgICAgICAgICAgICAgICAgcmVqZWN0KCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIGlmICghdGhpcy5fbmFtZSkge1xuICAgICAgICAgICAgICAgIG92ZXJ3b2xmLndpbmRvd3MuZ2V0Q3VycmVudFdpbmRvdyhjYik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICBvdmVyd29sZi53aW5kb3dzLm9idGFpbkRlY2xhcmVkV2luZG93KHRoaXMuX25hbWUsIGNiKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxuICAgIGFzeW5jIGFzc3VyZU9idGFpbmVkKCkge1xuICAgICAgICBsZXQgdGhhdCA9IHRoaXM7XG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZShhc3luYyAocmVzb2x2ZSkgPT4ge1xuICAgICAgICAgICAgYXdhaXQgdGhhdC5vYnRhaW4oKTtcbiAgICAgICAgICAgIHJldHVybiByZXNvbHZlKCk7XG4gICAgICAgIH0pO1xuICAgIH1cbiAgICBhc3luYyBpbnRlcm5hbENsb3NlKCkge1xuICAgICAgICBsZXQgdGhhdCA9IHRoaXM7XG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZShhc3luYyAocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgICAgICAgICBhd2FpdCB0aGF0LmFzc3VyZU9idGFpbmVkKCk7XG4gICAgICAgICAgICBsZXQgaWQgPSB0aGF0Ll9pZDtcbiAgICAgICAgICAgIG92ZXJ3b2xmLndpbmRvd3MuY2xvc2UoaWQsIHJlcyA9PiB7XG4gICAgICAgICAgICAgICAgaWYgKHJlcyAmJiByZXMuc3VjY2VzcylcbiAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZSgpO1xuICAgICAgICAgICAgICAgIGVsc2VcbiAgICAgICAgICAgICAgICAgICAgcmVqZWN0KHJlcyk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfSk7XG4gICAgfVxufVxuZXhwb3J0cy5PV1dpbmRvdyA9IE9XV2luZG93O1xuIiwiXCJ1c2Ugc3RyaWN0XCI7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLlRpbWVyID0gdm9pZCAwO1xuY2xhc3MgVGltZXIge1xuICAgIHN0YXRpYyBhc3luYyB3YWl0KGludGVydmFsSW5NUykge1xuICAgICAgICByZXR1cm4gbmV3IFByb21pc2UocmVzb2x2ZSA9PiB7XG4gICAgICAgICAgICBzZXRUaW1lb3V0KHJlc29sdmUsIGludGVydmFsSW5NUyk7XG4gICAgICAgIH0pO1xuICAgIH1cbiAgICBjb25zdHJ1Y3RvcihkZWxlZ2F0ZSwgaWQpIHtcbiAgICAgICAgdGhpcy5fdGltZXJJZCA9IG51bGw7XG4gICAgICAgIHRoaXMuaGFuZGxlVGltZXJFdmVudCA9ICgpID0+IHtcbiAgICAgICAgICAgIHRoaXMuX3RpbWVySWQgPSBudWxsO1xuICAgICAgICAgICAgdGhpcy5fZGVsZWdhdGUub25UaW1lcih0aGlzLl9pZCk7XG4gICAgICAgIH07XG4gICAgICAgIHRoaXMuX2RlbGVnYXRlID0gZGVsZWdhdGU7XG4gICAgICAgIHRoaXMuX2lkID0gaWQ7XG4gICAgfVxuICAgIHN0YXJ0KGludGVydmFsSW5NUykge1xuICAgICAgICB0aGlzLnN0b3AoKTtcbiAgICAgICAgdGhpcy5fdGltZXJJZCA9IHNldFRpbWVvdXQodGhpcy5oYW5kbGVUaW1lckV2ZW50LCBpbnRlcnZhbEluTVMpO1xuICAgIH1cbiAgICBzdG9wKCkge1xuICAgICAgICBpZiAodGhpcy5fdGltZXJJZCA9PSBudWxsKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgY2xlYXJUaW1lb3V0KHRoaXMuX3RpbWVySWQpO1xuICAgICAgICB0aGlzLl90aW1lcklkID0gbnVsbDtcbiAgICB9XG59XG5leHBvcnRzLlRpbWVyID0gVGltZXI7XG4iLCJpbXBvcnQgeyBPV1dpbmRvdyB9IGZyb20gXCJAb3ZlcndvbGYvb3ZlcndvbGYtYXBpLXRzXCJcblxuLy8gZGVyaXZlZCBmcm9tIGh0dHBzOi8vZ2l0aHViLmNvbS9vdmVyd29sZi9zYW1wbGUtYXBwL2Jsb2IvbWFzdGVyL3RzL3NyYy9BcHBXaW5kb3cudHNcbi8vIHB1Ymxpc2hlZCB3aXRob3V0IGFuIGV4cGxpY2l0IGxpY2Vuc2UgYnV0IGNvbW11bmljYXRlZCB0byBiZSBmcmVlIHRvIHVzZSBieSBkZXZlbG9wZXJzQG92ZXJ3b2xmLmNvbVxuXG50eXBlIE51bGxhYmxlPFQ+ID0gVCB8IG51bGxcblxuLy8gQSBiYXNlIGNsYXNzIGZvciB0aGUgYXBwJ3MgZm9yZWdyb3VuZCB3aW5kb3dzLlxuLy8gU2V0cyB0aGUgbW9kYWwgYW5kIGRyYWcgYmVoYXZpb3JzLCB3aGljaCBhcmUgc2hhcmVkIGFjY3Jvc3MgdGhlIGRlc2t0b3AgYW5kIGluLWdhbWUgd2luZG93cy5cbmV4cG9ydCBjbGFzcyBBcHBXaW5kb3cge1xuICAgIHByb3RlY3RlZCBjdXJyV2luZG93OiBPV1dpbmRvd1xuICAgIHByb3RlY3RlZCBtYWluV2luZG93OiBPV1dpbmRvd1xuICAgIHByb3RlY3RlZCBtYXhpbWl6ZWQ6IGJvb2xlYW4gPSBmYWxzZVxuXG4gICAgY29uc3RydWN0b3Iod2luZG93TmFtZSkge1xuICAgICAgICB0aGlzLm1haW5XaW5kb3cgPSBuZXcgT1dXaW5kb3coXCJiYWNrZ3JvdW5kXCIpXG4gICAgICAgIHRoaXMuY3VycldpbmRvdyA9IG5ldyBPV1dpbmRvdyh3aW5kb3dOYW1lKVxuXG4gICAgICAgIGNvbnN0IGNsb3NlQnV0dG9uOiBOdWxsYWJsZTxIVE1MRWxlbWVudD4gPVxuICAgICAgICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJjbG9zZUJ1dHRvblwiKVxuICAgICAgICBjb25zdCBtYXhpbWl6ZUJ1dHRvbjogTnVsbGFibGU8SFRNTEVsZW1lbnQ+ID1cbiAgICAgICAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwibWF4aW1pemVCdXR0b25cIilcbiAgICAgICAgY29uc3QgbWluaW1pemVCdXR0b246IE51bGxhYmxlPEhUTUxFbGVtZW50PiA9XG4gICAgICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcIm1pbmltaXplQnV0dG9uXCIpXG4gICAgICAgIGNvbnN0IGhlYWRlcjogTnVsbGFibGU8SFRNTEVsZW1lbnQ+ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJoZWFkZXJcIilcblxuICAgICAgICAvLyBzZXQgdGhlIGVsZW1lbnQgdGhhdCBjYW4gYmUgZHJhZ2dlZFxuICAgICAgICB0aGlzLnNldERyYWcoaGVhZGVyKVxuXG4gICAgICAgIC8vIGNsaWNrIG9uIHRoZSBjbG9zZSBidXR0b25cbiAgICAgICAgY2xvc2VCdXR0b24uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIChlKSA9PiB7XG4gICAgICAgICAgICB0aGlzLm9uX2Nsb3NlKGUpXG4gICAgICAgICAgICB0aGlzLmN1cnJXaW5kb3cuY2xvc2UoKVxuICAgICAgICB9KVxuICAgICAgICAvLyBjbGljayBvbiB0aGUgbWluaW1pemUgYnV0dG9uXG4gICAgICAgIG1pbmltaXplQnV0dG9uLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCAoZSkgPT4ge1xuICAgICAgICAgICAgdGhpcy5vbl9taW5pbWl6ZShlKVxuICAgICAgICAgICAgdGhpcy5jdXJyV2luZG93Lm1pbmltaXplKClcbiAgICAgICAgfSlcbiAgICAgICAgLy8gY2xpY2sgb24gdGhlIG1heGltaXplIGJ1dHRvblxuICAgICAgICBtYXhpbWl6ZUJ1dHRvbi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgKGUpID0+IHtcbiAgICAgICAgICAgIHRoaXMub25fbWF4aW1pemUoZSlcblxuICAgICAgICAgICAgaWYgKCF0aGlzLm1heGltaXplZCkge1xuICAgICAgICAgICAgICAgIHRoaXMuY3VycldpbmRvdy5tYXhpbWl6ZSgpXG4gICAgICAgICAgICAgICAgbWF4aW1pemVCdXR0b24uY2xhc3NMaXN0LnJlbW92ZShcIndpbmRvdy1jb250cm9sLW1heGltaXplXCIpXG4gICAgICAgICAgICAgICAgbWF4aW1pemVCdXR0b24uY2xhc3NMaXN0LmFkZChcIndpbmRvdy1jb250cm9sLXJlc3RvcmVcIilcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgdGhpcy5jdXJyV2luZG93LnJlc3RvcmUoKVxuICAgICAgICAgICAgICAgIG1heGltaXplQnV0dG9uLmNsYXNzTGlzdC5yZW1vdmUoXCJ3aW5kb3ctY29udHJvbC1yZXN0b3JlXCIpXG4gICAgICAgICAgICAgICAgbWF4aW1pemVCdXR0b24uY2xhc3NMaXN0LmFkZChcIndpbmRvdy1jb250cm9sLW1heGltaXplXCIpXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIHRoaXMubWF4aW1pemVkID0gIXRoaXMubWF4aW1pemVkXG4gICAgICAgIH0pXG4gICAgfVxuXG4gICAgcHVibGljIGFzeW5jIGdldFdpbmRvd1N0YXRlKCkge1xuICAgICAgICByZXR1cm4gYXdhaXQgdGhpcy5jdXJyV2luZG93LmdldFdpbmRvd1N0YXRlKClcbiAgICB9XG5cbiAgICBwcml2YXRlIGFzeW5jIHNldERyYWcoZWxlbTogSFRNTEVsZW1lbnQpIHtcbiAgICAgICAgdGhpcy5jdXJyV2luZG93LmRyYWdNb3ZlKGVsZW0pXG4gICAgfVxuXG4gICAgcHJvdGVjdGVkIGFzeW5jIG9uX2Nsb3NlKGU6IEV2ZW50KSB7XG4gICAgICAgIHJldHVyblxuICAgIH1cblxuICAgIHByb3RlY3RlZCBhc3luYyBvbl9taW5pbWl6ZShlOiBFdmVudCkge1xuICAgICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBwcm90ZWN0ZWQgYXN5bmMgb25fbWF4aW1pemUoZTogRXZlbnQpIHtcbiAgICAgICAgcmV0dXJuXG4gICAgfVxufVxuIiwiY29uc3QgaW50ZXJlc3RpbmdGZWF0dXJlcyA9IHtcbiAgICA3NjU6IFtcImdlcF9pbnRlcm5hbFwiLCBcImdhbWVfaW5mb1wiXSxcbiAgICA0Njg4OiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJnYW1lX2luZm9cIiwgXCJtYXRjaF9pbmZvXCJdLFxuICAgIDU0MjY6IFtcbiAgICAgICAgXCJnZXBfaW50ZXJuYWxcIixcbiAgICAgICAgXCJzdW1tb25lcl9pbmZvXCIsXG4gICAgICAgIFwiZ2FtZU1vZGVcIixcbiAgICAgICAgXCJ0ZWFtc1wiLFxuICAgICAgICBcImdvbGRcIixcbiAgICAgICAgXCJtaW5pb25zXCIsXG4gICAgICAgIFwibWF0Y2hTdGF0ZVwiLFxuICAgICAgICBcImxldmVsXCIsXG4gICAgICAgIFwia2lsbFwiLFxuICAgICAgICBcImRlYXRoXCIsXG4gICAgICAgIFwicmVzcGF3blwiLFxuICAgICAgICBcImFzc2lzdFwiLFxuICAgICAgICBcImFiaWxpdGllc1wiLFxuICAgICAgICBcImNvdW50ZXJzXCIsXG4gICAgICAgIFwibWF0Y2hfaW5mb1wiLFxuICAgICAgICBcImxpdmVfY2xpZW50X2RhdGFcIixcbiAgICAgICAgXCJoZWFsXCIsXG4gICAgICAgIFwiZGFtYWdlXCIsXG4gICAgICAgIFwianVuZ2xlX2NhbXBzXCIsXG4gICAgICAgIFwidGVhbV9mcmFtZXNcIixcbiAgICAgICAgXCJjaGF0XCIsXG4gICAgICAgIFwiYW5ub3VuY2VyXCIsXG4gICAgICAgIFwicGFuZWxfbG9jYXRpb25cIixcbiAgICBdLFxuICAgIDYzNTA6IFtcImdlcF9pbnRlcm5hbFwiLCBcIm1hdGNoX2luZm9cIl0sXG4gICAgNzIxMjogW1wiZ2VwX2ludGVybmFsXCIsIFwia2lsbFwiLCBcImRlYXRoXCIsIFwibWF0Y2hfaW5mb1wiLCBcIm1lXCIsIFwiZ2FtZV9pbmZvXCJdLFxuICAgIDczMTQ6IFtcbiAgICAgICAgXCJnZXBfaW50ZXJuYWxcIixcbiAgICAgICAgXCJwYXJ0eVwiLFxuICAgICAgICBcInJvc3RlclwiLFxuICAgICAgICBcIm1hdGNoX2luZm9cIixcbiAgICAgICAgXCJnYW1lX3N0YXRlX2NoYW5nZWRcIixcbiAgICAgICAgXCJtYXRjaF9lbmRlZFwiLFxuICAgICAgICBcImtpbGxcIixcbiAgICAgICAgXCJhc3Npc3RcIixcbiAgICAgICAgXCJkZWF0aFwiLFxuICAgICAgICBcImNzXCIsXG4gICAgICAgIFwiaGVyb19hdHRyaWJ1dGVzX3NraWxsZWRcIixcbiAgICAgICAgXCJoZXJvX2FiaWxpdHlfc2tpbGxlZFwiLFxuICAgICAgICBcImhlcm9fYWJpbGl0eV91c2VkXCIsXG4gICAgICAgIFwibWVcIixcbiAgICAgICAgXCJnYW1lXCIsXG4gICAgICAgIFwibWF0Y2hfc3RhdGVfY2hhbmdlZFwiLFxuICAgICAgICBcImNsb2NrX3RpbWVfY2hhbmdlZFwiLFxuICAgICAgICBcImdhbWVfc3RhdGVcIixcbiAgICAgICAgXCJkYW1hZ2VcIixcbiAgICBdLFxuICAgIDgwMzI6IFtcImdlcF9pbnRlcm5hbFwiLCBcImdhbWVfaW5mb1wiLCBcIm1hdGNoX2luZm9cIiwgXCJjb3VudGVyc1wiLCBcIm1vZHNcIl0sXG4gICAgODk1NDogW1wiZ2VwX2ludGVybmFsXCIsIFwiZ2FtZV9pbmZvXCIsIFwibWF0Y2hfaW5mb1wiXSxcbiAgICA5ODk4OiBbXG4gICAgICAgIFwiZ2VwX2ludGVybmFsXCIsXG4gICAgICAgIFwiY29sbGVjdGlvblwiLFxuICAgICAgICBcInNjZW5lX3N0YXRlXCIsXG4gICAgICAgIFwiZGVja3NcIixcbiAgICAgICAgXCJtYXRjaFwiLFxuICAgICAgICBcIm1hdGNoX2luZm9cIixcbiAgICAgICAgXCJhcmVuYVwiLFxuICAgIF0sXG4gICAgMTA3OTg6IFtcbiAgICAgICAgXCJnZXBfaW50ZXJuYWxcIixcbiAgICAgICAgXCJzdGF0c1wiLFxuICAgICAgICBcInRlYW1Hb2FsXCIsXG4gICAgICAgIFwib3Bwb3NpbmdUZWFtR29hbFwiLFxuICAgICAgICBcIm1hdGNoXCIsXG4gICAgICAgIFwicm9zdGVyXCIsXG4gICAgICAgIFwibWVcIixcbiAgICAgICAgXCJtYXRjaF9pbmZvXCIsXG4gICAgICAgIFwiZGVhdGhcIixcbiAgICAgICAgXCJnYW1lX2luZm9cIixcbiAgICAgICAgXCJ0cmFpbmluZ1wiLFxuICAgIF0sXG4gICAgMTA4MjY6IFtcbiAgICAgICAgXCJnZXBfaW50ZXJuYWxcIixcbiAgICAgICAgXCJnYW1lX2luZm9cIixcbiAgICAgICAgXCJtYXRjaFwiLFxuICAgICAgICBcInJvc3RlclwiLFxuICAgICAgICBcImtpbGxcIixcbiAgICAgICAgXCJkZWF0aFwiLFxuICAgICAgICBcIm1hdGNoX2luZm9cIixcbiAgICAgICAgXCJtZVwiLFxuICAgICAgICBcImRlZnVzZXJcIixcbiAgICBdLFxuICAgIDEwODQ0OiBbXG4gICAgICAgIFwiZ2VwX2ludGVybmFsXCIsXG4gICAgICAgIFwibWF0Y2hfaW5mb1wiLFxuICAgICAgICBcImtpbGxcIixcbiAgICAgICAgXCJkZWF0aFwiLFxuICAgICAgICBcImFzc2lzdFwiLFxuICAgICAgICBcImdhbWVfaW5mb1wiLFxuICAgICAgICBcInJvc3RlclwiLFxuICAgIF0sXG4gICAgMTA5MDI6IFtcbiAgICAgICAgXCJnZXBfaW50ZXJuYWxcIixcbiAgICAgICAgXCJzdW1tb25lcl9pbmZvXCIsXG4gICAgICAgIFwiZ2FtZV9mbG93XCIsXG4gICAgICAgIFwiY2hhbXBfc2VsZWN0XCIsXG4gICAgICAgIFwibG9iYnlfaW5mb1wiLFxuICAgICAgICBcImVuZF9nYW1lXCIsXG4gICAgICAgIFwibGN1X2luZm9cIixcbiAgICAgICAgXCJnYW1lX2luZm9cIixcbiAgICBdLFxuICAgIDEwOTA2OiBbXG4gICAgICAgIFwiZ2VwX2ludGVybmFsXCIsXG4gICAgICAgIFwia2lsbFwiLFxuICAgICAgICBcIm1hdGNoXCIsXG4gICAgICAgIFwicmFua1wiLFxuICAgICAgICBcImRlYXRoXCIsXG4gICAgICAgIFwibG9jYXRpb25cIixcbiAgICAgICAgXCJtZVwiLFxuICAgICAgICBcInRlYW1cIixcbiAgICAgICAgXCJwaGFzZVwiLFxuICAgICAgICBcIm1hcFwiLFxuICAgICAgICBcInJvc3RlclwiLFxuICAgICAgICBcInJldml2ZWRcIixcbiAgICAgICAgXCJraWxsZXJcIixcbiAgICAgICAgXCJjb3VudGVyc1wiLFxuICAgICAgICBcIm1hdGNoX2luZm9cIixcbiAgICAgICAgXCJ2aWN0aW1OYW1lXCIsXG4gICAgXSxcbiAgICAvLyBMZWFndWUgb2YgbGVnZW5kczogU3dhcm1cbiAgICAvLyBzcGVjaWFsIGdhbWUgSUQsIHNlZSBodHRwczovL2Rldi5vdmVyd29sZi5jb20vb3ctbmF0aXZlL2xpdmUtZ2FtZS1kYXRhLWdlcC9zdXBwb3J0ZWQtZ2FtZXMvbGVhZ3VlLW9mLWxlZ2VuZHMtc3dhcm0vXG4gICAgMTM5NTY6IFtcbiAgICAgICAgXCJnZXBfaW50ZXJuYWxcIixcbiAgICAgICAgXCJtYXRjaFwiLFxuICAgICAgICBcImRlYXRoXCIsXG4gICAgICAgIFwiYWJpbGl0aWVzXCIsXG4gICAgICAgIFwibWluaW9uc1wiLFxuICAgICAgICBcImNoYXRcIixcbiAgICAgICAgXCJ0ZWFtc1wiLFxuICAgICAgICBcImNvdW50ZXJzXCIsXG4gICAgICAgIFwidGVhbV9mcmFtZXNcIixcbiAgICAgICAgXCJyZXNwYXduXCIsXG4gICAgICAgIFwibWF0Y2hfaW5mb1wiLFxuICAgICAgICBcIm1hdGNoU3RhdGVcIixcbiAgICAgICAgXCJkYW1hZ2VcIixcbiAgICAgICAgXCJzdW1tb25lcl9pbmZvXCIsXG4gICAgICAgIFwibGl2ZV9jbGllbnRfZGF0YVwiLFxuICAgIF0sXG4gICAgMjEyMTY6IFtcbiAgICAgICAgXCJnZXBfaW50ZXJuYWxcIixcbiAgICAgICAgXCJpdGVtc1wiLFxuICAgICAgICBcImtpbGxcIixcbiAgICAgICAgXCJtYXRjaF9pbmZvXCIsXG4gICAgICAgIFwicmFua1wiLFxuICAgICAgICBcIm1lXCIsXG4gICAgICAgIFwicGhhc2VcIixcbiAgICAgICAgXCJsb2NhdGlvblwiLFxuICAgICAgICBcInRlYW1cIixcbiAgICAgICAgXCJraWxsZWRcIixcbiAgICAgICAgXCJraWxsZXJcIixcbiAgICAgICAgXCJyZXZpdmVkXCIsXG4gICAgICAgIFwiZGVhdGhcIixcbiAgICAgICAgXCJjb3VudGVyc1wiLFxuICAgICAgICBcIm1hdGNoXCIsXG4gICAgICAgIFwibWFwXCIsXG4gICAgICAgIFwiZ2FtZV9pbmZvXCIsXG4gICAgXSxcbiAgICAyMTMwODogW1wiZ2VwX2ludGVybmFsXCIsIFwiZ2FtZV9pbmZvXCIsIFwibWF0Y2hfaW5mb1wiXSxcbiAgICAyMTQwNDogW1xuICAgICAgICBcImdlcF9pbnRlcm5hbFwiLFxuICAgICAgICBcImdhbWVfaW5mb1wiLFxuICAgICAgICBcIm1hdGNoX2luZm9cIixcbiAgICAgICAgXCJwbGF5ZXJcIixcbiAgICAgICAgXCJsb2NhdGlvblwiLFxuICAgICAgICBcIm1hdGNoXCIsXG4gICAgICAgIFwiZmVlZFwiLFxuICAgICAgICBcImNvbm5lY3Rpb25cIixcbiAgICAgICAgXCJraWxsXCIsXG4gICAgICAgIFwiZGVhdGhcIixcbiAgICAgICAgXCJwb3J0YWxcIixcbiAgICBdLFxuICAgIDIxNTU2OiBbXG4gICAgICAgIFwiZ2VwX2ludGVybmFsXCIsXG4gICAgICAgIFwibWF0Y2hcIixcbiAgICAgICAgXCJzdW1tb25lcl9pbmZvXCIsXG4gICAgICAgIFwibWF0Y2hTdGF0ZVwiLFxuICAgICAgICBcImxpdmVfY2xpZW50X2RhdGFcIixcbiAgICAgICAgXCJtYXRjaF9pbmZvXCIsXG4gICAgICAgIFwiYXVnbWVudHNcIixcbiAgICAgICAgXCJkYW1hZ2VcIixcbiAgICAgICAgXCJoZWFsXCIsXG4gICAgICAgIFwidGVhbXNcIixcbiAgICBdLFxuICAgIDIxNTY2OiBbXG4gICAgICAgIFwiZ2VwX2ludGVybmFsXCIsXG4gICAgICAgIFwibWF0Y2hfc3RhdGVcIixcbiAgICAgICAgXCJraWxsXCIsXG4gICAgICAgIFwiZGVhdGhcIixcbiAgICAgICAgXCJtZVwiLFxuICAgICAgICBcInRlYW1cIixcbiAgICAgICAgXCJyZXZpdmVcIixcbiAgICAgICAgXCJyYW5rXCIsXG4gICAgICAgIFwibG9jYXRpb25cIixcbiAgICAgICAgXCJyb3N0ZXJcIixcbiAgICAgICAgXCJtYXRjaF9zdW1tYXJ5XCIsXG4gICAgICAgIFwia2lsbF9mZWVkXCIsXG4gICAgICAgIFwiZGFtYWdlXCIsXG4gICAgICAgIFwiaW52ZW50b3J5XCIsXG4gICAgICAgIFwibWF0Y2hfaW5mb1wiLFxuICAgICAgICBcImdhbWVfaW5mb1wiLFxuICAgICAgICBcImxvY2FsaXphdGlvblwiLFxuICAgIF0sXG4gICAgMjE1NzA6IFtcbiAgICAgICAgXCJnZXBfaW50ZXJuYWxcIixcbiAgICAgICAgXCJtYXRjaF9pbmZvXCIsXG4gICAgICAgIFwibWVcIixcbiAgICAgICAgXCJyb3N0ZXJcIixcbiAgICAgICAgXCJzdG9yZVwiLFxuICAgICAgICBcImJvYXJkXCIsXG4gICAgICAgIFwiYmVuY2hcIixcbiAgICAgICAgXCJjYXJvdXNlbFwiLFxuICAgICAgICBcImxpdmVfY2xpZW50X2RhdGFcIixcbiAgICBdLFxuICAgIDIxNjIwOiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJnYW1lX2NsaWVudF9kYXRhXCIsIFwibWF0Y2hfaW5mb1wiXSxcbiAgICAyMTYzNDogW1wiZ2VwX2ludGVybmFsXCIsIFwibWF0Y2hfaW5mb1wiLCBcImdhbWVfaW5mb1wiXSxcbiAgICAyMTY0MDogW1wiZ2VwX2ludGVybmFsXCIsIFwiZ2FtZV9pbmZvXCIsIFwibWVcIiwgXCJraWxsXCIsIFwiZGVhdGhcIiwgXCJtYXRjaF9pbmZvXCJdLFxuICAgIDIxNjU2OiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJnYW1lX2luZm9cIiwgXCJtYXRjaF9pbmZvXCJdLFxuICAgIDIxODE2OiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJnYW1lX2luZm9cIl0sXG4gICAgMjE4NDg6IFtcImdlcF9pbnRlcm5hbFwiLCBcImdhbWVfaW5mb1wiLCBcIm1hdGNoX2luZm9cIl0sXG4gICAgMjE4NTQ6IFtcbiAgICAgICAgXCJnZXBfaW50ZXJuYWxcIixcbiAgICAgICAgXCJtYXRjaF9pbmZvXCIsXG4gICAgICAgIFwiZ2FtZV9pbmZvXCIsXG4gICAgICAgIFwia2lsbFwiLFxuICAgICAgICBcImRlYXRoXCIsXG4gICAgICAgIFwiYXNzaXN0XCIsXG4gICAgXSxcbiAgICAyMTg2NDogW1wiZ2VwX2ludGVybmFsXCIsIFwiZ2FtZV9pbmZvXCIsIFwibWF0Y2hfaW5mb1wiLCBcImxvY2F0aW9uXCJdLFxuICAgIDIxODc2OiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJtYXRjaF9pbmZvXCIsIFwiZ2FtZV9pbmZvXCIsIFwibWVcIiwgXCJraWxsXCIsIFwiZGVhdGhcIl0sXG4gICAgMjIwODg6IFtcImdlcF9pbnRlcm5hbFwiLCBcImdhbWVfaW5mb1wiLCBcIm1hdGNoX2luZm9cIiwgXCJsb2NhdGlvblwiXSxcbiAgICAyMjE3NjogW1wiZ2VwX2ludGVybmFsXCIsIFwibWF0Y2hfaW5mb1wiLCBcImdhbWVfaW5mb1wiXSxcbiAgICAyMjMyODogW1wiZ2VwX2ludGVybmFsXCIsIFwibWF0Y2hfaW5mb1wiLCBcImdhbWVfaW5mb1wiXSxcbiAgICAyMjU4NDogW1wiZ2VwX2ludGVybmFsXCIsIFwibWF0Y2hfaW5mb1wiXSxcbiAgICAyMjYzODogW1wiZ2VwX2ludGVybmFsXCIsIFwibWF0Y2hfaW5mb1wiLCBcImxvY2F0aW9uXCJdLFxuICAgIDIyNzAwOiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJtYXRjaF9pbmZvXCIsIFwiZ2FtZV9pbmZvXCIsIFwibG9jYXRpb25cIiwgXCJtZVwiXSxcbiAgICAyMjczMDogW1wiZ2VwX2ludGVybmFsXCIsIFwibWF0Y2hfaW5mb1wiLCBcImxpdmVfZGF0YVwiXSxcbiAgICAyMjgwNDogW1wiZ2VwX2ludGVybmFsXCIsIFwiZ2FtZV9pbmZvXCIsIFwibWF0Y2hfaW5mb1wiXSxcbiAgICAyMjg0ODogW1xuICAgICAgICBcImdlcF9pbnRlcm5hbFwiLFxuICAgICAgICBcInN1bW1vbmVyX2luZm9cIixcbiAgICAgICAgXCJnYW1lTW9kZVwiLFxuICAgICAgICBcInRlYW1zXCIsXG4gICAgICAgIFwiZ29sZFwiLFxuICAgICAgICBcIm1pbmlvbnNcIixcbiAgICAgICAgXCJtYXRjaFN0YXRlXCIsXG4gICAgICAgIFwibGV2ZWxcIixcbiAgICAgICAgXCJraWxsXCIsXG4gICAgICAgIFwiZGVhdGhcIixcbiAgICAgICAgXCJyZXNwYXduXCIsXG4gICAgICAgIFwiYXNzaXN0XCIsXG4gICAgICAgIFwiYWJpbGl0aWVzXCIsXG4gICAgICAgIFwiY291bnRlcnNcIixcbiAgICAgICAgXCJtYXRjaF9pbmZvXCIsXG4gICAgICAgIFwibGl2ZV9jbGllbnRfZGF0YVwiLFxuICAgICAgICBcImhlYWxcIixcbiAgICAgICAgXCJkYW1hZ2VcIixcbiAgICAgICAgXCJqdW5nbGVfY2FtcHNcIixcbiAgICAgICAgXCJ0ZWFtX2ZyYW1lc1wiLFxuICAgICAgICBcImNoYXRcIixcbiAgICAgICAgXCJhbm5vdW5jZXJcIixcbiAgICBdLFxuICAgIDIyODk0OiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJtYXRjaF9pbmZvXCIsIFwiZ2FtZV9pbmZvXCJdLFxuICAgIDIzNDI0OiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJtYXRjaF9pbmZvXCIsIFwiZ2FtZV9pbmZvXCJdLFxuICAgIDIzNDc4OiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJnYW1lX2luZm9cIiwgXCJtYXRjaF9pbmZvXCJdLFxuICAgIDIzNTIyOiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJnYW1lX2luZm9cIiwgXCJtYXRjaF9pbmZvXCJdLFxuICAgIDIzOTMwOiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJnYW1lX2luZm9cIiwgXCJtYXRjaF9pbmZvXCJdLFxuICAgIDIzOTQ0OiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJnYW1lX2luZm9cIiwgXCJtYXRjaF9pbmZvXCIsIFwibG9jYXRpb25cIl0sXG4gICAgMjQwMDA6IFtcImdlcF9pbnRlcm5hbFwiLCBcImdhbWVfaW5mb1wiLCBcIm1hdGNoX2luZm9cIl0sXG4gICAgMjQxMTA6IFtcImdlcF9pbnRlcm5hbFwiLCBcImdhbWVfaW5mb1wiLCBcIm1hdGNoX2luZm9cIl0sXG4gICAgMjQzMDA6IFtcImdlcF9pbnRlcm5hbFwiLCBcImdhbWVfaW5mb1wiLCBcIm1hdGNoX2luZm9cIl0sXG4gICAgMjQzNDY6IFtcImdlcF9pbnRlcm5hbFwiLCBcIm1hdGNoX2luZm9cIiwgXCJnYW1lX2luZm9cIl0sXG4gICAgMjQ0ODI6IFtcImdlcF9pbnRlcm5hbFwiLCBcImdhbWVfaW5mb1wiLCBcIm1hdGNoX2luZm9cIl0sXG4gICAgMjQ1MDQ6IFtcImdlcF9pbnRlcm5hbFwiLCBcImdhbWVfaW5mb1wiLCBcIm1hdGNoX2luZm9cIl0sXG4gICAgMjQ1NDI6IFtcImdlcF9pbnRlcm5hbFwiLCBcImdhbWVfaW5mb1wiLCBcIm1hdGNoX2luZm9cIl0sXG4gICAgMjQ1NDg6IFtcImdlcF9pbnRlcm5hbFwiLCBcIm1hdGNoX2luZm9cIiwgXCJnYW1lX2luZm9cIl0sXG4gICAgMjQ4ODY6IFtcImdlcF9pbnRlcm5hbFwiLCBcIm1lXCIsIFwibWF0Y2hfaW5mb1wiLCBcImRlYXRoXCIsIFwia2lsbFwiLCBcImdhbWVfaW5mb1wiXSxcbiAgICAyNDg5MDogW1wiZ2VwX2ludGVybmFsXCIsIFwibWF0Y2hfaW5mb1wiLCBcImdhbWVfaW5mb1wiXSxcbiAgICAyNTQ0NjogW1wiZ2VwX2ludGVybmFsXCIsIFwiZ2FtZV9pbmZvXCIsIFwibWF0Y2hfaW5mb1wiXSxcbiAgICAyNTQ0ODogW1wiZ2VwX2ludGVybmFsXCIsIFwibWF0Y2hfaW5mb1wiLCBcImdhbWVfaW5mb1wiXSxcbiAgICAyNTYxMDogW1wiZ2VwX2ludGVybmFsXCIsIFwiZ2FtZV9pbmZvXCIsIFwibWF0Y2hfaW5mb1wiLCBcImxvY2F0aW9uXCJdLFxuICAgIDI1ODg0OiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJtYXRjaF9pbmZvXCIsIFwiZ2FtZV9pbmZvXCJdLFxuICAgIDI1OTE4OiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJtYXRjaF9pbmZvXCIsIFwiZ2FtZV9pbmZvXCJdLFxuICAgIDI2MDkyOiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJnYW1lX2luZm9cIiwgXCJtYXRjaF9pbmZvXCJdLFxuICAgIDI2MTIwOiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJnYW1lX2luZm9cIiwgXCJtYXRjaF9pbmZvXCJdLFxuICAgIDI2NDYyOiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJnYW1lX2luZm9cIiwgXCJtYXRjaF9pbmZvXCJdLFxuICAgIDI2ODQwOiBbXCJnZXBfaW50ZXJuYWxcIiwgXCJnYW1lX2luZm9cIiwgXCJtYXRjaF9pbmZvXCJdLFxuICAgIC8vIExlYWd1ZSBvZiBMZWdlbmRzOiBBcmVuYSBQQkUgKFB1YmxpYyBCZXRhIEVudmlyb25tZW50KVxuICAgIC8vIHNwZWNpYWwgZ2FtZSBJRCwgc2VlIGh0dHBzOi8vZGV2Lm92ZXJ3b2xmLmNvbS9vdy1uYXRpdmUvbGl2ZS1nYW1lLWRhdGEtZ2VwL3N1cHBvcnRlZC1nYW1lcy9sZWFndWUtb2YtbGVnZW5kcy1hcmVuYS8jZ2FtZS1ldmVudHMtc3RhdHVzXG4gICAgMjE1NTYxOiBbXG4gICAgICAgIFwiZ2VwX2ludGVybmFsXCIsXG4gICAgICAgIFwibGl2ZV9jbGllbnRfZGF0YVwiLFxuICAgICAgICBcIm1hdGNoU3RhdGVcIixcbiAgICAgICAgXCJzdW1tb25lcl9pbmZvXCIsXG4gICAgICAgIFwibWF0Y2hcIixcbiAgICAgICAgXCJtYXRjaF9pbmZvXCIsXG4gICAgICAgIFwiYXVnbWVudHNcIixcbiAgICAgICAgXCJkYW1hZ2VcIixcbiAgICAgICAgXCJoZWFsXCIsXG4gICAgICAgIFwidGVhbXNcIixcbiAgICBdLFxuICAgIC8vIFRlYW1maWdodCBUYWN0aWNzIFBCRSAoUHVibGljIEJldGEgRW52aXJvbm1lbnQpXG4gICAgLy8gc3BlY2lhbCBnYW1lIElELCBzZWUgaHR0cHM6Ly9kZXYub3ZlcndvbGYuY29tL293LW5hdGl2ZS9saXZlLWdhbWUtZGF0YS1nZXAvc3VwcG9ydGVkLWdhbWVzL3RlYW1maWdodC10YWN0aWNzL1xuICAgIDIxNTcwMTogW1xuICAgICAgICBcImdlcF9pbnRlcm5hbFwiLFxuICAgICAgICBcImxpdmVfY2xpZW50X2RhdGFcIixcbiAgICAgICAgXCJjYXJvdXNlbFwiLFxuICAgICAgICBcImJlbmNoXCIsXG4gICAgICAgIFwiYm9hcmRcIixcbiAgICAgICAgXCJzdG9yZVwiLFxuICAgICAgICBcInJvc3RlclwiLFxuICAgICAgICBcIm1lXCIsXG4gICAgICAgIFwibWF0Y2hfaW5mb1wiLFxuICAgICAgICBcImF1Z21lbnRzXCIsXG4gICAgXSxcbiAgICAyMzQyNDE6IFtcImdlcF9pbnRlcm5hbFwiLCBcImdhbWVfaW5mb1wiLCBcIm1hdGNoX2luZm9cIl0sXG59XG5cbmNvbnN0IHdpbmRvd05hbWVzID0ge1xuICAgIGRlc2t0b3A6IFwiZGVza3RvcFwiLFxufVxuXG5leHBvcnQgeyBpbnRlcmVzdGluZ0ZlYXR1cmVzLCB3aW5kb3dOYW1lcyB9XG4iLCJjbGFzcyBDb25maWcge1xuICAgIHByaXZhdGUgc3RhdGljIF9pbnN0YW5jZTogQ29uZmlnXG4gICAgcHJpdmF0ZSBfd2ViaG9va1VybDogc3RyaW5nXG4gICAgcHJpdmF0ZSBfdGhyb3R0bGU6IG51bWJlclxuICAgIHByaXZhdGUgX2Vycm9yczogeyBbbmFtZTogc3RyaW5nXTogc3RyaW5nIH0gPSB7fVxuXG4gICAgcHVibGljIHN0YXRpYyBpbnN0YW5jZSgpOiBDb25maWcge1xuICAgICAgICBpZiAoIUNvbmZpZy5faW5zdGFuY2UpIHtcbiAgICAgICAgICAgIENvbmZpZy5faW5zdGFuY2UgPSBuZXcgQ29uZmlnKClcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBDb25maWcuX2luc3RhbmNlXG4gICAgfVxuXG4gICAgY29uc3RydWN0b3IoKSB7XG4gICAgICAgIHRoaXMuX3dlYmhvb2tVcmwgPSB3aW5kb3cubG9jYWxTdG9yYWdlLndlYmhvb2tfdXJsIHx8IFwiXCJcblxuICAgICAgICBjb25zdCBzdG9yZWRUaHJvdHRsZSA9IG5ldyBOdW1iZXIoXG4gICAgICAgICAgICB3aW5kb3cubG9jYWxTdG9yYWdlLnRocm90dGxlXG4gICAgICAgICkudmFsdWVPZigpXG4gICAgICAgIGlmIChpc05hTihzdG9yZWRUaHJvdHRsZSkpIHtcbiAgICAgICAgICAgIHRoaXMuX3Rocm90dGxlID0gNTAwXG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLl90aHJvdHRsZSA9IHN0b3JlZFRocm90dGxlXG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwdWJsaWMgZ2V0V2ViaG9va1VybCgpOiBzdHJpbmcge1xuICAgICAgICByZXR1cm4gdGhpcy5fd2ViaG9va1VybFxuICAgIH1cblxuICAgIHB1YmxpYyBnZXRUaHJvdHRsZSgpOiBudW1iZXIge1xuICAgICAgICByZXR1cm4gdGhpcy5fdGhyb3R0bGVcbiAgICB9XG5cbiAgICBwdWJsaWMgZ2V0RXJyb3JzKCk6IHsgW25hbWU6IHN0cmluZ106IHN0cmluZyB9IHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX2Vycm9yc1xuICAgIH1cblxuICAgIHB1YmxpYyBpc1ZhbGlkKCk6IGJvb2xlYW4ge1xuICAgICAgICByZXR1cm4gdGhpcy5fd2ViaG9va1VybCAhPSBcIlwiICYmIE51bWJlci5pc0ludGVnZXIodGhpcy5fdGhyb3R0bGUpXG4gICAgfVxuXG4gICAgcHVibGljIHNhdmUod2ViaG9va1VybDogc3RyaW5nLCB0aHJvdHRsZTogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgICAgIC8vIGNsZWFuIGVycm9yc1xuICAgICAgICB0aGlzLl9lcnJvcnMgPSB7fVxuXG4gICAgICAgIC8vIHZhbGlkYXRlIGRhdGFcbiAgICAgICAgaWYgKFxuICAgICAgICAgICAgIXRoaXMuX3ZhbGlkYXRlV2ViaG9va1VybCh3ZWJob29rVXJsKSB8fFxuICAgICAgICAgICAgIXRoaXMuX3ZhbGlkYXRlVGhyb3R0bGUodGhyb3R0bGUpXG4gICAgICAgICkge1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlXG4gICAgICAgIH1cblxuICAgICAgICAvLyBzdG9yZSBuZXcsIHZhbGlkYXRlZCBkYXRhXG4gICAgICAgIHRoaXMuX3dlYmhvb2tVcmwgPSB3aW5kb3cubG9jYWxTdG9yYWdlLndlYmhvb2tfdXJsID0gd2ViaG9va1VybFxuICAgICAgICB0aGlzLl90aHJvdHRsZSA9IHdpbmRvdy5sb2NhbFN0b3JhZ2UudGhyb3R0bGUgPSBuZXcgTnVtYmVyKFxuICAgICAgICAgICAgdGhyb3R0bGVcbiAgICAgICAgKS52YWx1ZU9mKClcbiAgICAgICAgcmV0dXJuIHRydWVcbiAgICB9XG5cbiAgICBwcml2YXRlIF92YWxpZGF0ZVdlYmhvb2tVcmwodmFsdWU6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgICAgICBsZXQgdmFsdWVfdXJsOiBVUkxcblxuICAgICAgICAvLyBjaGVjayBmb3IgdmFsaWQgdXJsXG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICB2YWx1ZV91cmwgPSBuZXcgVVJMKHZhbHVlKVxuICAgICAgICB9IGNhdGNoIChfKSB7XG4gICAgICAgICAgICB0aGlzLl9lcnJvcnNbXCJ3ZWJob29rX3VybFwiXSA9IFwiVmFsdWUgaXMgbm90IGEgdmFsaWQgVVJMXCJcbiAgICAgICAgICAgIHJldHVybiBmYWxzZVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gY2hlY2sgaWYgbmFidSBjYXNhIG9yIGxvY2FsIGhvb2sgdXJsXG4gICAgICAgIGlmIChcbiAgICAgICAgICAgICEoXG4gICAgICAgICAgICAgICAgdmFsdWVfdXJsLnByb3RvY29sID09IFwiaHR0cHM6XCIgJiZcbiAgICAgICAgICAgICAgICB2YWx1ZV91cmwuaG9zdCA9PSBcImhvb2tzLm5hYnUuY2FzYVwiXG4gICAgICAgICAgICApICYmXG4gICAgICAgICAgICAhKFxuICAgICAgICAgICAgICAgIHZhbHVlX3VybC5wcm90b2NvbCA9PSBcImh0dHA6XCIgJiZcbiAgICAgICAgICAgICAgICB2YWx1ZV91cmwuaG9zdG5hbWUuZW5kc1dpdGgoXCIubG9jYWxcIilcbiAgICAgICAgICAgIClcbiAgICAgICAgKSB7XG4gICAgICAgICAgICB0aGlzLl9lcnJvcnNbXCJ3ZWJob29rX3VybFwiXSA9XG4gICAgICAgICAgICAgICAgXCJWYWx1ZSBtdXN0IGJlIGEgaHR0cHM6Ly9ob29rcy5uYWJ1LmNhc2Egb3IgLmxvY2FsIFVSTFwiXG4gICAgICAgICAgICByZXR1cm4gZmFsc2VcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFRPRE8gdGhpcyBkb2Vzbid0IHdvcmsgYXMgd2UncmUgbm90IGFzeW5jaHJvbm91c1xuICAgICAgICAvLyAvLyB0cnkgdG8gY29ubmVjdCB0aGUgdXJsXG4gICAgICAgIC8vIGxldCBzZWxmID0gdGhpc1xuICAgICAgICAvLyBmZXRjaCh2YWx1ZSwge1xuICAgICAgICAvLyAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICAvLyAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgLy8gICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KFt7IHRlc3Q6IHRydWUgfV0pLFxuICAgICAgICAvLyB9KS5jYXRjaChmdW5jdGlvbiAoZXJyKSB7XG4gICAgICAgIC8vICAgICBzZWxmLl9lcnJvcnNbXCJ3ZWJob29rX3VybFwiXSA9IFtcbiAgICAgICAgLy8gICAgICAgICBcIkNvdWxkIG5vdCBjb25uZWN0IHRvIFVSTCwgcGxlYXNlIG1ha2Ugc3VyZSB0aGUgXCIsXG4gICAgICAgIC8vICAgICAgICAgXCJIb21lQXNzaXN0YW50IGludGVncmF0aW9uIGlzIHByb3Blcmx5IHNldCB1cFwiLFxuICAgICAgICAvLyAgICAgXS5qb2luKClcbiAgICAgICAgLy8gICAgIHJldHVybiBmYWxzZVxuICAgICAgICAvLyB9KVxuXG4gICAgICAgIHJldHVybiB0cnVlXG4gICAgfVxuXG4gICAgcHJpdmF0ZSBfdmFsaWRhdGVUaHJvdHRsZSh2YWx1ZTogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgICAgIGxldCB2YWx1ZV9udW1iZXIgPSBuZXcgTnVtYmVyKHZhbHVlKS52YWx1ZU9mKClcbiAgICAgICAgaWYgKGlzTmFOKHZhbHVlX251bWJlcikpIHtcbiAgICAgICAgICAgIHRoaXMuX2Vycm9yc1tcInRocm90dGxlXCJdID0gXCJUaHJvdHRsZSB2YWx1ZSBpcyBub3QgYSBudW1iZXJcIlxuICAgICAgICAgICAgcmV0dXJuIGZhbHNlXG4gICAgICAgIH1cbiAgICAgICAgaWYgKCFOdW1iZXIuaXNJbnRlZ2VyKHZhbHVlX251bWJlcikpIHtcbiAgICAgICAgICAgIHRoaXMuX2Vycm9yc1tcInRocm90dGxlXCJdID1cbiAgICAgICAgICAgICAgICBcIlRocm90dGxlIHZhbHVlIGlzIG5vdCBhbiBpbnRlZ2VyLiBQbGVhc2UgZG9uJ3QgdXNlIGRlY2ltYWxzLlwiXG4gICAgICAgICAgICByZXR1cm4gZmFsc2VcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gdHJ1ZVxuICAgIH1cbn1cblxuZXhwb3J0IHsgQ29uZmlnIH1cbiIsIi8vIFRoZSBtb2R1bGUgY2FjaGVcbnZhciBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX18gPSB7fTtcblxuLy8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbmZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG5cdHZhciBjYWNoZWRNb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRpZiAoY2FjaGVkTW9kdWxlICE9PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gY2FjaGVkTW9kdWxlLmV4cG9ydHM7XG5cdH1cblx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcblx0dmFyIG1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF0gPSB7XG5cdFx0Ly8gbm8gbW9kdWxlLmlkIG5lZWRlZFxuXHRcdC8vIG5vIG1vZHVsZS5sb2FkZWQgbmVlZGVkXG5cdFx0ZXhwb3J0czoge31cblx0fTtcblxuXHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cblx0X193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0uY2FsbChtb2R1bGUuZXhwb3J0cywgbW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cblx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcblx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xufVxuXG4iLCJpbXBvcnQgeyBBcHBXaW5kb3cgfSBmcm9tIFwiLi4vQXBwV2luZG93XCJcbmltcG9ydCB7IHdpbmRvd05hbWVzIH0gZnJvbSBcIi4uL2NvbnN0c1wiXG5pbXBvcnQgeyBDb25maWcgfSBmcm9tIFwiLi4vc2VydmljZXMvY29uZmlnXCJcbmltcG9ydCB7IEV2ZW50QnVzIH0gZnJvbSBcIi4uL3NlcnZpY2VzL2V2ZW50YnVzLmpzXCJcblxudHlwZSBOdWxsYWJsZTxUPiA9IFQgfCBudWxsXG5cbmNsYXNzIERlc2t0b3AgZXh0ZW5kcyBBcHBXaW5kb3cge1xuICAgIHByaXZhdGUgc3RhdGljIF9pbnN0YW5jZTogRGVza3RvcFxuICAgIHByaXZhdGUgX2NvbmZpZzogQ29uZmlnXG4gICAgcHJpdmF0ZSBfZXZlbnRMb2c6IE51bGxhYmxlPEhUTUxFbGVtZW50PiA9IG51bGxcbiAgICBwcml2YXRlIF9ldmVudEJ1c0xpc3RlbmVyQm91bmRcbiAgICBwcml2YXRlIF9vdmVyd29sZkV2ZW50QnVzOiBOdWxsYWJsZTxFdmVudEJ1cz4gPSBudWxsXG5cbiAgICBwdWJsaWMgc3RhdGljIGluc3RhbmNlKCkge1xuICAgICAgICBpZiAoIXRoaXMuX2luc3RhbmNlKSB7XG4gICAgICAgICAgICB0aGlzLl9pbnN0YW5jZSA9IG5ldyBEZXNrdG9wKClcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiB0aGlzLl9pbnN0YW5jZVxuICAgIH1cblxuICAgIHByaXZhdGUgY29uc3RydWN0b3IoKSB7XG4gICAgICAgIHN1cGVyKHdpbmRvd05hbWVzLmRlc2t0b3ApXG4gICAgICAgIHRoaXMuX2NvbmZpZyA9IENvbmZpZy5pbnN0YW5jZSgpXG4gICAgICAgIHRoaXMuX2V2ZW50QnVzTGlzdGVuZXJCb3VuZCA9IHRoaXMuX2V2ZW50QnVzTGlzdGVuZXIuYmluZCh0aGlzKVxuICAgIH1cblxuICAgIHByb3RlY3RlZCBhc3luYyBvbl9jbG9zZShlOiBFdmVudCkge1xuICAgICAgICAvLyByZW1vdmUgZXZlbnRidXMgbGlzdGVuZXIgd2hlbiBkZXNrdG9wIHdpbmRvdyBnZXRzIGNsb3NlZFxuICAgICAgICBpZiAodGhpcy5fb3ZlcndvbGZFdmVudEJ1cyAhPSBudWxsKSB7XG4gICAgICAgICAgICB0aGlzLl9vdmVyd29sZkV2ZW50QnVzLnJlbW92ZUxpc3RlbmVyKHRoaXMuX2V2ZW50QnVzTGlzdGVuZXJCb3VuZClcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHB1YmxpYyBhc3luYyBydW4oKSB7XG4gICAgICAgIC8vIGdldCB0aGUgZXZlbnQgYnVzIGluc3RhbmNlIGZyb20gdGhlIGJhY2tncm91bmQgd2luZG93XG4gICAgICAgIHRoaXMuX292ZXJ3b2xmRXZlbnRCdXMgPVxuICAgICAgICAgICAgb3ZlcndvbGYud2luZG93cy5nZXRNYWluV2luZG93KCkuX292ZXJ3b2xmRXZlbnRCdXNcbiAgICAgICAgLy8gYWRkIG91ciBkZXNrdG9wIHdpbmRvdyBsaXN0ZW5lclxuICAgICAgICBpZiAodGhpcy5fb3ZlcndvbGZFdmVudEJ1cyAhPSBudWxsKSB7XG4gICAgICAgICAgICB0aGlzLl9vdmVyd29sZkV2ZW50QnVzLmFkZExpc3RlbmVyKHRoaXMuX2V2ZW50QnVzTGlzdGVuZXJCb3VuZClcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIG1ha2Ugc3VyZSBvdXIgc2V0dGluZ3MgZ2V0IHNhdmVkXG4gICAgICAgIHRoaXMuX3JlZ2lzdGVyRm9ybUhhbmRsZXIoKVxuXG4gICAgICAgIC8vIHJlZ2lzdGVyIGhhbmRsZXIgdG8gY2xlYXIgZXZlbnQgbG9nXG4gICAgICAgIHRoaXMuX3JlZ2lzdGVyQ2xlYXJIYW5kbGVyKClcblxuICAgICAgICAvLyBnZXQgdGhlIGV2ZW50IGxvZyBlbGVtZW50XG4gICAgICAgIHRoaXMuX2V2ZW50TG9nID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJldmVudGxvZ1wiKVxuICAgIH1cblxuICAgIHByaXZhdGUgX3JlZ2lzdGVyRm9ybUhhbmRsZXIoKSB7XG4gICAgICAgIC8vIGdldCB0aGUgd2ViaG9vayBodG1sIGlucHV0XG4gICAgICAgIGNvbnN0IHdlYmhvb2tVcmxFbGVtZW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXG4gICAgICAgICAgICBcIndlYmhvb2tfdXJsXCJcbiAgICAgICAgKSBhcyBIVE1MSW5wdXRFbGVtZW50XG4gICAgICAgIGNvbnN0IHRocm90dGxlRWxlbWVudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFxuICAgICAgICAgICAgXCJ0aHJvdHRsZVwiXG4gICAgICAgICkgYXMgSFRNTElucHV0RWxlbWVudFxuICAgICAgICBjb25zdCBzYXZlQnV0dG9uRWxlbWVudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFxuICAgICAgICAgICAgXCJzYXZlXCJcbiAgICAgICAgKSBhcyBIVE1MSW5wdXRFbGVtZW50XG5cbiAgICAgICAgY29uc3QgZm9ybUVycm9yRWxlbWVudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFxuICAgICAgICAgICAgXCJmb3JtX2Vycm9yXCJcbiAgICAgICAgKSBhcyBIVE1MRGl2RWxlbWVudFxuICAgICAgICBjb25zdCBmb3JtU3VjY2Vzc0VsZW1lbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcbiAgICAgICAgICAgIFwiZm9ybV9zdWNjZXNzXCJcbiAgICAgICAgKSBhcyBIVE1MRGl2RWxlbWVudFxuXG4gICAgICAgIC8vIHNldCB0aGUgY3VycmVudCB2YWx1ZXNcbiAgICAgICAgd2ViaG9va1VybEVsZW1lbnQudmFsdWUgPSB0aGlzLl9jb25maWcuZ2V0V2ViaG9va1VybCgpXG4gICAgICAgIHRocm90dGxlRWxlbWVudC52YWx1ZSA9IHRoaXMuX2NvbmZpZy5nZXRUaHJvdHRsZSgpLnRvTG9jYWxlU3RyaW5nKClcblxuICAgICAgICAvLyBsaXN0ZW4gdG8gY2xpY2tzIG9uIHRoZSBzYXZlIGJ1dHRvblxuICAgICAgICBzYXZlQnV0dG9uRWxlbWVudC5vbmNsaWNrID0gKGUpID0+IHtcbiAgICAgICAgICAgIC8vIHJlc2V0IHJlc3VsdHNcbiAgICAgICAgICAgIGZvcm1TdWNjZXNzRWxlbWVudC5jbGFzc0xpc3QucmVtb3ZlKFwic2hvd1wiKVxuICAgICAgICAgICAgZm9ybUVycm9yRWxlbWVudC5jbGFzc0xpc3QucmVtb3ZlKFwic2hvd1wiKVxuICAgICAgICAgICAgQXJyYXkuZnJvbShkb2N1bWVudC5nZXRFbGVtZW50c0J5Q2xhc3NOYW1lKFwiZm9ybS1lcnJvclwiKSkuZm9yRWFjaChcbiAgICAgICAgICAgICAgICBmdW5jdGlvbiAoZWxlbWVudCwgaW5kZXgsIGFycmF5KSB7XG4gICAgICAgICAgICAgICAgICAgIGVsZW1lbnQuaW5uZXJIVE1MID0gXCJcIlxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIClcblxuICAgICAgICAgICAgLy8gdHJ5IHRvIHNhdmUgdGhlIG5ldyBjb25maWd1cmF0aW9uXG4gICAgICAgICAgICBpZiAoXG4gICAgICAgICAgICAgICAgIXRoaXMuX2NvbmZpZy5zYXZlKFxuICAgICAgICAgICAgICAgICAgICB3ZWJob29rVXJsRWxlbWVudC52YWx1ZSxcbiAgICAgICAgICAgICAgICAgICAgdGhyb3R0bGVFbGVtZW50LnZhbHVlXG4gICAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgKSB7XG4gICAgICAgICAgICAgICAgZm9ybUVycm9yRWxlbWVudC5jbGFzc0xpc3QuYWRkKFwic2hvd1wiKVxuXG4gICAgICAgICAgICAgICAgLy8gc2hvdyBmaWVsZCBlcnJvcnNcbiAgICAgICAgICAgICAgICBjb25zdCBlcnJvcnMgPSB0aGlzLl9jb25maWcuZ2V0RXJyb3JzKClcbiAgICAgICAgICAgICAgICBmb3IgKGxldCBrZXkgaW4gZXJyb3JzKSB7XG4gICAgICAgICAgICAgICAgICAgIGxldCBlbGVtZW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJlcnJvcl9cIiArIGtleSlcbiAgICAgICAgICAgICAgICAgICAgaWYgKGVsZW1lbnQgIT0gbnVsbCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgZWxlbWVudC5pbm5lckhUTUwgPSBlcnJvcnNba2V5XVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBmb3JtU3VjY2Vzc0VsZW1lbnQuY2xhc3NMaXN0LmFkZChcInNob3dcIilcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgcmV0dXJuIGZhbHNlXG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIF9yZWdpc3RlckNsZWFySGFuZGxlcigpIHtcbiAgICAgICAgY29uc3QgY2xlYXJCdXR0b25FbGVtZW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXG4gICAgICAgICAgICBcImNsZWFyXCJcbiAgICAgICAgKSBhcyBIVE1MSW5wdXRFbGVtZW50XG5cbiAgICAgICAgY2xlYXJCdXR0b25FbGVtZW50Lm9uY2xpY2sgPSAoZSkgPT4ge1xuICAgICAgICAgICAgdGhpcy5fZXZlbnRMb2cuaW5uZXJIVE1MID0gXCJcIlxuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBfZXZlbnRCdXNMaXN0ZW5lcihldmVudE5hbWU6IHN0cmluZywgZXZlbnRWYWx1ZTogb2JqZWN0KSB7XG4gICAgICAgIC8vIGxpc3RlbiB0byBldmVudHMgb24gdGhlIGV2ZW50YnVzXG4gICAgICAgIHN3aXRjaCAoZXZlbnROYW1lKSB7XG4gICAgICAgICAgICBjYXNlIFwibG9nXCI6IHtcbiAgICAgICAgICAgICAgICBpZiAodGhpcy5fZXZlbnRMb2cgIT0gbnVsbCkge1xuICAgICAgICAgICAgICAgICAgICBjb25zdCBjb250ZW50ID0gdGhpcy5fZXZlbnRMb2cuaW5uZXJIVE1MXG4gICAgICAgICAgICAgICAgICAgICAgICAuc3BsaXQoXCI8YnI+XCIsIDEwMClcbiAgICAgICAgICAgICAgICAgICAgICAgIC5qb2luKFwiPGJyPlwiKVxuICAgICAgICAgICAgICAgICAgICB0aGlzLl9ldmVudExvZy5pbm5lckhUTUwgPSBldmVudFZhbHVlICsgXCI8YnI+XCIgKyBjb250ZW50XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxufVxuXG5EZXNrdG9wLmluc3RhbmNlKCkucnVuKClcbiJdLCJuYW1lcyI6W10sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VSb290IjoiIn0=