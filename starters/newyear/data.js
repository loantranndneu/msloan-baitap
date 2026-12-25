/* ===== Starters · bài về nhà 1 tuần (28/12/2026 – 3/1/2027) =====
   Ôn toàn bộ Unit 4 Food: Buổi 1 trái cây, a / an, What's this? / What are they? · Buổi 2 rau củ, số nhiều, has got, 's ·
   Buổi 3 bữa ăn, Would you like some…? · Buổi 4 I eat / he eats · Buổi 5 like / likes, Spot the Difference A/B.
   Project: hội thoại video "What's Your Favorite Food?" (Daily English Talks, Anna và Mike).
   Học trước Unit 5: 11 từ quần áo + This is / These are (3 từ mỗi ngày).
   Yourhomework: 5 đề minh họa học kì 1 (yourhomework, Mã 001–005) và 4 đề Eviedu (Mã 105–108), xem ONTHI trong index.html.
   Nhân vật dùng chung (như giáo án Buổi 5):
     Lucy: likes bananas, grapes · doesn't like onions · Picture A: a mango, Picture B: an orange
     Tom (em trai Lucy): likes burgers and chips · doesn't like tomatoes · quần áo xanh dương (A) / xanh lá (B)
     Grandpa Bill: likes fish · doesn't like sausages · ăn trứng bữa sáng (A: 2 eggs, B: 3 eggs)
     Kim: likes bananas · doesn't like eggs · Grace (mẹ): likes apples, pears · doesn't like sausages
     Dan (bố): eats fish and rice for dinner · doesn't like cake
   Spot the Difference: A = breakfast (7 giờ), cat under the table, 3 bananas · B = lunch (12 giờ), cat on the chair, 2 apples.
*/
const I = n => "img/" + n + ".webp", C = n => "img/v_" + n + ".webp";
const IMG = {
  Lucy:I("p_Lucy"), Tom:I("p_Tom"), Kim:I("p_Kim"), Bill:I("p_Bill"), Grace:I("p_Grace"), Dad:I("p_Dan"), Sam:I("p_Sam"),
  apple:I("f_apple"), banana:I("f_banana"), mango:I("f_mango"), orange:I("f_orange"), grapes:I("w_grapes"), pear:I("f_pear"),
  eggs:I("w_eggs"), onion:I("w_onion2"), sausage:I("w_sausage"), rice:I("w_rice"), bread:I("w_bread"), peas:I("w_peas"), carrot:I("w_carrot"),
  cake:I("w_cake"), milk:I("w_milk"), chicken:I("w_chicken"), "burger and chips":I("w_burger_chips"), tomato:I("w_tomato2"), potatoes:I("w_potatoes"),
  salad:I("w_salad"), "ice cream":I("w_ice_cream"), fish:I("fish"),
  breakfast:I("w_breakfast"), lunch:I("w_lunch"), dinner:I("w_dinner"),
  sdA:I("sd_A"), sdB:I("sd_B"), lsu4:I("ls_u4"),
  "T-shirt":C("tshirt"), shirt:C("shirt"), skirt:C("skirt"), shoes:C("shoes"), socks:C("socks"), trousers:C("trousers"),
  jacket:C("jacket"), dress:C("dress"), watch:C("watch"), glasses:C("glasses"), handbag:C("handbag")
};
const VI = {
  "T-shirt":"áo phông", shirt:"áo sơ mi", skirt:"chân váy", shoes:"đôi giày", socks:"đôi tất", trousers:"quần dài",
  jacket:"áo khoác", dress:"váy liền", watch:"đồng hồ đeo tay", glasses:"kính mắt", handbag:"túi xách",
  apple:"quả táo", banana:"quả chuối", mango:"quả xoài", orange:"quả cam", grapes:"chùm nho", pear:"quả lê", eggs:"trứng", onion:"củ hành",
  sausage:"xúc xích", rice:"cơm", bread:"bánh mì", peas:"đậu Hà Lan", fish:"cá", cake:"bánh ngọt", milk:"sữa", chicken:"thịt gà",
  "burger and chips":"bánh mì kẹp và khoai tây chiên", breakfast:"bữa sáng", lunch:"bữa trưa", dinner:"bữa tối"
};
const CLOTHES = ["T-shirt","shirt","skirt","shoes","socks","trousers","jacket","dress","watch","glasses","handbag"];
const FOOD = ["banana","grapes","onion","eggs","fish","sausage","mango","orange","apple","rice","bread","peas"];

const mc=(q,o,a,x)=>({t:"mc",q,o,a,...x}), gap=(q,a,x)=>({t:"gap",q,a,...x}), pic=(w,x)=>({t:"pic",w,a:x&&x.a||w,...x}),
  tr=(vi,a)=>({t:"tr",vi,a}), odd=(o,a,x)=>({t:"odd",o,a,...x}), ord=(s)=>({t:"ord",s}), tf=(img,s,ok)=>({t:"tf",img,s,ok}), qa=(q,a,x)=>({t:"qa",q,a,...x});

/* ---- khung "Ôn cấu trúc" đầu tab Bài tập ---- */
const B = (t)=>`<button type='button' class='btn ghost sm' data-say="${t}">🔊</button>`;
const RULE_LIKE = `<b>Ôn cấu trúc Buổi 5 · like / likes</b> ${B("Kim likes bananas, but she doesn't like eggs. Does Kim like eggs? No, she doesn't.")}<br>
I / You / We / They <span class="r">like</span> · He / She / Kim <span class="r">likes</span> · I <span class="r">don't</span> like · She <span class="r">doesn't</span> like<br>
<span class="r">Do</span> you like fish? → Yes, I <span class="r">do</span>. / No, I <span class="r">don't</span>. · <span class="r">Does</span> Kim like eggs? → Yes, she <span class="r">does</span>. / No, she <span class="r">doesn't</span>.<br>
Thích nói chung dùng số nhiều: I like mango<span class="r">es</span>, banana<span class="r">s</span>.<br>
<b>Unit 5:</b> <span class="r">This is</span> a T-shirt. (1 cái) · <span class="r">These are</span> socks. (2 cái trở lên)`;
const RULE_FRUIT = `<b>Ôn cấu trúc Buổi 1 · a / an · What's this? · What are they?</b> ${B("What's this? It's an orange. What are they? They're grapes. Lucy has got two pears.")}<br>
What's this? → It's <span class="r">a</span> mango. / It's <span class="r">an</span> orange. (an + a e i o u) · What are they? → <span class="r">They're</span> grapes.<br>
Lucy <span class="r">has got</span> two pears. · I <span class="r">have got</span> an apple. · Kim <span class="r">likes</span> bananas.<br>
<b>Unit 5:</b> <span class="r">This is</span> a T-shirt. (1 cái) · <span class="r">These are</span> socks. (2 cái trở lên)`;
const RULE_PL = `<b>Ôn cấu trúc Buổi 2 · số nhiều · 's</b> ${B("I've got three tomatoes and two potatoes. This is Lucy's banana.")}<br>
thêm <span class="r">s</span>: apple<span class="r">s</span>, carrot<span class="r">s</span> · o, ch, sh, s, x thêm <span class="r">es</span>: tomato<span class="r">es</span>, potato<span class="r">es</span>, sandwich<span class="r">es</span><br>
Lucy<span class="r">'s</span> banana = quả chuối <span class="r">của</span> Lucy · There <span class="r">is</span> a mango. · There <span class="r">are</span> three bananas.<br>
<b>Unit 5:</b> trousers, shoes, socks, glasses luôn đi với <span class="r">are</span>: <span class="r">These are</span> my shoes.`;
const RULE_MEAL = `<b>Ôn cấu trúc Buổi 3–4 · Would you like…? · eat / eats</b> ${B("Would you like some rice? Yes, please. Dan eats fish and rice for dinner.")}<br>
<span class="r">Would you like</span> some rice? → Yes, <span class="r">please</span>. / No, <span class="r">thank you</span>. · Would you like <span class="r">an</span> egg?<br>
I <span class="r">eat</span> bread <span class="r">for</span> breakfast. · Dan <span class="r">eats</span> fish and rice <span class="r">for</span> dinner. · What <span class="r">does</span> Kim eat?<br>
<b>Unit 5:</b> <span class="r">This is</span> a jacket. · <span class="r">These are</span> trousers.`;
const RULE_SD = `<b>Ôn cấu trúc Buổi 5 · Spot the Difference</b> ${B("In Picture A, the cat is under the table. But in Picture B, it's on the chair.")}<br>
In Picture A, … <span class="r">But</span> in Picture B, … · Bill <span class="r">has got</span> two eggs. · <span class="r">There is</span> a mango. · <span class="r">There are</span> three bananas.<br>
a + phụ âm: <span class="r">a</span> mango · an + nguyên âm (a e i o u): <span class="r">an</span> orange, <span class="r">an</span> apple<br>
<b>Unit 5:</b> trousers, shoes, socks, glasses luôn đi với <span class="r">are</span>: <span class="r">These are</span> my shoes.`;
const RULE_EAT = `<b>Ôn cấu trúc Buổi 4 · eat / eats</b> ${B("What do you eat for breakfast? I eat bread and eggs. Dan eats fish and rice for dinner.")}<br>
I <span class="r">eat</span> bread <span class="r">for</span> breakfast. · Dan <span class="r">eats</span> fish and rice <span class="r">for</span> dinner.<br>
What <span class="r">do</span> you eat for lunch? · What <span class="r">does</span> Kim eat? → She <span class="r">eats</span> a banana. · My favourite meal <span class="r">is</span> dinner.<br>
<b>Unit 5:</b> <span class="r">This is</span> a jacket. · <span class="r">These are</span> trousers.`;

const BTD = [
{id:"hw-ny-w1d1", wk:1, shadow:true, day:"Thứ 2", date:"2026-12-28", skill:"listen", rule:RULE_FRUIT,
 title:"Ôn Unit 4 (Buổi 1 + 5): trái cây, a / an, like · nghe chọn hình & chép chính tả",
 ex:[
  mc("What's this? It's ___ orange.",["an","a"],0,{img:IMG.orange}),
  mc("What are they? ___ grapes.",["They're","It's"],0,{img:IMG.grapes}),
  mc("Kim ___ bananas.",["likes","like"],0,{img:IMG.Kim}),
  mc("This ___ a skirt.",["is","are"],0,{img:IMG.skirt}),
  pic("mango"),
  odd(["T-shirt","skirt","shirt","mango"],"mango",{vi:"mango là quả, 3 từ kia là quần áo"}),
  tr("Lucy không thích hành.","Lucy doesn't like onions.|Lucy does not like onions.")
 ],
 listen:[
  {k:"tick",h:"Listen and tick (✓) the food the person likes. Nghe, chọn món người đó THÍCH.",items:[
    {say:"Kim doesn't like eggs. She likes bananas.",o:["eggs","banana","grapes"],a:1},
    {say:"Lucy likes grapes, but she doesn't like onions.",o:["onion","grapes","sausage"],a:1},
    {say:"Bill doesn't like sausages. He likes fish.",o:["sausage","mango","fish"],a:2},
    {say:"Tom likes burgers and chips.",o:["burger and chips","eggs","onion"],a:0}]},
  {k:"tick",h:"Look at Picture A and Picture B. Listen and choose A or B. Nhìn 2 tranh, nghe rồi chọn tranh đúng.",items:[
    {say:"Bill has got three eggs.",o:["sdA","sdB"],a:1},
    {say:"The cat is under the table.",o:["sdA","sdB"],a:0},
    {say:"There are two apples in the bowl.",o:["sdA","sdB"],a:1},
    {say:"Lucy has got a mango.",o:["sdA","sdB"],a:0}]}
 ],
 game:"memory", words:FOOD},

{id:"hw-ny-w1d2", wk:1, shadow:true, day:"Thứ 3", date:"2026-12-29", skill:"read", rule:RULE_PL,
 title:"Ôn Unit 4 (Buổi 2): rau củ, số nhiều, has got · đọc Breakfast at Lucy's house",
 ex:[
  mc("I've got three ___.",["tomatoes","tomatos"],0,{img:IMG.tomato}),
  mc("Two ___, please.",["potatoes","potatos"],0,{img:IMG.potatoes}),
  gap("There ___ three bananas in the bowl.","are",{box:["is","are"],img:IMG.sdA}),
  mc("Lucy has got ___ orange.",["an","a"],0,{img:IMG.orange}),
  mc("These ___ shoes.",["are","is"],0,{img:IMG.shoes}),
  odd(["carrot","tomato","onion","socks"],"socks",{vi:"socks là tất, 3 từ kia là rau củ"}),
  tr("Con mèo ở dưới cái bàn.","The cat is under the table.|The cat's under the table.")
 ],
 read:{title:"Breakfast at Lucy's house",
  text:"It's seven o'clock. It's breakfast time at Lucy's house. Grandpa Bill has got two eggs. He eats eggs for breakfast every day. Lucy has got a mango. She likes mangoes, but she doesn't like onions. Tom's clothes are blue. He doesn't like eggs. He likes bananas. There are three bananas in the bowl. Where's the cat? It's under the table!",
  img:IMG.sdA,
  qs:[tf(null,"It's lunch time.",false),tf(null,"Grandpa Bill has got two eggs.",true),tf(null,"Lucy doesn't like mangoes.",false),tf(null,"The cat is on the chair.",false),
      qa("How many bananas are there in the bowl? There are ___.","three|3|three bananas"),qa("What colour are Tom's clothes? They're ___.","blue")],
  aloud:true},
 game:"wordsearch", words:["eggs","mango","banana","orange","apple","breakfast","lunch","grapes"]},

{id:"hw-ny-w1d3", wk:1, shadow:true, day:"Thứ 4", date:"2026-12-30", skill:"listen", rule:RULE_MEAL,
 title:"Ôn Unit 4 (Buổi 3–4): bữa ăn, Would you like…?, eat / eats · nghe & sách trang 43",
 ex:[
  mc("Would you like some rice? – Yes, ___.",["please","I do"],0,{img:IMG.rice}),
  mc("Dan ___ fish and rice for dinner.",["eats","eat"],0,{img:IMG.Dad}),
  mc("What ___ you eat for breakfast?",["do","does"],0,{img:IMG.breakfast}),
  mc("This is a ___.",["jacket","dress"],0,{img:IMG.jacket}),
  odd(["breakfast","lunch","dinner","dress"],"dress",{vi:"dress là váy, 3 từ kia là bữa ăn"}),
  tr("Tớ ăn bánh mì và trứng vào bữa sáng.","I eat bread and eggs for breakfast.|For breakfast, I eat bread and eggs.|I have bread and eggs for breakfast.")
 ],
 listen:[
  {k:"abc",h:"Listen and choose A, B or C. Đọc câu hỏi trước rồi nghe.",items:[
    {say:"What's your favourite food, Tom? ... I like burgers and chips. I don't like tomatoes.",q:"What's Tom's favourite food?",o:["burgers and chips","tomatoes","fish"],a:0},
    {say:"What does Dan eat for dinner? ... He eats fish and rice. He doesn't eat cake.",q:"What does Dan eat for dinner?",o:["cake","fish and rice","bread and eggs"],a:1},
    {say:"Does Kim like eggs? ... No, she doesn't. She likes bananas.",q:"What does Kim like?",o:["eggs","milk","bananas"],a:2},
    {say:"What's Grace's favourite fruit? ... Apples. She likes pears too, but she doesn't like sausages.",q:"What doesn't Grace like?",o:["sausages","apples","pears"],a:0}]}
 ],
 book:{p:43,task:"Trang 43, bài <b>H. Listen and number the picture</b>: nghe Track 11, đánh số 1–5 vào ô dưới mỗi hình. Nghe 2 lần. <a class='btn blue sm' href='https://drive.google.com/file/d/1RmWjGtpr2bM8vQNZyOKXWp6VqoXVeTT4/view' target='_blank' rel='noopener'>🔊 Nghe Track 11</a>"},
 game:"spell", words:["eggs","rice","fish","bread","banana","mango","onion","peas"]},

{id:"hw-ny-w1d4", wk:1, shadow:true, shadowZalo:true, day:"Thứ 5", date:"2026-12-31", skill:"speak", rule:RULE_LIKE,
 title:"Ôn Unit 4 (Buổi 5): Spot the Difference, Who likes what? · quay video Shadowing gửi Zalo",
 ex:[
  mc("Do you like peas? – No, I ___.",["don't","doesn't"],0,{img:IMG.peas}),
  gap("In Picture A, the cat is under the table. But in Picture B, it ___ on the chair.","is",{box:["is","are"],img:IMG.sdB}),
  mc("___ are glasses.",["These","This"],0,{img:IMG.glasses}),
  mc("This is a ___.",["handbag","watch"],0,{img:IMG.handbag}),
  tr("Bố tớ thích cá.","My dad likes fish.")
 ],
 game:"quiz", words:FOOD},

{id:"hw-ny-w1d5", wk:1, shadow:true, day:"Thứ 6", date:"2027-01-01", skill:"write", rule:RULE_SD,
 title:"Nghỉ Tết dương lịch · bài nhẹ: ôn cả Unit 4, viết 3 câu Spot the Difference",
 vocab:CLOTHES,
 ex:[
  mc("In Picture B, Bill has got ___ eggs.",["three","two"],0,{img:IMG.sdB}),
  mc("These are my ___.",["trousers","jacket"],0,{img:IMG.trousers}),
  mc("Would you like ___ apple?",["an","a"],0,{img:IMG.apple}),
  odd(["jacket","dress","skirt","rice"],"rice",{vi:"rice là cơm, 3 từ kia là quần áo"})
 ],
 write:{h:"Nhìn 2 tranh, viết câu: In Picture A, … But in Picture B, …",
  items:[
   {img:IMG.sdA,img2:IMG.sdB,mark:"🕖",model:"In Picture A, it's breakfast. But in Picture B, it's lunch.",show:"full"},
   {img:IMG.sdA,img2:IMG.sdB,mark:"🐱",model:"In Picture A, the cat is under the table. But in Picture B, it's on the chair.",show:"half",half:"In Picture A, the cat is ___ the table. But in Picture B, it's ___ the chair."},
   {img:IMG.sdA,img2:IMG.sdB,mark:"🍊",model:"In Picture A, Lucy has got a mango. But in Picture B, she's got an orange."}],
  para:{h:"Viết vào vở 3 câu khác nhau giữa 2 tranh (không cần viết lại 3 câu trên)",
   frame:["In Picture A, Bill has got ___ eggs. But in Picture B, he's got ___ eggs.","In Picture A, there are three ___ in the bowl. But in Picture B, there are two ___.","In Picture A, Tom's clothes are ___. But in Picture B, they're ___."],
   model:"In Picture A, Bill has got two eggs. But in Picture B, he's got three eggs. In Picture A, there are three bananas in the bowl. But in Picture B, there are two apples. In Picture A, Tom's clothes are blue. But in Picture B, they're green."}},
 game:"memory", words:CLOTHES},

{id:"hw-ny-w1d6", wk:1, shadow:true, shadowZalo:true, day:"Thứ 7", date:"2027-01-02", skill:"light", rule:RULE_EAT,
 title:"Ôn cả Unit 4: mini test nói · quay video Shadowing cả bài gửi Zalo",
 ex:[
  mc("What are they? They're ___.",["carrots","carrot"],0,{img:IMG.carrot}),
  mc("Would you like some cake? – No, ___.",["thank you","please"],0,{img:IMG.cake}),
  mc("Kim ___ eat eggs.",["doesn't","don't"],0,{img:IMG.Kim}),
  mc("___ is a T-shirt.",["This","These"],0,{img:IMG["T-shirt"]}),
  tr("Đây là đôi tất của tớ.","These are my socks.")
 ],
 game:"wordsearch", words:CLOTHES},

{id:"hw-ny-w1d7", wk:1, shadow:true, day:"Chủ nhật", date:"2027-01-03", skill:"light", rule:RULE_LIKE,
 title:"Ôn tổng hợp cả Unit 4 + từ quần áo Unit 5 · luyện Shadowing cả bài",
 ex:[
  mc("Do you like grapes? – Yes, I ___.",["do","does"],0,{img:IMG.grapes}),
  mc("Grandpa Bill ___ eggs for breakfast.",["eats","eat"],0,{img:IMG.Bill}),
  mc("My mum ___ apples and pears.",["likes","like"],0,{img:IMG.Grace}),
  mc("These ___ my glasses.",["are","is"],0,{img:IMG.glasses}),
  tr("Mẹ tớ không thích xúc xích.","My mum doesn't like sausages.|My mum does not like sausages.")
 ],
 game:"quiz", words:CLOTHES}
];

/* ===== Speaking từng ngày ===== */
const SPK = {
"hw-ny-w1d1":{lesson:"Buổi 5 · Who likes what?", items:[
 {part:"Nhìn tranh trả lời",img:IMG.Bill,q:"Look at Bill. Does he like fish?",vi:"Nhìn ông Bill. Ông có thích cá không?",st:"Yes, he does. / No, he doesn't.",m:"Yes, he does. He likes fish.",mv:"Có ạ. Ông thích cá."},
 {part:"Nhìn tranh trả lời",img:IMG.Kim,q:"Look at Kim. Does she like eggs?",vi:"Nhìn Kim. Bạn ấy có thích trứng không?",st:"Yes, she does. / No, she doesn't. She likes ___.",m:"No, she doesn't. She likes bananas.",mv:"Không. Bạn ấy thích chuối."},
 {part:"Nói về em",q:"What fruit do you like?",vi:"Em thích quả gì?",st:"I like ___.",m:"I like mangoes and grapes.",mv:"Tớ thích xoài và nho."}]},
"hw-ny-w1d2":{lesson:"Buổi 5 · Picture A", items:[
 {part:"Nhìn tranh trả lời",img:IMG.sdA,big:1,q:"Look at Picture A. Is the cat on the chair?",vi:"Nhìn tranh A. Con mèo có ở trên ghế không?",st:"Yes, it is. / No, it isn't. It's ___.",m:"No, it isn't. It's under the table.",mv:"Không. Nó ở dưới cái bàn."},
 {part:"Nhìn tranh trả lời",img:IMG.sdA,big:1,q:"How many eggs has Bill got?",vi:"Ông Bill có mấy quả trứng?",st:"He's got ___ eggs.",m:"He's got two eggs.",mv:"Ông có hai quả trứng."},
 {part:"Nói về em",q:"Do you like eggs for breakfast?",vi:"Em có thích ăn trứng vào bữa sáng không?",st:"Yes, I do. / No, I don't.",m:"Yes, I do.",mv:"Có ạ."}]},
"hw-ny-w1d3":{lesson:"Buổi 5 · Picture B + Buổi 4", items:[
 {part:"Nhìn tranh trả lời",img:IMG.sdB,big:1,q:"Look at Picture B. What's in the bowl?",vi:"Nhìn tranh B. Trong bát có gì?",st:"There are ___.",m:"There are two apples.",mv:"Có hai quả táo."},
 {part:"Nhìn tranh trả lời",img:IMG.sdB,big:1,q:"Has Lucy got a mango?",vi:"Lucy có quả xoài không?",st:"Yes, she has. / No, she hasn't. She's got ___.",m:"No, she hasn't. She's got an orange.",mv:"Không. Bạn ấy có một quả cam."},
 {part:"Nói về em",q:"What does your mum eat for dinner?",vi:"Mẹ em ăn gì vào bữa tối?",st:"She eats ___ and ___ for dinner.",m:"She eats rice and fish for dinner.",mv:"Mẹ tớ ăn cơm và cá vào bữa tối."}]},
"hw-ny-w1d4":{lesson:"Buổi 5 · Spot the Difference", items:[
 {part:"Nhìn tranh trả lời",img:IMG.sdA,img2:IMG.sdB,big:1,q:"Look at the clock in Picture A and Picture B.",vi:"Nhìn đồng hồ ở tranh A và tranh B. Nói điểm khác nhau.",st:"In Picture A, it's ___. But in Picture B, it's ___.",m:"In Picture A, it's breakfast. But in Picture B, it's lunch.",mv:"Ở tranh A là bữa sáng. Nhưng ở tranh B là bữa trưa."},
 {part:"Nhìn tranh trả lời",img:IMG.sdB,big:1,q:"Look at Tom's clothes in Picture A and Picture B.",vi:"Nhìn quần áo của Tom ở 2 tranh. Nói điểm khác nhau.",st:"In Picture A, Tom's clothes are ___. But in Picture B, they're ___.",m:"In Picture A, Tom's clothes are blue. But in Picture B, they're green.",mv:"Ở tranh A quần áo của Tom màu xanh dương. Nhưng ở tranh B màu xanh lá."},
 {part:"Nói về em",q:"Who likes what in your family?",vi:"Người nhà em thích món gì, không thích món gì?",st:"My ___ likes ___, but he / she doesn't like ___.",m:"My dad likes fish, but he doesn't like cake.",mv:"Bố tớ thích cá, nhưng bố không thích bánh ngọt."},
 {part:"Nói về em",q:"What's your favourite meal?",vi:"Bữa ăn em thích nhất là bữa nào?",st:"My favourite meal is ___.",m:"My favourite meal is dinner.",mv:"Bữa tớ thích nhất là bữa tối."}]},
"hw-ny-w1d5":{lesson:"Bài nhẹ ngày nghỉ", items:[
 {part:"Nhìn tranh trả lời",img:IMG.sdB,big:1,q:"Look at Picture B. Is it breakfast?",vi:"Nhìn tranh B. Đây có phải bữa sáng không?",st:"Yes, it is. / No, it isn't. It's ___.",m:"No, it isn't. It's lunch.",mv:"Không. Đó là bữa trưa."},
 {part:"Từ mới Unit 5",img:IMG["T-shirt"],q:"What's this?",vi:"Đây là gì?",st:"This is a ___.",m:"This is a T-shirt.",mv:"Đây là một chiếc áo phông."}]},
"hw-ny-w1d6":{lesson:"Mini test cuối tuần · tranh Lunch at Grandma's house", items:[
 {part:"Nhìn tranh trả lời",img:IMG.lsu4,big:1,q:"Look at the clock. Is it breakfast?",vi:"Nhìn đồng hồ. Đây có phải bữa sáng không?",st:"Yes, it is. / No, it isn't. It's ___.",m:"No, it isn't. It's lunch.",mv:"Không. Đó là bữa trưa."},
 {part:"Nhìn tranh trả lời",img:IMG.lsu4,big:1,q:"What has Grace got?",vi:"Grace có gì?",st:"She's got ___ and ___.",m:"She's got two eggs and some bread.",mv:"Bạn ấy có hai quả trứng và ít bánh mì."},
 {part:"Từ mới Unit 5",img:IMG.socks,q:"What are these?",vi:"Đây là những gì?",st:"These are ___.",m:"These are socks.",mv:"Đây là đôi tất."}]},
"hw-ny-w1d7":{lesson:"Mini test cuối tuần · tranh Lunch at Grandma's house", items:[
 {part:"Nhìn tranh trả lời",img:IMG.lsu4,big:1,q:"Look at Sam's plate. What are these?",vi:"Nhìn đĩa của Sam. Đây là những gì?",st:"They're ___ and ___.",m:"They're potatoes and carrots.",mv:"Đó là khoai tây và cà rốt."},
 {part:"Nhìn tranh trả lời",img:IMG.lsu4,big:1,q:"Look at Kim. What does she eat?",vi:"Nhìn bé Kim. Bé ăn gì?",st:"She eats ___.",m:"She eats a banana.",mv:"Bé ăn một quả chuối."},
 {part:"Từ mới Unit 5",img:IMG.jacket,q:"What's this?",vi:"Đây là gì?",st:"This is a ___.",m:"This is a jacket.",mv:"Đây là một chiếc áo khoác."}]}
};

/* ===== Project: hội thoại "What's Your Favorite Food?" (video Daily English Talks, Anna và Mike) =====
   Mỗi ngày luyện 1 đoạn hội thoại (câu mẫu lấy từ video, viết theo chính tả Anh: favourite), cuối tuần thu cả bài. */
const VID = "tFVeq1APtGc";
const PROJECT = {name:"What's your favourite food?", vi:"Món ăn em thích nhất",
  intro:`<b>Project tuần này: Shadowing</b> đoạn hội thoại về món ăn yêu thích (Anna và Mike, theo video gốc). Mỗi ngày luyện kỹ đoạn đóng khung đỏ. <b>Thứ 5 và thứ 7</b> quay video gửi nhóm Zalo.`,
  parts:[
   {tag:"👋 Hello", st:"A: Hi ___. How are you today? · B: I'm good, thanks. How about you? · A: I'm great. I'm a little hungry. · B: Me, too. Let's talk about food.", m:"Hi Mike. How are you today? I'm good, thanks. How about you? I'm great. I'm a little hungry. Me, too. Let's talk about food."},
   {tag:"🍕 Favourite food", st:"A: What's your favourite food? · B: My favourite food is ___. What about you? · A: I love ___.", m:"What's your favourite food? My favourite food is pizza. What about you? I love fried chicken."},
   {tag:"🍜 Other food", st:"A: What other foods do you like? · B: I really like ___. · A: What do you eat often? · B: I often eat ___ with ___.", m:"What other foods do you like? I really like noodles. What do you eat often? I often eat rice with vegetables and meat."},
   {tag:"🍰 Cake and ice cream", st:"A: Do you like chocolate cake? · B: Yes, I do. / No, I don't. I like ___.", m:"Do you like chocolate cake? No, I don't. I like ice cream."},
   {tag:"🥭 Fruit", st:"A: Do you like fruit? · B: Yes, I love fruit, especially ___. · A: ___ are my favourite fruit, too. · B: Let's go and enjoy our favourite foods!", m:"Do you like fruit? Yes, I love fruit, especially mangoes. Mangoes are my favourite fruit, too. Let's go and enjoy our favourite foods!"}],
  focus:[[0],[1],[2],[3],[4],[0,1,2,3,4],[0,1,2,3,4]],
  shadow:{vid:VID, lines:[
   ["A", "Hi Mike. How are you today?", 14.2, 16.8],
   ["M", "Hi Anna. I'm good. Thanks. How about you?", 17.3, 21.4],
   ["A", "I'm great. I'm feeling a little hungry though.", 21.9, 25.9],
   ["M", "Me, too. Let's talk about food.", 26.3, 29.6],
   ["A", "Good idea. What's your favourite food?", 30.6, 34.3],
   ["M", "My favourite food is pizza.", 35.0, 38.3],
   ["A", "Pizza? That sounds delicious.", 39.0, 41.8],
   ["M", "Yes. I really love pizza. What about you?", 42.8, 47.3],
   ["A", "I love fried chicken.", 47.6, 50.1],
   ["M", "What other foods do you like?", 98.3, 100.7],
   ["A", "I really like noodles.", 101.5, 103.8],
   ["A", "What about you? What do you eat often?", 120.0, 122.9],
   ["M", "I often eat rice with vegetables and meat.", 123.5, 127.9],
   ["M", "Thanks. What's your favourite dessert?", 165.4, 168.9],
   ["A", "I love chocolate cake.", 169.6, 172.9],
   ["M", "Chocolate cake is so good.", 173.4, 176.1],
   ["A", "What about you?", 176.8, 178.1],
   ["M", "I prefer ice cream.", 178.7, 180.9],
   ["A", "Do you like fruit?", 195.6, 197.0],
   ["M", "Yes, I love fruit, especially mangoes.", 197.6, 203.1],
   ["A", "Mangoes are my favourite fruit, too. They're sweet and juicy.", 204.2, 210.1],
   ["M", "Perfect. Let's go and enjoy our favourite foods.", 228.1, 232.3]],
   parts:[["Hello",0,3],["Favourite food",4,8],["Other food",9,12],["Dessert: cake and ice cream",13,17],["Fruit",18,21]], zaloParts:"1–4",
   },
  adv:"bắt chước cả <b>nét mặt và cử chỉ</b> như Anna và Mike trong video: lên giọng ở câu hỏi (<i>Pizza?</i>), nhấn mạnh từ quan trọng (<i>I <b>really</b> love pizza</i>), cười khi nói <i>That sounds delicious!</i>"};

/* ===== Từ học trước Unit 5 (3 từ mỗi ngày) ===== */
const PRE = {"hw-ny-w1d1":["T-shirt","shirt","skirt"],"hw-ny-w1d2":["shoes","socks","trousers"],"hw-ny-w1d3":["jacket","dress","watch"],"hw-ny-w1d4":["glasses","handbag"]};

/* ===== chép chính tả ===== */
const DICT={
 "hw-ny-w1d1":[["Kim likes bananas.","Kim likes bananas."],["Bill doesn't like sausages.","Bill doesn't like sausages.|Bill does not like sausages."]],
 "hw-ny-w1d3":[["Dan eats fish and rice for dinner.","Dan eats fish and rice for dinner."],["What do you eat for breakfast?","What do you eat for breakfast?"]]};

/* ===== Bài tập kiểu trên trường (tab Bài tập) ===== */
const MCQ=(q,o,a)=>({t:"mc",q,o,a}), DD=(q,o,a,box)=>({t:"dd",q,o,a,...(box?{box}:{})}), MISS=(w,i)=>({t:"miss",w,i});
const WS={
"hw-ny-w1d1":[
 {h:"Choose the best answer",vi:"Chọn đáp án đúng A, B, C hoặc D.",items:[
  MCQ("It's ___ apple.",["an","a","two","some"],0),
  MCQ("Lucy ___ got two pears.",["has","have","is","are"],0),
  MCQ("Does Kim like eggs? – No, she ___.",["doesn't","don't","isn't","not"],0),
  MCQ("I like ___.",["mangoes","mango","a mangoes","mangos"],0),
  MCQ("Do you like fish? – Yes, I ___.",["do","does","am","like"],0),
  MCQ("My sister ___ grapes.",["likes","like","liking","is like"],0)]},
 {h:"Reorder the words to make sentences",vi:"Sắp xếp các từ thành câu đúng.",items:[{t:"ord",s:"Bill likes fish, but he doesn't like sausages."}]}],
"hw-ny-w1d2":[
 {h:"Complete the missing letters",vi:"Điền 1 chữ cái còn thiếu để thành từ đúng.",items:[MISS("breakfast",3),MISS("banana",2),MISS("orange",4)]},
 {h:"Choose the best answer",vi:"Chọn đáp án đúng A, B, C hoặc D.",items:[
  MCQ("How many eggs ___ Bill got?",["has","have","is","does"],0),
  MCQ("___ is the cat? – It's under the table.",["Where","What","Who","How"],0),
  MCQ("There ___ a mango on Lucy's plate.",["is","are","has","have"],0),
  MCQ("This is ___ banana.",["Lucy's","Lucys","Lucy","Lucies"],0),
  MCQ("I've got two ___.",["sandwiches","sandwichs","sandwich","sandwichies"],0)]}],
"hw-ny-w1d3":[
 {h:"Choose the best answer",vi:"Chọn đáp án đúng A, B, C hoặc D.",items:[
  MCQ("Does your dad eat rice? – Yes, he ___.",["does","do","is","eats"],0),
  MCQ("Kim ___ eat eggs.",["doesn't","don't","isn't","not"],0),
  MCQ("My favourite ___ is dinner.",["meal","food","fruit","eat"],0),
  MCQ("Would you like ___ egg?",["an","a","some","two"],0),
  MCQ("Would you like some milk? – No, ___.",["thank you","please","I don't","I'm not"],0)]},
 {h:"Fill in the blanks",vi:"Chọn từ trong khung để điền vào chỗ trống.",items:(B=>[
  DD("Grandpa Bill ___ eggs for breakfast.",B,"eats",B),DD("We ___ rice for dinner.",B,"eat",B),
  DD("I eat bread ___ breakfast.",B,"for",B),DD("My ___ meal is lunch.",B,"favourite",B)])(["eats","eat","for","favourite"])}],
"hw-ny-w1d4":[
 {h:"Choose the best answer",vi:"Chọn đáp án đúng A, B, C hoặc D.",items:[
  MCQ("Who likes fish? – Bill ___.",["does","is","do","likes"],0),
  MCQ("In Picture A, Tom's clothes are blue. But in Picture B, ___ green.",["they're","it's","he's","there"],0),
  MCQ("My mum doesn't ___ sausages.",["like","likes","liking","to like"],0)]},
 {h:"Reorder the words to make sentences",vi:"Sắp xếp các từ thành câu đúng.",items:[{t:"ord",s:"In Picture A, it's breakfast."}]}],
"hw-ny-w1d5":[
 {h:"Choose the best answer",vi:"Chọn đáp án đúng A, B, C hoặc D.",items:[
  MCQ("These ___ my glasses.",["are","is","am","be"],0),
  MCQ("This ___ my watch.",["is","are","am","be"],0),
  MCQ("My trousers ___ blue.",["are","is","am","has"],0)]}],
"hw-ny-w1d6":[
 {h:"Choose the best answer",vi:"Chọn đáp án đúng A, B, C hoặc D.",items:[
  MCQ("What ___ Dan eat for dinner?",["does","do","is","are"],0),
  MCQ("___ are my shoes.",["These","This","It","Is"],0),
  MCQ("Lucy likes ___.",["grapes","grape","a grapes","grapeses"],0),
  MCQ("Would you like ___ orange?",["an","a","some","two"],0)]}],
"hw-ny-w1d7":[
 {h:"Choose the best answer",vi:"Chọn đáp án đúng A, B, C hoặc D.",items:[
  MCQ("Tom ___ like tomatoes.",["doesn't","don't","isn't","not"],0),
  MCQ("This is ___ orange.",["an","a","two","some"],0),
  MCQ("I've got three ___.",["potatoes","potatos","potato","potatoe"],0),
  MCQ("___ is my jacket.",["This","These","They","Those"],0)]},
 {h:"Reorder the words to make sentences",vi:"Sắp xếp các từ thành câu đúng.",items:[{t:"ord",s:"My dad likes fish, but he doesn't like cake."}]}]
};

/* ===== gắn Speaking, Project, từ học trước, chép chính tả, bài tập vào từng ngày ===== */
/* Phút trong trang (khoảng 15–20′) + đề Yourhomework khoảng 15′ mỗi đề ≈ 30′ một ngày */
const MINS={"hw-ny-w1d1":{vocab:2,ex:4,listen:5,speak:6,game:1},"hw-ny-w1d2":{vocab:2,ex:5,read:8,speak:4,game:2},"hw-ny-w1d3":{vocab:2,ex:4,listen:4,speak:3,game:1,book:5},
  "hw-ny-w1d4":{vocab:2,ex:4,speak:8,game:2},"hw-ny-w1d5":{vocab:2,ex:2,write:5,speak:2,game:1},"hw-ny-w1d6":{ex:3,speak:8,game:1},"hw-ny-w1d7":{ex:3,speak:6,game:1}};
BTD.forEach((d,i)=>{
  d.cam={p2:[],p3:{img:IMG.sdA,qs:[]},p4:[],proj:i}; d.spk=SPK[d.id].items; d.pre=PRE[d.id]||[];
  d.mins=Object.assign({},MINS[d.id],{yhw:/d[67]$/.test(d.id)?20:12}); const m=d.mins;
  if(DICT[d.id]){d.listen=d.listen||[];d.listen.push({k:"write",h:"Dictation. Listen and write the sentences. Nghe chép chính tả: mỗi câu đọc 2 lần, em bấm 🔊 nghe lại bao nhiêu lần cũng được. Viết cả câu, nhớ chữ hoa và dấu chấm.",items:DICT[d.id].map(([t,a])=>({say:t+" ... "+t,a,sent:1}))});m.listen=(m.listen||0)+3}
  if(WS[d.id]){d.ws=[{h:"Look, choose and write",vi:"Nhìn hình, chọn đáp án, viết từ hoặc dịch câu sang tiếng Anh.",items:d.ex},...WS[d.id]]}
});
