window.LESSON={
no:48,
title:['しえき','making and letting','far fare e lasciar fare'],
kanji:'n4',
labels:{'どうし':['verbs','verbi'],'けいようし・めいし':['adjectives, nouns','aggettivi, nomi'],'〜を 〜させます':['make or let someone go …','far andare qualcuno …'],'〜に 〜を 〜させます':['make or let someone do something','far fare qualcosa a qualcuno'],'〜させて いただけませんか':['may I please …?','potrei …?'],'しえき':['causative','causativo']},
scene:A=>`<path fill="#bfe3c0" d="M0 0h1000v430H0z"/><path fill="#c98f6b" d="M0 200h1000v230H0z"/><g transform="translate(250 24)"><path d="M0 0h480v120H0z" fill="#2d6a4f"/><path d="M-8-8h496v8H-8zM-8 120h496v10H-8z" fill="#8a5a3b"/></g>${A.person(330,124,1.12,{top:'#c1121f',long:1,skin:'#ffd9bd'})}<g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M440 50h70M440 78h46M440 106h60"/></g>${A.person(640,140,.92,{top:'#ffd166',skin:'#a86a43',hair:'#1e1414'})}<g transform="translate(720 60)"><path d="M0 0h84v62H24L4 84V62H0z" fill="#fff"/><path d="M22 32l14 14 28-30" fill="none" stroke="#2a9d8f" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(110 90)"><circle cx="50" cy="60" r="46" fill="#fff"/><path d="M50 36l22 16-8 26H36l-8-26z" fill="#1c2340"/><path d="M50 14v22M94 52l-22 0M78 96L64 78M22 96l14-18M6 52h22" stroke="#1c2340" stroke-width="6"/></g><g transform="translate(850 96)"><path d="M0 20h90v84H0z" fill="#457b9d"/><path d="M26 20q0-22 19-22t19 22" stroke="#1d3557" stroke-width="9" fill="none"/><path d="M14 56h62v34H14z" fill="#1d3557"/></g>`,
hero:{q:'お{子|こ}さんに {何|なに}を させて いますか。',a:[['{手伝|てつだ}い','housework','lavori di casa','{食事|しょくじ}の {準備|じゅんび}を {手伝|てつだ}わせて います。'],['スポーツ','sport','sport','{好|す}きな スポーツを させて います。']]},
words:{
'どうし':[['📦📉','おろします','put down, lower','scaricare, tirare giù'],['🚚🏠','とどけます','deliver','consegnare, recapitare'],['🤱✨','せわを します','take care of ~','prendersi cura di']],
'けいようし・めいし':[['🙅‍♂️💢','いや','unwilling, reluctant','sgradevole, detestabile'],['👨‍🏫💢','きびしい','strict','severo, rigido'],['🏫📚','じゅく','cram school','scuola privata pomeridiana'],['📅📝','スケジュール','schedule','programma, tabella marcia'],['🎒🏫','せいと','student (pupil)','allievo, studente'],['👋✨','ひさしぶり','after a long time','da tanto tempo'],['🎮','じゆう','freedom','libertà'],['🧑‍💼','ぶか','subordinate','sottoposto']]
},
pats:[
{h:'しえき（causative form）',m:['Group 1: “i” sound → “a” + せます. い → わせます. Group 2: ます → させます.','Gruppo 1: il suono “i” → “a” + せます. い → わせます. Gruppo 2: ます → させます.'],tbl:[['','〜ます','しえき'],['1','{行|い}きます ／ {飲|の}みます','{行|い}＜かせます＞ ／ {飲|の}＜ませます＞'],['1','{手伝|てつだ}います ／ {休|やす}みます','{手伝|てつだ}＜わせます＞ ／ {休|やす}＜ませます＞'],['2','{食|た}べます ／ {調|しら}べます','{食|た}べ＜させます＞ ／ {調|しら}べ＜させます＞'],['3','{来|き}ます ／ します','{来|こ}＜させます＞ ／ ＜させます＞']]},
{h:'〜は 〜を 〜させます',x:['{部長|ぶちょう}は ミラーさん＜を＞ アメリカへ {出張|しゅっちょう}＜させます＞。','わたしは {娘|むすめ}＜を＞ {自由|じゆう}に {遊|あそ}ば＜せました＞。'],m:['Verbs without を (go, play, work …): the person takes を. It can mean make or let.','Verbi senza を (andare, giocare, lavorare …): la persona prende を. Può significare obbligare o permettere.'],pic:'<span>👔</span><span>✈️</span>'},
{h:'〜は 〜に 〜を 〜させます',x:['{朝|あさ}は {忙|いそが}しいですから、 {娘|むすめ}＜に＞ {朝|あさ}ごはんの {準備|じゅんび}＜を＞ {手伝|てつだ}わ＜せます＞。','{先生|せんせい}は {生徒|せいと}＜に＞ {自由|じゆう}に {意見|いけん}＜を＞ {言|い}わ＜せました＞。'],m:['Verbs with を: the person takes に. Use it only downwards: parent to child, boss to staff. For others use 〜て いただきます or 〜て もらいます.','Verbi con を: la persona prende に. Solo dall’alto verso il basso: genitore e figlio, capo e dipendente. Con gli altri si usa 〜て いただきます o 〜て もらいます.'],pic:'<span>👩‍👧</span><span>🍳</span>'},
{h:'〜させて いただけませんか',x:['すみませんが、 あした {休|やす}ま＜せて いただけませんか＞。'],m:['Ask permission very politely: I do it, if you let me. Compare: やすんで いただけませんか = would you take a day off?','Chiedere un permesso con molta cortesia: lo faccio io, se Lei permette. Confronta: やすんで いただけませんか = potrebbe prendersi un giorno Lei?'],pic:'<span>🙇</span><span>📅</span>'}
],
pract:{
'〜を 〜させます':[
{p:'👩👦🛒',a:'わたしは {息子|むすこ}を {買|か}い{物|もの}に {行|い}かせました。',e:'I sent my son shopping.',i:'Ho mandato mio figlio a fare la spesa.'},
{p:'👔➡️✈️',a:'{課長|かちょう}は {鈴木|すずき}さんを {大阪|おおさか}へ {出張|しゅっちょう}させました。',e:'The section chief sent Mr. Suzuki to Osaka on business.',i:'Il caposezione ha mandato il signor Suzuki in trasferta a Osaka.'},
{p:'👧🛝😊',a:'{子|こ}どもを {公園|こうえん}で {遊|あそ}ばせます。',e:'I let my child play in the park.',i:'Lascio giocare mio figlio al parco.',alt:['{公園|こうえん}で {子|こ}どもを {遊|あそ}ばせます。']}],
'〜に 〜を 〜させます':[
{p:'👩👦🥦',a:'{母|はは}は {弟|おとうと}に {野菜|やさい}を {食|た}べさせます。',e:'My mother makes my brother eat vegetables.',i:'Mia madre fa mangiare la verdura a mio fratello.'},
{p:'👩‍🏫📝',a:'{先生|せんせい}は {生徒|せいと}に {作文|さくぶん}を {書|か}かせました。',e:'The teacher had the pupils write a composition.',i:'L’insegnante ha fatto scrivere un tema agli allievi.'},
{p:'👧🎹❤️',a:'*{娘|むすめ}に *{好|す}きな ことを ^させて います。',e:'I let my daughter do what she likes.',i:'Lascio fare a mia figlia quello che le piace.'},
{p:'👶🧸❓',a:'お{子|こ}さんに どんな {手伝|てつだ}いを させて いますか。',r:'{犬|いぬ}の {世話|せわ}を させて います。',e:'What chores do you have your child do?',i:'Quali lavoretti fa fare a suo figlio?'}],
'〜させて いただけませんか':[
{p:'🤒🏠🙇',a:'{気分|きぶん}が {悪|わる}いので、 {早|はや}く {帰|かえ}らせて いただけませんか。',r:'ええ、 いいですよ。 お{大事|だいじ}に。',e:'I don’t feel well. May I please go home early?',i:'Non mi sento bene. Potrei andare a casa prima?'},
{p:'🚗🅿️🙇',a:'ここに {車|くるま}を {止|と}めさせて いただけませんか。',e:'May I please park here?',i:'Potrei parcheggiare qui?'},
{p:'📞🙇',a:'すみませんが、 {電話|でんわ}を {使|つか}わせて いただけませんか。',e:'Excuse me, may I please use your phone?',i:'Scusi, potrei usare il telefono?'},
{p:'💍📅🙇',a:'{友|とも}だちの {結婚式|けっこんしき}が あるので、 あした {休|やす}ませて いただけませんか。',e:'It’s my friend’s wedding. May I please take tomorrow off?',i:'C’è il matrimonio di un amico. Potrei prendermi libero domani?'}]
},
talk:[
['{子|こ}どもの とき、 お{母|かあ}さんや お{父|とう}さんは あなたに {何|なに}を させましたか。','{母|はは}は わたしに 〜を 〜させました。','What did your parents make you do as a child?','Che cosa ti facevano fare i tuoi genitori da bambino?'],
['お{子|こ}さんが いたら、 {何|なに}を {習|なら}わせたいですか。','〜を {習|なら}わせたいです。','If you had a child, what would you like them to learn?','Se avessi un figlio, che cosa vorresti fargli imparare?'],
['あなたの {国|くに}では {子|こ}どもに {家|いえ}の {仕事|しごと}を {手伝|てつだ}わせますか。','はい、 〜を させます。 ／ いいえ、 あまり させません。','In your country, do children help with housework?','Nel tuo Paese si fanno fare i lavori di casa ai bambini?'],
['（🤒） {会社|かいしゃ}を {早|はや}く {出|で}たいです。 {部長|ぶちょう}に {頼|たの}んで ください。','〜ので、 〜させて いただけませんか。','You want to leave work early. Ask your manager.','Vuoi uscire prima dal lavoro. Chiedilo al capo.'],
['{子|こ}どもに スマホを {使|つか}わせますか。 どう {思|おも}いますか。','〜と {思|おも}います。 〜からです。','Should children be allowed to use smartphones? What do you think?','È giusto lasciar usare lo smartphone ai bambini? Che ne pensi?']
],
quiz:[
['{行|い}きます → ＿',['{行|い}かせます','{行|い}きせます','{行|い}けさせます'],'き → かせます','き → かせます'],
['{食|た}べます → ＿',['{食|た}べさせます','{食|た}ばせます','{食|た}べせます'],'Group 2: ます → させます','Gruppo 2: ます → させます'],
['{手伝|てつだ}います → ＿',['{手伝|てつだ}わせます','{手伝|てつだ}あせます','{手伝|てつだ}いせます'],'い → わせます','い → わせます'],
['{母|はは}は {妹|いもうと}＿ {部屋|へや}を {掃除|そうじ}させました。',['に','を','が'],'There is already an を: the person takes に.','C’è già を: la persona prende に.'],
['{部長|ぶちょう}は {加藤|かとう}さん＿ {大阪|おおさか}へ {出張|しゅっちょう}させました。',['を','が','へ'],'No object: the person takes を.','Senza oggetto: la persona prende を.'],
['{先生|せんせい}に {漢字|かんじ}を ＿。 🙏',['{教|おし}えて いただきました','{教|おし}えさせました','{教|おし}えて くださいました'],'Not causative for a superior: 〜て いただきました','Con un superiore non si usa il causativo: 〜て いただきました'],
['（わたしが {帰|かえ}ります） {早|はや}く ＿ いただけませんか。',['{帰|かえ}らせて','{帰|かえ}って','{帰|かえ}られて'],'I go home: 〜させて いただけませんか','Torno a casa io: 〜させて いただけませんか'],
['（あなたが {見|み}せます） {写真|しゃしん}を ＿ いただけませんか。',['{見|み}せて','{見|み}させて','{見|み}られて'],'You show it to me: 〜て いただけませんか','Me la mostra Lei: 〜て いただけませんか'],
['{母|はは}は {祖母|そぼ}の ＿を して います。 👵🤝',['せわ','じゅく','スケジュール'],'せわを します = take care of','せわを します = prendersi cura di'],
['{田中|たなか} {先生|せんせい}は とても ＿です。 {宿題|しゅくだい}を {忘|わす}れると、 しかられます。',['きびしい','かわいい','やわらかい'],'きびしい = strict','きびしい = severo'],
['{宅配便|たくはいびん}の {人|ひと}が {荷物|にもつ}を ＿。 🚚',['とどけます','しんじます','とどきます'],'とどけます = deliver (with を)','とどけます = consegnare (con を)']
]
};
