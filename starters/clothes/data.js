/* ===== Starters · Unit 5 I like clothes · bài về nhà 30/12/2026 – 5/1/2027 =====
   Buổi 1 (dạy trước 30/12): 12 từ quần áo + màu · This is a… / These are… · No, it isn't. It's…
   Buổi 2 (Chủ nhật 3/1): số nhiều s / es (dress → dresses, watch → watches) · luôn số nhiều (trousers, glasses, shoes, socks) ·
     What is this? / What are these? · Project nhánh 3: I'm wearing…
   Lộ trình: T4–T6 ôn Buổi 1 · T7 làm quen s / es trước Buổi 2 · CN ôn Buổi 2 · T2–T3 ôn cả 2 buổi.
   Ôn cũ (khoảng 1/3): Unit 4 a / an, số nhiều -es (mangoes, tomatoes), like / likes, 's.
   Project 2 mức: Mức 1 nói theo mẫu câu · Mức 2 shadowing "What Are You Wearing Today?" (LLBN English Stories, Emma và Alex).
   Quay video gửi Zalo: Thứ 4 30/12 và Thứ 7 2/1 (bài nói + shadowing, cả 2 mức).
   Bài nói: Mức 1 nói theo mẫu câu trên lớp · Mức 2 nói Project trên lớp "Me and My Friend". Cả 2 mức đều shadowing.
   Câu hỏi: giọng nam, chữ xanh dương · câu trả lời mẫu: giọng nữ, chữ hồng · chữ chạy karaoke từng từ.
   Màu trong ảnh (phải khớp câu): dress vàng, shirt xanh dương, jacket xanh lá, skirt tím, T-shirt cam, shoes nâu, socks xám,
     trousers xám, glasses đen, watch đen, handbag hồng, hat vàng · ảnh số ít / số nhiều: dress tím, handbag đỏ, jacket xanh lá,
     shirt trắng, skirt hồng, watch đen.
   Tranh Kim's Birthday Party (ls_party): Lucy váy vàng, tất trắng · Tom áo phông xanh lá, quần xám · Kim váy hồng ·
     Ann áo khoác đỏ · Dan áo khoác nâu, quần đen · Grace chân váy tím · bà Sue váy cam, túi xách đen, kính · ông Bill áo sơ mi xanh dương, kính ·
     4 chiếc tất xám trên giường · đôi giày đỏ dưới giường · váy xanh lá trên ghế · túi xách hồng của Sue.
*/
const I = n => "img/" + n + ".webp", C = n => "img/v_" + n + ".webp";
const IMG = {
  Lucy:I("p_Lucy"), Tom:I("p_Tom"), Kim:I("p_Kim"), Bill:I("p_Bill"), Grace:I("p_Grace"), Dad:I("p_Dan"), Sam:I("p_Sam"), Sue:I("p_Sue"),
  "T-shirt":C("tshirt"), shirt:C("shirt"), skirt:C("skirt"), shoes:C("shoes"), socks:C("socks"), trousers:C("trousers"),
  jacket:C("jacket"), dress:C("dress"), watch:C("watch"), glasses:C("glasses"), handbag:C("handbag"), hat:C("hat"),
  dress1:I("one_dresses"), dresses:I("pl_dresses"), handbag1:I("one_handbags"), handbags:I("pl_handbags"), jacket1:I("one_jackets"), jackets:I("pl_jackets"),
  shirt1:I("one_shirts"), shirts:I("pl_shirts"), skirt1:I("one_skirts"), skirts:I("pl_skirts"), watch1:I("one_watches"), watches:I("pl_watches"),
  party:I("ls_party"), mm:I("mm_clothes"), pj:I("pj_mindmap"),
  apple:I("f_apple"), banana:I("f_banana"), mango:I("f_mango"), orange:I("f_orange"), grapes:I("w_grapes"), eggs:I("w_eggs"), tomato:I("w_tomato2"),
  potatoes:I("w_potatoes"), cake:I("w_cake"), fish:I("fish")
};
const VI = {
  "T-shirt":"áo phông", shirt:"áo sơ mi", skirt:"chân váy", shoes:"đôi giày", socks:"đôi tất", trousers:"quần dài",
  jacket:"áo khoác", dress:"váy liền", watch:"đồng hồ đeo tay", glasses:"kính mắt", handbag:"túi xách", hat:"cái mũ",
  dresses:"những chiếc váy", watches:"những chiếc đồng hồ", handbags:"những chiếc túi xách", jackets:"những chiếc áo khoác", shirts:"những chiếc áo sơ mi", skirts:"những chiếc chân váy"
};
const CLOTHES = ["T-shirt","shirt","skirt","shoes","socks","trousers","jacket","dress","watch","glasses","handbag","hat"];
const PLURAL = ["dresses","watches","handbags","jackets","shirts","skirts"];

const mc=(q,o,a,x)=>({t:"mc",q,o,a,...x}), gap=(q,a,x)=>({t:"gap",q,a,...x}), pic=(w,x)=>({t:"pic",w,a:x&&x.a||w,...x}),
  tr=(vi,a)=>({t:"tr",vi,a}), odd=(o,a,x)=>({t:"odd",o,a,...x}), ord=(s)=>({t:"ord",s}), tf=(img,s,ok)=>({t:"tf",img,s,ok}), qa=(q,a,x)=>({t:"qa",q,a,...x});

/* ---- khung "Ôn cấu trúc" đầu tab Bài tập ---- */
const B = (t)=>`<button type='button' class='btn ghost sm' data-say="${t}">🔊</button>`;
const RULE_B1 = `<b>Buổi 1 · This is a… / These are…</b> ${B("This is a yellow dress. These are grey socks.")}<br>
1 cái: <span class="r">This is a</span> yellow dress. · <span class="r">This is an</span> orange T-shirt. (an + a e i o u)<br>
2 cái trở lên: <span class="r">These are</span> grey socks. · <span class="r">These are</span> brown shoes.<br>
Màu đứng <span class="r">trước</span> tên đồ: a <b>yellow</b> dress · Is this a red shirt? → <span class="r">No, it isn't. It's a blue shirt.</span><br>
<b>Ôn Unit 4:</b> It's <span class="r">an</span> apple. · I like mango<span class="r">es</span>.`;
const RULE_B1b = `<b>Buổi 1 · Is this…? · trousers, glasses luôn là "These are"</b> ${B("Is this a hat? Yes, it is. Is this a T-shirt? No, it isn't. It's a shirt.")}<br>
<span class="r">Is this</span> a hat? → Yes, it <span class="r">is</span>. / No, it <span class="r">isn't</span>. It's a …<br>
trousers, glasses, shoes, socks luôn đi với <span class="r">These are</span>: <span class="r">These are</span> grey trousers.<br>
<b>Ôn Unit 4:</b> Lucy <span class="r">likes</span> grapes. · This is Tom<span class="r">'s</span> T-shirt.`;
const RULE_PL = `<b>Học trước Buổi 2 · số nhiều s / es</b> ${B("This is a dress. These are dresses. This is a watch. These are watches.")}<br>
thêm <span class="r">s</span>: skirt → skirt<span class="r">s</span>, shirt → shirt<span class="r">s</span>, handbag → handbag<span class="r">s</span>, jacket → jacket<span class="r">s</span><br>
tận cùng s, ss, ch, sh, x, o thêm <span class="r">es</span>: dress → dress<span class="r">es</span>, watch → watch<span class="r">es</span> (như Unit 4: mango<span class="r">es</span>, tomato<span class="r">es</span>)<br>
<span class="r">This is a</span> dress. → <span class="r">These are</span> dress<span class="r">es</span>.`;
const RULE_B2 = `<b>Buổi 2 · What is this? / What are these?</b> ${B("What is this? It's a hat. What are these? They're glasses.")}<br>
<span class="r">What is this?</span> → It's a hat. · <span class="r">What are these?</span> → They're glasses.<br>
Luôn số nhiều: trousers, glasses, shoes, socks → <span class="r">These are</span> my trousers. (không nói "a trousers")<br>
s / es: skirt<span class="r">s</span>, jacket<span class="r">s</span> · dress<span class="r">es</span>, watch<span class="r">es</span> · <span class="r">I'm wearing</span> grey trousers.`;
const RULE_ALL = `<b>Ôn cả Buổi 1 + 2</b> ${B("This is a purple skirt. These are black watches. What are these? They're grey socks.")}<br>
<span class="r">This is a</span> purple skirt. · <span class="r">These are</span> black watch<span class="r">es</span>. · <span class="r">These are</span> grey trousers.<br>
<span class="r">Is this</span> a hat? → Yes, it is. / No, it isn't. It's a … · <span class="r">What are these?</span> → They're …<br>
<span class="r">I'm wearing</span> an orange T-shirt. · <b>Ôn Unit 4:</b> Kim <span class="r">doesn't</span> like eggs.`;

const BTD = [
{id:"hw-cl-w1d1", wk:1, shadow:true, shadowZalo:true, day:"Thứ 4", date:"2026-12-30", skill:"listen", rule:RULE_B1,
 title:"Ôn Buổi 1: 12 từ quần áo, This is a… / These are… · quay video gửi Zalo",
 vocab:CLOTHES,
 ex:[
  mc("This is ___ yellow dress.",["a","an"],0,{img:IMG.dress}),
  mc("This is ___ orange T-shirt.",["an","a"],0,{img:IMG["T-shirt"]}),
  mc("___ are grey socks.",["These","This"],0,{img:IMG.socks}),
  mc("This is a ___ shirt.",["blue","red"],0,{img:IMG.shirt}),
  pic("jacket"),
  odd(["dress","skirt","shirt","mango"],"mango",{vi:"mango là quả, 3 từ kia là quần áo"}),
  tr("Đây là đôi giày màu nâu.","These are brown shoes.")
 ],
 listen:[
  {k:"tick",h:"Listen and tick (✓) the right picture. Nghe, chọn hình đúng.",items:[
    {say:"These are grey trousers.",o:["skirt","trousers","jacket"],a:1},
    {say:"This is a purple skirt.",o:["dress","handbag","skirt"],a:2},
    {say:"These are black glasses.",o:["glasses","watch","hat"],a:0},
    {say:"Is this a red shirt? No, it isn't. It's a blue shirt.",o:["T-shirt","shirt","jacket"],a:1}]}
 ],
 game:"memory", words:CLOTHES},

{id:"hw-cl-w1d2", wk:1, shadow:true, day:"Thứ 5", date:"2026-12-31", skill:"read", rule:RULE_B1b,
 title:"Ôn Buổi 1: đọc Lucy's bedroom, Is this…?",
 ex:[
  mc("Is this a hat? – Yes, it ___.",["is","isn't"],0,{img:IMG.hat}),
  mc("Is this a handbag? – No, it isn't. It's a ___.",["watch","hat"],0,{img:IMG.watch}),
  mc("These ___ grey trousers.",["are","is"],0,{img:IMG.trousers}),
  mc("This is a ___ handbag.",["pink","black"],0,{img:IMG.handbag}),
  odd(["socks","shoes","trousers","banana"],"banana",{vi:"banana là quả, 3 từ kia là quần áo"}),
  tr("Đây có phải là cái mũ không?","Is this a hat?")
 ],
 read:{title:"Lucy's bedroom",
  text:"It's Kim's birthday party. This is Lucy's bedroom. Lucy has got a yellow dress and white socks. There's a green dress on the chair. Look at the bed! There are four grey socks on it. These are Tom's socks. Where are Tom's shoes? They're under the bed. They're red. There's a pink handbag on the floor. It's Sue's handbag.",
  img:IMG.party,
  qs:[tf(null,"Lucy has got a yellow dress.",true),tf(null,"There's a red dress on the chair.",false),tf(null,"The grey socks are Tom's socks.",true),tf(null,"Tom's shoes are on the bed.",false),
      qa("How many grey socks are there on the bed? There are ___.","four|4|four socks|four grey socks"),qa("What colour is Sue's handbag? It's ___.","pink")],
  aloud:true},
 game:"wordsearch", words:["dress","skirt","shirt","shoes","socks","jacket","watch","hat"]},

{id:"hw-cl-w1d3", wk:1, shadow:true, day:"Thứ 6", date:"2027-01-01", skill:"light", rule:RULE_B1,
 title:"Nghỉ Tết dương lịch · bài nhẹ: đánh vần từ quần áo, chép chính tả",
 ex:[
  pic("trousers"), pic("glasses"), pic("handbag"),
  mc("I like ___.",["mangoes","mangos"],0,{img:IMG.mango}),
  tr("Đây là cái váy màu vàng.","This is a yellow dress.")
 ],
 game:"spell", words:CLOTHES},

{id:"hw-cl-w1d4", wk:1, shadow:true, shadowZalo:true, day:"Thứ 7", date:"2027-01-02", skill:"listen", rule:RULE_PL,
 title:"Làm quen trước Buổi 2: số nhiều s / es (dresses, watches) · quay video gửi Zalo",
 vocab:PLURAL,
 ex:[
  mc("This is a dress. These are ___.",["dresses","dresss"],0,{img:IMG.dresses}),
  mc("This is a watch. These are ___.",["watches","watchs"],0,{img:IMG.watches}),
  mc("These are white ___.",["shirts","shirtes"],0,{img:IMG.shirts}),
  mc("___ is a red handbag.",["This","These"],0,{img:IMG.handbag1}),
  mc("I've got three ___.",["tomatoes","tomatos"],0,{img:IMG.tomato}),
  tr("Đây là những chiếc chân váy màu hồng.","These are pink skirts.")
 ],
 listen:[
  {k:"tick",h:"One or more? Listen and choose. Nghe: 1 cái hay nhiều cái? Chọn hình đúng.",items:[
    {say:"These are red handbags.",o:["handbag1","handbags"],a:1},
    {say:"This is a green jacket.",o:["jacket1","jackets"],a:0},
    {say:"These are black watches.",o:["watch1","watches"],a:1},
    {say:"This is a pink skirt.",o:["skirt1","skirts"],a:0}]}
 ],
 game:"memory", words:PLURAL},

{id:"hw-cl-w1d5", wk:1, shadow:true, day:"Chủ nhật", date:"2027-01-03", skill:"speak", rule:RULE_B2,
 title:"Ôn Buổi 2: What is this? / What are these?, luôn số nhiều, I'm wearing…",
 ex:[
  mc("What are these? – They're ___.",["glasses","a glasses"],0,{img:IMG.glasses}),
  mc("What ___ this? – It's a hat.",["is","are"],0,{img:IMG.hat}),
  mc("These are my ___.",["trousers","trouser"],0,{img:IMG.trousers}),
  mc("These are purple ___.",["dresses","dress"],0,{img:IMG.dresses}),
  tr("Tớ đang mặc một cái áo phông màu cam.","I'm wearing an orange T-shirt.|I am wearing an orange T-shirt.")
 ],
 game:"quiz", words:CLOTHES},

{id:"hw-cl-w1d6", wk:1, shadow:true, day:"Thứ 2", date:"2027-01-04", skill:"listen", rule:RULE_ALL,
 title:"Ôn cả Buổi 1 + 2: nghe tranh Kim's Birthday Party, chọn A / B / C",
 ex:[
  mc("This is a ___ skirt.",["purple","pink"],0,{img:IMG.skirt}),
  mc("These are black ___.",["watches","watch"],0,{img:IMG.watches}),
  mc("What are these? – ___ grey socks.",["They're","It's"],0,{img:IMG.socks}),
  mc("Kim ___ like eggs.",["doesn't","don't"],0,{img:IMG.eggs}),
  odd(["dresses","watches","skirts","hat"],"hat",{vi:"hat là 1 cái, 3 từ kia là số nhiều"}),
  tr("Đây là những chiếc áo khoác màu xanh lá.","These are green jackets.")
 ],
 listen:[
  {k:"abc",h:"Look at the picture Kim's Birthday Party. Listen and choose A, B or C. Đọc câu hỏi trước rồi nghe.",items:[
    {say:"Look at Grandma Sue. This is her handbag. It isn't pink. It's black.",q:"What colour is Sue's handbag?",o:["pink","red","black"],a:2},
    {say:"Look at Ann. Is this a red dress? No, it isn't. It's a red jacket.",q:"What is red?",o:["Ann's jacket","Ann's dress","Ann's hat"],a:0},
    {say:"What are these under the bed? They're Tom's shoes. They're red.",q:"What are under the bed?",o:["socks","shoes","trousers"],a:1},
    {say:"What's on the chair? It's a dress. It's green.",q:"What's on the chair?",o:["a yellow dress","a green dress","a pink skirt"],a:1}]}
 ],
 game:"wordsearch", words:CLOTHES},

{id:"hw-cl-w1d7", wk:1, shadow:true, day:"Thứ 3", date:"2027-01-05", skill:"write", rule:RULE_ALL,
 title:"Ôn tổng hợp Buổi 1 + 2: viết câu 1 cái / nhiều cái, viết về quần áo của em",
 ex:[
  mc("Is this a T-shirt? – No, it isn't. It's a ___.",["shirt","skirt"],0,{img:IMG.shirt}),
  mc("___ are my glasses.",["These","This"],0,{img:IMG.glasses}),
  mc("This is ___ apple.",["an","a"],0,{img:IMG.apple}),
  mc("These are pink ___.",["skirts","skirt"],0,{img:IMG.skirts})
 ],
 write:{h:"Nhìn 2 hình, viết 2 câu: This is a … These are …",
  items:[
   {img:IMG.dress1,img2:IMG.dresses,mark:"➜",model:"This is a purple dress. These are purple dresses.",show:"full"},
   {img:IMG.watch1,img2:IMG.watches,mark:"➜",model:"This is a black watch. These are black watches.",show:"half",half:"This is a black ___. These are black ___."},
   {img:IMG.jacket1,img2:IMG.jackets,mark:"➜",model:"This is a green jacket. These are green jackets."}],
  para:{h:"Viết vào vở 4 câu về quần áo của em",
   frame:["Hello! My name's ___.","I'm wearing a ___ ___.","These are my ___ ___.","I like my ___ ___."],
   model:"Hello! My name's Lucy. I'm wearing a yellow dress. These are my brown shoes. I like my yellow hat."}},
 game:"quiz", words:[...CLOTHES.slice(0,6),...PLURAL]}
];

/* ===== Speaking từng ngày ===== */
const SPK = {
"hw-cl-w1d1":{lesson:"Buổi 1 · This is a… / These are…", items:[
 {part:"Nhìn tranh trả lời",img:IMG.dress,q:"What's this?",vi:"Đây là gì?",st:"This is a ___ ___.",m:"This is a yellow dress.",mv:"Đây là một cái váy màu vàng."},
 {part:"Nhìn tranh trả lời",img:IMG.shoes,q:"What are these?",vi:"Đây là những gì?",st:"These are ___ ___.",m:"These are brown shoes.",mv:"Đây là đôi giày màu nâu."},
 {part:"Ôn Unit 4",img:IMG.mango,q:"Do you like mangoes?",vi:"Em có thích xoài không?",st:"Yes, I do. / No, I don't.",m:"Yes, I do. I like mangoes.",mv:"Có ạ. Tớ thích xoài."}]},
"hw-cl-w1d2":{lesson:"Buổi 1 · Is this…? · tranh Kim's Birthday Party", items:[
 {part:"Nhìn tranh trả lời",img:IMG.party,big:1,q:"Look at Lucy. Is this a pink dress?",vi:"Nhìn Lucy. Đây có phải cái váy màu hồng không?",st:"Yes, it is. / No, it isn't. It's a ___ dress.",m:"No, it isn't. It's a yellow dress.",mv:"Không. Đó là một cái váy màu vàng."},
 {part:"Nhìn tranh trả lời",img:IMG.party,big:1,q:"Look at the bed. What are these?",vi:"Nhìn cái giường. Đây là những gì?",st:"These are ___ ___.",m:"These are grey socks.",mv:"Đây là những chiếc tất màu xám."},
 {part:"Nói về em",q:"What colour are your shoes?",vi:"Giày của em màu gì?",st:"My shoes are ___.",m:"My shoes are white.",mv:"Giày của tớ màu trắng."}]},
"hw-cl-w1d3":{lesson:"Bài nhẹ ngày nghỉ", items:[
 {part:"Nhìn tranh trả lời",img:IMG.hat,q:"Is this a hat?",vi:"Đây có phải cái mũ không?",st:"Yes, it is. / No, it isn't.",m:"Yes, it is. It's a yellow hat.",mv:"Đúng rồi. Đó là một cái mũ màu vàng."},
 {part:"Nhìn tranh trả lời",img:IMG.glasses,q:"What are these?",vi:"Đây là gì?",st:"These are ___ ___.",m:"These are black glasses.",mv:"Đây là chiếc kính màu đen."}]},
"hw-cl-w1d4":{lesson:"Làm quen trước Buổi 2 · 1 cái hay nhiều cái", items:[
 {part:"Nhìn tranh trả lời",img:IMG.dress1,q:"What's this?",vi:"Đây là gì?",st:"This is a ___ ___.",m:"This is a purple dress.",mv:"Đây là một cái váy màu tím."},
 {part:"Nhìn tranh trả lời",img:IMG.dresses,q:"What are these?",vi:"Đây là những gì?",st:"These are ___ ___.",m:"These are purple dresses.",mv:"Đây là những cái váy màu tím."},
 {part:"Nhìn tranh trả lời",img:IMG.watches,q:"How many watches are there?",vi:"Có bao nhiêu chiếc đồng hồ?",st:"There are ___ watches.",m:"There are three watches.",mv:"Có ba chiếc đồng hồ."}]},
"hw-cl-w1d5":{lesson:"Buổi 2 · Mindmap Clothes", items:[
 {part:"Nhìn tranh trả lời",img:IMG.mm,big:1,q:"Look at number 3. What are these?",vi:"Nhìn ô số 3. Đây là những gì?",st:"They're ___.",m:"They're trousers.",mv:"Đó là quần dài."},
 {part:"Nhìn tranh trả lời",img:IMG.mm,big:1,q:"Look at number 4. What are these?",vi:"Nhìn ô số 4. Đây là những gì?",st:"They're ___.",m:"They're watches.",mv:"Đó là những chiếc đồng hồ."},
 {part:"Nói về em",q:"What are you wearing today?",vi:"Hôm nay em đang mặc gì?",st:"I'm wearing a ___ ___ and ___ ___.",m:"I'm wearing an orange T-shirt and grey trousers.",mv:"Tớ đang mặc áo phông màu cam và quần dài màu xám."}]},
"hw-cl-w1d6":{lesson:"Ôn cả 2 buổi · tranh Kim's Birthday Party", items:[
 {part:"Nhìn tranh trả lời",img:IMG.party,big:1,q:"Look at Grandma Sue. What colour is her dress?",vi:"Nhìn bà Sue. Váy của bà màu gì?",st:"It's ___.",m:"It's orange.",mv:"Màu cam."},
 {part:"Nhìn tranh trả lời",img:IMG.party,big:1,q:"Look at Grandpa Bill. Is this a blue shirt?",vi:"Nhìn ông Bill. Đây có phải áo sơ mi màu xanh dương không?",st:"Yes, it is. / No, it isn't.",m:"Yes, it is.",mv:"Đúng rồi."},
 {part:"Nói về em",q:"Have you got a watch?",vi:"Em có đồng hồ đeo tay không?",st:"Yes, I have. / No, I haven't.",m:"Yes, I have. It's black.",mv:"Có ạ. Nó màu đen."}]},
"hw-cl-w1d7":{lesson:"Ôn tổng hợp · nói về quần áo của em", items:[
 {part:"Nhìn tranh trả lời",img:IMG.skirts,q:"What are these?",vi:"Đây là những gì?",st:"These are ___ ___.",m:"These are pink skirts.",mv:"Đây là những cái chân váy màu hồng."},
 {part:"Nói về em",q:"What's your favourite colour?",vi:"Màu em thích nhất là màu gì?",st:"My favourite colour is ___.",m:"My favourite colour is blue.",mv:"Màu tớ thích nhất là màu xanh dương."},
 {part:"Nói về em",q:"What are you wearing today?",vi:"Hôm nay em đang mặc gì?",st:"I'm wearing ___.",m:"I'm wearing a white shirt and black trousers.",mv:"Tớ đang mặc áo sơ mi trắng và quần dài đen."}]}
};

/* ===== Project 2 mức =====
   Mức 2: shadowing video "What Are You Wearing Today? | Slow English Conversation for Beginners A1" (LLBN English Stories).
   Câu lấy đúng như video. Vài từ kiểu Mỹ (sweater, hoodie, sneakers, pants) chỉ ghi nghĩa, không bắt học. */
const VID = "9DTh8NHqlGU";
const PROJECT = {name:"What are you wearing?", vi:"Em đang mặc gì?",
  intro:`<b>Project tuần này: Shadowing</b> hội thoại "What are you wearing today?" (Emma và Alex, theo video gốc). Mỗi ngày luyện kỹ đoạn đóng khung đỏ. <b>Thứ 4 và Thứ 7</b> quay video gửi nhóm Zalo.<br><span class="small muted">Từ mới trong video (chỉ cần hiểu nghĩa): sweater = áo len · hoodie = áo nỉ có mũ · sneakers = giày thể thao · pants = quần dài (giống trousers) · comfortable = thoải mái.</span>`,
  focus:[[0],[1],[2],[0,1,2],[3],[4],[0,1,2,3,4]],
  tips:["","","","","","Đổi vai: hôm qua em nói vai nào thì hôm nay nói vai kia.","Thử nói cả bài <b>không nhìn chữ</b>: bấm 🙈 che câu, chỉ nghe rồi nói đuổi theo."],
  shadow:{vid:VID, who:{E:["👧 Emma","g"],A:["👦 Alex","b"]}, lines:[
   ["A", "Hi Emma. You look nice today. What are you wearing?", 6.5, 12.4],
   ["E", "Thanks, Alex. I'm wearing a pink sweater, blue jeans, and white sneakers.", 12.5, 18.0],
   ["E", "How about you?", 18.1, 20.5],
   ["A", "I'm wearing a blue hoodie, black pants, and white shoes.", 20.6, 25.4],
   ["E", "That looks great. Your hoodie looks very comfortable.", 25.5, 29.5],
   ["A", "Yes, it is. It's soft and warm, so I like wearing it.", 29.6, 36.4],
   ["E", "Is it cold today where you are?", 36.5, 39.5],
   ["A", "A little. That's why I brought a light jacket too.", 39.6, 44.8],
   ["E", "Good idea. I'm also wearing a small hat because it's windy.", 44.9, 49.5],
   ["A", "I like your outfit. Pink and blue look nice together.", 49.6, 55.1],
   ["E", "Thank you. I like your style too. It's simple and cool.", 55.2, 61.2],
   ["A", "Do you usually wear casual clothes to school?", 61.3, 64.9],
   ["E", "Yes, I do. I like clothes that are comfortable and easy to wear.", 65.0, 71.1]],
   parts:[["Hello · What are you wearing?",0,2],["I'm wearing…",3,5],["Jacket and hat",6,8],["I like your outfit",9,10],["Clothes for school",11,12]] },
  /* Mức 2: Project trên lớp "Me and My Friend" (mindmap 7 nhánh). Buổi 1 học nhánh 1–2, Buổi 2 học nhánh 3; nhánh 7 là câu kết. */
  class2:{name:"Me and My Friend", img:I("pj_mindmap"), parts:[
   {tag:"① Hello", st:"Hello! My name's ___.", m:"Hello! My name's Lucy.", from:1},
   {tag:"② My things", st:"This is my ___ ___. These are my ___ ___.", m:"This is my red watch. These are my black shoes.", from:1},
   {tag:"③ I'm wearing", st:"I'm wearing a ___ ___ and ___ ___.", m:"I'm wearing a red T-shirt and blue jeans.", from:2},
   {tag:"⑦ The end", st:"Thank you for listening! Any questions?", m:"Thank you for listening! Any questions?", from:1}],
   focus:[[0,1,3],[0,1,3],[0,1,3],[0,1,3],[0,1,2,3],[0,1,2,3],[0,1,2,3]]},
  lv1:[
   {frame:"This is a ___ ___.", vi:"Đây là một cái ___ màu ___.", items:[["dress","This is a yellow dress."],["shirt","This is a blue shirt."],["jacket","This is a green jacket."],["skirt","This is a purple skirt."],["T-shirt","This is an orange T-shirt."]]},
   {frame:"These are ___ ___.", vi:"Đây là những ___ màu ___.", items:[["shoes","These are brown shoes."],["socks","These are grey socks."],["trousers","These are grey trousers."],["glasses","These are black glasses."],["dresses","These are purple dresses."]]},
   {frame:"Is this a ___? – Yes, it is. ✓ / No, it isn't. It's a ___. ✗", vi:"Đây có phải ___ không? – Đúng. / Không, đó là ___.", items:[["hat","Is this a hat? Yes, it is.","✓"],["watch","Is this a handbag? No, it isn't. It's a watch.","✗"],["dress","Is this a dress? Yes, it is.","✓"],["shirt","Is this a T-shirt? No, it isn't. It's a shirt.","✗"],["handbag","Is this a handbag? Yes, it is.","✓"]]},
   {frame:"This is a ___. ➜ These are ___.", vi:"1 cái ➜ nhiều cái: thêm s hoặc es.", items:[["dress1","This is a dress. These are dresses.","→","dresses"],["watch1","This is a watch. These are watches.","→","watches"],["skirt1","This is a skirt. These are skirts.","→","skirts"],["jacket1","This is a jacket. These are jackets.","→","jackets"],["handbag1","This is a handbag. These are handbags.","→","handbags"]]},
   {frame:"I'm wearing ___.", vi:"Tớ đang mặc / đeo / đi ___.", items:[["T-shirt","I'm wearing an orange T-shirt."],["trousers","I'm wearing grey trousers."],["shoes","I'm wearing brown shoes."],["socks","I'm wearing grey socks."],["glasses","I'm wearing black glasses."]]},
   {frame:"About me: nói 5 câu về quần áo của em", vi:"Thay ___ bằng quần áo của em. Câu mẫu là của bạn Lucy.", about:true, items:[["Lucy","Hello! My name's Lucy."],["dress","I'm wearing a yellow dress."],["shoes","These are my brown shoes."],["handbag","This is my pink handbag."],["hat","I like my yellow hat."]]},
   {frame:"Ôn cả tuần: mỗi mẫu câu 1 câu", vi:"Nói lại 5 mẫu câu đã luyện từ thứ 4.", items:[["skirt","This is a purple skirt."],["socks","These are grey socks."],["watch","Is this a handbag? No, it isn't. It's a watch.","✗"],["watch1","This is a watch. These are watches.","→","watches"],["T-shirt","I'm wearing an orange T-shirt."]]}],
  adv:"bắt chước <b>giọng vui vẻ</b> của Emma và Alex: lên giọng ở câu hỏi (<i>How about you?</i>), nhấn từ màu sắc (<i>a <b>pink</b> sweater, <b>blue</b> jeans</i>), cười khi khen bạn <i>That looks great!</i>"};

/* ===== chép chính tả ===== */
const DICT={
 "hw-cl-w1d1":[["This is a yellow dress.","This is a yellow dress."],["These are grey socks.","These are grey socks."]],
 "hw-cl-w1d3":[["These are black glasses.","These are black glasses."],["This is a green jacket.","This is a green jacket."],["Lucy likes grapes.","Lucy likes grapes."]],
 "hw-cl-w1d6":[["These are black watches.","These are black watches."],["What are these? They're grey trousers.","What are these? They're grey trousers.|What are these? They are grey trousers."]]};

/* ===== Bài tập kiểu trên trường (tab Bài tập) ===== */
const MCQ=(q,o,a)=>({t:"mc",q,o,a}), DD=(q,o,a,box)=>({t:"dd",q,o,a,...(box?{box}:{})}), MISS=(w,i)=>({t:"miss",w,i});
const WS={
"hw-cl-w1d1":[
 {h:"Choose the best answer",vi:"Chọn đáp án đúng A, B, C hoặc D.",items:[
  MCQ("___ is a red jacket.",["This","These","They","Those"],0),
  MCQ("These ___ brown shoes.",["are","is","am","be"],0),
  MCQ("This is ___ orange T-shirt.",["an","a","two","some"],0),
  MCQ("It's a ___.",["skirt","skirts","a skirt","skirtes"],0),
  MCQ("Lucy ___ got a yellow dress.",["has","have","is","are"],0)]},
 {h:"Reorder the words to make sentences",vi:"Sắp xếp các từ thành câu đúng.",items:[{t:"ord",s:"This is a purple skirt."}]}],
"hw-cl-w1d2":[
 {h:"Complete the missing letters",vi:"Điền 1 chữ cái còn thiếu để thành từ đúng.",items:[MISS("jacket",2),MISS("trousers",4),MISS("glasses",3)]},
 {h:"Choose the best answer",vi:"Chọn đáp án đúng A, B, C hoặc D.",items:[
  MCQ("Is this a dress? – No, it ___. It's a skirt.",["isn't","is","aren't","not"],0),
  MCQ("These are ___ socks.",["Tom's","Toms","Tom","Tomes"],0),
  MCQ("There ___ four socks on the bed.",["are","is","has","am"],0),
  MCQ("___ are Tom's shoes? – They're under the bed.",["Where","What","Who","How"],0)]}],
"hw-cl-w1d3":[
 {h:"Choose the best answer",vi:"Chọn đáp án đúng A, B, C hoặc D.",items:[
  MCQ("These are my ___.",["trousers","trouser","a trousers","trouseres"],0),
  MCQ("This ___ my hat.",["is","are","am","be"],0),
  MCQ("My sister ___ bananas.",["likes","like","liking","is like"],0)]}],
"hw-cl-w1d4":[
 {h:"Choose the best answer",vi:"Chọn đáp án đúng A, B, C hoặc D.",items:[
  MCQ("I've got two ___.",["dresses","dresss","dress","dressies"],0),
  MCQ("These are black ___.",["watches","watchs","watch","watchies"],0),
  MCQ("These are red ___.",["handbags","handbages","handbag","a handbag"],0),
  MCQ("Two ___, please.",["potatoes","potatos","potato","potatoe"],0)]},
 {h:"Fill in the blanks",vi:"Chọn từ trong khung để điền vào chỗ trống.",items:(B=>[
  DD("This ___ a green jacket.",B,"is",B),DD("These ___ green jackets.",B,"are",B),
  DD("I like ___.",B,"skirts",B),DD("This is a pink ___.",B,"skirt",B)])(["is","are","skirts","skirt"])}],
"hw-cl-w1d5":[
 {h:"Choose the best answer",vi:"Chọn đáp án đúng A, B, C hoặc D.",items:[
  MCQ("What ___ these? – They're shoes.",["are","is","am","do"],0),
  MCQ("What is this? – ___ a watch.",["It's","They're","These","This"],0),
  MCQ("My glasses ___ black.",["are","is","am","has"],0),
  MCQ("I'm ___ a blue shirt.",["wearing","wear","wears","to wear"],0)]},
 {h:"Reorder the words to make sentences",vi:"Sắp xếp các từ thành câu đúng.",items:[{t:"ord",s:"What are these?"}]}],
"hw-cl-w1d6":[
 {h:"Choose the best answer",vi:"Chọn đáp án đúng A, B, C hoặc D.",items:[
  MCQ("This is ___ handbag. It's Grandma Sue's.",["Sue's","Sues","Sue","Suees"],0),
  MCQ("These are white ___.",["shirts","shirt","a shirt","shirtes"],0),
  MCQ("Is this your hat? – Yes, it ___.",["is","are","does","am"],0),
  MCQ("Does Tom like tomatoes? – No, he ___.",["doesn't","don't","isn't","not"],0)]},
 {h:"Reorder the words to make sentences",vi:"Sắp xếp các từ thành câu đúng.",items:[{t:"ord",s:"These are my grey trousers."}]}],
"hw-cl-w1d7":[
 {h:"Choose the best answer",vi:"Chọn đáp án đúng A, B, C hoặc D.",items:[
  MCQ("___ are my brown shoes.",["These","This","It","Is"],0),
  MCQ("This is a ___.",["watch","watches","glasses","trousers"],0),
  MCQ("What are these? – They're ___.",["socks","a sock","sock","a socks"],0),
  MCQ("I'm wearing ___ orange T-shirt.",["an","a","two","some"],0)]},
 {h:"Reorder the words to make sentences",vi:"Sắp xếp các từ thành câu đúng.",items:[{t:"ord",s:"I'm wearing a yellow dress."}]}]
};

/* ===== gắn Speaking, Project, chép chính tả, bài tập vào từng ngày ===== */
/* Phút trong trang (khoảng 15–20′) + đề Yourhomework ≈ 30′ một ngày */
const MINS={"hw-cl-w1d1":{vocab:3,ex:4,listen:4,speak:8,game:1},"hw-cl-w1d2":{ex:4,read:8,speak:6,game:1},"hw-cl-w1d3":{ex:3,listen:3,speak:3,game:2},
  "hw-cl-w1d4":{vocab:2,ex:5,listen:3,speak:8,game:1},"hw-cl-w1d5":{ex:4,speak:7,game:2},"hw-cl-w1d6":{ex:4,listen:5,speak:6,game:1},"hw-cl-w1d7":{ex:4,write:6,speak:5,game:1}};
BTD.forEach((d,i)=>{
  d.cam={p2:[],p3:{img:IMG.party,qs:[]},p4:[],proj:i}; d.spk=SPK[d.id].items; d.pre=[];
  d.mins=Object.assign({},MINS[d.id]); const m=d.mins; if(typeof ONTHI!="undefined"&&ONTHI[d.date])m.yhw=/d[45]$/.test(d.id)?20:12;
  if(DICT[d.id]){d.listen=d.listen||[];d.listen.push({k:"write",h:"Dictation. Listen and write the sentences. Nghe chép chính tả: mỗi câu đọc 2 lần, em bấm 🔊 nghe lại bao nhiêu lần cũng được. Viết cả câu, nhớ chữ hoa và dấu chấm.",items:DICT[d.id].map(([t,a])=>({say:t+" ... "+t,a,sent:1}))});m.listen=(m.listen||0)+3}
  if(WS[d.id]){d.ws=[{h:"Look, choose and write",vi:"Nhìn hình, chọn đáp án, viết từ hoặc dịch câu sang tiếng Anh.",items:d.ex},...WS[d.id]]}
});

/* ===== Đảo vị trí đáp án đúng (cố định theo nội dung câu, mở lại trang vẫn giữ nguyên thứ tự) ===== */
(function(){const h=s=>{let x=7;for(const c of String(s))x=(x*31+c.charCodeAt(0))>>>0;return x};
 const done=new Set();
 const mix=it=>{if(!it||done.has(it)||!Array.isArray(it.o))return;done.add(it);
  if(it.t=="mc"&&typeof it.a=="number"){const ok=it.o[it.a],n=it.o.length,want=h(it.q+it.o.join())%n,rest=it.o.filter((_,i)=>i!==it.a);rest.splice(want,0,ok);it.o=rest;it.a=want}
  else if(it.t=="odd"){const n=it.o.length,want=h(it.o.join())%n,rest=it.o.filter(x=>x!==it.a);rest.splice(want,0,it.a);it.o=rest}};
 BTD.forEach(d=>{(d.ex||[]).forEach(mix);(d.ws||[]).forEach(s=>(s.items||[]).forEach(mix))});
})();
