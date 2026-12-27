/* 會換句子的文法選擇題：每次換主詞、動詞、情境。全部四選一，程度 A 到 A++。
   mc(題目, 正解, 說明, [[錯誤選項, 說明]×3])。add(id, 主題, 難度 1|2, 函式, 第六冊)。id 不能改。 */
window.TOPICS = [
["be 動詞與一般動詞","國一"],["名詞、數量與冠詞","國一"],["代名詞","國一"],["There is 與介系詞","國一"],["進行式與疑問詞","國一"],
["過去式與未來式","國二"],["比較","國二"],["助動詞","國二"],["連接詞與條件句","國二"],["特殊動詞","國二"],
["現在完成式","國三"],["被動語態","國三"],["不定詞與動名詞","國三"],["關係代名詞","國三"],["間接問句","國三"],["附加問句與附和","國三"],["too…to 與 so…that","國三"],
["句子結構","綜合"]];
window.GEN = (() => {
let R = Math.random;
const n = k => Math.floor(R() * k), p = a => a[n(a.length)], C = s => s[0].toUpperCase() + s.slice(1);
const some = (a, k) => { a = [...a]; const o = []; while (o.length < k) o.push(a.splice(n(a.length), 1)[0]); return o };
const mc = (s, r, why, w) => ({k:"mc", s, opts:[r, ...w.map(x => x[0])], whys:[why, ...w.map(x => x[1])]});
/* 從固定四個選項裡挑正解，其他三個附自己的說明 */
const from = (s, r, map) => mc(s, r, map[r], Object.keys(map).filter(k => k !== r).map(k => [k, map[k]]));
/* 主詞：英文, 主格, 受格, 所有格 */
const S = [["Amy","she","her","her"],["Kevin","he","him","his"],["my brother","he","him","his"],["my aunt","she","her","her"],["Mr. Lin","he","him","his"],["Linda","she","her","her"],["my grandpa","he","him","his"],["my sister","she","her","her"],["my cousin Jack","he","him","his"]];
/* 問別人的事時用的主詞，不會出現「你知道我妹妹住哪裡嗎」這種怪句子 */
const Q = [["Amy","she","her","her"],["Kevin","he","him","his"],["Linda","she","her","her"],["Mr. Lin","he","him","his"],["Ms. Wang","she","her","her"],["Ben","he","him","his"],["Helen","she","her","her"],["the new teacher","she","her","her"]];
/* 動作：原形, 三單, 過去, p.p., V-ing, 受詞 */
const A = [["walk","walks","walked","walked","walking","the dog"],["clean","cleans","cleaned","cleaned","cleaning","the kitchen"],["wash","washes","washed","washed","washing","the car"],["feed","feeds","fed","fed","feeding","the cats"],["water","waters","watered","watered","watering","the flowers"],["make","makes","made","made","making","dinner"],["sweep","sweeps","swept","swept","sweeping","the floor"],["practice","practices","practiced","practiced","practicing","the piano"],["write","writes","wrote","written","writing","the report"],["fix","fixes","fixed","fixed","fixing","the bike"],["do","does","did","done","doing","the dishes"]];
const T = {}, add = (id, tag, lv, f, b6) => T[id] = {tag, lv, f, b6:b6 ? 1 : 0};
let g;

g = "be 動詞與一般動詞";
add("k-be1", g, 1, () => {
  const [s, one, why] = p([["The woman who teaches these children",1,"the woman"],["One of the boys on the basketball team",1,"one"],["The girl with three big dogs",1,"the girl"],["The students in Ms. Lin's class",0,"the students"],["Each of the students in our class",1,"each"],["The boys who live next to my uncle",0,"the boys"],["Everyone except my two brothers",1,"everyone"],["The man selling flowers at the market",1,"the man"],["The two girls sitting behind Kevin",0,"the two girls"]]);
  const [a, b, c, w] = p([["likes","like","liking","this song very much"],["has","have","having","to get up early tomorrow"],["knows","know","knowing","how to cook this dish"],["takes","take","taking","the bus to work every morning"],["wants","want","wanting","to visit Japan this summer"]].filter(x => one || x[3][0] !== "t" || !x[3].includes("work")));
  return mc(`${s} ___ ${w}.`, one ? a : b, `主詞是 ${why}，${one ? "單數，動詞加 s" : "複數，動詞不加 s"}；中間那一段只是修飾語。`, [[one ? b : a, `不要看離動詞最近的名詞，主詞是 ${why}。`], [c, "句子會沒有主要動詞。"], ["is " + b, "be 動詞和原形動詞不能放在一起。"]]);
});
add("k-be2", g, 2, () => {
  const s = p(["Taking care of three little children","Reading books before bed","Playing sports with your friends","Learning about other countries","Growing vegetables with my grandparents","Helping people in need"]);
  const kid = s.startsWith("Taking");
  const [a, b, c, w] = p([["makes","make","making","me feel happy"],["takes","take","taking","a lot of time"],["is","are","being","more interesting than watching TV"],["needs","need","needing","a lot of time"]].filter(x => !kid || x[3] === "a lot of time"));
  return mc(`${s} ___ ${w}.`, a, "動名詞當主詞是「一件事」，動詞用單數。", [[b, "主詞是整件事，不是最後那個複數名詞。"], [c, "句子會沒有主要動詞。"], ["to " + (b === "are" ? "be" : b), "句子會沒有主要動詞。"]]);
});
add("k-be3", g, 2, () => {
  const [x, y, z] = p([["The number of","is","數目是單數"],["A number of","are","「許多」，後面當複數"]]), [t, w] = p([["visitors to this town","growing every year"],["students in our school","getting smaller every year"],["foreign workers here","growing every year"]]);
  return x[0] === "T" ? mc(`The number of ${t} ___ ${w}.`, "is", "The number of …：主詞是「數目」，單數。", [["are", "主詞是 the number，不是後面的複數名詞。"], ["have", "後面是 V-ing，用 be 動詞。"], ["being", "句子會沒有主要動詞。"]])
  : mc(`A number of ${t} ___ waiting for the bus now.`, "are", "A number of …：「許多」，後面當複數。", [["is", "a number of 是「許多」，不是「數目」。"], ["have", "後面是 V-ing，用 be 動詞。"], ["being", "句子會沒有主要動詞。"]]);
});

g = "名詞、數量與冠詞";
add("k-no1", g, 1, () => {
  const [w, cnt] = p([["milk",0],["juice",0],["rice",0],["sugar",0],["eggs",1],["tomatoes",1],["oranges",1],["cookies",1]]), yes = R() < .5, d = p(["today","this afternoon","right now"]);
  const r = cnt ? (yes ? "a few" : "few") : (yes ? "a little" : "little");
  const M = {"a few":"接可數名詞，「還有一些」。", few:"接可數名詞，「幾乎沒有」。", "a little":"接不可數名詞，「還有一些」。", little:"接不可數名詞，「幾乎沒有」。"};
  const m = {...M}; m[r] = `${w} ${cnt ? "可數" : "不可數"}，而且後半句${yes ? "不用去買，表示還有一些" : "得去買，表示幾乎沒有了"}。`;
  return from(`There ${cnt ? "are" : "is"} ___ ${w} left at home, so we ${yes ? "don't need to" : "have to"} go to the supermarket ${d}.`, r, m);
});
add("k-no2", g, 2, () => {
  const [s, r, why] = p([
    ["It rained only twice this month, so we had ___ rain than last month.","less","rain 不可數，只下兩次表示比較少。"],
    ["It rained almost every day this month. We had ___ rain than last month.","more","幾乎每天下，表示比較多。"],
    ["We had five typhoons last year, but only two this year. There were ___ typhoons this year.","fewer","typhoons 可數，兩個比五個少。"],
    ["Two students were sick today, so there were ___ students in class than yesterday.","fewer","students 可數，有人請假就比較少。"],
    ["Dad found a new job near our home, so he spends ___ time on the train now.","less","time 不可數，離家近就花比較少時間。"],
    ["The doctor told me to drink ___ coffee because I couldn't sleep at night.","less","coffee 不可數，睡不著要少喝。"],
    ["Many people buy things online now, so there are ___ customers in this store than before.","fewer","customers 可數，大家改網購，客人比較少。"],
    ["I walk to school now, so I get ___ exercise than before.","more","走路上學，運動量比較多。"],
    ["My new house has two bedrooms, and the old one had four. It has ___ rooms than the old one.","fewer","rooms 可數，兩間比四間少。"]]);
  return from(s, r, {fewer:"fewer 接可數名詞，表示比較少。", less:"less 接不可數名詞，表示比較少。", more:"more 表示比較多。", many:"有比較的意思，要用比較級。", [r]:why});
});
add("k-no3", g, 1, () => {
  const un = p(["advice","information","homework","news","help","money"]), [w, x] = {advice:["The teacher gave us","before the exam"],information:["We found","on the Internet"],homework:["Our math teacher gave us","yesterday"],news:["Grandpa told us","about his old friend"],help:["We got","from our neighbors"],money:["She saved","for the trip"]}[un];
  return mc(`${w} ___ ${x}.`, `a lot of ${un}`, `${un} 不可數，a lot of 可以接不可數名詞。`, [[`many ${un}`, "many 接可數名詞複數。"], un === "news" ? ["many new", "new 是形容詞，後面缺名詞。"] : [`a lot of ${un}s`, `${un} 不可數，不加 s。`], [`a few ${un}`, "a few 接可數名詞複數。"]]);
});

g = "代名詞";
const JOBS = ["a nurse","a cook","a teacher","a dentist","a lawyer","a singer"];
add("k-pr1", g, 1, () => {
  const [a, b, c] = some(JOBS, 3), f = p(["sisters","brothers","uncles","aunts","cousins"]), k = 2 + n(3);
  if (k === 2) return mc(`I have two ${f}. One is ${a}, and ___ ${b}.`, "the other is", "只有兩個，剩下的那一個用 the other。", [["another is", "another 用在還有不只一個可以選。"], ["the others are", "只剩一個人，不用複數。"], ["other is", "前面要有 the。"]]);
  if (k === 3) return mc(`I have three ${f}. One is ${a}, ___ is ${b}, and ___ is ${c}.`, "another; the other", "三個：第二個用 another，最後一個用 the other。", [["the other; another", "順序相反，最後一個才用 the other。"], ["another; other", "最後一個是指定的，前面要有 the。"], ["other; the others", "other 不能單獨用；最後只剩一個，不用複數。"]]);
  return mc(`I have five ${f === "uncles" || f === "aunts" ? "cousins" : f}. One is ${a}, and ___ still students.`, "the others are", "五個扣掉一個，剩下「全部」用 the others。", [["the other is", "剩下四個人，不是一個。"], ["another is", "another 是單數，students 是複數。"], ["others are", "others 是「其他的一些」，這裡指剩下全部，要有 the。"]]);
});
add("k-pr2", g, 1, () => {
  const [w, pl, adj] = p([["weather",0,"nicer"],["air",0,"cleaner"],["food",0,"cheaper"],["water",0,"cleaner"],["streets",1,"wider"],["buildings",1,"taller"],["shops",1,"bigger"],["parks",1,"bigger"]]), [a, b] = some(["Taipei","Tainan","Hualien","Taichung","Kaohsiung","Taitung"], 2);
  return mc(`I think the ${w} in ${a} ${pl ? "are" : "is"} ${adj} than ___ in ${b}.`, pl ? "those" : "that", `${pl ? "those 代替複數" : "that 代替不可數"}的 the ${w}，後面可以接 in ${b}。`, [[pl ? "that" : "those", `the ${w} ${pl ? "是複數" : "不可數，當單數"}。`], [pl ? "them" : "it", "後面有 in … 修飾，不能用一般代名詞。"], [pl ? "one" : "one", pl ? "one 是單數。" : `${w} 不可數，不能用 one。`]]);
});
add("k-pr3", g, 2, () => {
  const [v, y, no] = p([["drive","we often go on trips by car","we always take the bus"],["swim","we go to the beach every summer","we never go into the sea"],["cook","we seldom eat out","we eat out almost every day"],["speak English","they had no trouble in Canada","I had to talk to people for them in Canada"],["play chess","we play it every weekend","I play it with my neighbor"]]);
  const [q, two] = p([["my parents",1],["my two uncles",1],["my three sisters",0],["my four cousins",0]]), pos = R() < .5;
  const r = two ? (pos ? "Both" : "Neither") : (pos ? "All" : "None");
  return from(`___ of ${q} can ${v}, so ${pos ? y : no}.`, r, {Both:"「兩個都」。", Neither:"「兩個都不」。", All:"「三個以上全部」。", None:"「三個以上都不」。", [r]:`${two ? "兩個人" : "三個人以上"}，後半句表示${pos ? "都會" : "都不會"}，用 ${r.toLowerCase()}。`});
});
add("k-pr4", g, 1, () => {
  const [a, b] = some(S.filter(x => x[0] !== "my grandpa"), 2), [t, r] = p([["phone","broke"],["umbrella","broke"],["bike","broke"],["watch","broke"]]);
  return mc(`${C(a[0])}'s ${t} ${r} yesterday, so ${b[0]} let ${a[2]} use ___.`, b[1] === "he" ? "his" : "hers", `用的是 ${b[0]} 的 ${t}：${b[1] === "he" ? "his" : "hers"} ＝ ${b[3]} ${t}。`, [[b[1], "主格不能當受詞。"], [b[1] === "he" ? "him" : "her", b[1] === "he" ? "變成使用「他」這個人。" : "her 後面要接名詞。"], [b[1] === "he" ? "himself" : "herself", "借出去的是東西，不是自己。"]]);
});
add("k-pr5", g, 2, () => {
  const [q, r, why, ...w] = p([
    ["Tom gave Ben his old bike because Ben didn't have one. What does \"one\" mean?","A bike","one 代替同類的任何一個：a bike。",["Tom's old bike","one 是「任何一台」，不是指定 Tom 那台。"],["A friend","句子說的是腳踏車。"],["Ben","Ben 是主詞，不是他沒有的東西。"]],
    ["The bags in the first shop are nicer than those in the second one. What does \"the second one\" mean?","The second shop","in the first shop 對 in the second one，比的是店。",["The second bag","those 才是指包包。"],["The second floor","句子沒有提到樓層。"],["The second day","句子沒有提到日期。"]],
    ["Amy called her sister because she was sick and needed Amy's help. Who was sick?","Amy's sister","需要 Amy 幫忙的人是她妹妹。",["Amy","Amy 是去幫忙的人。"],["Amy and her sister","she 是單數。"],["Amy's mother","句子沒有提到媽媽。"]],
    ["Plastic bags are cheap, but they are bad for the sea. That is why many shops stopped giving them away. What does \"them\" mean?","Plastic bags","店家不再免費送的是塑膠袋。",["Shops","shops 是主詞，不會送掉自己。"],["Fish in the sea","句子沒有提到魚。"],["Customers","顧客不能被送出去。"]],
    ["Lisa put the cake on the plate and washed it after everyone finished eating. What did Lisa wash?","The plate","吃完以後要洗的是盤子。",["The cake","蛋糕已經吃完了，也不會拿去洗。"],["Her hands","句子沒有提到手。"],["The table","句子沒有提到桌子。"]],
    ["Jack wanted to visit his uncle, but he was in Japan at that time, so Jack went to his house a week later. Who was in Japan?","Jack's uncle","因為叔叔不在，Jack 才晚一週再去。",["Jack","人不在家的是被拜訪的人。"],["Jack's father","句子沒有提到爸爸。"],["Jack and his uncle","he 是單數。"]],
    ["Kevin's dad bought him a watch, but it was too big for him, so he gave it to his brother. Who has the watch now?","Kevin's brother","Kevin 戴太大，送給弟弟。",["Kevin","他已經把錶送出去了。"],["Kevin's dad","爸爸是買錶的人。"],["Kevin's uncle","句子沒有提到叔叔。"]],
    ["Some students take the bus to school. Others walk because they live nearby. What does \"they\" mean?","The students who walk","住附近所以走路的人。",["The students who take the bus","搭車的人不住附近。"],["All of the students","只有走路的那一群。"],["The bus drivers","句子沒有提到司機。"]],
    ["Linda has a cat and a dog. The cat sleeps all day, but the other likes to run in the yard. What does \"the other\" mean?","The dog","兩個裡面剩下的那一個：狗。",["The cat","貓整天在睡覺。"],["Another cat","她只有一隻貓。"],["The yard","院子不會跑。"]]]);
  return mc(q, r, why, w);
});

g = "There is 與介系詞";
add("k-th1", g, 2, () => {
  const d = p(["Friday","five o'clock","next Monday","the end of this month","noon"]), by = R() < .5;
  const s = by ? p(["Please return these library books","You have to hand in the report","We must finish the work","Please pay the bill"]) : p(["The shop will stay closed","I'll be staying at my aunt's house","The meeting room will stay open","My uncle will stay with us"]);
  return from(`${s} ___ ${d}.`, by ? "by" : "until", {by:"by 是「最晚在…之前完成」，用在一次就做完的事。", until:"until 是「一直持續到」，用在持續的狀態。", since:"since 接過去的起點，說的卻是未來。", during:"during 接一段期間，不接時間點。", [by ? "by" : "until"]:by ? "一次就做完、有最後期限：by。" : "這個狀態一直持續到那時候：until。"});
});
add("k-th2", g, 1, () => {
  const [s, r, why, w] = p([
    ["Our town is famous ___ its hot springs.","for","be famous for：因…有名。"],["This soup is full ___ vegetables.","of","be full of：充滿。"],["My grandma is good ___ telling stories.","at","be good at：擅長。"],["Eating too much sugar is bad ___ your teeth.","for","be bad for：對…有害。"],["Are you interested ___ joining our club?","in","be interested in：對…有興趣。"],["The students were excited ___ the school trip.","about","be excited about：對…感到興奮。"],["I'm worried ___ my math test tomorrow.","about","be worried about：擔心。"],["My brother is afraid ___ dogs.","of","be afraid of：害怕。"],["The top of the mountain was covered ___ snow.","with","be covered with：被…覆蓋。"],["Thank you ___ coming to my party.","for","thank 人 for：為了…道謝。"],["Your bag is different ___ mine.","from","be different from：和…不同。"],["Please help me ___ my homework.","with","help 人 with 事。"],["Mom is proud ___ my sister.","of","be proud of：以…為榮。"],["We are looking ___ the lost dog now.","for","look for：尋找。"]]);
  const X = {of:["with","for","at"],for:["of","with","to"],at:["in","of","for"],in:["at","of","on"],about:["with","of","to"],with:["for","of","at"],from:["with","of","for"]}[r];
  const bad = s.includes("excited") || s.includes("worried") ? ["of","with","to"] : s.includes("looking") ? ["of","with","about"] : s.includes("help me") ? ["of","about","at"] : s.includes("covered") ? ["of","for","to"] : X;
  return mc(s, r, why, bad.map(x => [x, `固定搭配是 ${why.split("：")[0].split(" ").slice(0, 4).join(" ").replace(/。$/, "")}。`]));
});
add("k-th3", g, 1, () => {
  const [w, one] = p([["bread",1],["milk",1],["food",1],["eggs",0],["bananas",0],["seats",0]]), ago = R() < .5, neg = R() < .5, place = w === "seats" ? "on the bus" : "in the kitchen";
  const be = ago ? (one ? "was" : "were") : (one ? "is" : "are"), r = be + (neg ? "n't" : ""), tail = w === "seats" ? (ago ? (neg ? "so I had to stand" : "so I sat down") : (neg ? "so we have to stand" : "so we can sit down")) : (ago ? (neg ? "so we went out to eat last night" : "so we didn't go out last night") : (neg ? "so let's go out to eat" : "so we don't need to go out"));
  const o = one ? (ago ? "were" : "are") : (ago ? "was" : "is"), t = ago ? (one ? "is" : "are") : (one ? "was" : "were"), z = neg ? "n't" : "";
  return mc(`There ___ ${neg ? "any" : "some"} ${w} ${place}, ${tail}.`, r, `看 ${w}（${one ? "不可數，單數" : "複數"}）、時間（${ago ? "過去" : "現在"}）和 ${neg ? "any（否定）" : "some（肯定）"}。`, [[o + z, `${w} ${one ? "不可數，用單數" : "是複數"}。`], [t + z, `後半句說的是${ago ? "過去" : "現在"}。`], [(neg ? "doesn't have" : "has"), "There 後面接 be 動詞，不用 have。"]]);
});

g = "進行式與疑問詞";
add("k-wh1", g, 1, () => {
  const Q = {"How soon":"問「再多久」，用 In ＋時間回答。","How often":"問「多久一次」，回答是頻率。","How long":"問「持續多久」，回答是一段時間。","How far":"問「多遠」，回答是距離。","How many times":"問「幾次」，回答是次數。"};
  const [r, s] = p([["How soon", `A: ___ will your dad be back? B: In ${p(["ten minutes","an hour","two days"])}.`],["How often", `A: ___ does your sister go swimming? B: ${p(["Twice a week","Every other day","Once a month"])}.`],["How long", `A: ___ have you lived in this town? B: ${p(["Since I was born","For ten years","Since 2019"])}.`],["How long", `A: ___ did the meeting last? B: ${p(["About two hours","For thirty minutes"])}.`],["How far", `A: ___ is it from your house to the station? B: ${p(["About two kilometers","Only five hundred meters"])}.`],["How many times", `A: ___ have you been to Japan? B: ${p(["Three times","Only once","Twice"])}.`],["How soon", `A: ___ can you finish the report? B: In ${p(["two days","an hour","a week"])}.`]]);
  const o = some(Object.keys(Q).filter(x => x !== r && !(r === "How often" && x === "How many times") && !(r === "How many times" && x === "How often")), 3);
  return mc(s, r, Q[r], o.map(x => [x, Q[x]]));
});
add("k-wh2", g, 1, () => {
  const s = p(S), [u, a] = some(A, 2), now = p(["Look!","Listen, please don't call now."]);
  return mc(`${C(s[0])} usually ${u[1]} ${u[5]} at this time, but now ${s[1]} ___ ${a[5]}.`, `is ${a[4]}`, "usually 是平常的習慣，but now 才是現在正在做的事。", [[a[1], "這是平常的習慣，和 but now 不合。"], [`was ${a[4]}`, "now 是現在，不是過去。"], [a[4], "少了 be 動詞。"]]);
});
add("k-wh3", g, 2, () => {
  const s = p(Q.filter(x => x[0] !== "the new teacher")), h = C(s[1]), him = s[2];
  const [q, r, why, ...w] = p([
    [`A: What is ${s[0]} like? B: ___`,`${h}'s kind and always helps others.`,"What is … like? 問的是個性。",[`${h} likes music and sports.`,"回答的是喜好，是 What does … like 的答案。"],[`${h}'s a teacher.`,"回答的是職業。"],[`${h}'s fine, thank you.`,"回答的是近況。"]],
    [`A: What does ${s[0]} look like? B: ___`,`${h}'s tall and wears glasses.`,"look like 問的是外表。",[`${h} likes watching movies.`,"回答的是喜好。"],[`${h}'s very friendly.`,"回答的是個性。"],[`${h}'s looking at a book.`,"回答的是正在做什麼。"]],
    [`A: What does ${s[0]} do? B: ___`,`${h} works in a bank.`,"What does … do? 問的是職業。",[`${h}'s reading a book.`,"回答的是現在正在做什麼。"],[`${h}'s doing well.`,"回答的是近況。"],[`${h} did it yesterday.`,"回答的是過去做的事。"]],
    [`A: What's wrong with ${s[0]}? B: ___`,`${h} has a bad cold.`,"What's wrong? 問的是怎麼了。",[`${h}'s not wrong.`,"wrong 在這裡不是「錯」。"],[`${h} has a new bike.`,"回答的不是出了什麼事。"],[`${h}'s from Canada.`,"回答的是來自哪裡。"]],
    [`A: How is ${s[0]} going to the airport? B: ___`,"By taxi.","How 問的是交通方式。",["Tomorrow morning.","回答的是時間。"],["Very well.","回答的是做得如何。"],["To meet a friend.","回答的是目的。"]]]);
  return mc(q, r, why, w);
});

g = "過去式與未來式";
add("k-pa1", g, 1, () => {
  const s = p(S), a = p(A), t = p(["at nine last night","when I called","at that time"]);
  return mc(`A: Why didn't ${s[0]} answer the phone ${t === "at that time" ? "last night" : t}? B: ${C(s[1])} ___ ${a[5]}${t === "at that time" ? " at that time" : ""}.`, `was ${a[4]}`, "問的是過去那一刻正在做什麼，用過去進行式。", [[`is ${a[4]}`, "電話是過去打的，不是現在。"], [a[1], "現在式說的是習慣。"], [`has ${a[3]}`, "有過去的時間背景，不用現在完成式。"]]);
});
add("k-pa2", g, 1, () => {
  const [s, m] = some(S, 2), a = p(A), cj = p(["after","when","before"]);
  const [b, c, d, w] = p([["get","gets","got","home"],["finish","finishes","finished","work"],["come","comes","came","back from the store"]]);
  return mc(`${C(s[0])} will ${a[0]} ${a[5]} ${cj} ${m[0]} ___ ${w} tonight.`, c, `${cj} 引導的時間子句，用現在式代替未來式。`, [[`will ${b}`, "時間子句裡不用 will。"], [d, "說的是今晚，還沒發生。"], [b, "主詞是第三人稱單數，要加 s。"]]);
});
add("k-pa3", g, 2, () => {
  const s = p(S), sure = R() < .5, [b, c, d, w] = p([["come","comes","came","to the party"],["join","joins","joined","the game"],["help","helps","helped","us"]]);
  return sure ? mc(`I'm not sure if ${s[0]} ___ ${w} tomorrow.`, `will ${b}`, "這個 if 是「是否」，後面照原本的時態，用未來式。", [[`will ${c}`, "will 後面用原形。"], [d, "tomorrow 是未來。"], [`${b}ing`.replace("comeing", "coming"), "少了 be 動詞。"]])
  : mc(`If ${s[0]} ___ ${w} tomorrow, everyone will be happy.`, c, "這個 if 是「如果」，用現在式代替未來式。", [[`will ${b}`, "「如果」的子句不用 will。"], [d, "tomorrow 是未來。"], [b, "主詞是第三人稱單數，要加 s。"]]);
});
add("k-pa4", g, 1, () => {
  const s = p(S), [x, r, o] = p([["was cooking","rang","rings|the phone"],["was sleeping","fell","falls|a big tree"],["was driving home","stopped","stops|the car"],["was taking a shower","went out","goes out|the lights"]]), [r3, sub] = o.split("|"), pp = {rang:"rung",fell:"fallen",stopped:"stopped","went out":"gone out"}[r];
  const end = {rang:"",fell:" near the house",stopped:" suddenly","went out":""}[r];
  return mc(`While ${s[0]} ${x}, ${sub} ___${end}.`, r, "持續的動作用過去進行式，突然發生的動作用過去簡單式。", [[r3, "前面是過去，後面也要在過去。"], [`has ${pp}`, "有過去的時間背景，不用現在完成式。"], [`will ${{rang:"ring",fell:"fall",stopped:"stop","went out":"go out"}[r]}`, "已經發生，不是未來。"]]);
});

g = "比較";
const AD = [["old","older","oldest"],["tall","taller","tallest"],["strong","stronger","strongest"],["young","younger","youngest"]], NM = ["Amy","Kevin","Linda","Jack","Ben","Helen"];
add("k-co1", g, 2, () => {
  const [w, x, z] = p(AD), [a, b, c] = some(NM, 3), as = `${b} is not as ${w} as ${a}`, th = (i, j) => `${i} is ${x} than ${j}`; /* a > b > c */
  const c1 = p([as, th(a, b)]), c2 = p([`${c} is not as ${w} as ${b}`, th(b, c)]), top = R() < .5, r = top ? a : b, ord = `${a}、${b}、${c}（從 ${z} 開始排）`;
  const s = R() < .5 ? `${c1}, and ${c2}.` : `${c2}, but ${as}.`;
  return mc(`${s} ${top ? `Who is the ${z} of the three?` : `Which is true about ${b}?`}`, top ? a : `${b} is ${x} than ${c}.`, `順序是 ${ord}。${s.includes("not as") ? "not as … as 是「不如」。" : ""}`, top ? [[b, `順序是 ${ord}。`], [c, `順序是 ${ord}。`], ["We can't know.", "兩個線索合起來就排得出順序。"]] : [[`${b} is ${x} than ${a}.`, `順序是 ${ord}。`], [`${b} is the ${z} of the three.`, `最…的是 ${a}。`], [`${b} is as ${w} as ${c}.`, "兩個人不一樣。"]]);
});
add("k-co2", g, 2, () => {
  const [mk, u, lo, hi] = p([[(k, i) => `${i ? "That" : "This"} jacket is ${k} dollars`, [500, 800, 1000, 1200], ["cheap","cheaper than"], ["expensive","more expensive than"]],[(k, i) => `${i ? "that" : "this"} box is ${k} kilograms`, [2, 5, 8, 12], ["light","lighter than"], ["heavy","heavier than"]],[(k, i) => `${i ? "that" : "this"} building is ${k} years old`, [10, 30, 50, 100], ["new","newer than"], ["old","older than"]]]);
  let [a, b] = some(u, 2); const low = a < b, [w, cmp] = low ? lo : hi, [w2, cmp2] = low ? hi : lo, noun = mk(1, 0).split(" ")[1], as = R() < .5;
  return mc(`${C(mk(a, 0))}, and ${mk(b, 1).replace("That", "that")}. This ${noun} is ___ that one.`, as ? `not as ${w2} as` : cmp, `${a} 比 ${b} ${low ? "少" : "多"}，所以是 ${cmp} that one，也可以說 not as ${w2} as。`, [[cmp2, "剛好相反。"], [`not as ${w} as`, "意思剛好相反。"], [`as ${w} as`, "兩個數字不一樣。"]]);
});
add("k-co3", g, 1, () => {
  const s = p(S), [v, adv, cmp, sup, adj, note] = p([["drives","carefully","more carefully","most carefully","more careful"],["sings","beautifully","more beautifully","most beautifully","more beautiful"],["speaks English","well","better","best","more good"],["works","hard","harder","hardest","more hardly"],["walks","quickly","more quickly","most quickly","more quick"],["speaks","quietly","more quietly","most quietly","more quiet"]]), o = p(["any other student in the class","I do","before","anyone else I know"].filter(x => !(x[0] === "a" && x[4] === "o" && ["my grandpa","my aunt","Mr. Lin"].includes(s[0]))));
  return mc(`${C(s[0])} ${v} ___ than ${o}.`, cmp, "修飾動詞用副詞，有 than 用比較級。", [[adj, adj === "more hardly" ? "hardly 是「幾乎不」，意思不同。" : adj === "more good" ? "good 是形容詞，well 的比較級是 better。" : "修飾動詞要用副詞，不用形容詞。"], [adv, "有 than，要用比較級。"], [sup, "有 than，不用最高級。"]]);
});
add("k-co4", g, 2, () => {
  const [a, b, c, d] = p([["more you read","more words","will learn","read"],["harder you work","better","will do on the test","work"],["earlier we leave","sooner","will get there","leave"],["less you sleep","more tired","will feel","sleep"],["longer we waited","angrier","Dad became","waited"],["more you practice","better","will play","practice"]]);
  const sub = c.startsWith("Dad") ? "" : a.includes(" we ") ? "we " : "you ", base = {"more words":"many words",better:"good",sooner:"soon","more tired":"tired",angrier:"angry"}[b], sup = {"more words":"most words",better:"best",sooner:"soonest","more tired":"most tired",angrier:"angriest"}[b];
  return mc(`The ${a}, ___ ${sub}${c}.`, "the " + b, "the ＋比較級…, the ＋比較級…：越…就越…。", [[b, "後半句的比較級前面也要有 the。"], ["the " + sup, "這個句型用比較級，不用最高級。"], ["the " + base, "這個句型用比較級。"]]);
});

g = "助動詞";
add("k-mo1", g, 1, () => {
  const s = p(S), h = C(s[1]), yes = R() < .5, c = yes ? p([`The lights are on, and I can hear music. ${C(s[0])} ___ be at home.`,`${C(s[0])} has been to that town ten times. ${h} ___ like it a lot.`,`${C(s[0])} didn't eat anything all day. ${h} ___ be very hungry.`,`${C(s[0])} worked for twelve hours today. ${h} ___ be tired.`]) : p([`${C(s[0])} ___ be at home. I just saw ${s[2]} at the park.`,`That ___ be ${s[0]}. ${h}'s in Japan this week.`,`${C(s[0])} ___ be hungry again. ${h} just had a big dinner.`,`This coat ___ be ${s[0]}'s. It's too small for ${s[2]}.`]);
  return mc(c, yes ? "must" : "can't", yes ? "有線索，推測「一定」。" : "有反面的線索，推測「不可能」。", yes ? [["can't", "和線索相反。"], ["shouldn't", "和線索相反。"], ["had to", "是過去的義務，不是推測。"]] : [["must", "和線索相反。"], ["should", "和線索相反。"], ["has to", "和線索相反。"]]);
});
add("k-mo2", g, 1, () => {
  const [q, r, why] = p([
    ["You ___ bring any food. We'll have a lot at the party.","don't have to","已經有很多，所以「不必」帶。"],["You ___ finish it today. You can give it to me next week.","don't have to","下週再交也行，所以「不必」今天做完。"],["Tomorrow is Sunday, so we ___ get up early.","don't have to","星期天不必早起。"],["The museum is free, so you ___ buy a ticket.","don't have to","免費，所以「不必」買票。"],
    ["You ___ touch that machine. It's very dangerous.","must not","很危險，「不可以」碰。"],["The baby is sleeping. We ___ make any noise.","must not","寶寶在睡，「不可以」吵。"],["You ___ cross the street when the light is red.","must not","紅燈「不可以」過馬路。"],["Students ___ use their phones during the test. It's a rule.","must not","規定「不可以」。"]]);
  const no = r === "must not";
  return mc(q, r, why, [[no ? "don't have to" : "must not", no ? "是「不必」，語氣太輕，不是禁止。" : "是「不可以」，但這裡沒有禁止。"], ["have to", "意思相反。"], ["had better", "意思相反。"]]);
});
add("k-mo3", g, 2, () => {
  const [q, r, why, ...w] = p([
    ["It's going to rain. You had better ___ an umbrella.","take","had better ＋原形。",["to take","had better 後面不加 to。"],["taking","had better 後面接原形。"],["took","had better 後面接原形。"]],
    ["The road is very wet. We had better ___ too fast.","not drive","had better not ＋原形。",["not to drive","had better 後面不加 to。"],["don't drive","否定用 not，不用 don't。"],["not driving","後面接原形。"]],
    ["When I was little, I ___ share a room with my brother because our house was small.","had to","過去的義務用 had to。",["have to","when I was little 是過去。"],["must","must 沒有過去式的用法。"],["had","後面接原形動詞時要用 had to。"]],
    ["My sister ___ swim when she was four, but she can't remember how to do it now.","could","過去的能力用 could。",["can","when she was four 是過去。"],["should","說的是能力，不是建議。"],["must","說的是能力，不是義務。"]],
    ["A: Must I clean the room now? B: No, you ___. You can do it later.","don't have to","晚點做也行，表示「不必」。",["must not","變成「不可以」打掃。"],["can't","變成「不能」打掃。"],["have to","前面說 No，要用否定。"]],
    ["You look terrible. ___ you see a doctor?","Shouldn't","建議別人：「你不是該去看醫生嗎？」",["Mustn't","是「不可以」。"],["Aren't","後面是原形 see。"],["Haven't","後面要接 p.p.。"]],
    ["Excuse me. ___ you mind opening the window?","Would","Would you mind ＋ V-ing？客氣的請求。",["Could","Could you 後面直接接 open。"],["Should","沒有這種問法。"],["Must","沒有這種問法。"]]]);
  return mc(q, r, why, w);
});

g = "連接詞與條件句";
const BC = [["it was raining hard","we stayed home"],["the bus was late","I missed the first class"],["she forgot her umbrella","she got wet"],["he didn't eat breakfast","he was hungry all morning"],["the store was closed","we went to another one"]];
const TH = [["he was sick","he still went to school"],["the restaurant is expensive","it is always full"],["she studied hard","she didn't pass the test"],["it was very cold","they still went swimming"],["my grandpa is over eighty","he can still run very fast"],["the bag is old","I still use it every day"]];
const NN = [["the heavy rain","we stayed home"],["the typhoon","there was no school"],["the noise","I couldn't sleep"],["the bad weather","the game was canceled"],["his bad cold","he couldn't come to the party"]];
add("k-cj1", g, 1, () => {
  const k = n(3), [a, b] = p([BC, TH, NN][k]), r = ["Because","Although","Because of"][k];
  return from(`___ ${a}, ${b}.`, r, {Because:"because 接主詞＋動詞，後面是結果。", Although:"although 接主詞＋動詞，後面和預期相反。", "Because of":"because of 只接名詞。", So:"so 要放在兩個句子中間。", [r]:["後面是句子，前因後果，用 because。", "後面是句子，而且結果和預期相反，用 although。", `${a} 是名詞，用 because of。`][k]});
});
add("k-cj2", g, 2, () => {
  const [s, r, why, w] = p([
    ["You can't get into the building ___ you have a card.","unless","除非有卡，不然進不去。",["because","so that"]],["We'll be late ___ we leave right now.","unless","除非現在走，不然會遲到。",["because","so that"]],["I won't tell anyone ___ you say it's OK.","unless","除非你同意，不然我不說。",["because","so that"]],
    ["He put his phone in another room ___ he could study without any trouble.","so that","目的：為了能專心讀書。",["unless","although"]],["Speak louder, please, ___ everyone can hear you.","so that","目的：為了讓大家聽到。",["although","because"]],["Mom wrote it down ___ she wouldn't forget it.","so that","目的：為了不忘記。",["although","unless"]],
    ["I didn't know the answer ___ the teacher explained it.","until","直到老師解釋才知道。",["because of","unless"]],["Last night Kevin didn't go to bed ___ he finished his homework.","until","直到寫完作業才睡。",["because of","unless"]],["Please stay here ___ the rain stops.","until","一直待到雨停。",["although","so that"]],
    ["She went to work ___ she had a bad cold.","although","生病了卻還去，前後相反。",["so that","because of"]],["We enjoyed the trip ___ it rained every day.","although","天天下雨卻玩得開心，前後相反。",["because of","so that"]]]);
  const N = {unless:"unless 是「除非」。", because:"because 後面要接原因。", "because of":"because of 後面接名詞。", so:"so 後面要接結果。", "so that":"so that 表示目的。", although:"although 表示前後相反。", until:"until 是「直到」。", during:"during 後面接名詞。"};
  return mc(s, r, why, [...w, "during"].map(x => [x, N[x]]));
});
add("k-cj3", g, 1, () => {
  const [a, good, bad] = p([["Hurry up","we'll catch the train","we'll miss the train"],["Study hard","you'll pass the test","you'll fail the test"],["Wear your coat","you'll feel warm","you'll catch a cold"],["Go to bed early","you'll feel better tomorrow","you'll be tired tomorrow"],["Follow the rules","everyone will be safe","someone will get hurt"]]), y = R() < .5;
  return mc(`${a}, ___ ${y ? good : bad}.`, y ? "and" : "or", y ? "祈使句, and ＋好結果：這樣就會。" : "祈使句, or ＋壞結果：否則。", [[y ? "or" : "and", y ? "變成「否則」就有好結果。" : "變成這樣做就會有壞結果。"], ["but", "前後沒有轉折。"], ["although", "前後不是相反。"]]);
});
add("k-cj4", g, 2, () => {
  const v = R() < .5, x = p(["Kevin","my brothers","Linda's parents","Amy"]), y = p(["his sister","my sister","I","you"].slice(1)), pl = z => /s$/.test(z) && z !== "his" || z === "you" || z === "I";
  const [c, d] = p([["not only","but also"],["either","or"],["neither","nor"]]), be = z => z === "I" ? "am" : z === "you" || /brothers|parents/.test(z) ? "are" : "is", r = be(y);
  return mc(`${C(c)} ${x} ${d} ${y} ___ going to the party tonight.`, r, `${c} … ${d} …：動詞跟著靠近的主詞 ${y}。`, [...["am","is","are"].filter(z => z !== r).map(z => [z, `動詞要跟著 ${y}。`]), ["be", "be 要依主詞變化。"]]);
}, 1);

g = "特殊動詞";
add("k-sp1", g, 1, () => {
  const s = p(S), a = p(A.filter(x => x[5] !== "dinner")), [v, form, why] = p([["made",0,"使役動詞 make ＋人＋原形"],["let",0,"使役動詞 let ＋人＋原形"],["had",0,"使役動詞 have ＋人＋原形"],["asked",1,"ask ＋人＋ to V"],["told",1,"tell ＋人＋ to V"],["wanted",1,"want ＋人＋ to V"],["taught",1,"teach ＋人＋ to V"],["saw",4,"感官動詞 see ＋人＋ V-ing（或原形）"],["heard",4,"感官動詞 hear ＋人＋ V-ing（或原形）"]].filter(x => x[0] !== "heard" || /piano|dishes|bike/.test(a[5])));
  const r = form === 0 ? a[0] : form === 1 ? "to " + a[0] : a[4], o = form === 4 ? ["to " + a[0], a[1], "was " + a[4]] : [form === 0 ? "to " + a[0] : a[0], a[4], a[1]];
  return mc(`${C(s[0])} ${v} me ___ ${a[5]} ${form === 4 ? "yesterday" : "before dinner"}.`, r, why + "。", o.map(x => [x, why + "，不接這個形式。"]));
});
add("k-sp2", g, 1, () => {
  const s = p(S), m = p(["700","900","1,500"]), t = p(["shoes","books","tickets"]), k = n(4);
  const q = [`These ${t} ___ me ${m} dollars.`, `${C(s[0])} ___ ${m} dollars on these ${t}.`, `${C(s[0])} ___ ${m} dollars for these ${t}.`, `It ___ ${s[2]} three hours to buy these ${t}.`][k];
  return from(q, ["cost","spent","paid","took"][k], {cost:"東西 cost 人＋錢。", spent:"人 spend 錢＋ on 東西，或時間＋ V-ing。", paid:"人 pay 錢＋ for 東西。", took:"It takes 人＋時間＋ to V。"});
});
add("k-sp3", g, 1, () => {
  const [x, nn] = p([["interest",["story","movie","book"]],["excit",["game","movie","trip"]],["bor",["speech","movie","class"]],["surpris",["news","ending","story"]],["tir",["trip","job","game"]]]), t = p(nn), i = x + "ing", d = x + "ed";
  return mc(`The ${t} was so ___ that everyone in the room looked ___.`.replace(/ in the room looked/, x === "tir" ? " needed a rest. We were all" : " looked"), `${i}; ${d}`, "事物「令人…」用 -ing；人「感到…」用 -ed。", [[`${d}; ${i}`, "剛好相反。"], [`${i}; ${i}`, "人的感受用 -ed。"], [`${d}; ${d}`, "讓人有感覺的事物用 -ing。"]]);
});
add("k-sp4", g, 2, () => {
  const s = p(S), [v, link] = p([["looked",1],["felt",1],["sounded",1],["looked at the photo",0],["talked about the accident",0],["answered the question",0]]), [adj, adv, nn] = p([["happy","happily","happiness"],["sad","sadly","sadness"],["angry","angrily","anger"]].slice(v.includes("accident") ? 1 : 0));
  return mc(`${C(s[0])} ${v} ___${link ? " when I told " + s[2] + " the news" : ""}.`, link ? adj : adv, link ? `${v} 在這裡是連綴動詞，後面接形容詞。` : `${v} 是動作，用副詞修飾。`, [[link ? adv : adj, link ? "連綴動詞後面不用副詞。" : "修飾動作要用副詞。"], [nn, "這裡不能直接接名詞。"], ["to " + adj, "to 後面不能直接接形容詞。"]]);
});

g = "現在完成式";
add("k-pf1", g, 1, () => {
  const s = p(S), [b, c, d, w] = p([["live","lives","lived","in Tainan"],["work","works","worked","at the hospital"],["study","studies","studied","English"],["play","plays","played","the violin"]]);
  const [t, k, why] = p([["since 2019",0,"since ＋起點，持續到現在。"],[`for five years, and ${s[1]} is still doing it now`,0,"for ＋一段時間，而且現在還是這樣。"],["since " + s[1] + " was ten",0,"since ＋過去式子句，持續到現在。"],["from 2015 to 2018",1,"起點和終點都在過去，已經結束。"],[`for five years, but ${s[1]} doesn't do it now`,1,"現在已經不是這樣了，只說過去。"],["when " + s[1] + " was young",1,"說的是年輕的時候，用過去式。"]]);
  if (b === "work" && t.includes("was ten")) return T["k-pf1"].f();
  const T2 = t.replace("is still doing it now", w.startsWith("in ") ? "still lives there" : "still does it now").replace("doesn't do it now", w.startsWith("in ") ? "doesn't live there now" : "doesn't do it now");
  return mc(`${C(s[0])} ___ ${w} ${T2}.`, k ? d : "has " + d, why, [[k ? "has " + d : d, k ? "現在完成式要和現在有關，這裡已經結束了。" : "過去式表示已經結束，和「到現在」不合。"], [c, "現在式接不上這個時間。"], ["will " + b, "說的不是未來。"]]);
});
add("k-pf2", g, 2, () => {
  const s = p(S), h = C(s[1]), pl = p(["Japan","Canada","Hualien","London"]), k = n(3);
  const q = [`A: Where is ${s[0]}? B: ${h} ___ ${pl}. ${h}'ll be back next week.`, `${C(s[0])} ___ ${pl} twice, and ${s[1]} wants to go there again.`, `${C(s[0])} ___ ${pl} since ${p(["last month","last week","2020"])}. ${h} likes the food there.`][k];
  if (k === 1) return mc(q, "has been to", "去過兩次、已經回來了：has been to。", [["has gone to", "has gone to 是「去了，還沒回來」。"], ["has been", "後面要有 to 才能接地方。"], ["is going to", "twice 說的是到現在的經驗。"]]);
  if (k === 0) return mc(q, "has gone to", "人還沒回來：has gone to 是「去了，還沒回來」。", [["has been to", "has been to 是「去過，已經回來了」。"], ["has gone", "gone 後面要有 to 才能接地方。"], ["goes to", "現在式說的是習慣。"]]);
  return from(q, ["has gone to","has been to","has been in"][k], {"has gone to":"has gone to 是「去了，還沒回來」。", "has been to":"has been to 是「去過，已經回來」，可以數次數。", "has been in":"has been in 是「一直待在那裡」，可以搭 since。", "has gone":"gone 後面要有 to 才能接地方。"});
});
add("k-pf3", g, 2, () => {
  const k = R() < .5, s = p(Q), a = p(A.filter(x => x[2] !== x[3]).concat([[k ? "see" : "read",k ? "sees" : "reads",k ? "saw" : "read",k ? "seen" : "read",k ? "seeing" : "reading",k ? "the movie" : "the book"],["eat","eats","ate","eaten","eating","lunch"],["take","takes","took","taken","taking","the test"]]).filter(x => x[0] !== "read"));
  return k ? mc(`A: Has ${s[0]} ___ ${a[5]} yet? B: Yes, just now.`, a[3], "Has ＋主詞＋ p.p.。", [[a[2], "has 後面用 p.p.，不是過去式。"], [a[0], "has 後面用 p.p.。"], [a[4], "has 後面用 p.p.。"]])
  : mc(`A: Has ${s[0]} finished? B: Yes, ${s[1]} ___ ${a[5]} an hour ago.`, a[2], "an hour ago 是過去時間點，回答要換成過去式。", [["has " + a[3], "有過去時間點，不用現在完成式。"], [a[1], "an hour ago 是過去。"], ["was " + a[3], "是人去做，不是人被做。"]]);
});
add("k-pf4", g, 1, () => {
  const s = p(S.filter(x => !["my grandpa","my aunt","Mr. Lin"].includes(x[0]))), y = p(["three years","two years","six months"]), [b, d, w] = p([["move","moved","to this town"],["leave","left","school"],["begin","began","this job"],["buy","bought","this house"]]), pp = {moved:"moved",left:"left",began:"begun",bought:"bought"}[d];
  return mc(`It has been ${y} since ${s[0]} ___ ${w}.`, d, "It has been ＋時間＋ since ＋過去式：起點在過去。", [["has " + pp, "since 後面說的是起點，用過去式。"], ["will " + b, "起點在過去，不是未來。"], [b + "s", "起點在過去，不用現在式。"]]);
});

g = "被動語態";
const OB = [["The park","clean","cleaned","cleaning",1],["The windows","wash","washed","washing",0],["The rooms","clean","cleaned","cleaning",0],["This road","repair","repaired","repairing",1],["The old bridge","check","checked","checking",1],["These trees","water","watered","watering",0],["The library","paint","painted","painting",1],["The classrooms","paint","painted","painting",0]];
add("k-ps1", g, 1, () => {
  const [s, b, d, i, one] = p(OB), k = n(4), t = [p(["every day","every week"]), p(["last night","two days ago"]), p(["tomorrow","next Monday"]), "before Friday"][k];
  const m = p(["must","should","has to"].slice(0, 2)), be = [one ? "is" : "are", one ? "was" : "were", "will be", m + " be"][k], act = [one ? b + (b === "wash" ? "es" : "s") : b, d, "will " + b, m + " " + b][k];
  const alt = [one ? "are" : "is", one ? "were" : "was", one ? "is" : "are", ""][k];
  return mc(`${s} ___ ${t}${k === 3 ? ". The visitors are coming on Saturday" : " by some workers"}.`, `${be} ${d}`, `${s} 是「被」處理的，時間是 ${t}：${be} ＋ p.p.。`, [[act, "主動，東西不會自己做這件事。"], [k === 3 ? `${m} ${d}` : `${alt} ${d}`, k === 3 ? "少了 be。" : k === 2 ? `${t} 是未來。` : `${s} 是${one ? "單數" : "複數"}。`], [`${be} ${i}`, "這是主動進行式。"]]);
});
add("k-ps2", g, 1, () => {
  const [a, o, v, pp, w] = p([["The dog","the little boy","bit","bitten","bite"],["A stranger","the lost child","found","found","find"],["The police","the thief","caught","caught","catch"],["A car","the old man","hit","hit","hit"],["Two students","the bag","stole","stolen","steal"],["My dad","the broken chair","fixed","fixed","fix"]].filter(x => x[0] !== "Two students")), t = p(["yesterday morning","last night","last week"]), act = R() < .5, now = a === "The police" ? "are" : "is", ing = {bite:"biting",find:"finding",catch:"catching",hit:"hitting",fix:"fixing"}[w];
  return act ? mc(`${a} ___ ${o} ${t}.`, v, `${a} 是做動作的人（物），用主動。`, [[`${a === "The police" ? "were" : "was"} ${pp} by`, `變成 ${a} 被做這個動作。`.replace("變成", "加了 by，變成")], [`${now} ${ing}`, `${t} 是過去。`], [`has ${pp}`.replace("has", a === "The police" ? "have" : "has"), "有過去時間點，不用現在完成式。"]].map(x => x[0].endsWith(" by") && /child|thief|man|boy|chair/.test(o) ? [x[0].replace(" by", ""), "變成「被」做，後面卻還有受詞。"] : x))
  : mc(`${C(o)} ___ by ${a[0].toLowerCase() + a.slice(1)} ${t}.`, `was ${pp}`, `有 by，${o} 是「被」做的一方。`, [[v === pp ? `has ${pp}` : v, "主動，和 by 矛盾。"], [`is ${pp}`, `${t} 是過去。`], [`was ${ing}`, "主動進行式，和 by 矛盾。"]]);
});
add("k-ps3", g, 2, () => {
  const s = p(S), a = p(A), [v, pp] = p([["ask","asked"],["tell","told"],["teach","taught"]]), by = p(["the teacher","Ms. Wang","a neighbor"]);
  return R() < .5 ? mc(`${C(s[0])} was ${pp} ${v === "teach" ? "how to" : "___"} ${v === "teach" ? "___ " : ""}${a[5]} by ${by}.`, v === "teach" ? a[0] : "to " + a[0], v === "teach" ? "how to 後面接原形。" : `be ${pp} ＋ to V：被${v === "ask" ? "要求" : "告知"}去做。`, v === "teach" ? [[a[4], "to 後面接原形。"], [a[1], "to 後面接原形。"], [a[3], "to 後面接原形。"]] : [[a[0], "少了 to。"], [a[4], "後面接 to V。"], ["to " + a[4], "to 後面接原形。"]])
  : mc(`${C(s[0])} ___ ${v === "teach" ? "how " : ""}to ${a[0]} ${a[5]} by ${by} yesterday.`, "was " + pp, "有 by，主詞是「被」的一方。", [[pp, "主動，和 by 矛盾。"], ["is " + pp, "yesterday 是過去。"], ["was " + (v === "ask" ? "asking" : v === "tell" ? "telling" : "teaching"), "主動進行式，和 by 矛盾。"]]);
});

g = "不定詞與動名詞";
const VI = [["enjoys","enjoy"],["is good at","at 是介系詞"],["doesn't mind","mind"],["is interested in","in 是介系詞"],["is busy","be busy"],["is tired of","of 是介系詞"]], VT = [["doesn't want","want"],["hopes","hope"],["plans","plan"],["has decided","decide"],["needs","need"],["often forgets","forget"]];
add("k-to1", g, 1, () => {
  const s = p(S), [a, b] = some(A, 2), i = p(VI), t = p(VT);
  return mc(`${C(s[0])} ${i[0]} ___ ${a[5]}, and ${s[1]} ${t[0]} ___ ${b[5]} this weekend.`, `${a[4]}; to ${b[0]}`, `${i[1]}${i[1].includes("是") ? "，" : " "}接 V-ing；${t[1]} 接 to V。`, [[`to ${a[0]}; ${b[4]}`, "兩格剛好相反。"], [`${a[4]}; ${b[4]}`, `${t[1]} 後面接 to V。`], [`to ${a[0]}; to ${b[0]}`, `${i[1]}${i[1].includes("是") ? "，" : " "}接 V-ing。`]]);
});
add("k-to2", g, 2, () => {
  const [v, i, o] = p([["lock","locking","the door"],["turn off","turning off","the lights"],["close","closing","the windows"],["feed","feeding","the cat"],["mail","mailing","the letter"],["pay","paying","the bill"]]), did = R() < .5;
  return did ? mc(p([`I remember ___ ${o} this morning, so you don't need to do it again.`, `I'm sure I did it. I clearly remember ___ ${o}.`]), i, "已經做過的事：remember ＋ V-ing。", [["to " + v, "是「記得要去做」，但事情已經做了。"], [v, "兩個動詞不能直接相連。"], ["to " + i, "to 後面接原形。"]])
  : mc(p([`Remember ___ ${o} before you go to bed.`, `Oh no! I forgot ___ ${o}. I have to go back and do it now.`, `Please don't forget ___ ${o} before you leave.`]), "to " + v, "還沒做的事：remember／forget ＋ to V。", [[i, "是「記得／忘了做過」，但事情還沒做。"], [v, "兩個動詞不能直接相連。"], ["to " + i, "to 後面接原形。"]]);
});
add("k-to3", g, 2, () => {
  const [q, r, why, ...w] = p([
    ["The doctor told my uncle to stop ___, so he feels much better now.","smoking","戒掉、不再做：stop ＋ V-ing。",["to smoke","是「停下來去抽菸」。"],["smoke","兩個動詞不能直接相連。"],["smoked","stop 後面接 V-ing。"]],
    ["We were tired after driving for three hours, so we stopped ___ a rest.","to take","停下來「去」休息：stop ＋ to V。",["taking","是「不再休息」，意思相反。"],["take","兩個動詞不能直接相連。"],["took","stopped 已經是主要動詞。"]],
    ["I looked everywhere for my key. Finally, I tried ___ under the bed and found it.","looking","try ＋ V-ing：試試看某個方法。",["look","兩個動詞不能直接相連。"],["looked","tried 已經是主要動詞。"],["to looking","to 後面接原形。"]],
    ["Mom left without ___ goodbye because she was in a hurry.","saying","without 是介系詞，接 V-ing。",["say","介系詞後面不接原形。"],["to say","介系詞後面不接 to V。"],["said","介系詞後面不接過去式。"]],
    ["It took me two hours ___ the report, so I went to bed late.","to finish","It takes 人＋時間＋ to V。",["finishing","spend 才接 V-ing。"],["finish","少了 to。"],["finished","took 已經是主要動詞。"]],
    ["I spent two hours ___ the report, so I went to bed late.","finishing","spend ＋時間＋ V-ing。",["to finish","It takes 才接 to V。"],["finish","少了 -ing。"],["finished","spent 已經是主要動詞。"]],
    ["We are all looking forward to ___ you again.","seeing","look forward to 的 to 是介系詞，接 V-ing。",["see","這個 to 後面不接原形。"],["seen","介系詞後面接 V-ing。"],["saw","介系詞後面接 V-ing。"]],
    ["I'm thinking about ___ a new bike because mine is too old.","buying","about 是介系詞，接 V-ing。",["buy","介系詞後面不接原形。"],["to buy","介系詞後面不接 to V。"],["bought","介系詞後面不接過去式。"]],
    ["She went to the library ___ some books for her report.","to borrow","去的目的：to V。",["borrow","went 已經是主要動詞。"],["borrowed","went 已經是主要動詞。"],["for borrow","for 後面不接原形。"]]]);
  return mc(q, r, why, w);
});
add("k-to4", g, 2, () => {
  const s = p(S), a = p(A.filter(x => !/report|bike|dinner/.test(x[5]))), k = R() < .5;
  return k ? mc(`${C(s[0])} is used to ___ ${a[5]} every morning, so ${s[1]} never feels tired of it.`, a[4], "be used to ＋ V-ing：習慣於。", [[a[0], "有 be 動詞的 be used to，後面接 V-ing。"], [a[1], "後面接 V-ing。"], [a[2], "後面接 V-ing。"]])
  : mc(`${C(s[0])} used to ___ ${a[5]} every morning, but ${s[1]} doesn't do it now.`, a[0], "used to ＋原形：以前常做，現在不做了。", [[a[4], "be used to 才接 V-ing。"], [a[1], "used to 後面接原形。"], [a[2], "used to 後面接原形。"]]);
}, 1);

g = "關係代名詞";
add("k-re1", g, 2, () => {
  const [nn, gap, full] = p([["the museum",["we visited last week","my uncle told us about"],["we first met","my aunt works"]],["the restaurant",["my parents like best","my cousin opened last year"],["we had dinner last night","my brother works"]],["the park",["you can see from my window","we talked about yesterday"],["my grandpa takes a walk every day","we play basketball on weekends"]],["the town",["I visited last summer","she wrote about in her book"],["my father was born","my grandparents live"]]]), has = R() < .5, w = p(has ? gap : full);
  return from(`This is ${nn} ___ ${w}.`, has ? "which" : "where", {which:"which 要代替後面缺的主詞或受詞，但後面的句子已經完整。", where:"後面的句子還缺受詞，不能用 where。", who:"先行詞不是人。", what:"what 前面不能有先行詞。", [has ? "which" : "where"]:has ? `後面的句子缺受詞，which 代替 ${nn}。` : `後面的句子已經完整，只差「在那裡」，用 where。`});
});
add("k-re2", g, 1, () => {
  const one = R() < .5, [x, y] = p([["boy","boys"],["girl","girls"],["student","students"],["man","men"]]), [b, c, w] = p([["sit","sits","in the front"],["live","lives","next door"],["play","plays","basketball with us"],["work","works","in that shop"]]), z = p(one ? ["from Canada","very good at math"] : ["from Canada","very good at math","good friends"]);
  const r = one ? `${c}; is` : `${b}; are`;
  return mc(`The ${one ? x : y} who ___ ${w} ___ ${z}.`, r, `兩個動詞都跟著 the ${one ? x : y}，${one ? "單數" : "複數"}。`, [`${c}; is`, `${b}; are`, `${c}; are`, `${b}; is`].filter(o => o !== r).map(o => [o, `the ${one ? x : y} 是${one ? "單數" : "複數"}，兩個動詞都要一致。`]));
});
add("k-re3", g, 2, () => {
  const s = p(S), [nn, d, m, ing, b, w] = p([["cake","made last night","tasted","tasting","taste","really good"],["book","gave me last year","became","becoming","become","my favorite"],["chair","bought last month","broke","breaking","break","this morning"],["story","told us yesterday","made","making","make","everyone laugh"],["photo","took in Japan","won","winning","win","first prize"],["watch","lost last week","cost","costing","cost","a lot of money"]]);
  return mc(`The ${nn} ${s[0]} ${d} ___ ${w}.`, m, `${s[0]} ${d} 是修飾 the ${nn} 的，句子還缺主要動詞。`, [[ing, "句子會沒有主要動詞。"], ["which " + m, "句子會沒有主要動詞。"], ["to " + b, "句子會沒有主要動詞。"]]);
});
add("k-re4", g, 2, () => {
  const [h, r, w, act, ...o] = p([["The girl","talking","to Mr. Lin",1,"talks","is talking"],["The boys","playing","basketball over there",1,"play","are playing"],["The man","wearing","a black hat",1,"wears","is wearing"],["The bag","made","in Italy",0,"making","was made"],["The language","spoken","in that country",0,"speaking","is spoken"],["The car","washed","by my dad",0,"washing","was washed"],["The house","built","by my grandpa",0,"building","was built"],["The woman","standing","by the door",1,"stands","is standing"]]);
  const pl = h === "The boys", tail = act ? (pl ? "are my classmates" : "is my neighbor") : {"The bag":"is my sister's","The language":"is hard to learn","The car":"belongs to Mr. Lin","The house":"is still very strong"}[h];
  return mc(`${h} ___ ${w} ${tail}.`, r, act ? `V-ing 片語修飾 ${h.toLowerCase()}：正在做動作的那個。` : `p.p. 片語修飾 ${h.toLowerCase()}：「被」做的。`, [[o[0], act ? "後面已經有主要動詞，會變成兩個動詞。" : "它是「被」做的，不用 -ing。"], [o[1], "後面已經有主要動詞，會變成兩個動詞。"], [`who ${r}`.replace("who", act ? "who" : "which"), "關代後面要有真正的動詞。"]]);
});
add("k-re5", g, 1, () => {
  const [q, r] = p([["The girl ___ father is a doctor sits next to me.","whose"],["The boy ___ bike was stolen looks very sad.","whose"],["The old woman ___ dog ran away needs our help.","whose"],["The girl ___ helped me yesterday is Amy's sister.","who"],["The boy ___ won the race is only ten years old.","who"],["The bike ___ was stolen last week is my brother's.","which"],["The train ___ goes to Tainan leaves at nine.","which"],["The dog ___ ran away last night came back today.","which"]]);
  const h = q.split(" ___")[0].toLowerCase(), hum = !/bike|train|the dog/.test(h) || h.includes("woman");
  return mc(q, r, r === "whose" ? "後面接名詞，表示「…的」：whose。" : r === "who" ? "先行詞是人，後面缺主詞：who。" : "先行詞是物或動物，後面缺主詞：which。", ["who","which","whose","what"].filter(x => x !== r).map(x => [x, x === "what" ? "what 前面不能有先行詞。" : x === "whose" ? "whose 後面要接名詞。" : x === "who" ? (r === "whose" ? "後面已經有主詞，缺的是「…的」。" : "先行詞不是人。") : hum ? "先行詞是人。" : "先行詞不是物。"]));
});

g = "間接問句";
const OP = ["Do you know","Can you tell me","I don't know","I wonder","I can't remember","Please tell me","Nobody knows"], end = o => /^(Do|Can)/.test(o) ? "?" : ".";
add("k-iq1", g, 1, () => {
  const s = p(Q)[0], o = p(OP), k = n(3);
  if (k === 0) { const [w, a, b] = p([["where","lives","live"],["what","wants for lunch","want for lunch"],["when","gets up","get up"],["how","goes to work","go to work"],["why","studies so late","study so late"]]); return mc(`${o} ___${end(o)}`, `${w} ${s} ${a}`, "疑問詞＋主詞＋動詞，不倒裝，三單加 s。", [[`${w} does ${s} ${b}`, "內層不能倒裝。"], [`${w} ${s} ${b}`, "第三人稱單數，動詞要加 s。"], [`${w} does ${s} ${a}`, "內層不能倒裝，does 後面也不能再加 s。"]]) }
  if (k === 1) { const [w, a, b] = p([["when","left yesterday","leave yesterday"],["where","went last night","go last night"],["what","bought yesterday","buy yesterday"],["why","came home late last night","come home late last night"],["how","fixed the bike","fix the bike"]]); return mc(`${o} ___${end(o)}`, `${w} ${s} ${a}`, "內層不倒裝，過去式放回動詞上。", [[`${w} did ${s} ${b}`, "內層不能倒裝。"], [`${w} ${s} did ${b}`, "不用 did，直接用過去式動詞。"], [`${w} did ${s} ${a}`, "內層不能倒裝，did 後面也要用原形。"]]) }
  const [w, x] = p([["how old","is"],["where","was last night"],["when","will come back"],["how","can get there"],["what","is looking for"]]), [v, ...rest] = x.split(" "), t = rest.length ? " " + rest.join(" ") : "";
  return mc(`${o} ___${end(o)}`, `${w} ${s} ${x}`, "疑問詞＋主詞＋動詞，內層不倒裝。", [[`${w} ${v} ${s}${t}`, "內層不能倒裝。"], [`${w} does ${s} ${x}`, "多了 does，也不能倒裝。"], [`${w} ${s}${t || " does"}`, `少了 ${v}。`]]);
});
add("k-iq2", g, 2, () => {
  const s = p(Q)[0], u = p(["I wonder","I'm not sure","I really want to know"]), k = n(4);
  const q = [`${p(["I'm sure","I believe","I hope"])} ___ ${s} will come to the party.`, `${u} ___ ${s} will come to the party or not.`, `${u} ___ ${s} ${p(["bought at the night market","put in the box","said to the teacher"])} yesterday.`, `${u} ___ ${s} ${p(["put the car keys","is from"])}.`][k];
  return from(q, ["that","whether","what","where"][k], {that:"that 只負責連接，前面要是「確定、相信」這類意思。", whether:"whether 是「是否」，常和 or not 一起用。", what:"what 要代替後面缺的受詞。", where:"where 問地點。", [["that","whether","what","where"][k]]:["後面的句子完整，也沒有疑問：that。", "有 or not，表示「是否」：whether。", "後面的動詞缺受詞：what。", "後面少了地點：where。"][k]});
});
add("k-iq3", g, 1, () => {
  const o = p(["I don't know","Can you tell me","My sister will show us","I forgot"]).replace("I forgot", "I'm not sure"), e = end(o), [r, x, bad, why] = p([["how","to use this machine",["what","who","which"],"use 已經有受詞，問的是方法。"],["how","to get to the museum",["what","who","which"],"問的是怎麼去。"],["what","to buy for Mom's birthday",["how","where","when"],"buy 缺受詞。"],["what","to say to him",["how","where","when"],"say 缺受詞。"],["where","to put these flowers",["what","who","which"],"put 缺地點。"],["who","to invite to the party",["how","where","when"],"invite 缺受詞，而且是人。"]]);
  const sh = o.startsWith("My") && (r === "who" || r === "what") ? "I don't know" : o;
  return mc(`${sh} ___ ${x}${end(sh)}`, r, `疑問詞＋ to V；${why}`, bad.map(y => [y, why]));
});

g = "附加問句與附和";
const TQ = [["has to work tomorrow","doesn't","does","isn't"],["had lunch with you yesterday","didn't","did","hadn't"],["has been to Japan","hasn't","has","isn't"],["is good at math","isn't","is","doesn't"],["never eats meat","does","doesn't","is"],["can't drive","can","can't","does"],["didn't come yesterday","did","didn't","was"],["will help us","won't","will","doesn't"],["was at home last night","wasn't","was","didn't"],["has a new bike","doesn't","does","isn't"],["has never seen snow","has","hasn't","does"]];
add("k-tq1", g, 1, () => {
  const s = p(S), [a, r, x, y] = p(TQ), h = s[1], neg = !/n't$/.test(r);
  const why = a.startsWith("never") || a.includes("has never") ? "never 是否定，後面用肯定。" : a === "has to work tomorrow" ? "has to 是一般動詞，用 does。" : a.startsWith("had") ? "had 在這裡是「吃」，用 did。" : a === "has a new bike" ? "has 在這裡是「有」，用 does。" : neg ? "前面否定，後面肯定。" : "前面肯定，後面否定。";
  return mc(`${C(s[0])} ${a}, ___?`, `${r} ${h}`, why, [[`${x} ${h}`, neg ? "前面已經是否定，後面要肯定。" : "前面肯定，後面要否定。"], [`${y} ${h}`, "助動詞不對，要看前面真正的動詞。"], [`${r} ${s[0]}`, "附加問句的主詞要用代名詞。"]]);
});
add("k-tq2", g, 2, () => {
  const [q, r, why, ...w] = p([
    ["You think Kevin is right, ___?","don't you","看主要子句 You think。",["isn't he","不是看後面的子句。"],["aren't you","think 是一般動詞。"],["do you","前面肯定，後面要否定。"]],
    ["The girl who is singing lives next door, ___?","doesn't she","看主要動詞 lives，不是 is singing。",["isn't she","is singing 在關係子句裡。"],["does she","前面肯定，後面要否定。"],["doesn't it","主詞是 the girl。"]],
    ["Everything was ready before noon, ___?","wasn't it","everything 用 it 代替。",["weren't they","everything 當單數，用 it。"],["didn't it","前面是 be 動詞。"],["was it","前面肯定，後面要否定。"]],
    ["There weren't many people at the party, ___?","were there","There 句型用 there；前面否定，後面肯定。",["were they","主詞位置是 There。"],["weren't there","否定重複了。"],["did there","前面是 be 動詞。"]],
    ["Let's go to the movies tonight, ___?","shall we","Let's 的附加問句固定用 shall we。",["will you","一般祈使句才用。"],["don't we","Let's 不用 do。"],["aren't we","Let's 不用 be 動詞。"]],
    ["Don't forget your umbrella, ___?","will you","祈使句的附加問句用 will you。",["do you","祈使句用 will you。"],["shall we","Let's 才用。"],["don't you","祈使句用 will you。"]],
    ["These cookies taste great, ___?","don't they","taste 是一般動詞，these cookies 用 they。",["aren't they","taste 不是 be 動詞。"],["doesn't it","these cookies 是複數。"],["do they","前面肯定，後面要否定。"]],
    ["Little water was left in the bottle, ___?","was it","little 是「幾乎沒有」，算否定，後面用肯定。",["wasn't it","little 已經有否定意思。"],["did it","前面是 be 動詞。"],["were they","water 不可數，用 it。"]]]);
  return mc(q, r, why, w);
});
add("k-tq3", g, 2, () => {
  const s = p(S), [a, pos, x, y] = p([["likes music",1,"do","does"],["went to the party",1,"did","did"],["can swim well",1,"can","can"],["was late today",1,"were","was"],["has finished the work",1,"have","has"],["doesn't eat meat",0,"do","does"],["didn't pass the test",0,"did","did"],["can't drive",0,"can","can"],["wasn't at home",0,"were","was"]]), pl = R() < .5, who = s[0] === "my brother" ? "my sister" : "my brother", t = who + (pl ? "s" : ""), v = pl ? x : y;
  const alt = {do:"are",does:"is",did:pl ? "were" : "was",can:pl ? "do" : "does",were:"did",was:"did",have:"do",has:"does"}[v];
  return mc(`${C(s[0])} ${a}, and ___.`, `${pos ? "so" : "neither"} ${v} ${t}`, `${pos ? "附和肯定用 so" : "附和否定用 neither"}＋助動詞＋主詞；${t} 是${pl ? "複數" : "單數"}。`, [[`${pos ? "neither" : "so"} ${v} ${t}`, pos ? "neither 附和否定句。" : "so 附和肯定句。"], [`${pos ? "so" : "neither"} ${t} ${v}`, "要倒裝：助動詞放在主詞前面。"], [`${pos ? "so" : "neither"} ${alt} ${t}`, "助動詞要和前面一致。"]]);
}, 1);

g = "too…to 與 so…that";
add("k-ts1", g, 1, () => {
  const [t, a, o, v] = p([["box","heavy","light","carry"],["question","difficult","easy","answer"],["book","hard","easy","read"],["bag","heavy","light","lift"]]), k = n(4);
  const q = [`This ${t} is ___ ${a} that I can't ${v} it.`, `This is ___ ${/^[aeiou]/.test(a) ? "an" : "a"} ${a} ${t} that nobody can ${v} it.`, `This ${t} is ___ ${a} for my little brother to ${v}.`, `This ${t} is ${o} ___ for my little brother to ${v}.`][k];
  return from(q, ["so","such","too","enough"][k], {so:"so ＋形容詞＋ that 子句。", such:"such ＋（a）形容詞＋名詞＋ that 子句。", too:"too ＋形容詞＋ to V：太…而不能。", enough:"形容詞＋ enough ＋ to V：夠…可以。"});
}, 1);
add("k-ts2", g, 2, () => {
  const [t, a, o, v] = p([["box","heavy","light","carry"],["question","difficult","easy","answer"],["soup","hot","cool","drink"],["shelf","high","low","reach"]]), s = p(["Kevin","Amy","my little sister"]);
  return mc(`The ${t} is too ${a} for ${s} to ${v}. It means that ___.`, `the ${t} is so ${a} that ${s} can't ${v} it`, "too … to V ＝ so … that ＋ can't。", [[`the ${t} is so ${a} that ${s} can ${v} it`, "too … to 有否定意思，要用 can't。"], [`the ${t} is ${o} enough for ${s} to ${v}`, "意思相反。"], [`the ${t} is not ${a} enough for ${s} to ${v}`, "意思不對，原句是「太」而不是「不夠」。"]]);
}, 1);

g = "句子結構";
add("k-st1", g, 1, () => {
  const s = p(S), [a, b, c] = some(A, 3), k = n(3), i = [2, 1, 4][k], pre = [`Last night, ${s[0]} `, `Every weekend, ${s[0]} `, `${C(s[0])} is good at `][k], why = ["前面都是過去式，and 後面也用過去式。", "前面都是第三人稱單數現在式，and 後面也一樣。", "at 後面接 V-ing，三個動作形式要一致。"][k];
  const o = [1, 2, 4].filter(x => x !== i).map(x => c[x]);
  return mc(`${pre}${a[i]} ${a[5]}, ${b[i]} ${b[5]}, and ___ ${c[5]}.`, c[i], why, [...o, "to " + c[0]].map(x => [x, "and 連接的三個動作，形式要一致。"]));
});
add("k-st2", g, 2, () => {
  const a = p(A.filter(x => !/report|bike|dinner/.test(x[5]))), s = p(S), k = n(3), V = C(a[0]), G = C(a[4]), P = C(a[2]), Z = C(a[1]);
  if (k === 0) return mc(`___ ${a[5]} ${p(["every day takes a lot of time","by yourself is not easy","with my family makes me happy"])}.`, G, "句子缺主詞，動名詞可以當主詞。", [[V, "原形動詞不能當主詞。"], [P, "過去式不能當主詞。"], [Z, "這樣句子沒有主詞。"]]);
  if (k === 1) return mc(`___ ${a[5]} before you go out, or Mom will be angry.`, V, "祈使句, or …：祈使句用原形開頭。", [[G, "祈使句用原形。"], ["To " + a[0], "祈使句前面不加 to。"], [P, "祈使句用原形。"]]);
  return mc(`___ ${a[5]} before breakfast, ${s[0]} got up at five this morning.`, "To " + a[0], "放在句首表示目的：「為了…」。", [[V, "後面已經有主要動詞 got up。"], [P, "後面已經有主要動詞 got up。"], [Z, "後面已經有主要動詞 got up。"]]);
});

/* 哪句正確／哪句有錯：正解句固定，其他三句每次換 */
const PR = window.PAIRS;
PR.forEach(([tag, ok, bad, why], i) => {
  const pool = m => { const o = PR.filter((x, j) => j !== i), same = o.filter(x => x[0] === tag); return R() < .5 && same.length >= m ? some(same, m) : some(o, m) };
  add("k-ok" + (i + 1), tag, 2, () => mc("Which sentence is correct?", ok, "這句沒有錯。" + why, pool(3).map(x => [x[2], x[3]])));
  add("k-ng" + (i + 1), tag, 2, () => mc("Which sentence is NOT correct?", bad, `${why}應該是：${ok}`, pool(3).map(x => [x[1], "這句是對的。" + x[3]])));
});

const make = (id, rnd) => { R = rnd || Math.random; for (let i = 0; i < 40; i++) { const q = T[id].f(); if (new Set(q.opts).size === 4) return {...q, id, tag:T[id].tag, gen:1} } throw Error(id) };
return {ids:Object.keys(T), info:id => ({tag:T[id].tag, lv:T[id].lv, b6:T[id].b6, sub:/^k-(ok|ng)/.test(id) ? "s" : "g"}), make};
})();
