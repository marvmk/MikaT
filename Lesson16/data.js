window.LESSON={
no:16,
title:['〜て、〜','linking sentences','collegare le frasi'],
labels:{'どうし':['verbs','verbi'],'けいようし':['adjectives','aggettivi'],'からだ・ほか':['body, others','corpo, altro'],'〜て、 〜':['and then','e poi'],'〜てから':['after doing','dopo aver'],'〜くて ／ 〜で':['… and …','… e …'],'〜は 〜が':['describing a part','descrivere una parte']},
scene:()=>`<path fill="#ffe08a" d="M0 0h1000v430H0z"/><circle cx="130" cy="70" r="40" fill="#f58a1f"/><path d="M0 200q250-30 500 0t500 0v230H0z" fill="#c9a24a"/><path d="M0 214q250-26 500 0t500-4v220H0z" fill="#a8bf5a"/><g transform="translate(500 110)"><path d="M-70 96V10q0-64 96-64t104 70v80h-36V60H6v36z" fill="#7f93a8"/><circle cx="-80" cy="-10" r="58" fill="#8fa3b8"/><path d="M-60-50q56-14 60 44-6 40-46 34-24-40-14-78z" fill="#6d8197"/><path d="M-128 4q-44 12-46 54 0 30-28 26" fill="none" stroke="#8fa3b8" stroke-width="27" stroke-linecap="round"/><circle cx="-104" cy="-20" r="6" fill="#1c2340"/><path d="M-116 34q-8 18-30 14" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M130 10q24 10 18 40" stroke="#7f93a8" stroke-width="7" fill="none" stroke-linecap="round"/></g><g fill="#5f7f3a"><path d="M800 210V96h16v114z"/><ellipse cx="808" cy="80" rx="76" ry="34"/><ellipse cx="850" cy="60" rx="50" ry="26"/></g><g fill="none" stroke="#d1495b" stroke-width="8" stroke-linecap="round"><path d="M240 92h60M284 76l18 16-18 16"/></g>`,
hero:{q:'ぞうは どんな {動物|どうぶつ}ですか。',a:[['はな','nose','naso','ぞうは はなが {長|なが}いです。'],['からだ','body','corpo','ぞうは からだが {大|おお}きいです。']]},
words:{
'どうし':[['🚃⬆️','のります','ride / get on [a train]','salire su [il treno]'],['🚃⬇️','おります','get off [a train]','scendere da [il treno]'],['🚃↔️','のりかえます','change trains','cambiare treno'],['🚿','あびます','take [a shower]','fare [una doccia]'],['📥💰','{入|い}れます','put in / insert','inserire / mettere dentro'],['📤💰','{出|だ}します','take out / withdraw','prelevare / estrarre'],['🎓🏢','{入|はい}ります','enter [university]','entrare [all’università]'],['🎓🌸','{出|で}ます','graduate from [university]','laurearsi / uscire'],['🏢👋','やめます','quit [a company]','dimettersi / lasciare'],['🔘👈','おします','push / press','premere / spingere']],
'けいようし':[['👦✨','わかい','young','giovane'],['📏➖','{長|なが}い','long','lungo'],['📏','みじかい','short','corto'],['💡✨','あかるい','bright','luminoso / chiaro'],['🌑','くらい','dark','buio / scuro'],['🦒','せが {高|たか}い','tall (person)','alto (persona)']],
'からだ・ほか':[['🧍','からだ','body','corpo'],['🧠','あたま','head','testa'],['💇','かみ','hair','capelli'],['👤','かお','face','viso / faccia'],['👀','{目|め}','eye','occhio'],['👂','みみ','ear','orecchio'],['👄','{口|くち}','mouth','bocca'],['🦷','は','tooth','dente'],['🧘','おなか','stomach / belly','pancia / stomaco'],['🦶','あし','foot / leg','piede / gamba'],['🏃‍♂️','ジョギング','jogging','jogging'],['⛩️','じんじゃ','shrine','santuario shintoista'],['🏮','おてら','temple','tempio buddista'],['🔢','ばんごう','number','numero']]
},
pats:[
{h:'〜て、 〜て、 〜',x:['{朝|あさ} ジョギングを し＜て＞、 シャワーを あび＜て＞、 {会社|かいしゃ}へ {行|い}きます。'],m:['Link actions in order. Only the last verb shows the tense.','Collega le azioni in ordine. Solo l’ultimo verbo indica il tempo.'],pic:'<span>🏃🚿</span><span>🏢</span>'},
{h:'〜て、 〜',m:['Link adjectives and nouns.','Collegare aggettivi e nomi.'],tbl:[['','〜て'],['{若|わか}い','{若|わか}＜くて＞、 {元気|げんき}です'],['いい','＜よくて＞、 {安|やす}いです'],['きれい[な]','きれい＜で＞、 {静|しず}かです'],['{学生|がくせい}','{学生|がくせい}＜で＞、 {20歳|はたち}です']]},
{h:'〜てから、 〜',x:['{仕事|しごと}が {終|お}わっ＜てから＞、 {泳|およ}ぎに {行|い}きます。'],m:['After doing one thing, do the next.','Dopo aver fatto una cosa, si fa la successiva.'],pic:'<span>💼</span><span>🏊</span>'},
{h:'〜は 〜が 〜',x:['{大阪|おおさか}＜は＞ {食|た}べ{物|もの}＜が＞ おいしいです。','マリアさん＜は＞ かみ＜が＞ {長|なが}いです。'],m:['は gives the topic and が the part you describe.','は indica l’argomento e が la parte che si descrive.'],pic:'<span>🏯</span><span>😋</span>'},
{h:'どうやって ／ どの',x:['{大学|だいがく}まで ＜どうやって＞ {行|い}きますか。','サントスさんは ＜どの＞ {人|ひと}ですか。'],m:['どうやって = how, in what way. どの + noun = which (of three or more).','どうやって = come, in che modo. どの + nome = quale (fra tre o più).'],pic:'<span>❓</span><span>🚃</span>'}
],
pract:{
'〜て、 〜':[
{p:'🚿😴',a:'シャワーを あびて、 {寝|ね}ます。',e:'I take a shower and go to bed.',i:'Faccio la doccia e vado a letto.'},
{p:'🚉🎫🚃',a:'{駅|えき}へ {行|い}って、 {電車|でんしゃ}に {乗|の}ります。',e:'I go to the station and take the train.',i:'Vado in stazione e prendo il treno.'},
{p:'🧑‍🤝‍🧑🍣',a:'*きのう *{友|とも}だちに ^{会|あ}って、 すしを {食|た}べました。',e:'Yesterday I met a friend and ate sushi.',i:'Ieri ho incontrato un amico e ho mangiato il sushi.'}],
'〜てから':[
{p:'💼🍚',a:'{仕事|しごと}が {終|お}わってから、 ごはんを {食|た}べます。',e:'I eat after work is finished.',i:'Mangio dopo aver finito il lavoro.'},
{p:'🏠✍️',a:'うちへ {帰|かえ}ってから、 {勉強|べんきょう}します。',e:'I study after going home.',i:'Studio dopo essere tornato a casa.'},
{p:'💴🛍️',a:'お{金|かね}を {出|だ}してから、 {買|か}い{物|もの}に {行|い}きます。',e:'I go shopping after taking out money.',i:'Vado a fare spese dopo aver prelevato i soldi.'}],
'〜くて ／ 〜で':[
{p:'🧍✨',a:'ミラーさんは {若|わか}くて、 {元気|げんき}です。',e:'Mr. Miller is young and energetic.',i:'Il signor Miller è giovane e pieno di energia.'},
{p:'🛏️✨',a:'この {部屋|へや}は きれいで、 {広|ひろ}いです。',e:'This room is clean and spacious.',i:'Questa stanza è pulita e spaziosa.'},
{p:'🍜🏷️😋',a:'この {店|みせ}は {安|やす}くて、 おいしいです。',e:'This restaurant is cheap and good.',i:'Questo locale è economico e buono.'},
{p:'👩‍⚕️🇧🇷',a:'マリアさんは ブラジル{人|じん}で、 {医者|いしゃ}です。',e:'Maria is Brazilian and a doctor.',i:'Maria è brasiliana ed è un medico.'}],
'〜は 〜が':[
{p:'🐘👃',a:'ぞうは はなが {長|なが}いです。',e:'Elephants have long trunks.',i:'Gli elefanti hanno il naso lungo.'},
{p:'🏯😋',a:'{大阪|おおさか}は {食|た}べ{物|もの}が おいしいです。',e:'The food in Osaka is good.',i:'A Osaka si mangia bene.'},
{p:'🧍📏',a:'ミラーさんは せが {高|たか}いです。',e:'Mr. Miller is tall.',i:'Il signor Miller è alto.'},
{p:'❓🚃',a:'{大学|だいがく}まで どうやって {行|い}きますか。',r:'{駅|えき}で バスに {乗|の}って、 {大学前|だいがくまえ}で {降|お}ります。',e:'How do you get to the university?',i:'Come si arriva all’università?'}]
},
talk:[
['{朝|あさ} {起|お}きてから、 {何|なに}を しますか。','〜て、 〜て、 〜ます。','What do you do after getting up?','Che cosa fai dopo esserti alzato?'],
['{会社|かいしゃ}まで どうやって {行|い}きますか。','〜で 〜に {乗|の}って、 〜で {降|お}ります。','How do you get to work?','Come arrivi al lavoro?'],
['あなたの {町|まち}は どんな {町|まち}ですか。','〜くて、 〜です。 ／ 〜で、 〜です。','What is your city like? Use two adjectives.','Com’è la tua città? Usa due aggettivi.'],
['あなたの {国|くに}は {何|なに}が {有名|ゆうめい}ですか。','〜は 〜が {有名|ゆうめい}です。','What is your country famous for?','Per che cosa è famoso il tuo Paese?'],
['きのう {仕事|しごと}が {終|お}わってから、 {何|なに}を しましたか。','〜て、 〜ました。','What did you do after work yesterday?','Che cosa hai fatto ieri dopo il lavoro?']
],
quiz:[
['シャワーを ＿、 ねます。',['あびて','あびってから','あびるて'],'あびます → あびて','あびます → あびて'],
['この {部屋|へや}は ＿、 きれいです。',['ひろくて','ひろいで','ひろいくて'],'い-adjective: い → くて','Aggettivo in い: い → くて'],
['この {町|まち}は ＿、 きれいです。',['しずかで','しずかくて','しずかなで'],'な-adjective + で','Aggettivo in な + で'],
['この {店|みせ}は ＿、 やすいです。',['よくて','いくて','いいで'],'いい → よくて','いい → よくて'],
['{仕事|しごと}が おわって＿、 {飲|の}みに {行|い}きます。',['から','まで','も'],'〜てから = after doing','〜てから = dopo aver'],
['ぞう＿ はなが ながいです。',['は','を','に'],'〜は 〜が 〜です','〜は 〜が 〜です'],
['{駅|えき}で {電車|でんしゃ}＿ のります。',['に','を','で'],'〜に のります','〜に のります'],
['{新宿|しんじゅく}で {電車|でんしゃ}＿ おります。',['を','に','へ'],'〜を おります','〜を おります'],
['「{大学|だいがく}まで ＿ {行|い}きますか。」「バスで {行|い}きます。」',['どうやって','どの','どんな'],'どうやって = how','どうやって = come'],
['「サントスさんは ＿ {人|ひと}ですか。」「あの せが たかい {人|ひと}です。」',['どの','どう','{何|なに}'],'どの = which','どの = quale'],
['{長|なが}い ↔ ＿',['みじかい','わかい','くらい'],'Opposites: long ↔ short','Contrari: lungo ↔ corto'],
['あかるい ↔ ＿',['くらい','ながい','わかい'],'Opposites: bright ↔ dark','Contrari: luminoso ↔ buio'],
['🦷 ＿が いたいです。',['は','め','みみ'],'は = tooth','は = dente']
]
};
