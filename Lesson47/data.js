window.LESSON={
no:47,
title:['〜そうです・〜ようです','I hear, it seems','ho sentito che, sembra che'],
kanji:'n4',
labels:{'どうし':['verbs','verbi'],'けいようし・めいし':['adjectives, nouns','aggettivi, nomi'],'ひと・くるま':['people, vehicles','persone, veicoli'],'〜そうです（{聞|き}きました）':['I hear that','ho sentito che'],'〜ようです':['it seems (I judge)','sembra (lo deduco)'],'{音|おと}・{味|あじ}・におい':['sound, taste, smell','suono, sapore, odore']},
scene:A=>`<path fill="#ffc9de" d="M0 0h1000v430H0z"/><path fill="#8c6bb1" d="M0 200h1000v230H0z"/><g transform="translate(120 54)"><path d="M0 0h180v112H0z" fill="#33415c"/><path d="M10 10h160v92H10z" fill="#bde0fe"/><circle cx="60" cy="50" r="20" fill="#ffb703"/><ellipse cx="112" cy="62" rx="36" ry="18" fill="#fff"/><path d="M70 112h40v26H70z" fill="#33415c"/><path d="M60 0L36-32M120 0l24-32" stroke="#33415c" stroke-width="7" stroke-linecap="round"/></g>${A.person(430,122,1.12,{top:'#118ab2',long:1,skin:'#ffe1cc',hair:'#b4602a'})}<g transform="translate(496 116)" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"><path d="M0-12q14 14 0 30M18-26q28 30 0 58"/></g><g transform="translate(580 70)"><path d="M0 24h120v84H0z" fill="#fff"/><path d="M120 50h34l26 28v30h-60z" fill="#fff"/><path d="M130 58h20l16 20h-36z" fill="#9ad1ea"/><path d="M0 84h180v10H0z" fill="#d62246"/><path d="M50 36h16v14h14v14H66v14H50V64H36V50h14z" fill="#d62246"/><path d="M74 8h30v16H74z" fill="#d62246"/><circle cx="38" cy="110" r="17" fill="#1c2340"/><circle cx="144" cy="110" r="17" fill="#1c2340"/></g><g transform="translate(830 80)" stroke="#d62246" stroke-width="9" stroke-linecap="round"><path d="M0 20h30M-4-12l26-16M-4 52l26 16"/></g>`,
hero:{q:'{外|そと}が うるさいですね。 {何|なに}か あったんですか。',a:[['{聞|き}きました','I heard','ho sentito','{事故|じこ}が あった そうです。 {田中|たなか}さんが {言|い}って いました。'],['{見|み}ました','I can see','vedo','{人|ひと}が {集|あつ}まって いますね。 {事故|じこ}が あった ようです。']]},
words:{
'どうし':[['👥🤝','[ひとが] あつまります','gather (people)','radunarsi, raccogliersi'],['👋💔','[ひとが] わかれます','separate (people)','lasciarsi, separarsi'],['👴⏳','ながいきします','live long','vivere a lungo'],['🔊👂','[おとが] します','be heard (sound/voice)','sentirsi (suono/voce)'],['🥘👅','[あじが] します','taste','avere un sapore'],['👃✨','[においが] します','smell','avere un odore'],['🌂🌧️','[かさを] さします','put up (an umbrella)','aprire (l’ombrello)'],['💍🥂','こんやくします','get engaged','fidanzarsi ufficialmente']],
'けいようし・めいし':[['⛈️😨','ひどい','terrible','terribile, orribile'],['👻😱','こわい','frightening, scary','spaventoso, pauroso'],['📺☀️','てんきよほう','weather forecast','previsioni del tempo'],['🗣️📊','はっぴょう','presentation','presentazione, annuncio'],['🧪⚗️','じっけん','experiment','esperimento'],['👨‍👩‍👧‍👦📈','じんこう','population','popolazione'],['🔬🧬','かがく','science','scienza']],
'ひと・くるま':[['🚓🚨','パトカー','patrol car','auto della polizia'],['🚑💨','きゅうきゅうしゃ','ambulance','ambulanza'],['♂️🤵','だんせい','male','maschio'],['♀️💃','じょせい','female','femmina'],['👤↔️','あいて','the other person','l’altra parte, interlocutore'],['💑💖','こいびと','sweetheart, partner','fidanzato/a, amante']]
},
pats:[
{h:'〜そうです（{聞|き}いた こと）',x:['{天気予報|てんきよほう}に よると、 あしたは {寒|さむ}く なる ＜そうです＞。','{隣|となり}の {人|ひと}は {来月|らいげつ} {結婚|けっこん}する ＜そうです＞。'],m:['I hear that …. Pass on news. Plain form + そうです. Give the source with 〜に よると.','Ho sentito che …. Si riferisce una notizia. Forma piana + そうです. La fonte si indica con 〜に よると.'],pic:'<span>📺</span><span>👂</span>'},
{h:'〜ようです',x:['{人|ひと}が {大勢|おおぜい} {集|あつ}まって いますね。','{事故|じこ}の ＜ようです＞ね。 パトカーと {救急車|きゅうきゅうしゃ}が {来|き}て いますよ。'],m:['It seems: your own judgement from what you see, hear or feel. な-adjective + な; noun + の.','Sembra: una deduzione da ciò che si vede, si sente o si prova. Aggettivo in な + な; nome + の.'],pic:'<span>🚓</span><span>🚑</span>'},
{h:'{二|ふた}つの 「そうです」',m:['Same sound, different form and meaning (Lesson 43 and Lesson 47).','Stesso suono, ma forma e significato diversi (lezioni 43 e 47).'],tbl:[['','{見|み}て {思|おも}います 👀','{聞|き}きました 👂'],['{降|ふ}ります','{降|ふ}り＜そうです＞','{降|ふ}る ＜そうです＞'],['おいしい','おいし＜そうです＞','おいしい ＜そうです＞'],['{元気|げんき}[な]','{元気|げんき}＜そうです＞','{元気|げんき}だ ＜そうです＞']]},
{h:'{声|こえ} ／ {音|おと} ／ におい ／ {味|あじ}が します',x:['{変|へん}な {音|おと}＜が します＞ね。','この スープは レモンの {味|あじ}＜が します＞。'],m:['You notice a voice, a sound, a smell or a taste.','Si avverte una voce, un suono, un odore o un sapore.'],pic:'<span>👃</span><span>🍋</span>'}
],
pract:{
'〜そうです（{聞|き}きました）':[
{p:'📺🌨️',a:'{天気予報|てんきよほう}に よると、 あしたは {雪|ゆき}が {降|ふ}る そうです。',e:'According to the weather forecast, it will snow tomorrow.',i:'Secondo le previsioni domani nevicherà.'},
{p:'👩💍👂',a:'クララさんは {来月|らいげつ} {結婚|けっこん}する そうです。',e:'I hear Klara is getting married next month.',i:'Ho sentito che Klara si sposa il mese prossimo.',alt:['{来月|らいげつ} クララさんは {結婚|けっこん}する そうです。']},
{p:'📰🌏',a:'{新聞|しんぶん}に よると、 インドネシアで {地震|じしん}が あった そうです。',e:'According to the newspaper, there was an earthquake in Indonesia.',i:'Secondo il giornale c’è stato un terremoto in Indonesia.'},
{p:'🎬👂❓',a:'あの {映画|えいが}は どうですか。',r:'とても {怖|こわ}い そうですよ。',e:'What’s that film like?',i:'Com’è quel film?'}],
'〜ようです':[
{p:'💡🚪🔊👀',a:'{隣|となり}の {部屋|へや}に だれか いる ようです。',e:'There seems to be someone in the next room.',i:'Sembra che ci sia qualcuno nella stanza accanto.'},
{p:'🤧🌡️',a:'せきも {出|で}るし、 {頭|あたま}も {痛|いた}いし、 かぜを ひいた ようです。',e:'I’m coughing and I have a headache: I seem to have caught a cold.',i:'Ho la tosse e il mal di testa: sembra che abbia preso il raffreddore.',alt:['{頭|あたま}も {痛|いた}いし、 せきも {出|で}るし、 かぜを ひいた ようです。']},
{p:'🚗❌🔧',a:'エンジンが {故障|こしょう}の ようです。',e:'The engine seems to be out of order.',i:'Sembra che il motore sia guasto.'},
{p:'🏪👥👥👀',a:'あの {店|みせ}は {人気|にんき}が ある ようです。',e:'That shop seems to be popular.',i:'Sembra che quel negozio sia popolare.'}],
'{音|おと}・{味|あじ}・におい':[
{p:'🍛👃',a:'いい においが しますね。',r:'カレーを {作|つく}って いる ようですね。',e:'Something smells good.',i:'Che buon profumo.'},
{p:'👶🔊',a:'{子|こ}どもの {声|こえ}が します。',e:'I can hear a child’s voice.',i:'Si sente la voce di un bambino.'},
{p:'🥛👅😖',a:'この {牛乳|ぎゅうにゅう}は {変|へん}な {味|あじ}が します。',e:'This milk tastes strange.',i:'Questo latte ha un sapore strano.'}]
},
talk:[
['{最近|さいきん} どんな ニュースを {聞|き}きましたか。','〜に よると、 〜そうです。','What news have you heard recently?','Che notizie hai sentito ultimamente?'],
['あしたの {天気|てんき}は どうですか。 {天気予報|てんきよほう}を {見|み}て ください。','{天気予報|てんきよほう}に よると、 〜そうです。','Check the forecast. What will the weather be like tomorrow?','Guarda le previsioni. Che tempo farà domani?'],
['{友|とも}だちや {家族|かぞく}の ニュースを {教|おし}えて ください。','〜さんは 〜そうです。','Tell me some news about a friend or your family.','Racconta una novità di un amico o della famiglia.'],
['（👥👥🚓） あそこに {人|ひと}が {集|あつ}まって います。 {何|なに}が あったと {思|おも}いますか。','〜ようです。','A crowd has gathered over there. What do you think happened?','Laggiù c’è molta gente. Che cosa pensi sia successo?'],
['{今|いま} {何|なに}か {音|おと}や においが しますか。','〜の {音|おと}が します。 ／ 〜の においが します。 ／ {何|なに}も しません。','Can you hear or smell anything now?','Senti qualche rumore o odore adesso?']
],
quiz:[
['ニュースに ＿、 {大|おお}きい {火事|かじ}が あった そうです。',['よると','よって','ついて'],'The source: 〜に よると','La fonte: 〜に よると'],
['{田中|たなか}さんに {聞|き}きました。 {会議|かいぎ}は ＿ そうです。 👂',['{中止|ちゅうし}だ','{中止|ちゅうし}の','{中止|ちゅうし}な'],'Hearsay: noun + だ そうです','Notizia riferita: nome + だ そうです'],
['{天気予報|てんきよほう}に よると、 あしたは ＿ そうです。',['{晴|は}れる','{晴|は}れて','{晴|は}れよう'],'Hearsay: plain form + そうです','Notizia riferita: forma piana + そうです'],
['（👀☁️ {空|そら}を {見|み}て います） {雨|あめ}が ＿そうです。',['{降|ふ}り','{降|ふ}る','{降|ふ}った'],'You look at the sky: ます-form + そうです','Guardi il cielo: forma in ます + そうです'],
['あの {人|ひと}は {病気|びょうき}＿ ようです。',['の','だ','な'],'Noun + の ようです','Nome + の ようです'],
['{彼|かれ}は さかなが {嫌|きら}い＿ ようです。',['な','の','だ'],'な-adjective + な ようです','Aggettivo in な + な ようです'],
['いい におい＿ します。',['が','を','に'],'においが します','においが します'],
['{雨|あめ}が {降|ふ}って いるので、 かさを ＿。',['さします','します','あつまります'],'かさを さします = put up an umbrella','かさを さします = aprire l’ombrello'],
['けがを した {人|ひと}が いるので、 ＿を {呼|よ}びます。 🚑',['きゅうきゅうしゃ','てんきよほう','じっけん'],'きゅうきゅうしゃ = ambulance','きゅうきゅうしゃ = ambulanza'],
['{女性|じょせい} ↔ ＿',['だんせい','こいびと','あいて'],'Opposites: woman ↔ man','Contrari: donna ↔ uomo'],
['{人|ひと}が {集|あつ}まります ↔ {人|ひと}が ＿',['わかれます','さします','ながいきします'],'Opposites: gather ↔ part','Contrari: riunirsi ↔ separarsi']
]
};
