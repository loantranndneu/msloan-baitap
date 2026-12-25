// Đề luyện cuối học kỳ I · Tiếng Anh 3 (Global Success Unit 1–10), làm online cuối tuần 2–3/1/2027.
// Trắc nghiệm: đáp án đúng viết ở o[0], trang tự trộn. ord: cụm theo thứ tự đúng. Nghe: G girl, B boy, W woman, M man.
const TRAPS={};
const DAYS=[
{id:"c1",date:"02/01",hw:"w1d6",min:15,title:"Đề số 1 · Unit 1–10 (trọng tâm Unit 1–5)",
s1:[
{t:"ls",say:["B: Hello, I'm Ben. What's your name?","G: My name's Linh."],p:"What's the girl's name?",o:["Linh","Lucy","Mary","Mai"]},
{t:"ls",say:["W: How old are you, Nam?","B: I'm nine. My sister is seven."],p:"How old is Nam?",o:["nine","seven","eight","ten"],x:"Nam nói I'm nine. Seven là tuổi của em gái."},
{t:"ls",say:["G: What's your hobby, Minh?","B: I like swimming. I don't like running."],p:"What's Minh's hobby?",o:["swimming","running","singing","drawing"],x:"Minh nói I don't like running → không phải running."},
{t:"ls",say:["M: Touch your nose, please.","G: My nose? OK!"],p:"Which part of the body?",o:["nose","ear","mouth","eye"]},
{t:"lstf",say:["B: Who's that?","G: It's my friend Mary. She's eight."],p:"Mary is the girl's sister.",a:false,x:"It's my friend Mary → Mary là bạn, không phải chị em."},
{t:"lsw",say:["G: Hi! My name's Lucy. L, U, C, Y."],p:"Write the girl's name.",a:["lucy"]}],
s2:[
{t:"mc",k:"Odd one out",p:"Which word is different?",o:["school","eye","ear","nose"],x:"eye, ear, nose là bộ phận cơ thể."},
{t:"mc",k:"Odd one out",p:"Which word is different?",o:["fine","singing","dancing","drawing"],x:"singing, dancing, drawing là sở thích."},
{t:"fill",k:"Complete the word",p:"h___d (bàn tay)",a:["an","hand"]},
{t:"fill",k:"Unscramble the letters",p:"g – n – i – s – n – i – g",a:["singing"]},
{t:"fill",k:"Complete the word",p:"f___ce (khuôn mặt)",a:["a","face"]}],
s3:[
{t:"mc",p:"___ are you? – I'm fine, thank you.",o:["How","What","Who","How old"]},
{t:"mc",p:"What's ___ name? – Her name is Mai.",o:["her","his","your","my"],x:"Câu trả lời Her name → hỏi bằng her."},
{t:"mc",p:"Is this Ben? – No, ___.",o:["it isn't","it is","he isn't","I'm not"]},
{t:"mc",p:"___ old are you? – I'm eight years old.",o:["How","What","Who","Where"]},
{t:"mc",p:"I like ___. – Me too!",o:["dancing","dance","dances","a dance"],x:"like + V-ing: dancing (bỏ e rồi thêm ing)."},
{t:"mc",p:"Nice to meet you, Lucy. – ___",o:["Nice to meet you, too.","I'm fine, thank you.","Goodbye.","Yes, it is."]}],
s4:[
{t:"txt",text:"Hello! My name is Mary. I'm eight years old. This is my friend Ben. He's nine. I like drawing and singing. Ben doesn't like singing. He likes swimming and running."},
{t:"tf",p:"Mary is eight years old.",a:true},
{t:"tf",p:"Ben is Mary's brother.",a:false,x:"This is my friend Ben → Ben là bạn của Mary."},
{t:"tf",p:"Mary likes drawing.",a:true},
{t:"tf",p:"Ben likes singing.",a:false,x:"Ben doesn't like singing."},
{t:"match",k:"Match",p:"Match the questions and answers.",pairs:[["What's your name?","My name's Nam."],["How old are you?","I'm eight."],["How are you?","Fine, thank you."],["Who's that?","It's my friend Mai."]]}],
s5:[
{t:"ord",c:["What's","your","hobby?"]},
{t:"ord",c:["Who's","that","girl?"]},
{t:"ord",c:["My","hobby","is","drawing."]},
{t:"ord",c:["Open","your","mouth,","please."]}]},

{id:"c2",date:"03/01",hw:"w1d7",min:15,title:"Đề số 2 · Unit 1–10 (trọng tâm Unit 6–10)",
s1:[
{t:"ls",say:["B: Let's go to the computer room.","G: OK, let's go."],p:"Which room?",o:["computer room","music room","art room","library"]},
{t:"ls",say:["W: What colour is your school bag, Mai?","G: It's pink. My pencil case is blue."],p:"What colour is Mai's school bag?",o:["pink","blue","red","green"],x:"Blue là màu hộp bút, không phải cặp sách."},
{t:"ls",say:["M: What do you do at break time, Nam?","B: I play chess. My friends play football."],p:"Nam plays ___ at break time.",o:["chess","football","badminton","basketball"],x:"Football là các bạn của Nam chơi."},
{t:"ls",say:["G: May I go out, Miss Hoa?","W: Yes, you can."],p:"What does the girl ask?",o:["May I go out?","May I come in?","May I sit down?","May I open my book?"]},
{t:"lstf",say:["B: Do you have a ruler?","G: No, I don't. I have a pencil and an eraser."],p:"The girl has a ruler.",a:false,x:"No, I don't → bạn gái không có thước."},
{t:"lsw",say:["W: How many books are there?","B: There are five books."],p:"There are ___ books.",a:["five","5"]}],
s2:[
{t:"mc",k:"Odd one out",p:"Which word is different?",o:["library","ruler","pen","eraser"],x:"ruler, pen, eraser là đồ dùng học tập; library là phòng."},
{t:"mc",k:"Odd one out",p:"Which word is different?",o:["badminton","red","yellow","green"],x:"red, yellow, green là màu sắc."},
{t:"mc",k:"Odd one out",p:"Which word is different?",o:["gym","chess","football","volleyball"],x:"chess, football, volleyball là trò chơi; gym là phòng thể dục."},
{t:"fill",k:"Complete the word",p:"r___ler (thước kẻ)",a:["u","ruler"]},
{t:"fill",k:"Unscramble the letters",p:"d – n – u – o – r – g – y – a – l – p",a:["playground"]}],
s3:[
{t:"mc",p:"What colour ___ your pens? – They're red.",o:["are","is","am","do"],x:"pens là số nhiều → are."},
{t:"mc",p:"___ is my school bag. It's new.",o:["This","These","They","Those"],x:"school bag là số ít → This is."},
{t:"mc",p:"Do you like table tennis? – Yes, ___.",o:["I do","I like","I am","I can"]},
{t:"mc",p:"May I come in? – ___",o:["Yes, you can.","Yes, I can.","Yes, it is.","Yes, I do."]},
{t:"mc",p:"These are my ___.",o:["pencils","pencil","a pencil","pencil case"],x:"These are + danh từ số nhiều."},
{t:"mc",p:"___ do you do at break time? – I play word puzzles.",o:["What","How","Who","Where"]}],
s4:[
{t:"txt",text:"Hi, I'm Linh. This is my school. It's big. There is a library, a computer room and a gym. At break time, I play badminton with my friend Lucy. Lucy likes chess, but she doesn't like badminton. My school bag is purple and my pencils are green."},
{t:"tf",p:"Linh's school is small.",a:false,x:"It's big."},
{t:"tf",p:"There is a gym at Linh's school.",a:true},
{t:"tf",p:"Linh plays badminton at break time.",a:true},
{t:"tf",p:"Linh's pencils are purple.",a:false,x:"Cặp sách màu tím, bút chì màu xanh lá."},
{t:"match",k:"Match",p:"Match the questions and answers.",pairs:[["What colour is it?","It's yellow."],["Do you have an eraser?","Yes, I do."],["Is this your classroom?","Yes, it is."],["May I sit down?","Yes, you can."]]}],
s5:[
{t:"ord",c:["Let's","go","to the","playground."]},
{t:"ord",c:["What","colour","are","they?"]},
{t:"ord",c:["I","have","two","blue","pens."]},
{t:"ord",c:["Don't","talk","in","the library."]}]}
];
