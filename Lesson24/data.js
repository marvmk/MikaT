window.LESSON={
no:24,
title:['〜てくれます','kind actions','gesti gentili'],
labels:{'どうし':['verbs','verbi'],'めいし':['nouns','nomi'],'くれます':['give (to me)','dare (a me)'],'〜て くれます':['does it for me','lo fa per me'],'〜て もらいます':['I have it done','me lo faccio fare'],'〜て あげます':['I do it for someone','lo faccio per altri']},
scene:A=>`<path fill="#ffe3a3" d="M0 0h1000v430H0z"/><path fill="#e9a23b" d="M0 206h1000v224H0z"/><g fill="#fff" opacity=".6"><circle cx="120" cy="60" r="30"/><circle cx="160" cy="66" r="24"/><circle cx="84" cy="70" r="20"/><circle cx="880" cy="50" r="28"/><circle cx="918" cy="58" r="22"/></g>${A.person(350,122,1.14,{top:'#6b4fa0',skin:'#a86a43',hair:'#1e1414'})}${A.person(660,122,1.14,{top:'#1b7f79',long:1,skin:'#ffe1cc',hair:'#b4602a'})}<g transform="translate(508 120)"><path d="M-24 34L0 100l24-66z" fill="#fff"/><path d="M-24 34L0 100l4-66z" fill="#e8dcf5"/><path d="M-12 36V4M0 36v-44M14 36V2" stroke="#4c956c" stroke-width="6"/><g fill="#e63962"><circle cx="-26" cy="-8" r="17"/><circle cx="26" cy="-8" r="17"/></g><circle cy="-26" r="20" fill="#ff8fab"/><g fill="#ffd166"><circle cx="-26" cy="-8" r="6"/><circle cx="26" cy="-8" r="6"/><circle cy="-26" r="7"/></g></g><circle cx="462" cy="172" r="17" fill="#a86a43"/><circle cx="552" cy="172" r="17" fill="#ffe1cc"/>`,
hero:{q:'{友|とも}だちが {何|なに}を して くれましたか。',a:[['りょうり','cooking','cucinare','{料理|りょうり}を {作|つく}って くれました。'],['てつだい','help','aiuto','{引|ひ}っ{越|こ}しを {手伝|てつだ}って くれました。']]},
words:{
'どうし':[['🎁🙋‍♂️','くれます','give (me)','dare (a me)'],['🤝➡️','つれて {行|い}きます','take (someone)','portare (qualcuno)'],['🤝⬅️','つれて {来|き}ます','bring (someone)','portare (qui qualcuno)'],['🚗👋','おくります','send (someone)','accompagnare (qualcuno)'],['🤝👤','しょうかいします','introduce','presentare'],['🗺️🚶','あんないします','show around','fare da guida'],['🗣️💡','せつめいします','explain','spiegare'],['☕🔥','{入|い}れます','make [coffee]','preparare [il caffè]']],
'めいし':[['👴','おじいさん','grandfather / old man','nonno / anziano'],['👵','おばあさん','grandmother / old woman','nonna / anziana'],['🍬🍪','おかし','sweets, snacks','dolci, snack'],['🍱','おべんとう','lunch box','pranzo al sacco, bento']]
},
pats:[
{h:'くれます',x:['{佐藤|さとう}さんは わたしに チョコレートを ＜くれました＞。'],m:['Someone gives to me or my family. “I give” is あげます.','Qualcuno dà a me o alla mia famiglia. “Io do” è あげます.'],pic:'<span>🍫</span><span>🙋</span>'},
{h:'だれが だれに',m:['Who does it for whom.','Chi lo fa e per chi.'],tbl:[['','だれが','だれに'],['〜て あげます','わたし＜は＞','{友|とも}だち＜に＞'],['〜て もらいます','わたし＜は＞','{友|とも}だち＜に＞'],['〜て くれます','{友|とも}だち＜が＞','わたし＜に＞']]},
{h:'〜て くれます',x:['{友|とも}だち＜が＞ {荷物|にもつ}を {持|も}っ＜て くれました＞。'],m:['Someone kindly does something for me. The kind person is the subject.','Qualcuno fa gentilmente qualcosa per me. Chi aiuta è il soggetto.'],pic:'<span>🧳</span><span>😊</span>'},
{h:'〜て もらいます',x:['わたしは {友|とも}だち＜に＞ {自転車|じてんしゃ}を {直|なお}し＜て もらいました＞。'],m:['I receive a kindness. “I” is the subject; the helper takes に.','Ricevo una gentilezza. Il soggetto sono io; chi aiuta prende に.'],pic:'<span>🚲</span><span>🔧</span>'},
{h:'〜て あげます',x:['わたしは {子|こ}どもに {本|ほん}を {読|よ}ん＜で あげました＞。'],m:['I do something for someone. It can sound proud, so don’t say it directly to the person, or about someone senior.','Faccio qualcosa per qualcuno. Può sembrare un vanto: non dirlo alla persona stessa o a un superiore.'],pic:'<span>📖</span><span>👧</span>'}
],
pract:{
'くれます':[
{p:'👩🎁➡️🙋',a:'{佐藤|さとう}さんは *わたしに *プレゼントを ^くれました。',e:'Ms. Sato gave me a present.',i:'La signora Sato mi ha dato un regalo.'},
{p:'🧍🍎➡️👧',a:'ミラーさんは *{妹|いもうと}に *りんごを ^くれました。',e:'Mr. Miller gave my younger sister an apple.',i:'Il signor Miller ha dato una mela a mia sorella minore.'},
{p:'❓🎫',a:'だれが その チケットを くれましたか。',r:'{部長|ぶちょう}が くれました。',e:'Who gave you that ticket?',i:'Chi ti ha dato quel biglietto?'}],
'〜て くれます':[
{p:'🗺️👩➡️🙋',a:'{佐藤|さとう}さんが {道|みち}を {教|おし}えて くれました。',e:'Ms. Sato told me the way.',i:'La signora Sato mi ha indicato la strada.'},
{p:'👩🍳',a:'{母|はは}が お{弁当|べんとう}を {作|つく}って くれました。',e:'My mother made me a lunch box.',i:'Mia madre mi ha preparato il bento.'},
{p:'❓🧳',a:'だれが {荷物|にもつ}を {持|も}って くれましたか。',r:'{友|とも}だちが {持|も}って くれました。',e:'Who carried your bags for you?',i:'Chi ti ha portato i bagagli?'}],
'〜て もらいます':[
{p:'🚲🔧🧍',a:'わたしは *ミラーさんに *{自転車|じてんしゃ}を ^{直|なお}して もらいました。',e:'I had Mr. Miller fix my bicycle.',i:'Il signor Miller mi ha riparato la bicicletta.'},
{p:'🚗🧑‍🤝‍🧑',a:'わたしは *{友|とも}だちに *{駅|えき}まで ^{送|おく}って もらいました。',e:'I had a friend take me to the station.',i:'Un amico mi ha accompagnato alla stazione.'},
{p:'❓🏯',a:'だれに {大阪城|おおさかじょう}を {案内|あんない}して もらいましたか。',r:'{木村|きむら}さんに {案内|あんない}して もらいました。',e:'Who showed you around Osaka Castle?',i:'Chi ti ha fatto da guida al castello di Osaka?'}],
'〜て あげます':[
{p:'🍳➡️🧑‍🤝‍🧑',a:'わたしは *{友|とも}だちに *{晩|ばん}ごはんを ^{作|つく}って あげました。',e:'I made dinner for a friend.',i:'Ho preparato la cena per un amico.'},
{p:'👵🏥',a:'わたしは *おばあさんを *{病院|びょういん}へ ^{連|つ}れて {行|い}って あげました。',e:'I took my grandmother to the hospital.',i:'Ho accompagnato mia nonna in ospedale.'},
{p:'📖➡️👧',a:'わたしは *{子|こ}どもに *{本|ほん}を ^{読|よ}んで あげました。',e:'I read a book to the child.',i:'Ho letto un libro al bambino.'}]
},
talk:[
['{誕生日|たんじょうび}に だれが {何|なに}を くれましたか。','〜が 〜を くれました。','Who gave you what on your birthday?','Chi ti ha regalato che cosa per il compleanno?'],
['だれに {日本語|にほんご}を {教|おし}えて もらいましたか。','〜{先生|せんせい}に {教|おし}えて もらいました。','Who taught you Japanese?','Chi ti ha insegnato il giapponese?'],
['{日本人|にほんじん}は {何|なに}を して くれましたか。','〜て くれました。','What have Japanese people done for you?','Che cosa hanno fatto per te i giapponesi?'],
['お{母|かあ}さんの {誕生日|たんじょうび}に {何|なに}を して あげましたか。','〜て あげました。','What did you do for your mother’s birthday?','Che cosa hai fatto per il compleanno di tua madre?'],
['{子|こ}どもの とき、 お{父|とう}さんは {何|なに}を して くれましたか。','〜て くれました。','What did your father do for you as a child?','Che cosa faceva per te tuo padre da bambino?']
],
quiz:[
['{佐藤|さとう}さんは わたしに チョコレートを ＿。',['くれました','あげました','もらいました'],'Someone gives to me: くれます','Qualcuno dà a me: くれます'],
['わたしは {佐藤|さとう}さんに チョコレートを ＿。 （🍫➡️👩）',['あげました','くれました','もらいました'],'I give: あげます','Io do: あげます'],
['{友|とも}だち＿ {荷物|にもつ}を もって くれました。',['が','に','を'],'The kind person takes が.','Chi aiuta prende が.'],
['わたしは {友|とも}だち＿ {荷物|にもつ}を もって もらいました。',['に','が','を'],'With もらいます the helper takes に.','Con もらいます chi aiuta prende に.'],
['{母|はは}が セーターを {送|おく}って ＿。 （👩➡️🙋）',['くれました','あげました','もらいました'],'Someone does it for me: 〜て くれます','Qualcuno lo fa per me: 〜て くれます'],
['わたしは ミラーさんに {写真|しゃしん}を とって ＿。 （🧍➡️🙋）',['もらいました','くれました','くれて います'],'I receive the kindness: 〜て もらいます','Ricevo la gentilezza: 〜て もらいます'],
['わたしは {子|こ}どもに {本|ほん}を ＿ あげました。',['よんで','よむ','よみ'],'て-form + あげます','Forma in て + あげます'],
['コーヒーを ＿。 ☕',['いれます','つれて いきます','しょうかいします'],'コーヒーを いれます = make coffee','コーヒーを いれます = preparare il caffè'],
['{友|とも}だちに {町|まち}を ＿。 🗺️',['あんないします','せつめいします','いれます'],'あんないします = show around','あんないします = fare da guida'],
['{父|ちち}の お{父|とう}さん = ＿',['おじいさん','おばあさん','おにいさん'],'おじいさん = grandfather','おじいさん = nonno'],
['{子|こ}どもを {動物園|どうぶつえん}へ ＿。',['つれて いきます','いれます','せつめいします'],'つれて いきます = take someone','つれて いきます = portare qualcuno']
]
};
