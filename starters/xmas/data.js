/* ===== Starters · Christmas · bài về nhà 1 tuần (21/12 – 27/12/2026) =====
   Ôn lại buổi học Christmas cuối tuần 19–20/12 (không có unit, không ôn unit trước, không có câu bẫy IOE theo yêu cầu của cô).
   Nhân vật dùng chung (giống bài giảng Christmas): gia đình Tom – Dad, Mum, Tom, em gái Mia, Grandma.
   Cấu trúc đã dạy trên lớp:
     Phần 1 · 8 cụm từ: see Santa Claus, make a snowman, sing Christmas songs, drink hot chocolate,
              write a Christmas wish, decorate a tree, hang a wreath, put presents in a stocking
              What is he / she doing? – He's / She's + V-ing · What are they doing? – They're + V-ing · They can see Santa Claus.
     Phần 2 · Bài đọc "Christmas at Tom's house": What is Dad doing? · Who is writing a Christmas wish? – Mia is.
     Phần 3 · Letter to Santa: I have been a good / helpful / hardworking child · I always try to … · I would like … · I also wish …
     Phần 4 · Thuyết trình My Year Tree: At Christmas, we … · I like to … · This year, I was a … child · Now I can … · Thank you for listening!
*/
const I = n => "img/" + n + ".webp";
const IMG = {
  "see Santa Claus":I("ph_see_santa"), "make a snowman":I("ph_snowman"), "sing Christmas songs":I("ph_songs"), "drink hot chocolate":I("ph_chocolate"),
  "write a Christmas wish":I("ph_wish"), "decorate a tree":I("ph_tree"), "hang a wreath":I("ph_wreath"), "put presents in a stocking":I("ph_stocking"),
  snowman:I("ph_snowman"), wreath:I("ph_wreath"), stocking:I("ph_stocking"), presents:I("ph_stocking"), tree:I("ph_tree"), wish:I("ph_wish"),
  songs:I("ph_songs"), window:I("s_window"), Santa:I("ph_see_santa"),
  family:I("s_family"), scene:I("s_family"), story:I("story"),
  "a beautiful doll":I("g_doll"), "a new bicycle":I("g_bicycle"), "a remote-control car":I("g_car"), "a teddy bear":I("g_teddy"),
  "help my parents":I("l_help"), "do my homework":I("l_homework"), "be nice to my friends":I("l_friends"),
  "to have good health":I("l_health"), "to get good grades":I("l_grades"), "to have more fun with my family":I("l_family"),
  "ride a bike":I("c_bike"), swim:I("c_swim"), "read English books":I("c_books"), "draw a picture":I("c_draw"),
  "cook with my mum":I("c_cook"), "play the piano":I("c_piano"), "write a story":I("c_story"),
  Dad:I("p_Dad"), Mum:I("p_Mum"), Tom:I("p_Tom"), Mia:I("p_Mia"), Grandma:I("p_Grandma"),
  dadWreath:I("s_dad_wreath"), grandmaStocking:I("s_grandma"), santaWindow:I("s_window")
};
const VI = {
  "see Santa Claus":"gặp / nhìn thấy ông già Noel", "make a snowman":"làm người tuyết", "sing Christmas songs":"hát bài hát Giáng sinh",
  "drink hot chocolate":"uống sô-cô-la nóng", "write a Christmas wish":"viết điều ước Giáng sinh", "decorate a tree":"trang trí cây thông",
  "hang a wreath":"treo vòng hoa", "put presents in a stocking":"bỏ quà vào chiếc tất",
  snowman:"người tuyết", wreath:"vòng hoa Giáng sinh", stocking:"chiếc tất Giáng sinh", presents:"những món quà", tree:"cây thông", wish:"điều ước",
  songs:"bài hát", window:"cửa sổ",
  "help my parents":"giúp bố mẹ", "do my homework":"làm bài tập về nhà", "be nice to my friends":"tốt với bạn bè",
  "ride a bike":"đi xe đạp", swim:"bơi", "read English books":"đọc sách tiếng Anh", "draw a picture":"vẽ tranh",
  "cook with my mum":"nấu ăn cùng mẹ", "play the piano":"chơi đàn piano", "write a story":"viết truyện"
};
const PHR = ["see Santa Claus","make a snowman","sing Christmas songs","drink hot chocolate","write a Christmas wish","decorate a tree","hang a wreath","put presents in a stocking"];
const NOUNS = ["snowman","wreath","stocking","presents","tree","wish","songs","window"];
const CAN = ["ride a bike","swim","read English books","draw a picture","cook with my mum","play the piano","write a story"];

const mc=(q,o,a,x)=>({t:"mc",q,o,a,...x}), gap=(q,a,x)=>({t:"gap",q,a,...x}), pic=(w,x)=>({t:"pic",w,a:x&&x.a||w,...x}),
  tr=(vi,a)=>({t:"tr",vi,a}), odd=(o,a,x)=>({t:"odd",o,a,...x}), ord=(s)=>({t:"ord",s}), tf=(img,s,ok)=>({t:"tf",img,s,ok}), qa=(q,a,x)=>({t:"qa",q,a,...x});

/* ---- khung "Ôn cấu trúc" đầu tab Bài tập ---- */
const RULE_ING = `<b>Ôn cấu trúc Phần 1 · Ai đang làm gì?</b> ${"<button type='button' class='btn ghost sm' data-say=\"What are they doing? They're decorating a tree.\">🔊</button>"}<br>
What is <span class="r">he / she</span> doing? → <span class="r">He's / She's</span> + V-ing · What are <span class="r">they</span> doing? → <span class="r">They're</span> + V-ing<br>
make → mak<span class="r">ing</span> · write → writ<span class="r">ing</span> · decorate → decorat<span class="r">ing</span> (bỏ e) · put → put<span class="r">ting</span> (gấp đôi t) · <b>see</b> → They <span class="r">can see</span> Santa Claus.`;
const RULE_READ = `<b>Ôn cấu trúc Phần 2 · Hỏi về bài đọc</b> <button type='button' class='btn ghost sm' data-say="Who is writing a Christmas wish? Mia is.">🔊</button><br>
What <span class="r">is Dad</span> doing? → He's hanging a wreath. · <span class="r">Who is</span> writing a Christmas wish? → <span class="r">Mia is.</span><br>
1 người → <span class="r">is</span> · 2 người trở lên → <span class="r">are</span>: Mum and Tom <span class="r">are</span> decorating a tree.`;
const RULE_SPEECH = `<b>Ôn cấu trúc Phần 4 · Bài thuyết trình</b> <button type='button' class='btn ghost sm' data-say="At Christmas, we decorate a tree. I like to make a snowman. Now I can swim.">🔊</button><br>
At Christmas, <span class="r">we decorate</span> a tree. (không có -ing) · I like <span class="r">to make</span> a snowman. · Now I <span class="r">can swim</span>.<br>
I like to … <span class="r">because</span> it is fun.`;
const RULE_LETTER = `<b>Ôn cấu trúc Phần 3 · Letter to Santa</b> <button type='button' class='btn ghost sm' data-say="I always try to help my parents. For Christmas, I would like a new bicycle.">🔊</button><br>
This year, I have been a <span class="r">good / helpful / hardworking</span> child. · I always try <span class="r">to</span> help my parents.<br>
For Christmas, I <span class="r">would like</span> a new bicycle. · I also wish <span class="r">to</span> get good grades.`;

const BTD = [
{id:"hw-xmas-w1d1", wk:1, day:"Thứ 2", date:"2026-12-21", skill:"listen", rule:RULE_ING,
 title:"Ai đang làm gì? · nghe chọn hình & chép chính tả",
 vocab:PHR,
 ex:[
  mc("What are they doing? They're ___ a tree.",["decorating","decorate"],0,{img:IMG["decorate a tree"]}),
  mc("What is he doing? He's ___ hot chocolate.",["drinking","drinks"],0,{img:IMG["drink hot chocolate"]}),
  pic("snowman"), pic("wreath"),
  odd(["snowman","stocking","wreath","swim"],"swim",{vi:"swim là việc em làm (bơi), 3 từ kia là đồ vật Giáng sinh"}),
  tr("Họ đang hát bài hát Giáng sinh.","They're singing Christmas songs.|They are singing Christmas songs.")
 ],
 listen:[
  {k:"tick",h:"Listen and tick (✓). Nghe và chọn đúng hình.",items:[
    {say:"What are they doing? They're making a snowman.",o:["make a snowman","sing Christmas songs","decorate a tree"],a:0},
    {say:"What is he doing? He's drinking hot chocolate.",o:["write a Christmas wish","drink hot chocolate","hang a wreath"],a:1},
    {say:"Look! They can see Santa Claus!",o:["decorate a tree","put presents in a stocking","see Santa Claus"],a:2},
    {say:"What is she doing? She's writing a Christmas wish.",o:["write a Christmas wish","sing Christmas songs","make a snowman"],a:0},
    {say:"What are they doing? They're decorating a tree.",o:["hang a wreath","decorate a tree","drink hot chocolate"],a:1}]},
  {k:"write",h:"Listen and write. Nghe cô đánh vần, viết từ. Now listen again.",items:[
    {say:"Wreath. W - R - E - A - T - H. Wreath. W - R - E - A - T - H. Wreath.",a:"wreath"},
    {say:"Snowman. S - N - O - W - M - A - N. Snowman. S - N - O - W - M - A - N. Snowman.",a:"snowman"},
    {say:"Stocking. S - T - O - C - K - I - N - G. Stocking. S - T - O - C - K - I - N - G. Stocking.",a:"stocking"}]}
 ],
 game:"memory", words:PHR, mins:{vocab:3,ex:8,listen:12,game:4}},

{id:"hw-xmas-w1d2", wk:1, day:"Thứ 3", date:"2026-12-22", skill:"read", rule:RULE_READ,
 title:"Đọc hiểu: Mia's Christmas Eve · đọc to & thu âm",
 ex:[
  mc("What is Dad doing? He's ___ a wreath.",["hanging","singing"],0,{img:IMG.dadWreath}),
  gap("Mia ___ writing a Christmas wish.","is",{box:["is","are"]}),
  odd(["Mum","Dad","Grandma","wreath"],"wreath",{vi:"wreath là vòng hoa, 3 từ kia là người trong gia đình"}),
  tr("Bà đang bỏ quà vào chiếc tất.","Grandma is putting presents in a stocking.|Grandma's putting presents in a stocking.|Grandma is putting presents in the stocking.")
 ],
 read:{title:"Mia's Christmas Eve",
  text:"Hello! I'm Mia. I'm eight years old. It is Christmas Eve and my family is at home. Dad is hanging a wreath on the window. Mum and I are decorating the tree. It's big and green. My brother Tom is writing a Christmas wish. He would like a remote-control car. Grandma is putting presents in a stocking. Now we are drinking hot chocolate. It's warm and sweet. After that, we are singing Christmas songs. Look out of the window! We can see Santa Claus! This year, I was a good child. I always help my parents. I love Christmas!",
  img:IMG.Mia,
  qs:[tf(null,"Mia is nine years old.",false),tf(null,"Dad is hanging a wreath on the door.",false),tf(null,"Tom is writing a Christmas wish.",true),
      tf(null,"Grandma is drinking hot chocolate.",false),tf(null,"They can see Santa Claus.",true),
      qa("What would Tom like for Christmas? A ___.","remote-control car|remote control car"),qa("What colour is the tree? It's ___.","green|big and green")],
  aloud:true},
 game:"wordsearch", words:NOUNS, mins:{ex:7,read:15,game:5}},

{id:"hw-xmas-w1d3", wk:1, day:"Thứ 4", date:"2026-12-23", skill:"listen", rule:RULE_ING,
 title:"Nghe nối: Ai đang làm gì? · chép chính tả",
 ex:[
  mc("What are they doing?",["They're singing Christmas songs.","They're making a snowman."],0,{img:IMG["sing Christmas songs"]}),
  pic("stocking"),
  odd(["tree","wreath","stocking","drink"],"drink",{vi:"drink là động từ (uống), 3 từ kia là đồ vật"}),
  tr("Bố đang treo vòng hoa lên cửa.","Dad is hanging a wreath on the door.|Dad's hanging a wreath on the door.")
 ],
 listen:[
  {k:"match",h:"Listen and match. Nghe rồi nối mỗi người với việc người đó đang làm.",people:["Dad","Mum","Tom","Mia","Grandma"],
   o:["hang a wreath","decorate a tree","make a snowman","write a Christmas wish","put presents in a stocking"],
   say:["Dad is hanging a wreath on the door.","Mum is decorating the tree.","Tom is making a snowman.","Mia is writing a Christmas wish.","Grandma is putting presents in a stocking."],a:[0,1,2,3,4]},
  {k:"tf",h:"Listen and choose True / False.",say:"Hello, I'm Tom. It's Christmas Eve. I'm making a snowman with my sister Mia. It's big and white. Now we are drinking hot chocolate. Our favourite Christmas song is Jingle Bells.",
   items:[["Tom is making a snowman with Mia.",true],["The snowman is small.",false],["Tom and Mia are drinking milk.",false],["Their favourite Christmas song is Jingle Bells.",true]]}
 ],
 game:"spell", words:NOUNS, mins:{ex:8,listen:14,game:4}},

{id:"hw-xmas-w1d4", wk:1, day:"Thứ 5", date:"2026-12-24", skill:"speak", rule:RULE_SPEECH,
 title:"Nói về Giáng sinh của em · quay video gửi Zalo",
 ex:[
  mc("At Christmas, we ___ a tree.",["decorate","decorating"],0),
  mc("I like to ___ a snowman.",["make","making"],0,{img:IMG["make a snowman"]}),
  gap("Now I can ___ a picture. (draw)","draw",{img:IMG["draw a picture"]}),
  odd(["swim","cook","read","wreath"],"wreath",{vi:"wreath là đồ vật, 3 từ kia là việc em làm được"}),
  tr("Bây giờ tớ có thể bơi.","Now I can swim.|I can swim now.")
 ],
 zalo:true, game:"quiz", words:PHR, mins:{ex:8,speak:15,game:4}},

{id:"hw-xmas-w1d5", wk:1, day:"Thứ 6", date:"2026-12-25", skill:"write", rule:RULE_LETTER,
 title:"Viết: Letter to Santa · nháp cho bài thuyết trình",
 ex:[
  ord("I always try to do my homework."), ord("For Christmas, I would like a new bicycle."),
  mc("This year, I have been a ___ child.",["helpful","help"],0),
  gap("I also wish ___ get good grades.","to"),
  odd(["good","helpful","hardworking","bicycle"],"bicycle",{vi:"bicycle là xe đạp, 3 từ kia tả em ngoan, chăm"}),
  tr("Tớ luôn cố gắng giúp đỡ bố mẹ.","I always try to help my parents.|I always try to help my mum and dad.")
 ],
 write:{h:"Nhìn hình, viết câu đầy đủ cho lá thư gửi Santa.",
  items:[
   {img:IMG.Mia,img2:IMG["help my parents"],mark:"✓",model:"I always try to help my parents.",show:"full"},
   {img:IMG.Tom,img2:IMG["a new bicycle"],mark:"🎁",model:"I would like a new bicycle.",show:"half",half:"I would like a ___."},
   {img:IMG.Mia,img2:IMG["to get good grades"],mark:"⭐",model:"I also wish to get good grades."},
   {img:IMG.Tom,img2:IMG["do my homework"],mark:"✓",model:"I always try to do my homework."},
   {img:IMG.Mia,img2:IMG["a beautiful doll"],mark:"🎁",model:"I would like a beautiful doll."}],
  para:{h:"Viết thư vào vở: <b>My Letter to Santa</b> (dùng thông tin của em)",
   frame:["Dear Santa,","My name is ___. I am ___ years old.","I live in ___.","This year, I have been a ___ child.","I always try to ___ and ___.","For Christmas, I would like ___.","I also wish ___.","Thank you, Santa! Merry Christmas!","Love, ___"],
   model:"Dear Santa, My name is Mia. I am eight years old. I live in Hanoi. This year, I have been a helpful child. I always try to help my parents and do my homework. For Christmas, I would like a beautiful doll. I also wish to have more fun with my family. Thank you, Santa! Merry Christmas! Love, Mia"}},
 game:"memory", words:PHR, mins:{ex:9,write:15,game:4}},

{id:"hw-xmas-w1d6", wk:1, day:"Thứ 7", date:"2026-12-26", skill:"light", rule:RULE_SPEECH,
 title:"Ôn nhẹ: 5 câu nói + thu cả bài thuyết trình",
 ex:[
  mc("What can they see?",["They can see Santa Claus.","They're making a snowman."],0,{img:IMG.santaWindow}),
  gap("They're ___ Christmas songs. (sing)","singing",{img:IMG["sing Christmas songs"]}),
  pic("tree"),
  odd(["swim","cook","draw","snowman"],"snowman",{vi:"snowman là người tuyết, 3 từ kia là việc em làm được"}),
  tr("Cảm ơn các bạn đã lắng nghe!","Thank you for listening!")
 ],
 game:"wordsearch", words:NOUNS, mins:{ex:8,game:5}},

{id:"hw-xmas-w1d7", wk:1, day:"Chủ nhật", date:"2026-12-27", skill:"light", rule:RULE_LETTER,
 title:"Ôn tổng hợp Christmas · thu cả bài thuyết trình",
 ex:[
  mc("What is Grandma doing?",["She's putting presents in a stocking.","She's hanging a wreath."],0,{img:IMG.grandmaStocking}),
  mc("Who is writing a Christmas wish? – Mia ___.",["is","are"],0,{img:IMG["write a Christmas wish"]}),
  gap("Now I can ___ the piano. (play)","play",{img:IMG["play the piano"]}),
  odd(["doll","bicycle","car","homework"],"homework",{vi:"homework là bài tập, 3 từ kia là đồ chơi / quà"}),
  tr("Chúc mừng Giáng sinh!","Merry Christmas!")
 ],
 game:"quiz", words:PHR, mins:{ex:8,game:5}}
];

/* ===== Speaking từng ngày (soạn riêng theo bài Christmas) ===== */
const SPK = {
"hw-xmas-w1d1":{lesson:"Phần 1 · 8 cụm từ, What is he doing?", items:[
 {part:"Nhìn tranh trả lời",img:IMG["hang a wreath"],big:1,q:"Look at the picture. What is he doing?",vi:"Nhìn tranh. Bạn ấy đang làm gì?",st:"He's ___.",m:"He's hanging a wreath.",mv:"Bạn ấy đang treo vòng hoa."},
 {part:"Nhìn tranh trả lời",img:IMG["sing Christmas songs"],big:1,q:"Look at the children. Are they making a snowman?",vi:"Nhìn các bạn nhỏ. Các bạn có đang làm người tuyết không?",st:"Yes, they are. / No, they aren't. They're ___.",m:"No, they aren't. They're singing Christmas songs.",mv:"Không. Các bạn đang hát bài hát Giáng sinh."},
 {part:"Nhìn tranh trả lời",img:IMG["decorate a tree"],big:1,q:"Look at the tree. What colour is the star?",vi:"Nhìn cây thông. Ngôi sao màu gì?",st:"It's ___.",m:"It's yellow.",mv:"Nó màu vàng."},
 {part:"Nói về em",q:"What do you like to do at Christmas?",vi:"Dịp Giáng sinh em thích làm gì?",st:"I like to ___.",m:"I like to decorate a tree.",mv:"Tớ thích trang trí cây thông."}]},
"hw-xmas-w1d2":{lesson:"Phần 2 · Bài đọc, What is she doing?", items:[
 {part:"Nhìn tranh trả lời",img:IMG["write a Christmas wish"],big:1,q:"Look at Mia. What is she doing?",vi:"Nhìn Mia. Bạn ấy đang làm gì?",st:"She's ___.",m:"She's writing a Christmas wish.",mv:"Bạn ấy đang viết điều ước Giáng sinh."},
 {part:"Nhìn tranh trả lời",img:IMG["drink hot chocolate"],big:1,q:"Look at Tom. Is he drinking milk?",vi:"Nhìn Tom. Bạn ấy có đang uống sữa không?",st:"Yes, he is. / No, he isn't. He's ___.",m:"No, he isn't. He's drinking hot chocolate.",mv:"Không. Bạn ấy đang uống sô-cô-la nóng."},
 {part:"Nhìn tranh trả lời",img:IMG.family,big:1,q:"Look at the picture. How many people are there?",vi:"Nhìn tranh. Có bao nhiêu người?",st:"There are ___ people.",m:"There are four people.",mv:"Có bốn người."},
 {part:"Nói về em",q:"Do you like hot chocolate?",vi:"Em có thích sô-cô-la nóng không?",st:"Yes, I do. / No, I don't.",m:"Yes, I do. It's warm and sweet.",mv:"Có ạ. Nó ấm và ngọt."}]},
"hw-xmas-w1d3":{lesson:"Phần 2 · Ai đang làm gì trong bài đọc", items:[
 {part:"Nhìn tranh trả lời",img:IMG.grandmaStocking,big:1,q:"Look at Grandma. What is she doing?",vi:"Nhìn bà. Bà đang làm gì?",st:"She's ___.",m:"She's putting presents in a stocking.",mv:"Bà đang bỏ quà vào chiếc tất."},
 {part:"Nhìn tranh trả lời",img:IMG.dadWreath,big:1,q:"Is Dad hanging a wreath on the window?",vi:"Bố có đang treo vòng hoa lên cửa sổ không?",st:"Yes, he is. / No, he isn't. He's hanging it on the ___.",m:"No, he isn't. He's hanging it on the door.",mv:"Không. Bố đang treo nó lên cửa ra vào."},
 {part:"Nhìn tranh trả lời",img:IMG["make a snowman"],big:1,q:"Look at the snowman. What colour is his hat?",vi:"Nhìn người tuyết. Mũ của người tuyết màu gì?",st:"It's ___ and ___.",m:"It's red and white.",mv:"Nó màu đỏ và trắng."},
 {part:"Nói về em",q:"Who can you see at Christmas?",vi:"Dịp Giáng sinh em có thể gặp ai?",st:"I can see ___.",m:"I can see Santa Claus.",mv:"Tớ có thể gặp ông già Noel."}]},
"hw-xmas-w1d4":{lesson:"Phần 1–4 · Quay video gửi Zalo", items:[
 {part:"Nhìn tranh trả lời",img:IMG.family,big:1,q:"Look at the picture. Is the family at home?",vi:"Nhìn tranh. Cả nhà có đang ở nhà không?",st:"Yes, they are. / No, they aren't.",m:"Yes, they are. They're at home.",mv:"Có ạ. Cả nhà đang ở nhà."},
 {part:"Nhìn tranh trả lời",img:IMG.santaWindow,big:1,q:"Look at the window. Can they see a snowman?",vi:"Nhìn cửa sổ. Các bạn có nhìn thấy người tuyết không?",st:"Yes, they can. / No, they can't. They can see ___.",m:"No, they can't. They can see Santa Claus.",mv:"Không. Các bạn nhìn thấy ông già Noel."},
 {part:"Nhìn tranh trả lời",img:IMG.grandmaStocking,big:1,q:"Look at Grandma. What is she doing?",vi:"Nhìn bà. Bà đang làm gì?",st:"She's ___.",m:"She's putting presents in a stocking.",mv:"Bà đang bỏ quà vào chiếc tất."},
 {part:"Nhìn tranh trả lời",img:IMG["make a snowman"],big:1,q:"The children are making a snowman. It's very cold. What comes next?",vi:"Các bạn đang làm người tuyết. Trời rất lạnh. Tiếp theo các bạn sẽ làm gì?",st:"Next, they're ___.",m:"Next, they're drinking hot chocolate.",mv:"Tiếp theo, các bạn uống sô-cô-la nóng."},
 {part:"Nói về em",q:"What do you like to do at Christmas? Why?",vi:"Dịp Giáng sinh em thích làm gì? Vì sao?",st:"I like to ___ because it is ___.",m:"I like to drink hot chocolate because it is warm and sweet.",mv:"Tớ thích uống sô-cô-la nóng vì nó ấm và ngọt."}]},
"hw-xmas-w1d5":{lesson:"Phần 3 · Letter to Santa", items:[
 {part:"Nhìn tranh trả lời",img:IMG["a new bicycle"],big:1,q:"Look at the picture. What is it?",vi:"Nhìn tranh. Đây là gì?",st:"It's a ___.",m:"It's a new bicycle.",mv:"Đó là một chiếc xe đạp mới."},
 {part:"Nhìn tranh trả lời",img:IMG["help my parents"],big:1,q:"Look at the boy. Is he helping his parents?",vi:"Nhìn bạn trai. Bạn ấy có đang giúp bố mẹ không?",st:"Yes, he is. / No, he isn't.",m:"Yes, he is.",mv:"Có ạ."},
 {part:"Nói về em",q:"What would you like for Christmas?",vi:"Giáng sinh này em muốn có quà gì?",st:"I would like ___.",m:"I would like a remote-control car.",mv:"Tớ muốn có một chiếc ô tô điều khiển."},
 {part:"Nói về em",q:"What do you always try to do?",vi:"Em luôn cố gắng làm việc gì?",st:"I always try to ___.",m:"I always try to do my homework.",mv:"Tớ luôn cố gắng làm bài tập về nhà."}]},
"hw-xmas-w1d6":{lesson:"Mini test cuối tuần · tranh Christmas at Tom's house", items:[
 {part:"Nhìn tranh trả lời",img:IMG.story,big:1,q:"Look at the picture. Is it Christmas Day?",vi:"Nhìn tranh. Hôm nay có phải ngày Giáng sinh không?",st:"Yes, it is. / No, it isn't. It's ___.",m:"No, it isn't. It's Christmas Eve.",mv:"Không. Hôm nay là đêm Giáng sinh."},
 {part:"Nhìn tranh trả lời",img:IMG.story,big:1,q:"Look at number 9. What can they see?",vi:"Nhìn câu số 9. Các bạn nhìn thấy gì?",st:"They can see ___.",m:"They can see Santa Claus.",mv:"Các bạn nhìn thấy ông già Noel."},
 {part:"Nhìn tranh trả lời",img:IMG.story,big:1,q:"Look at number 8. Why do they drink hot chocolate?",vi:"Nhìn câu số 8. Vì sao các bạn uống sô-cô-la nóng?",st:"Because it is ___.",m:"Because it is warm and sweet.",mv:"Vì nó ấm và ngọt."},
 {part:"Bài hôm nay",q:"What would you like for Christmas?",vi:"Giáng sinh này em muốn có quà gì?",st:"I would like ___.",m:"I would like a beautiful doll.",mv:"Tớ muốn có một con búp bê xinh đẹp."}]},
"hw-xmas-w1d7":{lesson:"Mini test cuối tuần · tranh gia đình Tom", items:[
 {part:"Nhìn tranh trả lời",img:IMG.family,big:1,q:"Look at the picture. Are they at school?",vi:"Nhìn tranh. Mọi người có đang ở trường không?",st:"Yes, they are. / No, they aren't. They're ___.",m:"No, they aren't. They're at home.",mv:"Không. Mọi người đang ở nhà."},
 {part:"Nhìn tranh trả lời",img:IMG.family,big:1,q:"Look at the tree. What colour is the star?",vi:"Nhìn cây thông. Ngôi sao màu gì?",st:"It's ___.",m:"It's yellow.",mv:"Nó màu vàng."},
 {part:"Nhìn tranh trả lời",img:IMG.family,big:1,q:"Why is the family happy?",vi:"Vì sao cả nhà vui?",st:"Because it is ___.",m:"Because it is Christmas!",mv:"Vì hôm nay là Giáng sinh!"},
 {part:"Bài hôm nay",q:"What can you do now?",vi:"Bây giờ em làm được việc gì?",st:"Now I can ___ and ___.",m:"Now I can ride a bike and swim.",mv:"Bây giờ tớ biết đi xe đạp và bơi."}]}
};

/* ===== Project: My Christmas & My Year (khung trùng từng chữ với khung trên lớp, bản Lớp 3) ===== */
const PROJECT = {name:"My Christmas & My Year", vi:"Giáng sinh và năm qua của em",
  intro:"Bài nói khoảng 1 phút, cầm <b>cây thông My Year Tree</b> em đã làm: ngôi sao 🌟 là phần chào, mỗi quả châu là một phần. Cả bài hiện ngay từ hôm nay. Mỗi ngày luyện kỹ phần đóng khung đỏ; thứ 7 và chủ nhật thu cả bài.",
  parts:[
   {tag:"🌟 Hello", st:"Hello, everyone! My name is ___. I am ___ years old.", m:"Hello, everyone! My name is Lan. I am nine years old."},
   {tag:"🎄 Christmas", st:"At Christmas, we ___ and ___. I like to ___.", m:"At Christmas, we decorate a tree and sing Christmas songs. I like to make a snowman."},
   {tag:"⭐ My year", st:"This year, I was a ___ child. I always ___ and ___.", m:"This year, I was a helpful child. I always help my parents and do my homework."},
   {tag:"💪 I can", st:"Now I can ___ and ___.", m:"Now I can ride a bike and read English books."},
   {tag:"🎁 My wish", st:"For Christmas, I would like ___. Thank you for listening! Merry Christmas!", m:"For Christmas, I would like a new bicycle. Thank you for listening! Merry Christmas!"}],
  focus:[[1],[0,1],[2],[3],[4],[0,1,2,3,4],[0,1,2,3,4]],
  adv:"nói thêm lý do: <i>I like to make a snowman <b>because it is fun</b>.</i> Cuối bài hỏi các bạn: <i>What do you like to do at Christmas?</i> Giơ từng quả châu lên khi nói tới phần đó."};

/* ===== chép chính tả (mỗi câu đọc 2 lần, nghe lại bao nhiêu lần cũng được) ===== */
const DICT={
 "hw-xmas-w1d1":[["They're making a snowman.","They're making a snowman.|They are making a snowman."],["She's writing a Christmas wish.","She's writing a Christmas wish.|She is writing a Christmas wish."]],
 "hw-xmas-w1d3":[["Dad is hanging a wreath on the door.","Dad is hanging a wreath on the door.|Dad's hanging a wreath on the door."],["They can see Santa Claus.","They can see Santa Claus."],["Grandma is putting presents in a stocking.","Grandma is putting presents in a stocking.|Grandma's putting presents in a stocking."]]};

/* ===== Bài tập kiểu trên trường (tab Bài tập) ===== */
const MCQ=(q,o,a)=>({t:"mc",q,o,a}), DD=(q,o,a,box)=>({t:"dd",q,o,a,...(box?{box}:{})}), MISS=(w,i)=>({t:"miss",w,i});
const WS={
"hw-xmas-w1d1":[
 {h:"Complete the missing letters",vi:"Điền 1 chữ cái còn thiếu để thành từ đúng.",items:[MISS("snowman",3),MISS("wreath",2),MISS("stocking",3),MISS("presents",4),MISS("chocolate",5)]},
 {h:"Choose the best answer",vi:"Chọn đáp án đúng A, B, C hoặc D.",items:[
  MCQ("What ___ they doing? – They're making a snowman.",["is","are","do","does"],1),
  MCQ("She's ___ a Christmas wish.",["write","writes","writing","to write"],2),
  MCQ("He's ___ a wreath on the door.",["hang","hanging","hangs","to hang"],1),
  MCQ("What is Grandma doing? – ___ putting presents in a stocking.",["He's","She's","They're","It's"],1),
  MCQ("Look! They ___ see Santa Claus!",["can","are","is","do"],0),
  MCQ("make → ___",["makeing","making","makking","maks"],1)]},
 {h:"Fill in the blanks",vi:"Chọn từ trong khung để điền vào chỗ trống.",items:(B=>[
  DD("Mum ___ decorating the tree.",B,"is",B),DD("Tom and Mia ___ making a snowman.",B,"are",B),
  DD("They're ___ Christmas songs.",B,"singing",B),DD("Grandma is ___ presents in a stocking.",B,"putting",B)])(["is","are","singing","putting","can"])},
 {h:"Odd one out",vi:"Chọn từ KHÁC LOẠI.",items:[{t:"odd",o:["decorate","hang","sing","snowman"],a:"snowman"}]},
 {h:"Reorder the words to make sentences",vi:"Sắp xếp các từ thành câu đúng.",items:[{t:"ord",s:"Dad is hanging a wreath on the door."},{t:"ord",s:"They're drinking hot chocolate."}]}],
"hw-xmas-w1d2":[
 {h:"Complete the missing letters",vi:"Điền 1 chữ cái còn thiếu để thành từ đúng.",items:[MISS("Christmas",2),MISS("window",3),MISS("sister",2),MISS("family",4),MISS("Grandma",3)]},
 {h:"Choose the best answer",vi:"Chọn đáp án đúng A, B, C hoặc D.",items:[
  MCQ("Mia and Tom ___ making a snowman.",["is","are","am","be"],1),
  MCQ("Grandma ___ drinking hot chocolate.",["are","is","am","do"],1),
  MCQ("Who is writing a Christmas wish? – Tom ___.",["is","are","does","has"],0),
  MCQ("What ___ Dad doing?",["is","are","do","can"],0),
  MCQ("I ___ decorating the tree with Mum.",["am","is","are","can"],0)]},
 {h:"Fill in the blanks",vi:"Chọn từ trong khung để điền vào chỗ trống.",items:(B=>[
  DD("Mia is Tom's ___.",B,"sister",B),DD("Dad is hanging a ___ on the door.",B,"wreath",B),
  DD("Look out of the ___! They can see Santa Claus!",B,"window",B),DD("Grandma is putting presents in a ___.",B,"stocking",B)])(["sister","window","wreath","stocking"])},
 {h:"Odd one out",vi:"Chọn từ KHÁC LOẠI.",items:[{t:"odd",o:["singing","making","drinking","Christmas"],a:"Christmas"}]},
 {h:"Put the sentences in order",vi:"Sắp xếp các câu thành đoạn hội thoại đúng.",items:[{t:"ordp",p:["What is Mum doing?","She's decorating the tree.","What are Tom and Mia doing?","They're making a snowman."]}]}],
"hw-xmas-w1d3":[
 {h:"Complete the missing letters",vi:"Điền 1 chữ cái còn thiếu để thành từ đúng.",items:[MISS("decorating",4),MISS("hanging",2),MISS("singing",4),MISS("putting",3),MISS("writing",3)]},
 {h:"Choose the best answer",vi:"Chọn đáp án đúng A, B, C hoặc D.",items:[
  MCQ("put → ___",["puting","putting","putts","puted"],1),
  MCQ("write → ___",["writeing","writting","writing","writes"],2),
  MCQ("What are they doing? – ___ singing Christmas songs.",["He's","It's","They're","She's"],2),
  MCQ("Who is making a snowman? – Tom ___.",["is","are","does","can"],0),
  MCQ("They can ___ Santa Claus.",["see","seeing","sees","to see"],0),
  MCQ("Mum is ___ the tree.",["decorate","decorates","decorating","to decorate"],2)]},
 {h:"Choose the correct form of the words",vi:"Chọn đúng dạng của từ trong ngoặc.",items:[
  DD("Tom is ___ a snowman. (make)",["make","making","makes"],"making"),DD("We are ___ hot chocolate. (drink)",["drink","drinking","drinks"],"drinking"),
  DD("Mia is ___ a Christmas wish. (write)",["write","writing","writes"],"writing"),DD("Grandma is ___ presents in a stocking. (put)",["put","puting","putting"],"putting")]},
 {h:"Odd one out",vi:"Chọn từ KHÁC LOẠI.",items:[{t:"odd",o:["snowman","stocking","sing","wreath"],a:"sing"}]}],
"hw-xmas-w1d4":[
 {h:"Complete the missing letters",vi:"Điền 1 chữ cái còn thiếu để thành từ đúng.",items:[MISS("bike",1),MISS("piano",2),MISS("story",3),MISS("swim",2),MISS("picture",4)]},
 {h:"Choose the best answer",vi:"Chọn đáp án đúng A, B, C hoặc D.",items:[
  MCQ("I like to ___ hot chocolate.",["drink","drinking","drinks","to drink"],0),
  MCQ("Now I can ___ the piano.",["play","playing","plays","to play"],0),
  MCQ("I like to sing Christmas songs ___ it is fun.",["because","and","but","or"],0),
  MCQ("At Christmas, ___ decorate a tree.",["we","our","us","we're"],0),
  MCQ("Thank you for ___!",["listening","listen","listens","to listen"],0)]},
 {h:"Fill in the blanks",vi:"Chọn từ trong khung để điền vào chỗ trống.",items:(B=>[
  DD("___ Christmas, we sing Christmas songs.",B,"At",B),DD("I ___ to make a snowman.",B,"like",B),
  DD("Now I ___ ride a bike.",B,"can",B),DD("I like hot chocolate ___ it is warm and sweet.",B,"because",B)])(["At","like","can","because"])},
 {h:"Choose TWO correct answers",vi:"Mỗi câu chọn 2 đáp án đúng.",items:[
  {t:"multi",q:"Choose TWO correct sentences.",o:["Now I can swim.","Now I can swimming.","I like to make a snowman.","I like to making a snowman."],a:[0,2]}]},
 {h:"Odd one out",vi:"Chọn từ KHÁC LOẠI.",items:[{t:"odd",o:["piano","bike","book","sing"],a:"sing"}]}],
"hw-xmas-w1d5":[
 {h:"Complete the missing letters",vi:"Điền 1 chữ cái còn thiếu để thành từ đúng.",items:[MISS("helpful",4),MISS("homework",4),MISS("bicycle",2),MISS("health",3),MISS("grades",3)]},
 {h:"Choose the best answer",vi:"Chọn đáp án đúng A, B, C hoặc D.",items:[
  MCQ("I always try ___ my parents.",["help","to help","helping","helps"],1),
  MCQ("For Christmas, I would ___ a new bicycle.",["like","likes","liking","to like"],0),
  MCQ("I also wish ___ have good health.",["to","for","at","and"],0),
  MCQ("This year, I have been a ___ child.",["good","well","goods","goodly"],0),
  MCQ("I always try to be nice ___ my friends.",["to","at","on","for"],0)]},
 {h:"Fill in the letter",vi:"Chọn từ trong khung để điền vào lá thư.",items:(B=>[
  DD("___ Santa,",B,"Dear",B),DD("I ___ in Hanoi.",B,"live",B),DD("This year, I ___ a good child.",B,"have been",B),
  DD("For Christmas, I ___ a beautiful doll.",B,"would like",B),DD("___, Mia",B,"Love",B)])(["Dear","live","have been","would like","Love"])},
 {h:"Odd one out",vi:"Chọn từ KHÁC LOẠI.",items:[{t:"odd",o:["doll","bicycle","car","homework"],a:"homework"}]}],
"hw-xmas-w1d6":[
 {h:"Complete the missing letters",vi:"Điền 1 chữ cái còn thiếu để thành từ đúng.",items:[MISS("Christmas",3),MISS("chocolate",2),MISS("wreath",4)]},
 {h:"Choose the best answer",vi:"Chọn đáp án đúng A, B, C hoặc D.",items:[
  MCQ("What are they doing? – They're ___ a tree.",["decorating","decorate","decorates","to decorate"],0),
  MCQ("Who is putting presents in a stocking? – Grandma ___.",["is","are","does","can"],0),
  MCQ("I like to make a snowman ___ it is fun.",["because","and","but","or"],0),
  MCQ("For Christmas, I would like ___ new bicycle.",["a","an","two","some"],0)]},
 {h:"Reorder the words to make sentences",vi:"Sắp xếp các từ thành câu đúng.",items:[{t:"ord",s:"Mum and Tom are decorating a big green tree."},{t:"ord",s:"I would like a new bicycle for Christmas."}]},
 {h:"Odd one out",vi:"Chọn từ KHÁC LOẠI.",items:[{t:"odd",o:["good","helpful","hardworking","window"],a:"window"}]}],
"hw-xmas-w1d7":[
 {h:"Complete the missing letters",vi:"Điền 1 chữ cái còn thiếu để thành từ đúng.",items:[MISS("snowman",5),MISS("stocking",6),MISS("presents",2)]},
 {h:"Choose the best answer",vi:"Chọn đáp án đúng A, B, C hoặc D.",items:[
  MCQ("This year, I was a ___ child.",["helpful","help","helps","helping"],0),
  MCQ("Now I can ___ English books.",["read","reading","reads","to read"],0),
  MCQ("What is Dad doing? – He's ___ a wreath.",["hanging","hang","hangs","to hang"],0),
  MCQ("At Christmas, we ___ Christmas songs.",["sing","singing","sings","to sing"],0)]},
 {h:"Reorder the words to make sentences",vi:"Sắp xếp các từ thành câu đúng.",items:[{t:"ord",s:"Look out of the window, we can see Santa Claus!"},{t:"ord",s:"This year, I was a helpful child."}]},
 {h:"Odd one out",vi:"Chọn từ KHÁC LOẠI.",items:[{t:"odd",o:["Mum","Dad","Mia","tree"],a:"tree"}]}]
};

/* ===== gắn Speaking, Project, chép chính tả, bài tập vào từng ngày ===== */
BTD.forEach((d,i)=>{
  d.cam={p2:[],p3:{img:IMG.family,qs:[]},p4:[],proj:i}; d.spk=SPK[d.id].items; d.pre=[];
  const MINS={"hw-xmas-w1d1":{vocab:3,ex:8,listen:12,speak:6,game:4},"hw-xmas-w1d2":{ex:9,read:15,speak:6,game:5},"hw-xmas-w1d3":{ex:8,listen:14,speak:6,game:4},
    "hw-xmas-w1d4":{ex:12,speak:18,game:5},"hw-xmas-w1d5":{ex:10,write:15,speak:6,game:4},"hw-xmas-w1d6":{ex:6,speak:6,game:3},"hw-xmas-w1d7":{ex:6,speak:6,game:3}};
  d.mins=Object.assign({},MINS[d.id],{yhw:0}); const m=d.mins;
  if(DICT[d.id]){d.listen=d.listen||[];d.listen.push({k:"write",h:"Dictation. Listen and write the sentences. Nghe chép chính tả: mỗi câu đọc 2 lần, em bấm 🔊 nghe lại bao nhiêu lần cũng được. Viết cả câu, nhớ chữ hoa và dấu chấm.",items:DICT[d.id].map(([t,a])=>({say:t+" ... "+t,a,sent:1}))});m.listen=(m.listen||0)+3}
  if(WS[d.id]){d.ws=[{h:"Look, choose and write",vi:"Nhìn hình, chọn đáp án, viết từ hoặc dịch câu sang tiếng Anh.",items:d.ex},...WS[d.id]]}
});
