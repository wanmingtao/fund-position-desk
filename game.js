"use strict";

const FUND_FALLBACKS = {
  "110022": {
    name: "易方达消费行业股票",
    report: "示例持仓：消费行业代表股票",
    holdings: [
      ["600519", "贵州茅台", 9.86],
      ["000858", "五粮液", 8.41],
      ["000568", "泸州老窖", 6.92],
      ["600809", "山西汾酒", 5.88],
      ["000333", "美的集团", 5.16],
      ["000651", "格力电器", 4.42],
      ["600887", "伊利股份", 4.06],
      ["603288", "海天味业", 3.67],
      ["600690", "海尔智家", 3.21],
      ["002304", "洋河股份", 2.94],
    ],
  },
  "005827": {
    name: "易方达蓝筹精选混合",
    report: "示例持仓：蓝筹核心资产",
    holdings: [
      ["00700", "腾讯控股", 9.24],
      ["03690", "美团-W", 7.68],
      ["600519", "贵州茅台", 7.05],
      ["000858", "五粮液", 5.86],
      ["600036", "招商银行", 5.12],
      ["000333", "美的集团", 4.62],
      ["600309", "万华化学", 4.03],
      ["300750", "宁德时代", 3.71],
      ["002415", "海康威视", 3.08],
      ["601318", "中国平安", 2.75],
    ],
  },
  "161725": {
    name: "招商中证白酒指数",
    report: "示例持仓：白酒指数成份",
    holdings: [
      ["600519", "贵州茅台", 15.25],
      ["000858", "五粮液", 13.12],
      ["000568", "泸州老窖", 8.46],
      ["600809", "山西汾酒", 8.12],
      ["002304", "洋河股份", 6.58],
      ["000799", "酒鬼酒", 4.02],
      ["603369", "今世缘", 3.88],
      ["600559", "老白干酒", 3.12],
      ["000596", "古井贡酒", 2.94],
      ["603198", "迎驾贡酒", 2.76],
    ],
  },
  "003096": {
    name: "中欧医疗健康混合",
    report: "示例持仓：医疗健康代表股票",
    holdings: [
      ["300760", "迈瑞医疗", 8.54],
      ["300015", "爱尔眼科", 7.22],
      ["300347", "泰格医药", 6.14],
      ["603259", "药明康德", 5.86],
      ["600276", "恒瑞医药", 5.28],
      ["300122", "智飞生物", 4.74],
      ["300759", "康龙化成", 4.32],
      ["688050", "爱博医疗", 3.81],
      ["600763", "通策医疗", 3.26],
      ["300896", "爱美客", 2.94],
    ],
  },
};

const SAMPLE_QUOTES = {
  "600519": [1548.63, 1.12, 17.14, 8620000000],
  "000858": [147.28, 0.84, 1.22, 3540000000],
  "000568": [181.65, -0.42, -0.77, 1260000000],
  "600809": [198.04, 2.06, 4.0, 1890000000],
  "000333": [69.15, -0.36, -0.25, 2050000000],
  "000651": [42.81, 0.19, 0.08, 1410000000],
  "600887": [27.44, -0.81, -0.22, 950000000],
  "603288": [39.36, 0.51, 0.2, 486000000],
  "600690": [31.12, 1.45, 0.44, 1260000000],
  "002304": [88.51, -1.06, -0.95, 731000000],
  "00700": [391.2, 0.36, 1.4, 4200000000],
  "03690": [115.6, -1.11, -1.3, 3680000000],
  "600036": [37.08, 0.27, 0.1, 2840000000],
  "600309": [83.55, -0.65, -0.55, 906000000],
  "300750": [204.32, 1.86, 3.72, 6520000000],
  "002415": [34.76, 0.58, 0.2, 1140000000],
  "601318": [45.21, -0.24, -0.11, 2350000000],
  "000799": [57.4, 1.08, 0.61, 512000000],
  "603369": [54.86, -0.18, -0.1, 298000000],
  "600559": [20.14, 0.75, 0.15, 361000000],
  "000596": [211.3, -0.92, -1.96, 594000000],
  "603198": [65.44, 1.21, 0.78, 277000000],
  "300760": [286.7, -0.55, -1.58, 1870000000],
  "300015": [13.38, 1.44, 0.19, 982000000],
  "300347": [59.2, 0.31, 0.18, 406000000],
  "603259": [48.66, -1.72, -0.85, 1760000000],
  "600276": [44.18, 0.94, 0.41, 2410000000],
  "300122": [24.15, -0.33, -0.08, 388000000],
  "300759": [27.94, 1.06, 0.29, 271000000],
  "688050": [121.8, 2.32, 2.76, 512000000],
  "600763": [72.5, -0.88, -0.64, 288000000],
  "300896": [214.2, 1.74, 3.66, 604000000],
};

const els = {
  form: document.querySelector("#fundForm"),
  fundCode: document.querySelector("#fundCode"),
  activeFundCode: document.querySelector("#activeFundCode"),
  fundName: document.querySelector("#fundName"),
  fundMeta: document.querySelector("#fundMeta"),
  fundEstimate: document.querySelector("#fundEstimate"),
  fundChange: document.querySelector("#fundChange"),
  weightedMove: document.querySelector("#weightedMove"),
  lastUpdate: document.querySelector("#lastUpdate"),
  investmentAmount: document.querySelector("#investmentAmount"),
  todayIncome: document.querySelector("#todayIncome"),
  incomeMeta: document.querySelector("#incomeMeta"),
  holdingsBody: document.querySelector("#holdingsBody"),
  contributionRail: document.querySelector("#contributionRail"),
  marketState: document.querySelector("#marketState"),
  clock: document.querySelector("#clock"),
  refreshBtn: document.querySelector("#refreshBtn"),
  autoRefresh: document.querySelector("#autoRefresh"),
  quickFunds: document.querySelector(".quick-funds"),
  viewButtons: document.querySelectorAll("[data-view]"),
  holdingCount: document.querySelector("#holdingCount"),
  positiveDonut: document.querySelector("#positiveDonut"),
  positiveRatio: document.querySelector("#positiveRatio"),
  breadthText: document.querySelector("#breadthText"),
  breadthDetail: document.querySelector("#breadthDetail"),
  top3Weight: document.querySelector("#top3Weight"),
  top10Weight: document.querySelector("#top10Weight"),
  top3Bar: document.querySelector("#top3Bar"),
  top10Bar: document.querySelector("#top10Bar"),
  driverList: document.querySelector("#driverList"),
  manualInput: document.querySelector("#manualInput"),
  manualBtn: document.querySelector("#manualBtn"),
  toast: document.querySelector("#toast"),
};

const state = {
  fundCode: "110022",
  fund: null,
  rows: [],
  view: "all",
  autoTimer: 0,
  toastTimer: 0,
};

function marketPrefix(code) {
  if (/^\d{5}$/.test(code)) return "116";
  return /^[569]/.test(code) ? "1" : "0";
}

function secid(code) {
  return `${marketPrefix(code)}.${code}`;
}

function normalizeCode(code) {
  return String(code || "").trim().replace(/[^\d]/g, "").padStart(6, "0").slice(-6);
}

function normalizeHolding(row) {
  const rawCode = Array.isArray(row) ? row[0] : row && row.code;
  const rawName = Array.isArray(row) ? row[1] : row && row.name;
  const rawWeight = Array.isArray(row) ? row[2] : row && row.weight;
  const code = /^\d{5}$/.test(String(rawCode)) ? String(rawCode) : normalizeCode(rawCode);
  return {
    code,
    name: String(rawName || code).trim(),
    weight: Number(rawWeight) || 0,
  };
}

function parsePercent(value) {
  const match = String(value || "").replace(",", "").match(/-?\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : 0;
}

function numberOrNull(value) {
  if (value === "-" || value === undefined || value === null) return null;
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : null;
}

function formatPercent(value, digits = 2) {
  if (!Number.isFinite(value)) return "--";
  return `${value > 0 ? "+" : ""}${value.toFixed(digits)}%`;
}

function formatContribution(value) {
  if (!Number.isFinite(value)) return "--";
  return `${value > 0 ? "+" : ""}${value.toFixed(3)} pct`;
}

function formatMoney(value) {
  if (!Number.isFinite(value)) return "--";
  if (Math.abs(value) >= 100000000) return `${(value / 100000000).toFixed(2)} 亿`;
  if (Math.abs(value) >= 10000) return `${(value / 10000).toFixed(1)} 万`;
  return value.toFixed(0);
}

function formatCurrency(value) {
  if (!Number.isFinite(value)) return "--";
  const sign = value > 0 ? "+" : value < 0 ? "-" : "";
  const absolute = Math.abs(value);
  return `${sign}¥${absolute.toLocaleString("zh-CN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function parseAmount(value) {
  const cleaned = String(value || "").replace(/[^\d.]/g, "");
  const amount = Number(cleaned);
  return Number.isFinite(amount) ? amount : 0;
}

function htmlEscape(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function jsonp(url, callbackParam = "cb", timeout = 9000) {
  return new Promise((resolve, reject) => {
    const callbackName = `__fundDesk_${Date.now()}_${Math.random().toString(16).slice(2)}`;
    const script = document.createElement("script");
    const cleanup = () => {
      delete window[callbackName];
      script.remove();
      clearTimeout(timer);
    };
    const timer = setTimeout(() => {
      cleanup();
      reject(new Error("接口响应超时"));
    }, timeout);

    window[callbackName] = (payload) => {
      cleanup();
      resolve(payload);
    };

    const joiner = url.includes("?") ? "&" : "?";
    script.src = `${url}${joiner}${callbackParam}=${callbackName}&_=${Date.now()}`;
    script.onerror = () => {
      cleanup();
      reject(new Error("脚本接口加载失败"));
    };
    document.head.appendChild(script);
  });
}

function loadScript(url, timeout = 9000) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    const timer = setTimeout(() => {
      script.remove();
      reject(new Error("脚本接口响应超时"));
    }, timeout);
    script.onload = () => {
      clearTimeout(timer);
      script.remove();
      resolve();
    };
    script.onerror = () => {
      clearTimeout(timer);
      script.remove();
      reject(new Error("脚本接口加载失败"));
    };
    script.src = url;
    document.head.appendChild(script);
  });
}

async function fetchFundValuation(code) {
  const previous = window.jsonpgz;
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      window.jsonpgz = previous;
      resolve(null);
    }, 7000);

    window.jsonpgz = (payload) => {
      clearTimeout(timer);
      window.jsonpgz = previous;
      resolve(payload || null);
    };

    const script = document.createElement("script");
    script.src = `https://fundgz.1234567.com.cn/js/${code}.js?rt=${Date.now()}`;
    script.onerror = () => {
      clearTimeout(timer);
      window.jsonpgz = previous;
      script.remove();
      resolve(null);
    };
    script.onload = () => script.remove();
    document.head.appendChild(script);
  });
}

async function fetchFundHoldings(code) {
  const url = `https://fundf10.eastmoney.com/FundArchivesDatas.aspx?type=jjcc&code=${code}&topline=10&year=&month=&rt=${Date.now()}`;
  const previous = window.apidata;
  window.apidata = undefined;
  await loadScript(url);
  const payload = window.apidata;
  window.apidata = previous;

  if (!payload || !payload.content) {
    throw new Error("未读取到基金持仓");
  }

  const doc = new DOMParser().parseFromString(payload.content, "text/html");
  const rows = [...doc.querySelectorAll("tr")]
    .map((tr) => [...tr.children].map((cell) => cell.textContent.trim()))
    .filter((cells) => cells.some(Boolean));

  const holdings = [];
  rows.forEach((cells) => {
    const joined = cells.join(" ");
    const codeMatch = joined.match(/\b\d{5,6}\b/);
    if (!codeMatch) return;
    const codeValue = codeMatch[0];
    const nameCell = cells.find((cell) => cell !== codeValue && /[\u4e00-\u9fa5A-Za-z]/.test(cell)) || codeValue;
    const weightCell = cells.find((cell) => cell.includes("%")) || "0";
    const weight = parsePercent(weightCell);
    if (weight > 0) holdings.push(normalizeHolding([codeValue, nameCell.replace(codeValue, "").trim() || codeValue, weight]));
  });

  if (!holdings.length) throw new Error("基金持仓表为空");

  return {
    name: code,
    report: payload.curyear ? `${payload.curyear} 年公开持仓` : "最近公开持仓",
    holdings: dedupeHoldings(holdings).slice(0, 10),
  };
}

function dedupeHoldings(holdings) {
  const map = new Map();
  holdings.forEach((item) => {
    if (!map.has(item.code)) map.set(item.code, item);
  });
  return [...map.values()];
}

async function fetchQuotes(holdings) {
  const secids = holdings.map((item) => secid(item.code)).join(",");
  const fields = "f12,f13,f14,f2,f3,f4,f5,f6,f7,f15,f16,f17,f18,f20,f21,f62";
  const url = `https://push2.eastmoney.com/api/qt/ulist.np/get?fltt=2&invt=2&np=1&ut=bd1d9ddb04089700cf9c27f6f7426281&fields=${fields}&secids=${encodeURIComponent(secids)}`;
  const payload = await jsonp(url);
  const items = payload && payload.data && Array.isArray(payload.data.diff) ? payload.data.diff : [];
  if (!items.length) throw new Error("实时行情为空");

  const quoteMap = new Map();
  items.forEach((item) => {
    quoteMap.set(String(item.f12).padStart(item.f13 === 116 ? 5 : 6, "0"), {
      code: String(item.f12).padStart(item.f13 === 116 ? 5 : 6, "0"),
      name: item.f14,
      price: numberOrNull(item.f2),
      pct: numberOrNull(item.f3),
      change: numberOrNull(item.f4),
      volume: numberOrNull(item.f5),
      amount: numberOrNull(item.f6),
      amplitude: numberOrNull(item.f7),
      high: numberOrNull(item.f15),
      low: numberOrNull(item.f16),
      open: numberOrNull(item.f17),
      previousClose: numberOrNull(item.f18),
      marketCap: numberOrNull(item.f20),
      mainNet: numberOrNull(item.f62),
      source: "live",
    });
  });

  return quoteMap;
}

function fallbackQuoteMap(holdings) {
  const map = new Map();
  holdings.forEach((item, index) => {
    const sample = SAMPLE_QUOTES[item.code] || [
      10 + index * 6.8,
      Math.sin(index * 1.8 + Date.now() / 600000) * 2.2,
      0,
      120000000 + index * 38000000,
    ];
    map.set(item.code, {
      code: item.code,
      name: item.name,
      price: sample[0],
      pct: sample[1],
      change: sample[2],
      amount: sample[3],
      source: "sample",
    });
  });
  return map;
}

async function loadFund(code, options = {}) {
  state.fundCode = normalizeCode(code);
  const isSoftRefresh = Boolean(options.silent && state.rows.length && state.fund && state.fund.code === state.fundCode);
  els.activeFundCode.textContent = state.fundCode;
  els.fundCode.value = state.fundCode;
  if (isSoftRefresh) setRefreshState(true);
  else setLoading();

  try {
    let valuation = null;
    let fund = null;
    let usedFallbackHoldings = false;
    let usedFallbackQuotes = false;

    try {
      [valuation, fund] = await Promise.all([
        fetchFundValuation(state.fundCode),
        fetchFundHoldings(state.fundCode),
      ]);
    } catch (error) {
      usedFallbackHoldings = true;
      fund = FUND_FALLBACKS[state.fundCode] || {
        name: `基金 ${state.fundCode}`,
        report: "自定义示例持仓",
        holdings: FUND_FALLBACKS["110022"].holdings,
      };
      valuation = await fetchFundValuation(state.fundCode);
    }

    fund.holdings = fund.holdings.map(normalizeHolding).filter((item) => item.code && item.weight > 0);
    if (!fund.holdings.length) {
      usedFallbackHoldings = true;
      const fallback = FUND_FALLBACKS[state.fundCode] || FUND_FALLBACKS["110022"];
      fund = {
        ...fallback,
        name: fund.name || fallback.name,
        holdings: fallback.holdings.map(normalizeHolding),
      };
    }
    if (valuation && valuation.name) fund.name = valuation.name;

    let quoteMap;
    try {
      quoteMap = await fetchQuotes(fund.holdings);
    } catch (error) {
      usedFallbackQuotes = true;
      quoteMap = fallbackQuoteMap(fund.holdings);
    }

    state.fund = {
      code: state.fundCode,
      name: fund.name,
      report: fund.report,
      valuation,
      usedFallbackHoldings,
      usedFallbackQuotes,
    };

    state.rows = fund.holdings.map((holding) => {
      const quote = quoteMap.get(holding.code) || fallbackQuoteMap([holding]).get(holding.code);
      const pct = Number.isFinite(quote.pct) ? quote.pct : 0;
      return {
        ...holding,
        name: quote.name || holding.name,
        price: quote.price,
        pct,
        change: quote.change,
        amount: quote.amount,
        source: quote.source,
        contribution: (holding.weight * pct) / 100,
      };
    }).sort((a, b) => Math.abs(b.contribution) - Math.abs(a.contribution));

    renderAll();
    const parts = [];
    if (usedFallbackHoldings) parts.push("持仓使用样例");
    if (usedFallbackQuotes) parts.push("行情使用样例");
    showToast(parts.length ? `${parts.join("，")}，接口恢复后刷新即可。` : options.silent ? "" : "实时行情已更新。");
  } finally {
    if (isSoftRefresh) setRefreshState(false);
  }
}

function setLoading() {
  setRefreshState(false);
  els.fundName.textContent = "正在读取基金";
  els.fundMeta.textContent = "正在同步公开持仓和实时行情。";
  els.holdingsBody.innerHTML = `<tr class="loading-row"><td colspan="7">正在加载...</td></tr>`;
  els.contributionRail.innerHTML = "";
  els.driverList.innerHTML = "";
}

function setRefreshState(active) {
  document.body.classList.toggle("is-refreshing", active);
  els.refreshBtn.classList.toggle("is-updating", active);
  els.refreshBtn.setAttribute("aria-busy", active ? "true" : "false");
}

function filteredRows() {
  if (state.view === "gain") return state.rows.filter((row) => row.pct > 0);
  if (state.view === "loss") return state.rows.filter((row) => row.pct < 0);
  return state.rows;
}

function renderAll() {
  renderFundHeader();
  renderTable();
  renderRail();
  renderExposure();
  renderDrivers();
}

function renderFundHeader() {
  const { fund, rows } = state;
  const valuation = fund.valuation || {};
  const weighted = rows.reduce((sum, row) => sum + row.contribution, 0);
  const fallbackFlags = [fund.usedFallbackHoldings && "持仓样例", fund.usedFallbackQuotes && "行情样例"].filter(Boolean);

  els.activeFundCode.textContent = fund.code;
  els.fundName.textContent = fund.name || `基金 ${fund.code}`;
  els.fundMeta.textContent = `${fund.report || "最近公开持仓"}${fallbackFlags.length ? ` - ${fallbackFlags.join(" / ")}` : ""}`;
  els.fundEstimate.textContent = valuation.gsz || "--";
  els.fundChange.textContent = valuation.gszzl ? formatPercent(Number(valuation.gszzl)) : "--";
  els.fundChange.className = Number(valuation.gszzl) > 0 ? "up" : Number(valuation.gszzl) < 0 ? "down" : "flat";
  els.weightedMove.textContent = formatContribution(weighted);
  els.weightedMove.className = weighted > 0 ? "up" : weighted < 0 ? "down" : "flat";
  els.lastUpdate.textContent = valuation.gztime ? valuation.gztime.slice(5) : new Date().toLocaleTimeString("zh-CN", { hour12: false });
  els.marketState.textContent = isTradingTime() ? "交易时段" : "非交易时段";
  renderIncome(weighted);
}

function getIncomeBasis(weighted) {
  const raw = state.fund && state.fund.valuation ? state.fund.valuation.gszzl : null;
  const valuationPct = raw === "" || raw === null || raw === undefined ? NaN : Number(raw);
  if (Number.isFinite(valuationPct)) {
    return { pct: valuationPct, label: "按基金估算涨跌" };
  }
  if (Number.isFinite(weighted)) {
    return { pct: weighted, label: "按披露持仓贡献" };
  }
  return { pct: NaN, label: "等待行情" };
}

function renderIncome(weighted = state.rows.reduce((sum, row) => sum + row.contribution, 0)) {
  const amount = parseAmount(els.investmentAmount.value);
  const basis = getIncomeBasis(weighted);
  if (!amount || !Number.isFinite(basis.pct)) {
    els.todayIncome.textContent = "--";
    els.todayIncome.className = "flat";
    els.incomeMeta.textContent = amount ? "等待涨跌数据" : "输入金额后计算";
    return;
  }

  const income = (amount * basis.pct) / 100;
  els.todayIncome.textContent = formatCurrency(income);
  els.todayIncome.className = income > 0 ? "up" : income < 0 ? "down" : "flat";
  els.incomeMeta.textContent = `${basis.label} ${formatPercent(basis.pct)}`;
}

function renderTable() {
  const rows = filteredRows();
  if (!rows.length) {
    els.holdingsBody.innerHTML = `<tr class="empty-row"><td colspan="7">当前筛选没有股票。</td></tr>`;
    return;
  }
  els.holdingsBody.innerHTML = rows.map((row) => {
    const direction = row.pct > 0 ? "up" : row.pct < 0 ? "down" : "flat";
    const status = row.source === "live" ? (Math.abs(row.pct) >= 2 ? "高波动" : "实时") : "样例";
    const statusClass = row.source === "sample" ? "" : row.pct > 1 ? "hot" : row.pct < -1 ? "cold" : "";
    return `
      <tr>
        <td>
          <div class="stock-name">
            <strong>${htmlEscape(row.name)}</strong>
            <span>${row.code}</span>
          </div>
        </td>
        <td>${row.weight.toFixed(2)}%</td>
        <td>${Number.isFinite(row.price) ? row.price.toFixed(row.price > 100 ? 2 : 3) : "--"}</td>
        <td class="${direction}">${formatPercent(row.pct)}</td>
        <td class="${direction}">${formatContribution(row.contribution)}</td>
        <td>${formatMoney(row.amount)}</td>
        <td><span class="status-pill ${statusClass}">${status}</span></td>
      </tr>
    `;
  }).join("");
}

function renderRail() {
  const rows = filteredRows().slice(0, 10);
  const max = Math.max(...rows.map((row) => Math.abs(row.contribution)), 0.001);
  els.contributionRail.innerHTML = rows.map((row) => {
    const height = Math.max(5, Math.round(Math.abs(row.contribution) / max * 48));
    const cls = row.contribution < 0 ? "loss" : "";
    return `
      <div class="bar-cell" title="${htmlEscape(row.name)} ${formatContribution(row.contribution)}">
        <div class="bar-track"><i class="bar-fill ${cls}" style="height:${height}%"></i></div>
        <span>${htmlEscape(row.name)}</span>
      </div>
    `;
  }).join("");
}

function renderExposure() {
  const rows = state.rows;
  const count = rows.length;
  const gainers = rows.filter((row) => row.pct > 0).length;
  const losers = rows.filter((row) => row.pct < 0).length;
  const positiveRatio = count ? Math.round((gainers / count) * 100) : 0;
  const byWeight = [...rows].sort((a, b) => b.weight - a.weight);
  const top3 = byWeight.slice(0, 3).reduce((sum, row) => sum + row.weight, 0);
  const top10 = byWeight.slice(0, 10).reduce((sum, row) => sum + row.weight, 0);
  const weighted = rows.reduce((sum, row) => sum + row.contribution, 0);

  els.holdingCount.textContent = `${count} 只`;
  els.positiveDonut.style.setProperty("--value", positiveRatio);
  els.positiveRatio.textContent = `${positiveRatio}%`;
  els.breadthText.textContent = weighted >= 0 ? "持仓贡献偏正" : "持仓贡献偏负";
  els.breadthDetail.textContent = `${gainers} 只上涨，${losers} 只下跌，披露重仓合计贡献 ${formatContribution(weighted)}。`;
  els.top3Weight.textContent = `${top3.toFixed(2)}%`;
  els.top10Weight.textContent = `${top10.toFixed(2)}%`;
  els.top3Bar.style.setProperty("--bar", `${Math.min(top3, 100)}%`);
  els.top10Bar.style.setProperty("--bar", `${Math.min(top10, 100)}%`);
}

function renderDrivers() {
  const rows = state.rows;
  const best = [...rows].sort((a, b) => b.contribution - a.contribution)[0];
  const worst = [...rows].sort((a, b) => a.contribution - b.contribution)[0];
  const biggestWeight = [...rows].sort((a, b) => b.weight - a.weight)[0];
  const totalAbs = rows.reduce((sum, row) => sum + Math.abs(row.contribution), 0);

  const drivers = [
    best && {
      title: "最大正贡献",
      value: `${best.name} ${formatContribution(best.contribution)}`,
      body: `持仓 ${best.weight.toFixed(2)}%，股票涨跌 ${formatPercent(best.pct)}。`,
      tone: best.contribution >= 0 ? "gain" : "loss",
    },
    worst && {
      title: "最大拖累",
      value: `${worst.name} ${formatContribution(worst.contribution)}`,
      body: `持仓 ${worst.weight.toFixed(2)}%，股票涨跌 ${formatPercent(worst.pct)}。`,
      tone: worst.contribution >= 0 ? "gain" : "loss",
    },
    biggestWeight && {
      title: "权重核心",
      value: `${biggestWeight.name} ${biggestWeight.weight.toFixed(2)}%`,
      body: `单日涨跌每变化 1%，约影响披露重仓贡献 ${(biggestWeight.weight / 100).toFixed(3)} pct。`,
      tone: "flat",
    },
    {
      title: "波动强度",
      value: totalAbs ? `${totalAbs.toFixed(3)} pct` : "--",
      body: "按披露权重累加个股贡献绝对值，用来观察重仓股当日扰动。",
      tone: totalAbs > 0.5 ? "loss" : "flat",
    },
  ].filter(Boolean);

  els.driverList.innerHTML = drivers.map((item) => `
    <article class="driver-item">
      <header>
        <strong>${item.title}</strong>
        <span class="${item.tone}">${htmlEscape(item.value)}</span>
      </header>
      <p>${htmlEscape(item.body)}</p>
    </article>
  `).join("");
}

function parseManualHoldings(text) {
  return text.split(/\n+/).map((line) => {
    const parts = line.trim().split(/\s+/);
    const code = parts.find((part) => /^\d{5,6}$/.test(part));
    const weight = parsePercent(parts[parts.length - 1]);
    const name = parts.filter((part) => part !== code && !part.includes("%") && !/^-?\d+(?:\.\d+)?$/.test(part)).join("") || code;
    return code && weight > 0 ? normalizeHolding([code, name, weight]) : null;
  }).filter(Boolean);
}

async function loadManual(options = {}) {
  const holdings = parseManualHoldings(els.manualInput.value);
  if (!holdings.length) {
    if (!options.silent) showToast("自定义持仓格式需要包含：股票代码 名称 权重。");
    return;
  }
  const isSoftRefresh = Boolean(options.silent && state.rows.length && state.fund && state.fund.code === "CUSTOM");
  if (isSoftRefresh) setRefreshState(true);
  else setLoading();
  try {
    let quoteMap;
    let usedFallbackQuotes = false;
    try {
      quoteMap = await fetchQuotes(holdings);
    } catch (error) {
      usedFallbackQuotes = true;
      quoteMap = fallbackQuoteMap(holdings);
    }

    state.fund = {
      code: "CUSTOM",
      name: "自定义股票池",
      report: "手动输入持仓",
      valuation: null,
      usedFallbackHoldings: false,
      usedFallbackQuotes,
    };
    state.rows = holdings.map((holding) => {
      const quote = quoteMap.get(holding.code) || fallbackQuoteMap([holding]).get(holding.code);
      return {
        ...holding,
        name: quote.name || holding.name,
        price: quote.price,
        pct: quote.pct || 0,
        change: quote.change,
        amount: quote.amount,
        source: quote.source,
        contribution: (holding.weight * (quote.pct || 0)) / 100,
      };
    }).sort((a, b) => Math.abs(b.contribution) - Math.abs(a.contribution));
    renderAll();
    showToast(options.silent ? "" : usedFallbackQuotes ? "自定义股票池已使用样例行情。" : "自定义股票池已更新。");
  } finally {
    if (isSoftRefresh) setRefreshState(false);
  }
}

function showToast(message) {
  if (!message) return;
  clearTimeout(state.toastTimer);
  els.toast.textContent = message;
  els.toast.classList.add("show");
  state.toastTimer = setTimeout(() => els.toast.classList.remove("show"), 3200);
}

function isTradingTime() {
  const now = new Date();
  const day = now.getDay();
  const minutes = now.getHours() * 60 + now.getMinutes();
  const morning = minutes >= 9 * 60 + 30 && minutes <= 11 * 60 + 30;
  const afternoon = minutes >= 13 * 60 && minutes <= 15 * 60;
  return day >= 1 && day <= 5 && (morning || afternoon);
}

function updateClock() {
  els.clock.textContent = new Date().toLocaleTimeString("zh-CN", { hour12: false });
  els.marketState.textContent = isTradingTime() ? "交易时段" : "非交易时段";
}

function setupAutoRefresh() {
  clearInterval(state.autoTimer);
  if (!els.autoRefresh.checked) return;
  state.autoTimer = setInterval(() => {
    if (state.fund && state.fund.code === "CUSTOM") {
      loadManual({ silent: true });
    } else {
      loadFund(state.fundCode, { silent: true });
    }
  }, 30000);
}

els.form.addEventListener("submit", (event) => {
  event.preventDefault();
  const code = normalizeCode(els.fundCode.value);
  if (!/^\d{6}$/.test(code)) {
    showToast("请输入 6 位基金代码。");
    return;
  }
  loadFund(code);
});

els.quickFunds.addEventListener("click", (event) => {
  const button = event.target.closest("[data-fund]");
  if (!button) return;
  loadFund(button.dataset.fund);
});

els.refreshBtn.addEventListener("click", () => {
  if (state.fund && state.fund.code === "CUSTOM") loadManual();
  else loadFund(state.fundCode);
});

els.autoRefresh.addEventListener("change", setupAutoRefresh);
els.manualBtn.addEventListener("click", loadManual);
els.investmentAmount.addEventListener("input", () => renderIncome());

els.viewButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.view = button.dataset.view;
    els.viewButtons.forEach((item) => item.classList.toggle("active", item === button));
    renderTable();
    renderRail();
  });
});

setInterval(updateClock, 1000);
updateClock();
setupAutoRefresh();
loadFund(state.fundCode);
