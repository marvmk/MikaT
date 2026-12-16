window.LESSON={
no:4,
title:['じかん・まいにち','time and daily life','orari e giornata'],
labels:{'どうし':['verbs','verbi'],'ばしょ・じかん':['places, times of day','luoghi, parti del giorno'],'〜ようび':['days of the week','giorni della settimana'],'きょう・あした':['days, weeks, years','giorni, settimane, anni'],'なんじ':['telling the time','l’ora'],'〜ます':['daily routine','routine'],'〜ました':['past','passato'],'〜から 〜まで':['from … to …','da … a …'],'いま・あした':['now, tomorrow','ora, domani'],'きのう':['yesterday','ieri']},
scene:()=>`<path fill="#ffcf5c" d="M0 0h500v430H0z"/><path fill="#2a2f6b" d="M500 0h500v430H500z"/><circle cx="170" cy="120" r="54" fill="#ff7b3a"/><g stroke="#ff7b3a" stroke-width="12" stroke-linecap="round"><path d="M170 40V20M90 120H70M250 120h20M113 63L99 49M227 63l14-14M113 177l-14 14M227 177l14 14"/></g><path d="M845 70a62 62 0 1 0 40 108 50 50 0 1 1-40-108z" fill="#fff1b8"/><g fill="#fff1b8"><circle cx="730" cy="60" r="5"/><circle cx="930" cy="90" r="5"/><circle cx="700" cy="180" r="4"/><circle cx="960" cy="230" r="5"/><circle cx="770" cy="240" r="4"/></g><path d="M0 330q130-70 260-20t240-10v130H0z" fill="#e9a13b"/><path d="M500 300q120-50 250 0t250-10v140H500z" fill="#1c2048"/><path d="M60 250h90v90H60z" fill="#fff6e3"/><path d="M48 254l57-46 57 46z" fill="#d1495b"/><path d="M850 230h90v90h-90z" fill="#3b4190"/><path d="M838 234l57-46 57 46z" fill="#6b3fa0"/><path d="M876 256h38v34h-38z" fill="#ffd166"/><circle cx="500" cy="122" r="104" fill="#1c2340"/><circle cx="500" cy="122" r="92" fill="#fff"/><g stroke="#1c2340" stroke-width="7" stroke-linecap="round"><path d="M500 42v14M500 188v14M420 122h14M566 122h14"/><path d="M500 122V66M500 122l-34 34" stroke-width="10"/></g><circle cx="500" cy="122" r="8" fill="#d1495b"/>`,
hero:{q:'まいにち {何時|なんじ}に おきますか。',a:[['{6時|ろくじ}','6:00','alle 6','{6時|ろくじ}に おきます。'],['{10時|じゅうじ}','10:00','alle 10','{10時|じゅうじ}に おきます。']]},
words:{
'どうし':[['🌅','{起|お}きます','get up','alzarsi'],['😴','{寝|ね}ます','go to bed, sleep','andare a letto, dormire'],['🏢','{働|はたら}きます','work','lavorare'],['🛋️','{休|やす}みます','rest, take time off','riposare'],['✍️','{勉強|べんきょう}します','study','studiare'],['🏁','{終|お}わります','finish','finire']],
'ばしょ・じかん':[['🏬','デパート','department store','grande magazzino'],['🏦','{銀行|ぎんこう}','bank','banca'],['📮','{郵便局|ゆうびんきょく}','post office','ufficio postale'],['📚','{図書館|としょかん}','library','biblioteca'],['🖼️','{美術館|びじゅつかん}','art museum','museo d’arte'],['🌄','{朝|あさ}','morning','mattina'],['☀️','{昼|ひる}','daytime, noon','mezzogiorno, giorno'],['🌃','{晩|ばん}','evening, night','sera']],
'〜ようび':[['🌙','{月|げつ}ようび','Monday','lunedì'],['🔥','{火|か}ようび','Tuesday','martedì'],['💧','{水|すい}ようび','Wednesday','mercoledì'],['🌳','{木|もく}ようび','Thursday','giovedì'],['🪙','{金|きん}ようび','Friday','venerdì'],['🪴','{土|ど}ようび','Saturday','sabato'],['🌞','{日|にち}ようび','Sunday','domenica']],
'きょう・あした':[['⏪','おととい','the day before yesterday','l’altro ieri'],['◀️','きのう','yesterday','ieri'],['📍','{今日|きょう}','today','oggi'],['▶️','あした','tomorrow','domani'],['⏩','あさって','the day after tomorrow','dopodomani'],['◀️','{先週|せんしゅう}','last week','la settimana scorsa'],['📍','{今週|こんしゅう}','this week','questa settimana'],['▶️','{来週|らいしゅう}','next week','la settimana prossima'],['⏩','さらいしゅう','the week after next','fra due settimane'],['◀️','{先月|せんげつ}','last month','il mese scorso'],['📍','{今月|こんげつ}','this month','questo mese'],['▶️','{来月|らいげつ}','next month','il mese prossimo'],['⏩','さらいげつ','the month after next','fra due mesi'],['◀️','きょねん','last year','l’anno scorso'],['📍','ことし','this year','quest’anno'],['▶️','{来年|らいねん}','next year','l’anno prossimo'],['⏩','さらいねん','the year after next','fra due anni']]
},
pats:[
{h:'{何時|なんじ}ですか',x:['{今|いま} ＜{何時|なんじ}＞ですか。','{9時|くじ} {15分|じゅうごふん}です。 ／ {7時|しちじ} {半|はん}です。'],m:['半 means half past. 4, 7 and 9 have special readings.','半 significa “e mezza”. 4, 7 e 9 hanno letture particolari.'],tbl:[['','','',''],['4:00','＜よじ＞','5','ごふん'],['7:00','＜しちじ＞','10','＜じゅっぷん＞'],['9:00','＜くじ＞','30','さんじゅっぷん ／ はん']]},
{h:'〜ます',m:['Verbs. Use 〜ます for habits and the future, 〜ました for the past.','I verbi. 〜ます per le abitudini e il futuro, 〜ました per il passato.'],tbl:[['','はい','いいえ'],['いま・あした','おき＜ます＞','おき＜ません＞'],['きのう','おき＜ました＞','おき＜ませんでした＞']]},
{h:'〜に',x:['{6時|ろくじ}＜に＞ おきます。','{日|にち}ようび＜に＞ {休|やす}みます。'],m:['に marks the time. Do not use it with きょう, あした, きのう, まいにち, あさ or ばん.','に indica il momento. Non si usa con きょう, あした, きのう, まいにち, あさ o ばん.'],pic:'<span>⏰</span><span>🌅</span>'},
{h:'〜から 〜まで',x:['{9時|くじ}＜から＞ {5時|ごじ}＜まで＞ {働|はたら}きます。','{銀行|ぎんこう}は {9時|くじ}＜から＞ {3時|さんじ}＜まで＞です。'],m:['From … to …. It works for times, days and places.','Da … a …. Vale per orari, giorni e luoghi.'],pic:'<span>9:00</span><span>🏢</span>'}
],
pract:{
'なんじ':[
{p:'⏰ 9:15',a:'{今|いま} {何時|なんじ}ですか。',r:'{9時|くじ} {15分|じゅうごふん}です。',e:'What time is it now?',i:'Che ore sono adesso?'},
{p:'📅',a:'{今日|きょう}は {何|なん}ようびですか。',r:'{金|きん}ようびです。',e:'What day is it today?',i:'Che giorno è oggi?'},
{p:'🇮🇹 4:00 AM',a:'イタリアは {今|いま} ごぜん {4時|よじ}です。',e:'It is 4 a.m. in Italy now.',i:'In Italia adesso sono le 4 del mattino.',alt:['{今|いま} イタリアは ごぜん {4時|よじ}です。']},
{p:'⏰ 7:30',a:'{今|いま} {7時|しちじ} {半|はん}です。',e:'It is half past seven now.',i:'Adesso sono le sette e mezza.'}],
'〜ます':[
{p:'🌅 6:00',a:'*まいにち *{6時|ろくじ}に ^おきます。',e:'I get up at six every day.',i:'Mi alzo alle sei tutti i giorni.'},
{p:'😴 11:00',a:'*わたしは *{11時|じゅういちじ}に ^{寝|ね}ます。',e:'I go to bed at eleven.',i:'Vado a letto alle undici.'},
{p:'🌃✍️',a:'*わたしは *{晩|ばん} ^{勉強|べんきょう}します。',e:'I study in the evening.',i:'Studio la sera.'},
{p:'🌞🛋️',a:'*わたしは *{日|にち}ようびに ^{休|やす}みます。',e:'I rest on Sundays.',i:'La domenica riposo.'}],
'〜ました':[
{p:'◀️🏢',a:'*わたしは *きのう ^{働|はたら}きました。',e:'I worked yesterday.',i:'Ieri ho lavorato.'},
{p:'◀️✍️❌',a:'*わたしは *きのう ^{勉強|べんきょう}しませんでした。',e:'I didn’t study yesterday.',i:'Ieri non ho studiato.'},
{p:'◀️😴❓',a:'*きのうの {晩|ばん} *{何時|なんじ}に ^{寝|ね}ましたか。',r:'{12時|じゅうにじ}に {寝|ね}ました。',e:'What time did you go to bed last night?',i:'A che ora sei andato a letto ieri sera?'}],
'〜から 〜まで':[
{p:'🏢 9:00→5:00',a:'*{9時|くじ}から *{5時|ごじ}まで ^{働|はたら}きます。',e:'I work from nine to five.',i:'Lavoro dalle nove alle cinque.'},
{p:'🏦 9:00→3:00',a:'{銀行|ぎんこう}は {9時|くじ}から {3時|さんじ}までです。',e:'The bank is open from nine to three.',i:'La banca è aperta dalle nove alle tre.'},
{p:'🛋️ {土|ど}→{日|にち}',a:'*{土|ど}ようびから *{日|にち}ようびまで ^{休|やす}みます。',e:'I rest from Saturday to Sunday.',i:'Riposo dal sabato alla domenica.'}]
},
talk:[
['{今|いま} {何時|なんじ}ですか。','〜{時|じ} 〜{分|ふん}です。','What time is it now?','Che ore sono?'],
['まいにち {何時|なんじ}に おきますか。','〜{時|じ}に おきます。','What time do you get up every day?','A che ora ti alzi ogni giorno?'],
['きのうの {晩|ばん} {勉強|べんきょう}しましたか。','はい、 しました。 ／ いいえ、 しませんでした。','Did you study last night?','Ieri sera hai studiato?'],
['{何時|なんじ}から {何時|なんじ}まで {働|はたら}きますか。','〜{時|じ}から 〜{時|じ}まで {働|はたら}きます。','What hours do you work?','Da che ora a che ora lavori?'],
['{休|やす}みは {何|なん}ようびですか。','〜ようびと 〜ようびです。','Which days are you off?','In quali giorni riposi?']
],
quiz:[
['まいにち {6時|ろくじ}＿ おきます。',['に','を','の'],'に marks the time.','に indica l’ora.'],
['{9時|くじ}＿ {5時|ごじ}まで {働|はたら}きます。',['から','に','と'],'から … まで = from … to …','から … まで = da … a …'],
['きのう {勉強|べんきょう}＿。',['しました','します','しません'],'きのう needs the past: 〜ました','Con きのう si usa il passato: 〜ました'],
['あした {働|はたら}き＿。',['ません','ました','ませんでした'],'あした is not past: 〜ます / 〜ません','あした non è passato: 〜ます / 〜ません'],
['「きのうの {晩|ばん} {勉強|べんきょう}しましたか。」「いいえ、 ＿。」',['しませんでした','しました','します'],'Past negative: 〜ませんでした','Passato negativo: 〜ませんでした'],
['「{今日|きょう}は ＿ですか。」「{金|きん}ようびです。」',['{何|なん}ようび','{何時|なんじ}','どこ'],'何ようび = what day','何ようび = che giorno'],
['4:00 = ＿',['よじ','しじ','よんじ'],'4:00 is よじ.','Le 4 si dice よじ.'],
['9:00 = ＿',['くじ','きゅうじ','ここのじ'],'9:00 is くじ.','Le 9 si dice くじ.'],
['7:30 = しちじ ＿',['はん','ごふん','まえ'],'はん = half past','はん = e mezza'],
['{月|げつ}ようび → ＿ → {水|すい}ようび',['{火|か}ようび','{木|もく}ようび','{土|ど}ようび'],'Tuesday comes between Monday and Wednesday.','Fra lunedì e mercoledì c’è martedì.'],
['きのう → {今日|きょう} → ＿',['あした','おととい','{先週|せんしゅう}'],'あした = tomorrow','あした = domani'],
['📚 ここは ＿です。',['{図書館|としょかん}','{銀行|ぎんこう}','{郵便局|ゆうびんきょく}'],'としょかん = library','としょかん = biblioteca']
]
};
