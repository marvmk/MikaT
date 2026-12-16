window.LESSON={
no:35,
title:['〜ば・〜なら','conditions','condizioni'],
kanji:'n4',
labels:{'どうし':['verbs','verbi'],'けいようし':['adjectives','aggettivi'],'めいし':['nouns','nomi'],'ほかの ことば':['other words','altre parole'],'〜ば':['if you do …','se fai …'],'〜なら':['if it’s …','se si tratta di …'],'〜ば 〜ほど':['the more … the more','più … più'],'〜ば いいですか':['what should I do?','che cosa devo fare?']},
scene:()=>`<path fill="#f8c8dc" d="M0 0h1000v430H0z"/><path d="M0 206l180-140 150 110 160-140 170 150 140-100 200 130v214H0z" fill="#d88fb0"/><path fill="#7fb7be" d="M0 196h1000v234H0z"/><path d="M0 210q125 16 250 0t250 0 250 0 250 0v20q-125 16-250 0t-250 0-250 0-250 0z" fill="#a5d3d8"/><g transform="translate(360 60)"><path d="M54 70h14v80H54z" fill="#6b3f2a"/><g fill="#fff0f5"><circle cx="30" cy="50" r="32"/><circle cx="70" cy="26" r="36"/><circle cx="106" cy="54" r="30"/><circle cx="66" cy="66" r="28"/></g><g fill="#f58fb4"><circle cx="40" cy="36" r="7"/><circle cx="76" cy="44" r="7"/><circle cx="96" cy="26" r="7"/><circle cx="20" cy="58" r="6"/><circle cx="108" cy="64" r="6"/></g></g><g transform="translate(590 50)"><path d="M10 110h150l-20 40H34z" fill="#fff"/><path d="M34 70h90v40H34z" fill="#e8eef2"/><path d="M50 80h14v14H50zM76 80h14v14H76zM102 80h14v14h-14z" fill="#33658a"/><path d="M84 30h20v40H84z" fill="#c1121f"/><path d="M96 20q16-18 34-8t30-8" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/></g><g transform="translate(140 70)"><path d="M0 126L70 0l70 126z" fill="#8a5fa0"/><path d="M70 0l24 44-16-4-10 14-16-14-8 8z" fill="#fff"/></g><path d="M820 150q60-50 140 0l-10 40H830z" fill="#6a994e"/>`,
hero:{q:'{桜|さくら}を {見|み}たいんですが、 いつ {行|い}けば いいですか。',a:[['{春|はる}','spring','primavera','{4月|しがつ}に {行|い}けば、 {見|み}られます。'],['{京都|きょうと}','Kyoto','Kyoto','{京都|きょうと}なら、 {4月|しがつ}が いいです。']]},
words:{
'どうし':[['🌸','さきます','[flower] bloom','[fiori] sbocciano'],['🎨🔄','かわります','[color] change','[colore] cambia'],['😖','こまります','be in trouble','trovarsi in difficoltà'],['⭕','[まるを] つけます','draw [a circle]','disegnare [un cerchio]'],['🚮','ひろいます','pick up','raccogliere'],['📞','[でんわが] かかります','have [a phone call]','ricevere [una telefonata]']],
'けいようし':[['🛋️','らく','comfortable / easy','comodo / facile'],['✅','ただしい','correct','corretto / giusto'],['💎','めずらしい','rare / uncommon','raro / insolito']],
'めいし':[['🏝️','しま','island','isola'],['⚓','みなと','port','porto'],['✈️🌎','かいがい','overseas','all’estero / oltremare'],['⛰️🚶','やまのぼり','mountain climbing','alpinismo'],['🎒','ハイキング','hiking','escursionismo / trekking'],['🖼️','カーテン','curtain','tenda'],['🧶','ひも','string','spago / cordicella'],['🏺','ふた','lid / cover','coperchio / tappo'],['🍃','は','leaf','foglia'],['🎵','きょく','song / tune','canzone / brano']],
'ほかの ことば':[['➕','もっと','more','di più'],['🔹','はじめて','first time','per la prima volta']]
},
pats:[
{h:'じょうけんけい（〜ば）',m:['Group 1: “i” sound → “e” + ば. な-adjectives and nouns: なら.','Gruppo 1: il suono “i” → “e” + ば. Aggettivi in な e nomi: なら.'],tbl:[['','はい','いいえ'],['{行|い}きます','{行|い}＜けば＞','{行|い}か＜なければ＞'],['{食|た}べます','{食|た}べ＜れば＞','{食|た}べ＜なければ＞'],['します','＜すれば＞','し＜なければ＞'],['{安|やす}い ／ いい','{安|やす}＜ければ＞ ／ よ＜ければ＞','{安|やす}く＜なければ＞'],['ひま ／ {雨|あめ}','ひま＜なら＞ ／ {雨|あめ}＜なら＞','ひまじゃ＜なければ＞']]},
{h:'〜ば、 〜',x:['{春|はる}に なれ＜ば＞、 {桜|さくら}が {咲|さ}きます。','{天気|てんき}が よけれ＜ば＞、 {島|しま}が {見|み}えます。'],m:['The condition needed for the result.','La condizione necessaria per il risultato.'],pic:'<span>🌸</span><span>🌤️</span>'},
{h:'〜なら、 〜',x:['{温泉|おんせん}に {行|い}きたいんですが…。','{温泉|おんせん}＜なら＞、 {東北|とうほく}が いいですよ。'],m:['If that’s what you’re talking about: take up the topic and give advice.','Se si tratta di questo: si riprende l’argomento e si dà un consiglio.'],pic:'<span>♨️</span><span>👍</span>'},
{h:'〜ば 〜ほど',x:['ビートルズの {音楽|おんがく}は {聞|き}け＜ば＞ {聞|き}く＜ほど＞ {好|す}きに なります。','{大|おお}きけれ＜ば＞ {大|おお}きい＜ほど＞ いいです。'],m:['The more …, the more …. Repeat the same word. な-adjective: かんたんなら かんたんなほど.','Più …, più …. Si ripete la stessa parola. Aggettivo in な: かんたんなら かんたんなほど.'],pic:'<span>📈</span><span>❤️</span>'},
{h:'〜ば いいですか',x:['{本|ほん}を {借|か}りたいんですが、 どう すれ＜ば いいですか＞。'],m:['Ask what to do. The same as 〜たら いいですか.','Chiedere che cosa fare. Come 〜たら いいですか.'],pic:'<span>📚</span><span>❓</span>'}
],
pract:{
'〜ば':[
{p:'🏃⏰',a:'{急|いそ}げば、 {電車|でんしゃ}に {間|ま}に {合|あ}います。',e:'If we hurry, we’ll make the train.',i:'Se ci sbrighiamo, prendiamo il treno.'},
{p:'🔘💧',a:'この ボタンを {押|お}せば、 カーテンが {開|あ}きます。',e:'If you press this button, the curtains open.',i:'Se si preme questo pulsante, le tende si aprono.'},
{p:'🏷️🛒',a:'{安|やす}ければ、 {買|か}います。',e:'If it’s cheap, I’ll buy it.',i:'Se costa poco, lo compro.'},
{p:'📖💡',a:'{説明書|せつめいしょ}を {読|よ}めば、 {使|つか}い{方|かた}が わかります。',e:'If you read the manual, you’ll know how to use it.',i:'Se si leggono le istruzioni, si capisce come usarlo.'},
{p:'☔❌',a:'{雨|あめ}が {降|ふ}らなければ、 ハイキングに {行|い}きます。',e:'If it doesn’t rain, we’ll go hiking.',i:'Se non piove, andiamo a fare un’escursione.'}],
'〜なら':[
{p:'📷🏪',a:'カメラを {買|か}いたいんですが…。',r:'カメラなら、 {新宿|しんじゅく}が いいですよ。',e:'I’d like to buy a camera…',i:'Vorrei comprare una macchina fotografica…'},
{p:'📅✅',a:'あしたなら、 {暇|ひま}です。',e:'If it’s tomorrow, I’m free.',i:'Se è domani, sono libero.'},
{p:'🍷❓',a:'いい ワインは ありませんか。',r:'ワインなら、 この {店|みせ}が いちばんです。',e:'Is there any good wine?',i:'C’è del buon vino?'}],
'〜ば 〜ほど':[
{p:'🗣️📈',a:'{日本語|にほんご}は {練習|れんしゅう}すれば するほど {上手|じょうず}に なります。',e:'The more you practice Japanese, the better you get.',i:'Più ci si esercita in giapponese, più si migliora.'},
{p:'🚉🏠',a:'{駅|えき}から {近|ちか}ければ {近|ちか}いほど {便利|べんり}です。',e:'The closer to the station, the more convenient.',i:'Più è vicino alla stazione, più è comodo.'},
{p:'🎵❤️',a:'この {歌|うた}は {聞|き}けば {聞|き}くほど {好|す}きに なります。',e:'The more I listen to this song, the more I like it.',i:'Più ascolto questa canzone, più mi piace.'}],
'〜ば いいですか':[
{p:'📚❓',a:'{本|ほん}を {借|か}りたいんですが、 どう すれば いいですか。',r:'{受付|うけつけ}で カードを {作|つく}って ください。',e:'I’d like to borrow a book. What should I do?',i:'Vorrei prendere in prestito un libro. Che cosa devo fare?'},
{p:'🥾❓',a:'{山登|やまのぼ}りに {何|なに}を {持|も}って いけば いいですか。',r:'{水|みず}と お{弁当|べんとう}が あれば、 だいじょうぶです。',e:'What should I take for mountain climbing?',i:'Che cosa devo portare per andare in montagna?'}]
},
talk:[
['あなたの {国|くに}へ {行|い}きたいんですが、 いつ {行|い}けば いいですか。','〜に {行|い}けば、 〜。 ／ 〜なら、 〜{月|がつ}が いいです。','I want to visit your country. When should I go?','Vorrei visitare il tuo Paese. Quando devo andarci?'],
['{日本語|にほんご}が {上手|じょうず}に なりたいんですが、 どう すれば いいですか。','〜ば、 {上手|じょうず}に なりますよ。','I want to get better at Japanese. What should I do?','Vorrei migliorare il mio giapponese. Che cosa devo fare?'],
['おいしい {物|もの}を {食|た}べたいんですが…。','〜なら、 〜が いいですよ。','I want to eat something good…','Vorrei mangiare qualcosa di buono…'],
['{給料|きゅうりょう}は {高|たか}ければ {高|たか}いほど いいですか。','はい、 〜。 ／ いいえ、 〜。','Is a higher salary always better?','Uno stipendio più alto è sempre meglio?'],
['もし {時間|じかん}が あれば、 {何|なに}を したいですか。','{時間|じかん}が あれば、 〜たいです。','If you had time, what would you want to do?','Se avessi tempo, che cosa vorresti fare?']
],
quiz:[
['{行|い}きます → ＿',['{行|い}けば','{行|い}きば','{行|い}くば'],'き → けば','き → けば'],
['します → ＿',['すれば','しれば','せば'],'します → すれば','します → すれば'],
['いい → ＿',['よければ','いければ','いいば'],'いい → よければ','いい → よければ'],
['{安|やす}い → ＿',['やすければ','やすいば','やすなら'],'い → ければ','い → ければ'],
['「{温泉|おんせん}に {行|い}きたいんですが…。」「{温泉|おんせん}＿、 {箱根|はこね}が いいですよ。」',['なら','ば','でも'],'Noun + なら','Nome + なら'],
['{聞|き}けば {聞|き}く＿ {好|す}きに なります。',['ほど','まで','だけ'],'〜ば 〜ほど = the more …','〜ば 〜ほど = più …'],
['どう ＿ いいですか。',['すれば','したば','しれば'],'どう すれば いいですか = what should I do?','どう すれば いいですか = che cosa devo fare?'],
['{雨|あめ}が ＿、 {出|で}かけます。 ☔❌',['{降|ふ}らなければ','{降|ふ}らないば','{降|ふ}なければ'],'ない → なければ','ない → なければ'],
['{春|はる}に なれば、 {花|はな}が ＿。 🌸',['さきます','かわります','ひろいます'],'さきます = bloom','さきます = sbocciare'],
['{困|こま}った ことが ＿、 {電話|でんわ}を ください。',['あれば','あるば','ありば'],'あります → あれば','あります → あれば'],
['🏝️ {沖縄|おきなわ}は きれいな ＿です。',['しま','みなと','ひも'],'しま = island','しま = isola']
]
};
