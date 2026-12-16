window.LESSON={
no:39,
title:['〜て・〜で・〜ので','reasons and feelings','cause e sentimenti'],
kanji:'n4',
labels:{'どうし':['verbs','verbi'],'けいようし':['adjectives','aggettivi'],'めいし':['nouns','nomi'],'〜て ／ 〜なくて':['because: feelings','perché: sentimenti'],'〜で':['because of (an event)','a causa di'],'〜ので':['because (polite)','siccome (cortese)'],'とちゅうで':['on the way','per strada']},
scene:A=>`<path fill="#90a8c3" d="M0 0h1000v430H0z"/><path fill="#576f8c" d="M0 200h1000v230H0z"/><g transform="translate(180 90)" fill="none" stroke="#dfe9f3" stroke-linecap="round"><path d="M66 0a66 66 0 1 0-66 66" stroke-width="18"/><path d="M34 0a34 34 0 1 0-34 34" stroke-width="13"/><path d="M76 66a96 96 0 0 1-120 30" stroke-width="13"/></g><g stroke="#dfe9f3" stroke-width="6" stroke-linecap="round"><path d="M300 40l-20 34M330 90l-20 34M700 30l-20 34M740 84l-20 34M780 30l-20 34M860 60l-20 34M900 110l-20 34M960 40l-20 34M500 24l-16 28"/></g>${A.person(430,124,1.12,{top:'#ffb703',long:1,skin:'#ffe1cc',hair:'#b4602a'})}<g transform="translate(560 76)"><path d="M0 0h220v110H0z" fill="#e9eef3"/><path d="M0 70h220v16H0z" fill="#d62246"/><path d="M16 16h50v40H16zM84 16h50v40H84zM152 16h50v40h-50z" fill="#33415c"/><circle cx="46" cy="118" r="14" fill="#1c2340"/><circle cx="174" cy="118" r="14" fill="#1c2340"/></g><g transform="translate(850 100)"><path d="M40 100q-10-60 10-100" stroke="#5f3a20" stroke-width="14" fill="none" transform="rotate(28 40 100)"/><path d="M90-20q60 10 60 50-40 20-70-10z" fill="#2d6a4f"/></g>`,
hero:{q:'どうして {遅|おく}れたんですか。',a:[['{台風|たいふう}','typhoon','tifone','{台風|たいふう}で {電車|でんしゃ}が {止|と}まったんです。'],['{道|みち}','the road','la strada','{道|みち}が わからなくて、 {困|こま}ったんです。']]},
words:{
'どうし':[['❓','こたえます','answer [a question]','rispondere [alla domanda]'],['🏢📉','たおれます','[a building] fall down','[palazzo] cade'],['🔥','やけます','[a house] burn down','[casa] brucia'],['🛤️','とおります','pass [along a street]','passare [per la strada]'],['⚰️','しにます','die','morire'],['😲','びっくりします','be surprised','essere sorpreso'],['😞','がっかりします','be disappointed','essere deluso'],['😌','あんしんします','be relieved','essere sollevato'],['🐢','ちこくします','be late','fare tardi'],['🚪🏃','そうたいします','leave earlier','andarsene prima'],['💢','けんかします','quarrel, fight','litigare'],['💔','りこんします','divorce','divorziare']],
'けいようし':[['🧩','ふくざつ','complex','complicato'],['🚧','じゃま','obstructive','ingombrante / di ostacolo'],['🤢','きたない','dirty','sporco'],['😊','うれしい','glad, happy','felice / contento'],['😢','かなしい','sad','triste'],['😳','はずかしい','embarrassed','vergognarsi / timido']],
'めいし':[['🌡️','たいふう','typhoon','tifone'],['📰','ニュース','news','notizia / telegiornale'],['🔥🚒','かじ','fire','incendio']]
},
pats:[
{h:'〜て ／ 〜なくて、 〜',m:['The first part is the reason; the second is a feeling or something you can’t control. No requests or plans after it.','La prima parte è il motivo; la seconda è un sentimento o qualcosa che non si controlla. Dopo non si usano richieste o progetti.'],tbl:[['','〜て','〜なくて'],['{聞|き}きます','{聞|き}い＜て＞','{聞|き}か＜なくて＞'],['{会|あ}えます','{会|あ}え＜て＞','{会|あ}え＜なくて＞'],['{高|たか}い','{高|たか}＜くて＞','{高|たか}く＜なくて＞'],['{複雑|ふくざつ}[な]','{複雑|ふくざつ}＜で＞','{複雑|ふくざつ}じゃ＜なくて＞']]},
{h:'〜て、 〜（{気持|きも}ち）',x:['ニュースを {聞|き}い＜て＞、 びっくりしました。','{家族|かぞく}に {会|あ}え＜なくて＞、 {寂|さび}しいです。'],m:['びっくりします, あんしんします, こまります, うれしい, さびしい, ざんねん …','びっくりします, あんしんします, こまります, うれしい, さびしい, ざんねん …'],pic:'<span>📰</span><span>😲</span>'},
{h:'〜で、 〜',x:['{地震|じしん}＜で＞ ビルが {倒|たお}れました。'],m:['Because of an event: earthquake, typhoon, fire, illness.','A causa di un evento: terremoto, tifone, incendio, malattia.'],pic:'<span>🌀</span><span>🚃</span>'},
{h:'〜ので、 〜',x:['{用事|ようじ}が ある＜ので＞、 お{先|さき}に {失礼|しつれい}します。','{今日|きょう}は {日|にち}ようび＜なので＞、 {道|みち}が すいて います。'],m:['A polite, softer から. な-adjectives and nouns: なので. Requests may follow.','Un から più cortese e delicato. Aggettivi in な e nomi: なので. Può seguire una richiesta.'],pic:'<span>🙇</span><span>🏃</span>'},
{h:'〜{途中|とちゅう}で',x:['{駅|えき}へ {来|く}る ＜{途中|とちゅう}で＞、 {事故|じこ}が ありました。','マラソンの ＜{途中|とちゅう}で＞ トイレに {行|い}きたく なりました。'],m:['On the way, in the middle of. Dictionary form, or noun + の.','Per strada, nel mezzo di. Forma del dizionario, o nome + の.'],pic:'<span>🚗</span><span>💥</span>'}
],
pract:{
'〜て ／ 〜なくて':[
{p:'🧑‍🤝‍🧑😊',a:'{久|ひさ}しぶりに {友|とも}だちに {会|あ}えて、 うれしかったです。',e:'I was happy to see my friend after a long time.',i:'Sono stato felice di rivedere il mio amico dopo tanto tempo.'},
{p:'📰😲',a:'ニュースを {聞|き}いて、 びっくりしました。',e:'I was surprised to hear the news.',i:'Sono rimasto sorpreso dalla notizia.'},
{p:'📖🤯',a:'{説明|せつめい}が {複雑|ふくざつ}で、 よく わかりません。',e:'The explanation is complicated, so I don’t really understand.',i:'La spiegazione è complicata e non capisco bene.'},
{p:'🎂😞',a:'パーティーに {行|い}けなくて、 {残念|ざんねん}でした。',e:'It was a pity I couldn’t go to the party.',i:'Peccato non essere potuto andare alla festa.'}],
'〜で':[
{p:'🌀🚃🛑',a:'{台風|たいふう}で {電車|でんしゃ}が {止|と}まりました。',e:'The trains stopped because of the typhoon.',i:'I treni si sono fermati per il tifone.'},
{p:'🔥🏠',a:'{火事|かじ}で うちが {焼|や}けました。',e:'The house burned down in a fire.',i:'La casa è bruciata in un incendio.'},
{p:'🤧💼',a:'わたしは *かぜで *{会社|かいしゃ}を ^{休|やす}みました。',e:'I was off work because of a cold.',i:'Sono stato assente dal lavoro per un raffreddore.'}],
'〜ので':[
{p:'🤒🏠',a:'{気分|きぶん}が {悪|わる}いので、 {帰|かえ}っても いいですか。',r:'ええ、 いいですよ。 お{大事|だいじ}に。',e:'I feel ill, so may I go home?',i:'Non mi sento bene, posso tornare a casa?'},
{p:'📅🙇',a:'{用事|ようじ}が あるので、 お{先|さき}に {失礼|しつれい}します。',e:'I have something to do, so I’ll be leaving now.',i:'Ho un impegno, quindi vado via prima.'},
{p:'🌞🛍️',a:'{日|にち}ようびなので、 {店|みせ}が {込|こ}んで います。',e:'It’s Sunday, so the shops are crowded.',i:'È domenica, quindi i negozi sono affollati.'}],
'とちゅうで':[
{p:'🏢🚗💥',a:'{会社|かいしゃ}へ {来|く}る {途中|とちゅう}で、 {事故|じこ}を {見|み}ました。',e:'I saw an accident on my way to work.',i:'Venendo al lavoro ho visto un incidente.'},
{p:'💼🚪',a:'{会議|かいぎ}の {途中|とちゅう}で、 {電話|でんわ}が かかって きました。',e:'I got a phone call in the middle of the meeting.',i:'Nel mezzo della riunione ho ricevuto una telefonata.'}]
},
talk:[
['{最近|さいきん} うれしかった ことは {何|なん}ですか。','〜て、 うれしかったです。','What made you happy recently?','Che cosa ti ha reso felice ultimamente?'],
['{最近|さいきん} びっくりした ことは {何|なん}ですか。','〜て、 びっくりしました。','What surprised you recently?','Che cosa ti ha sorpreso ultimamente?'],
['あなたの {国|くに}は {地震|じしん}や {台風|たいふう}が ありますか。','はい、 〜で 〜。 ／ いいえ、 ほとんど ありません。','Does your country have earthquakes or typhoons?','Nel tuo Paese ci sono terremoti o tifoni?'],
['{授業|じゅぎょう}に {遅|おく}れました。 {先生|せんせい}に {理由|りゆう}を {言|い}って ください。','〜ので、 {遅|おく}れました。 すみません。','You’re late for class. Tell your teacher why.','Sei in ritardo a lezione. Spiega il motivo all’insegnante.'],
['うちへ {帰|かえ}る {途中|とちゅう}で、 よく どこに {行|い}きますか。','〜に {行|い}きます。','Where do you often stop on your way home?','Dove ti fermi spesso tornando a casa?']
],
quiz:[
['{手紙|てがみ}を ＿、 {安心|あんしん}しました。',['{読|よ}んで','{読|よ}むで','{読|よ}んだ'],'て-form = reason for a feeling','Forma in て = motivo di un sentimento'],
['{友|とも}だちに ＿、 {残念|ざんねん}です。',['{会|あ}えなくて','{会|あ}えないで','{会|あ}わないて'],'A negative reason: 〜なくて','Motivo negativo: 〜なくて'],
['{地震|じしん}＿ {家|いえ}が {倒|たお}れました。',['で','に','を'],'Because of an event: で','A causa di un evento: で'],
['{気分|きぶん}が {悪|わる}い＿、 {休|やす}みます。',['ので','なので','だので'],'い-adjective + ので','Aggettivo in い + ので'],
['あしたは {休|やす}み＿、 ゆっくり {寝|ね}ます。',['なので','ので','だので'],'Noun + なので','Nome + なので'],
['{駅|えき}へ ＿ {途中|とちゅう}で、 {先生|せんせい}に {会|あ}いました。',['{行|い}く','{行|い}き','{行|い}くの'],'Dictionary form + とちゅうで','Forma del dizionario + とちゅうで'],
['{危|あぶ}ない＿、 {入|はい}らないで ください。',['ので','くて','で'],'A request follows ので, not 〜て.','Una richiesta segue ので, non 〜て.'],
['{電車|でんしゃ}が {遅|おく}れて、 {会社|かいしゃ}に ＿。',['ちこくしました','そうたいしました','あんしんしました'],'ちこくします = be late','ちこくします = arrivare in ritardo'],
['{友|とも}だちと ＿。 💢',['けんかしました','けっこんしました','こたえました'],'けんかします = quarrel','けんかします = litigare'],
['{先生|せんせい}の {質問|しつもん}に ＿。',['こたえます','たおれます','やけます'],'しつもんに こたえます = answer a question','しつもんに こたえます = rispondere a una domanda'],
['きれい ↔ ＿',['きたない','うれしい','かなしい'],'Opposites: clean ↔ dirty','Contrari: pulito ↔ sporco']
]
};
