window.LESSON={
no:11,
title:['いくつ・どのくらい','counting, how long','contare, quanto tempo'],
labels:{'どうし':['verbs','verbi'],'{食|た}べもの・ゆうびん':['food, post','cibo, posta'],'かぞく':['family','famiglia'],'かぞえます':['counting','contare'],'どのくらい':['how long','quanto tempo'],'〜に 〜かい':['how often','quante volte'],'もの':['things','cose'],'{人|ひと}':['people','persone'],'〜まい':['flat things','cose piatte'],'〜だい':['machines, cars','macchine, auto'],'〜かい':['times','volte'],'〜じかん':['hours','ore'],'〜にち':['days','giorni'],'〜しゅうかん':['weeks','settimane'],'〜かげつ':['months','mesi'],'〜ねん':['years','anni']},
scene:()=>{const ap=(x,y,c='#e23b45')=>`<g transform="translate(${x} ${y})"><path d="M0-18q-34-16-40 16-2 40 26 46 8 2 14-3 6 5 14 3 28-6 26-46-6-32-40-16z" fill="${c}"/><path d="M0-18q0-16 12-22" stroke="#6b3f2a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M8-28q16-12 26 0-14 12-26 0z" fill="#4c9a4a"/><ellipse cx="-20" cy="-2" rx="6" ry="10" fill="#fff" opacity=".5"/></g>`,or=(x,y)=>`<g transform="translate(${x} ${y})"><circle cy="12" r="36" fill="#f58a1f"/><path d="M-6-24q8-10 22-6-6 12-22 6z" fill="#4c9a4a"/><ellipse cx="-13" cy="0" rx="7" ry="9" fill="#fff" opacity=".4"/></g>`;return `<path fill="#bfe3c8" d="M0 0h1000v430H0z"/><g fill="#fff" opacity=".55"><path d="M0 0h62v430H0zM124 0h62v430h-62zM248 0h62v430h-62zM372 0h62v430h-62zM496 0h62v430h-62zM620 0h62v430h-62zM744 0h62v430h-62zM868 0h62v430h-62z"/></g><path fill="#b9783f" d="M0 206h1000v224H0z"/><path fill="#d1965a" d="M0 196h1000v20H0z"/><g transform="translate(310 96)"><path d="M-10 46h400v60H-10z" fill="#e0b070"/><path d="M-10 46h400v12H-10z" fill="#f0c88c"/></g>${[350,440,530,620].map(x=>ap(x,120)).join('')}${ap(395,74)}${ap(485,74)}${ap(575,74)}<path d="M40 140h220v66H40z" fill="#e0b070"/><path d="M40 140h220v12H40z" fill="#f0c88c"/>${or(90,118)}${or(150,118)}${or(210,118)}<g transform="translate(790 70)"><path d="M0 40h150v96H0z" fill="#fff"/><path d="M0 40l75 58 75-58" fill="none" stroke="#1b62a8" stroke-width="7"/><path d="M0 40h150v96H0z" fill="none" stroke="#1b62a8" stroke-width="7"/><path d="M108 0h44v50h-44z" fill="#d1495b" stroke="#fff" stroke-width="5"/></g>`},
hero:{q:'りんごを いくつ {買|か}いますか。',a:[['みっつ','three','tre','みっつ {買|か}います。'],['いつつ','five','cinque','いつつ {買|か}います。']]},
words:{
'どうし':[['👶','[{子|こ}どもが] います','have (a child)','avere (un figlio)'],['🇯🇵','[{日本|にほん}に] います','stay, be (in Japan)','stare (in Giappone)'],['⏳','かかります','take (time, money)','volerci (tempo, denaro)'],['🛋️','[{会社|かいしゃ}を] {休|やす}みます','take a day off (work)','prendersi un giorno di riposo']],
'{食|た}べもの・ゆうびん':[['🍎','りんご','apple','mela'],['🍊','みかん','mandarin orange','mandarino'],['🥪','サンドイッチ','sandwich','panino, tramezzino'],['🍛','カレーライス','curry rice','riso al curry'],['🎫','{切手|きって}','postage stamp','francobollo'],['🏞️','はがき','postcard','cartolina'],['✉️','ふうとう','envelope','busta'],['⚡','そくたつ','express mail','posta celere'],['🔒','かきとめ','registered mail','raccomandata'],['✈️','{航空便|こうくうびん}','airmail','via aerea'],['🚢','{船便|ふなびん}','sea mail','via mare']],
'かぞく':[['👨‍👩‍👧','{両親|りょうしん}','parents','genitori'],['🧑‍🤝‍🧑','{兄弟|きょうだい}','brothers and sisters','fratelli e sorelle'],['👨','お{兄|にい}さん','older brother (someone else’s)','fratello maggiore (di altri)'],['👩','お{姉|ねえ}さん','older sister (someone else’s)','sorella maggiore (di altri)'],['👦','{弟|おとうと}さん','younger brother (someone else’s)','fratello minore (di altri)'],['👧','{妹|いもうと}さん','younger sister (someone else’s)','sorella minore (di altri)']]
},
pats:[
{h:'ひとつ、 ふたつ、 みっつ',m:['Choose the counter by what you are counting.','Il numerale cambia secondo ciò che si conta.'],tbl:[['','もの','{人|ひと}','〜まい','〜だい','〜かい'],
['1','ひとつ','＜ひとり＞','いちまい','いちだい','＜いっかい＞'],['2','ふたつ','＜ふたり＞','にまい','にだい','にかい'],['3','みっつ','さんにん','さんまい','さんだい','さんかい'],['4','よっつ','＜よにん＞','よんまい','よんだい','よんかい'],['5','いつつ','ごにん','ごまい','ごだい','ごかい'],['6','むっつ','ろくにん','ろくまい','ろくだい','＜ろっかい＞'],['7','ななつ','ななにん','ななまい','ななだい','ななかい'],['8','やっつ','はちにん','はちまい','はちだい','＜はっかい＞'],['9','ここのつ','きゅうにん','きゅうまい','きゅうだい','きゅうかい'],['10','とお','じゅうにん','じゅうまい','じゅうだい','＜じゅっかい＞'],['？','いくつ','なんにん','なんまい','なんだい','なんかい']]},
{h:'〜を みっつ {買|か}いました',x:['りんごを ＜みっつ＞ {買|か}いました。','{80円|はちじゅうえん}の {切手|きって}を ＜ごまい＞ ください。'],m:['The number goes just before the verb, with no を or が after it.','Il numero sta subito prima del verbo, senza を o が.'],pic:'<span>🍎🍎🍎</span>'},
{h:'どのくらい',x:['＜どのくらい＞ {日本語|にほんご}を {勉強|べんきょう}しましたか。','{6|ろっ}かげつ {勉強|べんきょう}しました。'],m:['How long. A length of time does not take に.','Quanto tempo. La durata non vuole に.'],tbl:[['','〜じかん','〜しゅうかん','〜かげつ','〜ねん'],['1','いちじかん','＜いっしゅうかん＞','＜いっかげつ＞','いちねん'],['2','にじかん','にしゅうかん','にかげつ','にねん'],['3','さんじかん','さんしゅうかん','さんかげつ','さんねん'],['4','＜よじかん＞','よんしゅうかん','よんかげつ','＜よねん＞'],['6','ろくじかん','ろくしゅうかん','＜ろっかげつ＞','ろくねん']]},
{h:'〜に 〜かい',x:['{1|いっ}かげつ＜に＞ {2|に}かい {映画|えいが}を {見|み}ます。'],m:['Times per …: period + に + 〜かい.','Quante volte: periodo + に + 〜かい.'],pic:'<span>📅</span><span>🎬</span>'},
{h:'〜だけ',x:['{学生|がくせい}は {一人|ひとり}＜だけ＞です。'],m:['だけ = only.','だけ = solo.'],pic:'<span>🧑‍🎓</span>'}
],
pract:{
'かぞえます':[
{p:'🍎🍎🍎',a:'りんごを みっつ {買|か}いました。',e:'I bought three apples.',i:'Ho comprato tre mele.'},
{p:'🏫 🧑‍🎓×4',a:'*{教室|きょうしつ}に *{学生|がくせい}が ^よにん います。',e:'There are four students in the classroom.',i:'In aula ci sono quattro studenti.'},
{p:'🚗🚗',a:'うちに {車|くるま}が にだい あります。',e:'We have two cars at home.',i:'A casa abbiamo due macchine.'},
{p:'🎫×5',a:'{80円|はちじゅうえん}の {切手|きって}を ごまい ください。',e:'Five 80-yen stamps, please.',i:'Cinque francobolli da 80 yen, per favore.'},
{p:'🥪❓',a:'サンドイッチを いくつ {食|た}べましたか。',r:'ふたつ {食|た}べました。',e:'How many sandwiches did you eat?',i:'Quanti panini hai mangiato?'}],
'どのくらい':[
{p:'✍️ 2h',a:'わたしは きのう にじかん {勉強|べんきょう}しました。',e:'I studied for two hours yesterday.',i:'Ieri ho studiato per due ore.',alt:['きのう わたしは にじかん {勉強|べんきょう}しました。']},
{p:'🏢🛋️ 1 week',a:'*{会社|かいしゃ}を *いっしゅうかん ^{休|やす}みました。',e:'I took a week off work.',i:'Ho preso una settimana di ferie.'},
{p:'🇯🇵 3 years',a:'*さんねん *{日本|にほん}に ^います。',e:'I’m staying in Japan for three years.',i:'Sto in Giappone per tre anni.'},
{p:'❓🇯🇵✍️',a:'*どのくらい *{日本語|にほんご}を ^{勉強|べんきょう}しましたか。',r:'ろっかげつ {勉強|べんきょう}しました。',e:'How long did you study Japanese?',i:'Per quanto tempo hai studiato giapponese?'}],
'〜に 〜かい':[
{p:'🎬 2× / month',a:'いっかげつに にかい {映画|えいが}を {見|み}ます。',e:'I watch movies twice a month.',i:'Guardo film due volte al mese.',alt:['{映画|えいが}を いっかげつに にかい {見|み}ます。']},
{p:'🏊 3× / week',a:'いっしゅうかんに さんかい {泳|およ}ぎます。',e:'I swim three times a week.',i:'Nuoto tre volte alla settimana.'},
{p:'🥗 1× / day',a:'{1日|いちにち}に いっかい サラダを {食|た}べます。',e:'I eat salad once a day.',i:'Mangio l’insalata una volta al giorno.',alt:['サラダを {1日|いちにち}に いっかい {食|た}べます。']}]
},
talk:[
['ご{家族|かぞく}は なんにんですか。','〜{人|にん}です。 {両親|りょうしん}と 〜が います。','How many people are in your family?','Quanti siete in famiglia?'],
['{兄弟|きょうだい}が いますか。','はい、 〜{人|にん} います。 ／ いいえ、 いません。','Do you have brothers or sisters?','Hai fratelli o sorelle?'],
['どのくらい {日本語|にほんご}を {勉強|べんきょう}しましたか。','〜ねん {勉強|べんきょう}しました。','How long have you studied Japanese?','Per quanto tempo hai studiato giapponese?'],
['うちから {会社|かいしゃ}まで どのくらい かかりますか。','{電車|でんしゃ}で 〜ぷん かかります。','How long does it take from home to work?','Quanto tempo ci vuole da casa al lavoro?'],
['いっしゅうかんに なんかい {料理|りょうり}を しますか。','〜かい します。','How many times a week do you cook?','Quante volte alla settimana cucini?']
],
quiz:[
['🍎🍎🍎 りんごを ＿ {買|か}いました。',['みっつ','さんにん','さんだい'],'Things: ひとつ, ふたつ, みっつ …','Cose: ひとつ, ふたつ, みっつ …'],
['🧑‍🎓🧑‍🎓 {学生|がくせい}が ＿ います。',['ふたり','にまい','ふたつ'],'Two people = ふたり','Due persone = ふたり'],
['🎫🎫🎫 {切手|きって}を ＿ ください。',['さんまい','さんだい','さんにん'],'Flat things: 〜まい','Cose piatte: 〜まい'],
['🚗🚗 {車|くるま}が ＿ あります。',['にだい','にまい','ふたり'],'Cars and machines: 〜だい','Auto e macchine: 〜だい'],
['「＿ {日本語|にほんご}を {勉強|べんきょう}しましたか。」「{2|に}ねん {勉強|べんきょう}しました。」',['どのくらい','いくつ','なんにん'],'どのくらい = how long','どのくらい = quanto tempo'],
['いっしゅうかん＿ {2|に}かい {泳|およ}ぎます。',['に','で','を'],'Period + に + 〜かい','Periodo + に + 〜かい'],
['🧑‍🎓×4 = ＿',['よにん','よんにん','しにん'],'Four people = よにん','Quattro persone = よにん'],
['「{子|こ}どもが ＿ いますか。」「{3人|さんにん} います。」',['なんにん','なんまい','なんかい'],'なんにん = how many people','なんにん = quante persone'],
['うちから {駅|えき}まで 10ぷん ＿。',['かかります','あります','{行|い}きます'],'かかります = take (time)','かかります = volerci (tempo)'],
['きのう ＿ {勉強|べんきょう}しました。 （2 hours）',['にじかん','にじに','にかい'],'にじかん = for two hours','にじかん = per due ore'],
['りんごは ひとつ＿です。 🍎',['だけ','から','まで'],'だけ = only','だけ = solo'],
['{田中|たなか}さんの ＿は {先生|せんせい}です。 （older sister）',['おねえさん','おにいさん','いもうとさん'],'おねえさん = older sister (someone else’s)','おねえさん = sorella maggiore (di altri)']
]
};
