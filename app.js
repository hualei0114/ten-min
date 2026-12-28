/* 畫面。進度存在 localStorage 的 "ten-min-v1"；改版時 key 和題目 id 都不能變。 */
{
const $ = i => document.getElementById(i), KEY = "ten-min-v1";
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let S = {cards:{}, log:[], packs:[], units:[5,6,7,8,9,10,11,12,13,14], auto:1, lv:0, b6:0, sess:{}, fin:{}}, kept = true, all = [], map = {}, cur = null, view = "today", cat = "voc";
const NAME = {voc:"單字", gram:"文法"}, SIZE = {voc:20, gram:8}; /* 每天固定題數 */
try { const t = JSON.parse(localStorage.getItem(KEY)); if (t && t.cards) S = {...S, ...t}; if (!S.sess || S.sess.ids) S.sess = {} } catch { kept = false }
const save = () => { if (S.log.length > 2500) S.log = S.log.slice(-2500); try { localStorage.setItem(KEY, JSON.stringify(S)); kept = true } catch { kept = false } };
const index = () => { all = L.flat(window.ITEMS, S.packs, window.WORDS); map = Object.fromEntries(all.map(q => [q.id, q])); };
/* 聽力題拿掉了，舊紀錄改算在「單字意思」 */
const noLs = () => { for (const e of S.log) if (e.m === "ls") { e.m = "ez"; e.g = "單字意思" } for (const k in S.cards) if (S.cards[k].m === "ls") S.cards[k].m = "ez"; for (const c in S.sess) { const s = S.sess[c]; if (s?.mode === "ls") S.sess[c] = null; else for (const k in s?.modes) if (s.modes[k] === "ls") s.modes[k] = "ze" } };
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };

const copy = async (t, box) => { try { await navigator.clipboard.writeText(t); return true } catch { box.focus(); box.select(); try { return document.execCommand("copy") } catch { return false } } };

const show = v => {
  view = v; for (const x of ["today","cat","play","done","weak"]) $("v-" + x).hidden = x !== v;
  $("nav").hidden = v === "play";
  for (const b of $("nav").children) b.dataset.v === (v === "cat" ? "today" : v) ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current");
  if (v === "today") today(); if (v === "cat") catv(); if (v === "weak") weak();
  scrollTo(0, 0);
};

/* ---- 今天 ---- */
const LV = [["0","混合"],["1","A 到 A+"],["2","A++ 挑戰"]];
/* auto：照進度表每週一自動換範圍；手動點單元就停用 */
const units = () => S.auto ? L.planOf(L.day()).units : S.units, stacks = c => c === "voc" && S.auto ? L.planOf(L.day()).n : 1;
const U = u => "U" + String(u).padStart(2, "0"), uName = v => v.length === window.WORDS.length ? "全部單元" : v.length === 1 ? U(v[0]) + " " + window.WORDS.find(x => x[0] === v[0])[1] : v.length > 2 && v.at(-1) - v[0] === v.length - 1 ? U(v[0]) + "–" + U(v.at(-1)) : v.map(U).join("、");
const inRange = q => q.k === "wd" ? units().includes(q.u) : q.cat !== "gram" || q.u || (!S.lv || q.lv === S.lv) && (S.b6 || !q.b6), live = c => { const s = S.sess[c]; return s && s.i < s.ids.length ? s : null };
const today = () => {
  const t = L.day();
  ["voc","gram"].forEach(c => {
    const v = all.filter(q => q.cat === c && inRange(q)), due = v.filter(q => S.cards[q.id] && S.cards[q.id].d <= t).length, left = v.filter(q => !S.cards[q.id]).length, s = live(c);
    const n = SIZE[c], fin = S.fin[c] === t, b = $("s-" + c), e = $(c === "voc" ? "iv" : "ig");
    const m = stacks(c), did1 = m > 1 && S.vn?.[0] === t && S.vn[1]; e.textContent = fin ? m > 1 ? `今天 ${m} 疊都做完了` : "今天這疊做完了" : did1 ? `做完 ${did1} 疊，今天還有 ${m - did1} 疊` : (m > 1 ? `今天 ${m} 疊，每疊 ${n} 題` : `今天 ${n} 題`) + (!due ? "" : due > n * 2 ? "，先把舊的複習完" : left ? "，有複習也有新題" : "，都是複習"); e.classList.toggle("fin", fin);
    b.textContent = s ? s.i < s.base ? `繼續，剩 ${s.base - s.i} 題` : `繼續重做，剩 ${s.ids.length - s.i} 題` : fin ? "再做一疊" : "開始"; b.classList.toggle("go", !fin || !!s);
  });
  const pl = S.auto && L.planOf(t); $("rng").textContent = pl ? `這週範圍：${uName(pl.units)}${pl.note ? `（${pl.note}）` : ""}` : `範圍：${uName(S.units)}`;
  const did = new Set(S.log.map(e => e.d));
  $("week").innerHTML = [...Array(7)].map((_, k) => { const d = t - 6 + k; return `<span class="${did.has(d) ? "y" : ""}">${k === 6 ? "今天" : L.md(d)}</span>` }).join("");
  const wk = [...Array(7)].filter((_, k) => did.has(t - k)).length; $("wkN").textContent = wk ? `最近七天做了 ${wk} 天` : "";
  $("warn").textContent = kept ? "" : "這個瀏覽器存不了進度，請改用 Safari 或 Chrome 打開。";
};
/* opt: {mode 單字考法, kind 單字題型, sub 文法題型, tag 主題, drill 指定練習} */
const begin = (c, opt = {}) => {
  const size = opt.drill ? 8 : SIZE[c];
  const ids = L.pick(all, S.cards, size, L.day(), {...opt, kind:opt.mode ? "wd" : opt.kind, cat:c, units:units(), rev:c === "voc" && S.auto && !opt.drill && L.planOf(L.day()).rev, lv:S.lv, b6:S.b6});
  if (!ids.length) return false;
  cat = c; S.sess[c] = {ids, i:0, base:ids.length, res:{}, modes:{}, mode:opt.mode || "", drill:opt.drill ? 1 : 0, u:units().join()}; save(); show("play"); ask(); return true;
};
for (const c of ["voc","gram"]) {
  $("s-" + c).onclick = () => { if (live(c)) { cat = c; show("play"); ask() } else begin(c) };
  $("c-" + c).onclick = () => { cat = c; show("cat") };
}
$("again").onclick = () => begin(cat);
$("other").onclick = () => { const c = cat === "voc" ? "gram" : "voc"; if (S.fin[c] === L.day() && !live(c)) return show("today"); if (live(c)) { cat = c; show("play"); ask() } else begin(c) };
$("quit").onclick = $("catBack").onclick = () => show("today");

/* ---- 單字範圍、文法選題型 ---- */
const TYPES = [["h","看前後文選答案"],["g","每次句子都不同"],["s","四句挑一句"]];
const cntOf = v => cat === "voc" ? `每天 ${SIZE.voc} 題，目前範圍 ${v.filter(q => q.k === "wd").length} 個單字` : `全部四選一，目前範圍有 ${v.filter(q => !q.gen).length} 題情境題，加上 ${v.filter(q => q.gen).length} 組會換句子的題目`;
const catv = () => {
  const v = all.filter(q => q.cat === cat && inRange(q));
  $("catT").textContent = cat === "voc" ? "單字範圍" : "文法"; $("catN").textContent = cntOf(v);
  $("kinds").hidden = cat === "voc"; $("kinds").innerHTML = TYPES.map(([b, d]) => `<button data-s="${b}">${L.SUB[b]}<small>${d}</small></button>`).join("");
  $("unitBox").hidden = cat !== "voc"; $("topicBox").hidden = cat !== "gram";
  $("units").innerHTML = window.WORDS.map(([u, n]) => `<button data-u="${u}" aria-pressed="${units().includes(u)}">${U(u)} ${esc(n)}</button>`).join("");
  autoTx();
  $("lvBox").hidden = cat !== "gram"; $("b6").setAttribute("aria-pressed", !!S.b6);
  $("lv").innerHTML = LV.map(([k, n]) => `<button data-f="${k}" aria-pressed="${S.lv === +k}">${n}</button>`).join("");
  const gr = [...new Set(window.TOPICS.map(t => t[1]))];
  $("topics").innerHTML = gr.map(y => `<h3>${y}</h3><div class="chips">${window.TOPICS.filter(t => t[1] === y && v.some(q => q.tag === t[0])).map(([g]) => `<button data-g="${esc(g)}">${esc(g)}</button>`).join("")}</div>`).join("");
};
$("kinds").onclick = e => { const d = e.target.closest("button")?.dataset; if (d?.s) begin("gram", {sub:d.s, drill:1}) };
$("topics").onclick = e => { const g = e.target.dataset?.g; if (g) begin("gram", {tag:g, drill:1}) };
const autoTx = () => {
  const p = L.planOf(L.day()); $("auto").setAttribute("aria-pressed", !!S.auto);
  $("autoT").textContent = S.auto ? `這週 ${uName(p.units)}${p.n > 1 ? `，每天 ${p.n} 疊` : ""}。${p.next ? `${L.md(p.next.d)}（一）換成 ${uName(p.next.units)}。` : "一直到會考。"}` : "已改成手動，範圍不會自己換。點上面的按鈕就能恢復。";
};
const newRange = () => { if (S.sess.voc?.i === 0) S.sess.voc = null; save(); catv() };
$("auto").onclick = () => { if (S.auto) { S.units = [...units()]; S.auto = 0 } else S.auto = 1; newRange() };
$("units").onclick = e => { const u = +e.target.dataset?.u; if (!u) return; const now = units(), has = now.includes(u); if (has && now.length === 1) return; S.units = has ? now.filter(x => x !== u) : [...now, u].sort((a, b) => a - b); S.auto = 0; newRange() };
$("lv").onclick = e => { const f = e.target.dataset?.f; if (f) { S.lv = +f; S.sess.gram = null; save(); catv() } };
$("b6").onclick = () => { S.b6 = S.b6 ? 0 : 1; S.sess.gram = null; save(); catv() };

/* ---- 作答 ---- */
const inp = (id, ph, tag = "input") => `<${tag} class="field" id="${id}" lang="en" placeholder="${ph}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"${tag === "input" ? ' enterkeyhint="done"' : ""}></${tag}>`.replace("></input>", ">");
const blank = s => esc(s).replace(/___/g, "<u>&nbsp;</u>").replace(/ B: /, "<br>B: ");
const ask = () => {
  const s = S.sess[cat]; const base = id => id.split("#")[0]; while (s.i < s.ids.length && !map[base(s.ids[s.i])]) s.ids.splice(s.i, 1);
  if (s.i >= s.ids.length) return finish();
  let q = map[base(s.ids[s.i])]; const re = s.i >= s.base; if (q.gen) q = {...q, ...window.GEN.make(q.id), key:s.ids[s.i]};
  let m = ""; if (q.k === "wd") { m = s.modes[q.id] ||= s.mode || L.modeOf(S.cards[q.id], q); if ((m === "tl" && !/^[A-Za-z]{3,}$/.test(q.w)) || (m === "co" && !q.ph) || (m === "df" && !q.df)) m = s.modes[q.id] = "ze"; }
  cur = {q, re, m, sel:null, tries:0, order:[], opts:null};
  $("prog").style.width = 100 * (re ? (s.i - s.base) / (s.ids.length - s.base) : s.i / s.base) + "%"; $("cnt").textContent = re ? `重做 ${s.i - s.base + 1}/${s.ids.length - s.base}` : `${s.i + 1}/${s.base}`;
  const opt = (list, cls = "", en) => `<div class="opts ${cls}">${list.map((o, i) => `<button data-o="${i}"${en ? ' lang="en"' : ""}>${esc(o)}</button>`).join("")}</div>`;
  const label = (q.k === "wd" ? L.MODE[m] : q.sub ? L.SUB[q.sub] : L.KIND[q.k]) + (re ? "，剛才錯的再來一次" : ""), tl = `<p class="kind"><span>${label}</span><span>${q.k === "wd" ? L.POS[q.pos] : ""}</span></p>`;
  const small = x => `<div class="facec">${tl}${x}</div>`, big = x => `<div class="facec big">${tl}<div class="mid">${x}</div></div>`;
  let h = "";
  if (q.k === "wd" && m !== "tl" && m !== "ty") {
    const c = shuffle(L.choices(q, all, window.SAME_SOUND)), en = m === "ze" || m === "co" || m === "df"; cur.opts = c.map(x => [en ? x.w : x.zh, x.id === q.id ? 0 : 1, en ? x.zh : x.w]);
    h = big(m === "ez" ? `<p class="w" lang="en">${esc(q.w)}</p>` : m === "co" ? `<p class="w" lang="en" style="font-size:26px">${blank(q.ph)}</p><p class="sub" style="font-size:18px">${esc(q.pz)}</p>` : m === "df" ? `<p class="ask" lang="en" style="text-align:center">${esc(q.df)}</p>` : `<p class="w zh r">${esc(q.zh)}</p>`) + opt(cur.opts.map(o => o[0]), "", en);
  } else if (q.k === "wd" && m === "tl") {
    const w = q.w; cur.pool = shuffle([...w.slice(1)]); if (cur.pool.join("") === w.slice(1)) cur.pool.reverse(); cur.pool = cur.pool.map(x => [x, 0]);
    h = big(`<p class="w zh r">${esc(q.zh)}</p><div class="slots" id="slots" lang="en"></div>`) + `<div class="toks ltr" id="ltr" lang="en"></div>`;
  } else if (q.k === "wd" || q.k === "sp") {
    const w = q.w || q.a; h = big(`<p class="w zh r">${esc(q.zh)}</p>${q.s ? `<p class="ask" lang="en" style="font-size:18px;text-align:center">${blank(q.s)}</p>` : q.ph ? `<p class="ask" lang="en" style="font-size:18px;text-align:center">${blank(q.ph)}</p><p class="sub">${esc(q.pz)}</p>` : ""}<p class="sub" lang="en">${esc(w[0])}＿＿＿${esc(w.at(-1))}</p>`) + inp("ans", "拼出整個字");
  } else if (q.k === "mn" || q.k === "mc") {
    cur.opts = shuffle(q.opts.map((o, n) => [o, n]));
    h = small(`<p class="ask" lang="en">${q.k === "mn" ? esc(q.s).replace(/\*(.+?)\*/, "<mark>$1</mark>") : blank(q.s)}</p>${q.k === "mn" ? '<p class="sub">標起來的字，在這句是什麼意思？</p>' : ""}`) + opt(cur.opts.map(o => o[0]), q.k === "mc" ? "l" : "", q.k === "mc");
  }
  h += `<div id="fb"></div><div class="row${cur.opts || m === "tl" ? "" : " typing"}" id="act"><button id="guess" class="flat">不會，看答案</button>${cur.opts || m === "tl" ? "" : '<button class="go" id="ok">送出</button>'}</div>`;
  $("q").innerHTML = h; scrollTo(0, 0);
  if (m === "tl") drawTl();
  if ($("ok")) $("ok").onclick = check; $("guess").onclick = () => { cur.gaveUp = true; check() };
  const a = $("ans"); if (a) { a.onkeydown = e => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); ($("next") || $("ok"))?.click() } } }
};
const drawTl = () => { const n = cur.q.w.length; $("slots").innerHTML = [...Array(n)].map((_, i) => `<span>${i ? esc(cur.order[i - 1] == null ? "\u00a0" : cur.pool[cur.order[i - 1]][0]) : esc(cur.q.w[0])}</span>`).join(""); $("ltr").innerHTML = cur.pool.map(([x, u], i) => `<button data-l="${i}"${u ? ' style="visibility:hidden"' : ""}>${esc(x)}</button>`).join("") + (cur.order.length ? '<button data-del="1" style="width:auto;padding:0 14px;font-size:16px" lang="zh-Hant">退回</button>' : "") };
$("q").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b || cur?.over) return; const d = b.dataset;
  if (d.o != null) { cur.sel = +d.o; return check() }
  if (d.l != null) { cur.pool[+d.l][1] = 1; cur.order.push(+d.l); drawTl(); if (cur.order.length === cur.pool.length) check(); return }
  if (d.del) { cur.pool[cur.order.pop()][1] = 0; return drawTl() }
});
const nudge = t => { $("fb").innerHTML = `<div class="fb hint"><p>${t}</p></div>` };

const check = () => {
  const q = cur.q, up = cur.gaveUp; let ok = false, wrote = "", body = "";
  if (q.k === "wd" && cur.m !== "ty") {
    if (cur.m === "tl") {
      wrote = q.w[0] + cur.order.map(i => cur.pool[i][0]).join(""); ok = !up && wrote === q.w; if (up) wrote = "";
      if (!ok && !up && cur.tries++ === 0) return nudge("順序還不對。按「退回」調整看看。");
      document.querySelectorAll("#slots span").forEach((x, i) => { x.textContent = q.w[i]; if (!up && wrote[i] !== q.w[i]) x.style.color = "var(--red)" }); $("ltr").hidden = true;
      body = ok || up ? "" : `<p>你拼：<s lang="en">${esc(wrote)}</s></p>`;
    } else {
      ok = !up && cur.opts[cur.sel][1] === 0; wrote = up ? "" : cur.opts[cur.sel][0];
      document.querySelectorAll(".opts button").forEach((b, i) => { const o = cur.opts[i]; b.disabled = true; if (!o[1]) b.classList.add("good"); else if (i === cur.sel) b.classList.add("bad"); if (!ok) b.insertAdjacentHTML("beforeend", `<small>${esc(o[2])}</small>`) });
    }
    body += `<p><b lang="en">${esc(q.w)}</b>　${esc(q.zh)}${q.more ? `；也可當${esc(q.more)}` : ""}</p>${q.phr ? `<p><span lang="en">${esc(q.phr)}</span>　${esc(q.pz)}</p>` : ""}${q.s ? `<p lang="en">${esc(q.s.replace("___", q.w))}</p>` : ""}`;
  } else if (q.k === "mn" || q.k === "mc") {
    const n = cur.sel == null ? -1 : cur.opts[cur.sel][1]; ok = !up && n === 0; wrote = up ? "" : q.opts[n];
    document.querySelectorAll(".opts button").forEach((b, i) => { const m = cur.opts[i][1]; b.disabled = true; if (m === 0) b.classList.add("good"); else if (!up && m === n) b.classList.add("bad"); if (q.whys) b.insertAdjacentHTML("beforeend", `<small lang="zh-Hant">${esc(q.whys[m])}</small>`) });
    body = q.why ? `<p>${esc(q.why)}</p>` : "";
  } else {
    const right = q.w || q.a;
    wrote = up ? "" : $("ans").value.trim(); if (!wrote && !up) return nudge("先把字打出來。");
    ok = wrote.toLowerCase().replace(/\s+/g, " ") === right.toLowerCase();
    body = `<p>${ok ? "" : "正解是 "}<b lang="en">${esc(right)}</b></p>${q.why ? `<p>${esc(q.why)}</p>` : ""}`;
  }
  cur.over = true; const at = Date.now(), second = cur.tries > 1 || (cur.tries === 1 && ok);
  document.querySelectorAll("#q .field").forEach(x => x.disabled = true);
  $("fb").innerHTML = `<div class="fb ${ok ? "" : "no"}" role="status"><p><b>${ok ? second ? "自己改對了" : "答對了" : up ? "看一下答案" : "這題再記一次"}</b></p>${body}</div>`;
  const acts = [];
  const done = (r, w) => { settle(r, wrote, w); const s = S.sess[cat]; s.i++; if (!s.drill && s.i === s.base) { const t = L.day(); if (cat === "voc") S.vn = [t, (S.vn?.[0] === t ? S.vn[1] : 0) + 1]; if (cat !== "voc" || S.vn[1] >= stacks(cat)) S.fin[cat] = t } save(); ask() };
  if (ok) { if (!second && !cur.re) acts.push(["g", "其實是猜的", () => done("half", "guess")]); acts.push(["next", "下一題", () => done(second ? "half" : "ok", second ? "second" : "")]) }
  else { acts.push(["next", "下一題", () => done("no", "")]) }
  $("act").classList.remove("typing"); $("act").innerHTML = acts.map(([id, t]) => `<button id="${id}" class="${id === "next" ? "go" : ""}">${t}</button>`).join("");
  for (const [id, , f] of acts) $(id).onclick = () => { if (Date.now() - at > 350) f() }; /* 按鈕位置固定了，擋掉連點，免得解析一閃而過 */
  $("next").focus({preventScroll:true}); $("fb").firstElementChild.scrollIntoView({block:"nearest"});
};
const settle = (r, a, w) => {
  const {q, re, m} = cur, s = S.sess[cat], key = q.key || q.id, z = L.answerOf(q, m);
  if (re) return; /* 同一回的重做不算進排程，只是再練一次 */
  S.cards[q.id] = L.grade(S.cards[q.id], r, L.day()); if (m) S.cards[q.id].m = m;
  S.log.push({d:L.day(), id:q.id, g:m ? L.MTAG[m] : q.tag, r, ...(m ? {m} : {}), a:String(a).slice(0, 200), ...(w ? {w} : {}), ...(q.gen ? {q:L.askOf(q), z} : {})});
  s.res[key] = r; if (q.gen) (s.txt ||= {})[key] = [L.askOf(q), z]; if (r === "no" && s.ids.length - s.base < 5) s.ids.push(key); /* 當場最多重做 5 題，其他明天再考 */
};
const finish = () => {
  const s = S.sess[cat], v = Object.entries(s.res), ok = v.filter(x => x[1] === "ok").length, no = v.filter(x => x[1] === "no").map(x => { const q = map[x[0].split("#")[0]], t = s.txt?.[x[0]]; return q && {...q, t} }).filter(Boolean), o = cat === "voc" ? "gram" : "voc";
  const od = S.fin[o] === L.day() && !live(o), all2 = od && S.fin[cat] === L.day(); $("dT").textContent = s.drill ? "這組練習做完了" : all2 ? "今天的單字和文法都做完了" : `${NAME[cat]}做完了`; $("dNum").innerHTML = `${ok}<small> / ${v.length} 題一次答對</small>`;
  $("dMsg").textContent = no.length ? "這些明天會再出現：" : "這疊沒有需要重做的，隔幾天會再抽考。"; if (cat === "voc" && !s.drill && S.fin.voc !== L.day()) $("dT").textContent = `單字做完 ${S.vn[1]} 疊，今天還有 ${stacks("voc") - S.vn[1]} 疊`;
  $("dList").innerHTML = no.map(q => `<li>${q.k === "wd" ? `<b lang="en">${esc(q.w)}</b><br>${esc(q.zh)}` : `${esc(q.t ? q.t[0] : L.askOf(q))}<br><b lang="en">${esc(q.t ? q.t[1] : L.answerOf(q))}</b><br><small>${esc(q.tag)}</small>`}</li>`).join("");
  $("other").textContent = od ? "回首頁" : `接著做${NAME[o]}`; $("again").textContent = `再做一疊${NAME[cat]}`;
  S.sess[cat] = null; save(); show("done");
};
$("toRep").onclick = async () => { show("weak"); await doCopy() };

/* ---- 弱點 ---- */
const weak = () => {
  const G = {voc:["單字意思","單字拼字","單字用法","多義字"], gram:window.TOPICS.map(t => t[0]).filter(t => all.some(q => q.tag === t && inRange(q)))};
  const t = L.day(), st = L.stats(S.log, t - 27), by = Object.fromEntries(st.map(x => [x.g, x])), top = st.find(x => (G.voc.includes(x.g) || G.gram.includes(x.g)) && x.n >= 3 && x.ok / x.n < .8);
  $("wkT").textContent = top ? `最需要練「${top.g}」` : st.filter(x => x.n >= 3).length > 4 ? "目前沒有明顯的弱點" : "再做幾疊就看得出弱點";
  for (const c in G) $("wk-" + c).innerHTML = G[c].map(g => by[g] || {g, n:0, ok:0}).sort((a, b) => !a.n - !b.n || a.ok / a.n - b.ok / b.n || 0).map(x => `<button class="wk ${x.n >= 3 && x.ok / x.n < .7 ? "low" : ""}" data-c="${c}" data-g="${esc(x.g)}"><span><b>${esc(x.g)}</b><small class="mute">${x.n ? `${x.ok}/${x.n}` : "還沒做過"}</small></span><div><i style="width:${x.n ? 100 * x.ok / x.n : 0}%"></i></div></button>`).join("");
  $("repBox").value = L.report(all, S.log, t) || "這七天還沒有練習紀錄。";
};
const FORCE = {"單字意思":"ez","單字拼字":"tl","單字用法":"co"};
$("v-weak").addEventListener("click", e => { const b = e.target.closest(".wk"); if (!b) return; const {c, g} = b.dataset, m = FORCE[g]; begin(c, m ? {mode:m, drill:1} : {tag:g, drill:1}) });
const doCopy = async () => { const y = await copy($("repBox").value, $("repBox")); $("copyRep").textContent = y ? "已複製，去 LINE 貼上" : "請長按上面的文字複製"; setTimeout(() => $("copyRep").textContent = "複製回報", 4000) };
$("copyRep").onclick = doCopy;

$("nav").onclick = e => { const v = e.target.dataset?.v; if (v) { try { history.replaceState(null, "", "#" + v) } catch {} show(v) } };
addEventListener("hashchange", () => { const h = location.hash.slice(1); if (["today","weak"].includes(h) && h !== view) show(h) });

index(); noLs();
if (S.sess.voc?.i === 0 && S.sess.voc.u !== units().join()) S.sess.voc = null; /* 還沒開始做就換週了，重新出題 */
for (const c in S.sess) { const x = S.sess[c]; if (!x) continue; const ok = id => map[id.split("#")[0]], n = k => x.ids.slice(0, k).filter(ok).length, i = n(x.i), base = n(x.base); x.ids = x.ids.filter(ok); x.i = i; x.base = base; if (i >= x.ids.length) S.sess[c] = null } /* 題庫拿掉的題目，從做到一半的那疊抽掉 */
const start = d => {
  const h = location.hash.slice(1), v = d?.v || (h === "weak" ? h : "today");
  if (d?.c) cat = d.c;
  if (v === "play" && live(cat)) { show("play"); ask(); if (d.t && $("ans")) { $("ans").value = d.t } } else show(v === "done" || v === "play" ? "today" : v);
};
window.claude?.hot?.snapshot(() => ({v:view, c:cat, t:cur?.q.k === "tr" && !cur.over ? $("ans")?.value || "" : ""}));
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
