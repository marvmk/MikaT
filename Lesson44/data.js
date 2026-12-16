window.LESSON={
no:44,
title:['〜すぎます・〜やすいです','too much, easy to do','troppo, facile da fare'],
kanji:'n4',
labels:{'どうし':['verbs','verbi'],'けいようし':['adjectives','aggettivi'],'めいし':['nouns','nomi'],'〜すぎます':['too …','troppo'],'〜やすいです・〜にくいです':['easy to, hard to','facile, difficile da'],'〜く します・〜に します':['make it …','rendere …'],'〜に します':['decide on','scegliere']},
scene:A=>`<path fill="#cdeac0" d="M0 0h1000v430H0z"/><path fill="#8db580" d="M0 200h1000v230H0z"/><path d="M90 60h150M90 60v140M240 60v140" stroke="#6b4630" stroke-width="10" stroke-linecap="round"/><path d="M110 64h46v50h-46zM172 64h50v62h-50z" fill="#fff"/><path d="M110 64h46v12h-46zM172 64h50v12h-50z" fill="#90c2e7"/>${A.person(420,122,1.12,{top:'#b56576',long:1,skin:'#ffe1cc',hair:'#3d2b24'})}<g transform="translate(530 34)" stroke="#33415c" stroke-width="11" fill="none" stroke-linecap="round"><path d="M18 88L84 0M62 88L0 0"/><circle cx="6" cy="106" r="19"/><circle cx="76" cy="106" r="19"/></g><g transform="translate(660 60)"><path d="M0 110h190v24H0z" fill="#fff"/><path d="M8 110h174v-18H8z" fill="#f2cc8f"/><path d="M16 92h158V74H16z" fill="#e07a5f"/><path d="M24 74h142V56H24z" fill="#f2cc8f"/><path d="M32 56h126V38H32z" fill="#e07a5f"/><path d="M40 38h110V20H40z" fill="#f2cc8f"/><circle cx="94" cy="8" r="13" fill="#c1121f"/></g>`,
hero:{q:'どう なさいますか。 💇',a:[['{短|みじか}く','shorter','più corti','{短|みじか}く して ください。'],['ショート','a short cut','taglio corto','ショートに して ください。']]},
words:{
'どうし':[['😢','なきます','cry','piangere'],['😂','わらいます','laugh','ridere'],['☀️👗','かわきます','dry','asciugarsi'],['☔👗','ぬれます','get wet','bagnarsi'],['⛸️','すべります','slip','scivolare'],['💥','[じこが] おきます','happen (accident)','accadere / succedere'],['⚙️','ちょうせつします','adjust','regolare']],
'けいようし':[['🛡️','あんぜん','safe','sicuro'],['🙇','ていねい','polite','educato / cortese'],['🧂','こまかい','small, fine','minuto / fine'],['☕🌑','こい','strong (taste) / dark (color)','forte / scuro'],['☕⚪','うすい','weak (taste) / light (color)','leggero / chiaro']],
'めいし':[['🌬️','くうき','air','aria'],['💧','なみだ','tear','lacrima'],['🍱','わしょく','Japanese dish','cucina giapponese'],['🍝','ようしょく','Western dish','cucina occidentale'],['🥗','おかず','side dish','contorno / pietanza'],['📊','りょう','quantity','quantità'],['✖️','〜ばい','double, twice','doppio'],['🍕','はんぶん','half','metà'],['🛌','シングル','single room','camera singola'],['🛌🛌','ツイン','twin room','camera doppia'],['👗📦','たんす','chest of drawers','cassettiera'],['🧺','せんたくもの','laundry','bucato'],['💇','カット','haircut','taglio di capelli'],['🧴💆','シャンプー','shampoo','shampoo'],['💇‍♀️','ショート','short','corto']]
},
pats:[
{h:'〜すぎます',x:['ゆうべ お{酒|さけ}を {飲|の}み＜すぎました＞。','この セーターは {大|おお}き＜すぎます＞。'],m:['Too much: not a good thing. Take off ます, い or な, then add すぎます.','Troppo: non è una cosa positiva. Si toglie ます, い o な e si aggiunge すぎます.'],pic:'<span>🍶</span><span>🤢</span>'},
{h:'〜やすいです ／ 〜にくいです',x:['この {辞書|じしょ}は {字|じ}が {大|おお}きくて、 {見|み}＜やすいです＞。','{東京|とうきょう}は {住|す}み＜にくいです＞。'],m:['Easy to do, hard to do. Also “happens easily”: こわれやすい.','Facile o difficile da fare. Anche “che succede facilmente”: こわれやすい.'],pic:'<span>📖</span><span>👀</span>'},
{h:'かたち',m:['All of them use the ます-form without ます.','Tutte usano la forma in ます senza ます.'],tbl:[['','〜すぎます','〜やすいです ／ 〜にくいです'],['{食|た}べます','{食|た}べ＜すぎます＞','{食|た}べ＜やすいです＞'],['{使|つか}います','{使|つか}い＜すぎます＞','{使|つか}い＜にくいです＞'],['{高|たか}い','{高|たか}＜すぎます＞','—'],['{複雑|ふくざつ}[な]','{複雑|ふくざつ}＜すぎます＞','—']]},
{h:'〜く ／ 〜に します',x:['{音|おと}を {大|おお}き＜く します＞。','{部屋|へや}を きれい＜に します＞。','{塩|しお}の {量|りょう}を {半分|はんぶん}＜に しました＞。'],m:['Make something …. い-adjective: い → く. な-adjective and noun: に.','Rendere qualcosa …. Aggettivo in い: い → く. Aggettivo in な e nome: に.'],pic:'<span>🔊</span><span>🧹</span>'},
{h:'〜に します（{決|き}めます）',x:['{部屋|へや}は シングル＜に しますか＞、 ツイン＜に しますか＞。'],m:['Choose or decide on one.','Scegliere, decidere per una cosa.'],pic:'<span>🛏️</span><span>👉</span>'}
],
pract:{
'〜すぎます':[
{p:'🍰🍰🍰🤢',a:'ケーキを {食|た}べすぎました。',e:'I ate too much cake.',i:'Ho mangiato troppa torta.'},
{p:'📄🤯',a:'この {問題|もんだい}は {難|むずか}しすぎます。',e:'This question is too difficult.',i:'Questa domanda è troppo difficile.'},
{p:'😂😢',a:'{笑|わら}いすぎて、 {涙|なみだ}が {出|で}ました。',e:'I laughed so much that I cried.',i:'Ho riso così tanto che mi sono venute le lacrime.'},
{p:'🤕❓',a:'どう したんですか。',r:'{甘|あま}い {物|もの}を {食|た}べすぎて、 {歯|は}が {痛|いた}いんです。',e:'What’s wrong?',i:'Che cosa è successo?'}],
'〜やすいです・〜にくいです':[
{p:'🖊️😊',a:'この ペンは {書|か}きやすいです。',e:'This pen is easy to write with.',i:'Con questa penna si scrive bene.'},
{p:'👠😣',a:'この {靴|くつ}は {歩|ある}きにくいです。',e:'These shoes are hard to walk in.',i:'Con queste scarpe si cammina male.'},
{p:'☔🛣️',a:'{雨|あめ}の {日|ひ}は {道|みち}が すべりやすいです。',e:'Roads are slippery on rainy days.',i:'Nei giorni di pioggia le strade sono scivolose.',alt:['{道|みち}が {雨|あめ}の {日|ひ}は すべりやすいです。']},
{p:'🥛💪',a:'この コップは {丈夫|じょうぶ}で、 {割|わ}れにくいです。',e:'This glass is strong and hard to break.',i:'Questo bicchiere è robusto e difficile da rompere.'}],
'〜く します・〜に します':[
{p:'🔉🙏',a:'テレビの {音|おと}を {小|ちい}さく して ください。',e:'Please turn down the TV.',i:'Abbassi il volume della TV, per favore.'},
{p:'💇✂️',a:'{髪|かみ}を {短|みじか}く して ください。',e:'Please cut my hair short.',i:'Mi tagli i capelli corti, per favore.'},
{p:'🧂½',a:'{塩|しお}の {量|りょう}を {半分|はんぶん}に しました。',e:'I halved the amount of salt.',i:'Ho dimezzato la quantità di sale.'}],
'〜に します':[
{p:'🍱🍝❓',a:'{晩|ばん}ごはんは {和食|わしょく}に しますか、 {洋食|ようしょく}に しますか。',r:'{和食|わしょく}に します。',e:'Will you have Japanese or Western food for dinner?',i:'Per cena vuole cucina giapponese o occidentale?',alt:['{晩|ばん}ごはんは {洋食|ようしょく}に しますか、 {和食|わしょく}に しますか。']},
{p:'📅👉',a:'{会議|かいぎ}は {水|すい}ようびに します。',e:'We’ll hold the meeting on Wednesday.',i:'La riunione la facciamo mercoledì.'}]
},
talk:[
['{最近|さいきん} {何|なに}か しすぎましたか。','〜すぎました。','Have you overdone anything recently?','Ultimamente hai esagerato con qualcosa?'],
['あなたの {町|まち}は {住|す}みやすいですか。','はい、 〜から {住|す}みやすいです。 ／ いいえ、 {住|す}みにくいです。','Is your town easy to live in?','Si vive bene nella tua città?'],
['あなたの スマホは {使|つか}いやすいですか。','はい、 {使|つか}いやすいです。 ／ いいえ、 〜すぎて、 {使|つか}いにくいです。','Is your phone easy to use?','Il tuo telefono è facile da usare?'],
['{自分|じぶん}の {部屋|へや}を どう したいですか。','〜く したいです。 ／ 〜に したいです。','How would you like to change your room?','Come vorresti cambiare la tua camera?'],
['（🍽️） レストランです。 {何|なに}に しますか。','〜に します。','You’re at a restaurant. What will you have?','Sei al ristorante. Che cosa prendi?']
],
quiz:[
['お{酒|さけ}を ＿すぎました。',['{飲|の}み','{飲|の}む','{飲|の}んで'],'ます-form + すぎます','Forma in ます + すぎます'],
['この {部屋|へや}は ＿すぎます。',['せま','せまい','せまく'],'Take off い: せますぎます','Si toglie い: せますぎます'],
['この {薬|くすり}は {甘|あま}くて、 {飲|の}み＿です。 😊',['やすい','にくい','ほしい'],'やすい = easy to','やすい = facile da'],
['この {字|じ}は {小|ちい}さくて、 {読|よ}み＿です。 😣',['にくい','やすい','ほしい'],'にくい = hard to','にくい = difficile da'],
['{部屋|へや}を ＿ します。 💡',['あかるく','あかるい','あかるいに'],'い → く します','い → く します'],
['{部屋|へや}を ＿ します。 🧹',['きれいに','きれいく','きれいな'],'な-adjective + に します','Aggettivo in な + に します'],
['ジュース＿ します。 コーヒーは {飲|の}みません。',['に','で','が'],'Choosing: 〜に します','Scegliere: 〜に します'],
['{泣|な}きます ↔ ＿',['わらいます','すべります','ぬれます'],'Opposites: cry ↔ laugh','Contrari: piangere ↔ ridere'],
['{洗濯物|せんたくもの}が ＿。 ☀️',['かわきました','ぬれました','すべりました'],'かわきます = get dry','かわきます = asciugarsi'],
['☕ {濃|こ}い コーヒー ↔ ＿ コーヒー',['うすい','こまかい','あたたかい'],'Opposites: strong ↔ weak','Contrari: forte ↔ leggero'],
['🥢 {天|てん}ぷらや すしは ＿です。',['わしょく','ようしょく','りょう'],'わしょく = Japanese food','わしょく = cucina giapponese']
]
};
