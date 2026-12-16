window.LESSON={
no:3,
title:['どこ・いくら','places and prices','luoghi e prezzi'],
labels:{'へや':['rooms','stanze'],'たてもの':['buildings','edifici'],'かいもの':['shopping','acquisti'],'どこ':['where','dove'],'どちら・どこの':['where from, whose make','di dove'],'いくら':['how much','quanto costa']},
scene:()=>`<path fill="#9ad1d4" d="M0 0h1000v430H0z"/><path fill="#5b7f95" d="M0 380h1000v50H0z"/><path fill="#fff6e3" d="M180 30h640v350H180z"/><path fill="#d1495b" d="M165 12h670v26H165z"/><path d="M180 140h640v10H180zM180 250h640v10H180z" fill="#d1495b"/><g transform="translate(220 58)"><path d="M0 12l24-12h22q8 12 16 0h22l24 12-14 24-12-6v46H24V30l-12 6z" fill="#1b62a8"/></g><g transform="translate(370 62)"><path d="M14 0h56l-10 30 16 44H8l16-44z" fill="#b3315f"/></g><g transform="translate(505 60)"><path d="M0 0h74v80H0z" fill="#2b2f45"/><path d="M4 4h31v72H4zM39 4h31v72H39z" fill="#c8d6e5"/><path d="M19 30l7-12 7 12zM43 44l7 12 7-12z" fill="#2b2f45"/></g><g transform="translate(635 66)"><path d="M0 46q0-30 18-40l12 18q24 8 44 12 12 4 12 24H0z" fill="#8a4f2d"/><path d="M0 60h86v10H0z" fill="#3b2314"/></g><g transform="translate(225 166)"><circle cx="38" cy="38" r="34" fill="#fff" stroke="#2b2f45" stroke-width="7"/><path d="M38 18v20l15 10" fill="none" stroke="#2b2f45" stroke-width="6" stroke-linecap="round"/></g><g transform="translate(360 160)"><path d="M10 0h46q4 40-14 50v24h14v8H10v-8h14V50Q6 40 10 0z" fill="#fff" stroke="#b3315f" stroke-width="4"/><path d="M13 20h40q-2 24-14 28H27Q15 44 13 20z" fill="#b3315f"/></g><path d="M30 180h110v200H30zM870 110h110v270H870z" fill="#f7b538"/><g fill="#5b7f95"><path d="M46 200h30v34H46zM92 200h30v34H92zM46 256h30v34H46zM92 256h30v34H92zM888 132h30v34h-30zM934 132h30v34h-30zM888 190h30v34h-30zM934 190h30v34h-30zM888 248h30v34h-30zM934 248h30v34h-30z"/></g>`,
hero:{q:'すみません、 おてあらいは どこですか。',a:[['ここ','here','qui','ここです。'],['あそこ','over there','laggiù','あそこです。']]},
words:{
'へや':[['🏫','{教室|きょうしつ}','classroom','aula'],['🍴','{食堂|しょくどう}','dining hall, canteen','mensa'],['🗂️','{事務所|じむしょ}','office','ufficio'],['👥','{会議室|かいぎしつ}','meeting room','sala riunioni'],['🛎️','{受付|うけつけ}','reception','reception'],['🛋️','ロビー','lobby','atrio'],['🛏️','{部屋|へや}','room','stanza'],['🚻','トイレ ／ おてあらい','toilet','bagno']],
'たてもの':[['🪜','{階段|かいだん}','stairs','scale'],['🛗','エレベーター','elevator','ascensore'],['↗️','エスカレーター','escalator','scala mobile'],['🌍','{国|くに}','country','paese'],['🏢','{会社|かいしゃ}','company','azienda'],['🏠','うち','house, home','casa']],
'かいもの':[['☎️','{電話|でんわ}','telephone','telefono'],['👞','くつ','shoes','scarpe'],['👔','ネクタイ','necktie','cravatta'],['🍷','ワイン','wine','vino'],['🚬','たばこ','cigarettes','sigarette'],['🛍️','{売り場|うりば}','counter, department','reparto'],['💴','いくら','how much','quanto costa']]
},
pats:[
{h:'ここ・そこ・あそこ',x:['{受付|うけつけ}は ＜ここ＞です。','エレベーターは ＜あそこ＞です。'],m:['ここ is near me, そこ is near you, あそこ is far from us both. Politely: こちら, そちら, あちら.','ここ è vicino a me, そこ vicino a te, あそこ lontano da entrambi. Forma cortese: こちら, そちら, あちら.'],pic:'<span>👇</span><span>🛗</span>'},
{h:'〜は どこですか',x:['ミラーさんは ＜どこ＞ですか。','{会議室|かいぎしつ}です。'],m:['Where is …? It works for people, things and places.','Dov’è …? Vale per persone, cose e luoghi.'],pic:'<span>🧍</span><span>❓</span>'},
{h:'お{国|くに}は どちらですか',x:['お{国|くに}は ＜どちら＞ですか。','イタリアです。'],m:['どちら is the polite word for “where”. Use it for someone’s country or company.','どちら è la forma cortese di “dove”. Si usa per il paese o l’azienda di qualcuno.'],pic:'<span>🌍</span><span>🇮🇹</span>'},
{h:'どこの 〜',x:['これは ＜どこの＞ くつですか。','イタリア＜の＞ くつです。'],m:['Where was it made? (country or maker)','Dove è stato fatto? (paese o marca)'],pic:'<span>👞</span><span>🇮🇹</span>'},
{h:'いくらですか',x:['この ワインは ＜いくら＞ですか。','2,000{円|えん}です。 ／ じゃ、 これを ＜ください＞。'],m:['Ask the price, then buy it with 〜を ください.','Chiedi il prezzo e poi compra con 〜を ください.'],pic:'<span>🍷</span><span>💴</span>'},
{h:'かず',m:['Watch the sounds that change.','Attenzione ai suoni che cambiano.'],tbl:[['','','',''],['100','ひゃく','1,000','せん'],['300','＜さんびゃく＞','3,000','＜さんぜん＞'],['600','＜ろっぴゃく＞','8,000','＜はっせん＞'],['800','＜はっぴゃく＞','10,000','＜いちまん＞']]},
{h:'〜かい（floor, piano）',m:['Floors of a building.','I piani di un edificio.'],tbl:[['','','',''],['1','＜いっかい＞','4','よんかい'],['2','にかい','5','ごかい'],['3','＜さんがい＞','？','なんがい']]}
],
pract:{
'どこ':[
{p:'🚻❓',a:'おてあらいは どこですか。',r:'ここです。',e:'Where is the toilet?',i:'Dov’è il bagno?'},
{p:'🧍❓👥',a:'ミラーさんは どこですか。',r:'{会議室|かいぎしつ}です。',e:'Where is Mr. Miller?',i:'Dov’è il signor Miller?'},
{p:'🛗👀',a:'エレベーターは あそこです。',e:'The elevator is over there.',i:'L’ascensore è laggiù.'},
{p:'🛎️👉',a:'{受付|うけつけ}は そこです。',e:'The reception is there (near you).',i:'La reception è lì (vicino a te).'}],
'どちら・どこの':[
{p:'🌍❓',a:'お{国|くに}は どちらですか。',r:'イタリアです。',e:'Where are you from?',i:'Di che paese è?'},
{p:'🏢❓',a:'{会社|かいしゃ}は どちらですか。',r:'IMCです。',e:'Which company do you work for?',i:'Per quale azienda lavora?'},
{p:'💻🇯🇵',a:'これは {日本|にほん}の コンピューターです。',e:'This is a Japanese computer.',i:'Questo è un computer giapponese.'},
{p:'👞❓',a:'これは どこの くつですか。',r:'イタリアの くつです。',e:'Where are these shoes from?',i:'Di dove sono queste scarpe?'}],
'いくら':[
{p:'🍷💴❓',a:'この ワインは いくらですか。',r:'{2,000円|にせんえん}です。',e:'How much is this wine?',i:'Quanto costa questo vino?'},
{p:'⌚ 15,000{円|えん}',a:'その {時計|とけい}は {15,000円|いちまんごせんえん}です。',e:'That watch is 15,000 yen.',i:'Quell’orologio costa 15.000 yen.'},
{p:'🛍️✅',a:'じゃ、 これを ください。',e:'Then I’ll take this, please.',i:'Allora prendo questo, per favore.'},
{p:'👞 2F',a:'くつの {売り場|うりば}は {2|に}かいです。',e:'The shoe department is on the second floor.',i:'Il reparto scarpe è al piano 2.'},
{p:'🍷❓',a:'ワインの {売り場|うりば}は なんがいですか。',r:'{3|さん}がいです。',e:'What floor is the wine department on?',i:'A che piano è il reparto vini?'}]
},
talk:[
['お{国|くに}は どちらですか。','〜です。','Where are you from?','Di che paese sei?'],
['うちは どこですか。','〜です。','Where is your home?','Dov’è casa tua?'],
['その くつは どこの くつですか。','〜の くつです。','Where are those shoes from?','Di dove sono quelle scarpe?'],
['{日本|にほん}の コーヒーは いくらですか。','〜{円|えん}です。','How much is a coffee in Japan?','Quanto costa un caffè in Giappone?'],
['すみません、 トイレは どこですか。','あそこです。 ／ {2|に}かいです。','Excuse me, where is the toilet?','Scusi, dov’è il bagno?']
],
quiz:[
['「おてあらいは ＿ですか。」「あそこです。」',['どこ','いくら','だれ'],'どこ = where','どこ = dove'],
['「この くつは ＿ですか。」「5,000{円|えん}です。」',['いくら','どこ','なんがい'],'いくら = how much','いくら = quanto costa'],
['「お{国|くに}は ＿ですか。」「イタリアです。」',['どちら','いくら','なんさい'],'どちら is the polite “where”.','どちら è il “dove” cortese.'],
['「これは ＿の ワインですか。」「イタリアの ワインです。」',['どこ','だれ','いくら'],'どこの = from which country','どこの = di quale paese'],
['じゃ、 これ＿ ください。',['を','は','の'],'〜を ください = please give me …','〜を ください = vorrei …'],
['「くつの {売り場|うりば}は ＿ですか。」「{3|さん}がいです。」',['なんがい','なんさい','いくら'],'なんがい = which floor','なんがい = a che piano'],
['👀🛗 エレベーターは ＿です。',['あそこ','ここ','だれ'],'あそこ = over there, far from us both','あそこ = laggiù, lontano da entrambi'],
['300 = ＿',['さんびゃく','さんひゃく','さんぴゃく'],'300 is さんびゃく.','300 si dice さんびゃく.'],
['8,000 = ＿',['はっせん','はちぜん','はっぜん'],'8,000 is はっせん.','8.000 si dice はっせん.'],
['10,000{円|えん} = ＿',['いちまんえん','じゅうせんえん','まんえん'],'10,000 is いちまん.','10.000 si dice いちまん.'],
['🍴 ここは ＿です。',['{食堂|しょくどう}','{受付|うけつけ}','{階段|かいだん}'],'しょくどう = dining hall','しょくどう = mensa'],
['🛗 これは ＿です。',['エレベーター','エスカレーター','{階段|かいだん}'],'エレベーター = elevator','エレベーター = ascensore']
]
};
