"use strict";

const BASE_CODES = [
  "000001",
  "000333",
  "000423",
  "000538",
  "000651",
  "000807",
  "000895",
  "000933",
  "002032",
  "002142",
  "002508",
  "003816",
  "600011",
  "600028",
  "600036",
  "600050",
  "600406",
  "600690",
  "600750",
  "600795",
  "600863",
  "600886",
  "600887",
  "600900",
  "600919",
  "600938",
  "600941",
  "601009",
  "601088",
  "601166",
  "601229",
  "601288",
  "601318",
  "601328",
  "601398",
  "601728",
  "601838",
  "601857",
  "601899",
  "601939",
  "601985",
  "601988",
  "601998",
  "603288",
];

const BANK_CODES = [
  "000001",
  "001227",
  "002142",
  "002807",
  "002839",
  "002936",
  "002948",
  "002958",
  "002966",
  "600000",
  "600015",
  "600016",
  "600036",
  "600908",
  "600919",
  "600926",
  "600928",
  "601009",
  "601077",
  "601128",
  "601166",
  "601169",
  "601187",
  "601229",
  "601288",
  "601328",
  "601398",
  "601528",
  "601577",
  "601658",
  "601665",
  "601818",
  "601825",
  "601838",
  "601860",
  "601916",
  "601939",
  "601963",
  "601988",
  "601997",
  "601998",
  "603323",
];

const DIVIDEND_ADDED_CODES = [
  "000157",
  "000338",
  "000404",
  "000498",
  "000521",
  "000543",
  "000581",
  "000672",
  "000683",
  "000690",
  "000708",
  "000828",
  "000900",
  "000913",
  "000915",
  "000921",
  "000928",
  "000951",
  "000989",
  "001286",
  "001323",
  "001368",
  "001872",
  "002033",
  "002035",
  "002060",
  "002228",
  "002233",
  "002283",
  "002303",
  "002322",
  "002345",
  "002372",
  "002404",
  "002416",
  "002441",
  "002469",
  "002533",
  "002563",
  "002601",
  "002690",
  "002736",
  "002749",
  "002772",
  "002831",
  "002833",
  "002895",
  "002911",
  "003012",
  "300193",
  "300360",
  "300532",
  "300864",
  "301087",
  "301109",
  "600007",
  "600008",
  "600060",
  "600064",
  "600098",
  "600153",
  "600211",
  "600236",
  "600269",
  "600273",
  "600282",
  "600428",
  "600461",
  "600479",
  "600483",
  "600502",
  "600546",
  "600551",
  "600572",
  "600578",
  "600598",
  "600642",
  "600681",
  "600694",
  "600704",
  "600710",
  "600713",
  "600729",
  "600741",
  "600757",
  "600817",
  "600820",
  "600866",
  "600873",
  "600894",
  "600901",
  "600968",
  "600970",
  "600971",
  "600982",
  "600983",
  "600987",
  "600998",
  "601001",
  "601186",
  "601311",
  "601339",
  "601369",
  "601518",
  "601566",
  "601598",
  "601686",
  "601811",
  "601886",
  "601900",
  "601921",
  "603062",
  "603071",
  "603096",
  "603111",
  "603116",
  "603128",
  "603156",
  "603165",
  "603167",
  "603187",
  "603277",
  "603279",
  "603281",
  "603309",
  "603317",
  "603365",
  "603368",
  "603408",
  "603508",
  "603515",
  "603519",
  "603551",
  "603558",
  "603566",
  "603600",
  "603611",
  "603682",
  "603689",
  "603699",
  "603706",
  "603788",
  "603801",
  "603816",
  "603855",
  "603886",
  "603889",
  "603897",
  "603948",
  "603967",
  "605028",
  "605077",
  "605098",
  "605368",
  "605377",
  "605599",
];

const EXTRA_CODES = [
  "000429",
  "000568",
  "000719",
  "000755",
  "000848",
  "000858",
  "000999",
  "001965",
  "002003",
  "002014",
  "002027",
  "002091",
  "002128",
  "002216",
  "002271",
  "002293",
  "002299",
  "002327",
  "002415",
  "002555",
  "002557",
  "002572",
  "002582",
  "002746",
  "002818",
  "002832",
  "002867",
  "002884",
  "300628",
  "300770",
  "600012",
  "600018",
  "600019",
  "600020",
  "600023",
  "600035",
  "600039",
  "600066",
  "600096",
  "600132",
  "600177",
  "600188",
  "600210",
  "600219",
  "600285",
  "600295",
  "600329",
  "600350",
  "600377",
  "600398",
  "600415",
  "600548",
  "600566",
  "600582",
  "600585",
  "600600",
  "600755",
  "600803",
  "601000",
  "601006",
  "601083",
  "601098",
  "601107",
  "601225",
  "601298",
  "601336",
  "601390",
  "601668",
  "601717",
  "601766",
  "601816",
  "601919",
  "601928",
  "603195",
  "603565",
  "603605",
  "603833",
  "603866",
  "605337",
  "605338",
  ...DIVIDEND_ADDED_CODES,
];

const SECURITIES_ADDED_CODES = [
  "000776",
  "600958",
  "600999",
  "601211",
  "601555",
  "601688",
  "601881",
];

const RECENT_ADDED_CODES = ["601216", "600332", "600612"];
const LATEST_ADDED_CODES = ["600332", "600612"];

const REMOVED_CODES = new Set([
  "000404",
  "000498",
  "000521",
  "000755",
  "000828",
  "000848",
  "000900",
  "000913",
  "000915",
  "000928",
  "000989",
  "001323",
  "001368",
  "002014",
  "002033",
  "002035",
  "002228",
  "002233",
  "002283",
  "002303",
  "002322",
  "002327",
  "002345",
  "002404",
  "002416",
  "002441",
  "002469",
  "002533",
  "002572",
  "002582",
  "002746",
  "002749",
  "002772",
  "002818",
  "002833",
  "002884",
  "003012",
  "300193",
  "300360",
  "300532",
  "300770",
  "300864",
  "600020",
  "600035",
  "600106",
  "600210",
  "600269",
  "600273",
  "600479",
  "600502",
  "600551",
  "600681",
  "600694",
  "600713",
  "600729",
  "600757",
  "600817",
  "600866",
  "600894",
  "600971",
  "600982",
  "600983",
  "600987",
  "601311",
  "601518",
  "601566",
  "601686",
  "601860",
  "603062",
  "603071",
  "603096",
  "603111",
  "603116",
  "603128",
  "603165",
  "603167",
  "603187",
  "603277",
  "603279",
  "603281",
  "603309",
  "603323",
  "603365",
  "603368",
  "603408",
  "603508",
  "603519",
  "603551",
  "603558",
  "603566",
  "603600",
  "603611",
  "603682",
  "603689",
  "603706",
  "603788",
  "603801",
  "603855",
  "603866",
  "603886",
  "603889",
  "603897",
  "603948",
  "603967",
  "605028",
  "605077",
  "605098",
  "605337",
  "605338",
  "605368",
  "605377",
]);

const DEFAULT_CODES = [
  ...new Set([
    ...BASE_CODES, ...BANK_CODES, ...EXTRA_CODES,
    ...SECURITIES_ADDED_CODES, ...RECENT_ADDED_CODES,
  ]),
].filter((code) => !REMOVED_CODES.has(code));

const STORAGE_KEYS = {
  watchlist: "a-share-dip-watch:watchlist:v24",
  starred: "a-share-dip-watch:starred:v1",
  groups: "a-share-dip-watch:groups:v1",
  priceAlerts: "a-share-dip-watch:price-alerts:v1",
  alertConfig: "a-share-dip-watch:alert-config:v1",
  alertSent: "a-share-dip-watch:alert-sent:v1",
  previousWatchlist: "a-share-dip-watch:watchlist:v23",
  legacyWatchlists: [
    "a-share-dip-watch:watchlist:v22",
    "a-share-dip-watch:watchlist:v21",
    "a-share-dip-watch:watchlist:v20",
    "a-share-dip-watch:watchlist:v19",
    "a-share-dip-watch:watchlist:v18",
    "a-share-dip-watch:watchlist:v17",
    "a-share-dip-watch:watchlist:v16",
    "a-share-dip-watch:watchlist:v15",
    "a-share-dip-watch:watchlist:v14",
    "a-share-dip-watch:watchlist:v13",
    "a-share-dip-watch:watchlist:v12",
    "a-share-dip-watch:watchlist:v11",
    "a-share-dip-watch:watchlist:v10",
    "a-share-dip-watch:watchlist:v9",
    "a-share-dip-watch:watchlist:v8",
    "a-share-dip-watch:watchlist:v7",
    "a-share-dip-watch:watchlist:v6",
    "a-share-dip-watch:watchlist:v5",
    "a-share-dip-watch:watchlist:v4",
    "a-share-dip-watch:watchlist:v3",
    "a-share-dip-watch:watchlist:v2",
  ],
  market: "a-share-dip-watch:market:v14",
};

const FILTER_META = {
  daily: { title: "今日表现", header: "当日涨跌幅" },
  threeMonth: { title: "近3月表现", header: "近3月涨跌幅" },
  largestDaily: { title: "近3月异常", header: "当日涨跌幅" },
};

const DEFAULT_SORT_ORDER = "bollAscending";

const PRICE_TRACK_META = {
  low: { label: "低位", className: "low" },
  middle: { label: "中位", className: "middle" },
  high: { label: "高位", className: "high" },
};

const BOLL_PERIOD_META = {
  day: { shortLabel: "日", label: "日线" },
  week: { shortLabel: "周", label: "周线" },
  month: { shortLabel: "月", label: "月线" },
};

const BOLL_BAND_META = {
  lower: { label: "下轨", className: "lower" },
  middle: { label: "中轨", className: "middle" },
  upper: { label: "上轨", className: "upper" },
};

const TRASH_ICON = `
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 6h18" /><path d="M8 6V4h8v2" /><path d="M19 6l-1 14H6L5 6" /><path d="M10 11v5" /><path d="M14 11v5" />
  </svg>`;

const STAR_ICON = `
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <path d="m12 2.7 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9Z" />
  </svg>`;

const GROUP_ICON = `
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 6.5h6l2 2h10v9.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
    <path d="M12 12v5" /><path d="M9.5 14.5h5" />
  </svg>`;

let toastTimer;
let quoteRefreshTimer;
let appInitialized = false;
const SNAPSHOT_REFRESH_MS = 15 * 60 * 1000;
const SHANGHAI_TIME = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
});

const elements = {
  addButton: document.querySelector("#addButton"),
  addDialog: document.querySelector("#addDialog"),
  addForm: document.querySelector("#addForm"),
  annualYearHeaders: document.querySelectorAll("[data-annual-year-header]"),
  alertCount: document.querySelector("#alertCount"),
  alertShortcut: document.querySelector("#alertShortcut"),
  alertButton: document.querySelector("#alertButton"),
  alertBadge: document.querySelector("#alertBadge"),
  alertDialog: document.querySelector("#alertDialog"),
  alertForm: document.querySelector("#alertForm"),
  alertStockInput: document.querySelector("#alertStockInput"),
  alertStockOptions: document.querySelector("#alertStockOptions"),
  alertTargetInput: document.querySelector("#alertTargetInput"),
  alertDropInput: document.querySelector("#alertDropInput"),
  alertFormError: document.querySelector("#alertFormError"),
  alertList: document.querySelector("#alertList"),
  barkUrlInput: document.querySelector("#barkUrlInput"),
  alertEnabledInput: document.querySelector("#alertEnabledInput"),
  browserNotifyInput: document.querySelector("#browserNotifyInput"),
  testBarkButton: document.querySelector("#testBarkButton"),
  closeAlertButton: document.querySelector("#closeAlertButton"),
  bollBandFilter: document.querySelector("#bollBandFilter"),
  bollPeriodFilter: document.querySelector("#bollPeriodFilter"),
  closeDialogButton: document.querySelector("#closeDialogButton"),
  closeCreateGroupButton: document.querySelector("#closeCreateGroupButton"),
  closeStockGroupButton: document.querySelector("#closeStockGroupButton"),
  changeHeader: document.querySelector("#changeHeader"),
  changeHeaderLabel: document.querySelector("#changeHeaderLabel"),
  changeSortButton: document.querySelector("#changeSortButton"),
  changeSortIcon: document.querySelector("#changeSortIcon"),
  confirmAddButton: document.querySelector("#confirmAddButton"),
  createGroupButton: document.querySelector("#createGroupButton"),
  createGroupDialog: document.querySelector("#createGroupDialog"),
  createGroupForm: document.querySelector("#createGroupForm"),
  createGroupFromStockButton: document.querySelector("#createGroupFromStockButton"),
  createGroupHint: document.querySelector("#createGroupHint"),
  deleteGroupButton: document.querySelector("#deleteGroupButton"),
  severeDeclineCount: document.querySelector("#severeDeclineCount"),
  severeDeclineShortcut: document.querySelector("#severeDeclineShortcut"),
  dividendYieldFilter: document.querySelector("#dividendYieldFilter"),
  dividendYearsFilter: document.querySelector("#dividendYearsFilter"),
  enterpriseNatureFilter: document.querySelector("#enterpriseNatureFilter"),
  formError: document.querySelector("#formError"),
  gapStatusFilter: document.querySelector("#gapStatusFilter"),
  groupFilter: document.querySelector("#groupFilter"),
  groupFormError: document.querySelector("#groupFormError"),
  groupNameInput: document.querySelector("#groupNameInput"),
  industryFilter: document.querySelector("#industryFilter"),
  ma250Filter: document.querySelector("#ma250Filter"),
  marketCapFilter: document.querySelector("#marketCapFilter"),
  roeFilter: document.querySelector("#roeFilter"),
  marketStatus: document.querySelector("#marketStatus"),
  nextPageButton: document.querySelector("#nextPageButton"),
  pageSizeSelect: document.querySelector("#pageSizeSelect"),
  pageStatus: document.querySelector("#pageStatus"),
  periodFilter: document.querySelector("#periodFilter"),
  priceTrackFilter: document.querySelector("#priceTrackFilter"),
  priceTrackFilterButton: document.querySelector("#priceTrackFilterButton"),
  priceTrackFilterMenu: document.querySelector("#priceTrackFilterMenu"),
  priceTrackFilterOptions: document.querySelectorAll('[name="priceTrackFilter"]'),
  priceTrackFilterValue: document.querySelector("#priceTrackFilterValue"),
  previousPageButton: document.querySelector("#previousPageButton"),
  refreshButton: document.querySelector("#refreshButton"),
  resetFiltersButton: document.querySelector("#resetFiltersButton"),
  resultCount: document.querySelector("#resultCount"),
  sortOrder: document.querySelector("#sortOrder"),
  stockCount: document.querySelector("#stockCount"),
  stockListSearch: document.querySelector("#stockListSearch"),
  starredFilterCount: document.querySelector("#starredFilterCount"),
  starredOnlyFilter: document.querySelector("#starredOnlyFilter"),
  stockQuery: document.querySelector("#stockQuery"),
  stockRows: document.querySelector("#stockRows"),
  stockGroupDialog: document.querySelector("#stockGroupDialog"),
  stockGroupForm: document.querySelector("#stockGroupForm"),
  stockGroupOptions: document.querySelector("#stockGroupOptions"),
  stockGroupSubtitle: document.querySelector("#stockGroupSubtitle"),
  stockSuggestionPanel: document.querySelector("#stockSuggestionPanel"),
  thresholdFilter: document.querySelector("#thresholdFilter"),
  twoYearLowFilter: document.querySelector("#twoYearLowFilter"),
  toast: document.querySelector("#toast"),
  updatedAt: document.querySelector("#updatedAt"),
  watchlistSection: document.querySelector("#watchlistSection"),
  watchlistTitle: document.querySelector("#watchlistTitle"),
  weeklyMiddleFilter: document.querySelector("#weeklyMiddleFilter"),
};

const DEFAULT_PRICE_ALERTS = {
  601318: { target: 53, dropPct: 3 },
};

const state = {
  codes: loadWatchlist(),
  market: loadJson(STORAGE_KEYS.market, null),
  loading: false,
  snapshotLoading: false,
  snapshotAttemptAt: 0,
  liveError: "",
  missingQuotes: 0,
  bollBand: "all",
  bollPeriod: "day",
  activeGroupId: "all",
  dividendYieldMin: 0,
  dividendYears: "all",
  enterpriseNature: "all",
  gapStatus: "all",
  industry: "all",
  ma250Position: "all",
  marketCapMin: 0,
  roeMin: 0,
  period: "daily",
  priceTrackBands: new Set(),
  threshold: 0,
  twoYearLowRange: "all",
  page: 1,
  pageSize: 50,
  searchQuery: "",
  sortOrder: DEFAULT_SORT_ORDER,
  starredCodes: loadStarredCodes(),
  starredOnly: false,
  stockGroups: loadStockGroups(),
  priceAlerts: loadPriceAlerts(),
  alertConfig: loadAlertConfig(),
  groupDialogCode: null,
  pendingGroupStockCode: null,
  weeklyMiddlePosition: "all",
};

function loadJson(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Quotes remain usable when browser storage is unavailable or full.
  }
}

function loadStarredCodes() {
  const saved = loadJson(STORAGE_KEYS.starred, []);
  if (!Array.isArray(saved)) return new Set();
  return new Set(saved.filter((code) => /^\d{6}$/.test(code)));
}

function saveStarredCodes() {
  saveJson(STORAGE_KEYS.starred, [...state.starredCodes].sort());
}

function loadStockGroups() {
  const saved = loadJson(STORAGE_KEYS.groups, []);
  if (!Array.isArray(saved)) return [];
  const seenIds = new Set();
  const seenNames = new Set();
  return saved.flatMap((group) => {
    const id = String(group?.id || "").trim();
    const name = String(group?.name || "").trim().slice(0, 20);
    const nameKey = name.toLocaleLowerCase("zh-CN");
    if (
      !id || !name || ["all", "ungrouped"].includes(id) ||
      seenIds.has(id) || seenNames.has(nameKey)
    ) return [];
    seenIds.add(id);
    seenNames.add(nameKey);
    const codes = Array.isArray(group.codes)
      ? [...new Set(group.codes.filter((code) =>
        /^\d{6}$/.test(code) && !REMOVED_CODES.has(code)))]
      : [];
    return [{ id, name, codes }];
  });
}

function saveStockGroups() {
  saveJson(
    STORAGE_KEYS.groups,
    state.stockGroups.map((group) => ({
      id: group.id,
      name: group.name,
      codes: [...new Set(group.codes)].sort(),
    })),
  );
}

function loadPriceAlerts() {
  const saved = loadJson(STORAGE_KEYS.priceAlerts, null);
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
    const seeded = Object.fromEntries(
      Object.entries(DEFAULT_PRICE_ALERTS).map(([code, alert]) => [code, { ...alert }]),
    );
    saveJson(STORAGE_KEYS.priceAlerts, seeded);
    return seeded;
  }
  const alerts = {};
  for (const [code, value] of Object.entries(saved)) {
    if (!/^\d{6}$/.test(code) || !value || typeof value !== "object") continue;
    const target = numberOrNull(value.target);
    const dropPct = numberOrNull(value.dropPct);
    if (target === null && dropPct === null) continue;
    alerts[code] = {
      target: target !== null && target > 0 ? target : null,
      dropPct: dropPct !== null && dropPct > 0 ? Math.abs(dropPct) : null,
    };
  }
  return alerts;
}

function savePriceAlerts() {
  saveJson(STORAGE_KEYS.priceAlerts, state.priceAlerts);
}

function loadAlertConfig() {
  const saved = loadJson(STORAGE_KEYS.alertConfig, null);
  return {
    barkUrl: typeof saved?.barkUrl === "string" ? saved.barkUrl.trim() : "",
    enabled: saved?.enabled !== false,
    browserNotify: Boolean(saved?.browserNotify),
  };
}

function saveAlertConfig() {
  saveJson(STORAGE_KEYS.alertConfig, state.alertConfig);
}

function alertCount() {
  return Object.keys(state.priceAlerts).length;
}

function renderAlertBadge() {
  if (!elements.alertBadge) return;
  const count = alertCount();
  elements.alertBadge.textContent = String(count);
  elements.alertBadge.hidden = count === 0;
}

function alertQuoteFor(code) {
  const stored = state.market?.stocks?.[code];
  if (!stored) return null;
  const price = numberOrNull(stored.price);
  const changePct = numberOrNull(stored.changePct);
  if (!(price > 0) || changePct === null) return null;
  const previousClose = numberOrNull(stored.previousClose);
  const quoteTime = stockQuoteTime(stored);
  const status = quoteStatus(quoteTime);
  return {
    code,
    name: stored.name || code,
    price,
    changePct,
    previousClose:
      previousClose !== null && previousClose > 0
        ? previousClose
        : price / (1 + changePct / 100),
    quoteTime,
    isToday: status.day === shanghaiParts().day,
  };
}

function formatAlertChange(value) {
  return `${value >= 0 ? "+" : ""}${value.toFixed(2)}`;
}

function alertBodyText(quote, condition) {
  return [
    `现价：¥${quote.price.toFixed(2)}`,
    `涨跌：${formatAlertChange(quote.price - quote.previousClose)}（${formatAlertChange(quote.changePct)}%）`,
    condition,
    `行情时间：${quote.quoteTime || "--"}`,
  ].join("\n");
}

async function deliverBark(title, body) {
  const barkUrl = (state.alertConfig.barkUrl || "").trim();
  if (!barkUrl) return false;
  try {
    const response = await fetch(barkUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ title, body, group: "A股自选提醒" }),
    });
    const result = await response.json().catch(() => null);
    if (response.ok && (!result || result.code === undefined || result.code === 200)) {
      return true;
    }
  } catch (error) {
    // 跨域或网络异常时退回到不透明 GET 请求
  }
  try {
    const base = barkUrl.endsWith("/") ? barkUrl : `${barkUrl}/`;
    await fetch(`${base}${encodeURIComponent(title)}/${encodeURIComponent(body)}`, {
      mode: "no-cors",
    });
    return true;
  } catch (error) {
    return false;
  }
}

async function pushAlertNotification(title, body) {
  const delivered = await deliverBark(title, body);
  if (state.alertConfig.browserNotify && "Notification" in window) {
    if (Notification.permission === "granted") {
      try {
        new Notification(title, { body, tag: title });
      } catch (error) {
        // 忽略浏览器通知失败
      }
    }
  }
  return delivered;
}

function loadSentAlerts(today) {
  const saved = loadJson(STORAGE_KEYS.alertSent, null);
  if (!saved || saved.date !== today || !saved.items || typeof saved.items !== "object") {
    return {};
  }
  return saved.items;
}

function evaluatePriceAlerts() {
  if (!state.alertConfig.enabled) return;
  const codes = Object.keys(state.priceAlerts);
  if (codes.length === 0) return;
  const today = shanghaiParts().day;
  const sent = loadSentAlerts(today);
  let dirty = false;

  for (const code of codes) {
    const alert = state.priceAlerts[code];
    const quote = alertQuoteFor(code);
    if (!quote || !quote.isToday) continue;

    if (alert.target !== null && quote.price <= alert.target) {
      const key = `${code}:target`;
      if (!sent[key]) {
        sent[key] = Date.now();
        dirty = true;
        const title = `${quote.name} 跌破 ¥${alert.target.toFixed(2)}`;
        void pushAlertNotification(
          title,
          alertBodyText(quote, `提醒条件：股价 ≤ ¥${alert.target.toFixed(2)}`),
        ).then((delivered) => {
          if (delivered) showToast(title);
        });
      }
    }

    if (alert.dropPct !== null && quote.changePct <= -alert.dropPct) {
      const key = `${code}:drop`;
      if (!sent[key]) {
        sent[key] = Date.now();
        dirty = true;
        const title = `${quote.name} 跌幅达到 ${alert.dropPct}%`;
        void pushAlertNotification(
          title,
          alertBodyText(quote, `提醒条件：当日跌幅 ≥ ${alert.dropPct}%`),
        ).then((delivered) => {
          if (delivered) showToast(title);
        });
      }
    }
  }

  if (dirty) saveJson(STORAGE_KEYS.alertSent, { date: today, items: sent });
}

function renderAlertList() {
  if (!elements.alertList) return;
  const rows = Object.entries(state.priceAlerts).map(([code, alert]) => {
    const quote = alertQuoteFor(code);
    const name = state.market?.stocks?.[code]?.name || code;
    const conditions = [];
    if (alert.target !== null) conditions.push(`≤ ¥${alert.target.toFixed(2)}`);
    if (alert.dropPct !== null) conditions.push(`跌幅 ≥ ${alert.dropPct}%`);
    const priceText = quote
      ? `现价 ¥${quote.price.toFixed(2)}（${formatAlertChange(quote.changePct)}%）`
      : "行情待更新";
    return `<div class="alert-item">
      <div><strong>${escapeHtml(name)}</strong><small>${escapeHtml(code)} · ${escapeHtml(priceText)}</small></div>
      <span class="alert-condition">${escapeHtml(conditions.join(" / "))}</span>
      <button class="icon-button subtle" type="button" data-remove-alert="${escapeHtml(code)}" title="删除提醒" aria-label="删除 ${escapeHtml(name)} 的提醒">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
      </button>
    </div>`;
  });
  elements.alertList.innerHTML = rows.length
    ? rows.join("")
    : '<p class="alert-empty">还没有提醒。选一只股票，填目标价或跌幅后保存。</p>';
}

function renderAlertStockOptions() {
  if (!elements.alertStockOptions) return;
  elements.alertStockOptions.innerHTML = Object.entries(state.market?.stocks || {})
    .map(([code, stock]) =>
      `<option value="${escapeHtml(stock.name || code)}">${escapeHtml(code)}</option>`)
    .join("");
}

function resolveAlertCode(value) {
  const query = normalizeStockSearch(value);
  if (!query) return null;
  for (const [code, stock] of Object.entries(state.market?.stocks || {})) {
    if (code === query || normalizeStockSearch(stock.name || "") === query) return code;
  }
  return findMatchingStocks(value)[0]?.code || null;
}

function openAlertDialog() {
  elements.alertStockInput.value = "";
  elements.alertTargetInput.value = "";
  elements.alertDropInput.value = "";
  elements.alertFormError.textContent = "";
  elements.barkUrlInput.value = state.alertConfig.barkUrl;
  elements.alertEnabledInput.checked = state.alertConfig.enabled;
  elements.browserNotifyInput.checked = state.alertConfig.browserNotify;
  renderAlertStockOptions();
  renderAlertList();
  elements.alertDialog.showModal();
  elements.alertStockInput.focus();
}

function saveAlertFromForm(event) {
  event.preventDefault();
  elements.alertFormError.textContent = "";
  const code = resolveAlertCode(elements.alertStockInput.value);
  if (!code) {
    elements.alertFormError.textContent = "没找到这只股票，试试输入完整名称或 6 位代码";
    return;
  }
  const target = numberOrNull(elements.alertTargetInput.value);
  const dropPct = numberOrNull(elements.alertDropInput.value);
  if (target === null && dropPct === null) {
    elements.alertFormError.textContent = "目标价和跌幅至少填一个";
    return;
  }
  if (target !== null && target <= 0) {
    elements.alertFormError.textContent = "目标价要大于 0";
    return;
  }
  if (dropPct !== null && dropPct <= 0) {
    elements.alertFormError.textContent = "跌幅要大于 0";
    return;
  }
  state.priceAlerts[code] = {
    target: target !== null && target > 0 ? target : null,
    dropPct: dropPct !== null && dropPct > 0 ? Math.abs(dropPct) : null,
  };
  savePriceAlerts();
  elements.alertDialog.close();
  renderAlertList();
  render();
  showToast(`已保存 ${state.market?.stocks?.[code]?.name || code} 的提醒`);
  evaluatePriceAlerts();
}

async function sendTestPush() {
  state.alertConfig.barkUrl = elements.barkUrlInput.value.trim();
  state.alertConfig.enabled = elements.alertEnabledInput.checked;
  state.alertConfig.browserNotify = elements.browserNotifyInput.checked;
  saveAlertConfig();
  if (!state.alertConfig.barkUrl) {
    elements.alertFormError.textContent = "先填 Bark 推送地址";
    return;
  }
  elements.testBarkButton.disabled = true;
  elements.alertFormError.textContent = "正在发送…";
  const ok = await pushAlertNotification(
    "A股看板测试推送",
    `收到这条说明推送已配置成功。\n时间：${new Date().toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" })}`,
  );
  elements.testBarkButton.disabled = false;
  elements.alertFormError.textContent = ok
    ? "已发送，看看手机有没有收到"
    : "发送失败，检查地址是否完整（通常以 / 结尾）";
}

function groupsForCode(code) {
  return state.stockGroups.filter((group) => group.codes.includes(code));
}

function loadWatchlist() {
  const current = loadJson(STORAGE_KEYS.watchlist, null);
  if (Array.isArray(current)) return current;

  const previous = loadJson(STORAGE_KEYS.previousWatchlist, null);
  if (Array.isArray(previous)) {
    // Apply requested removals once while preserving every other user choice.
    const migrated = [...new Set([...previous, ...LATEST_ADDED_CODES])]
      .filter((code) => !REMOVED_CODES.has(code));
    saveJson(STORAGE_KEYS.watchlist, migrated);
    return migrated;
  }

  const legacy =
    STORAGE_KEYS.legacyWatchlists
      .map((key) => loadJson(key, null))
      .find((value) => Array.isArray(value)) || [];
  const migrated = [
    ...new Set([...(Array.isArray(legacy) ? legacy : []), ...DEFAULT_CODES]),
  ].filter((code) => !REMOVED_CODES.has(code));
  saveJson(STORAGE_KEYS.watchlist, migrated);
  return migrated;
}

function numberOrNull(value) {
  if (value === null || value === undefined || value === "") return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

async function fetchMarket() {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(`./data/market.json?v=${Date.now()}`, {
      cache: "no-store", signal: controller.signal,
    });
    if (!response.ok) throw new Error(`行情文件读取失败 (${response.status})`);
    const data = await response.json();
    if (!data?.stocks || !DEFAULT_CODES.every((code) => data.stocks[code])) {
      throw new Error("行情文件不完整");
    }
    return data;
  } finally {
    window.clearTimeout(timeout);
  }
}

function stockQuoteTime(stock, market = state.market) {
  if (!(numberOrNull(stock.price) > 0) || numberOrNull(stock.changePct) === null) return null;
  // Older snapshots only have a dataset timestamp; new snapshots store each quote's time.
  const value = Object.hasOwn(stock, "quoteTime") ? stock.quoteTime : market?.quoteTime;
  const timestamp = value ? Date.parse(value) : NaN;
  return Number.isFinite(timestamp) && timestamp <= Date.now() + 60000 ? value : null;
}

function mergeSnapshot(snapshot) {
  if (!snapshot?.stocks) return;
  if (Date.parse(snapshot.generatedAt) < Date.parse(state.market?.generatedAt)) return;
  const stocks = {};
  for (const code of DEFAULT_CODES) {
    const incoming = snapshot.stocks[code];
    if (!incoming) continue;
    const current = state.market?.stocks?.[code];
    const incomingTime = stockQuoteTime(incoming, snapshot);
    const currentTime = current ? stockQuoteTime(current) : null;
    stocks[code] = { ...incoming, quoteTime: incomingTime, quoteSource: incoming.quoteSource || "snapshot" };
    // A slow snapshot download must never roll a live quote back to an older price.
    if (current && Number.isFinite(Date.parse(currentTime)) &&
        (!Number.isFinite(Date.parse(incomingTime)) || Date.parse(currentTime) >= Date.parse(incomingTime))) {
      for (const key of ["price", "marketCapYi", "changePct", "previousClose", "quoteSource"]) {
        stocks[code][key] = current[key];
      }
      stocks[code].quoteTime = currentTime;
    }
  }
  state.market = { ...snapshot, stocks };
}

async function refreshSnapshot(force = false) {
  if (state.snapshotLoading || (!force && Date.now() - state.snapshotAttemptAt < SNAPSHOT_REFRESH_MS)) return;
  state.snapshotLoading = true;
  state.snapshotAttemptAt = Date.now();
  try {
    mergeSnapshot(await fetchMarket());
    saveJson(STORAGE_KEYS.market, state.market);
  } catch {
    // Historical data failures do not block the independent live quote request.
  } finally {
    state.snapshotLoading = false;
    render();
  }
}

function priceMetrics(stock) {
  const price = numberOrNull(stock.price);
  const base = numberOrNull(stock.threeMonthBaseClose);
  const low = numberOrNull(stock.priceLow1y);
  const high = numberOrNull(stock.priceHigh1y);
  const position = price > 0 && low !== null && high > low
    ? Math.max(0, Math.min(100, (price - low) / (high - low) * 100)) : null;
  const bands = stock.bollBands || stock.bollTracks || {};
  const bollTracks = {};
  for (const [period, band] of Object.entries(bands)) {
    const lower = numberOrNull(band.lower);
    const upper = numberOrNull(band.upper);
    const middle = numberOrNull(band.middle);
    if (price <= 0 || price === null || lower === null || middle === null || upper === null || upper <= lower) continue;
    const positionPct = (price - lower) / (upper - lower) * 100;
    bollTracks[period] = { lower, upper, middle, positionPct,
      band: positionPct < 33.3333 ? "lower" : positionPct < 66.6667 ? "middle" : "upper" };
  }
  return {
    threeMonthChangePct: price > 0 && base > 0 ? (price / base - 1) * 100 : null,
    priceTrackPosition1y: position,
    priceTrackBand1y: position === null ? null : position < 33.3333 ? "low" : position < 66.6667 ? "middle" : "high",
    bollTracks,
  };
}

function quoteFor(code) {
  const stored = state.market?.stocks?.[code];
  if (!stored) return null;
  const stock = { ...stored, ...priceMetrics(stored) };
  const annualPriceRanges = normalizeAnnualPriceRanges(stock);
  const recentGap = normalizeRecentGap(stock);
  return {
    code,
    name: stock.name || code,
    industry: stock.industry || "行业待同步",
    industryDetail: stock.industryDetail || stock.industry || "行业待同步",
    enterpriseNature: stock.enterpriseNature || "性质待同步",
    price: numberOrNull(stock.price),
    marketCapYi: numberOrNull(stock.marketCapYi),
    changePct: numberOrNull(stock.changePct),
    quoteTime: stockQuoteTime(stored),
    quoteSource: stock.quoteSource || "snapshot",
    historyAsOf: stock.historyAsOf || null,
    threeMonthChangePct: numberOrNull(stock.threeMonthChangePct),
    maxDailyDecline3m: numberOrNull(stock.maxDailyDecline3m),
    priceLow1y: numberOrNull(stock.priceLow1y),
    priceHigh1y: numberOrNull(stock.priceHigh1y),
    priceTrackPosition1y: numberOrNull(stock.priceTrackPosition1y),
    priceTrackBand1y: stock.priceTrackBand1y || null,
    ma250: numberOrNull(stock.ma250),
    gapBasis: stock.gapBasis || null,
    recentGap,
    bollTracks: Object.fromEntries(
      Object.entries(stock.bollTracks || {}).map(([period, track]) => [
        period,
        {
          band: track?.band || null,
          positionPct: numberOrNull(track?.positionPct),
          lower: numberOrNull(track?.lower),
          middle: numberOrNull(track?.middle),
          upper: numberOrNull(track?.upper),
        },
      ]),
    ),
    dividendPerShare: numberOrNull(stock.dividendPerShare),
    dividendYear: numberOrNull(stock.dividendYear),
    latestFillTarget: normalizeLatestFillTarget(stock),
    roeCurrent: stock.roeMetrics?.basis === "eastmoney_weighted_roe_v1"
      ? numberOrNull(stock.roeMetrics.currentRoe) : null,
    roeCurrentReportDate: /^\d{4}-\d{2}-\d{2}$/.test(stock.roeMetrics?.currentReportDate || "")
      ? stock.roeMetrics.currentReportDate : null,
    roeCurrentReportName: typeof stock.roeMetrics?.currentReportName === "string"
      ? stock.roeMetrics.currentReportName : null,
    roeAverage3y: stock.roeMetrics?.basis === "eastmoney_weighted_roe_v1"
      ? numberOrNull(stock.roeMetrics.averageRoe3y) : null,
    roeAnnual3y: stock.roeMetrics?.basis === "eastmoney_weighted_roe_v1" &&
      stock.roeMetrics.annualRoe3y && typeof stock.roeMetrics.annualRoe3y === "object"
      ? Object.fromEntries(Object.entries(stock.roeMetrics.annualRoe3y)
        .map(([year, value]) => [year, numberOrNull(value)])) : {},
    consecutiveDividendYears: numberOrNull(stock.consecutiveDividendYears),
    historicalMaxDividendYield10y: numberOrNull(
      stock.historicalMaxDividendYield10y,
    ),
    historicalMaxDividendYear: numberOrNull(stock.historicalMaxDividendYear),
    historicalMaxDividendPrice: numberOrNull(
      stock.historicalMaxDividendPrice,
    ),
    historicalMaxDividendPerShare: numberOrNull(
      stock.historicalMaxDividendPerShare,
    ),
    recentAnnualPriceRanges3y: annualPriceRanges,
    twoYearLow: twoYearLowSummary(annualPriceRanges, numberOrNull(stock.price)),
    currentYearLow: currentYearLowSummary(annualPriceRanges, numberOrNull(stock.price)),
    recentDividendYields3y: (stock.recentDividendYields3y || [])
      .map((item) => ({
        year: numberOrNull(item.year),
        dividendYear: numberOrNull(item.dividendYear),
        yieldPct: numberOrNull(item.yieldPct),
        priceUsed: numberOrNull(item.priceUsed),
        dividendPerShare: numberOrNull(item.dividendPerShare),
      }))
      .filter((item) => Number.isFinite(item.year)),
  };
}

function formatPercent(value) {
  if (!Number.isFinite(value)) return "--";
  const prefix = value > 0 ? "+" : "";
  return `${prefix}${value.toFixed(2)}%`;
}

function formatYield(value) {
  if (!Number.isFinite(value)) return "--";
  return `${value.toFixed(2)}%`;
}

function formatPrice(value) {
  if (!Number.isFinite(value)) return "--";
  return `¥${value.toFixed(2)}`;
}

function formatMarketCap(value) {
  if (!Number.isFinite(value) || value <= 0) return "--";
  if (value >= 10000) return `${(value / 10000).toFixed(2)} 万亿`;
  if (value >= 1000) return `${value.toFixed(0)} 亿`;
  return `${value.toFixed(1)} 亿`;
}

function normalizeAnnualPriceRanges(stock) {
  const currentYear = Number(shanghaiParts().year);
  const rows = stock.recentAnnualPriceRangesBasis === "qfq_daily_low_high_v2" &&
    Array.isArray(stock.recentAnnualPriceRanges3y) ? stock.recentAnnualPriceRanges3y : [];
  return Array.from({ length: 3 }, (_, index) => {
    const year = currentYear - 2 + index;
    const item = rows.find((row) => row && Number(row.year) === year);
    const lowPrice = numberOrNull(item?.lowPrice);
    const highPrice = numberOrNull(item?.highPrice);
    const valid = lowPrice > 0 && highPrice >= lowPrice &&
      ["full", "partial"].includes(item?.coverage);
    const asOf = /^\d{4}-\d{2}-\d{2}$/.test(item?.asOf) ? item.asOf : null;
    // A cached year-to-date range cannot become a full-year range at midnight on Jan 1.
    const unfinishedPastYear = year < currentYear && (!asOf || asOf <= `${year}-12-31`);
    return {
      year,
      lowPrice: valid ? lowPrice : null,
      lowDate: valid && /^\d{4}-\d{2}-\d{2}$/.test(item?.lowDate) ? item.lowDate : null,
      highPrice: valid ? highPrice : null,
      highDate: valid && /^\d{4}-\d{2}-\d{2}$/.test(item?.highDate) ? item.highDate : null,
      asOf,
      coverage: valid ? (unfinishedPastYear ? "partial" : item.coverage) : "missing",
      current: year === currentYear,
    };
  });
}

function normalizeRecentGap(stock) {
  if (stock.gapBasis !== "qfq_daily_ohlc_v3") return null;
  const gap = stock.recentGap;
  if (!gap || !["up", "down"].includes(gap.direction)) return null;
  const lower = numberOrNull(gap.lower);
  const upper = numberOrNull(gap.upper);
  const validDate = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value || "");
  if (!(lower > 0) || !(upper > lower) || !validDate(gap.date) ||
      !validDate(gap.asOf) || typeof gap.filled !== "boolean") return null;
  if (gap.filled && !validDate(gap.filledDate)) return null;
  return {
    direction: gap.direction,
    lower,
    upper,
    date: gap.date,
    filled: gap.filled,
    filledDate: gap.filled ? gap.filledDate : null,
    asOf: gap.asOf,
  };
}

function normalizeLatestFillTarget(stock) {
  const target = stock.latestFillTarget;
  const targetPrice = numberOrNull(target?.targetPrice);
  const dividendPerShare = numberOrNull(target?.dividendPerShare);
  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(target?.exDividendDate || "");
  if (target?.basis !== "latest_ex_dividend_previous_unadjusted_close_v1" ||
      !(targetPrice > 0) || !validDate) return null;
  return {
    targetPrice,
    exDividendDate: target.exDividendDate,
    dividendPerShare,
    plan: typeof target.plan === "string" ? target.plan : "",
  };
}

function annualYearRangeCells(quote, twoYearLow, twoYearLowTitle) {
  return quote.recentAnnualPriceRanges3y.map((item) => {
    const available = Number.isFinite(item.lowPrice) && item.lowPrice > 0 &&
      Number.isFinite(item.highPrice) && item.highPrice >= item.lowPrice;
    const lowDistance = available && Number.isFinite(quote.price) && quote.price > 0
      ? (quote.price / item.lowPrice - 1) * 100 : null;
    const highDistance = available && Number.isFinite(quote.price) && quote.price > 0
      ? (quote.price / item.highPrice - 1) * 100 : null;
    const period = item.current ? "年内高低价" : "年度高低价";
    const label = item.coverage === "partial" ? "区间高低价" : period;
    const title = available
      ? `${item.year} 年${label}：最低 ${formatPrice(item.lowPrice)}（${item.lowDate || "日期未知"}），现价较最低 ${formatPercent(lowDistance)}；最高 ${formatPrice(item.highPrice)}（${item.highDate || "日期未知"}），现价较最高 ${formatPercent(highDistance)}；差值均按（当前价 ÷ 对应价格 − 1）× 100% 计算；当前价 ${formatPrice(quote.price)}；前复权日 K；数据截至 ${item.asOf || "未知"}${item.coverage === "partial" ? "；数据未确认覆盖完整年度" : ""}`
      : `${item.year} 年最高价和最低价暂无数据，等待历史行情同步`;
    const lowDateText = available && item.lowDate ? item.lowDate : "--";
    const highDateText = available && item.highDate ? item.highDate : "--";
    const lowText = available ? escapeHtml(formatPrice(item.lowPrice)) : "暂无数据";
    const highText = available ? escapeHtml(formatPrice(item.highPrice)) : "暂无数据";
    const coverageText = item.coverage === "partial"
      ? "区间数据"
      : item.current
        ? `截至 ${item.asOf || "--"}`
        : "完整年度";
    const twoYearMarkup = item.current
      ? `<small class="two-year-low-inline" title="${escapeHtml(twoYearLowTitle)}"><span>距两年低价</span><strong>${escapeHtml(formatPercent(twoYearLow.distancePct))}</strong><span>${twoYearLow.price === null ? "数据不足" : escapeHtml(formatPrice(twoYearLow.price))}</span></small>`
      : "";
    return `<td class="annual-year-cell" data-year="${item.year}"><div class="annual-year-range" title="${escapeHtml(title)}"><span class="annual-year-extreme annual-year-low"><span class="annual-extreme-value"><small>最低</small><strong>${lowText}</strong></span><small class="annual-extreme-date"><span>最低日期</span><time>${escapeHtml(lowDateText)}</time></small><small class="annual-extreme-distance"><span>现价较最低</span><strong>${escapeHtml(formatPercent(lowDistance))}</strong></small></span><span class="annual-year-extreme annual-year-high"><span class="annual-extreme-value"><small>最高</small><strong>${highText}</strong></span><small class="annual-extreme-date"><span>最高日期</span><time>${escapeHtml(highDateText)}</time></small><small class="annual-extreme-distance"><span>现价较最高</span><strong>${escapeHtml(formatPercent(highDistance))}</strong></small></span></div>${twoYearMarkup}<small class="annual-price-range-note">前复权 · ${escapeHtml(coverageText)}</small></td>`;
  }).join("");
}

function recentGapMarkup(quote) {
  const gap = quote.recentGap;
  if (!gap) {
    const note = quote.gapBasis === "qfq_daily_ohlc_v3"
      ? "近 1 年（250 个交易日）无完整缺口"
      : "等待前复权日 K 同步";
    return `<div class="recent-gap unknown" title="${escapeHtml(note)}"><span class="recent-gap-main"><strong>最近缺口</strong><span>--</span></span><small>${escapeHtml(note)}</small></div>`;
  }
  const directionText = gap.direction === "up" ? "向上" : "向下";
  const directionMark = gap.direction === "up" ? "↑" : "↓";
  const headingText = gap.filled ? "最近已补缺口" : "最近未补缺口";
  const statusText = gap.filled ? `已补缺 ${gap.filledDate}` : `未补缺 · 截至 ${gap.asOf}`;
  const title = `${gap.date} 形成${directionText}缺口 ${formatPrice(gap.lower)}–${formatPrice(gap.upper)}；${gap.filled ? `于 ${gap.filledDate} 完全回补` : `截至 ${gap.asOf} 尚未完全回补`}；前复权日 K 口径；点击在雪球日 K 查看该日期附近行情`;
  const gapUrl = stockQuoteUrl(quote.code, gap.date);
  const ariaLabel = `在雪球日 K 查看 ${quote.name} ${gap.date} 形成的${directionText}缺口`;
  return `<a class="recent-gap recent-gap-link ${gap.direction} ${gap.filled ? "filled" : "unfilled"}" href="${escapeHtml(gapUrl)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(title)}" aria-label="${escapeHtml(ariaLabel)}"><span class="recent-gap-main"><strong>${headingText}</strong><b>${directionMark}${directionText}</b><span class="recent-gap-range">${escapeHtml(formatPrice(gap.lower))}–${escapeHtml(formatPrice(gap.upper))}</span></span><small>形成 ${escapeHtml(gap.date)} · ${escapeHtml(statusText)}</small></a>`;
}

function latestFillTargetMarkup(quote) {
  const target = quote.latestFillTarget;
  if (!target) {
    return `<div class="latest-fill-target unknown" title="等待最近除权除息与未复权收盘价同步"><span><strong>最近填权价</strong><b>--</b></span><small>距填权 --</small></div>`;
  }
  const distancePct = Number.isFinite(quote.price) && quote.price > 0
    ? (quote.price / target.targetPrice - 1) * 100
    : null;
  const statusClass = Number.isFinite(distancePct)
    ? distancePct >= 0 ? "filled" : "unfilled"
    : "unknown";
  const statusText = Number.isFinite(distancePct) && distancePct >= 0
    ? "现价已达"
    : "现价未达";
  const dividendText = Number.isFinite(target.dividendPerShare) && target.dividendPerShare > 0
    ? `；本次税前现金分红 ${formatPrice(target.dividendPerShare)}/股`
    : "";
  const title = `最近除权除息日 ${target.exDividendDate}；填权目标价采用除权除息前一交易日未复权收盘价 ${formatPrice(target.targetPrice)}；现价 ${formatPrice(quote.price)}；距离按（当前价 ÷ 填权目标价 − 1）× 100% = ${formatPercent(distancePct)}${dividendText}${target.plan ? `；方案：${target.plan}` : ""}`;
  return `<div class="latest-fill-target ${statusClass}" title="${escapeHtml(title)}"><span><strong>最近填权价</strong><b>${escapeHtml(formatPrice(target.targetPrice))}</b></span><small>距填权 <strong>${escapeHtml(formatPercent(distancePct))}</strong> · ${escapeHtml(statusText)} · 除权 ${escapeHtml(target.exDividendDate)}</small></div>`;
}

function twoYearLowSummary(annualLows, currentPrice) {
  const currentYear = Number(shanghaiParts().year);
  const years = [currentYear - 1, currentYear];
  const rows = years.map((year) => annualLows.find((item) => item.year === year));
  const complete = rows.every((item) => item?.coverage === "full" &&
    Number.isFinite(item.lowPrice) && item.lowPrice > 0 && item.asOf);
  const price = complete ? Math.min(...rows.map((item) => item.lowPrice)) : null;
  const lowRow = complete ? rows.find((item) => item.lowPrice === price) : null;
  const distancePct = price > 0 && Number.isFinite(currentPrice) && currentPrice > 0
    ? (currentPrice / price - 1) * 100 : null;
  return { price, date: lowRow?.lowDate || null, distancePct, yearsLabel: years.join("–") };
}

function currentYearLowSummary(annualLows, currentPrice) {
  const currentYear = Number(shanghaiParts().year);
  const row = annualLows.find((item) => item.year === currentYear);
  const price = row && Number.isFinite(row.lowPrice) && row.lowPrice > 0 ? row.lowPrice : null;
  const distancePct = price !== null && Number.isFinite(currentPrice) && currentPrice > 0
    ? (currentPrice / price - 1) * 100 : null;
  return {
    year: currentYear,
    price,
    date: row?.lowDate || null,
    asOf: row?.asOf || null,
    distancePct,
  };
}

function formatBollValue(value) {
  if (!Number.isFinite(value)) return "--";
  return value.toFixed(3);
}

function formatBollPrice(value) {
  if (!Number.isFinite(value)) return "--";
  return `¥${formatBollValue(value)}`;
}

function formatBollPercent(value) {
  if (!Number.isFinite(value)) return "--";
  const prefix = value > 0 ? "+" : "";
  return `${prefix}${value.toFixed(3)}%`;
}

function ma250DistancePct(quote) {
  if (!Number.isFinite(quote.price) || !Number.isFinite(quote.ma250) || quote.ma250 <= 0) {
    return null;
  }
  return ((quote.price - quote.ma250) / quote.ma250) * 100;
}

function getBollLowerRailSignal(price, lowerRail) {
  if (!Number.isFinite(price) || !Number.isFinite(lowerRail) || lowerRail <= 0) {
    return {
      status: "unknown",
      label: "距下轨 --",
      distancePct: null,
    };
  }

  const distancePct = ((price - lowerRail) / lowerRail) * 100;
  if (distancePct < 0) {
    return {
      status: "below",
      label: `已跌破下轨 ${formatBollPercent(distancePct)}`,
      distancePct,
    };
  }

  if (distancePct <= 2) {
    return {
      status: "near",
      label: `接近下轨 ${formatBollPercent(distancePct)}`,
      distancePct,
    };
  }

  return {
    status: "normal",
    label: `距下轨 ${formatBollPercent(distancePct)}`,
    distancePct,
  };
}

function getBollAdjacentRailSignal(price, track) {
  const lower = numberOrNull(track?.lower);
  const middle = numberOrNull(track?.middle);
  const upper = numberOrNull(track?.upper);
  const validTrack = Number.isFinite(price) && price > 0 &&
    lower > 0 && middle > 0 && upper > 0 &&
    lower <= middle && middle <= upper;
  if (!validTrack) {
    return { status: "unknown", items: [] };
  }

  const railKeys = price <= middle
    ? ["lower", "middle"]
    : ["lower", "middle", "upper"];

  const items = railKeys.map((key) => {
    const railPrice = { lower, middle, upper }[key];
    return {
      key,
      label: BOLL_BAND_META[key].label,
      railPrice,
      distancePct: ((price - railPrice) / railPrice) * 100,
    };
  });
  const nearestDistance = Math.min(
    ...items.map((item) => Math.abs(item.distancePct)),
  );
  const status = price < lower
    ? "below"
    : price > upper
      ? "above"
      : nearestDistance <= 2
        ? "near"
        : "normal";
  return { status, items };
}

function declineClass(changePct) {
  if (!Number.isFinite(changePct)) return "flat";
  if (changePct <= -5) return "severe";
  if (changePct <= -3) return "moderate";
  return "flat";
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function stockQuoteUrl(code, focusDate = null) {
  const exchange = code.startsWith("6") ? "SH" : "SZ";
  const chartParams = new URLSearchParams({
    period: "day",
    indicator: "boll",
  });
  if (/^\d{4}-\d{2}-\d{2}$/.test(focusDate || "")) {
    const begin = Date.parse(`${focusDate}T15:00:00+08:00`);
    if (Number.isFinite(begin)) {
      chartParams.set("begin", String(begin));
      chartParams.set("type", "before");
      chartParams.set("count", "-60");
    }
  }
  return `https://xueqiu.com/S/${exchange}${code}?${chartParams}`;
}

function metricFor(quote) {
  if (state.period === "threeMonth") return quote.threeMonthChangePct;
  return quote.changePct;
}

function dividendYieldFor(quote) {
  return Number.isFinite(quote.dividendPerShare) && quote.price > 0
    ? (quote.dividendPerShare / quote.price) * 100
    : null;
}

function rowTemplate(quote) {
  const changeValue = metricFor(quote);
  const freshness = quoteStatus(quote.quoteTime);
  const dividendYield = dividendYieldFor(quote);
  const marketCapText = formatMarketCap(quote.marketCapYi);
  const marketCapTitle = Number.isFinite(quote.marketCapYi) && quote.marketCapYi > 0
    ? `总市值 ${quote.marketCapYi.toFixed(2)} 亿元；随腾讯实时行情更新`
    : "总市值待行情同步";
  const yearNote = Number.isFinite(quote.dividendYear)
    ? `${quote.dividendYear} 年度`
    : "暂无分红数据";
  const currentYieldTitle =
    Number.isFinite(dividendYield) &&
    Number.isFinite(quote.dividendPerShare) &&
    Number.isFinite(quote.price)
      ? `${yearNote}税前每股分红 ${formatPrice(quote.dividendPerShare)} ÷ 现价 ${formatPrice(quote.price)} = ${formatYield(dividendYield)}`
      : yearNote;
  const track = PRICE_TRACK_META[quote.priceTrackBand1y] || null;
  const trackText =
    track && Number.isFinite(quote.priceTrackPosition1y)
      ? `${track.label} ${Math.round(quote.priceTrackPosition1y)}%`
      : "轨道 --";
  const trackTitle =
    track &&
    Number.isFinite(quote.priceLow1y) &&
    Number.isFinite(quote.priceHigh1y)
      ? `近1年价格轨道：${track.label}，区间 ${quote.priceLow1y.toFixed(2)} - ${quote.priceHigh1y.toFixed(2)}`
      : "暂无近1年价格轨道";
  const bollTrackRows = Object.entries(BOLL_PERIOD_META)
    .map(([period, periodMeta]) => {
      const bollTrack = quote.bollTracks[period];
      const bandMeta = BOLL_BAND_META[bollTrack?.band] || null;
      const label = bandMeta
        ? `${periodMeta.shortLabel}·${bandMeta.label}`
        : `${periodMeta.shortLabel}·--`;
      const title =
        bandMeta &&
        Number.isFinite(bollTrack.positionPct) &&
        Number.isFinite(bollTrack.lower) &&
        Number.isFinite(bollTrack.middle) &&
        Number.isFinite(bollTrack.upper)
          ? `${periodMeta.label} BOLL(20, 2σ)：${bandMeta.label}区，位置 ${bollTrack.positionPct.toFixed(0)}%，下轨 ${formatBollValue(bollTrack.lower)} / 中轨 ${formatBollValue(bollTrack.middle)} / 上轨 ${formatBollValue(bollTrack.upper)}`
          : `${periodMeta.label} BOLL 暂无数据`;
      const datedTitle = `${title}；历史数据同步日：${quote.historyAsOf || "未知"}，轨道由历史行情计算`;
      return `<span class="boll-track ${bandMeta?.className || "unknown"}" title="${escapeHtml(datedTitle)}">${escapeHtml(label)}</span>`;
    })
    .join("");
  const activeBollPeriod = BOLL_PERIOD_META[state.bollPeriod];
  const activeBollTrack = quote.bollTracks[state.bollPeriod];
  const activeRailSignal = getBollAdjacentRailSignal(
    quote.price,
    activeBollTrack,
  );
  const activeRailDistanceText = activeRailSignal.items.length
    ? activeRailSignal.items
      .map((item) => `距${item.label} ${formatBollPercent(item.distancePct)}`)
      .join(" / ")
    : "轨道距离 --";
  const activeRailPriceText = activeRailSignal.items.length
    ? activeRailSignal.items
      .map((item) => `${item.label} ${formatBollPrice(item.railPrice)}`)
      .join(" / ")
    : "轨道 --";
  const activeRailTitle = activeRailSignal.items.length
    ? `${activeBollPeriod.label} BOLL 参考轨道距离：${activeRailSignal.items
      .map((item) => `距${item.label}：(现价 ${formatPrice(quote.price)} - ${item.label} ${formatBollPrice(item.railPrice)}) ÷ ${item.label} ${formatBollPrice(item.railPrice)} = ${formatBollPercent(item.distancePct)}`)
      .join("；")}`
    : `${activeBollPeriod.label} BOLL 轨道距离暂无数据`;
  const dailyBollTrack = quote.bollTracks.day;
  const weeklyBollTrack = quote.bollTracks.week;
  const weeklyBollTitle = Number.isFinite(weeklyBollTrack?.lower) &&
    Number.isFinite(weeklyBollTrack?.middle) &&
    Number.isFinite(weeklyBollTrack?.upper)
    ? `周线 BOLL(20, 2σ)：下轨 ${formatBollValue(weeklyBollTrack.lower)} / 中轨 ${formatBollValue(weeklyBollTrack.middle)} / 上轨 ${formatBollValue(weeklyBollTrack.upper)}；历史数据同步日：${quote.historyAsOf || "未知"}`
    : "周线 BOLL 暂无数据";
  const ma250Distance = ma250DistancePct(quote);
  const ma250PositionClass = Number.isFinite(ma250Distance)
    ? ma250Distance >= 0 ? "above" : "below"
    : "unknown";
  const ma250Title = Number.isFinite(ma250Distance)
    ? `MA250（最近 250 个交易日前复权收盘价均值）：(现价 ${formatPrice(quote.price)} - 年线 ${formatBollPrice(quote.ma250)}) ÷ 年线 ${formatBollPrice(quote.ma250)} = ${formatBollPercent(ma250Distance)}；按带正负号的原始值筛选和排序，不取绝对值`
    : "MA250 暂无数据";
  const recentGapHtml = recentGapMarkup(quote);
  const latestFillTargetHtml = latestFillTargetMarkup(quote);
  const historicalYieldText = Number.isFinite(
    quote.historicalMaxDividendYield10y,
  )
    ? `峰值 ${formatYield(quote.historicalMaxDividendYield10y)}`
    : "峰值 --";
  const historicalPriceText = Number.isFinite(
    quote.historicalMaxDividendPrice,
  )
    ? `计算价 ${formatPrice(quote.historicalMaxDividendPrice)}`
    : "计算价 --";
  const historicalYieldTitle =
    Number.isFinite(quote.historicalMaxDividendYield10y) &&
    Number.isFinite(quote.historicalMaxDividendYear) &&
    Number.isFinite(quote.historicalMaxDividendPrice) &&
    Number.isFinite(quote.historicalMaxDividendPerShare)
      ? `近10年峰值：${quote.historicalMaxDividendYear} 年度每股分红 ${formatPrice(quote.historicalMaxDividendPerShare)} ÷ ${quote.historicalMaxDividendYear + 1} 年股息计算价 ${formatPrice(quote.historicalMaxDividendPrice)} = ${formatYield(quote.historicalMaxDividendYield10y)}`
      : "暂无近10年历史股息率";
  const consecutiveDividendYears = Number.isFinite(quote.consecutiveDividendYears)
    ? Math.max(0, Math.trunc(quote.consecutiveDividendYears))
    : null;
  const consecutiveDividendText = consecutiveDividendYears === null
    ? "连续分红 --"
    : consecutiveDividendYears >= 10
      ? "连续分红 10 年+"
      : `连续分红 ${consecutiveDividendYears} 年`;
  const consecutiveDividendTitle = consecutiveDividendYears === null
    ? "连续分红数据待同步"
    : consecutiveDividendYears >= 10
      ? `截至 ${quote.dividendYear} 年度，近 10 个完整报告年度均有正分红；当前数据窗口为 10 年，实际连续年数可能更长`
      : `截至 ${quote.dividendYear} 年度，已连续 ${consecutiveDividendYears} 个报告年度有正分红；遇到首个缺失或零分红年度即停止计数`;
  const roeYears = Object.keys(quote.roeAnnual3y).sort();
  const roeAnnualText = roeYears.length
    ? roeYears.map((year) => `${year}：${formatYield(quote.roeAnnual3y[year])}`).join("；")
    : "最近 3 个完整年度数据不完整";
  const roeTitle = `加权净资产收益率（ROE）；今年为最新已披露报告期累计值：${quote.roeCurrentReportName || "待披露"}${quote.roeCurrentReportDate ? `（${quote.roeCurrentReportDate}）` : ""} ${formatYield(quote.roeCurrent)}；近3年均值为最近 3 个完整年度的算术平均值：${roeAnnualText}`;
  const recentYieldRows = quote.recentDividendYields3y
    .map((item) => {
      const yieldText = formatYield(item.yieldPct);
      const priceText = Number.isFinite(item.priceUsed)
        ? `计算价 ${formatPrice(item.priceUsed)}`
        : "计算价 --";
      const itemTitle =
        Number.isFinite(item.yieldPct) &&
        Number.isFinite(item.priceUsed) &&
        Number.isFinite(item.dividendPerShare)
        ? `${item.year} 年股息率：${item.dividendYear} 年度每股分红 ${formatPrice(item.dividendPerShare)} ÷ ${item.year} 年股息计算价 ${formatPrice(item.priceUsed)} = ${formatYield(item.yieldPct)}`
        : `${item.year} 年暂无完整数据`;
      return `<span class="recent-yield-item" title="${escapeHtml(itemTitle)}"><span>${item.year}</span><span class="recent-yield-values"><strong>${escapeHtml(yieldText)}</strong><small>${escapeHtml(priceText)}</small></span></span>`;
    })
    .join("");
  const quoteUrl = stockQuoteUrl(quote.code);
  const isStarred = state.starredCodes.has(quote.code);
  const stockGroups = groupsForCode(quote.code);
  const stockGroupText = stockGroups.length ? `分组 ${stockGroups.length}` : "加入分组";
  const stockGroupTitle = stockGroups.length
    ? `所属分组：${stockGroups.map((group) => group.name).join("、")}；点击修改`
    : `将 ${quote.name} 加入自选分组`;
  const annualRangeAsOf = quote.recentAnnualPriceRanges3y.find((item) => item.current)?.asOf;
  const twoYearLow = quote.twoYearLow;
  const twoYearLowTitle = `${twoYearLow.yearsLabel}（今年+去年）的前复权最低价；最低价日期 ${twoYearLow.date || "未知"}；当前年截至 ${annualRangeAsOf || "未知"}；（当前价 ÷ 两年最低价 − 1）× 100%；升序按负值到正值排列，不取绝对值${twoYearLow.price === null ? "；两年历史数据不足" : ""}`;
  const annualYearCells = annualYearRangeCells(quote, twoYearLow, twoYearLowTitle);
  const yearLow = quote.currentYearLow;
  const yearLowDistance = yearLow?.distancePct;
  const yearLowValid = Number.isFinite(yearLowDistance);
  const yearLowClass = !yearLowValid ? "unknown"
    : yearLowDistance <= 0 ? "below"
      : yearLowDistance <= 5 ? "near"
        : yearLowDistance <= 20 ? "mid"
          : "far";
  const yearLowText = formatPercent(yearLowDistance);
  const yearLowTitle = yearLowValid
    ? `${yearLow.year} 年前复权最低价 ${formatPrice(yearLow.price)}（${yearLow.date || "日期未知"}），现价 ${formatPrice(quote.price)}，距今年最低价 ${formatPercent(yearLowDistance)}；按（当前价 ÷ 年内最低价 − 1）× 100% 计算；数据截至 ${yearLow.asOf || "未知"}`
    : "今年最低价数据待同步";
  return `
    <tr data-code="${escapeHtml(quote.code)}">
      <td>
        <div class="stock-name">
          <a class="stock-name-link" href="${escapeHtml(quoteUrl)}" target="_blank" rel="noopener noreferrer" title="在雪球查看 ${escapeHtml(quote.name)} 日 K / BOLL 行情" aria-label="在雪球查看 ${escapeHtml(quote.name)} 日 K / BOLL 行情">
            <span class="stock-link-label">${escapeHtml(quote.name)}</span>
            <span class="external-link-mark" aria-hidden="true">↗</span>
          </a>
          <button class="stock-star${isStarred ? " is-starred" : ""}" type="button" data-toggle-star="${escapeHtml(quote.code)}" title="${isStarred ? "取消关注" : "关注"} ${escapeHtml(quote.name)}" aria-label="${isStarred ? "取消关注" : "关注"} ${escapeHtml(quote.name)}" aria-pressed="${isStarred}">${STAR_ICON}</button>
        </div>
        <div class="stock-meta">
          <span class="stock-code">${escapeHtml(quote.code)}</span>
          <span class="industry-tag" title="同花顺申万行业：${escapeHtml(quote.industryDetail)}">${escapeHtml(quote.industry)}</span>
          <span class="enterprise-nature-tag" title="企业性质：${escapeHtml(quote.enterpriseNature)}">${escapeHtml(quote.enterpriseNature)}</span>
          <span class="market-cap-tag" title="${escapeHtml(marketCapTitle)}">市值 ${escapeHtml(marketCapText)}</span>
          <button class="stock-group-button" type="button" data-edit-groups="${escapeHtml(quote.code)}" title="${escapeHtml(stockGroupTitle)}" aria-label="${escapeHtml(stockGroupTitle)}">${GROUP_ICON}<span>${escapeHtml(stockGroupText)}</span></button>
          <span class="price-track ${track?.className || "unknown"}" title="${escapeHtml(trackTitle)}">${escapeHtml(trackText)}</span>
          <span class="year-low-distance ${yearLowClass}" title="${escapeHtml(yearLowTitle)}">距年内低点 <strong>${escapeHtml(yearLowText)}</strong></span>
        </div>
        <div class="boll-track-list" aria-label="BOLL 日周月轨道">${bollTrackRows}</div>
        <div class="boll-rail-distance ${activeRailSignal.status}" title="${escapeHtml(activeRailTitle)}" aria-label="${escapeHtml(activeBollPeriod.label)} BOLL ${escapeHtml(activeRailDistanceText)}">
          <span>${escapeHtml(activeRailDistanceText)}</span>
          <small>${escapeHtml(activeBollPeriod.shortLabel)}线 ${escapeHtml(activeRailPriceText)}</small>
        </div>
        <div class="technical-price-levels" aria-label="日线 BOLL 与 MA250 技术价位">
          <span title="日线 BOLL 下轨">日下 <strong>${escapeHtml(formatBollPrice(dailyBollTrack?.lower))}</strong></span>
          <span title="日线 BOLL 中轨">日中 <strong>${escapeHtml(formatBollPrice(dailyBollTrack?.middle))}</strong></span>
          <span title="日线 BOLL 上轨">日上 <strong>${escapeHtml(formatBollPrice(dailyBollTrack?.upper))}</strong></span>
          <span class="ma250-level ${ma250PositionClass}" title="${escapeHtml(ma250Title)}">MA250 <strong>${escapeHtml(formatBollPrice(quote.ma250))}</strong> · 距年线 <strong>${escapeHtml(formatBollPercent(ma250Distance))}</strong></span>
        </div>
        ${recentGapHtml}
        ${latestFillTargetHtml}
      </td>
      <td class="weekly-boll-cell">
        <div class="weekly-boll-levels" title="${escapeHtml(weeklyBollTitle)}" aria-label="${escapeHtml(weeklyBollTitle)}">
          <span><small>周下</small><strong>${escapeHtml(formatBollPrice(weeklyBollTrack?.lower))}</strong></span>
          <span><small>周中</small><strong>${escapeHtml(formatBollPrice(weeklyBollTrack?.middle))}</strong></span>
          <span><small>周上</small><strong>${escapeHtml(formatBollPrice(weeklyBollTrack?.upper))}</strong></span>
        </div>
      </td>
      <td class="history-yield-cell">
        <div class="metric-note history-yield-note">
          <span class="metric-note-peak" title="${escapeHtml(historicalYieldTitle)}">${escapeHtml(historicalYieldText)}</span>
          <span class="metric-note-peak-price">${escapeHtml(historicalPriceText)}</span>
          <span class="consecutive-dividend-years" title="${escapeHtml(consecutiveDividendTitle)}">${escapeHtml(consecutiveDividendText)}</span>
          <span class="recent-yield-list" aria-label="最近三年历史股息率">${recentYieldRows}</span>
        </div>
      </td>
      <td class="roe-cell">
        <div class="roe-metrics" title="${escapeHtml(roeTitle)}">
          <span><small>今年</small><strong>${escapeHtml(formatYield(quote.roeCurrent))}</strong></span>
          <small class="roe-report">${escapeHtml(quote.roeCurrentReportName || "最新报告待披露")}</small>
          <span><small>近3年均值</small><strong>${escapeHtml(formatYield(quote.roeAverage3y))}</strong></span>
          <small class="roe-report">${escapeHtml(roeYears.length === 3 ? roeYears.join("–") : "完整年度不足")}</small>
        </div>
      </td>
      ${annualYearCells}
      <td class="numeric change-cell">
        <span class="metric ${declineClass(changeValue)}">${formatPercent(changeValue)}</span>
        <small class="quote-time ${freshness.stale ? "is-stale" : ""}" title="北京时间；${quote.quoteSource === "live" ? "腾讯行情报价" : "缓存报价"}">${escapeHtml(freshness.text)}</small>
      </td>
      <td class="numeric current-price-cell">
        <div class="current-price-value">${escapeHtml(formatPrice(quote.price))}</div>
      </td>
      <td class="numeric current-yield-cell">
        <div class="yield-value" title="${escapeHtml(currentYieldTitle)}">${formatPercent(dividendYield)}</div>
      </td>
      <td class="row-action-cell">
        <button class="row-action" type="button" data-remove="${escapeHtml(quote.code)}" title="移除 ${escapeHtml(quote.name)}" aria-label="移除 ${escapeHtml(quote.name)}">${TRASH_ICON}</button>
      </td>
    </tr>`;
}

function sortQuotes(quotes) {
  return [...quotes].sort((a, b) => {
    if (
      state.sortOrder === "bollAscending" ||
      state.sortOrder === "bollDescending" ||
      state.sortOrder === "twoYearLowAscending" ||
      state.sortOrder === "twoYearLowDescending" ||
      state.sortOrder === "currentYearLowAscending" ||
      state.sortOrder === "currentYearLowDescending" ||
      state.sortOrder === "ma250Ascending" ||
      state.sortOrder === "ma250Descending" ||
      state.sortOrder === "trackPositionAscending" ||
      state.sortOrder === "trackPositionDescending" ||
      state.sortOrder === "currentPriceAscending" ||
      state.sortOrder === "currentPriceDescending"
    ) {
      const twoYearSort = state.sortOrder.startsWith("twoYearLow");
      const currentYearLowSort = state.sortOrder.startsWith("currentYearLow");
      const ma250Sort = state.sortOrder.startsWith("ma250");
      const trackPositionSort = state.sortOrder.startsWith("trackPosition");
      const currentPriceSort = state.sortOrder.startsWith("currentPrice");
      const aDistance = currentPriceSort ? a.price
        : trackPositionSort ? a.priceTrackPosition1y
        : currentYearLowSort ? a.currentYearLow.distancePct
        : twoYearSort ? a.twoYearLow.distancePct
        : ma250Sort ? ma250DistancePct(a)
          : getBollLowerRailSignal(a.price, a.bollTracks[state.bollPeriod]?.lower).distancePct;
      const bDistance = currentPriceSort ? b.price
        : trackPositionSort ? b.priceTrackPosition1y
        : currentYearLowSort ? b.currentYearLow.distancePct
        : twoYearSort ? b.twoYearLow.distancePct
        : ma250Sort ? ma250DistancePct(b)
          : getBollLowerRailSignal(b.price, b.bollTracks[state.bollPeriod]?.lower).distancePct;
      const aValid = Number.isFinite(aDistance);
      const bValid = Number.isFinite(bDistance);
      if (!aValid || !bValid) {
        if (aValid) return -1;
        if (bValid) return 1;
        return a.code.localeCompare(b.code);
      }
      const direction = state.sortOrder.endsWith("Ascending") ? 1 : -1;
      return (
        (aDistance - bDistance) * direction ||
        a.code.localeCompare(b.code)
      );
    }
    const aMetric = metricFor(a);
    const bMetric = metricFor(b);
    const aValid = Number.isFinite(aMetric);
    const bValid = Number.isFinite(bMetric);
    if (!aValid || !bValid) {
      if (aValid) return -1;
      if (bValid) return 1;
      return a.code.localeCompare(b.code);
    }
    const direction = state.sortOrder === "rise" ? -1 : 1;
    return (aMetric - bMetric) * direction || a.code.localeCompare(b.code);
  });
}

function renderIndustryOptions(quotes) {
  const industryCounts = quotes.reduce((counts, quote) => {
    counts.set(quote.industry, (counts.get(quote.industry) || 0) + 1);
    return counts;
  }, new Map());
  const industries = [...industryCounts.entries()].sort(
    ([industryA, countA], [industryB, countB]) =>
      countB - countA || industryA.localeCompare(industryB, "zh-CN"),
  );
  if (
    state.industry !== "all" &&
    !industryCounts.has(state.industry)
  ) {
    state.industry = "all";
  }
  elements.industryFilter.innerHTML = [
    `<option value="all">全部行业</option>`,
    ...industries.map(
      ([industry, count]) =>
        `<option value="${escapeHtml(industry)}" title="${escapeHtml(industry)}：${count} 只">${escapeHtml(industry)}</option>`,
    ),
  ].join("");
  elements.industryFilter.value = state.industry;
}

function renderEnterpriseNatureOptions(quotes) {
  const natureCounts = quotes.reduce((counts, quote) => {
    counts.set(
      quote.enterpriseNature,
      (counts.get(quote.enterpriseNature) || 0) + 1,
    );
    return counts;
  }, new Map());
  const natures = [...natureCounts.entries()].sort(
    ([natureA, countA], [natureB, countB]) =>
      countB - countA || natureA.localeCompare(natureB, "zh-CN"),
  );
  if (
    state.enterpriseNature !== "all" &&
    !natureCounts.has(state.enterpriseNature)
  ) {
    state.enterpriseNature = "all";
  }
  elements.enterpriseNatureFilter.innerHTML = [
    `<option value="all">全部性质</option>`,
    ...natures.map(
      ([nature, count]) =>
        `<option value="${escapeHtml(nature)}" title="${escapeHtml(nature)}：${count} 只">${escapeHtml(nature)}</option>`,
    ),
  ].join("");
  elements.enterpriseNatureFilter.value = state.enterpriseNature;
}

function renderGroupOptions() {
  const validCodes = new Set(state.codes);
  const activeGroupExists = state.stockGroups.some(
    (group) => group.id === state.activeGroupId,
  );
  if (!["all", "ungrouped"].includes(state.activeGroupId) && !activeGroupExists) {
    state.activeGroupId = "all";
  }
  const groupedCodes = new Set(
    state.stockGroups.flatMap((group) => group.codes.filter((code) => validCodes.has(code))),
  );
  const ungroupedCount = state.codes.filter((code) => !groupedCodes.has(code)).length;
  elements.groupFilter.innerHTML = [
    `<option value="all">全部股票（${state.codes.length}）</option>`,
    `<option value="ungrouped">未分组（${ungroupedCount}）</option>`,
    ...state.stockGroups.map((group) => {
      const count = group.codes.filter((code) => validCodes.has(code)).length;
      return `<option value="${escapeHtml(group.id)}">${escapeHtml(group.name)}（${count}）</option>`;
    }),
  ].join("");
  elements.groupFilter.value = state.activeGroupId;
  elements.deleteGroupButton.hidden = !activeGroupExists;
  if (activeGroupExists) {
    const group = state.stockGroups.find((item) => item.id === state.activeGroupId);
    elements.deleteGroupButton.title = `删除“${group.name}”分组`;
  }
}

function matchesFilters(quote) {
  if (state.activeGroupId === "ungrouped" && groupsForCode(quote.code).length) {
    return false;
  }
  if (!["all", "ungrouped"].includes(state.activeGroupId)) {
    const activeGroup = state.stockGroups.find((group) => group.id === state.activeGroupId);
    if (!activeGroup || !activeGroup.codes.includes(quote.code)) return false;
  }
  if (state.starredOnly && !state.starredCodes.has(quote.code)) return false;
  const searchQuery = normalizeStockSearch(state.searchQuery);
  if (searchQuery) {
    const searchScore = Math.min(
      fuzzyMatchScore(normalizeStockSearch(quote.name), searchQuery),
      fuzzyMatchScore(quote.code, searchQuery),
      fuzzyMatchScore(normalizeStockSearch(quote.industryDetail), searchQuery),
      fuzzyMatchScore(normalizeStockSearch(quote.enterpriseNature), searchQuery),
    );
    if (!Number.isFinite(searchScore)) return false;
  }
  const metric = metricFor(quote);
  if (!Number.isFinite(metric)) return false;
  if (state.industry !== "all" && quote.industry !== state.industry) {
    return false;
  }
  if (
    state.enterpriseNature !== "all" &&
    quote.enterpriseNature !== state.enterpriseNature
  ) {
    return false;
  }
  if (
    state.priceTrackBands.size > 0 &&
    !state.priceTrackBands.has(quote.priceTrackBand1y)
  ) {
    return false;
  }
  if (
    state.dividendYears === "10plus" &&
    (!Number.isFinite(quote.consecutiveDividendYears) || quote.consecutiveDividendYears < 10)
  ) {
    return false;
  }
  if (state.dividendYieldMin > 0) {
    const dividendYield = dividendYieldFor(quote);
    if (!Number.isFinite(dividendYield) || dividendYield <= state.dividendYieldMin) {
      return false;
    }
  }
  if (state.roeMin > 0 &&
      (!Number.isFinite(quote.roeAverage3y) || quote.roeAverage3y <= state.roeMin)) {
    return false;
  }
  if (
    state.marketCapMin > 0 &&
    (!Number.isFinite(quote.marketCapYi) || quote.marketCapYi < state.marketCapMin)
  ) {
    return false;
  }
  if (state.gapStatus !== "all") {
    if (quote.gapBasis !== "qfq_daily_ohlc_v3") return false;
    if (state.gapStatus === "none" && quote.recentGap !== null) return false;
    if (state.gapStatus === "unfilled" && (!quote.recentGap || quote.recentGap.filled)) return false;
    if (state.gapStatus === "filled" && (!quote.recentGap || !quote.recentGap.filled)) return false;
  }
  if (state.threshold > 0 && metric > -state.threshold) return false;
  if (state.ma250Position !== "all") {
    const distance = ma250DistancePct(quote);
    if (!Number.isFinite(distance)) return false;
    if (state.ma250Position === "below" && distance >= 0) return false;
    const belowDistance = -distance;
    if (state.ma250Position === "below8to10" &&
        !(belowDistance >= 8 && belowDistance < 10)) return false;
    if (state.ma250Position === "below10to15" &&
        !(belowDistance >= 10 && belowDistance < 15)) return false;
    if (state.ma250Position === "below15plus" && belowDistance < 15) return false;
  }
  if (state.weeklyMiddlePosition !== "all") {
    const weeklyMiddle = quote.bollTracks.week?.middle;
    if (!Number.isFinite(quote.price) || !Number.isFinite(weeklyMiddle)) return false;
    if (state.weeklyMiddlePosition === "above" && quote.price < weeklyMiddle) return false;
    if (state.weeklyMiddlePosition === "below" && quote.price >= weeklyMiddle) return false;
  }
  if (state.twoYearLowRange !== "all") {
    const distance = quote.twoYearLow.distancePct;
    if (!Number.isFinite(distance)) return false;
    if (state.twoYearLowRange === "below") {
      if (distance >= 0) return false;
    // Preserve inclusive upper bounds despite floating-point noise (e.g. 5.000000000000004%).
    } else if (distance < 0 || distance > Number(state.twoYearLowRange) + 1e-9) {
      return false;
    }
  }
  if (
    state.bollBand !== "all" &&
    quote.bollTracks[state.bollPeriod]?.band !== state.bollBand
  ) {
    return false;
  }
  if (state.period === "largestDaily") {
    return (
      quoteStatus(quote.quoteTime).day === shanghaiParts().day &&
      quote.historyAsOf === shanghaiParts().day &&
      quote.changePct < 0 &&
      Number.isFinite(quote.maxDailyDecline3m) &&
      quote.changePct < quote.maxDailyDecline3m
    );
  }
  return true;
}

function render() {
  const currentYear = Number(shanghaiParts().year);
  elements.annualYearHeaders.forEach((header, index) => {
    const year = currentYear - 2 + index;
    header.textContent = `${year} 高低价`;
    header.title = `${year} 年前复权日 K 最高价、最低价、各自日期，以及当前价相对最高价和最低价的百分比差值`;
  });
  const availableQuotes = state.codes.map(quoteFor).filter(Boolean);
  const allToday = availableQuotes.length > 0 && availableQuotes.every(
    (quote) => quoteStatus(quote.quoteTime).day === shanghaiParts().day,
  );
  renderIndustryOptions(availableQuotes);
  renderEnterpriseNatureOptions(availableQuotes);
  renderGroupOptions();
  const filteredQuotes = sortQuotes(availableQuotes.filter(matchesFilters));
  const totalPages = Math.max(1, Math.ceil(filteredQuotes.length / state.pageSize));
  state.page = Math.min(state.page, totalPages);
  const start = (state.page - 1) * state.pageSize;
  const pageQuotes = filteredQuotes.slice(start, start + state.pageSize);

  if (!state.codes.length) {
    elements.stockRows.innerHTML = `
      <tr class="empty-row"><td colspan="11">暂无自选股</td></tr>`;
  } else if (!availableQuotes.length && state.loading) {
    elements.stockRows.innerHTML = `
      <tr class="loading-row">
        <td colspan="11"><span class="spinner" aria-hidden="true"></span>正在读取行情</td>
      </tr>`;
  } else if (!availableQuotes.length) {
    elements.stockRows.innerHTML = `
      <tr class="empty-row"><td colspan="11">行情暂不可用</td></tr>`;
  } else if (!filteredQuotes.length) {
    const waitingForHistory = state.period === "largestDaily" && availableQuotes.some(
      (quote) => quote.historyAsOf !== shanghaiParts().day,
    );
    let emptyMessage = "没有符合筛选条件的股票";
    if (waitingForHistory) emptyMessage = "历史指标待同步，暂无法完整判断今日异常";
    if (state.starredOnly) emptyMessage = "暂无符合当前条件的星标股票";
    if (!["all", "ungrouped"].includes(state.activeGroupId)) {
      const groupName = state.stockGroups.find(
        (group) => group.id === state.activeGroupId,
      )?.name || "当前";
      emptyMessage = `“${groupName}”分组暂无符合条件的股票`;
    }
    if (state.activeGroupId === "ungrouped") emptyMessage = "当前没有未分组的股票";
    if (state.searchQuery.trim()) emptyMessage = "没有找到匹配的股票";
    elements.stockRows.innerHTML = `
      <tr class="empty-row"><td colspan="11">${escapeHtml(emptyMessage)}</td></tr>`;
  } else {
    elements.stockRows.innerHTML = pageQuotes.map(rowTemplate).join("");
  }

  const filterMeta = { ...FILTER_META[state.period] };
  if (state.period === "daily" && !allToday) filterMeta.title = "行情表现（含历史或待更新数据）";
  if (state.period === "largestDaily") filterMeta.title = "今日近3月异常（已同步历史数据）";
  if (state.activeGroupId === "ungrouped") filterMeta.title += " · 未分组";
  const activeGroup = state.stockGroups.find((group) => group.id === state.activeGroupId);
  if (activeGroup) filterMeta.title += ` · ${activeGroup.name}`;
  elements.watchlistTitle.textContent = filterMeta.title;
  elements.changeHeaderLabel.textContent = filterMeta.header;
  elements.bollBandFilter.value = state.bollBand;
  elements.bollPeriodFilter.value = state.bollPeriod;
  elements.periodFilter.value = state.period;
  elements.sortOrder.value = state.sortOrder;
  elements.thresholdFilter.value = String(state.threshold);
  elements.twoYearLowFilter.value = state.twoYearLowRange;
  elements.ma250Filter.value = state.ma250Position;
  elements.marketCapFilter.value = String(state.marketCapMin);
  elements.roeFilter.value = String(state.roeMin);
  updatePriceTrackFilterControl();
  elements.dividendYieldFilter.value = String(state.dividendYieldMin);
  elements.dividendYearsFilter.value = state.dividendYears;
  elements.gapStatusFilter.value = state.gapStatus;
  elements.weeklyMiddleFilter.value = state.weeklyMiddlePosition;
  elements.starredOnlyFilter.checked = state.starredOnly;
  const metricSortActive = ["decline", "rise"].includes(state.sortOrder);
  if (metricSortActive) {
    const declineFirst = state.sortOrder === "decline";
    const currentSortLabel = declineFirst
      ? "从低到高，跌幅优先"
      : "从高到低，涨幅优先";
    const nextSortLabel = declineFirst ? "从高到低" : "从低到高";
    elements.changeHeader.setAttribute(
      "aria-sort",
      declineFirst ? "ascending" : "descending",
    );
    elements.changeSortIcon.textContent = declineFirst ? "↑" : "↓";
    elements.changeSortButton.title = `${currentSortLabel}，点击切换为${nextSortLabel}`;
    elements.changeSortButton.setAttribute(
      "aria-label",
      `${filterMeta.header}，当前${currentSortLabel}，点击切换为${nextSortLabel}`,
    );
  } else {
    const periodLabel = BOLL_PERIOD_META[state.bollPeriod].label;
    const twoYearSort = state.sortOrder.startsWith("twoYearLow");
    const currentYearLowSort = state.sortOrder.startsWith("currentYearLow");
    const ma250Sort = state.sortOrder.startsWith("ma250");
    const trackPositionSort = state.sortOrder.startsWith("trackPosition");
    const currentPriceSort = state.sortOrder.startsWith("currentPrice");
    const distanceLabel = currentPriceSort ? "当前股价"
      : trackPositionSort ? "近一年位置"
      : currentYearLowSort ? "距今年最低价"
      : twoYearSort ? "两年低价距离"
      : ma250Sort ? "距年线（MA250）"
        : `${periodLabel} BOLL 下轨距离`;
    const ascending = state.sortOrder.endsWith("Ascending");
    const distanceSortLabel = currentPriceSort
      ? `${distanceLabel}${ascending ? "升序（低价在前）" : "降序（高价在前）"}`
      : trackPositionSort
        ? `${distanceLabel}${ascending ? "升序（低位在前）" : "降序（高位在前）"}`
      : `${distanceLabel}${ascending ? "升序（负值在前）" : "降序（正值在前）"}`;
    elements.changeHeader.setAttribute("aria-sort", "none");
    elements.changeSortIcon.textContent = "↕";
    elements.changeSortButton.title = `当前按${distanceSortLabel}排序，点击改为跌幅优先`;
    elements.changeSortButton.setAttribute(
      "aria-label",
      `${filterMeta.header}，当前列表按${distanceSortLabel}排序，点击改为跌幅优先`,
    );
  }
  elements.resultCount.textContent = `${filteredQuotes.length} 只`;
  elements.starredFilterCount.textContent = String(
    state.codes.filter((code) => state.starredCodes.has(code)).length,
  );
  elements.pageStatus.textContent = `第 ${state.page} / ${totalPages} 页`;
  elements.previousPageButton.disabled = state.page <= 1;
  elements.nextPageButton.disabled = state.page >= totalPages;
  elements.stockCount.textContent = String(state.codes.length);
  renderAlertBadge();
  elements.severeDeclineCount.textContent = String(
    availableQuotes.filter((quote) => quote.changePct <= -5).length,
  );
  elements.alertCount.textContent = String(
    availableQuotes.filter((quote) => quote.changePct <= -3).length,
  );
  renderStockSuggestions();
  renderMarketStatus(availableQuotes);
}

function normalizeStockSearch(value) {
  return String(value || "")
    .toLocaleLowerCase("zh-CN")
    .replace(/\s+/g, "");
}

function fuzzyMatchScore(candidate, query) {
  if (!candidate || !query) return Number.POSITIVE_INFINITY;
  if (candidate === query) return 0;
  if (candidate.startsWith(query)) return 1;
  if (candidate.includes(query)) return 2;

  let queryIndex = 0;
  for (const character of candidate) {
    if (character === query[queryIndex]) queryIndex += 1;
    if (queryIndex === query.length) return 3;
  }
  return Number.POSITIVE_INFINITY;
}

function findMatchingStocks(query) {
  const normalizedQuery = normalizeStockSearch(query);
  if (!normalizedQuery) return [];

  return Object.entries(state.market?.stocks || {})
    .map(([code, stock]) => {
      const name = stock.name || code;
      const score = Math.min(
        fuzzyMatchScore(normalizeStockSearch(name), normalizedQuery),
        fuzzyMatchScore(code, normalizedQuery),
      );
      return { code, name, score };
    })
    .filter((stock) => Number.isFinite(stock.score))
    .sort(
      (a, b) =>
        a.score - b.score ||
        a.name.localeCompare(b.name, "zh-CN") ||
        a.code.localeCompare(b.code),
    );
}

function hideStockSuggestions() {
  elements.stockSuggestionPanel.hidden = true;
  elements.stockQuery.setAttribute("aria-expanded", "false");
}

function renderStockSuggestions(query = elements.stockQuery.value) {
  const normalizedQuery = normalizeStockSearch(query);
  if (!elements.addDialog.open || !normalizedQuery) {
    hideStockSuggestions();
    elements.stockSuggestionPanel.replaceChildren();
    return;
  }

  const matches = findMatchingStocks(query);
  const fragment = document.createDocumentFragment();
  const summary = document.createElement("div");
  summary.className = "stock-suggestion-summary";
  summary.textContent = matches.length
    ? `找到 ${matches.length} 只匹配股票${matches.length > 6 ? "，显示前 6 只" : ""}`
    : "没有找到匹配股票";
  fragment.append(summary);

  matches.slice(0, 6).forEach((stock) => {
    const isAdded = state.codes.includes(stock.code);
    const button = document.createElement("button");
    button.className = "stock-suggestion-option";
    button.type = "button";
    button.dataset.stockSuggestion = stock.code;
    button.dataset.stockName = stock.name;
    button.setAttribute("role", "option");
    button.setAttribute("aria-selected", "false");
    button.disabled = isAdded;

    const identity = document.createElement("span");
    identity.className = "stock-suggestion-identity";
    const name = document.createElement("strong");
    name.textContent = stock.name;
    const code = document.createElement("span");
    code.textContent = stock.code;
    identity.append(name, code);
    button.append(identity);

    if (isAdded) {
      const status = document.createElement("span");
      status.className = "stock-suggestion-status";
      status.textContent = "已添加";
      button.append(status);
    }
    fragment.append(button);
  });
  elements.stockSuggestionPanel.replaceChildren(fragment);
  elements.stockSuggestionPanel.hidden = false;
  elements.stockQuery.setAttribute("aria-expanded", "true");
}

function shanghaiParts(value = new Date()) {
  const parts = Object.fromEntries(SHANGHAI_TIME.formatToParts(value).map((part) => [part.type, part.value]));
  return { ...parts, day: `${parts.year}-${parts.month}-${parts.day}`,
    minutes: Number(parts.hour) * 60 + Number(parts.minute) };
}

function isQuoteSession(now = new Date()) {
  const parts = shanghaiParts(now);
  // Use the Shanghai calendar day (UTC midnight), not the user's local weekday.
  const shanghaiWeekday = new Date(`${parts.day}T00:00:00Z`).getUTCDay();
  return shanghaiWeekday >= 1 && shanghaiWeekday <= 5 &&
    ((parts.minutes >= 555 && parts.minutes <= 690) ||
     (parts.minutes >= 780 && parts.minutes <= 900));
}

function quoteStatus(value, now = new Date()) {
  const timestamp = value ? Date.parse(value) : NaN;
  if (!Number.isFinite(timestamp) || timestamp > now.getTime() + 60000) {
    return { text: "行情时间未知", day: null, stale: true, timestamp: null };
  }
  const quote = shanghaiParts(new Date(timestamp));
  const today = shanghaiParts(now);
  const yesterday = shanghaiParts(new Date(now.getTime() - 86400000)).day;
  const clock = `${quote.month}/${quote.day.slice(-2)} ${quote.hour}:${quote.minute}`;
  if (quote.day === today.day) {
    const auction = quote.minutes >= 555 && quote.minutes < 565;
    const auctionComplete = today.minutes >= 565 && today.minutes < 570 && quote.minutes >= 565;
    const stale = isQuoteSession(now) && !auctionComplete && now.getTime() - timestamp > 120000;
    const label = auction ? (stale ? "集合竞价参考（延迟）" : "集合竞价参考") : stale ? "今日行情（延迟）" : "今日行情";
    return { text: `${label} · ${clock}:${quote.second}`, day: quote.day, stale, timestamp };
  }
  const label = quote.day === yesterday ? "昨日行情" : "历史行情";
  const dateLabel = quote.year === today.year ? clock : `${quote.year}/${clock}`;
  return { text: `${label} · ${dateLabel}`, day: quote.day, stale: true, timestamp };
}

function renderMarketStatus(quotes) {
  const statuses = quotes.map((quote) => quoteStatus(quote.quoteTime));
  const valid = statuses.filter((status) => status.timestamp !== null);
  const days = new Set(statuses.map((status) => status.day));
  if (!valid.length) {
    elements.updatedAt.textContent = "行情时间未知";
  } else if (days.size > 1) {
    elements.updatedAt.textContent = "混合日期 · 详见各股行情时间";
  } else {
    elements.updatedAt.textContent = valid.reduce((oldest, item) => item.timestamp < oldest.timestamp ? item : oldest).text;
  }
  const staleCount = statuses.filter((status) => status.stale).length;
  elements.updatedAt.classList.toggle("is-stale", staleCount > 0);
  if (!quotes.length) {
    elements.marketStatus.textContent = state.loading ? "正在获取行情" : "行情暂不可用，稍后自动重试";
    return;
  }
  const cadence = document.hidden ? "后台已暂停刷新" : isQuoteSession() ? "每15秒自动刷新" : "每60秒自动刷新";
  const parts = [state.liveError ? "实时行情获取失败，保留最近报价" : cadence];
  if (state.missingQuotes) parts.push(`${state.missingQuotes}只报价未更新`);
  if (staleCount) parts.push(`${staleCount}只为历史、延迟或时间未知行情`);
  const historyPending = quotes.filter((quote) => quoteStatus(quote.quoteTime).day === shanghaiParts().day && quote.historyAsOf !== shanghaiParts().day).length;
  if (historyPending) parts.push(`${historyPending}只历史指标待同步，暂不参与今日异常筛选`);
  elements.marketStatus.textContent = parts.join(" · ");
}

function scheduleQuoteRefresh() {
  window.clearTimeout(quoteRefreshTimer);
  if (document.hidden) return;
  quoteRefreshTimer = window.setTimeout(() => refresh({ automatic: true }), isQuoteSession() ? 15000 : 60000);
}

async function refresh({ automatic = false } = {}) {
  if (state.loading) return;
  window.clearTimeout(quoteRefreshTimer);
  state.loading = true;
  elements.refreshButton.disabled = true;
  if (!automatic) elements.refreshButton.classList.add("is-spinning");
  void refreshSnapshot(!automatic);

  try {
    const result = await LiveMarket.fetchQuotes(DEFAULT_CODES);
    const stocks = { ...state.market?.stocks };
    let olderQuotes = 0;
    for (const [code, quote] of Object.entries(result.quotes)) {
      const oldTime = stocks[code] ? Date.parse(stockQuoteTime(stocks[code])) : NaN;
      if (Number.isFinite(oldTime) && oldTime <= Date.now() + 60000 && oldTime > Date.parse(quote.quoteTime)) {
        olderQuotes += 1;
        continue;
      }
      stocks[code] = { ...stocks[code], ...quote };
    }
    state.market = { ...state.market, stocks };
    state.liveError = "";
    state.missingQuotes = result.failedCount + olderQuotes;
    saveJson(STORAGE_KEYS.market, state.market);
    evaluatePriceAlerts();
  } catch (error) {
    state.liveError = error.message || "行情更新失败";
    if (!automatic) showToast(state.liveError);
  } finally {
    state.loading = false;
    elements.refreshButton.disabled = false;
    elements.refreshButton.classList.remove("is-spinning");
    render();
    scheduleQuoteRefresh();
  }
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.add("visible");
  toastTimer = window.setTimeout(() => {
    elements.toast.classList.remove("visible");
  }, 2600);
}

function openAddDialog() {
  elements.addForm.reset();
  elements.formError.textContent = "";
  hideStockSuggestions();
  elements.addDialog.showModal();
  window.setTimeout(() => elements.stockQuery.focus(), 30);
}

function closeAddDialog() {
  hideStockSuggestions();
  elements.addDialog.close();
}

function createGroupId() {
  return `group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function openCreateGroupDialog(stockCode = null) {
  state.pendingGroupStockCode = stockCode;
  elements.createGroupForm.reset();
  elements.groupFormError.textContent = "";
  const quote = stockCode ? quoteFor(stockCode) : null;
  elements.createGroupHint.textContent = quote
    ? `创建后会自动把 ${quote.name} 加入该分组`
    : "分组保存在当前浏览器中";
  elements.createGroupDialog.showModal();
  window.setTimeout(() => elements.groupNameInput.focus(), 30);
}

function closeCreateGroupDialog() {
  state.pendingGroupStockCode = null;
  elements.createGroupDialog.close();
}

function createStockGroup(event) {
  event.preventDefault();
  const name = elements.groupNameInput.value.trim();
  elements.groupFormError.textContent = "";
  if (!name) {
    elements.groupFormError.textContent = "请输入分组名称";
    return;
  }
  const duplicate = state.stockGroups.some(
    (group) => group.name.toLocaleLowerCase("zh-CN") === name.toLocaleLowerCase("zh-CN"),
  );
  if (duplicate) {
    elements.groupFormError.textContent = "已经有同名分组";
    return;
  }
  const stockCode = state.pendingGroupStockCode;
  const group = {
    id: createGroupId(),
    name: name.slice(0, 20),
    codes: stockCode && state.codes.includes(stockCode) ? [stockCode] : [],
  };
  state.stockGroups.push(group);
  saveStockGroups();
  state.pendingGroupStockCode = null;
  elements.createGroupDialog.close();
  render();
  const quote = stockCode ? quoteFor(stockCode) : null;
  showToast(quote ? `已新建“${group.name}”并加入 ${quote.name}` : `已新建“${group.name}”分组`);
}

function renderStockGroupOptions(code) {
  elements.stockGroupOptions.innerHTML = state.stockGroups.map((group) => {
    const checked = group.codes.includes(code) ? " checked" : "";
    const count = group.codes.filter((item) => state.codes.includes(item)).length;
    return `
      <label class="stock-group-option">
        <input type="checkbox" name="stockGroup" value="${escapeHtml(group.id)}"${checked} />
        <span>${escapeHtml(group.name)}</span>
        <small>${count} 只</small>
      </label>`;
  }).join("");
}

function openStockGroupDialog(code) {
  if (!state.codes.includes(code)) return;
  if (!state.stockGroups.length) {
    openCreateGroupDialog(code);
    return;
  }
  const quote = quoteFor(code);
  state.groupDialogCode = code;
  elements.stockGroupSubtitle.textContent = `${quote?.name || code} · 可同时加入多个分组`;
  renderStockGroupOptions(code);
  elements.stockGroupDialog.showModal();
}

function closeStockGroupDialog() {
  state.groupDialogCode = null;
  elements.stockGroupDialog.close();
}

function saveStockGroupMembership(event) {
  event.preventDefault();
  const code = state.groupDialogCode;
  if (!code || !state.codes.includes(code)) {
    closeStockGroupDialog();
    return;
  }
  const selectedIds = new Set(
    [...elements.stockGroupOptions.querySelectorAll('input[name="stockGroup"]:checked')]
      .map((input) => input.value),
  );
  state.stockGroups.forEach((group) => {
    const members = new Set(group.codes);
    if (selectedIds.has(group.id)) members.add(code);
    else members.delete(code);
    group.codes = [...members];
  });
  saveStockGroups();
  const quote = quoteFor(code);
  const selectedCount = selectedIds.size;
  state.groupDialogCode = null;
  elements.stockGroupDialog.close();
  render();
  showToast(selectedCount
    ? `${quote?.name || code} 已加入 ${selectedCount} 个分组`
    : `${quote?.name || code} 已移出全部分组`);
}

function createGroupForCurrentStock() {
  const code = state.groupDialogCode;
  const selectedIds = new Set(
    [...elements.stockGroupOptions.querySelectorAll('input[name="stockGroup"]:checked')]
      .map((input) => input.value),
  );
  state.stockGroups.forEach((group) => {
    const members = new Set(group.codes);
    if (selectedIds.has(group.id)) members.add(code);
    else members.delete(code);
    group.codes = [...members];
  });
  saveStockGroups();
  elements.stockGroupDialog.close();
  state.groupDialogCode = null;
  openCreateGroupDialog(code);
}

function deleteActiveGroup() {
  const group = state.stockGroups.find((item) => item.id === state.activeGroupId);
  if (!group) return;
  if (!window.confirm(`确认删除“${group.name}”分组？股票仍会保留在自选列表中。`)) return;
  state.stockGroups = state.stockGroups.filter((item) => item.id !== group.id);
  state.activeGroupId = "all";
  saveStockGroups();
  state.page = 1;
  render();
  showToast(`已删除“${group.name}”分组`);
}

function resolveStockQuery(query) {
  const normalizedQuery = normalizeStockSearch(query);
  const matches = findMatchingStocks(query);
  const exactMatch = matches.find(
    (stock) =>
      stock.code === normalizedQuery ||
      normalizeStockSearch(stock.name) === normalizedQuery,
  );
  if (exactMatch) return { code: exactMatch.code };

  if (matches.length === 1) return { code: matches[0].code };
  if (matches.length > 1) {
    const names = matches
      .slice(0, 3)
      .map((stock) => stock.name)
      .join("、");
    return { error: `找到 ${matches.length} 只：${names}，请从提示中选择` };
  }
  return { error: "没有找到该股票，请检查名称或代码" };
}

function addStock(event) {
  event.preventDefault();
  const query = elements.stockQuery.value.trim();
  elements.formError.textContent = "";

  const resolved = resolveStockQuery(query);
  if (resolved.error) {
    elements.formError.textContent = resolved.error;
    return;
  }
  const code = resolved.code;
  if (state.codes.includes(code)) {
    elements.formError.textContent = "这只股票已在自选中";
    return;
  }
  const quote = quoteFor(code);
  if (!quote || !Number.isFinite(quote.price)) {
    elements.formError.textContent = "不在当前同步股票清单中";
    return;
  }

  state.codes.push(code);
  state.page = 1;
  saveJson(STORAGE_KEYS.watchlist, state.codes);
  closeAddDialog();
  render();
  showToast(`已添加 ${quote.name}`);
}

function removeStock(code) {
  const quote = quoteFor(code);
  state.codes = state.codes.filter((item) => item !== code);
  if (state.starredCodes.delete(code)) saveStarredCodes();
  let groupsChanged = false;
  state.stockGroups.forEach((group) => {
    if (!group.codes.includes(code)) return;
    group.codes = group.codes.filter((item) => item !== code);
    groupsChanged = true;
  });
  if (groupsChanged) saveStockGroups();
  saveJson(STORAGE_KEYS.watchlist, state.codes);
  render();
  showToast(`已移除 ${quote?.name || code}`);
  if (!state.codes.length) {
    elements.marketStatus.textContent = "等待添加自选股";
  }
}

function toggleStar(code) {
  const quote = quoteFor(code);
  if (!state.codes.includes(code)) return;
  const wasStarred = state.starredCodes.has(code);
  if (wasStarred) state.starredCodes.delete(code);
  else state.starredCodes.add(code);
  saveStarredCodes();
  state.page = 1;
  render();
  showToast(`${wasStarred ? "已取消关注" : "已关注"} ${quote?.name || code}`);
}

function updatePriceTrackFilterControl() {
  const selectedBands = Object.keys(PRICE_TRACK_META)
    .filter((band) => state.priceTrackBands.has(band));
  elements.priceTrackFilterValue.textContent = selectedBands.length
    ? selectedBands.map((band) => PRICE_TRACK_META[band].label).join(" + ")
    : "全部位置";
  elements.priceTrackFilterOptions.forEach((option) => {
    const checked = state.priceTrackBands.has(option.value);
    option.checked = checked;
    option.disabled = selectedBands.length >= 2 && !checked;
  });
}

function closePriceTrackFilterMenu() {
  elements.priceTrackFilterMenu.hidden = true;
  elements.priceTrackFilterButton.setAttribute("aria-expanded", "false");
}

function resetFilters() {
  state.activeGroupId = "all";
  state.period = "daily";
  state.threshold = 0;
  state.twoYearLowRange = "all";
  state.ma250Position = "all";
  state.marketCapMin = 0;
  state.roeMin = 0;
  state.priceTrackBands.clear();
  state.dividendYieldMin = 0;
  state.dividendYears = "all";
  state.gapStatus = "all";
  state.industry = "all";
  state.enterpriseNature = "all";
  state.bollPeriod = "day";
  state.bollBand = "all";
  state.weeklyMiddlePosition = "all";
  state.starredOnly = false;
  state.searchQuery = "";
  state.sortOrder = DEFAULT_SORT_ORDER;
  state.page = 1;
  elements.stockListSearch.value = "";
  render();
  showToast("筛选条件已重置");
}

function showDeclineShortcut(threshold) {
  state.activeGroupId = "all";
  state.period = "daily";
  state.threshold = threshold;
  state.twoYearLowRange = "all";
  state.ma250Position = "all";
  state.marketCapMin = 0;
  state.roeMin = 0;
  state.priceTrackBands.clear();
  state.dividendYieldMin = 0;
  state.dividendYears = "all";
  state.gapStatus = "all";
  state.industry = "all";
  state.enterpriseNature = "all";
  state.bollBand = "all";
  state.weeklyMiddlePosition = "all";
  state.starredOnly = false;
  state.searchQuery = "";
  state.sortOrder = "decline";
  state.page = 1;
  elements.stockListSearch.value = "";
  render();
  elements.watchlistSection.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
    block: "start",
  });
}

elements.addButton.addEventListener("click", openAddDialog);
elements.closeDialogButton.addEventListener("click", closeAddDialog);
elements.addForm.addEventListener("submit", addStock);
elements.createGroupButton.addEventListener("click", () => openCreateGroupDialog());
elements.closeCreateGroupButton.addEventListener("click", closeCreateGroupDialog);
elements.createGroupForm.addEventListener("submit", createStockGroup);
elements.closeStockGroupButton.addEventListener("click", closeStockGroupDialog);
elements.stockGroupForm.addEventListener("submit", saveStockGroupMembership);
elements.createGroupFromStockButton.addEventListener("click", createGroupForCurrentStock);
elements.deleteGroupButton.addEventListener("click", deleteActiveGroup);
elements.refreshButton.addEventListener("click", refresh);
elements.resetFiltersButton.addEventListener("click", resetFilters);
elements.severeDeclineShortcut.addEventListener("click", () => {
  showDeclineShortcut(5);
});
elements.alertShortcut.addEventListener("click", () => {
  showDeclineShortcut(3);
});
elements.periodFilter.addEventListener("change", (event) => {
  if (!FILTER_META[event.target.value]) return;
  state.period = event.target.value;
  state.page = 1;
  render();
});
elements.thresholdFilter.addEventListener("change", (event) => {
  state.threshold = Number(event.target.value) || 0;
  state.page = 1;
  render();
});
elements.twoYearLowFilter.addEventListener("change", (event) => {
  state.twoYearLowRange = ["all", "below", "5", "10", "20"].includes(event.target.value)
    ? event.target.value : "all";
  state.page = 1;
  render();
});
elements.ma250Filter.addEventListener("change", (event) => {
  state.ma250Position = [
    "all", "below", "below8to10", "below10to15", "below15plus",
  ].includes(event.target.value)
    ? event.target.value : "all";
  state.page = 1;
  render();
});
elements.priceTrackFilterButton.addEventListener("click", () => {
  const willOpen = elements.priceTrackFilterMenu.hidden;
  elements.priceTrackFilterMenu.hidden = !willOpen;
  elements.priceTrackFilterButton.setAttribute("aria-expanded", String(willOpen));
});
elements.priceTrackFilterOptions.forEach((option) => {
  option.addEventListener("change", () => {
    if (option.checked && state.priceTrackBands.size >= 2) {
      option.checked = false;
      showToast("价格位置最多选择 2 个");
      return;
    }
    if (option.checked) state.priceTrackBands.add(option.value);
    else state.priceTrackBands.delete(option.value);
    state.page = 1;
    render();
  });
});
elements.dividendYearsFilter.addEventListener("change", (event) => {
  state.dividendYears = ["all", "10plus"].includes(event.target.value)
    ? event.target.value : "all";
  state.page = 1;
  render();
});
elements.dividendYieldFilter.addEventListener("change", (event) => {
  const minimum = Number(event.target.value);
  state.dividendYieldMin = [0, 3, 4, 5, 6].includes(minimum) ? minimum : 0;
  state.page = 1;
  render();
});
elements.marketCapFilter.addEventListener("change", (event) => {
  const minimum = Number(event.target.value);
  state.marketCapMin = [0, 100, 500, 1000].includes(minimum) ? minimum : 0;
  state.page = 1;
  render();
});
elements.roeFilter.addEventListener("change", (event) => {
  const minimum = Number(event.target.value);
  state.roeMin = [0, 10, 15, 20].includes(minimum) ? minimum : 0;
  state.page = 1;
  render();
});
elements.gapStatusFilter.addEventListener("change", (event) => {
  state.gapStatus = ["all", "none", "unfilled", "filled"].includes(event.target.value)
    ? event.target.value : "all";
  state.page = 1;
  render();
});
elements.industryFilter.addEventListener("change", (event) => {
  state.industry = event.target.value || "all";
  state.page = 1;
  render();
});
elements.enterpriseNatureFilter.addEventListener("change", (event) => {
  state.enterpriseNature = event.target.value || "all";
  state.page = 1;
  render();
});
elements.groupFilter.addEventListener("change", (event) => {
  const value = event.target.value;
  const valid = ["all", "ungrouped"].includes(value) ||
    state.stockGroups.some((group) => group.id === value);
  state.activeGroupId = valid ? value : "all";
  state.page = 1;
  render();
});
elements.stockListSearch.addEventListener("input", (event) => {
  state.searchQuery = event.target.value;
  state.page = 1;
  render();
});
elements.starredOnlyFilter.addEventListener("change", (event) => {
  state.starredOnly = event.target.checked;
  state.page = 1;
  render();
});
elements.bollPeriodFilter.addEventListener("change", (event) => {
  state.bollPeriod = BOLL_PERIOD_META[event.target.value]
    ? event.target.value
    : "day";
  state.page = 1;
  render();
});
elements.bollBandFilter.addEventListener("change", (event) => {
  state.bollBand = BOLL_BAND_META[event.target.value]
    ? event.target.value
    : "all";
  state.page = 1;
  render();
});
elements.weeklyMiddleFilter.addEventListener("change", (event) => {
  state.weeklyMiddlePosition = ["all", "above", "below"].includes(event.target.value)
    ? event.target.value
    : "all";
  state.page = 1;
  render();
});
elements.sortOrder.addEventListener("change", (event) => {
  state.sortOrder = [
    "decline",
    "rise",
    "bollAscending",
    "bollDescending",
    "twoYearLowAscending",
    "twoYearLowDescending",
    "currentYearLowAscending",
    "currentYearLowDescending",
    "ma250Ascending",
    "ma250Descending",
    "trackPositionAscending",
    "trackPositionDescending",
    "currentPriceAscending",
    "currentPriceDescending",
  ].includes(event.target.value)
    ? event.target.value
    : DEFAULT_SORT_ORDER;
  state.page = 1;
  render();
});
elements.changeSortButton.addEventListener("click", () => {
  state.sortOrder = state.sortOrder === "decline" ? "rise" : "decline";
  state.page = 1;
  render();
});
elements.pageSizeSelect.addEventListener("change", (event) => {
  state.pageSize = Number(event.target.value) || 50;
  state.page = 1;
  render();
});
elements.previousPageButton.addEventListener("click", () => {
  state.page = Math.max(1, state.page - 1);
  render();
});
elements.nextPageButton.addEventListener("click", () => {
  state.page += 1;
  render();
});
elements.stockRows.addEventListener("click", (event) => {
  const starButton = event.target.closest("[data-toggle-star]");
  if (starButton) {
    toggleStar(starButton.dataset.toggleStar);
    return;
  }
  const groupButton = event.target.closest("[data-edit-groups]");
  if (groupButton) {
    openStockGroupDialog(groupButton.dataset.editGroups);
    return;
  }
  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) removeStock(removeButton.dataset.remove);
});
elements.addDialog.addEventListener("click", (event) => {
  if (event.target === elements.addDialog) closeAddDialog();
});
elements.createGroupDialog.addEventListener("click", (event) => {
  if (event.target === elements.createGroupDialog) closeCreateGroupDialog();
});
elements.createGroupDialog.addEventListener("close", () => {
  state.pendingGroupStockCode = null;
});
elements.stockGroupDialog.addEventListener("click", (event) => {
  if (event.target === elements.stockGroupDialog) closeStockGroupDialog();
});
elements.stockGroupDialog.addEventListener("close", () => {
  state.groupDialogCode = null;
});
elements.alertButton.addEventListener("click", openAlertDialog);
elements.closeAlertButton.addEventListener("click", () => elements.alertDialog.close());
elements.alertDialog.addEventListener("click", (event) => {
  if (event.target === elements.alertDialog) elements.alertDialog.close();
});
elements.alertForm.addEventListener("submit", saveAlertFromForm);
elements.testBarkButton.addEventListener("click", sendTestPush);
elements.alertList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-alert]");
  if (!button) return;
  delete state.priceAlerts[button.dataset.removeAlert];
  savePriceAlerts();
  renderAlertList();
  render();
});
elements.alertDialog.addEventListener("close", () => {
  state.alertConfig.barkUrl = elements.barkUrlInput.value.trim();
  state.alertConfig.enabled = elements.alertEnabledInput.checked;
  state.alertConfig.browserNotify = elements.browserNotifyInput.checked;
  saveAlertConfig();
});
elements.browserNotifyInput.addEventListener("change", () => {
  if (
    elements.browserNotifyInput.checked &&
    "Notification" in window &&
    Notification.permission === "default"
  ) {
    void Notification.requestPermission();
  }
});
elements.stockSuggestionPanel.addEventListener("click", (event) => {
  const button = event.target.closest("[data-stock-suggestion]");
  if (!button || button.disabled) return;
  elements.stockQuery.value = button.dataset.stockName;
  elements.formError.textContent = "";
  hideStockSuggestions();
  elements.stockQuery.focus();
});
elements.stockQuery.addEventListener("input", () => {
  elements.formError.textContent = "";
  renderStockSuggestions();
});
elements.stockQuery.addEventListener("focus", () => renderStockSuggestions());

document.addEventListener("click", (event) => {
  if (!elements.priceTrackFilter.contains(event.target)) closePriceTrackFilterMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || elements.priceTrackFilterMenu.hidden) return;
  closePriceTrackFilterMenu();
  elements.priceTrackFilterButton.focus();
});

function initializeApp() {
  if (appInitialized) return;
  appInitialized = true;
  if (!Array.isArray(state.codes)) state.codes = [...DEFAULT_CODES];
  state.codes = [...new Set(state.codes.filter((code) => /^\d{6}$/.test(code)))];
  render();
  refresh();
}

window.addEventListener("stock-authenticated", initializeApp);
window.addEventListener("DOMContentLoaded", () => {
  if (document.body.dataset.authenticated === "true") initializeApp();
});

document.addEventListener("visibilitychange", () => {
  if (!appInitialized) return;
  window.clearTimeout(quoteRefreshTimer);
  if (document.hidden) renderMarketStatus(state.codes.map(quoteFor).filter(Boolean));
  else refresh({ automatic: true });
});

window.addEventListener("pagehide", () => window.clearTimeout(quoteRefreshTimer));
window.addEventListener("pageshow", (event) => {
  if (appInitialized && event.persisted && !document.hidden) refresh({ automatic: true });
});
