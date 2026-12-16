window.LESSON={
no:38,
title:['〜のは・〜のが・〜のを','turning verbs into nouns','dal verbo al nome'],
kanji:'n4',
labels:{'どうし':['verbs','verbi'],'めいし':['nouns','nomi'],'ほかの ことば':['other words','altre parole'],'〜のは 〜です':['doing … is …','fare … è …'],'〜のが {好|す}きです':['like doing','mi piace fare'],'〜のを {忘|わす}れました':['forgot to','ho dimenticato di'],'〜のを {知|し}って いますか':['did you know that …?','sai che …?']},
scene:A=>`<path fill="#d8f3dc" d="M0 0h1000v430H0z"/><path fill="#74c69d" d="M0 200h1000v230H0z"/><g fill="#52a67c"><circle cx="80" cy="120" r="70"/><circle cx="180" cy="150" r="54"/><circle cx="930" cy="120" r="76"/><circle cx="830" cy="156" r="50"/></g>${A.person(420,122,1.12,{top:'#f4a261',skin:'#a86a43',hair:'#1e1414'})}<g transform="translate(560 96)"><g fill="none" stroke="#1c2340" stroke-width="9"><circle cx="30" cy="74" r="36"/><circle cx="170" cy="74" r="36"/></g><path d="M30 74l36-52h64l40 52M66 22l36 52h-72M102 74l28-52M130 22l-6-20h22M54 4h26" fill="none" stroke="#d62246" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(250 60)"><path d="M6 34h62l-10 62H16z" fill="#d17a4a"/><path d="M0 22h74v18H0z" fill="#b5602f"/><path d="M37 22V0" stroke="#2d6a4f" stroke-width="7"/><path d="M36 0q-8-26 10-40" stroke="#2d6a4f" stroke-width="7" fill="none"/><path d="M44-34q24-16 36 4-20 12-36-4z" fill="#2d6a4f"/></g>`,
hero:{q:'{何|なに}を するのが {好|す}きですか。',a:[['{歩|ある}く','walking','camminare','{公園|こうえん}を {歩|ある}くのが {好|す}きです。'],['{育|そだ}てる','growing things','coltivare','{花|はな}を {育|そだ}てるのが {好|す}きです。']]},
words:{
'どうし':[['🌱','そだてます','breed, bring up','allevare / crescere'],['📦','はこびます','carry','trasportare'],['🕯️','なくなります','pass away','morire / mancare'],['🏥','にゅういんします','enter hospital','essere ricoverato'],['🏠','たいいんします','leave hospital','essere dimesso'],['🔘','[でんげんを] {入|い}れます','turn on [power]','accendere [la corrente]'],['📴','[でんげんを] きります','turn off [power]','spegnere [la corrente]'],['🔑','[かぎを] かけます','lock','chiudere a chiave'],['🧹','せいりします','tidy up','riordinare']],
'めいし':[['👶','あかちゃん','baby','neonato'],['🎒','しょうがっこう','elementary school','scuola elementare'],['🏫','ちゅうがっこう','middle school','scuola media'],['🚉','えきまえ','front of the station','davanti alla stazione'],['🏖️','かいがん','seaside, seashore','costa / riva del mare'],['🤥','うそ','lie','bugia'],['📄','しょるい','document','documento'],['🔃','かいらん','circular','circolare'],['🧪','けんきゅうしつ','laboratory','laboratorio'],['💮','はんこ','seal stamp','timbro']],
'ほかの ことば':[['😊','きもちが いい','pleasant','piacevole'],['🤢','きもちが わるい','unpleasant','spiacevole / nauseante'],['🔹','〜せい','made in ~','prodotto in ~']]
},
pats:[
{h:'〜のは 〜です',x:['{一人|ひとり}で この {荷物|にもつ}を {運|はこ}ぶ＜のは＞ {無理|むり}です。'],m:['Plain form + の makes a noun: “doing that”. Then say what it is like.','Forma piana + の crea un nome: “fare questo”. Poi si dice com’è.'],pic:'<span>📦</span><span>😣</span>'},
{h:'〜のが 〜です',x:['わたしは {花|はな}を {育|そだ}てる＜のが {好|す}きです＞。','{東京|とうきょう}の {人|ひと}は {歩|ある}く＜のが {速|はや}いです＞。'],m:['For likes, dislikes, skills and speed.','Per gusti, abilità e velocità.'],pic:'<span>🌷</span><span>❤️</span>'},
{h:'〜のを {忘|わす}れました',x:['かぎを かける＜のを {忘|わす}れました＞。'],m:['Forgot to do something you had to do. Dictionary form + のを.','Dimenticare di fare qualcosa che si doveva fare. Forma del dizionario + のを.'],pic:'<span>🔑</span><span>😱</span>'},
{h:'〜のを {知|し}って いますか',x:['{鈴木|すずき}さんが {来月|らいげつ} {結婚|けっこん}する＜のを {知|し}って いますか＞。','いいえ、 ＜{知|し}りませんでした＞。'],m:['Do you know that …? If you learn it just now, answer しりませんでした.','Sai che …? Se lo si scopre adesso, si risponde しりませんでした.'],pic:'<span>💍</span><span>😮</span>'},
{h:'〜のは 〜です（つよく {言|い}います）',x:['わたしが {生|う}まれた＜のは＞ {小|ちい}さい {村|むら}＜です＞。'],m:['Put the important part last: “The place where I was born is …”.','Si mette alla fine la parte importante: “Il posto dove sono nato è …”.'],pic:'<span>👶</span><span>🏞️</span>'}
],
pract:{
'〜のは 〜です':[
{p:'⚽😊',a:'みんなで サッカーを するのは {楽|たの}しいです。',e:'Playing soccer together is fun.',i:'Giocare a calcio tutti insieme è divertente.'},
{p:'🌃🚶⚠️',a:'{夜|よる} {遅|おそ}く {一人|ひとり}で {歩|ある}くのは {危|あぶ}ないです。',e:'Walking alone late at night is dangerous.',i:'Camminare da soli a tarda notte è pericoloso.',alt:['{夜|よる} {一人|ひとり}で {遅|おそ}く {歩|ある}くのは {危|あぶ}ないです。']},
{p:'🎹🤯',a:'ピアノを {弾|ひ}くのは {難|むずか}しいです。',e:'Playing the piano is difficult.',i:'Suonare il piano è difficile.'}],
'〜のが {好|す}きです':[
{p:'📷❤️',a:'わたしは {写真|しゃしん}を とるのが {好|す}きです。',e:'I like taking photos.',i:'Mi piace fare foto.'},
{p:'🍳🏆',a:'{妹|いもうと}は お{菓子|かし}を {作|つく}るのが {上手|じょうず}です。',e:'My younger sister is good at making sweets.',i:'Mia sorella minore è brava a fare i dolci.'},
{p:'🍚💨',a:'{父|ちち}は {食|た}べるのが {速|はや}いです。',e:'My father eats fast.',i:'Mio padre mangia in fretta.'}],
'〜のを {忘|わす}れました':[
{p:'🥛🛒❌',a:'{牛乳|ぎゅうにゅう}を {買|か}うのを {忘|わす}れました。',e:'I forgot to buy milk.',i:'Ho dimenticato di comprare il latte.'},
{p:'💊❌',a:'{薬|くすり}を {飲|の}むのを {忘|わす}れました。',e:'I forgot to take my medicine.',i:'Ho dimenticato di prendere la medicina.'},
{p:'💮❓',a:'{書類|しょるい}に はんこを {押|お}しましたか。',r:'あっ、 {押|お}すのを {忘|わす}れました。',e:'Did you stamp the document?',i:'Hai messo il timbro sul documento?',alt:['はんこを {書類|しょるい}に {押|お}しましたか。']}],
'〜のを {知|し}って いますか':[
{p:'👩💍❓',a:'{木村|きむら}さんに {赤|あか}ちゃんが {生|う}まれたのを {知|し}って いますか。',r:'いいえ、 {知|し}りませんでした。',e:'Did you know Ms. Kimura had a baby?',i:'Sai che la signora Kimura ha avuto un bambino?'},
{p:'📅❌❓',a:'あしたの {会議|かいぎ}が {中止|ちゅうし}に なったのを {知|し}って いますか。',r:'ええ、 {部長|ぶちょう}に {聞|き}きました。',e:'Did you know tomorrow’s meeting was cancelled?',i:'Sai che la riunione di domani è stata annullata?'},
{p:'🎂📅',a:'わたしが {日本|にほん}へ {来|き}たのは {去年|きょねん}の {春|はる}です。',e:'It was last spring that I came to Japan.',i:'È stato la primavera scorsa che sono venuto in Giappone.'}]
},
talk:[
['{何|なに}を するのが {好|す}きですか。','〜のが {好|す}きです。','What do you like doing?','Che cosa ti piace fare?'],
['{日本語|にほんご}を {勉強|べんきょう}するのは どうですか。','{難|むずか}しいですが、 〜です。','How is studying Japanese?','Com’è studiare giapponese?'],
['{最近|さいきん} {何|なに}を するのを {忘|わす}れましたか。','〜のを {忘|わす}れました。','What did you forget to do recently?','Che cosa hai dimenticato di fare ultimamente?'],
['{日本|にほん}の {面白|おもしろ}い ことを {教|おし}えます。 〜のを {知|し}って いますか。','ええ、 {知|し}って います。 ／ いいえ、 {知|し}りませんでした。','Tell your partner something interesting and ask if they know it.','Racconta una curiosità e chiedi se la conosce già.'],
['あなたが いちばん {行|い}きたいのは どこですか。','いちばん {行|い}きたいのは 〜です。','Where do you most want to go?','Qual è il posto dove vuoi andare di più?']
],
quiz:[
['{朝|あさ} {早|はや}く {起|お}きる＿ {大変|たいへん}です。',['のは','のを','ことを'],'〜のは 〜です','〜のは 〜です'],
['わたしは {絵|え}を かく＿ {好|す}きです。',['のが','のを','のに'],'〜のが 好きです','〜のが 好きです'],
['{電気|でんき}を {消|け}す＿ {忘|わす}れました。',['のを','のが','のに'],'〜のを 忘れました','〜のを 忘れました'],
['{電気|でんき}を ＿のを {忘|わす}れました。',['{消|け}す','{消|け}した','{消|け}して'],'Dictionary form + のを 忘れました','Forma del dizionario + のを 忘れました'],
['「{田中|たなか}さんが {入院|にゅういん}したのを {知|し}って いますか。」「えっ、 ＿。」',['{知|し}りませんでした','{知|し}りません','{知|し}って いませんでした'],'You learn it now: しりませんでした','Lo scopri adesso: しりませんでした'],
['わたしが {生|う}まれた＿ {北海道|ほっかいどう}です。',['のは','のに','のを'],'〜のは 〜です puts the stress at the end.','〜のは 〜です mette l’accento sulla fine.'],
['{出|で}かける まえに、 ドアに かぎを ＿。',['かけます','はこびます','いれます'],'かぎを かけます = lock','かぎを かけます = chiudere a chiave'],
['{入院|にゅういん}します ↔ ＿',['たいいんします','そだてます','はこびます'],'Opposites: enter ↔ leave hospital','Contrari: essere ricoverato ↔ dimesso'],
['{重|おも}い {荷物|にもつ}を ＿。 📦',['はこびます','そだてます','きります'],'はこびます = carry','はこびます = trasportare'],
['{本当|ほんとう} ↔ ＿',['うそ','はんこ','しょるい'],'Opposites: truth ↔ lie','Contrari: verità ↔ bugia'],
['🏖️ {夏|なつ}、 ＿を {散歩|さんぽ}します。',['かいがん','けんきゅうしつ','しょうがっこう'],'かいがん = seaside','かいがん = riva del mare']
]
};
