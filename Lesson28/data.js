window.LESSON={
no:28,
title:['〜ながら・〜し','while, habits, reasons','mentre, abitudini, motivi'],
kanji:'n4',
labels:{'どうし':['verbs','verbi'],'けいようし・めいし':['adjectives, nouns','aggettivi, nomi'],'〜ながら':['while doing','mentre'],'〜て います':['habits','abitudini'],'〜し、 〜し':['and what’s more','e inoltre'],'それで':['so, that’s why','perciò']},
scene:A=>`<path fill="#ffcad4" d="M0 0h1000v430H0z"/><path fill="#9d8189" d="M0 206h1000v224H0z"/><path d="M60 40h150v120H60z" fill="#fff"/><path d="M72 52h126v96H72z" fill="#a9def9"/><circle cx="160" cy="80" r="16" fill="#ffd166"/>${A.person(430,126,1.15,{top:'#2a9d8f',long:1,skin:'#e8b088',hair:'#2a1c17'})}<path d="M372 120q-4-84 58-84t60 84" fill="none" stroke="#1c2340" stroke-width="10"/><rect x="360" y="110" width="22" height="42" rx="10" fill="#ef476f"/><rect x="480" y="110" width="22" height="42" rx="10" fill="#ef476f"/><g fill="#1c2340"><ellipse cx="548" cy="78" rx="13" ry="10"/><path d="M555 78V30h7v48z"/><ellipse cx="330" cy="70" rx="12" ry="9"/><path d="M337 70V28l26-7v12l-19 6v31z"/></g><g transform="translate(600 100)"><path d="M0 14q46-22 86 0 40-22 86 0v86q-46-20-86 0-40-20-86 0z" fill="#fff"/><path d="M86 14v86" stroke="#9d8189" stroke-width="5"/><path d="M16 34q28-10 54 0M16 54q28-10 54 0M102 34q28-10 54 0M102 54q28-10 54 0" stroke="#c9b5bb" stroke-width="5" fill="none"/></g><g transform="translate(830 130)"><path d="M0 0h70v52q0 20-20 20H20Q0 72 0 52z" fill="#f4a261"/><path d="M70 10h10q14 0 14 16t-26 18" fill="none" stroke="#f4a261" stroke-width="9"/><path d="M22-12q-8-12 0-22t0-20M46-12q-8-12 0-22t0-20" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/></g>`,
hero:{q:'{何|なに}を しながら {勉強|べんきょう}しますか。',a:[['{音楽|おんがく}','music','musica','{音楽|おんがく}を {聞|き}きながら {勉強|べんきょう}します。'],['コーヒー','coffee','caffè','コーヒーを {飲|の}みながら {勉強|べんきょう}します。']]},
words:{
'どうし':[['🥖🛒','[パンが] うれます','sell [bread]','vendersi [il pane]'],['💃','おどります','dance','ballare'],['🦷','かみます','chew / bite','masticare / mordere'],['👈','えらびます','choose','scegliere'],['🙅‍♂️','ちがいます','be different','essere diverso'],['🎓🚌','かよいます','go to and from [university]','frequentare [l’università]'],['📝','メモします','take a memo','prendere nota']],
'けいようし・めいし':[['🤓','まじめ','serious','serio / diligente'],['🔥','ねっしん','earnest','entusiasta / zelante'],['👼','やさしい','gentle / kind','gentile'],['👑','えらい','great / admirable','ammirevole / grande'],['👌','ちょうどいい','proper / just right','andare bene / perfetto'],['🔄','しゅうかん','custom','abitudine / usanza'],['🔷','かたち','form / shape','forma'],['🎨','いろ','color','colore'],['👅','あじ','taste','gusto / sapore'],['🍬','ガム','chewing gum','gomma da masticare'],['🛍️','しなもの','goods','articoli / merce'],['🏷️','ねだん','price','prezzo'],['💰','きゅうりょう','salary','stipendio'],['🎁','ボーナス','bonus','bonus'],['📺','ばんぐみ','program','programma (TV)'],['🎭','ドラマ','drama','serie TV / drama'],['📖','しょうせつ','novel','romanzo'],['✍️','しょうせつか','novelist','romanziere'],['🎤','かしゅ','singer','cantante']]
},
pats:[
{h:'〜ながら',x:['{音楽|おんがく}を {聞|き}き＜ながら＞ {歩|ある}きます。','{働|はたら}き＜ながら＞ {大学|だいがく}で {勉強|べんきょう}して います。'],m:['Verb without ます + ながら. One person does two things at once; the second is the main one.','Verbo senza ます + ながら. La stessa persona fa due cose insieme; la seconda è la principale.'],pic:'<span>🎧</span><span>🚶</span>'},
{h:'〜て います（しゅうかん）',x:['{毎朝|まいあさ} ジョギングを し＜て います＞。','{子|こ}どもの とき、 {毎晩|まいばん} {8時|はちじ}に {寝|ね}＜て いました＞。'],m:['A habit you repeat. Use 〜て いました for past habits.','Un’abitudine che si ripete. 〜て いました per le abitudini passate.'],pic:'<span>🏃</span><span>🌅</span>'},
{h:'〜し、 〜し',m:['List reasons or good points: “and what’s more”. Plain form + し.','Elencare motivi o pregi: “e inoltre”. Forma piana + し.'],tbl:[['','〜し'],['{降|ふ}って います','{雨|あめ}も {降|ふ}って いる＜し＞'],['{安|やす}い','{安|やす}い＜し＞'],['{親切|しんせつ}[な]','{親切|しんせつ}＜だし＞'],['{雨|あめ}','{雨|あめ}＜だし＞']]},
{h:'〜し、 〜も 〜',x:['この {店|みせ}は {安|やす}い＜し＞、 {味|あじ}＜も＞ いいです。'],m:['も often goes with し: it adds one more point.','Con し si usa spesso も: aggiunge un altro punto.'],pic:'<span>🏷️</span><span>😋</span>'},
{h:'それで',x:['{駅|えき}から {近|ちか}いし、 {安|やす}いし…。 ＜それで＞ この アパートを {選|えら}んだんです。'],m:['So, that’s why: it connects to what was just said.','Perciò, ecco perché: si collega a ciò che è stato appena detto.'],pic:'<span>🏠</span><span>👉</span>'}
],
pract:{
'〜ながら':[
{p:'🎧🚶',a:'{音楽|おんがく}を {聞|き}きながら {歩|ある}きます。',e:'I walk while listening to music.',i:'Cammino ascoltando la musica.'},
{p:'📺🍚',a:'テレビを {見|み}ながら ごはんを {食|た}べます。',e:'I eat while watching TV.',i:'Mangio guardando la TV.'},
{p:'☕📰',a:'コーヒーを {飲|の}みながら {新聞|しんぶん}を {読|よ}みます。',e:'I read the newspaper while drinking coffee.',i:'Leggo il giornale bevendo il caffè.'},
{p:'💼🎓',a:'{働|はたら}きながら {大学|だいがく}で {勉強|べんきょう}して います。',e:'I’m working while studying at university.',i:'Lavoro e intanto studio all’università.'}],
'〜て います':[
{p:'🌅🏃',a:'*{毎朝|まいあさ} *ジョギングを ^して います。',e:'I jog every morning.',i:'Ogni mattina faccio jogging.'},
{p:'🚃🏢',a:'*いつも *{電車|でんしゃ}で ^{会社|かいしゃ}へ {行|い}って います。',e:'I always go to the office by train.',i:'Vado sempre in ufficio in treno.'},
{p:'🌞❓',a:'{休|やす}みの {日|ひ}は {何|なに}を して いますか。',r:'たいてい {小説|しょうせつ}を {読|よ}んで います。',e:'What do you usually do on your days off?',i:'Che cosa fai di solito nei giorni liberi?'}],
'〜し、 〜し':[
{p:'🚉✨',a:'この アパートは {駅|えき}から {近|ちか}いし、 {安|やす}いです。',e:'This apartment is near the station, and cheap too.',i:'Questo appartamento è vicino alla stazione e anche economico.'},
{p:'👩‍🏫😊🧠',a:'{先生|せんせい}は {親切|しんせつ}だし、 {熱心|ねっしん}だし、 {教|おし}え{方|かた}も じょうずです。',e:'The teacher is kind, enthusiastic and good at teaching.',i:'L’insegnante è gentile, appassionata e sa insegnare bene.',alt:['{先生|せんせい}は {熱心|ねっしん}だし、 {親切|しんせつ}だし、 {教|おし}え{方|かた}も じょうずです。']},
{p:'🌧️💴❌🏠',a:'{雨|あめ}も {降|ふ}って いるし、 お{金|かね}も ないし、 きょうは どこも {行|い}きません。',e:'It’s raining and I have no money, so I’m not going anywhere today.',i:'Piove e non ho neanche soldi, quindi oggi non vado da nessuna parte.'}],
'それで':[
{p:'❓🎤',a:'どうして この {歌手|かしゅ}が {好|す}きなんですか。',r:'{歌|うた}も じょうずだし、 ダンスも できるし…。',e:'Why do you like this singer?',i:'Perché ti piace questo cantante?'},
{p:'🏷️😋 ➡️ 👥',a:'ここは {安|やす}いし、 おいしいし…。 それで {人|ひと}が {多|おお}いんですね。',e:'It’s cheap and good here… So that’s why there are so many people.',i:'Qui è economico e buono… Ecco perché c’è tanta gente.',alt:['ここは おいしいし、 {安|やす}いし…。 それで {人|ひと}が {多|おお}いんですね。']}]
},
talk:[
['ごはんを {食|た}べながら {何|なに}を しますか。','〜ながら 〜ます。 ／ {何|なに}も しません。','What do you do while eating?','Che cosa fai mentre mangi?'],
['{毎日|まいにち} {何|なに}を して いますか。','〜て います。','What do you do every day?','Che cosa fai ogni giorno?'],
['{子|こ}どもの とき、 {休|やす}みの {日|ひ}に {何|なに}を して いましたか。','よく 〜て いました。','What did you use to do on days off as a child?','Da bambino che cosa facevi nei giorni liberi?'],
['どうして {今|いま}の うちを {選|えら}んだんですか。','〜し、 〜し、 それで {選|えら}んだんです。','Why did you choose the home you live in now?','Perché hai scelto la casa in cui vivi adesso?'],
['あなたの {国|くに}の いい {所|ところ}を {教|おし}えて ください。','〜し、 〜し、 〜も 〜です。','Tell me the good points of your country.','Dimmi i pregi del tuo Paese.']
],
quiz:[
['{音楽|おんがく}を ＿ながら {勉強|べんきょう}します。',['{聞|き}き','{聞|き}く','{聞|き}いて'],'Verb without ます + ながら','Verbo senza ます + ながら'],
['この {店|みせ}は {安|やす}い＿、 おいしいです。',['し','だし','で'],'い-adjective + し','Aggettivo in い + し'],
['{田中|たなか}さんは まじめ＿、 {親切|しんせつ}です。',['だし','し','なし'],'な-adjective + だし','Aggettivo in な + だし'],
['きょうは {日|にち}ようび＿、 {天気|てんき}も いいし、 {出|で}かけましょう。',['だし','し','くて'],'Noun + だし','Nome + だし'],
['{毎朝|まいあさ} {新聞|しんぶん}を ＿ います。',['{読|よ}んで','{読|よ}み','{読|よ}む'],'A habit: 〜て います','Un’abitudine: 〜て います'],
['{子|こ}どもの とき、 {毎日|まいにち} {川|かわ}で {泳|およ}いで ＿。',['いました','います','ください'],'A past habit: 〜て いました','Un’abitudine passata: 〜て いました'],
['「この {町|まち}は きれいだし、 {静|しず}かだし…。」「＿ ここに {住|す}んで いるんですね。」',['それで','でも','もし'],'それで = that’s why','それで = ecco perché'],
['{電話|でんわ}を しながら {運転|うんてん}しては ＿。',['いけません','いいです','できます'],'〜ては いけません = must not','〜ては いけません = non si deve'],
['ケーキと アイスクリームと、 どちらを ＿か。',['{選|えら}びます','{通|かよ}います','かみます'],'えらびます = choose','えらびます = scegliere'],
['わたしは バスで {大学|だいがく}に ＿ います。',['{通|かよ}って','{選|えら}んで','{売|う}れて'],'かよいます = go to and from','かよいます = frequentare, andare regolarmente'],
['💰 {毎月|まいつき} {25日|にじゅうごにち}に ＿を もらいます。',['きゅうりょう','ねだん','しなもの'],'きゅうりょう = salary','きゅうりょう = stipendio']
]
};
