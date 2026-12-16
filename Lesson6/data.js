window.LESSON={
no:6,
title:['たべます・のみます','daily actions, inviting','azioni e inviti'],
labels:{'どうし':['verbs','verbi'],'たべもの':['food, meals','cibo, pasti'],'のみもの・ほか':['drinks, others','bevande, altro'],'〜を':['what you do','oggetto'],'〜で':['where you do it','luogo dell’azione'],'〜ませんか':['inviting','invitare'],'〜ましょう':['let’s …','facciamo …']},
scene:()=>`<path fill="#f6bd60" d="M0 0h1000v430H0z"/><g fill="#f28482"><path d="M0 0h1000v46H0z"/><path d="M0 46h100q0 34-50 34T0 46zM200 46h100q0 34-50 34t-50-34zM400 46h100q0 34-50 34t-50-34zM600 46h100q0 34-50 34t-50-34zM800 46h100q0 34-50 34t-50-34z"/></g><g fill="#fff6e3"><path d="M100 46h100q0 34-50 34t-50-34zM300 46h100q0 34-50 34t-50-34zM500 46h100q0 34-50 34t-50-34zM700 46h100q0 34-50 34t-50-34zM900 46h100q0 34-50 34t-50-34z"/></g><path fill="#84563c" d="M0 226h1000v204H0z"/><path fill="#9c6b4e" d="M0 226h1000v16H0z"/><g transform="translate(340 128)"><path d="M0 30h150q-4 62-46 70H46Q4 92 0 30z" fill="#1b62a8"/><path d="M6 32q4-40 34-36 14-20 40-12 34-10 44 14 24 4 20 34z" fill="#fff"/><path d="M44 100h62v8H44z" fill="#123f6e"/></g><g transform="translate(540 132)"><path d="M0 0h96v70q0 34-34 34H34Q0 104 0 70z" fill="#2f7d5b"/><ellipse cx="48" cy="2" rx="48" ry="11" fill="#cfe3a3"/><path d="M26-18q-10-14 0-26t0-24M56-18q-10-14 0-26t0-24" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/></g><g transform="translate(70 160)"><ellipse cx="105" cy="74" rx="115" ry="24" fill="#fff"/><path d="M30 62q60-46 120-6l38-24v52l-38-20q-62 34-120-2z" fill="#ef8354"/><circle cx="62" cy="58" r="5" fill="#1c2340"/></g><g transform="translate(800 120)"><path d="M0 20q0-26 60-26t60 26l-8 24v64H8V44z" fill="#e0a050"/><path d="M12 24q0-18 48-18t48 18l-8 18v56H20V42z" fill="#ffe3ac"/></g>`,
hero:{q:'いっしょに おちゃを のみませんか。',a:[['いいですね','sounds good','volentieri','ええ、 のみましょう。'],['すみません','I’m sorry','mi dispiace','すみません。 ちょっと…。']]},
words:{
'どうし':[['🍽️','{食|た}べます','eat','mangiare'],['🥤','{飲|の}みます','drink','bere'],['🚬','{吸|す}います','smoke','fumare'],['👀','{見|み}ます','see, look at, watch','vedere, guardare'],['👂','{聞|き}きます','hear, listen to','sentire, ascoltare'],['📖','{読|よ}みます','read','leggere'],['✍️','{書|か}きます','write, draw','scrivere, disegnare'],['🛒','{買|か}います','buy','comprare'],['📸','{撮|と}ります','take (a photo)','fare (una foto)'],['⚽','します','do, play','fare, giocare'],['👋','{会|あ}います','meet','incontrare']],
'たべもの':[['🍚','ごはん','cooked rice, meal','riso, pasto'],['🌄','{朝|あさ}ごはん','breakfast','colazione'],['☀️','{昼|ひる}ごはん','lunch','pranzo'],['🌃','{晩|ばん}ごはん','dinner','cena'],['🍞','パン','bread','pane'],['🥚','{卵|たまご}','egg','uovo'],['🥩','{肉|にく}','meat','carne'],['🐟','{魚|さかな}','fish','pesce'],['🥦','{野菜|やさい}','vegetables','verdura'],['🍎','{果物|くだもの}','fruit','frutta']],
'のみもの・ほか':[['💧','{水|みず}','water','acqua'],['🍵','おちゃ','tea, green tea','tè, tè verde'],['🫖','{紅茶|こうちゃ}','black tea','tè nero'],['🥛','{牛乳|ぎゅうにゅう}','milk','latte'],['🧃','ジュース','juice','succo'],['🍺','ビール','beer','birra'],['🍶','[お]{酒|さけ}','alcohol, sake','alcol, sake'],['🎬','{映画|えいが}','movie','film'],['📷','{写真|しゃしん}','photo','foto']]
},
pats:[
{h:'〜を 〜ます',x:['パン＜を＞ {食|た}べます。','{友|とも}だち＜に＞ {会|あ}います。'],m:['を marks what you eat, drink, read and so on. With 会います the person takes に.','を indica che cosa si mangia, beve, legge ecc. Con 会います la persona prende に.'],pic:'<span>🍞</span><span>🍽️</span>'},
{h:'{何|なに}を 〜ますか',x:['＜{何|なに}を＞ {食|た}べますか。','{何|なに}＜も＞ {食|た}べ＜ません＞。'],m:['何も + negative = nothing.','何も + negativo = niente.'],pic:'<span>❓</span><span>🍽️</span>'},
{h:'〜で 〜を 〜ます',x:['うち＜で＞ {本|ほん}を {読|よ}みます。'],m:['で marks the place where you do something.','で indica il luogo in cui si fa qualcosa.'],pic:'<span>🏠</span><span>📖</span>'},
{h:'〜ませんか ／ 〜ましょう',x:['いっしょに {映画|えいが}を {見|み}＜ませんか＞。','ええ、 {見|み}＜ましょう＞。'],m:['〜ませんか is an invitation. 〜ましょう means “let’s”.','〜ませんか è un invito. 〜ましょう significa “facciamo …”.'],pic:'<span>🎬</span><span>🧑‍🤝‍🧑</span>'}
],
pract:{
'〜を':[
{p:'🍞🍽️',a:'わたしは パンを {食|た}べます。',e:'I eat bread.',i:'Mangio il pane.'},
{p:'🍷',a:'わたしは ワインを {飲|の}みます。',e:'I drink wine.',i:'Bevo il vino.'},
{p:'🚬❌',a:'わたしは たばこを すいません。',e:'I don’t smoke.',i:'Non fumo.'},
{p:'📖',a:'わたしは {本|ほん}を {読|よ}みます。',e:'I read books.',i:'Leggo libri.'},
{p:'📸',a:'わたしは {写真|しゃしん}を とります。',e:'I take photos.',i:'Faccio foto.'},
{p:'⚽',a:'*{日|にち}ようびに *サッカーを ^します。',e:'I play soccer on Sundays.',i:'La domenica gioco a calcio.'},
{p:'👋🧑‍🤝‍🧑',a:'*あした *{友|とも}だちに ^{会|あ}います。',e:'I’m meeting a friend tomorrow.',i:'Domani incontro un amico.'},
{p:'❓🌄',a:'*{朝|あさ} *{何|なに}を ^{食|た}べますか。',r:'パンと {卵|たまご}を {食|た}べます。',e:'What do you eat in the morning?',i:'Che cosa mangi la mattina?'}],
'〜で':[
{p:'🍴🍱',a:'*{食堂|しょくどう}で *{昼|ひる}ごはんを ^{食|た}べます。',e:'I eat lunch in the canteen.',i:'Pranzo in mensa.'},
{p:'❓🍞',a:'*どこで *パンを ^{買|か}いますか。',r:'スーパーで {買|か}います。',e:'Where do you buy bread?',i:'Dove compri il pane?'},
{p:'🏠✍️',a:'*わたしは *うちで ^{勉強|べんきょう}します。',e:'I study at home.',i:'Studio a casa.'},
{p:'🏛️📷',a:'*{大学|だいがく}で *{写真|しゃしん}を ^とりました。',e:'I took photos at the university.',i:'Ho fatto delle foto all’università.'}],
'〜ませんか':[
{p:'🍵',a:'*いっしょに *おちゃを ^{飲|の}みませんか。',r:'ええ、 いいですね。',e:'Would you like to have tea with me?',i:'Ti va di bere un tè insieme?'},
{p:'🎬',a:'*いっしょに *{映画|えいが}を ^{見|み}ませんか。',r:'ええ、 {見|み}ましょう。',e:'Would you like to see a movie with me?',i:'Ti va di vedere un film insieme?'},
{p:'⛩️',a:'*いっしょに *{京都|きょうと}へ ^{行|い}きませんか。',r:'すみません。 ちょっと…。',e:'Would you like to go to Kyoto with me?',i:'Ti va di andare a Kyoto insieme?'}],
'〜ましょう':[
{p:'🍱',a:'*いっしょに *{昼|ひる}ごはんを ^{食|た}べましょう。',e:'Let’s eat lunch together.',i:'Pranziamo insieme!'},
{p:'🍺',a:'*いっしょに *ビールを ^{飲|の}みましょう。',e:'Let’s drink beer together.',i:'Beviamo una birra insieme!'},
{p:'🛋️',a:'ちょっと {休|やす}みましょう。',e:'Let’s take a short break.',i:'Riposiamoci un po’.'}]
},
talk:[
['{朝|あさ} {何|なに}を {食|た}べますか。','〜を {食|た}べます。 ／ {何|なに}も {食|た}べません。','What do you eat in the morning?','Che cosa mangi la mattina?'],
['どこで {昼|ひる}ごはんを {食|た}べますか。','〜で {食|た}べます。','Where do you eat lunch?','Dove pranzi?'],
['{日|にち}ようびに {何|なに}を しますか。','〜を します。 それから、 〜。','What do you do on Sundays?','Che cosa fai la domenica?'],
['きのう {何|なに}を しましたか。','〜で 〜を 〜ました。','What did you do yesterday?','Che cosa hai fatto ieri?'],
['いっしょに {映画|えいが}を {見|み}ませんか。','ええ、 いいですね。 ／ すみません。 ちょっと…。','Invite your partner to the movies.','Invita il tuo compagno al cinema.']
],
quiz:[
['パン＿ {食|た}べます。',['を','へ','の'],'を marks what you eat.','を indica che cosa si mangia.'],
['うち＿ {勉強|べんきょう}します。',['で','を','へ'],'で marks where you do it.','で indica dove si fa l’azione.'],
['{友|とも}だち＿ {会|あ}います。',['に','を','で'],'With 会います use に.','Con 会います si usa に.'],
['「＿を {飲|の}みますか。」「{水|みず}を {飲|の}みます。」',['{何|なに}','だれ','どこ'],'何を = what','何を = che cosa'],
['「＿で {買|か}いますか。」「スーパーで {買|か}います。」',['どこ','{何|なに}','だれ'],'どこで = where (an action)','どこで = dove (si fa qualcosa)'],
['「いっしょに {食|た}べませんか。」「ええ、 ＿。」',['{食|た}べましょう','{食|た}べました','{食|た}べません'],'Accept with 〜ましょう.','Si accetta con 〜ましょう.'],
['いっしょに おちゃを {飲|の}み＿。',['ませんか','ましたか','ませんでした'],'〜ませんか invites someone.','〜ませんか è un invito.'],
['{朝|あさ} {何|なに}＿ {食|た}べません。',['も','を','が'],'何も + negative = nothing','何も + negativo = niente'],
['{写真|しゃしん}を ＿。',['とります','{読|よ}みます','すいます'],'しゃしんを とります = take a photo','しゃしんを とります = fare una foto'],
['たばこを ＿。',['すいます','{食|た}べます','{書|か}きます'],'たばこを すいます = smoke','たばこを すいます = fumare'],
['テニスを ＿。',['します','{飲|の}みます','{行|い}きます'],'Sports take します.','Con gli sport si usa します.'],
['🥛 ＿を {飲|の}みます。',['ぎゅうにゅう','こうちゃ','{肉|にく}'],'ぎゅうにゅう = milk','ぎゅうにゅう = latte']
]
};
