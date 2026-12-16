window.LESSON={
no:21,
title:['〜とおもいます','opinions and quotes','opinioni e citazioni'],
labels:{'どうし':['verbs','verbi'],'めいし・ほか':['nouns, others','nomi, altro'],'〜と {思|おも}います':['I think that','penso che'],'〜と {言|い}いました':['said that','ha detto che'],'〜でしょう？':['right?','vero?']},
scene:A=>`<path fill="#cdb4db" d="M0 0h1000v430H0z"/><path d="M0 210h60v-90h70v60h60v-110h80v140h50v-60h60v60h280v-90h60v40h60V60h70v150h60v-70h60v70h90v220H0z" fill="#8f74a8"/><path fill="#6d5587" d="M0 206h1000v224H0z"/>${A.person(370,124,1.1,{top:'#ffb703',long:1,skin:'#a86a43',hair:'#1e1414'})}<g fill="#fff"><circle cx="462" cy="112" r="8"/><circle cx="486" cy="96" r="12"/><path d="M520 100q-30-6-22-34 4-22 30-20 8-30 44-26 18-22 50-10 34-8 42 20 32 2 28 32-2 30-34 30-10 20-44 14-30 14-50 0-34 10-44-6z"/></g><g transform="translate(592 60)"><path d="M0-34l9 24 26 2-20 16 7 25-22-14-22 14 7-25-20-16 26-2z" fill="#ffb703"/></g><path d="M640 48h30M655 33v30" stroke="#8f74a8" stroke-width="6" stroke-linecap="round"/><path d="M526 60h26" stroke="#8f74a8" stroke-width="6" stroke-linecap="round"/>`,
hero:{q:'{日本|にほん}は どう {思|おも}いますか。',a:[['べんり','convenient','comodo','べんりだと {思|おも}います。'],['おもしろい','interesting','interessante','おもしろいと {思|おも}います。']]},
words:{
'どうし':[['💭','おもいます','think','pensare'],['🗣️','いいます','say','dire'],['🥣✔️','たります','be enough','essere sufficiente'],['🏆','かちます','win','vincere'],['🏳️','まけます','lose','perdere'],['🏮','あります','[festival] be held','tenersi [un festival]'],['🛠️👍','やくに たちます','be useful','essere utile']],
'めいし・ほか':[['😓','ふべん','inconvenient','scomodo / inconveniente'],['✨','すごい','amazing, great','fantastico / incredibile'],['📰','ニュース','news','notizie / news'],['🎤','スピーチ','speech','discorso / speech'],['⚽','しあい','game, match','partita / match'],['🏪','アルバイト','part time job','lavoro part-time'],['🚌','こうつう','transportation','trasporti'],['🚋','ラッシュ','rush hour','ora di punta']]
},
pats:[
{h:'〜と {思|おも}います',x:['{日本|にほん}は {物価|ぶっか}が {高|たか}い＜と {思|おも}います＞。','ミラーさんは もう うちへ {帰|かえ}った＜と {思|おも}います＞。'],m:['I think that …. Use the plain form before と.','Penso che …. Prima di と si usa la forma piana.'],pic:'<span>💭</span><span>💴</span>'},
{h:'と の まえ',m:['What comes before と.','Che cosa va prima di と.'],tbl:[['','と {思|おも}います'],['{行|い}きます','{行|い}＜く＞と {思|おも}います'],['{行|い}きません','{行|い}＜かない＞と {思|おも}います'],['{高|たか}いです','{高|たか}＜い＞と {思|おも}います'],['きれいです','きれい＜だ＞と {思|おも}います'],['{雨|あめ}です','{雨|あめ}＜だ＞と {思|おも}います']]},
{h:'〜に ついて どう {思|おも}いますか',x:['{日本|にほん}の {電車|でんしゃ}＜に ついて どう {思|おも}いますか＞。','{便利|べんり}だと {思|おも}います。'],m:['What do you think about …?','Che cosa pensi di …?'],pic:'<span>🚃</span><span>❓</span>'},
{h:'〜と {言|い}います ／ {言|い}いました',x:['{寝|ね}る まえに、 「おやすみなさい」＜と {言|い}います＞。','ミラーさんは あした {東京|とうきょう}へ {行|い}く＜と {言|い}いました＞。'],m:['Quote the exact words in 「 」, or report them with the plain form.','Si citano le parole esatte fra 「 」, o si riportano con la forma piana.'],pic:'<span>🗣️</span><span>💬</span>'},
{h:'〜でしょう？',x:['{今日|きょう}は {暑|あつ}い＜でしょう？＞','ええ、 {暑|あつ}いですね。'],m:['“… right?” You expect the other person to agree.','“…, vero?” Ci si aspetta che l’altro sia d’accordo.'],pic:'<span>🥵</span><span>😊</span>'}
],
pract:{
'〜と {思|おも}います':[
{p:'💴⬆️💭',a:'{日本|にほん}は {物価|ぶっか}が {高|たか}いと {思|おも}います。',e:'I think prices are high in Japan.',i:'Penso che in Giappone i prezzi siano alti.'},
{p:'🏠✅💭',a:'ミラーさんは もう {帰|かえ}ったと {思|おも}います。',e:'I think Mr. Miller has already gone home.',i:'Penso che il signor Miller sia già tornato a casa.'},
{p:'🧍❌💭',a:'*{部長|ぶちょう}は *{今日|きょう} ^{来|こ}ないと {思|おも}います。',e:'I think the department manager won’t come today.',i:'Penso che il capo oggi non venga.'},
{p:'🚃❓',a:'{日本|にほん}の {交通|こうつう}に ついて どう {思|おも}いますか。',r:'{便利|べんり}だと {思|おも}います。',e:'What do you think about transport in Japan?',i:'Che cosa pensi dei trasporti in Giappone?'}],
'〜と {言|い}いました':[
{p:'🗣️🗼',a:'ミラーさんは {東京|とうきょう}へ {行|い}くと {言|い}いました。',e:'Mr. Miller said he is going to Tokyo.',i:'Il signor Miller ha detto che va a Tokyo.'},
{p:'🗣️📅',a:'{先生|せんせい}は あした {休|やす}みだと {言|い}いました。',e:'The teacher said tomorrow is a day off.',i:'L’insegnante ha detto che domani è vacanza.'},
{p:'😴🗣️',a:'{寝|ね}る まえに、 「おやすみなさい」と {言|い}います。',e:'We say “Oyasuminasai” before going to bed.',i:'Prima di dormire si dice “Oyasuminasai”.'},
{p:'🎬🗣️❓',a:'{田中|たなか}さんは {何|なん}と {言|い}いましたか。',r:'{映画|えいが}は おもしろかったと {言|い}いました。',e:'What did Ms. Tanaka say?',i:'Che cosa ha detto la signora Tanaka?'}],
'〜でしょう？':[
{p:'🥶',a:'{北海道|ほっかいどう}は {寒|さむ}かったでしょう？',r:'ええ、 とても {寒|さむ}かったです。',e:'Hokkaido was cold, wasn’t it?',i:'In Hokkaido faceva freddo, vero?'},
{p:'🚉',a:'{東京|とうきょう}の {電車|でんしゃ}は {便利|べんり}でしょう？',r:'ええ、 {便利|べんり}ですね。',e:'Trains in Tokyo are convenient, right?',i:'I treni di Tokyo sono comodi, vero?'},
{p:'🏮',a:'あした ここで お{祭|まつ}りが あるでしょう？',r:'ええ、 ありますよ。',e:'There’s a festival here tomorrow, right?',i:'Domani qui c’è una festa, vero?',alt:['ここで あした お{祭|まつ}りが あるでしょう？']}]
},
talk:[
['{日本|にほん}に ついて どう {思|おも}いますか。','〜と {思|おも}います。','What do you think about Japan?','Che cosa pensi del Giappone?'],
['{日本語|にほんご}は {難|むずか}しいと {思|おも}いますか。','はい、 〜と {思|おも}います。 ／ いいえ、 そう {思|おも}いません。','Do you think Japanese is difficult?','Pensi che il giapponese sia difficile?'],
['あした {雨|あめ}が {降|ふ}ると {思|おも}いますか。','〜と {思|おも}います。','Do you think it will rain tomorrow?','Pensi che domani piova?'],
['ごはんを {食|た}べる まえに、 {日本人|にほんじん}は {何|なん}と {言|い}いますか。','「いただきます」と {言|い}います。','What do Japanese people say before eating?','Che cosa dicono i giapponesi prima di mangiare?'],
['{先週|せんしゅう} {先生|せんせい}は {何|なん}と {言|い}いましたか。','〜と {言|い}いました。','What did your teacher say last week?','Che cosa ha detto l’insegnante la settimana scorsa?']
],
quiz:[
['{日本|にほん}は べんり＿と {思|おも}います。',['だ','です','な'],'な-adjective: だと','Aggettivo in な: だと'],
['あの {店|みせ}は ＿と {思|おも}います。',['おいしい','おいしいだ','おいしいです'],'い-adjective: no だ','Aggettivo in い: senza だ'],
['{田中|たなか}さんは ＿と {思|おも}います。',['こない','きません','くるない'],'Plain form before と','Forma piana prima di と'],
['ミラーさんは あした やすみだ＿ {言|い}いました。',['と','を','が'],'〜と 言いました = said that','〜と 言いました = ha detto che'],
['「{先生|せんせい}は ＿と {言|い}いましたか。」「あした テストだと {言|い}いました。」',['{何|なん}','どう','どの'],'何と 言いましたか = what did … say?','何と 言いましたか = che cosa ha detto?'],
['{日本|にほん}の アニメに ＿ どう {思|おも}いますか。',['ついて','ので','とき'],'〜に ついて = about','〜に ついて = su, riguardo a'],
['{今日|きょう}は さむい＿？ — ええ、 さむいですね。',['でしょう','ください','ましょう'],'〜でしょう？ = right?','〜でしょう？ = vero?'],
['{食|た}べた あとで、 「＿」と {言|い}います。',['ごちそうさまでした','いただきます','おやすみなさい'],'After a meal: ごちそうさまでした','Dopo il pasto: ごちそうさまでした'],
['サッカーの しあいに ＿。 🏆',['かちました','まけました','たりました'],'かちます = win','かちます = vincere'],
['{便利|べんり} ↔ ＿',['ふべん','すごい','むり'],'Opposites: convenient ↔ inconvenient','Contrari: comodo ↔ scomodo'],
['わたしは コンビニで ＿を して います。',['アルバイト','ニュース','スピーチ'],'アルバイト = part-time job','アルバイト = lavoro part-time']
]
};
