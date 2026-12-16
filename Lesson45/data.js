window.LESSON={
no:45,
title:['〜ばあいは・〜のに','in case of, although','in caso di, anche se'],
kanji:'n4',
labels:{'どうし':['verbs','verbi'],'めいし・ほか':['nouns, others','nomi, altro'],'〜ばあいは':['in case','nel caso'],'〜のに':['although (and it’s a surprise)','anche se (e sorprende)'],'〜ても ／ 〜のに':['even if, although','anche se']},
scene:A=>`<path fill="#f9c6c0" d="M0 0h1000v430H0z"/><path fill="#59637a" d="M0 200h1000v230H0z"/><g fill="#fff"><path d="M0 222h80v10H0zM130 222h60v10h-60z"/></g><g transform="translate(250 70)"><path d="M0 0h14v134H0z" fill="#6b4630"/><path d="M14 4q50-20 100 0v62q-50-20-100 0z" fill="#fff"/><path d="M14 4q25-10 50-10v32q-25 0-50 9zM64 26q26 0 50 9v31q-26-9-50-9z" fill="#1c2340"/></g>${A.person(490,122,1.12,{top:'#3a86ff',skin:'#a86a43',hair:'#1e1414'})}<path d="M452 92h76v12h-76z" fill="#fff"/><g transform="translate(610 40)"><path d="M0 0h110v120H0z" fill="#fff"/><path d="M0 0h110v24H0z" fill="#d62246"/><path d="M24 44l62 60M86 44l-62 60" stroke="#d62246" stroke-width="12" stroke-linecap="round"/></g><g transform="translate(790 70)"><path d="M0 60L60 0l60 60v70H0z" fill="#ffb703"/><path d="M60 0l60 60v70H60z" fill="#e09600"/><path d="M60 50l24 80H36z" fill="#5b3a12"/></g>`,
hero:{q:'{火事|かじ}の {場合|ばあい}は、 どう すれば いいですか。',a:[['119','call 119','chiamare il 119','{119番|ひゃくじゅうきゅうばん}に {電話|でんわ}して ください。'],['にげる','escape','scappare','{階段|かいだん}を {使|つか}って {逃|に}げて ください。']]},
words:{
'どうし':[['🙇','あやまります','apologize','scusarsi'],['💥🚙','[じこに] あいます','encounter (an accident)','avere / incontrare (un incidente)'],['🤝✨','しんじます','believe, trust','credere / fidarsi'],['🍱','よういします','prepare','preparare'],['❌📅','キャンセルします','cancel','annullare'],['🏆🥇','ゆうしょうします','win the championship','vincere il campionato']],
'めいし・ほか':[['🧾','りょうしゅうしょ','receipt','ricevuta'],['🎁','おくりもの','gift','regalo'],['📞❌','まちがいでんわ','wrong number','numero errato'],['🏕️','キャンプ','camp','campeggio'],['🛑','ちゅうし','calling off','sospensione'],['💵','さつ','bill','banconota'],['🤵','かかりいん','person in charge','incaricato'],['🏃‍♀️🛣️','コース','course','percorso / corso'],['🚩','スタート','start','inizio'],['🎖️','〜い','-st, -nd','-esimo (classifica)']]
},
pats:[
{h:'〜{場合|ばあい}は、 〜',x:['{会議|かいぎ}に {間|ま}に {合|あ}わない ＜{場合|ばあい}は＞、 {連絡|れんらく}して ください。','{火事|かじ}＜の {場合|ばあい}は＞、 エレベーターを {使|つか}わないで ください。'],m:['In the event of. Often for problems and instructions. Plain form; な-adjective + な; noun + の.','In caso di. Spesso per problemi e istruzioni. Forma piana; aggettivo in な + な; nome + の.'],pic:'<span>🚨</span><span>📋</span>'},
{h:'〜のに、 〜',x:['{約束|やくそく}を した＜のに＞、 {彼女|かのじょ}は {来|き}ませんでした。','{日|にち}ようびな＜のに＞、 {働|はたら}かなければ なりません。'],m:['Although. The result is not what you expected: surprise or disappointment. No requests after it.','Anche se, nonostante. Il risultato non è quello atteso: sorpresa o delusione. Dopo non si usano richieste.'],pic:'<span>🤝</span><span>😞</span>'},
{h:'かたち',m:['Both follow the plain form.','Entrambe seguono la forma piana.'],tbl:[['','〜{場合|ばあい}は','〜のに'],['{遅|おく}れます','{遅|おく}れる ＜{場合|ばあい}は＞','{遅|おく}れる＜のに＞'],['{悪|わる}い','{悪|わる}い ＜{場合|ばあい}は＞','{悪|わる}い＜のに＞'],['{必要|ひつよう}[な]','{必要|ひつよう}＜な {場合|ばあい}は＞','{必要|ひつよう}＜なのに＞'],['{雨|あめ}','{雨|あめ}＜の {場合|ばあい}は＞','{雨|あめ}＜なのに＞']]},
{h:'〜のに ／ 〜ても',m:['のに talks about a fact. ても can talk about something that hasn’t happened.','のに parla di un fatto. ても può parlare di qualcosa che non è ancora successo.'],tbl:[['','〜'],['☔ {今|いま} {降|ふ}って います','{雨|あめ}が {降|ふ}って いる＜のに＞、 {出|で}かけました'],['❓ まだ わかりません','あした {雨|あめ}が {降|ふ}っ＜ても＞、 {出|で}かけます']]}
],
pract:{
'〜ばあいは':[
{p:'☔⚽❌',a:'{雨|あめ}の {場合|ばあい}は、 {試合|しあい}は {中止|ちゅうし}です。',e:'In case of rain, the match is cancelled.',i:'In caso di pioggia la partita è annullata.'},
{p:'🪪😱👮',a:'パスポートを なくした {場合|ばあい}は、 {大使館|たいしかん}に {連絡|れんらく}して ください。',e:'If you lose your passport, please contact the embassy.',i:'In caso di smarrimento del passaporto, contatti l’ambasciata.'},
{p:'🤢🛏️',a:'{気分|きぶん}が {悪|わる}い {場合|ばあい}は、 すぐ {言|い}って ください。',e:'If you feel ill, please tell me right away.',i:'Nel caso si senta male, lo dica subito.'},
{p:'🧾❓',a:'{領収書|りょうしゅうしょ}が {必要|ひつよう}な {場合|ばあい}は、 どう すれば いいですか。',r:'{係員|かかりいん}に {言|い}って ください。',e:'What should I do if I need a receipt?',i:'Che cosa devo fare se mi serve la ricevuta?'}],
'〜のに':[
{p:'💊🤧',a:'{薬|くすり}を {飲|の}んだのに、 {熱|ねつ}が {下|さ}がりません。',e:'I took medicine, but my fever won’t go down.',i:'Ho preso la medicina, ma la febbre non scende.'},
{p:'📚❌',a:'{一生懸命|いっしょうけんめい} {勉強|べんきょう}したのに、 {合格|ごうかく}できませんでした。',e:'I studied as hard as I could, but I didn’t pass.',i:'Ho studiato tantissimo, eppure non sono passato.'},
{p:'❄️👕',a:'{寒|さむ}いのに、 {彼|かれ}は コートを {着|き}て いません。',e:'It’s cold, yet he isn’t wearing a coat.',i:'Fa freddo, eppure lui non porta il cappotto.',alt:['{彼|かれ}は {寒|さむ}いのに、 コートを {着|き}て いません。']},
{p:'📅💼',a:'{休|やす}みなのに、 {会社|かいしゃ}へ {行|い}かなければ なりません。',e:'It’s a holiday, yet I have to go to work.',i:'È festa, eppure devo andare al lavoro.'},
{p:'🍽️🙁',a:'この レストランは {高|たか}いのに、 おいしくないです。',e:'This restaurant is expensive, but the food isn’t good.',i:'Questo ristorante è caro, eppure non si mangia bene.'}],
'〜ても ／ 〜のに':[
{p:'☔❓🚶',a:'あした {雨|あめ}が {降|ふ}っても、 {出|で}かけます。',e:'I’ll go out tomorrow even if it rains.',i:'Domani esco anche se piove.'},
{p:'🙇💢',a:'{謝|あやま}ったのに、 {友|とも}だちは まだ {怒|おこ}って います。',e:'I apologized, but my friend is still angry.',i:'Mi sono scusato, ma il mio amico è ancora arrabbiato.',alt:['{友|とも}だちは {謝|あやま}ったのに、 まだ {怒|おこ}って います。']}]
},
talk:[
['{電車|でんしゃ}の {中|なか}に {忘|わす}れ{物|もの}を した {場合|ばあい}は、 どう しますか。','{駅|えき}の {人|ひと}に 〜。','What do you do if you leave something on the train?','Che cosa fai se dimentichi qualcosa in treno?'],
['{地震|じしん}の {場合|ばあい}は、 どう すれば いいですか。','〜て ください。 ／ 〜ないで ください。','What should you do in an earthquake?','Che cosa bisogna fare in caso di terremoto?'],
['{授業|じゅぎょう}を キャンセルしたい {場合|ばあい}は、 どう しますか。','〜までに {先生|せんせい}に {連絡|れんらく}します。','What do you do when you want to cancel a lesson?','Che cosa fai se vuoi annullare una lezione?'],
['{最近|さいきん} {残念|ざんねん}だった ことは {何|なん}ですか。 「〜のに」で {話|はな}して ください。','〜のに、 〜。','Talk about something disappointing, using 〜のに.','Racconta una delusione usando 〜のに.'],
['{一生懸命|いっしょうけんめい} {勉強|べんきょう}したのに、 {忘|わす}れて しまった ことは ありますか。','はい、 〜のに、 {忘|わす}れて しまいました。','Have you ever studied hard and still forgotten it?','Ti è successo di studiare tanto e dimenticare lo stesso?']
],
quiz:[
['{地震|じしん}＿ {場合|ばあい}は、 {火|ひ}を {消|け}して ください。',['の','な','が'],'Noun + の ばあいは','Nome + の ばあいは'],
['{領収書|りょうしゅうしょ}が {必要|ひつよう}＿ {場合|ばあい}は、 {言|い}って ください。',['な','の','だ'],'な-adjective + な ばあいは','Aggettivo in な + な ばあいは'],
['{会議|かいぎ}に ＿ {場合|ばあい}は、 {電話|でんわ}して ください。',['{遅|おく}れる','{遅|おく}れて','{遅|おく}れます'],'Plain form + ばあいは','Forma piana + ばあいは'],
['{日|にち}ようび＿、 {店|みせ}が {閉|し}まって います。 😲',['なのに','のに','だのに'],'Noun + なのに','Nome + なのに'],
['{約束|やくそく}した＿、 {彼|かれ}は {来|き}ませんでした。',['のに','ので','なのに'],'An unexpected result: のに','Risultato inatteso: のに'],
['{熱|ねつ}が ある＿、 {会社|かいしゃ}を {休|やす}みました。',['ので','のに','なので'],'A natural result: ので','Conseguenza naturale: ので'],
['もし {雨|あめ}が {降|ふ}＿、 {試合|しあい}を します。',['っても','ったのに','るのに'],'Not a fact yet: 〜ても','Non ancora un fatto: 〜ても'],
['{悪|わる}い ことを したら、 ＿ ください。 🙇',['あやまって','しんじて','よういして'],'あやまります = apologize','あやまります = scusarsi'],
['ホテルの {予約|よやく}を ＿。 ❌',['キャンセルします','ゆうしょうします','しんじます'],'キャンセルします = cancel','キャンセルします = annullare'],
['マラソンの {大会|たいかい}で ＿。 🏆🥇',['ゆうしょうしました','あやまりました','キャンセルしました'],'ゆうしょうします = win','ゆうしょうします = vincere'],
['{買|か}い{物|もの}の あとで、 ＿を もらいます。 🧾',['りょうしゅうしょ','おくりもの','キャンプ'],'りょうしゅうしょ = receipt','りょうしゅうしょ = ricevuta']
]
};
