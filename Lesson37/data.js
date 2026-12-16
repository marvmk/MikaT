window.LESSON={
no:37,
title:['うけみ','the passive','il passivo'],
kanji:'n4',
labels:{'どうし':['verbs','verbi'],'めいし':['nouns','nomi'],'〜られました':['someone did it to me','mi è stato fatto'],'〜を 〜られました':['it was a nuisance','che guaio!'],'{建物|たてもの}・{行事|ぎょうじ}':['things and events','cose ed eventi'],'〜に よって':['by (a maker)','da (un autore)']},
scene:A=>`<path fill="#ade8f4" d="M0 0h1000v430H0z"/><path fill="#95b46a" d="M0 200h1000v230H0z"/><g transform="translate(540 10)"><path d="M0 190h240l-20-60H20z" fill="#8d99a6"/><path d="M40 96h160v40H40zM64 50h112v34H64z" fill="#fff"/><path d="M20 100q40-8 48-24h104q8 16 48 24l-10 10H30zM46 54q30-8 34-22h80q4 14 34 22l-8 8H54z" fill="#33415c"/><path d="M88 32q28-10 32-30 4 20 32 30z" fill="#33415c"/><path d="M86 60h16v16H86zM138 60h16v16h-16zM62 112h16v18H62zM112 112h16v18h-16zM162 112h16v18h-16z" fill="#33415c"/></g>${A.person(370,122,1.12,{top:'#f4a261',long:1,skin:'#e8b088',hair:'#2a1c17'})}<g transform="translate(466 60)" fill="#ffd166"><path d="M0-30l9 20 22 2-17 15 5 22-19-12-19 12 5-22-17-15 22-2z"/></g><g transform="translate(130 120)"><path d="M-40 60q-8-50 40-50h40q30 0 30 34v34H50V56H0v22h-30z" fill="#a9714b"/><circle cx="-34" cy="4" r="34" fill="#a9714b"/><path d="M-62-18q-18 4-14 36 14 2 20-14zM-10-22q16 4 14 34-14 2-20-12z" fill="#7c4f31"/><circle cx="-44" cy="0" r="5" fill="#1c2340"/><circle cx="-22" cy="0" r="5" fill="#1c2340"/><ellipse cx="-33" cy="14" rx="8" ry="6" fill="#1c2340"/><path d="M68 18q22-10 24-34" stroke="#a9714b" stroke-width="10" fill="none" stroke-linecap="round"/></g>`,
hero:{q:'{何|なに}か ありましたか。',a:[['いい こと','good news','bella notizia','{先生|せんせい}に ほめられました。'],['わるい こと','bad news','brutta notizia','{電車|でんしゃ}で {足|あし}を ふまれました。']]},
words:{
'どうし':[['😊','ほめます','praise','lodare'],['😡','しかります','scold','sgridare'],['🤝','さそいます','invite','invitare'],['⏰','おこします','wake someone up','svegliare (qualcuno)'],['🎂','しょうたいします','invite','invitare (formalmente)'],['🙏','たのみます','ask, request','chiedere / richiedere'],['⚠️','ちゅういします','warn, advise','avvertire / consigliare'],['👜❌','とります','rob, steal','derubare / rubare'],['👟','ふみます','step on','calpestare'],['💻❌','こわします','break, destroy','rompere / distruggere'],['🧼❌','よごします','make something dirty','sporcare'],['🏆','おこないます','hold, carry out','tenere / svolgere'],['🛳️','ゆしゅつします','export','esportare'],['🚢','ゆにゅうします','import','importare'],['🌐','ほんやくします','translate','tradurre'],['💡','はつめいします','invent','inventare'],['🕵️','はっけんします','discover','scoprire'],['📐','せっけいします','design','progettare']],
'めいし':[['🍚','こめ','rice','riso'],['🌾','むぎ','barley, wheat','orzo / frumento'],['⛽','せきゆ','oil','petrolio'],['🏗️','げんりょう','raw material','materia prima'],['👩‍❤️‍👨','デート','date','appuntamento'],['🎭','どろぼう','thief','ladro']]
},
pats:[
{h:'うけみ（passive form）',m:['Group 1: “i” sound → “a” + れます. Verbs like いいます: い → われます. Group 2: ます → られます.','Gruppo 1: il suono “i” → “a” + れます. Verbi come いいます: い → われます. Gruppo 2: ます → られます.'],tbl:[['','〜ます','うけみ'],['1','しかります ／ {呼|よ}びます','しか＜られます＞ ／ {呼|よ}＜ばれます＞'],['1','{言|い}います ／ ふみます','{言|い}＜われます＞ ／ ふ＜まれます＞'],['2','ほめます ／ {見|み}ます','ほめ＜られます＞ ／ {見|み}＜られます＞'],['3','{来|き}ます ／ します','{来|こ}＜られます＞ ／ ＜されます＞']]},
{h:'〜は 〜に 〜られました',x:['わたしは {部長|ぶちょう}＜に＞ ほめ＜られました＞。'],m:['Someone did something to me. The person who did it takes に.','Qualcuno ha fatto qualcosa a me. Chi l’ha fatto prende に.'],pic:'<span>👔</span><span>😊</span>'},
{h:'〜は 〜に 〜を 〜られました',x:['わたしは {弟|おとうと}＜に＞ パソコン＜を＞ こわ＜されました＞。'],m:['Something of mine was affected, and I was annoyed. Say わたしは 〜を, not わたしの 〜は. If you are grateful, use 〜て もらいました.','Qualcosa di mio è stato toccato e mi ha dato fastidio. Si dice わたしは 〜を, non わたしの 〜は. Se si è grati si usa 〜て もらいました.'],pic:'<span>💻</span><span>😖</span>'},
{h:'〜が ／ は 〜られます',x:['{大阪|おおさか}で {展覧会|てんらんかい}＜が＞ {開|ひら}＜かれました＞。','この お{寺|てら}＜は＞ {500年|ごひゃくねん}まえに {建|た}て＜られました＞。'],m:['Facts about things and events. Nobody is named.','Fatti su cose ed eventi. Non si dice chi l’ha fatto.'],pic:'<span>🛕</span><span>📜</span>'},
{h:'〜に よって ／ 〜から ／ 〜で',x:['「{源氏物語|げんじものがたり}」は {紫式部|むらさきしきぶ}＜に よって＞ {書|か}かれました。','お{酒|さけ}は {米|こめ}＜から＞ {作|つく}られます。'],m:['に よって = by an author, inventor or discoverer. から = raw material you can no longer see; で = material you can see.','に よって = da un autore, inventore o scopritore. から = materia prima che non si vede più; で = materiale visibile.'],pic:'<span>📖</span><span>🍶</span>'}
],
pract:{
'〜られました':[
{p:'👩‍🏫😊',a:'わたしは {先生|せんせい}に ほめられました。',e:'I was praised by my teacher.',i:'Sono stato lodato dall’insegnante.'},
{p:'👩😠',a:'{弟|おとうと}は {母|はは}に しかられました。',e:'My younger brother was scolded by our mother.',i:'Mio fratello minore è stato sgridato dalla mamma.'},
{p:'💍✉️',a:'わたしは {友|とも}だちの {結婚式|けっこんしき}に {招待|しょうたい}されました。',e:'I was invited to a friend’s wedding.',i:'Sono stato invitato al matrimonio di un amico.'},
{p:'🗺️❓',a:'{知|し}らない {人|ひと}に {道|みち}を {聞|き}かれました。',e:'A stranger asked me the way.',i:'Uno sconosciuto mi ha chiesto la strada.'}],
'〜を 〜られました':[
{p:'🚃👟😖',a:'*{電車|でんしゃ}で *{足|あし}を ^ふまれました。',e:'Someone stepped on my foot on the train.',i:'Sul treno mi hanno pestato un piede.'},
{p:'👜💨😱',a:'*どろぼうに *かばんを ^とられました。',e:'A thief took my bag.',i:'Un ladro mi ha rubato la borsa.'},
{p:'👦💻💥',a:'わたしは *{弟|おとうと}に *パソコンを ^こわされました。',e:'My younger brother broke my computer.',i:'Mio fratello minore mi ha rotto il computer.'},
{p:'❓😟',a:'どう したんですか。',r:'{母|はは}に {日記|にっき}を {見|み}られたんです。',e:'What’s wrong?',i:'Che cosa è successo?'}],
'{建物|たてもの}・{行事|ぎょうじ}':[
{p:'🏯 400{年|ねん}',a:'この お{城|しろ}は {400年|よんひゃくねん}まえに {建|た}てられました。',e:'This castle was built 400 years ago.',i:'Questo castello è stato costruito 400 anni fa.'},
{p:'📖🌍',a:'この {本|ほん}は {世界中|せかいじゅう}で {読|よ}まれて います。',e:'This book is read all over the world.',i:'Questo libro è letto in tutto il mondo.'},
{p:'🚗🚢',a:'{日本|にほん}の {車|くるま}は いろいろな {国|くに}へ {輸出|ゆしゅつ}されて います。',e:'Japanese cars are exported to many countries.',i:'Le auto giapponesi sono esportate in molti Paesi.'},
{p:'🍺🌾❓',a:'ビールは {何|なに}から {作|つく}られますか。',r:'{麦|むぎ}から {作|つく}られます。',e:'What is beer made from?',i:'Con che cosa è fatta la birra?'}],
'〜に よって':[
{p:'☎️🔔',a:'{電話|でんわ}は ベルに よって {発明|はつめい}されました。',e:'The telephone was invented by Bell.',i:'Il telefono è stato inventato da Bell.'},
{p:'🖼️🇮🇹',a:'「モナ・リザ」は ダ・ヴィンチに よって かかれました。',e:'The “Mona Lisa” was painted by da Vinci.',i:'La “Gioconda” è stata dipinta da Leonardo da Vinci.'}]
},
talk:[
['{子|こ}どもの とき、 よく しかられましたか。','はい、 〜に しかられました。 ／ いいえ、 あまり しかられませんでした。','Were you often scolded as a child?','Da bambino ti sgridavano spesso?'],
['{最近|さいきん} ほめられた ことが ありますか。','はい、 〜に ほめられました。','Have you been praised recently?','Ultimamente ti hanno fatto un complimento?'],
['{電車|でんしゃ}や {町|まち}で {困|こま}った ことが ありますか。','〜に 〜を 〜られました。','Have you had any trouble on a train or in town?','Ti è successo qualcosa di spiacevole in treno o in città?'],
['あなたの {町|まち}で いちばん {古|ふる}い {建物|たてもの}は いつ {建|た}てられましたか。','〜{年|ねん}まえに {建|た}てられました。','When was the oldest building in your town built?','Quando è stato costruito l’edificio più antico della tua città?'],
['あなたの {国|くに}の {有名|ゆうめい}な {絵|え}や {本|ほん}を {紹介|しょうかい}して ください。','〜は 〜に よって {書|か}かれました。 ／ かかれました。','Introduce a famous book or painting from your country.','Presenta un libro o un quadro famoso del tuo Paese.']
],
quiz:[
['{言|い}います → ＿',['{言|い}われます','{言|い}あれます','{言|い}られます'],'い → われます','い → われます'],
['ほめます → ＿',['ほめられます','ほまれます','ほめれます'],'Group 2: ます → られます','Gruppo 2: ます → られます'],
['わたしは {先生|せんせい}＿ ほめられました。',['に','を','が'],'The doer takes に.','Chi fa l’azione prende に.'],
['わたしは {犬|いぬ}に {手|て}＿ かまれました。',['を','が','に'],'わたしは 〜に 〜を 〜られました','わたしは 〜に 〜を 〜られました'],
['わたしは {弟|おとうと}に ケーキを ＿。 😖',['{食|た}べられました','{食|た}べました','{食|た}べて もらいました'],'Annoyed: passive','Fastidio: passivo'],
['わたしは {友|とも}だちに {荷物|にもつ}を ＿。 😊',['{持|も}って もらいました','{持|も}たれました','{持|も}ちました'],'Grateful: 〜て もらいました','Gratitudine: 〜て もらいました'],
['この {絵|え}は ゴッホ＿ かかれました。',['に よって','に ついて','に とって'],'An artist: に よって','Un artista: に よって'],
['お{酒|さけ}は {米|こめ}＿ {作|つく}られます。',['から','に','まで'],'Raw material: から','Materia prima: から'],
['{来年|らいねん} {東京|とうきょう}で {会議|かいぎ}が ＿。',['{開|ひら}かれます','{開|ひら}けられます','{開|ひら}きれます'],'ひらきます → ひらかれます','ひらきます → ひらかれます'],
['{日本|にほん}は {石油|せきゆ}を ＿ います。 🚢⬅️',['ゆにゅうして','ゆしゅつして','ほんやくして'],'ゆにゅうします = import','ゆにゅうします = importare'],
['ほめます ↔ ＿',['しかります','さそいます','おこします'],'Opposites: praise ↔ scold','Contrari: lodare ↔ sgridare']
]
};
