/* 純邏輯：比對答案、間隔排程、選題、回報。沒有碰畫面，可以單獨測試。 */
window.L = (() => {
const DAY = 864e5, GAPS = [1, 3, 7, 16, 35], DONE = 6;
const MODE = {ez:"英→中",ze:"中→英",co:"語塊填空",df:"英英解釋",tl:"字母拼字",ty:"自己拼"};
const MTAG = {ez:"單字意思",ze:"單字意思",co:"單字用法",df:"單字用法",tl:"單字拼字",ty:"單字拼字"};
const SUB = {h:"情境題",g:"變化題",s:"哪句正確"};
const POS = {n:"名詞",v:"動詞",a:"形容詞",d:"副詞",x:"其他"};
const KIND = {wd:"單字",mn:"一字多義",sp:"自己拼",mc:"選擇題"};
const day = (t = new Date()) => { const d = new Date(t); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY) };
const dayOf = s => { const [y,m,d] = s.split("-").map(Number); return Math.round(Date.UTC(y, m-1, d) / DAY) };
const md = n => { const d = new Date(n * DAY); return (d.getUTCMonth()+1) + "/" + d.getUTCDate() };

/* 排程：card = {b 階段, d 到期日, n 次數, ok 答對次數} */
const cap = (gap, today) => { const left = dayOf("2027-05-15") - today; return left > 1 ? Math.min(gap, Math.max(1, Math.floor(left / 2))) : gap };
/* r: ok 答對 / half 用猜的、第二次才對、自評也對 / no 答錯 */
const grade = (c, r, today) => {
  if (c && r === "ok" && c.d > today) return {...c, n:c.n+1, ok:c.ok+1}; /* 還沒到期就先練，不提前升級 */
  const first = !c; c = c ? {...c} : {b:0, d:today, n:0, ok:0};
  c.n++; if (r !== "no") c.ok++;
  if (r === "ok") c.b = first ? 2 : c.b === 2 && c.n === c.ok ? 5 : Math.min(c.b + 1, DONE); /* 從來沒錯過的，確認一次就跳級，把時間留給不會的 */
  /* 第一次就對也可能是猜的，3 天後再確認 */
  else if (r === "half") c.b = Math.max(1, Math.min(c.b, 2));
  else c.b = 1;
  c.d = c.b >= DONE ? 1e9 : today + cap(GAPS[c.b - 1], today);
  return c;
};

const VOC = new Set(["wd","sp","mn"]);
const flat = (items, packs, words) => {
  const out = [], sp = Object.fromEntries((items.sp || []).map(x => [x[1], x])), used = new Set();
  for (const [u,, list] of words || []) for (const x of list) {
    const [w, pos, zh, t, ph, pz, df, more] = x, o = sp[w]; if (o) used.add(o[0]);
    const re = new RegExp("\\b" + w.replace(/\./g, "\\.") + "\\b", "i");
    out.push({k:"wd", id:o ? o[0] : "w-" + (/^[A-Z][a-z]/.test(w) ? "cap-" : "") + w.toLowerCase().replace(/[^a-z]+/g, "-"), tag:"單字意思", w, pos, zh, t, u, df, more:more || "", ph:ph && re.test(ph) ? ph.replace(re, "___") : "", pz, phr:ph, s:o ? o[3] : ""});
  }
  for (const k in KIND) for (const it of items[k] || []) {
    if (used.has(it[0])) continue;
    const id = it[0];
    if (k === "mn") out.push({k,id,tag:"多義字",s:it[1],opts:[it[2],...it[3]],why:it[4]});
    if (k === "sp") out.push({k,id,tag:"單字拼字",a:it[1],zh:it[2],s:it[3]});
  }
  /* 文法：h 固定的情境題，g 會換句子的模板，s 四句挑一句 */
  for (const tag in window.HARD || {}) { const [pre, list] = window.HARD[tag]; list.forEach((x, i) => { const w = x.slice(4, 7); out.push({k:"mc", sub:"h", id:pre + "-h" + (i + 1), tag, lv:x[0], b6:x[7] ? 1 : 0, s:x[1], opts:[x[2], ...w.map(o => o[0])], whys:[x[3], ...w.map(o => o[1])]}) }) }
  if (window.GEN) for (const id of window.GEN.ids) out.push({k:"mc", id, gen:1, ...window.GEN.info(id)});
  for (const p of packs || []) if (p.k === "sp" || p.k === "mc") out.push(p);
  for (const q of out) q.cat = VOC.has(q.k) ? "voc" : "gram";
  return out;
};
/* 加題目：「題目 ___ = 正解 | 錯 | 錯 | 錯」是選擇題；「單字, 中文, 例句」是拼字 */
const hash = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h.toString(36) };
const parsePack = text => {
  const ok = [], bad = [];
  for (const raw of String(text).split(/\r?\n/)) {
    const line = raw.trim(); if (!line) continue;
    const eq = line.split(/\s*[=＝]\s*/);
    if (eq.length === 2) { const o = eq[1].split(/\s*[|｜]\s*/).filter(Boolean); if (o.length === 4 && new Set(o).size === 4) ok.push({k:"mc",sub:"h",id:"u-"+hash(line),tag:"老師加的題目",s:eq[0].replace(/_{2,}/g, "___"),opts:o,u:1}); else bad.push(line); continue }
    const m = /^([a-z][a-z' .-]*?)\s*[,，\t]\s*([^,，\t]+?)\s*(?:[,，\t]\s*(.+))?$/i.exec(line);
    if (m && /[\u4e00-\u9fff]/.test(m[2])) {
      const w = m[1].trim(), re = new RegExp("\\b" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i");
      ok.push({k:"sp",id:"u-"+hash(w.toLowerCase()+m[2]),tag:"老師加的題目",a:w,zh:m[2],s:m[3] && re.test(m[3]) ? m[3].replace(re, "___") : "",u:1}); continue;
    }
    bad.push(line);
  }
  return {ok, bad};
};

/* 單字越熟，考法越難：英→中 → 中→英 → 字母拼字、語塊、英英解釋輪流 → 自己拼。答錯時用同一種考法重考 */
const plain = q => /^[A-Za-z]{3,}$/.test(q.w);
const modeOf = (c, q) => {
  if (!c || !c.n) return "ez"; if (c.b <= 1) return c.m || "ez"; if (c.b === 2 && c.ok < c.n) return "ze"; /* 沒錯過的字直接用比較難的考法確認 */
  if (c.b >= 5) return plain(q) ? "ty" : "ze";
  const v = [q.ph && "co", plain(q) && "tl", q.df && "df"].filter(Boolean); return v.length ? v[(c.n + q.w.length) % v.length] : c.n % 2 ? "ez" : "ze";
};
const bits = z => { const t = z.replace(/（.*?）/g, "").split("、"), o = new Set(t); for (const x of t) for (let i = 0; i + 1 < x.length; i++) if (x[i+1] !== "的") o.add(x.slice(i, i + 2)); return o };
const near = (a, b) => { const x = bits(a), y = bits(b); for (const i of x) if (y.has(i)) return true; for (const i of a.split("、")) for (const j of b.split("、")) if (i.length < 3 && j.includes(i) || j.length < 3 && i.includes(j)) return true; return false };
const all2 = q => q.zh + (q.more ? "、" + q.more.replace(/^\S+\s/, "") : "");
const choices = (q, all, same = [], rnd = Math.random) => {
  const ok = all.filter(x => x.k === "wd" && x.id !== q.id && x.pos === q.pos && !near(all2(x), all2(q)) && !same.some(p => p.includes(x.w) && p.includes(q.w)));
  ok.sort((a, b) => (b.u === q.u) - (a.u === q.u)); const near8 = ok.slice(0, 14), out = [];
  while (out.length < 3 && near8.length) { const x = near8.splice(Math.floor(rnd() * near8.length), 1)[0]; if (!out.some(o => near(o.zh, x.zh))) out.push(x) }
  return [q, ...out];
};

/* 選題：先放到期的，再補新題；新題輪流從各題型拿，「自己寫」的題型排前面 */
/* 每日文法的主題比重：依 113–115 會考閱讀單題的 28 題文法統計，代名詞和時態各 8 題 */
const WEIGHT = {"代名詞":4,"過去式與未來式":4,"現在完成式":2,"關係代名詞":2,"句子結構":2,"連接詞與條件句":2,"被動語態":1.5,"不定詞與動名詞":1.5,"間接問句":1.5,"附加問句與附和":1.5,"be 動詞與一般動詞":1.5};
const ORDERS = {voc:["wd","wd","wd","mn","wd","wd","wd","sp"], gram:["h","g","h","g","s","g","h","g"]};
const pick = (all, cards, size, today, opt = {}) => {
  const rnd = opt.rnd || Math.random, ORDER = ORDERS[opt.cat] || ORDERS.voc;
  const use = all.filter(q => (!opt.cat || q.cat === opt.cat) && (!opt.tag || q.tag === opt.tag) && (!opt.kind || q.k === opt.kind) && (q.k !== "wd" || !opt.units || opt.units.includes(q.u) && (opt.mode !== "co" || q.ph) && (opt.mode !== "df" || q.df)) && (!opt.sub || q.sub === opt.sub) && (q.cat !== "gram" || q.u || (!opt.lv || q.lv === opt.lv) && (opt.b6 || !q.b6)));
  const due = use.filter(q => cards[q.id] && cards[q.id].d <= today).sort((a,b) => cards[a.id].d - cards[b.id].d || cards[a.id].b - cards[b.id].b);
  const fresh = use.filter(q => !cards[q.id]);
  /* 欠的複習超過一疊就少出新題，超過兩疊單字先停、文法只留 1 題，免得一直是同一批 */
  const keep = Math.min(fresh.length, due.length > size * 2 ? (opt.cat === "gram" ? 1 : 0) : Math.ceil(size / (due.length > size ? 8 : 4))), out = due.slice(0, size - keep);
  const by = {}; for (const q of fresh) (by[q.id.startsWith("u-") ? "u" : q.cat === "gram" ? q.sub : q.k] ||= []).push(q);
  for (const k in by) if (k !== "u") by[k].sort((a,b) => hash(a.id + "x") < hash(b.id + "x") ? -1 : 1);
  if (opt.cat === "gram") { /* 主題輪流，會考常考的主題多出一點 */
    const cnt = {}; for (const q of use) if (cards[q.id]) cnt[q.tag] = (cnt[q.tag] || 0) + 1;
    const wt = t => WEIGHT[t] || 1, load = q => (cnt[q.tag] || 0) / wt(q.tag);
    const next = k => { const v = by[k]; if (!v?.length) return; let i = 0; v.forEach((q, j) => { if (load(q) < load(v[i])) i = j }); const q = v.splice(i, 1)[0]; cnt[q.tag] = (cnt[q.tag] || 0) + 1; return q };
    by.next = next;
  }
  while (by.u?.length && out.length < size) out.push(by.u.shift());
  if (by.wd) { /* 軌道二和軌道一輪流出新字 */ const [x, y] = [2, 1].map(t => by.wd.filter(q => q.t === t)); by.wd = []; while (x.length || y.length) for (const v of [x, y]) if (v.length) by.wd.push(v.shift()) }
  const seen = use.length - fresh.length; let i = seen, idle = 0;
  while (out.length < size && idle < ORDER.length) { const k = ORDER[i++ % ORDER.length], q = by.next ? by.next(k) : by[k]?.shift(); if (q) { out.push(q); idle = 0 } else idle++ }
  if (opt.drill && opt.cat === "gram") { /* 指定練習：沒做過的情境題約一半，其餘用會換句子的模板補滿 */
    const mix = v => { v = [...v]; for (let a = v.length - 1; a > 0; a--) { const b = Math.floor(rnd() * (a + 1)); [v[a], v[b]] = [v[b], v[a]] } return v }, rate = q => cards[q.id] ? cards[q.id].ok / cards[q.id].n : -1;
    const h = mix(use.filter(q => !q.gen)).sort((a, b) => rate(a) - rate(b)), g = mix(use.filter(q => q.sub === "g")), t = mix(use.filter(q => q.sub === "s"));
    const list = h.slice(0, g.length || t.length ? size >> 1 : size); if (g.length) list.push(...t.slice(0, 1));
    const fill = g.length ? g : t; for (let n = 0; fill.length && list.length < size; n++) { const q = fill[n % fill.length]; list.push(n < fill.length ? q : {...q, id:q.id + "#" + n}) }
    out.splice(0, out.length, ...list);
  }
  if (opt.drill && opt.cat !== "gram" && out.length < size) out.push(...use.filter(q => !out.includes(q)).sort((a,b) => (cards[a.id]?.ok/cards[a.id]?.n || 0) - (cards[b.id]?.ok/cards[b.id]?.n || 0)).slice(0, size - out.length));
  for (let j = out.length - 1; j > 0; j--) { const r = Math.floor(rnd() * (j + 1)); [out[j], out[r]] = [out[r], out[j]] }
  /* 開頭先放簡單的選擇題暖身，要打字或 A++ 的往後排 */
  const easy = q => q.cat === "gram" ? q.lv === 1 && q.sub !== "s" : q.k === "mn" || q.k === "wd" && !["tl","ty"].includes(modeOf(cards[q.id], q));
  const head = opt.drill ? [] : out.filter(easy).slice(0, opt.cat === "gram" ? 2 : 3);
  return [...head, ...out.filter(q => !head.includes(q))].map(q => q.id);
};
const stats = (log, from) => {
  const t = {}; for (const e of log) if (e.d >= from) { const x = t[e.g] ||= {g:e.g, n:0, ok:0}; x.n++; if (e.r === "ok") x.ok++ }
  return Object.values(t).sort((a,b) => a.ok/a.n - b.ok/b.n || b.n - a.n);
};
const EN = new Set(["ze","tl","ty","co","df"]);
const answerOf = (q, m) => q.k === "wd" ? (EN.has(m) ? q.w : q.zh) : q.k === "mn" || q.k === "mc" ? q.opts[0] : q.a;
const askOf = (q, m) => q.k === "wd" ? (m === "co" ? q.ph + " " + q.pz : m === "df" ? q.df : EN.has(m) ? q.zh : q.w) : q.k === "sp" ? q.zh + (q.s ? "｜" + q.s : "") : (q.k === "mn" ? /\*(.+?)\*/.exec(q.s)[1] + "｜" : "") + q.s.replace(/\*/g, "");
const report = (all, log, today) => {
  const from = today - 6, L7 = log.filter(e => e.d >= from), map = Object.fromEntries(all.map(q => [q.id, q]));
  if (!L7.length) return "";
  const days = new Set(L7.map(e => e.d)).size, ok = L7.filter(e => e.r === "ok").length;
  const weak = stats(L7, from).filter(x => x.n >= 2 && x.ok < x.n).slice(0, 5);
  const out = ["【十分鐘複習】" + md(from) + "–" + md(today), `練習 ${days} 天，作答 ${L7.length} 題，一次答對 ${ok} 題`];
  const part = (n, f) => { const v = L7.filter(e => map[e.id]?.cat === f); return v.length ? `${n} ${v.filter(e => e.r === "ok").length}/${v.length}` : "" }, pp = [part("單字", "voc"), part("文法", "gram")].filter(Boolean);
  if (pp.length) out.push(pp.join("，"));
  if (weak.length) out.push("較弱：" + weak.map(x => `${x.g}（${x.ok}/${x.n}）`).join("、"));
  const line = e => { const q = map[e.id]; return q && `・[${e.g}] ${e.q || askOf(q, e.m)}\n　寫：${e.a || "（沒寫）"}\n　正解：${e.z || answerOf(q, e.m)}${e.c?.length ? "\n　差在：" + e.c.join("、") : ""}` };
  const last = {}; for (const e of L7) if (e.r === "no" || e.w === "claim") last[e.id] = e;
  const v = Object.values(last).reverse(), no = v.filter(e => e.w !== "claim").map(line).filter(Boolean), cl = v.filter(e => e.w === "claim").map(line).filter(Boolean);
  if (no.length) out.push("", `答錯的題目（${no.length} 題${no.length > 12 ? "，列最近 12 題" : ""}）`, ...no.slice(0, 12));
  if (cl.length) out.push("", "他覺得自己的寫法也對，請老師看", ...cl.slice(0, 6));
  return out.join("\n");
};
return {KIND, SUB, MODE, MTAG, POS, modeOf, choices, near, DONE, day, dayOf, md, grade, flat, parsePack, pick, stats, report, answerOf, askOf};
})();
