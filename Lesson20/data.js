window.LESSON={
no:20,
title:['ふつうけい','plain style, casual talk','stile piano, tra amici'],
labels:{'どうし':['verbs','verbi'],'めいし・かいわ':['nouns, casual words','nomi, parole informali'],'どうしの ふつうけい':['verbs','verbi'],'けいようし・めいし':['adjectives, nouns','aggettivi, nomi'],'{友|とも}だちと {話|はな}す':['talking with a friend','parlare con un amico']},
scene:A=>`<path fill="#ffd6a5" d="M0 0h1000v430H0z"/><path fill="#8ab17d" d="M0 206h1000v224H0z"/><path d="M60 206v-90h90v90zM850 206V90h90v116z" fill="#e8a866"/><path d="M48 118l57-46 57 46zM838 92l57-46 57 46z" fill="#c8553d"/>${A.person(370,128,1.1,{top:'#2a6f97',skin:'#e8b088',hair:'#2a1c17'})}${A.person(640,128,1.1,{top:'#e07a5f',long:1})}<g transform="translate(470 60)"><path d="M-40-34h80v48H0l-22 18 2-18h-20z" fill="#fff"/><circle cx="-18" cy="-10" r="6" fill="#2a6f97"/><circle cy="-10" r="6" fill="#2a6f97"/><circle cx="18" cy="-10" r="6" fill="#2a6f97"/></g><g transform="translate(548 110)"><path d="M-36-30h72v44H24l2 18-22-18h-40z" fill="#1c2340"/><path d="M-18-6l12 10 22-20" fill="none" stroke="#ffd166" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(210 170)"><path d="M0 0h54v40q0 14-14 14H14Q0 54 0 40z" fill="#fff"/><path d="M54 8h10q12 0 12 14t-22 14" fill="none" stroke="#fff" stroke-width="7"/></g>`,
hero:{q:'コーヒー、 {飲|の}む？',a:[['うん','yeah','sì','うん、 {飲|の}む。 ありがとう。'],['ううん','nope','no','ううん、 {飲|の}まない。']]},
words:{
'どうし':[['🛂❓','いります','need [a visa]','avere bisogno di [un visto]'],['🔍📄','しらべます','check, investigate','controllare, indagare'],['🛠️✨','なおします','repair, correct','riparare, correggere'],['🔧🏢','しゅうりします','repair','riparare'],['📞👨‍💼','でんわします','phone','telefonare']],
'めいし・かいわ':[['💼🚉','サラリーマン','salaried worker','impiegato'],['👘🌸','きもの','kimono','kimono'],['🙋','ぼく','I (used by men and boys)','io (detto da uomini)'],['🫵','{君|きみ}','you (casual)','tu (informale)'],['👍','うん','yeah','sì (informale)'],['👎','ううん','nope','no (informale)'],['👈','こっち','this way, here (casual)','qua, da questa parte (informale)']]
},
pats:[
{h:'どうし（verbs）',m:['The plain style: the forms you already know, used with friends and family.','Lo stile piano: le forme che conosci già, usate con amici e famiglia.'],tbl:[['','ていねい','ふつう'],['{今|いま}','{行|い}きます','{行|い}＜く＞'],['','{行|い}きません','{行|い}＜かない＞'],['きのう','{行|い}きました','{行|い}＜った＞'],['','{行|い}きませんでした','{行|い}＜かなかった＞'],['あります','ありません','＜ない＞']]},
{h:'けいようし・めいし',m:['い-adjectives drop です. な-adjectives and nouns use だ.','Gli aggettivi in い perdono です. Quelli in な e i nomi usano だ.'],tbl:[['','はい','いいえ'],['{暑|あつ}い','{暑|あつ}＜い＞','{暑|あつ}＜くない＞'],['（きのう）','{暑|あつ}＜かった＞','{暑|あつ}＜くなかった＞'],['ひま ／ {雨|あめ}','ひま＜だ＞ ／ {雨|あめ}＜だ＞','ひま＜じゃない＞ ／ {雨|あめ}＜じゃない＞'],['（きのう）','ひま＜だった＞ ／ {雨|あめ}＜だった＞','ひま＜じゃなかった＞ ／ {雨|あめ}＜じゃなかった＞']]},
{h:'{友|とも}だちと {話|はな}します',x:['あした {暇|ひま}？','うん、 {暇|ひま}。','この {映画|えいが}、 おもしろい？'],m:['In a question, drop か and raise your voice. だ is dropped too. は, が and を are often left out.','Nelle domande si toglie か e si alza la voce. Anche だ cade. は, が e を spesso si omettono.'],pic:'<span>🧑‍🤝‍🧑</span><span>💬</span>'},
{h:'〜けど',x:['この カレー、 {辛|から}い＜けど＞、 おいしい。'],m:['けど = but. It is the casual form of が.','けど = ma. È la forma informale di が.'],pic:'<span>🍛</span><span>🌶️</span>'}
],
pract:{
'どうしの ふつうけい':[
{p:'🍳❌ {食|た}べませんでした',a:'*{今朝|けさ} *{朝|あさ}ごはんを ^{食|た}べなかった。',e:'I didn’t eat breakfast this morning.',i:'Stamattina non ho fatto colazione.'},
{p:'🏠 {帰|かえ}りました',a:'*{妹|いもうと}は *うちへ ^{帰|かえ}った。',e:'My younger sister went home.',i:'Mia sorella minore è tornata a casa.'},
{p:'🗼 {行|い}きます',a:'*あした *{東京|とうきょう}へ ^{行|い}く。',e:'I’m going to Tokyo tomorrow.',i:'Domani vado a Tokyo.'},
{p:'⌚ ありません',a:'*{今日|きょう}は *{時間|じかん}が ^ない。',e:'I don’t have time today.',i:'Oggi non ho tempo.'}],
'けいようし・めいし':[
{p:'📖✨ おもしろかったです',a:'この {本|ほん}は とても おもしろかった。',e:'This book was very interesting.',i:'Questo libro era molto interessante.'},
{p:'🌧️❌ {雨|あめ}じゃありませんでした',a:'きのうは {雨|あめ}じゃなかった。',e:'It wasn’t rainy yesterday.',i:'Ieri non pioveva.'},
{p:'🏃 いそがしいです',a:'*{父|ちち}は *{毎日|まいにち} ^いそがしい。',e:'My father is busy every day.',i:'Mio padre è occupato ogni giorno.'},
{p:'🌸 きれいです',a:'{京都|きょうと}は とても きれいだ。',e:'Kyoto is very beautiful.',i:'Kyoto è molto bella.'}],
'{友|とも}だちと {話|はな}す':[
{p:'🗼❓',a:'あした、 {東京|とうきょう}へ {行|い}く？',r:'ううん、 {行|い}かない。',e:'Are you going to Tokyo tomorrow? (casual)',i:'Domani vai a Tokyo? (informale)'},
{p:'🍱😋❓',a:'この お{弁当|べんとう}、 おいしい？',r:'うん、 とても おいしい。',e:'Is this lunch box good? (casual)',i:'È buono questo bento? (informale)'},
{p:'📖❓',a:'{辞書|じしょ}、 {持|も}って いる？',r:'ううん、 {持|も}って いない。',e:'Do you have a dictionary? (casual)',i:'Hai un dizionario? (informale)'},
{p:'🍽️🧑‍🤝‍🧑',a:'いっしょに {昼|ひる}ごはんを {食|た}べない？',r:'うん、 いいね。',e:'Want to have lunch together? (casual)',i:'Pranziamo insieme? (informale)',alt:['{昼|ひる}ごはんを いっしょに {食|た}べない？']},
{p:'🍛🌶️',a:'この カレー、 {辛|から}いけど、 おいしい。',e:'This curry is spicy, but good. (casual)',i:'Questo curry è piccante, ma buono. (informale)'}]
},
talk:[
['{週末|しゅうまつ}、 {何|なに}を した？','〜へ {行|い}った。 ／ {何|なに}も しなかった。','What did you do at the weekend? (casual)','Che cosa hai fatto nel fine settimana? (informale)'],
['{今日|きょう}、 いそがしい？','うん、 いそがしい。 ／ ううん、 いそがしくない。','Are you busy today? (casual)','Oggi hai da fare? (informale)'],
['{今晩|こんばん}、 {暇|ひま}？','うん、 {暇|ひま}。 ／ ううん、 {暇|ひま}じゃない。','Are you free tonight? (casual)','Stasera sei libero? (informale)'],
['{日本|にほん}の {食|た}べ{物|もの}、 {何|なに}が いちばん {好|す}き？','〜が いちばん {好|す}き。','What Japanese food do you like best? (casual)','Quale cibo giapponese ti piace di più? (informale)'],
['いっしょに {映画|えいが}を {見|み}ない？','うん、 いいね。 ／ ごめん、 ちょっと…。','Want to see a movie together? (casual)','Andiamo a vedere un film? (informale)']
],
quiz:[
['{行|い}きます → ＿',['いく','いくだ','いきる'],'Present: dictionary form','Presente: forma del dizionario'],
['{食|た}べませんでした → ＿',['たべなかった','たべないだった','たべなかっただ'],'ない → なかった','ない → なかった'],
['ありません → ＿',['ない','あらない','ありない'],'あります is special: ない','あります è un’eccezione: ない'],
['きれいです → ＿',['きれいだ','きれいな','きれくだ'],'な-adjective + だ','Aggettivo in な + だ'],
['{暑|あつ}いです → ＿',['あつい','あついだ','あつだ'],'い-adjective: no だ','Aggettivo in い: senza だ'],
['{雨|あめ}でした → ＿',['あめだった','あめかった','あめだ'],'Noun: だった','Nome: だった'],
['「{行|い}く？」「＿、 {行|い}かない。」',['ううん','うん','はい'],'ううん = no (casual)','ううん = no (informale)'],
['「あした ひま？」「うん、 ＿。」',['ひま','ひまだか','ひまい'],'In casual talk だ is often dropped.','Nel parlato だ spesso cade.'],
['この カレー、 {辛|から}い＿、 おいしい。',['けど','から','まで'],'けど = but','けど = ma'],
['パソコンを ＿。 🔧',['なおします','いります','でんわします'],'なおします = repair, correct','なおします = riparare, correggere'],
['ビザが ＿。',['いります','しらべます','なおします'],'〜が いります = need','〜が いります = avere bisogno di']
]
};
