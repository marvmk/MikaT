window.LESSON={
no:10,
title:['あります・います','what is where','c’è, ci sono'],
labels:{'{人|ひと}・いきもの':['people, animals','persone, animali'],'もの':['things','cose'],'ばしょ':['places','luoghi'],'いち':['positions','posizioni'],'あります・います':['there is …','c’è …'],'どこに':['where is it?','dov’è?'],'うえ・した':['on, under, between','sopra, sotto, tra']},
scene:()=>`<path fill="#ffe5b4" d="M0 0h1000v430H0z"/><path fill="#c98b5a" d="M0 180h1000v250H0z"/><path fill="#8a5a36" d="M0 172h1000v10H0z"/><g transform="translate(300 8) scale(.78)"><path d="M0 0h240v150H0z" fill="#fff"/><path d="M12 12h102v126H12zM126 12h102v126H126z" fill="#8fd3f2"/><path d="M12 138v-40q50-40 102 0v40zM126 138v-34q50-20 102 6v28z" fill="#7fb069"/><circle cx="196" cy="42" r="15" fill="#fff3c4"/></g><g transform="translate(60 70) scale(.78)"><path d="M0 60h190v16H0zM10 76h14v130H10zM166 76h14v130h-14z" fill="#6b3f2a"/><path d="M44-6h100v62H44z" fill="#2b2f45"/><path d="M52 2h84v46H52z" fill="#8fd3f2"/><path d="M84 56h20v6H84z" fill="#2b2f45"/></g><g transform="translate(632 -6) scale(.76)"><path d="M10 0h14v110h84v-10h14v150h-14v-58H24v58H10z" fill="#1b62a8"/><path d="M4 110h124v18H4z" fill="#2c7cc9"/><g transform="translate(66 206)"><path d="M-34 44q-6-50 34-50t34 50z" fill="#f2a541"/><circle cy="-16" r="24" fill="#f2a541"/><path d="M-23-24l-1-24 18 12zM23-24l1-24-18 12z" fill="#f2a541"/><path d="M-12-18q4-6 8 0M4-18q4-6 8 0M-5-8q5 5 10 0" stroke="#1c2340" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M32 36q26 0 20-26" stroke="#f2a541" stroke-width="9" fill="none" stroke-linecap="round"/></g></g><g transform="translate(520 116)"><path d="M0 30h78v60H0z" fill="#e0a050"/><path d="M-6 18h90v18H-6z" fill="#c9792b"/></g>`,
hero:{q:'ねこは どこに いますか。',a:[['いすの した','under the chair','sotto la sedia','いすの したに います。'],['はこの なか','in the box','nella scatola','いいえ、 はこの {中|なか}に いません。']]},
words:{
'{人|ひと}・いきもの':[['🙋','います','be, there is (people, animals)','esserci (persone, animali)'],['👨','{男|おとこ}の {人|ひと}','man','uomo'],['👩','{女|おんな}の {人|ひと}','woman','donna'],['👦','{男|おとこ}の {子|こ}','boy','bambino'],['👧','{女|おんな}の {子|こ}','girl','bambina'],['🐶','{犬|いぬ}','dog','cane'],['🐱','{猫|ねこ}','cat','gatto']],
'もの':[['📍','あります','be, there is (things)','esserci (cose)'],['🌳','{木|き}','tree, wood','albero, legno'],['🔋','{電池|でんち}','battery','pila'],['📦','{箱|はこ}','box','scatola'],['🔘','スイッチ','switch','interruttore'],['🧊','{冷蔵庫|れいぞうこ}','refrigerator','frigorifero'],['🍽️','テーブル','table','tavolo'],['🛏️','ベッド','bed','letto'],['🗄️','{棚|たな}','shelf','scaffale'],['🚪','ドア','door','porta'],['🪟','{窓|まど}','window','finestra']],
'ばしょ':[['📮','ポスト','post box','cassetta delle lettere'],['🏢','ビル','building','edificio'],['🏞️','{公園|こうえん}','park','parco'],['☕','{喫茶店|きっさてん}','coffee shop','caffetteria, bar'],['📚','{本屋|ほんや}','bookstore','libreria'],['🚏','{乗|の}り{場|ば}','bus stop, taxi stand','fermata']],
'いち':[['⬆️','{上|うえ}','on, above','sopra'],['⬇️','{下|した}','under, below','sotto'],['⏩','{前|まえ}','in front','davanti'],['⏪','{後|うし}ろ','behind','dietro'],['👉','{右|みぎ}','right','destra'],['👈','{左|ひだり}','left','sinistra'],['📥','{中|なか}','in, inside','dentro'],['📤','{外|そと}','outside','fuori'],['👫','{隣|となり}','next to','accanto'],['📍','{近|ちか}く','near','vicino'],['↔️','{間|あいだ}','between','tra']]
},
pats:[
{h:'あります ／ います',x:['コンビニが ＜あります＞。','{猫|ねこ}が ＜います＞。'],m:['あります is for things and plants. います is for people and animals.','あります per cose e piante. います per persone e animali.'],pic:'<span>🏪</span><span>🐱</span>'},
{h:'〜に 〜が あります ／ います',x:['{部屋|へや}＜に＞ テレビ＜が＞ あります。','{公園|こうえん}＜に＞ {犬|いぬ}＜が＞ います。'],m:['There is … in …. に marks the place.','In … c’è …. に indica il luogo.'],pic:'<span>🏞️</span><span>🐶</span>'},
{h:'〜は 〜に あります ／ います',x:['{銀行|ぎんこう}＜は＞ どこ＜に＞ ありますか。','{駅|えき}の {前|まえ}＜に＞ あります。'],m:['Use this to say where something is.','Si usa per dire dove si trova qualcosa.'],pic:'<span>🏦</span><span>❓</span>'},
{h:'〜の {上|うえ} ／ {下|した} ／ {間|あいだ}',x:['{猫|ねこ}は いす＜の {下|した}＞に います。','{銀行|ぎんこう}＜と＞ {本屋|ほんや}＜の {間|あいだ}＞に あります。'],m:['Object + の + position. “Between A and B” is AとBの あいだ.','Oggetto + の + posizione. “Tra A e B” è AとBの あいだ.'],pic:'<span>🪑</span><span>🐱</span>'},
{h:'〜や 〜など',x:['{冷蔵庫|れいぞうこ}に ビール＜や＞ ジュース＜など＞が あります。'],m:['や gives a few examples. と lists everything.','や dà solo alcuni esempi. と elenca tutto.'],pic:'<span>🍺</span><span>🧃</span>'}
],
pract:{
'あります・います':[
{p:'🏢🏪',a:'*あそこに *コンビニが ^あります。',e:'There is a convenience store over there.',i:'Laggiù c’è un minimarket.'},
{p:'🌳🐱',a:'*{庭|にわ}に *{猫|ねこ}が ^います。',e:'There is a cat in the garden.',i:'In giardino c’è un gatto.'},
{p:'🏢❓',a:'*ビルに *{何|なに}が ^ありますか。',r:'ATMが あります。',e:'What is in the building?',i:'Che cosa c’è nell’edificio?'},
{p:'🚪🙅',a:'*{部屋|へや}に *だれも ^いません。',e:'There is no one in the room.',i:'Nella stanza non c’è nessuno.'},
{p:'🧊🍺🧃',a:'{冷蔵庫|れいぞうこ}に ビールや ジュースなどが あります。',e:'There are beer, juice and so on in the fridge.',i:'In frigo ci sono birra, succo e altro.'}],
'どこに':[
{p:'🏦👀',a:'{銀行|ぎんこう}は あそこに あります。',e:'The bank is over there.',i:'La banca è laggiù.'},
{p:'🧍❓',a:'ミラーさんは どこに いますか。',r:'{事務所|じむしょ}に います。',e:'Where is Mr. Miller?',i:'Dov’è il signor Miller?'},
{p:'📷📦',a:'{写真|しゃしん}は {箱|はこ}の {中|なか}に あります。',e:'The photo is in the box.',i:'La foto è dentro la scatola.'},
{p:'👨‍👩‍👧🇮🇹',a:'わたしの {家族|かぞく}は イタリアに います。',e:'My family is in Italy.',i:'La mia famiglia è in Italia.'}],
'うえ・した':[
{p:'🪑⬇️🐱',a:'{猫|ねこ}は いすの {下|した}に います。',e:'The cat is under the chair.',i:'Il gatto è sotto la sedia.'},
{p:'🗄️⬆️💻',a:'パソコンは {机|つくえ}の {上|うえ}に あります。',e:'The computer is on the desk.',i:'Il computer è sulla scrivania.'},
{p:'🏦🏪☕',a:'コンビニは {銀行|ぎんこう}と {喫茶店|きっさてん}の {間|あいだ}に あります。',e:'The convenience store is between the bank and the coffee shop.',i:'Il minimarket è tra la banca e il bar.'},
{p:'🏢🧍',a:'ビルの {前|まえ}に {男|おとこ}の {人|ひと}が います。',e:'There is a man in front of the building.',i:'Davanti all’edificio c’è un uomo.'},
{p:'🚉🏬',a:'{駅|えき}の {隣|となり}に デパートが あります。',e:'There is a department store next to the station.',i:'Accanto alla stazione c’è un grande magazzino.'}]
},
talk:[
['あなたの {部屋|へや}に {何|なに}が ありますか。','〜や 〜などが あります。','What is in your room?','Che cosa c’è nella tua stanza?'],
['うちの {近|ちか}くに {何|なに}が ありますか。','〜が あります。','What is there near your home?','Che cosa c’è vicino a casa tua?'],
['ご{家族|かぞく}は どこに いますか。','〜に います。','Where is your family?','Dov’è la tua famiglia?'],
['あなたの スマホは どこに ありますか。','〜の {上|うえ}に あります。 ／ 〜の {中|なか}に あります。','Where is your phone?','Dov’è il tuo telefono?'],
['うちに {犬|いぬ}や {猫|ねこ}が いますか。','はい、 〜が います。 ／ いいえ、 いません。','Do you have a dog or a cat at home?','Hai un cane o un gatto in casa?']
],
quiz:[
['{公園|こうえん}に {犬|いぬ}が ＿。',['います','あります','です'],'います for people and animals','います per persone e animali'],
['{机|つくえ}の {上|うえ}に {本|ほん}が ＿。',['あります','います','いきます'],'あります for things','あります per le cose'],
['{庭|にわ}に {木|き}が ＿。',['あります','います','きます'],'Plants take あります.','Con le piante si usa あります.'],
['{部屋|へや}＿ テレビが あります。',['に','で','を'],'に marks where something is.','に indica dove si trova qualcosa.'],
['「ミラーさんは ＿に いますか。」「ロビーに います。」',['どこ','だれ','{何|なに}'],'どこに = where','どこに = dove'],
['「あそこに ＿が いますか。」「サントスさんが います。」',['だれ','{何|なに}','どこ'],'だれが = who (people)','だれが = chi (persone)'],
['{部屋|へや}に だれ＿ いません。',['も','が','に'],'だれも + negative = no one','だれも + negativo = nessuno'],
['{銀行|ぎんこう}＿ {本屋|ほんや}の あいだに あります。',['と','や','に'],'AとBの あいだ = between A and B','AとBの あいだ = tra A e B'],
['{箱|はこ}に {手紙|てがみ}＿ {写真|しゃしん}などが あります。',['や','の','は'],'〜や 〜など = things like …','〜や 〜など = cose come …'],
['{上|うえ} ↔ ＿',['{下|した}','{右|みぎ}','{中|なか}'],'Opposites: above ↔ below','Contrari: sopra ↔ sotto'],
['{右|みぎ} ↔ ＿',['{左|ひだり}','{前|まえ}','{外|そと}'],'Opposites: right ↔ left','Contrari: destra ↔ sinistra'],
['🪑🐱 {猫|ねこ}は いすの ＿に います。 ⬆️',['{上|うえ}','{下|した}','{中|なか}'],'うえ = on','うえ = sopra'],
['🧊 ビールは ＿の {中|なか}に あります。',['れいぞうこ','ベッド','ポスト'],'れいぞうこ = refrigerator','れいぞうこ = frigorifero']
]
};
