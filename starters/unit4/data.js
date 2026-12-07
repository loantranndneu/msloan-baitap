/* ===== Unit 4 · Food · dữ liệu bài về nhà 2 tuần (7/12 – 20/12/2026) =====
   Nhân vật dùng chung cho 4 kỹ năng (gia đình Lucy từ Unit 3):
   Lucy 8 tuổi (thích bananas, grapes · không thích onions) · Tom em trai (burgers & chips · không thích tomatoes, carrots)
   Dad – Dan (fish & rice · không thích cake) · Mum – Grace (apples, pears · không thích sausages)
   Grandpa Bill (bread & eggs · không thích ice cream) · Grandma Sue (oranges, cake) · Uncle Nick (watermelon, mangoes · không thích peas)
   Cousin Sam (sausages, chicken · không thích beans) · Baby Kim (bananas, milk)
   Tuần 1 (sau Buổi 1): trái cây · a/an · What's this? / What are they? · has got (ôn Unit 3)
   Tuần 2 (sau Buổi 2–3): rau củ · bữa ăn · số nhiều đủ quy tắc · I eat / he eats · likes / doesn't like · sở hữu cách
*/
const P = n => "img/p_" + n + ".webp";                 // ảnh nhân vật (gia đình Lucy, Unit 3)
const F = n => "img/f_" + n + ".webp";                 // trái cây (ảnh Buổi 1)
const W = n => "img/w_" + n + ".webp";                 // đồ ăn (cắt từ sách)
const IMG = {
  apple:F("apple"), banana:F("banana"), orange:F("orange"), pear:F("pear"), mango:F("mango"), lemon:F("lemon"),
  pineapple:F("pineapple"), watermelon:F("watermelon"), strawberry:F("strawberry"), coconut:F("coconut"),
  grapes:W("grapes"), lemons:W("lemon2"), lime:W("lime"),
  tomato:W("tomato2"), potato:W("potato2"), potatoes:W("potatoes"), carrot:W("carrot"), onion:W("onion2"), beans:W("beans"), peas:W("peas"),
  bread:W("bread"), rice:W("rice"), pie:W("pie"), eggs:W("eggs"), sausage:W("sausage"), sausages:W("sausage"), chicken:W("chicken"), fish:"../unit3/img/e_duck.webp",
  meat:W("meat"), "burger and chips":W("burger_chips"), cake:W("cake"), "ice cream":W("ice_cream"), sandwich:W("sandwich"),
  milk:W("milk"), water:W("water"), juice:W("juice"), lemonade:W("lemonade"), salad:W("salad"), noodles:W("noodles"), pizza:W("pizza"),
  breakfast:W("breakfast"), lunch:W("lunch"), dinner:W("dinner"),
  Lucy:P("Lucy"), Tom:P("Tom"), Dad:P("Dan"), Mum:P("Grace"), Grandpa:P("Bill"), Grandma:P("Sue"), Nick:P("Nick"), Sam:P("Sam"), Kim:P("Kim"), Ann:P("Ann")
};
delete IMG.fish; // không có ảnh cá đúng → không dùng "fish" làm câu hỏi hình

const VI = {apple:"quả táo",banana:"quả chuối",orange:"quả cam",pear:"quả lê",mango:"quả xoài",lemon:"quả chanh vàng",lemons:"chanh vàng",lime:"chanh xanh",
  pineapple:"quả dứa",watermelon:"quả dưa hấu",strawberry:"quả dâu tây",coconut:"quả dừa",grapes:"chùm nho",tomato:"cà chua",potato:"khoai tây",potatoes:"khoai tây",
  carrot:"cà rốt",onion:"củ hành",beans:"đậu que",peas:"đậu Hà Lan",bread:"bánh mì",rice:"cơm / gạo",pie:"bánh nướng",eggs:"trứng",sausage:"xúc xích",sausages:"xúc xích",
  chicken:"thịt gà",meat:"thịt",fish:"cá","burger and chips":"bánh mì kẹp và khoai tây chiên",cake:"bánh ngọt","ice cream":"kem",sandwich:"bánh mì sandwich",
  milk:"sữa",water:"nước",juice:"nước ép",lemonade:"nước chanh",salad:"rau trộn",breakfast:"bữa sáng",lunch:"bữa trưa",dinner:"bữa tối"};

/* Từ dùng cho trò chơi theo tuần */
const WORDS1 = ["apple","banana","orange","pear","mango","lemon","pineapple","watermelon","strawberry","coconut","grapes"];
const WORDS2 = ["tomato","potato","carrot","onion","beans","peas","bread","rice","eggs","sausage","chicken","cake","ice cream","breakfast","lunch","dinner","banana","apple"];

/* ---- kiểu câu ----
 mc(q,opts,ans,{img})   trắc nghiệm      gap(q,ans,{img,box})  điền 1 từ / cụm      pic(word)  nhìn hình viết từ
 tr(vi,ans)             dịch Việt → Anh  odd(words,ans)        chọn từ khác loại    ord(sentence) sắp xếp từ
 tf(img,sentence,ok)    nhìn hình ✓/✗   qa(q,ans)             trả lời câu ngắn
 Nhiều đáp án đúng ngăn bởi "|"  */
const mc=(q,o,a,x)=>({t:"mc",q,o,a,...x}), gap=(q,a,x)=>({t:"gap",q,a,...x}), pic=(w,x)=>({t:"pic",w,a:x&&x.a||w,...x}),
  tr=(vi,a)=>({t:"tr",vi,a}), odd=(o,a,x)=>({t:"odd",o,a,...x}), ord=(s)=>({t:"ord",s}), tf=(img,s,ok)=>({t:"tf",img,s,ok}), qa=(q,a,x)=>({t:"qa",q,a,...x});

/* ---- Listening ----
 tick: nghe câu, chọn 1 trong 3 hình        num: nghe 4 câu, đánh số 4 hình      abc: nghe, khoanh A/B/C (chữ)
 match: nghe, nối tên với hình               write: nghe đánh vần, viết từ        fill: nghe đoạn văn, điền chỗ trống
 tf: nghe đoạn văn, chọn True/False          colour: nghe, tô màu đúng                                         */

const RULE_PLURAL = `<b>Số nhiều (nhớ: <span class="r">O – CH – SH – S – X thêm ES · Y đổi IES · F đổi VES</span>)</b><br>
1️⃣ thêm <span class="r">s</span>: apple → apple<span class="r">s</span> · 2️⃣ o, ch, sh, s, x → <span class="r">es</span>: tomato → tomato<span class="r">es</span>, sandwich → sandwich<span class="r">es</span>, box → box<span class="r">es</span><br>
3️⃣ phụ âm + y → <span class="r">ies</span>: baby → bab<span class="r">ies</span>, cherry → cherr<span class="r">ies</span> · 4️⃣ nguyên âm + y → <span class="r">s</span>: boy → boy<span class="r">s</span>, monkey → monkey<span class="r">s</span><br>
5️⃣ f / fe → <span class="r">ves</span>: knife → kni<span class="r">ves</span>, leaf → lea<span class="r">ves</span> · 6️⃣ đặc biệt: man → <span class="r">men</span>, woman → <span class="r">women</span>, child → <span class="r">children</span>, foot → <span class="r">feet</span>, tooth → <span class="r">teeth</span>, mouse → <span class="r">mice</span>; không đổi: fish, sheep`;
const RULE_POSS = `<b>Sở hữu cách ('s)</b><br>1 người → thêm <span class="r">'s</span>: Lucy<span class="r">'s</span> banana · Tom<span class="r">'s</span> burger<br>
Nhiều người, có s → chỉ thêm <span class="r">'</span>: the girl<span class="r">s'</span> cakes · my cousin<span class="r">s'</span> apples<br>
Nhiều người, không có s → thêm <span class="r">'s</span>: the children<span class="r">'s</span> ice cream · the men<span class="r">'s</span> fish<br>
⚠️ <b>Lucy's eight</b> = Lucy <span class="r">is</span> eight · <b>Lucy's apple</b> = quả táo <span class="r">của</span> Lucy`;

const BTD = [
/* ======================= TUẦN 1 ======================= */
{id:"hw-u4-w1d1", wk:1, day:"Thứ 2", date:"2026-12-07", skill:"listen",
 title:"Ôn trái cây + a / an · Nghe chọn hình",
 vocab:["apple","banana","orange","pear","mango","lemon","pineapple","watermelon","strawberry","coconut","grapes"],
 ex:[
  mc("___ apple",["a","an"],1,{img:IMG.apple}), mc("___ pear",["a","an"],0,{img:IMG.pear}), mc("___ orange",["a","an"],1,{img:IMG.orange}),
  pic("watermelon"), pic("pineapple"),
  odd(["apple","banana","sofa","pear"],"sofa",{vi:"sofa là đồ đạc, 3 từ kia là trái cây"}),
  tf(IMG.lemon,"This is an orange.",false),
  tr("Đây là một quả cam.","This is an orange.|It's an orange.|It is an orange.")
 ],
 listen:[
  {k:"tick",h:"Listen and tick (✓). Nghe và chọn đúng hình.",items:[
    {say:"What's this? It's a mango.",o:["mango","lemon","pear"],a:0},
    {say:"Look! It's a pineapple.",o:["coconut","pineapple","watermelon"],a:1},
    {say:"What's this? It's an apple.",o:["strawberry","orange","apple"],a:2},
    {say:"Lucy has got a pear.",o:["pear","banana","lemon"],a:0},
    {say:"What are they? They're grapes.",o:["strawberry","grapes","coconut"],a:1}]},
  {k:"write",h:"Listen and write. Nghe cô đánh vần, viết từ.",items:[
    {say:"Pear. P - E - A - R. Pear.",a:"pear"},{say:"Mango. M - A - N - G - O. Mango.",a:"mango"},{say:"Lemon. L - E - M - O - N. Lemon.",a:"lemon"}]}
 ],
 book:{p:38,task:"Trang 38, phần FRUIT: viết tên 10 loại quả dưới hình (đã có chữ cái đầu). Quả số 9 <b>lime</b> = chanh xanh, số 10 <b>melon</b> = dưa lưới (từ mới, em chép theo nhé)."},
 game:"memory", words:WORDS1, mins:{vocab:3,ex:8,listen:10,book:5,game:4}},

{id:"hw-u4-w1d2", wk:1, day:"Thứ 3", date:"2026-12-08", skill:"read",
 title:"Đọc hiểu: giỏ trái cây của Lucy · đọc to",
 ex:[
  mc("Grandpa has got ___ orange.",["a","an"],1,{img:IMG.Grandpa}),
  mc("Mum ___ got a pineapple.",["has","have"],0,{img:IMG.Mum}),
  gap("Lucy ___ got an orange. (✗)","hasn't|has not",{box:["has","hasn't"]}),
  odd(["pear","lemon","mango","lamp"],"lamp",{vi:"lamp là cái đèn"}),
  tr("Mẹ có một quả dứa.","Mum has got a pineapple.|Mum's got a pineapple.|My mum has got a pineapple.")
 ],
 read:{title:"Lucy's fruit basket",
  text:"Hello! I'm Lucy. I'm eight. Look at my fruit basket! I've got a banana, an apple and a pear. I haven't got an orange. My brother Tom has got a big watermelon. It's green and red. Mum has got a pineapple. Dad has got three lemons. They're yellow. Grandpa has got an orange. I love fruit!",
  img:IMG.Lucy,
  qs:[tf(null,"Lucy has got an orange.",false),tf(null,"Tom has got a watermelon.",true),tf(null,"Dad has got three lemons.",true),tf(null,"Mum has got a mango.",false),
      qa("What colour are the lemons? They're ___.","yellow"),qa("Who has got an orange? ___","Grandpa|Lucy's grandpa")],
  aloud:true},
 book:{p:40,task:"Trang 40, bài C: chỉ làm <b>câu 4 và câu 8</b> (tick ✓ hoặc gạch ✗). Các câu khác làm sau buổi học tới."},
 game:"wordsearch", words:WORDS1, mins:{ex:6,read:12,book:3,game:5}},

{id:"hw-u4-w1d3", wk:1, day:"Thứ 4", date:"2026-12-09", skill:"listen",
 title:"Nghe nối & điền: Ai có quả gì? · số nhiều thêm s",
 ex:[
  mc("What are they? They're ___.",["banana","bananas"],1,{img:IMG.banana}),
  gap("two ___ (apple)","apples",{img:IMG.apple}),
  gap("three ___ (pear)","pears",{img:IMG.pear}),
  mc("What's this? ___ a coconut.",["It's","They're"],0,{img:IMG.coconut}),
  odd(["mangoes","lemons","apple","pears"],"apple",{vi:"apple là số ít, 3 từ kia số nhiều"}),
  tr("Chúng là những quả chuối.","They're bananas.|They are bananas.")
 ],
 listen:[
  {k:"match",h:"Listen and match. Nghe rồi nối người với quả của họ.",people:["Lucy","Tom","Mum","Dad","Grandpa"],o:["pear","watermelon","pineapple","lemons","orange"],
   say:["Lucy has got a pear.","Tom has got a big watermelon.","Mum has got a pineapple.","Dad has got three lemons.","Grandpa has got an orange."],a:[0,1,2,3,4]},
  {k:"fill",h:"Listen and complete. Nghe đoạn văn, điền từ.",text:"Hi! I'm Tom. I'm (1) ___. I've got a big (2) ___. It's green and (3) ___. My sister Lucy has got a (4) ___ and an (5) ___.",
   say:"Hi! I'm Tom. I'm nine. I've got a big watermelon. It's green and red. My sister Lucy has got a banana and an apple.",a:["nine|9","watermelon","red","banana","apple"]}
 ],
 game:"spell", words:WORDS1, mins:{ex:8,listen:14,game:5}},

{id:"hw-u4-w1d4", wk:1, day:"Thứ 5", date:"2026-12-10", skill:"speak",
 title:"Nói về trái cây em thích · quay video gửi Zalo",
 ex:[
  mc("What's your favourite fruit? – ___ favourite fruit is mango.",["My","I"],0),
  gap("I've got two ___ . (strawberry)","strawberries",{img:IMG.strawberry}),
  odd(["watermelon","coconut","grapes","bedroom"],"bedroom",{vi:"bedroom là phòng ngủ"}),
  tr("Màu yêu thích của tớ là màu vàng.","My favourite colour is yellow.")
 ],
 speak:[
  {q:"What's your favourite fruit?",vi:"Quả em thích nhất là gì?",st:"My favourite fruit is ___ . It's ___ (màu).",m:"My favourite fruit is mango. It's yellow.",mv:"Quả tớ thích nhất là xoài. Nó màu vàng."},
  {q:"Have you got an apple at home?",vi:"Ở nhà em có quả táo không?",st:"Yes, I have. / No, I haven't. I've got ___ .",m:"No, I haven't. I've got two bananas.",mv:"Không ạ. Tớ có hai quả chuối."},
  {q:"What colour is a banana?",vi:"Quả chuối màu gì?",st:"It's ___ .",m:"It's yellow.",mv:"Nó màu vàng."},
  {q:"Look at the picture. What are they?",vi:"Nhìn tranh. Chúng là gì?",img:IMG.grapes,st:"They're ___ .",m:"They're grapes. They're purple.",mv:"Chúng là nho. Chúng màu tím."}
 ],
 zalo:true, game:"quiz", words:WORDS1, mins:{ex:5,speak:15,game:5}},

{id:"hw-u4-w1d5", wk:1, day:"Thứ 6", date:"2026-12-11", skill:"write",
 title:"Viết câu has got / hasn't got · a / an",
 ex:[
  ord("Grandpa has got an orange."), ord("Dad has got three lemons."), ord("Lucy hasn't got a mango."),
  odd(["an apple","an orange","an banana","an egg"],"an banana",{vi:"banana bắt đầu bằng b → a banana"}),
  tr("Ông không có quả táo.","Grandpa hasn't got an apple.|Grandpa has not got an apple.")
 ],
 write:{h:"Nhìn hình, viết câu đầy đủ (✓ = has got, ✗ = hasn't got).",
  items:[
   {img:IMG.Mum,img2:IMG.banana,mark:"✗",model:"Mum hasn't got a banana.",show:"full"},
   {img:IMG.Lucy,img2:IMG.pear,mark:"✓",model:"Lucy has got a pear.",show:"half",half:"Lucy ___ got a ___."},
   {img:IMG.Grandma,img2:IMG.orange,mark:"✗",model:"Grandma hasn't got an orange."},
   {img:IMG.Dad,img2:IMG.pineapple,mark:"✓",model:"Dad has got a pineapple."},
   {img:IMG.Tom,img2:IMG.watermelon,mark:"✓",model:"Tom has got a watermelon."}],
  para:{h:"Viết 3–4 câu vào vở: <b>My fruit</b>",frame:["My favourite fruit is ___ .","It's ___ (màu).","I've got ___ at home.","I haven't got ___ ."],
   model:"My favourite fruit is mango. It's yellow. I've got two bananas at home. I haven't got a pineapple."}},
 game:"memory", words:WORDS1, mins:{ex:8,write:15,game:5}},

{id:"hw-u4-w1d6", wk:1, day:"Thứ 7", date:"2026-12-12", skill:"light",
 title:"Ôn nhẹ: trò chơi + 5 câu (a / an · số nhiều)",
 ex:[
  mc("___ egg",["a","an"],1), mc("two ___",["coconut","coconuts"],1,{img:IMG.coconut}), gap("What are they? They're ___ . (lemon)","lemons",{img:IMG.lemons}),
  odd(["orange","apple","egg","pear"],"pear",{vi:"pear dùng a, 3 từ kia dùng an"}),
  tr("Đây là gì? Nó là một quả xoài.","What's this? It's a mango.|What is this? It is a mango.|What's this? It is a mango.")
 ],
 game:"wordsearch", words:WORDS1, mins:{ex:6,game:8}},

{id:"hw-u4-w1d7", wk:1, day:"Chủ nhật", date:"2026-12-13", skill:"light",
 title:"Ôn nhẹ: rau củ hôm qua + tomatoes, potatoes",
 vocab:["tomato","potato","carrot","onion","beans","peas"],
 ex:[
  mc("one tomato → two ___",["tomatos","tomatoes"],1,{img:IMG.tomato}),
  gap("three ___ (potato)","potatoes",{img:IMG.potatoes}),
  pic("carrot"),
  odd(["carrot","onion","banana","potato"],"banana",{vi:"banana là quả, 3 từ kia là rau củ"}),
  tr("Chúng là những quả cà chua.","They're tomatoes.|They are tomatoes.")
 ],
 book:{p:39,task:"Trang 39, bài A (hàng dưới): viết <b>onion, tomato, potato</b> từ các chữ cái trên hình."},
 game:"spell", words:["tomato","potato","carrot","onion","beans","peas","apple","banana"], mins:{vocab:3,ex:5,book:3,game:4}},

/* ======================= TUẦN 2 ======================= */
{id:"hw-u4-w2d1", wk:2, day:"Thứ 2", date:"2026-12-14", skill:"listen",
 title:"Bữa ăn · nghe chọn hình & khoanh A/B/C",
 vocab:["breakfast","lunch","dinner","bread","rice","eggs","sausage","chicken","cake","ice cream"],
 rule:RULE_PLURAL,
 ex:[
  mc("one sandwich → two ___",["sandwichs","sandwiches"],1), mc("one baby → two ___",["babys","babies"],1),
  mc("one knife → two ___",["knifes","knives"],1), mc("one child → three ___",["childs","children"],1),
  gap("four ___ (boy)","boys"),
  odd(["breakfast","lunch","dinner","kitchen"],"kitchen",{vi:"kitchen là nhà bếp, 3 từ kia là bữa ăn"}),
  tr("Ông ăn bánh mì và trứng cho bữa sáng.","Grandpa eats bread and eggs for breakfast.|Grandpa has bread and eggs for breakfast.")
 ],
 listen:[
  {k:"tick",h:"Listen and tick (✓).",items:[
    {say:"What does Grandpa eat for breakfast? He eats bread and eggs.",o:["rice","eggs","cake"],a:1},
    {say:"Sam likes sausages.",o:["chicken","sausage","carrot"],a:1},
    {say:"Dad's favourite dinner is rice.",o:["bread","ice cream","rice"],a:2},
    {say:"Tom doesn't like carrots. He likes burgers and chips.",o:["burger and chips","carrot","salad"],a:0}]},
  {k:"abc",h:"Listen and circle A, B or C.",items:[
    {say:"Lucy has got two bananas.",q:"What has Lucy got?",o:["two apples","two bananas","two pears"],a:1},
    {say:"Uncle Nick's favourite fruit is watermelon.",q:"What's Nick's favourite fruit?",o:["mango","watermelon","lemon"],a:1},
    {say:"Grandma eats cake for lunch.",q:"When does Grandma eat cake?",o:["breakfast","lunch","dinner"],a:1}]}
 ],
 book:{p:39,task:"Trang 39: bài A hàng trên (viết <b>breakfast, lunch, dinner</b>) và bài A dưới: xếp 17 từ vào 2 cột <b>Vegetable/Fruits</b> và <b>Food</b>."},
 game:"memory", words:WORDS2, mins:{vocab:3,ex:9,listen:10,book:5,game:3}},

{id:"hw-u4-w2d2", wk:2, day:"Thứ 3", date:"2026-12-15", skill:"read",
 title:"Đọc hiểu: bữa ăn nhà Lucy · đọc to",
 rule:RULE_POSS,
 ex:[
  mc("This is ___ burger. (Tom)",["Tom","Tom's"],1,{img:IMG.Tom}),
  mc("These are the ___ cakes. (2 cô bé)",["girl's","girls'"],1),
  mc("This is the ___ ice cream. (các bạn nhỏ)",["childrens'","children's"],1),
  gap("(Mum) These are ___ apples.","Mum's"),
  odd(["eggs","bread","rice","eight"],"eight",{vi:"eight là số tám"}),
  tr("Đây là bánh mì của ông.","This is Grandpa's bread.|It's Grandpa's bread.")
 ],
 read:{title:"Lunch at Grandma's house",
  text:"It's Sunday. Lucy's family is at Grandma's house for lunch. Grandma has got rice, chicken and carrots. Dad eats fish and rice. Tom doesn't like carrots. He likes chicken. Lucy's favourite fruit is bananas. Baby Kim drinks milk. After lunch, Grandma has got a big cake. Grandpa doesn't like cake, but the children love it!",
  img:IMG.Grandma,
  qs:[tf(null,"The family is at Grandma's house.",true),tf(null,"Tom likes carrots.",false),tf(null,"Kim drinks milk.",true),tf(null,"Grandpa likes cake.",false),
      qa("What does Dad eat? He eats fish and ___.","rice"),qa("What is Lucy's favourite fruit? ___","bananas|banana"),qa("Who has got a big cake? ___","Grandma|Lucy's grandma")],
  aloud:true},
 book:{p:44,task:"Trang 44: đọc đoạn về <b>Tom</b> (bạn Tom trong sách, không phải em Lucy) và viết câu trả lời 1 từ."},
 game:"wordsearch", words:WORDS2, mins:{ex:8,read:12,book:5,game:5}},

{id:"hw-u4-w2d3", wk:2, day:"Thứ 4", date:"2026-12-16", skill:"listen",
 title:"Nghe nối & đánh số: Ai thích món gì? · likes / doesn't like",
 ex:[
  mc("Tom ___ burgers.",["like","likes"],1,{img:IMG.Tom}),
  mc("Sam ___ like beans.",["don't","doesn't"],1,{img:IMG.Sam}),
  gap("Dad ___ (eat) fish and rice.","eats"),
  gap("I ___ like onions. (✗)","don't|do not"),
  odd(["likes","eats","drinks","cake"],"cake",{vi:"cake là danh từ, 3 từ kia là động từ thêm s"}),
  tr("Lucy không thích hành.","Lucy doesn't like onions.|Lucy does not like onions.")
 ],
 listen:[
  {k:"match",h:"Listen and match. Ai thích món gì?",people:["Lucy","Tom","Dad","Grandpa","Sam"],o:["banana","burger and chips","rice","bread","sausage"],
   say:["Lucy likes bananas.","Tom likes burgers and chips.","Dad likes fish and rice.","Grandpa eats bread and eggs.","Sam likes sausages."],a:[0,1,2,3,4]},
  {k:"num",h:"Listen and number. Nghe và đánh số 1–4.",o:["cake","carrot","eggs","chicken"],
   say:["One. Grandma has got a big cake.","Two. Tom doesn't like carrots.","Three. Grandpa eats eggs for breakfast.","Four. Sam likes chicken."],a:[0,1,2,3]},
  {k:"tf",h:"Listen and choose True / False.",say:"Hello, I'm Sam. I'm Lucy's cousin. I like sausages and chicken. I don't like beans. My favourite drink is milk.",
   items:[["Sam is Lucy's brother.",false],["Sam likes chicken.",true],["Sam likes beans.",false],["Sam's favourite drink is milk.",true]]}
 ],
 book:{p:43,task:"Trang 43, phần <b>Read. Circle the correct answer</b>: khoanh likes / doesn't like (bạn Lucy và Tom trong sách có sở thích khác nhà Lucy của mình)."},
 game:"spell", words:WORDS2, mins:{ex:8,listen:14,book:4,game:4}},

{id:"hw-u4-w2d4", wk:2, day:"Thứ 5", date:"2026-12-17", skill:"speak",
 title:"Nói về bữa ăn của em · quay video gửi Zalo",
 ex:[
  mc("What ___ you eat for breakfast?",["do","does"],0),
  mc("What ___ your mum eat for lunch?",["do","does"],1),
  odd(["apples","tomatoes","children","bread"],"bread",{vi:"bread không có số nhiều ở đây; 3 từ kia là số nhiều"}),
  tr("Tớ ăn cơm và thịt gà cho bữa trưa.","I eat rice and chicken for lunch.|I have rice and chicken for lunch.")
 ],
 speak:[
  {q:"What do you eat for breakfast?",vi:"Em ăn gì vào bữa sáng?",st:"I eat ___ and ___ for breakfast.",m:"I eat bread and eggs for breakfast.",mv:"Tớ ăn bánh mì và trứng vào bữa sáng."},
  {q:"What's your favourite meal?",vi:"Bữa ăn em thích nhất là bữa nào?",st:"My favourite meal is ___ . I eat ___ .",m:"My favourite meal is dinner. I eat rice and fish with my family.",mv:"Bữa tớ thích nhất là bữa tối. Tớ ăn cơm và cá với gia đình."},
  {q:"What food don't you like?",vi:"Em không thích món gì?",st:"I don't like ___ .",m:"I don't like onions.",mv:"Tớ không thích hành."},
  {q:"What does your mum like?",vi:"Mẹ em thích món gì?",st:"My mum likes ___ .",m:"My mum likes apples and salad.",mv:"Mẹ tớ thích táo và rau trộn."},
  {q:"Look at the picture. What's Grandpa's breakfast?",vi:"Nhìn tranh. Bữa sáng của ông là gì?",img:IMG.eggs,st:"Grandpa's breakfast is ___ .",m:"Grandpa's breakfast is bread and eggs.",mv:"Bữa sáng của ông là bánh mì và trứng."}
 ],
 book:{p:40,task:"Trang 40: bài C (tick ✓ / gạch ✗ cả 8 câu) và bài D (khoanh like / don't like theo bảng)."},
 zalo:true, game:"quiz", words:WORDS2, mins:{ex:5,speak:15,book:5,game:3}},

{id:"hw-u4-w2d5", wk:2, day:"Thứ 6", date:"2026-12-18", skill:"write",
 title:"Viết: My favourite food · số nhiều + sở hữu cách",
 ex:[
  ord("Tom doesn't like tomatoes."), ord("These are the children's cakes."),
  gap("Dad has got two ___ . (knife)","knives"),
  gap("There are three ___ in the kitchen. (woman)","women"),
  mc("My ___ (2 cousins) apples are red.",["cousin's","cousins'"],1),
  odd(["leaves","knives","wives","rice"],"rice",{vi:"rice không phải số nhiều đổi f → ves"}),
  tr("Những quả táo của mẹ màu đỏ.","Mum's apples are red.|My mum's apples are red.")
 ],
 write:{h:"Nhìn hình, viết câu với likes / doesn't like (✓ thích, ✗ không thích).",
  items:[
   {img:IMG.Lucy,img2:IMG.banana,mark:"✓",model:"Lucy likes bananas.",show:"full"},
   {img:IMG.Tom,img2:IMG.carrot,mark:"✗",model:"Tom doesn't like carrots.",show:"half",half:"Tom ___ like ___ ."},
   {img:IMG.Grandpa,img2:IMG.cake,mark:"✗",model:"Grandpa doesn't like cake."},
   {img:IMG.Sam,img2:IMG.sausage,mark:"✓",model:"Sam likes sausages."},
   {img:IMG.Mum,img2:IMG.apple,mark:"✓",model:"Mum likes apples."}],
  para:{h:"Viết 5 câu vào vở: <b>My favourite food</b>",frame:["My favourite food is ___ .","I eat ___ for breakfast.","For lunch, I have ___ and ___ .","I like ___ but I don't like ___ .","My mum's favourite food is ___ ."],
   model:"My favourite food is chicken. I eat bread and eggs for breakfast. For lunch, I have rice and fish. I like bananas but I don't like onions. My mum's favourite food is salad."}},
 book:{p:46,task:"Trang 46: vẽ và viết <b>My favourite food</b> (bữa sáng, trưa, tối) và phần <b>Write your answer</b>."},
 game:"memory", words:WORDS2, mins:{ex:9,write:12,book:5,game:4}},

{id:"hw-u4-w2d6", wk:2, day:"Thứ 7", date:"2026-12-19", skill:"light",
 title:"Ôn nhẹ: trò chơi + 5 câu (số nhiều · sở hữu)",
 ex:[
  mc("one leaf → two ___",["leafs","leaves"],1), mc("one monkey → two ___",["monkeys","monkies"],0),
  gap("(Sam) This is ___ sausage.","Sam's"),
  odd(["men","women","children","chicken"],"chicken",{vi:"chicken là thịt gà; 3 từ kia số nhiều đặc biệt"}),
  tr("Tom thích bánh mì kẹp.","Tom likes burgers.")
 ],
 game:"wordsearch", words:WORDS2, mins:{ex:6,game:8}},

{id:"hw-u4-w2d7", wk:2, day:"Chủ nhật", date:"2026-12-20", skill:"light",
 title:"Ôn nhẹ: tổng hợp trước buổi kiểm tra",
 ex:[
  mc("Is this an apple? – Yes, ___ .",["it is","it does"],0,{img:IMG.apple}),
  mc("Does Lucy like bananas? – Yes, ___ .",["she is","she does"],1),
  mc("Can Kim drink milk? – Yes, ___ .",["she can","she does"],0),
  gap("Has Grandpa got an orange? – Yes, he ___ .","has"),
  tr("Bạn có muốn ăn chút bánh không? – Vâng, cảm ơn.","Would you like some cake? Yes, please.|Would you like some cake? - Yes, please.")
 ],
 game:"quiz", words:WORDS2, mins:{ex:7,game:7}}
];

/* ===== Speaking mỗi ngày theo format Cambridge Starters + Project "My Food Plate" ===== */
IMG.scene = "img/scene_dinner.webp?v=4";
const CAM_P2 = [ // câu hỏi về tranh gia đình ăn tối (SB trang 27)
  {q:"How many people are there?",vi:"Có bao nhiêu người?",st:"There are ___ people.",m:"There are five people.",mv:"Có năm người."},
  {q:"Where's the cat?",vi:"Con mèo ở đâu?",st:"It's ___ the table.",m:"It's under the table.",mv:"Nó ở dưới cái bàn."},
  {q:"What's on the floor?",vi:"Cái gì ở trên sàn nhà?",st:"It's a ___ .",m:"It's a lemon.",mv:"Đó là một quả chanh."},
  {q:"Who is in the high chair?",vi:"Ai ngồi trên ghế cao?",st:"The ___ .",m:"The baby.",mv:"Em bé."},
  {q:"What colour are the apples?",vi:"Những quả táo màu gì?",st:"They're ___ .",m:"They're green.",mv:"Chúng màu xanh lá."},
  {q:"Is the mum happy?",vi:"Người mẹ có vui không?",st:"Yes, she is. / No, she isn't.",m:"Yes, she is.",mv:"Có ạ."},
  {q:"How many children are there?",vi:"Có bao nhiêu bạn nhỏ?",st:"There are ___ children.",m:"There are three children.",mv:"Có ba bạn nhỏ."},
  {q:"Is the cat on the table?",vi:"Con mèo có ở trên bàn không?",st:"Yes, it is. / No, it isn't.",m:"No, it isn't. It's under the table.",mv:"Không ạ. Nó ở dưới bàn."}];
const CAM_P4 = [ // câu hỏi về bản thân
  {q:"How old are you?",vi:"Em bao nhiêu tuổi?",st:"I'm ___ .",m:"I'm eight.",mv:"Tớ tám tuổi."},
  {q:"What's your favourite fruit?",vi:"Quả em thích nhất là gì?",st:"My favourite fruit is ___ .",m:"My favourite fruit is mango.",mv:"Quả tớ thích nhất là xoài."},
  {q:"Have you got a banana at home?",vi:"Ở nhà em có chuối không?",st:"Yes, I have. / No, I haven't.",m:"Yes, I have. I've got three bananas.",mv:"Có ạ. Tớ có ba quả chuối."},
  {q:"What fruit does your mum like?",vi:"Mẹ em thích quả gì?",st:"My mum likes ___ .",m:"My mum likes oranges.",mv:"Mẹ tớ thích cam."},
  {q:"Do you like carrots?",vi:"Em có thích cà rốt không?",st:"Yes, I do. / No, I don't.",m:"No, I don't. I like potatoes.",mv:"Không ạ. Tớ thích khoai tây."},
  {q:"What do you eat for breakfast?",vi:"Em ăn gì vào bữa sáng?",st:"I eat ___ for breakfast.",m:"I eat bread and eggs for breakfast.",mv:"Tớ ăn bánh mì và trứng vào bữa sáng."},
  {q:"What's your favourite meal?",vi:"Bữa ăn em thích nhất là gì?",st:"My favourite meal is ___ .",m:"My favourite meal is dinner.",mv:"Bữa tớ thích nhất là bữa tối."},
  {q:"What food don't you like?",vi:"Em không thích món gì?",st:"I don't like ___ .",m:"I don't like onions.",mv:"Tớ không thích hành."}];
const PROJECT = {name:"My Food Plate", vi:"Đĩa thức ăn của em",
  intro:"Cuối Unit (Buổi 5) mỗi em thuyết trình 1 phút về <b>đĩa thức ăn của em</b> (làm trang 45 sách bài tập: cắt dán món thích / không thích). Mỗi ngày học thêm 1 câu, thứ 7 và chủ nhật thu âm cả đoạn.",
  lines:[
   ["Hello! My name's ___ . I'm ___ years old.","Hello! My name's Lucy. I'm eight years old."],
   ["This is my food plate.","This is my food plate."],
   ["My favourite fruit is ___ . It's ___ .","My favourite fruit is mango. It's yellow."],
   ["I've got ___ and ___ on my plate.","I've got a banana and two apples on my plate."],
   ["I like ___ and ___ .","I like bananas and grapes."],
   ["🎤 Thu âm câu 1–5","Nói liền 5 câu đầu."],
   ["I don't like ___ .","I don't like onions."],
   ["For breakfast, I eat ___ and ___ .","For breakfast, I eat bread and eggs."],
   ["For lunch, I have ___ and ___ .","For lunch, I have rice and chicken."],
   ["My mum's favourite food is ___ .","My mum's favourite food is salad."],
   ["My dad likes ___ , but he doesn't like ___ .","My dad likes fish, but he doesn't like cake."],
   ["Fruit and vegetables are good for me!","Fruit and vegetables are good for me!"],
   ["Thank you for listening!","Thank you for listening!"],
   ["🎤 Thu âm cả bài (khoảng 1 phút)","Nói cả bài, cầm đĩa thức ăn của em."]]};
const PRE = { // từ học trước (tuần sau mới học trên lớp) – học nghĩa + tập chép chính tả
 "hw-u4-w1d1":["tomato","carrot"],"hw-u4-w1d2":["potato","onion"],"hw-u4-w1d3":["beans","peas"],"hw-u4-w1d4":["bread","rice"],
 "hw-u4-w1d5":["eggs","chicken"],"hw-u4-w1d6":["breakfast","lunch"],"hw-u4-w1d7":["dinner","cake"],
 "hw-u4-w2d1":["milk","water"],"hw-u4-w2d2":["juice","lemonade"],"hw-u4-w2d3":["ice cream","sandwich"],"hw-u4-w2d4":["salad","noodles"],
 "hw-u4-w2d5":["pizza","meat"],"hw-u4-w2d6":["burger and chips","sausage"],"hw-u4-w2d7":["milk","juice"]};
BTD.forEach((d,i)=>{
  const p2=[CAM_P2[(i*2)%CAM_P2.length],CAM_P2[(i*2+1)%CAM_P2.length]];
  const objs=d.wk==1?WORDS1:WORDS2.filter(w=>IMG[w]&&!["breakfast","lunch","dinner"].includes(w));const ob=objs[(i*3)%objs.length];
  const an=/^[aeiou]/.test(ob)?"an":"a", pl=/s$/.test(ob)||ob=="rice"||ob=="bread"||ob=="chicken"||ob=="cake"||ob=="ice cream";
  const p3={img:IMG[ob],w:ob,qs:[pl?{q:"What's this?",vi:"Đây là gì?",st:"It's ___ .",m:"It's "+ob+".",mv:"Đây là "+(VI[ob]||ob)+"."}:{q:"What's this?",vi:"Đây là gì?",st:"It's a / an ___ .",m:"It's "+an+" "+ob+".",mv:"Đây là "+(VI[ob]||ob)+"."},
    {q:"Do you like "+(pl?ob:ob+"s")+"?",vi:"Em có thích "+(VI[ob]||ob)+" không?",st:"Yes, I do. / No, I don't.",m:"Yes, I do.",mv:"Có ạ."}]};
  const p4=d.speak||[CAM_P4[i%CAM_P4.length],CAM_P4[(i+3)%CAM_P4.length]];
  d.cam={p2,p3,p4,proj:i};d.pre=PRE[d.id]||[];
  // phút: thêm Speaking 6′ + từ học trước 2′, giữ tổng ≤ 30′ (cuối tuần ≤ 18′)
  const m=d.mins;delete m.speak;m.speak=d.speak?12:6;m.vocab=(m.vocab||0)+2;m.yhw=0;
  const cap=d.skill=="light"?18:30;let tot=()=>Object.values(m).reduce((a,b)=>a+b,0);
  while(tot()>cap&&m.game>3)m.game--; while(tot()>cap&&m.book>3)m.book--; while(tot()>cap&&m.vocab>3)m.vocab--; while(tot()>cap&&m.ex>5)m.ex--; while(tot()>cap&&(m.listen||m.read||m.write)>10){if(m.listen>10)m.listen--;else if(m.read>10)m.read--;else if(m.write>10)m.write--;else break}
});
