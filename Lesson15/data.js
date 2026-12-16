window.LESSON={
no:15,
title:['〜てもいいですか','permission, rules','permessi e divieti'],
labels:{'どうし':['verbs','verbi'],'めいし':['nouns','nomi'],'ばしょ':['places, people','luoghi, persone'],'〜ても いいですか':['may I …?','posso …?'],'〜ては いけません':['must not','non si può'],'〜て います':['states','stati']},
scene:()=>`<path fill="#f1e6d0" d="M0 0h1000v430H0z"/><path fill="#7c5a48" d="M0 200h1000v230H0z"/><path fill="#5f4436" d="M0 192h1000v12H0z"/><g transform="translate(240 18)"><path d="M0 0h150v160H0z" fill="#8a5a36"/><path d="M12 12h126v136H12z" fill="#bfe0f7"/><path d="M12 148v-40l36-34 30 28 24-20 36 34v32z" fill="#7fb069"/></g><g transform="translate(500 90)"><circle r="72" fill="#fff" stroke="#d1495b" stroke-width="14"/><path d="M-36-12h18l8-12h22l8 12h16v42h-72z" fill="#1c2340"/><circle cy="8" r="13" fill="#fff"/><circle cy="8" r="6" fill="#1c2340"/><path d="M-50-50L50 50" stroke="#d1495b" stroke-width="14"/></g><g transform="translate(690 90)"><circle r="72" fill="#fff" stroke="#2f7d5b" stroke-width="14"/><path d="M-26-30v34h44v36M-26 4v36" fill="none" stroke="#1c2340" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(60 60)"><path d="M20 130h60v14H20zM44 90h12v42H44z" fill="#5f4436"/><path d="M0 0q50-24 100 0L86 92H14z" fill="#c98f4e"/><path d="M0 0q50 22 100 0-50-24-100 0z" fill="#e0b070"/></g><g transform="translate(850 40)"><path d="M0 60h100v92H0z" fill="#ece3f4"/><path d="M10 20h80v40H10z" fill="#c9b6dc"/><path d="M50-6l34 26H16z" fill="#9d7fbe"/><path d="M38 100h24v52H38z" fill="#9d7fbe"/></g>`,
hero:{q:'ここで {写真|しゃしん}を とっても いいですか。',a:[['はい','yes','sì','ええ、 いいですよ。 どうぞ。'],['いいえ','no','no','すみません。 ここでは ちょっと…。']]},
words:{
'どうし':[['🧍','たちます','stand up','alzarsi / stare in piedi'],['🪑','すわります','sit down','sedersi'],['🖊️','つかいます','use','usare'],['📦','おきます','put / place','mettere / appoggiare'],['🛠️','つくります','make / produce','fare / produrre'],['💰','うります','sell','vendere'],['💡','しります','know / get to know','sapere / conoscere'],['🏠','すみます','live / reside','abitare / vivere'],['🧪','けんきゅうします','do research','fare ricerca'],['💭','おもい{出|だ}します','remember / recollect','ricordare / venire in mente']],
'めいし':[['📄','しりょう','materials / data','materiali / dati'],['📖','カタログ','catalog','catalogo'],['🕒','じこくひょう','timetable','orario'],['👕','ふく','clothes','vestiti'],['📦✨','せいひん','products','prodotti'],['💻','ソフト','software','software']],
'ばしょ':[['🏫','こうこう','high school','scuola superiore / liceo'],['🦷','はいしゃ','dentist','dentista'],['💈','とこや','barber / barbershop','barbiere']]
},
pats:[
{h:'〜ても いいですか',x:['{写真|しゃしん}を とっ＜ても いいですか＞。','ええ、 いいですよ。 ／ すみません。 ちょっと…。'],m:['May I …? て-form + も いいですか.','Posso …? Forma in て + も いいですか.'],pic:'<span>📷</span><span>🙋</span>'},
{h:'〜ては いけません',x:['ここで たばこを すっ＜ては いけません＞。'],m:['Must not. は is read “wa”.','Non si può. は si legge “wa”.'],pic:'<span>🚬</span><span>🚫</span>'},
{h:'〜て います（じょうたい）',x:['わたしは {大阪|おおさか}に {住|す}ん＜で います＞。','ミラーさんは {結婚|けっこん}し＜て います＞。'],m:['A state that continues: live, be married, have, know.','Uno stato che continua: abitare, essere sposato, possedere, sapere.'],pic:'<span>🏠</span><span>💍</span>'},
{h:'{知|し}って います ／ {知|し}りません',x:['{市役所|しやくしょ}の {電話番号|でんわばんごう}を ＜{知|し}って いますか＞。','はい、 ＜{知|し}って います＞。 ／ いいえ、 ＜{知|し}りません＞。'],m:['Know: しって います. Don’t know: しりません (not しって いません).','Sapere: しって います. Non sapere: しりません (non しって いません).'],pic:'<span>📞</span><span>💡</span>'},
{h:'〜て います（しごと）',x:['IMCは コンピューターソフトを {作|つく}っ＜て います＞。','{妹|いもうと}は {大学|だいがく}で {勉強|べんきょう}し＜て います＞。'],m:['What someone does regularly: job, study, business.','Ciò che si fa abitualmente: lavoro, studio, attività.'],pic:'<span>🏢</span><span>💻</span>'}
],
pract:{
'〜ても いいですか':[
{p:'📷❓',a:'*ここで *{写真|しゃしん}を ^とっても いいですか。',r:'ええ、 いいですよ。',e:'May I take a photo here?',i:'Posso fare una foto qui?'},
{p:'📖❓',a:'この {本|ほん}を {借|か}りても いいですか。',r:'すみません。 {今|いま} {使|つか}って います。',e:'May I borrow this book?',i:'Posso prendere in prestito questo libro?'},
{p:'🪑❓',a:'ここに {座|すわ}っても いいですか。',r:'ええ、 どうぞ。',e:'May I sit here?',i:'Posso sedermi qui?'},
{p:'🗒️❓',a:'この カタログを もらっても いいですか。',r:'ええ、 どうぞ。',e:'May I have this catalog?',i:'Posso prendere questo catalogo?'}],
'〜ては いけません':[
{p:'📷🚫',a:'*ここで *{写真|しゃしん}を ^とっては いけません。',e:'You must not take photos here.',i:'Qui non si possono fare foto.'},
{p:'🚬🚫',a:'*ここで *たばこを ^すっては いけません。',e:'You must not smoke here.',i:'Qui non si può fumare.'},
{p:'🚗🚫',a:'*ここに *{車|くるま}を ^{止|と}めては いけません。',e:'You must not park here.',i:'Qui non si può parcheggiare.'},
{p:'🏊🚫',a:'この {川|かわ}で {泳|およ}いでは いけません。',e:'You must not swim in this river.',i:'In questo fiume non si può nuotare.'}],
'〜て います':[
{p:'🏠',a:'わたしは {大阪|おおさか}に {住|す}んで います。',e:'I live in Osaka.',i:'Abito a Osaka.'},
{p:'💍',a:'{姉|あね}は {結婚|けっこん}して います。',e:'My older sister is married.',i:'Mia sorella maggiore è sposata.'},
{p:'🚗🙌',a:'ミラーさんは {車|くるま}を {持|も}って います。',e:'Mr. Miller has a car.',i:'Il signor Miller ha una macchina.'},
{p:'📞❓',a:'サントスさんの {電話番号|でんわばんごう}を {知|し}って いますか。',r:'いいえ、 {知|し}りません。',e:'Do you know Mr. Santos’s phone number?',i:'Conosci il numero di telefono del signor Santos?'},
{p:'🏫💼',a:'{父|ちち}は {高校|こうこう}で {働|はたら}いて います。',e:'My father works at a high school.',i:'Mio padre lavora in un liceo.'}]
},
talk:[
['どこに {住|す}んで いますか。','〜に {住|す}んで います。','Where do you live?','Dove abiti?'],
['{車|くるま}を {持|も}って いますか。','はい、 {持|も}って います。 ／ いいえ、 {持|も}って いません。','Do you have a car?','Hai una macchina?'],
['{日本|にほん}の {歌|うた}を {知|し}って いますか。','はい、 {知|し}って います。 〜です。 ／ いいえ、 {知|し}りません。','Do you know any Japanese songs?','Conosci qualche canzone giapponese?'],
['{美術館|びじゅつかん}で {何|なに}を しては いけませんか。','〜ては いけません。','What must you not do in an art museum?','Che cosa non si può fare in un museo?'],
['{先生|せんせい}に 「〜ても いいですか」と {聞|き}いて ください。','トイレへ {行|い}っても いいですか。 ／ {辞書|じしょ}を {使|つか}っても いいですか。','Ask your teacher for permission.','Chiedi un permesso all’insegnante.']
],
quiz:[
['ここに すわって＿ いいですか。',['も','は','が'],'〜ても いいですか = may I?','〜ても いいですか = posso?'],
['ここで たばこを すって＿ いけません。',['は','も','を'],'〜ては いけません = must not','〜ては いけません = non si può'],
['{写真|しゃしん}を ＿も いいですか。',['とって','とりて','とんで'],'とります → とって','とります → とって'],
['わたしは {東京|とうきょう}に ＿。',['すんで います','すみます','すんで ください'],'Where you live: 〜に すんで います','Dove si abita: 〜に すんで います'],
['「{田中|たなか}さんを しって いますか。」「いいえ、 ＿。」',['しりません','しって いません','しって います'],'Negative is しりません.','Il negativo è しりません.'],
['{兄|あに}は {銀行|ぎんこう}で ＿。',['はたらいて います','はたらいても いいです','はたらいて ください'],'A job: 〜て います','Un lavoro: 〜て います'],
['「ここで {写真|しゃしん}を とっても いいですか。」「ええ、 ＿。」',['いいですよ','いけません','しりません'],'ええ、いいですよ = yes, go ahead','ええ、いいですよ = sì, certo'],
['🚭 ここで たばこを ＿。',['すっては いけません','すっても いいです','すって います'],'🚭 = no smoking','🚭 = vietato fumare'],
['{大阪|おおさか}＿ すんで います。',['に','で','を'],'〜に すんで います','〜に すんで います'],
['🦷 ＿へ {行|い}きます。',['はいしゃ','とこや','こうこう'],'はいしゃ = dentist','はいしゃ = dentista'],
['🚃 ＿を {見|み}ます。 {次|つぎ}の {電車|でんしゃ}は 9{時|じ}です。',['じこくひょう','カタログ','せいひん'],'じこくひょう = timetable','じこくひょう = orario']
]
};
