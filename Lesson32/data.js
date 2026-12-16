window.LESSON={
no:32,
title:['〜ほうがいい・かもしれません','advice, maybe','consigli e possibilità'],
kanji:'n4',
labels:{'どうし':['verbs','verbi'],'けいようし':['adjectives','aggettivi'],'めいし・ほか':['nouns, others','nomi, altro'],'〜ほうが いいです':['you’d better','faresti meglio a'],'〜でしょう':['probably','probabilmente'],'〜かも しれません':['might','può darsi che']},
scene:A=>`<path fill="#c3dfe0" d="M0 0h1000v430H0z"/><path fill="#89a8a6" d="M0 206h1000v224H0z"/><g transform="translate(80 26)"><path d="M0 0h230v134H0z" fill="#fff"/><path d="M10 10h66v84H10zM82 10h66v84H82zM154 10h66v84h-66z" fill="#e6f1f5"/><circle cx="43" cy="50" r="19" fill="#ffb703"/><g fill="#9fb3c8"><ellipse cx="115" cy="46" rx="25" ry="14"/><ellipse cx="187" cy="42" rx="25" ry="14"/></g><path d="M176 64l-5 18M190 64l-5 18M204 64l-5 18" stroke="#3a86ff" stroke-width="5" stroke-linecap="round"/><path d="M26 112h34M98 112h34M170 112h34" stroke="#5c7a89" stroke-width="8" stroke-linecap="round"/></g>${A.person(420,124,1.12,{top:'#f28482',long:1,skin:'#ffe1cc',hair:'#b4602a'})}<path d="M384 104h74v13h-74z" fill="#fff"/>${A.person(640,124,1.12,{top:'#ffffff',skin:'#a86a43',hair:'#1e1414'})}<path d="M608 184q-2 34 30 34t32-34" fill="none" stroke="#1c2340" stroke-width="7"/><g transform="translate(530 62)"><path d="M-38-38h76v54H8l18 22-34-22h-30z" fill="#fff"/><path d="M-22-18h44M-22 0h28" stroke="#2a9d8f" stroke-width="7" stroke-linecap="round"/></g><g transform="translate(820 70)"><path d="M0 40h110v90H0z" fill="#e76f51"/><path d="M34 40V22h42v18" fill="none" stroke="#8f3f28" stroke-width="10"/><path d="M46 60h18v16h16v18H64v16H46V94H30V76h16z" fill="#fff"/></g>`,
hero:{q:'かぜを ひいたんですが、 どう したら いいですか。',a:[['{病院|びょういん}','hospital','ospedale','{病院|びょういん}へ {行|い}った ほうが いいです。'],['{早|はや}く','early','presto','{早|はや}く {寝|ね}た ほうが いいです。']]},
words:{
'どうし':[['🏃','うんどうします','take exercise','fare esercizio'],['✅','せいこうします','succeed','avere successo'],['❌','しっぱいします','fail [an exam]','fallire [un esame]'],['🎓','ごうかくします','pass [an exam]','superare [un esame]'],['🔄','もどります','return','tornare'],['🛑🌧️','やみます','[rain] stop','[pioggia] smette'],['☀️','はれます','clear up','sereno / schiarita'],['☁️','くもります','get cloudy','annuvolarsi'],['💨','[かぜが] ふきます','[wind] blow','[vento] soffia'],['💊','[びょうきが] なおります','recover from sickness','guarire'],['🛠️','[こしょうが] なおります','be fixed / repaired','essere riparato'],['🌡️','[ねつが] つづきます','[fever] continue','[febbre] continua'],['🤧','[かぜを] ひきます','catch [a cold]','prendere [freddo/raffreddore]'],['🧊','ひやします','cool','raffreddare']],
'けいようし':[['😟','しんぱい','worried','preoccupato'],['🆗','じゅうぶん','enough','sufficiente / abbastanza'],['🤔','おかしい','strange / funny','strano / buffo'],['🔊','うるさい','noisy','rumoroso']],
'めいし・ほか':[['👨‍⚕️','せんせい','doctor','dottore'],['🔥🤕','やけど','burn','ustione'],['🤕','けが','injury','ferita'],['🗣️💨','せき','cough','tosse'],['🤒','インフルエンザ','flu','influenza'],['🌌','そら','sky','cielo'],['☀️','たいよう','sun','sole'],['⭐','ほし','star','stella'],['💨','かぜ','wind','vento'],['🧭⬆️','きた','north','nord'],['🧭⬇️','みなみ','south','sud'],['🧭⬅️','にし','west','ovest'],['🧭➡️','ひがし','east','est'],['🚰','すいどう','tap water','acqua del rubinetto'],['⚙️','エンジン','engine','motore'],['🤝','チーム','team','squadra'],['🌃','こんばん','this evening','stasera'],['🌆','ゆうがた','late afternoon','tardo pomeriggio'],['🕒','まえ','before','prima'],['🐢','おそく','late','tardi']]
},
pats:[
{h:'〜ほうが いいです',x:['{毎日|まいにち} {運動|うんどう}した ＜ほうが いいです＞。','{今日|きょう}は お{風呂|ふろ}に {入|はい}らない ＜ほうが いいですよ＞。'],m:['Advice: た-form or ない-form + ほうが いいです. It can sound strong, so use it with care.','Un consiglio: forma in た o in ない + ほうが いいです. Può sembrare deciso: usalo con attenzione.'],pic:'<span>💊</span><span>🛏️</span>'},
{h:'〜でしょう',x:['あしたは {雪|ゆき}が {降|ふ}る＜でしょう＞。','タワポンさんは {合格|ごうかく}する＜でしょうか＞。'],m:['Probably. Weather forecasts use it. 〜でしょうか is a soft question.','Probabilmente. Si usa nelle previsioni del tempo. 〜でしょうか è una domanda delicata.'],pic:'<span>🌨️</span><span>📺</span>'},
{h:'〜かも しれません',x:['{約束|やくそく}の {時間|じかん}に {間|ま}に {合|あ}わない＜かも しれません＞。'],m:['It may happen, but you are less sure than with でしょう.','Può succedere, ma si è meno sicuri che con でしょう.'],pic:'<span>⏰</span><span>🤷</span>'},
{h:'まえに {来|く}る かたち',m:['All three use the plain form. な-adjectives and nouns take no だ before でしょう and かも しれません.','Tutte e tre usano la forma piana. Gli aggettivi in な e i nomi non hanno だ davanti a でしょう e かも しれません.'],tbl:[['','〜でしょう','〜かも しれません'],['{降|ふ}ります','{降|ふ}る＜でしょう＞','{降|ふ}る＜かも しれません＞'],['{寒|さむ}い','{寒|さむ}い＜でしょう＞','{寒|さむ}い＜かも しれません＞'],['ひま[な]','ひま＜でしょう＞','ひま＜かも しれません＞'],['{雨|あめ}','{雨|あめ}＜でしょう＞','{雨|あめ}＜かも しれません＞']]}
],
pract:{
'〜ほうが いいです':[
{p:'🤒🏥',a:'{病院|びょういん}へ {行|い}った ほうが いいです。',e:'You’d better go to the hospital.',i:'Faresti meglio ad andare in ospedale.'},
{p:'🥦😋',a:'もっと {野菜|やさい}を {食|た}べた ほうが いいです。',e:'You’d better eat more vegetables.',i:'Faresti meglio a mangiare più verdura.',alt:['{野菜|やさい}を もっと {食|た}べた ほうが いいです。']},
{p:'🍶❌',a:'*{今晩|こんばん}は *お{酒|さけ}を ^{飲|の}まない ほうが いいです。',e:'You’d better not drink alcohol tonight.',i:'Stasera faresti meglio a non bere alcolici.'},
{p:'☔🎒',a:'{雨|あめ}が {降|ふ}るかも しれませんから、 かさを {持|も}って いった ほうが いいです。',e:'It might rain, so you’d better take an umbrella.',i:'Può darsi che piova: faresti meglio a prendere l’ombrello.'}],
'〜でしょう':[
{p:'🌨️📺',a:'*あしたは *{北|きた}の {町|まち}で ^{雪|ゆき}が {降|ふ}るでしょう。',e:'It will probably snow in the northern towns tomorrow.',i:'Domani probabilmente nevicherà nelle città del nord.'},
{p:'☀️🕑',a:'{午後|ごご}は {晴|は}れるでしょう。',e:'It will probably clear up in the afternoon.',i:'Nel pomeriggio probabilmente tornerà il sereno.'},
{p:'📝✅❓',a:'ミラーさんは {試験|しけん}に {合格|ごうかく}するでしょうか。',r:'きっと {合格|ごうかく}するでしょう。',e:'Will Mr. Miller pass the exam, I wonder?',i:'Il signor Miller passerà l’esame?'}],
'〜かも しれません':[
{p:'⏰❌',a:'{電車|でんしゃ}に {間|ま}に {合|あ}わないかも しれません。',e:'We might not make the train.',i:'Può darsi che perdiamo il treno.'},
{p:'🔧❓',a:'この エンジンは {故障|こしょう}かも しれません。',e:'This engine might be out of order.',i:'Può darsi che questo motore sia guasto.'},
{p:'🏃❓',a:'{部長|ぶちょう}は {今|いま} いそがしいかも しれません。',e:'The department manager might be busy now.',i:'Può darsi che adesso il capo sia occupato.',alt:['{今|いま} {部長|ぶちょう}は いそがしいかも しれません。']},
{p:'🤒❓',a:'あの {人|ひと}は {病気|びょうき}かも しれません。',e:'That person might be ill.',i:'Può darsi che quella persona sia malata.'}]
},
talk:[
['（🤕）{頭|あたま}が {痛|いた}いんですが、 どう したら いいですか。','〜た ほうが いいです。 ／ 〜ない ほうが いいです。','I have a headache. What should I do?','Ho mal di testa. Che cosa devo fare?'],
['はじめて {日本|にほん}へ {行|い}く {友|とも}だちに アドバイスを して ください。','〜た ほうが いいですよ。','Give advice to a friend going to Japan for the first time.','Dai un consiglio a un amico che va in Giappone per la prima volta.'],
['あしたの {天気|てんき}は どうでしょうか。','〜でしょう。 ／ 〜かも しれません。','What will the weather be like tomorrow?','Che tempo farà domani?'],
['{10年後|じゅうねんご}、 どこに {住|す}んで いると {思|おも}いますか。','〜に {住|す}んで いるかも しれません。','Where do you think you’ll be living in ten years?','Dove pensi che vivrai fra dieci anni?'],
['{最近|さいきん}、 {何|なに}か {心配|しんぱい}な ことが ありますか。','〜かも しれません。','Is there anything you are worried about?','Ultimamente c’è qualcosa che ti preoccupa?']
],
quiz:[
['{今日|きょう}は {早|はや}く ＿ ほうが いいです。',['{寝|ね}た','{寝|ね}て','{寝|ね}ます'],'た-form + ほうが いいです','Forma in た + ほうが いいです'],
['{熱|ねつ}が ありますから、 お{風呂|ふろ}に ＿ ほうが いいです。',['{入|はい}らない','{入|はい}らなく','{入|はい}りません'],'ない-form + ほうが いいです','Forma in ない + ほうが いいです'],
['あしたは ＿でしょう。 🌧️',['{雨|あめ}','{雨|あめ}だ','{雨|あめ}な'],'Noun + でしょう, with no だ','Nome + でしょう, senza だ'],
['{彼|かれ}は {今日|きょう} {来|こ}ない＿。',['かも しれません','て ください','ましょう'],'かも しれません = might','かも しれません = può darsi'],
['あの {店|みせ}は ＿かも しれません。',['{静|しず}か','{静|しず}かだ','{静|しず}かな'],'な-adjective + かも しれません, with no だ','Aggettivo in な + かも しれません, senza だ'],
['かぜを ＿。 🤧',['ひきます','ふきます','つづきます'],'かぜを ひきます = catch a cold','かぜを ひきます = prendere il raffreddore'],
['{風|かぜ}が ＿。 💨',['ふきます','ひきます','はれます'],'かぜが ふきます = the wind blows','かぜが ふきます = soffia il vento'],
['{試験|しけん}に ＿。 🎉',['ごうかくしました','しっぱいしました','くもりました'],'ごうかくします = pass','ごうかくします = superare'],
['せいこうします ↔ ＿',['しっぱいします','ごうかくします','うんどうします'],'Opposites: succeed ↔ fail','Contrari: riuscire ↔ fallire'],
['{北|きた} ↔ ＿',['みなみ','にし','ひがし'],'Opposites: north ↔ south','Contrari: nord ↔ sud'],
['🔊 となりの {部屋|へや}が ＿です。 {寝|ね}られません。',['うるさい','おかしい','じゅうぶん'],'うるさい = noisy','うるさい = rumoroso']
]
};
