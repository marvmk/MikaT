window.LESSON={
no:26,
title:['〜んです','explaining, asking politely','spiegare, chiedere con cortesia'],
kanji:'n4',
labels:{'どうし':['verbs','verbi'],'めいし・ほか':['nouns, others','nomi, altro'],'〜んですか':['why? what’s going on?','perché? che succede?'],'〜んです':['explaining','spiegare'],'〜て いただけませんか':['could you please …?','potrebbe …?'],'〜たら いいですか':['what should I …?','che cosa devo …?']},
scene:A=>`<path fill="#b8e0d2" d="M0 0h1000v430H0z"/><path fill="#6a9c89" d="M0 206h1000v224H0z"/><g transform="translate(90 30)"><path d="M0 0h210v128H0z" fill="#fff"/><path d="M0 0l70 18v110L0 110zM140 18L210 0v110l-70 18z" fill="#dceadf"/><path d="M18 78q40-50 90-18t84-26" stroke="#d1495b" stroke-width="7" stroke-dasharray="14 10" fill="none" stroke-linecap="round"/><path d="M184 8a16 16 0 0 1 16 16q0 12-16 28-16-16-16-28a16 16 0 0 1 16-16z" fill="#d1495b"/></g>${A.person(400,122,1.12,{top:'#ef8354',skin:'#ffe1cc',hair:'#b4602a'})}${A.person(630,122,1.12,{top:'#3d5a80',long:1,skin:'#e8b088',hair:'#2a1c17'})}<g transform="translate(516 62)"><path d="M-38-40h76v58H6l-16 20v-20h-28z" fill="#fff"/><path d="M-12-20q2-12 14-12t14 12q0 8-10 13-5 3-5 9" stroke="#3d5a80" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="1" cy="11" r="4" fill="#3d5a80"/></g><g transform="translate(800 70)"><path d="M0 0h110v130H0z" fill="#3d5a80"/><path d="M10 12h90v64H10z" fill="#fff"/><path d="M20 24h50M20 40h70M20 56h40" stroke="#3d5a80" stroke-width="6"/><path d="M34 96h42v12H34z" fill="#fff"/></g>`,
hero:{q:'どう したんですか。',a:[['{道|みち}','the way','la strada','{道|みち}が わからないんです。'],['{気分|きぶん}','feeling ill','malessere','{気分|きぶん}が {悪|わる}いんです。']]},
words:{
'どうし':[['🧐','みます','check / look at','controllare'],['🔎','さがします','look for / search','cercare'],['⏰✖️','おくれます','be late','essere in ritardo'],['⏰✔️','まにあいます','be in time','fare in tempo'],['🥳','さんかします','attend [a party]','partecipare [a una festa]'],['📝','もうしこみます','apply for / enter for','iscriversi / fare domanda'],['🧹','かたづきます','be put in order','essere messo in ordine'],['🗑️👉','{出|だ}します','put out [trash]','buttare [la spazzatura]'],['🔥','もえます','burn [trash]','bruciare']],
'めいし・ほか':[['📅👍','つごうが いい','convenient','conveniente (tempo)'],['📅👎','つごうが わるい','inconvenient','scomodo (tempo)'],['😊','きぶんが いい','feel well','sentirsi bene'],['🤢','きぶんが わるい','feel ill','sentirsi male'],['🥋','じゅうどう','judo','judo'],['🏃','うんどうかい','sports day','giornata dello sport'],['📍','ばしょ','place','posto / luogo'],['🤝','ボランティア','volunteer','volontario'],['🗑️','ごみ','garbage / trash','spazzatura'],['📦','おきば','place to put things','deposito'],['🍾','びん','bottle','bottiglia'],['🥫','かん','can','lattina'],['☕','おゆ','hot water','acqua calda'],['💨','ガス','gas','gas']]
},
pats:[
{h:'〜んです の {作|つく}り{方|かた}',m:['Plain form + んです. な-adjectives and nouns take な.','Forma piana + んです. Gli aggettivi in な e i nomi prendono な.'],tbl:[['','〜んです'],['{行|い}きます','{行|い}く＜んです＞'],['{来|き}ませんでした','{来|こ}なかった＜んです＞'],['{悪|わる}い','{悪|わる}い＜んです＞'],['ひま[な] ／ {病気|びょうき}','ひま＜なんです＞ ／ {病気|びょうき}＜なんです＞']]},
{h:'〜んですか',x:['{雨|あめ}が {降|ふ}って いる＜んですか＞。','どうして {遅|おく}れた＜んですか＞。'],m:['You saw or heard something and want to know more. Don’t use it when you simply want a fact: it can sound like blame.','Hai visto o sentito qualcosa e vuoi saperne di più. Non usarlo per una semplice informazione: può sembrare un rimprovero.'],pic:'<span>☔</span><span>❓</span>'},
{h:'〜んです',x:['バスが {来|こ}なかった＜んです＞。'],m:['Gives the reason or explains the situation.','Dà il motivo o spiega la situazione.'],pic:'<span>🚌</span><span>💬</span>'},
{h:'〜んですが、 〜て いただけませんか',x:['{道|みち}が わからない＜んですが＞、 {教|おし}え＜て いただけませんか＞。'],m:['A very polite request. 〜んですが introduces the situation first.','Una richiesta molto cortese. 〜んですが introduce prima la situazione.'],pic:'<span>🗺️</span><span>🙏</span>'},
{h:'〜んですが、 〜たら いいですか',x:['カメラを {買|か}いたい＜んですが＞、 どこで {買|か}っ＜たら いいですか＞。'],m:['Asking for advice: “What should I do?”','Chiedere un consiglio: “Che cosa devo fare?”'],pic:'<span>📷</span><span>🤔</span>'}
],
pract:{
'〜んですか':[
{p:'👀📷✨',a:'いい カメラですね。 どこで {買|か}ったんですか。',r:'{新宿|しんじゅく}で {買|か}ったんです。',e:'That’s a nice camera. Where did you buy it?',i:'Che bella macchina fotografica. Dove l’hai comprata?'},
{p:'👀☔',a:'{雨|あめ}が {降|ふ}って いるんですか。',r:'ええ、 {降|ふ}って います。',e:'Is it raining? (You see a wet umbrella.)',i:'Sta piovendo? (Vedi un ombrello bagnato.)'},
{p:'🍫❌❓',a:'どうして チョコレートを {食|た}べないんですか。',r:'ダイエットを して いるんです。',e:'Why don’t you eat the chocolate?',i:'Perché non mangi il cioccolato?',alt:['チョコレートを どうして {食|た}べないんですか。']}],
'〜んです':[
{p:'⏰❌ ← 🚌',a:'どうして {遅|おく}れたんですか。',r:'バスが {来|こ}なかったんです。',e:'Why were you late?',i:'Perché hai fatto tardi?'},
{p:'🤒',a:'{今日|きょう}は {早|はや}く {帰|かえ}ります。 {気分|きぶん}が {悪|わる}いんです。',e:'I’m going home early today. I feel ill.',i:'Oggi torno a casa presto. Mi sento male.'},
{p:'🥋❓',a:'{運動会|うんどうかい}に {参加|さんか}しないんですか。',r:'ええ。 {都合|つごう}が {悪|わる}いんです。',e:'Aren’t you taking part in the sports day?',i:'Non partecipi alla giornata dello sport?'}],
'〜て いただけませんか':[
{p:'📝👀',a:'レポートを {書|か}いたんですが、 ちょっと {見|み}て いただけませんか。',e:'I’ve written a report. Could you take a look at it?',i:'Ho scritto una relazione. Potrebbe darle un’occhiata?'},
{p:'🗺️❓',a:'{道|みち}が わからないんですが、 {教|おし}えて いただけませんか。',e:'I don’t know the way. Could you tell me?',i:'Non conosco la strada. Potrebbe indicarmela?'},
{p:'🖊️',a:'ペンを {忘|わす}れたんですが、 {貸|か}して いただけませんか。',e:'I forgot my pen. Could you lend me one?',i:'Ho dimenticato la penna. Potrebbe prestarmene una?'}],
'〜たら いいですか':[
{p:'🗑️❓',a:'ごみを {捨|す}てたいんですが、 どこに {出|だ}したら いいですか。',e:'I want to throw out the trash. Where should I put it?',i:'Vorrei buttare la spazzatura. Dove devo metterla?'},
{p:'📱❌❓',a:'スマホを なくしたんですが、 どう したら いいですか。',e:'I’ve lost my phone. What should I do?',i:'Ho perso il telefono. Che cosa devo fare?'},
{p:'📝📅❓',a:'ボランティアに {参加|さんか}したいんですが、 いつまでに {申|もう}し{込|こ}んだら いいですか。',e:'I want to join as a volunteer. By when should I apply?',i:'Vorrei partecipare come volontario. Entro quando devo iscrivermi?'}]
},
talk:[
['どうして {日本語|にほんご}を {勉強|べんきょう}して いるんですか。','〜んです。 ／ 〜たいんです。','Why are you studying Japanese?','Come mai studi il giapponese?'],
['すてきな {時計|とけい}ですね。 どこで {買|か}ったんですか。','〜で {買|か}ったんです。 ／ {父|ちち}に もらったんです。','Nice watch! Where did you get it?','Che bell’orologio! Dove l’hai preso?'],
['{先生|せんせい}に お{願|ねが}いして ください。','〜んですが、 〜て いただけませんか。','Ask your teacher for something politely.','Chiedi qualcosa all’insegnante con cortesia.'],
['{日本|にほん}で おみやげを {買|か}いたいんですが、 {何|なに}を {買|か}ったら いいですか。','〜が いいと {思|おも}います。','I want to buy souvenirs in Japan. What should I buy?','Vorrei comprare dei souvenir in Giappone. Che cosa mi consigli?'],
['あなたの {町|まち}では、 ごみを いつ {出|だ}しますか。','〜ようびに {出|だ}します。','When do you put out the trash in your town?','Nella tua città quando si butta la spazzatura?']
],
quiz:[
['どうして きのう ＿んですか。',['{来|こ}なかった','{来|き}ませんでした','{来|き}なかった'],'Plain form + んです. The negative of 来ます is こない.','Forma piana + んです. Il negativo di 来ます è こない.'],
['きょうは ひま＿んです。',['な','だ','の'],'な-adjective + なんです','Aggettivo in な + なんです'],
['{弟|おとうと}は {病気|びょうき}＿んです。',['な','だ','い'],'Noun + なんです','Nome + なんです'],
['{頭|あたま}が ＿んです。 🤕',['いたい','いたいな','いたいだ'],'い-adjective + んです','Aggettivo in い + んです'],
['{道|みち}が わからないんですが、 {教|おし}えて ＿。',['いただけませんか','いいですか','ください ませんか'],'〜て いただけませんか is very polite.','〜て いただけませんか è molto cortese.'],
['カメラを {買|か}いたいんですが、 どこで ＿ いいですか。',['{買|か}ったら','{買|か}うたら','{買|か}って'],'た-form + ら いいですか = asking for advice','Forma in た + ら いいですか = chiedere consiglio'],
['パスポートを なくしたんですが、 ＿ したら いいですか。',['どう','{何|なに}','どんな'],'どう したら いいですか = what should I do?','どう したら いいですか = che cosa devo fare?'],
['タクシーで {行|い}きましたから、 {時間|じかん}に ＿。',['{間|ま}に {合|あ}いました','{遅|おく}れました','{片|かた}づきました'],'まにあいます = be in time','まにあいます = fare in tempo'],
['🔎 かぎを ＿ います。',['さがして','もえて','おくれて'],'さがします = look for','さがします = cercare'],
['{日|にち}ようびは ちょっと つごうが ＿んです。 すみません。',['わるい','いい','{多|おお}い'],'つごうが わるい = it’s not convenient','つごうが わるい = non mi è possibile'],
['ここは ごみの ＿です。',['{置|お}き{場|ば}','{運動会|うんどうかい}','お{湯|ゆ}'],'おきば = place to put things','おきば = luogo dove mettere qualcosa']
]
};
