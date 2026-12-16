window.LESSON={
no:22,
title:['〜ているひと','describing with sentences','descrivere con frasi'],
labels:{'どうし':['verbs','verbi'],'めいし':['clothes, home','vestiti, casa'],'〜{人|ひと}':['the person who','la persona che'],'〜{物|もの}・{所|ところ}':['the thing, the place','la cosa, il luogo'],'〜{時間|じかん}・{約束|やくそく}':['time, plans','tempo, impegni']},
scene:A=>`<path fill="#f4d9d0" d="M0 0h1000v430H0z"/><path fill="#b5838d" d="M0 206h1000v224H0z"/><path d="M190 26h300" stroke="#6d4b57" stroke-width="9" stroke-linecap="round"/><path d="M206 26v180M474 26v180" stroke="#6d4b57" stroke-width="9"/><g transform="translate(250 34)"><path d="M0 10l-16 14v54h14V50l2 70h44l2-70v28h14V24L44 10q-22 16-44 0z" fill="#1b62a8"/></g><g transform="translate(336 34)"><path d="M8 8h36l-4 34 22 78H-10L12 42z" fill="#d1495b"/></g><g transform="translate(414 34)"><path d="M0 8h46l12 16-12 10v54H0V34l-12-10z" fill="#ffb703"/><path d="M0 48h46v9H0zM0 66h46v9H0z" fill="#fff"/></g>${A.person(640,130,1.14,{top:'#2f7d5b',skin:'#e8b088',hair:'#2a1c17'})}<path d="M572 74q68-76 136 0l26 6q-94 20-188 0z" fill="#c98f4e"/><path d="M578 70q62 16 124 0v10q-62 14-124 0z" fill="#7d4a22"/><g fill="none" stroke="#1c2340" stroke-width="6"><circle cx="617" cy="134" r="17"/><circle cx="663" cy="134" r="17"/><path d="M634 134h12"/></g><g transform="translate(830 60)"><path d="M0 0h110v146H0z" fill="#8a5a36"/><path d="M10 10h90v126H10z" fill="#dceff7"/><path d="M24 120l60-80M44 128l48-64" stroke="#fff" stroke-width="7"/></g>`,
hero:{q:'ミラーさんは どの {人|ひと}ですか。',a:[['めがね','glasses','occhiali','めがねを かけて いる {人|ひと}です。'],['ぼうし','hat','cappello','ぼうしを かぶって いる {人|ひと}です。']]},
words:{
'どうし':[['👕','きます','put on [a shirt]','mettersi [una camicia/sopra]'],['👖','はきます','put on [shoes/trousers]','mettersi [scarpe/pantaloni]'],['👒','かぶります','put on [a hat]','mettersi [un cappello]'],['👓','かけます','put on [glasses]','mettersi [gli occhiali]'],['👶','うまれます','be born','nascere']],
'めいし':[['🧥','コート','coat','cappotto'],['👔','スーツ','suit','completo / suit'],['🧶','セーター','sweater','maglione'],['🧢','ぼうし','hat, cap','cappello'],['👓','めがね','glasses','occhiali'],['🏢','アパート','apartment','appartamento']]
},
pats:[
{h:'どうし ＋ めいし',m:['A verb in the plain form goes straight before the noun.','Un verbo in forma piana va direttamente davanti al nome.'],tbl:[['','〜{人|ひと}'],['{行|い}きます','{京都|きょうと}へ ＜{行|い}く＞ {人|ひと}'],['{行|い}きません','{京都|きょうと}へ ＜{行|い}かない＞ {人|ひと}'],['{行|い}きました','{京都|きょうと}へ ＜{行|い}った＞ {人|ひと}'],['{着|き}て います','コートを ＜{着|き}て いる＞ {人|ひと}']]},
{h:'〜{人|ひと}は 〜です',x:['＜めがねを かけて いる {人|ひと}＞は サントスさんです。'],m:['The whole phrase works as one noun: “the person who is wearing glasses”.','Tutta la frase funziona come un nome: “la persona che porta gli occhiali”.'],pic:'<span>👓</span><span>🧍</span>'},
{h:'〜が {作|つく}った 〜',x:['これは ＜ミラーさんが {作|つく}った ケーキ＞です。'],m:['Inside the phrase, the person who does it takes が, not は.','Dentro la frase, chi fa l’azione prende が, non は.'],pic:'<span>🧍</span><span>🎂</span>'},
{h:'〜{時間|じかん} ／ {約束|やくそく} ／ {用事|ようじ}',x:['{朝|あさ}ごはんを ＜{食|た}べる {時間|じかん}＞が ありません。','{友|とも}だちと ＜{会|あ}う {約束|やくそく}＞が あります。'],m:['Time to do, a plan to do, something to do: use the dictionary form.','Tempo di fare, impegno di fare, cose da fare: si usa la forma del dizionario.'],pic:'<span>⏰</span><span>🍞</span>'}
],
pract:{
'〜{人|ひと}':[
{p:'👓🧍',a:'めがねを かけて いる {人|ひと}は サントスさんです。',e:'The person wearing glasses is Mr. Santos.',i:'La persona con gli occhiali è il signor Santos.'},
{p:'👗🔴',a:'{赤|あか}い ワンピースを {着|き}て いる {人|ひと}は マリアさんです。',e:'The person wearing a red dress is Maria.',i:'La persona con il vestito rosso è Maria.'},
{p:'☕🧍',a:'コーヒーを {飲|の}んで いる {人|ひと}は だれですか。',r:'ミラーさんです。',e:'Who is the person drinking coffee?',i:'Chi è la persona che beve il caffè?'},
{p:'👒❓',a:'ぼうしを かぶって いる {人|ひと}は どなたですか。',r:'{先生|せんせい}です。',e:'Who is the person wearing a hat?',i:'Chi è la persona con il cappello?'}],
'〜{物|もの}・{所|ところ}':[
{p:'🧍🎂',a:'これは ミラーさんが {作|つく}った ケーキです。',e:'This is a cake Mr. Miller made.',i:'Questa è una torta fatta dal signor Miller.'},
{p:'📖🌫️',a:'きのう {買|か}った {本|ほん}を {忘|わす}れました。',e:'I forgot the book I bought yesterday.',i:'Ho dimenticato il libro che ho comprato ieri.'},
{p:'🏥👶',a:'ここは わたしが {生|う}まれた {病院|びょういん}です。',e:'This is the hospital where I was born.',i:'Questo è l’ospedale dove sono nato.'},
{p:'🏠✨',a:'{駅|えき}から {近|ちか}い アパートが いいです。',e:'I’d like an apartment near the station.',i:'Vorrei un appartamento vicino alla stazione.'}],
'〜{時間|じかん}・{約束|やくそく}':[
{p:'⏰🏦❓',a:'{銀行|ぎんこう}へ {行|い}く {時間|じかん}が ありますか。',r:'いいえ、 ありません。',e:'Do you have time to go to the bank?',i:'Hai tempo di andare in banca?'},
{p:'🧑‍🤝‍🧑🍽️',a:'{友|とも}だちと {食事|しょくじ}する {約束|やくそく}が あります。',e:'I have a plan to eat with a friend.',i:'Ho un impegno per mangiare con un amico.'},
{p:'☕⏰❌',a:'コーヒーを {飲|の}む {時間|じかん}が ありません。',e:'I have no time to drink coffee.',i:'Non ho tempo di bere un caffè.'}]
},
talk:[
['あなたの {先生|せんせい}は どの {人|ひと}ですか。','〜を {着|き}て いる {人|ひと}です。 ／ 〜を かけて いる {人|ひと}です。','Which person is your teacher? (Use a photo.)','Chi è il tuo insegnante? (Usa una foto.)'],
['{今日|きょう} {着|き}て いる {服|ふく}は どこで {買|か}いましたか。','〜で {買|か}いました。','Where did you buy the clothes you are wearing today?','Dove hai comprato i vestiti che porti oggi?'],
['あなたが {生|う}まれた {所|ところ}は どんな {所|ところ}ですか。','〜い {所|ところ}です。 ／ 〜な {所|ところ}です。','What is the place where you were born like?','Com’è il luogo dove sei nato?'],
['どんな うちに {住|す}みたいですか。','〜うちに {住|す}みたいです。','What kind of house do you want to live in?','In che tipo di casa vuoi vivere?'],
['{本|ほん}を {読|よ}む {時間|じかん}が ありますか。','はい、 あります。 ／ いいえ、 あまり ありません。','Do you have time to read books?','Hai tempo di leggere?']
],
quiz:[
['コーヒーを ＿ いる {人|ひと}は だれですか。',['のんで','のみて','のんだ'],'〜て いる 人 = the person who is …ing','〜て いる 人 = la persona che sta …'],
['これは わたしが ＿ {写真|しゃしん}です。',['とった','とりました','とって'],'Plain past before a noun','Passato piano davanti al nome'],
['これは ミラーさん＿ {作|つく}った ケーキです。',['が','は','を'],'Inside the phrase use が.','Dentro la frase si usa が.'],
['{朝|あさ}ごはんを ＿ じかんが ありません。',['たべる','たべます','たべて'],'Dictionary form + 時間','Forma del dizionario + 時間'],
['{友|とも}だちと {会|あ}う ＿が あります。',['やくそく','めがね','{部屋|へや}'],'やくそく = appointment, promise','やくそく = impegno, promessa'],
['セーターを ＿。',['きます','はきます','かぶります'],'Tops: きます','Parte superiore: きます'],
['くつを ＿。',['はきます','きます','かけます'],'Shoes and trousers: はきます','Scarpe e pantaloni: はきます'],
['ぼうしを ＿。',['かぶります','はきます','きます'],'Hats: かぶります','Cappelli: かぶります'],
['めがねを ＿。',['かけます','かぶります','はきます'],'Glasses: かけます','Occhiali: かけます'],
['わたしは 1990{年|ねん}に ＿。',['うまれました','かけました','はきました'],'うまれます = be born','うまれます = nascere'],
['❄️ {寒|さむ}いですから、 ＿を {着|き}て ください。',['コート','めがね','アパート'],'コート = coat','コート = cappotto']
]
};
