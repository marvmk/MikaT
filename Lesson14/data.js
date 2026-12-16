window.LESSON={
no:14,
title:['〜てください','requests, right now','richieste, azioni in corso'],
labels:{'どうし':['verbs','verbi'],'めいし':['nouns','nomi'],'〜て ください':['please do','per favore, fai'],'〜て います':['doing now','sto facendo'],'〜ましょうか':['shall I …?','vuoi che …?'],'てけい':['て-form','forma in て']},
scene:A=>`<path fill="#f3e2c0" d="M0 0h1000v430H0z"/><path fill="#b98a5a" d="M0 190h1000v240H0z"/><path d="M60 20h220v130H60z" fill="#fff"/><path d="M72 32h92v106H72zM176 32h92v106h-92z" fill="#9db7c9"/><path d="M90 50l-10 26M130 44l-10 26M110 90l-10 26M200 54l-10 26M244 60l-10 26M216 100l-10 26" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${A.person(400,120,1.1,{top:'#2f7d5b',long:1,skin:'#ffe1cc',hair:'#b4602a'})}${A.person(620,120,1.1,{top:'#1b62a8',skin:'#a86a43',hair:'#1e1414'})}<g transform="translate(510 60)"><path d="M-50-40H50v56H8L-6 34v-18h-44z" fill="#fff"/><path d="M-30-22h60M-30-4h40" stroke="#d1495b" stroke-width="7" stroke-linecap="round"/></g><g transform="translate(800 90)"><path d="M0 40h130v90H0z" fill="#c0392b"/><path d="M40 40V18q0-10 25-10t25 10v22" fill="none" stroke="#7d2318" stroke-width="11"/><path d="M24 40h10v90H24zM96 40h10v90H96z" fill="#7d2318"/></g>`,
hero:{q:'{寒|さむ}いですね。 {窓|まど}を {閉|し}めましょうか。',a:[['お{願|ねが}いします','yes, please','sì, grazie','ええ、 {閉|し}めて ください。'],['だいじょうぶです','no, it’s fine','no, va bene così','いいえ、 だいじょうぶです。']]},
words:{
'どうし':[['💡🔛','つけます','turn on','accendere'],['💡📴','けします','turn off','spegnere'],['🚪🔓','あけます','open','aprire'],['🚪🔒','しめます','close, shut','chiudere'],['🏃‍♂️💨','いそぎます','hurry','affrettarsi'],['⏳🚶','まちます','wait','aspettare'],['🛑🚗','とめます','stop, park','fermare, parcheggiare'],['↪️🚗','まがります','turn [to the right]','girare [a destra]'],['👜🤝','もちます','hold, carry','tenere, portare'],['🧂🤲','とります','take, pass','prendere, passare'],['🤝✨','てつだいます','help','aiutare'],['📞🙋','よびます','call','chiamare'],['🗣️💬','{話|はな}します','speak, talk','parlare'],['👀📄','{見|み}せます','show','mostrare'],['📍🗣️','おしえます','tell [an address]','dire [un indirizzo]'],['🎬🏁','はじめます','start, begin','iniziare'],['🌧️🌂','ふります','rain','piovere'],['📄📠','コピーします','copy','fotocopiare']],
'めいし':[['❄️📱','エアコン','air conditioner','aria condizionata'],['🛂','パスポート','passport','passaporto'],['🧂','しお','salt','sale'],['🍬','さとう','sugar','zucchero'],['🏷️👤','{名前|なまえ}','name','nome'],['🏠📍','じゅうしょ','address','indirizzo']]
},
pats:[
{h:'{て|て}けい（て-form）',m:['How to make the て-form.','Come si forma la forma in て.'],tbl:[['','〜ます','〜て'],['1','{書|か}きます ／ {急|いそ}ぎます','{書|か}＜いて＞ ／ {急|いそ}＜いで＞'],['1','{飲|の}みます ／ {呼|よ}びます','{飲|の}＜んで＞ ／ {呼|よ}＜んで＞'],['1','{待|ま}ちます ／ {取|と}ります','{待|ま}＜って＞ ／ {取|と}＜って＞'],['1','{話|はな}します ／ {行|い}きます','{話|はな}＜して＞ ／ {行|い}＜って＞'],['2','{食|た}べます ／ {見|み}ます','{食|た}べ＜て＞ ／ {見|み}＜て＞'],['3','{来|き}ます ／ します','{来|き}＜て＞ ／ し＜て＞']]},
{h:'〜て ください',x:['ここに {名前|なまえ}を {書|か}い＜て ください＞。','すみませんが、 {塩|しお}を {取|と}っ＜て ください＞。'],m:['A request, or an offer with どうぞ. すみませんが makes it softer.','Una richiesta, o un’offerta con どうぞ. すみませんが la rende più gentile.'],pic:'<span>📝</span><span>🙏</span>'},
{h:'〜て います',x:['{今|いま} {雨|あめ}が {降|ふ}っ＜て います＞。'],m:['Something is happening right now.','Qualcosa sta succedendo in questo momento.'],pic:'<span>🌧️</span><span>☂️</span>'},
{h:'〜ましょうか',x:['{荷物|にもつ}を {持|も}ち＜ましょうか＞。','ええ、 お{願|ねが}いします。'],m:['Offer to help: “Shall I …?”','Offrire aiuto: “Vuoi che …?”'],pic:'<span>🧳</span><span>🤝</span>'}
],
pract:{
'てけい':[
{p:'{書|か}きます ➡️',a:'{名前|なまえ}を {書|か}いて ください。',e:'Please write your name.',i:'Scriva il nome, per favore.'},
{p:'{待|ま}ちます ➡️',a:'ちょっと {待|ま}って ください。',e:'Please wait a moment.',i:'Aspetti un momento, per favore.'},
{p:'{急|いそ}ぎます ➡️',a:'{時間|じかん}が ありませんから、 {急|いそ}いで ください。',e:'There’s no time, so please hurry.',i:'Non c’è tempo, faccia in fretta per favore.'}],
'〜て ください':[
{p:'🛂',a:'すみませんが、 パスポートを {見|み}せて ください。',e:'Excuse me, please show me your passport.',i:'Scusi, mi mostri il passaporto, per favore.'},
{p:'🪟',a:'{暑|あつ}いですから、 {窓|まど}を {開|あ}けて ください。',e:'It’s hot, so please open the window.',i:'Fa caldo, apra la finestra per favore.'},
{p:'🚕↪️',a:'*{信号|しんごう}を *{右|みぎ}へ ^{曲|ま}がって ください。',e:'Please turn right at the traffic light.',i:'Al semaforo giri a destra, per favore.'},
{p:'🍰',a:'どうぞ たくさん {食|た}べて ください。',e:'Please help yourself to plenty.',i:'Prego, mangi pure quanto vuole.'}],
'〜て います':[
{p:'🌧️',a:'{今|いま} {雨|あめ}が {降|ふ}って います。',e:'It is raining now.',i:'Adesso sta piovendo.'},
{p:'👶😴',a:'あかちゃんは {今|いま} {寝|ね}て います。',e:'The baby is sleeping now.',i:'Adesso il bambino sta dormendo.',alt:['{今|いま} あかちゃんは {寝|ね}て います。']},
{p:'🧍📞❓',a:'ミラーさんは {今|いま} {何|なに}を して いますか。',r:'{電話|でんわ}を かけて います。',e:'What is Mr. Miller doing now?',i:'Che cosa sta facendo adesso il signor Miller?',alt:['{今|いま} ミラーさんは {何|なに}を して いますか。']}],
'〜ましょうか':[
{p:'🧳',a:'{荷物|にもつ}を {持|も}ちましょうか。',r:'ええ、 お{願|ねが}いします。',e:'Shall I carry your bags?',i:'Vuole che porti i bagagli?'},
{p:'🚕📞',a:'*{今|いま} *タクシーを ^{呼|よ}びましょうか。',r:'すみません。 お{願|ねが}いします。',e:'Shall I call a taxi now?',i:'Vuole che chiami un taxi adesso?'},
{p:'💡',a:'{暗|くら}いですね。 {電気|でんき}を つけましょうか。',e:'It’s dark. Shall I turn on the light?',i:'È buio. Vuole che accenda la luce?'}]
},
talk:[
['{今|いま} {何|なに}を して いますか。','{日本語|にほんご}を {勉強|べんきょう}して います。','What are you doing now?','Che cosa stai facendo adesso?'],
['ご{家族|かぞく}は {今|いま} {何|なに}を して いますか。','〜て います。','What is your family doing now?','Che cosa sta facendo la tua famiglia adesso?'],
['（🥵）{窓|まど}を {開|あ}けましょうか。','ええ、 お{願|ねが}いします。 ／ いいえ、 だいじょうぶです。','Shall I open the window?','Vuoi che apra la finestra?'],
['{友|とも}だちに 「〜て ください」を みっつ {言|い}って ください。','{見|み}せて ください。 ／ {待|ま}って ください。 ／ {教|おし}えて ください。','Give your partner three requests.','Fai tre richieste al tuo compagno.'],
['あなたの {電話番号|でんわばんごう}を {教|おし}えて ください。','〜です。','Please tell me your phone number. (You can make one up.)','Dimmi il tuo numero di telefono. (Puoi inventarlo.)']
],
quiz:[
['かきます → ＿',['かいて','かって','かきて'],'き → いて','き → いて'],
['のみます → ＿',['のんで','のみて','のって'],'み → んで','み → んで'],
['まちます → ＿',['まって','まちて','まんで'],'ち → って','ち → って'],
['いきます → ＿',['いって','いいて','いきて'],'いきます is special: いって','いきます è un’eccezione: いって'],
['たべます → ＿',['たべて','たべって','たべんで'],'Group 2: drop ます, add て','Gruppo 2: si toglie ます e si aggiunge て'],
['ちょっと まって ＿。',['ください','います','ましょう'],'〜て ください = please …','〜て ください = per favore …'],
['{今|いま} {雨|あめ}が ふって ＿。',['います','ください','ましょうか'],'〜て います = is …ing','〜て います = sta …'],
['{荷物|にもつ}が {多|おお}いですね。 ＿。',['もちましょうか','もって ください','もって います'],'Offer help: 〜ましょうか','Offrire aiuto: 〜ましょうか'],
['さむいですから、 まどを ＿ ください。',['しめて','あけて','けして'],'しめます = close','しめます = chiudere'],
['くらいですから、 {電気|でんき}を ＿ ください。',['つけて','けして','とめて'],'つけます = turn on','つけます = accendere'],
['{時間|じかん}が ありませんから、 ＿ ください。',['いそいで','まって','やすんで'],'いそぎます = hurry','いそぎます = affrettarsi'],
['🧂 すみません、 ＿を とって ください。',['しお','さとう','{水|みず}'],'しお = salt','しお = sale']
]
};
