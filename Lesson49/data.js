window.LESSON={
no:49,
title:['そんけいご','honorific language','linguaggio onorifico'],
kanji:'n4',
labels:{'どうし':['verbs','verbi'],'めいし':['nouns','nomi'],'とくべつな ことば':['special verbs','verbi speciali'],'〜れます・〜られます':['honorific with れます','onorifico con れます'],'お〜に なります':['honorific with お … に なります','onorifico con お … に なります'],'お〜ください':['please …','prego …'],'そんけいご':['honorific','onorifico']},
scene:A=>`<path fill="#f4e3c1" d="M0 0h1000v430H0z"/><path fill="#7a2e3a" d="M0 200h1000v230H0z"/><path fill="#e9cf9b" d="M0 188h1000v14H0z"/><g transform="translate(180 20)"><path d="M0 0h90v168H0z" fill="#fff"/><path d="M12 12h66v144H12z" fill="#f7efe0"/><path d="M45 30q-20 40 6 60-30 20-8 52" fill="none" stroke="#33415c" stroke-width="7" stroke-linecap="round"/><circle cx="60" cy="52" r="9" fill="#d62246"/></g>${A.person(400,122,1.12,{top:'#1d3557',skin:'#ffd9bd',hair:'#8d8d8d'})}<path d="M392 168h18l6 50h-30z" fill="#d62246"/>${A.person(640,132,1.06,{top:'#6a994e',long:1,skin:'#e8b088',hair:'#2a1c17'})}<g transform="translate(490 100)"><path d="M0 44h74l-10 46H10z" fill="#588157"/><path d="M20 34q-8-12 0-24M42 34q-8-12 0-24" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-12 92h98v8h-98z" fill="#a4733f"/></g><g transform="translate(800 40)"><path d="M54 70l-10 86h44l-10-86z" fill="#3d5a80"/><g fill="#f28482"><circle cx="30" cy="40" r="22"/><circle cx="66" cy="20" r="24"/><circle cx="102" cy="42" r="22"/></g><g fill="#ffd166"><circle cx="30" cy="40" r="7"/><circle cx="66" cy="20" r="8"/><circle cx="102" cy="42" r="7"/></g></g>`,
hero:{q:'お{客様|きゃくさま}、 {何|なに}を {召|め}し{上|あ}がりますか。',a:[['お{茶|ちゃ}','tea','tè','お{客様|きゃくさま}は お{茶|ちゃ}を {召|め}し{上|あ}がります。'],['コーヒー','coffee','caffè','お{客様|きゃくさま}は コーヒーを お{飲|の}みに なります。']]},
words:{
'どうし':[['⏳🗓️','すごします','spend (time)','passare (il tempo)'],['🏦🏃','[ぎんこうに] よります','drop into (bank)','fare un salto (in banca)'],['🏢👔','[かいしゃに] つとめます','work (for a company)','lavorare (presso un’azienda)'],['🌡️🤒','[ねつを] {出|だ}します','run (a fever)','avere (la febbre)']],
'めいし':[['👘🏮','りょかん','Japanese style hotel','albergo in stile giapponese'],['🚏🚌','バスてい','bus stop','fermata dell’autobus'],['🚢📦','ぼうえき','trade','commercio estero'],['👔','しゃちょう','company president','presidente dell’azienda'],['🙇','おきゃくさま','customer, guest (polite)','cliente, ospite (cortese)'],['📇','めいし','business card','biglietto da visita']]
},
pats:[
{h:'とくべつな ことば',m:['Raise the other person: use these for what superiors, customers and people you don’t know well do. Never for yourself.','Si innalza l’altra persona: si usano per le azioni di superiori, clienti e persone poco conosciute. Mai per sé stessi.'],tbl:[['','そんけいご'],['{行|い}きます ／ {来|き}ます ／ います','＜いらっしゃいます＞'],['{食|た}べます ／ {飲|の}みます','＜{召|め}し{上|あ}がります＞'],['{言|い}います','＜おっしゃいます＞'],['{見|み}ます','＜ご{覧|らん}に なります＞'],['します','＜なさいます＞'],['{知|し}って います','＜ご{存|ぞん}じです＞'],['くれます','＜くださいます＞']]},
{h:'〜れます ／ 〜られます',x:['{部長|ぶちょう}は {9時|くじ}に {出|で}かけ＜られました＞。','{先生|せんせい}は {新聞|しんぶん}を {読|よ}＜まれます＞。'],m:['The same form as the passive. Easy to make, a little less formal.','La stessa forma del passivo. Facile da formare, un po’ meno formale.'],pic:'<span>👔</span><span>🚪</span>'},
{h:'お〜に なります',x:['{社長|しゃちょう}は もう ＜お＞{帰|かえ}り＜に なりました＞。'],m:['お + ます-form without ます + に なります. More respectful than れます. Not for short verbs (みます, ねます) or します.','お + forma in ます senza ます + に なります. Più rispettoso di れます. Non si usa con verbi corti (みます, ねます) né con します.'],pic:'<span>🏢</span><span>🚗</span>'},
{h:'お〜ください ／ ご〜ください',x:['あちらから ＜お＞{入|はい}り ＜ください＞。','ここに お{名前|なまえ}を ＜お＞{書|か}き ＜ください＞。'],m:['Invite or instruct someone politely. します verbs: ごちゅうい ください. Special: めしあがって ください, ごらん ください.','Invitare o dare istruzioni con cortesia. Verbi in します: ごちゅうい ください. Speciali: めしあがって ください, ごらん ください.'],pic:'<span>🚪</span><span>🙌</span>'}
],
pract:{
'とくべつな ことば':[
{p:'👔❓📍',a:'{社長|しゃちょう}は どちらに いらっしゃいますか。',r:'{会議室|かいぎしつ}に いらっしゃいます。',e:'Where is the president?',i:'Dov’è il presidente?'},
{p:'👩‍🏫🍰',a:'{先生|せんせい}は ケーキを {召|め}し{上|あ}がりました。',e:'The teacher ate some cake.',i:'L’insegnante ha mangiato la torta.'},
{p:'🎬👀❓',a:'この {映画|えいが}を ご{覧|らん}に なりましたか。',e:'Have you seen this film? (polite)',i:'Ha visto questo film? (cortese)'},
{p:'🎾📅❓',a:'お{休|やす}みの {日|ひ}は {何|なに}を なさいますか。',r:'テニスを します。',e:'What do you do on your days off? (polite)',i:'Che cosa fa nei giorni liberi? (cortese)'},
{p:'🗣️❓',a:'{部長|ぶちょう}は {何|なん}と おっしゃいましたか。',e:'What did the department manager say?',i:'Che cosa ha detto il capo?'}],
'〜れます・〜られます':[
{p:'👔📰 {読|よ}みます',a:'{部長|ぶちょう}は {毎朝|まいあさ} {新聞|しんぶん}を {読|よ}まれます。',e:'The manager reads the newspaper every morning.',i:'Il capo legge il giornale ogni mattina.',alt:['{毎朝|まいあさ} {部長|ぶちょう}は {新聞|しんぶん}を {読|よ}まれます。']},
{p:'✈️🇯🇵❓ {来|き}ます',a:'いつ {日本|にほん}へ {来|こ}られましたか。',e:'When did you come to Japan? (polite)',i:'Quando è venuto in Giappone? (cortese)',alt:['{日本|にほん}へ いつ {来|こ}られましたか。']}],
'お〜に なります':[
{p:'👔🏠 {帰|かえ}ります',a:'{社長|しゃちょう}は もう お{帰|かえ}りに なりました。',e:'The president has already gone home.',i:'Il presidente è già andato a casa.',alt:['もう {社長|しゃちょう}は お{帰|かえ}りに なりました。']},
{p:'📖❓ {読|よ}みます',a:'{先生|せんせい}の {本|ほん}を お{読|よ}みに なりましたか。',e:'Have you read the teacher’s book? (polite)',i:'Ha letto il libro dell’insegnante? (cortese)'},
{p:'🚬❓ {吸|す}います',a:'たばこを お{吸|す}いに なりますか。',r:'いいえ、 {吸|す}いません。',e:'Do you smoke? (polite)',i:'Lei fuma? (cortese)'}],
'お〜ください':[
{p:'🪑 かけます',a:'どうぞ こちらに おかけ ください。',e:'Please have a seat here.',i:'Prego, si accomodi qui.',alt:['こちらに どうぞ おかけ ください。']},
{p:'⏳ {待|ま}ちます',a:'{少々|しょうしょう} お{待|ま}ち ください。',e:'Please wait a moment.',i:'Attenda un momento, per favore.'},
{p:'🍵 {飲|の}みます',a:'どうぞ {召|め}し{上|あ}がって ください。',e:'Please help yourself.',i:'Prego, si serva.'}]
},
talk:[
['お{休|やす}みの {日|ひ}は {何|なに}を なさいますか。','（わたしは）〜ます。','What do you do on your days off?','Che cosa fa nei giorni liberi?'],
['{昨日|きのう}の {夜|よる}、 {何|なに}を {召|め}し{上|あ}がりましたか。','〜を {食|た}べました。','What did you eat last night?','Che cosa ha mangiato ieri sera?'],
['{日本|にほん}の {映画|えいが}を ご{覧|らん}に なった ことが ありますか。','はい、 {見|み}た ことが あります。 ／ いいえ、 まだ ありません。','Have you ever seen a Japanese film?','Ha mai visto un film giapponese?'],
['{先生|せんせい}に {敬語|けいご}で {質問|しつもん}して ください。','{先生|せんせい}は 〜を お〜に なりますか。','Ask your teacher a question in honorific language.','Fai una domanda all’insegnante con il linguaggio onorifico.'],
['お{客様|きゃくさま}が いらっしゃいました。 {何|なん}と {言|い}いますか。','どうぞ お{入|はい}り ください。 ／ おかけ ください。','A guest has arrived. What do you say?','È arrivato un ospite. Che cosa dici?']
],
quiz:[
['{先生|せんせい}は {研究室|けんきゅうしつ}に ＿。 （います）',['いらっしゃいます','なさいます','おっしゃいます'],'います → いらっしゃいます','います → いらっしゃいます'],
['{社長|しゃちょう}は コーヒーを ＿。 ☕',['めしあがります','おっしゃいます','ごらんに なります'],'のみます → めしあがります','のみます → めしあがります'],
['{部長|ぶちょう}は ゴルフを ＿。',['なさいます','いらっしゃいます','めしあがります'],'します → なさいます','します → なさいます'],
['この {写真|しゃしん}を ＿か。 👀',['ごらんに なりました','おっしゃいました','めしあがりました'],'みます → ごらんに なります','みます → ごらんに なります'],
['{先生|せんせい}は もう お{帰|かえ}り＿ なりました。',['に','を','が'],'お〜に なります','お〜に なります'],
['{課長|かちょう}は さっき ＿。',['{出|で}かけられました','お{出|で}かけられに なりました','{出|で}かけれました'],'Group 2: ます → られます','Gruppo 2: ます → られます'],
['わたしは {毎朝|まいあさ} パンを ＿。',['{食|た}べます','{召|め}し{上|あ}がります','お{食|た}べに なります'],'Never use honorifics for yourself.','Non si usa l’onorifico per sé stessi.'],
['どうぞ お{入|はい}り ＿。',['ください','します','あります'],'お〜ください','お〜ください'],
['「{田中|たなか} {先生|せんせい}を ＿か。」「はい、 {知|し}って います。」',['ごぞんじです','ごらんです','なさいます'],'しって います → ごぞんじです','しって います → ごぞんじです'],
['{兄|あに}は {銀行|ぎんこう}に ＿。 💼',['つとめて います','よって います','すごして います'],'ぎんこうに つとめて います = work for a bank','ぎんこうに つとめて います = lavorare in banca'],
['♨️ {温泉|おんせん}の ある ＿に {泊|と}まりました。',['りょかん','ぼうえき','バスてい'],'りょかん = Japanese-style inn','りょかん = albergo in stile giapponese']
]
};
