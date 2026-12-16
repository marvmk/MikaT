window.LESSON={
no:41,
title:['いただきます・くださいます','giving and receiving politely','dare e ricevere con cortesia'],
kanji:'n4',
labels:{'どうし・けいようし':['verbs, adjectives','verbi, aggettivi'],'めいし':['nouns','nomi'],'かぞく':['family','famiglia'],'いただきました':['I received (politely)','ho ricevuto (cortese)'],'くださいました':['he or she gave me (politely)','mi ha dato (cortese)'],'やりました':['I gave (to a child, an animal)','ho dato (a bambini, animali)'],'〜て くださいませんか':['could you please …?','potrebbe …?'],'ふつう':['plain','normale'],'ていねい':['polite','cortese']},
scene:A=>`<path fill="#fbd1b7" d="M0 0h1000v430H0z"/><path fill="#b5533c" d="M0 200h1000v230H0z"/><path fill="#8f3f2c" d="M0 194h1000v10H0z"/>${A.person(380,122,1.12,{top:'#457b9d',skin:'#ffd9bd',hair:'#9a9a9a'})}${A.person(650,122,1.12,{top:'#2a9d8f',long:1,skin:'#a86a43',hair:'#1e1414'})}<g transform="translate(470 84)"><path d="M0 24h92v68H0z" fill="#e63946"/><path d="M-6 10h104v22H-6z" fill="#c1121f"/><path d="M40 10h12v82H40z" fill="#ffd166"/><path d="M46 10q-30-34-34-12 0 14 34 12 30-34 34-12 0 14-34 12z" fill="#ffd166"/></g><g transform="translate(140 90)"><circle cx="50" cy="52" r="44" fill="#8a5a3b"/><circle cx="2" cy="50" r="15" fill="#8a5a3b"/><circle cx="98" cy="50" r="15" fill="#8a5a3b"/><ellipse cx="50" cy="62" rx="33" ry="30" fill="#f4c9a4"/><circle cx="38" cy="50" r="5" fill="#1c2340"/><circle cx="62" cy="50" r="5" fill="#1c2340"/><path d="M38 72q12 10 24 0" stroke="#1c2340" stroke-width="4" fill="none" stroke-linecap="round"/></g><g transform="translate(820 110)"><path d="M4-34q-2 92 84 104 10-2 6-12-58-18-72-94-10-10-18 2z" fill="#ffd166"/><path d="M4-34l-2-16h14l6 14z" fill="#6b4630"/></g>`,
hero:{q:'すてきな {本|ほん}ですね。 どう したんですか。',a:[['{先生|せんせい}','my teacher','l’insegnante','{先生|せんせい}に いただきました。'],['{友|とも}だち','a friend','un amico','{友|とも}だちに もらいました。']]},
words:{
'どうし・けいようし':[['🎁👧','やります','give (to younger/animal)','dare (a minori/animali)'],['🔄','とりかえます','exchange','scambiare / sostituire'],['🤝','しんせつに します','be kind to','essere gentile con'],['🔐','あずかります','keep','custodire / tenere'],['🙏✨','たすかります','be of help','essere d’aiuto'],['🧸','かわいい','lovely, cute','carino / grazioso']],
'めいし':[['🎊','おいわい','celebration','festeggiamento / regalo'],['🧧','おとしだま','New Year’s gift money','regalo in denaro (Capodanno)'],['🏥🎁','おみまい','gift to sick person','regalo a un malato'],['🐒','さる','ape, monkey','scimmia'],['🍖🐾','えさ','feed','mangime / cibo per animali'],['🪀','おもちゃ','toy','giocattolo'],['📖🎨','えほん','picture book','libro illustrato'],['🖼️📮','えはがき','picture postcard','cartolina illustrata'],['🧼','ハンカチ','handkerchief','fazzoletto'],['🧦','くつした','socks','calzini'],['🧤','てぶくろ','gloves','guanti'],['💍','ゆびわ','ring','anello'],['👜','バッグ','bag','borsa'],['👴','そふ','grandfather','nonno (mio)'],['👵','そぼ','grandmother','nonna (mia)'],['👶🧒','まご','grandchild','nipote (di nonni)'],['👨‍🦰','おじ','uncle','zio (mio)'],['👩‍🦰','おば','aunt','zia (mia)']]
},
pats:[
{h:'ていねいな ことば',m:['Choose the verb by who the other person is: your superior, or a child or animal.','Il verbo cambia secondo la persona: un superiore, oppure un bambino o un animale.'],tbl:[['','ふつう','ていねい'],['もらいます','もらいました','＜いただきました＞'],['くれます','くれました','＜くださいました＞'],['あげます','あげました','＜さしあげました＞'],['あげます 👶🐕','あげました','＜やりました＞']]},
{h:'〜に 〜を いただきました',x:['わたしは {先生|せんせい}＜に＞ {本|ほん}を ＜いただきました＞。','わたしは {課長|かちょう}＜に＞ {手紙|てがみ}の まちがいを {直|なお}して ＜いただきました＞。'],m:['I received something, or a kind act, from a superior. A polite もらいました.','Ho ricevuto qualcosa, o un favore, da un superiore. È もらいました in forma cortese.'],pic:'<span>👩‍🏫</span><span>📗</span>'},
{h:'〜が 〜を くださいました',x:['{部長|ぶちょう}＜が＞ わたしに お{土産|みやげ}を ＜くださいました＞。','{先生|せんせい}＜が＞ {日本語|にほんご}を {教|おし}えて ＜くださいました＞。'],m:['A superior gave me something or did something for me. A polite くれました.','Un superiore mi ha dato qualcosa o ha fatto qualcosa per me. È くれました in forma cortese.'],pic:'<span>👔</span><span>🎁</span>'},
{h:'〜に 〜を やりました',x:['わたしは {犬|いぬ}＜に＞ えさを ＜やりました＞。','わたしは {息子|むすこ}に おもちゃを {買|か}って ＜やりました＞。'],m:['To animals, plants, or your own children and juniors. Many people say あげました here too.','Ad animali, piante, ai propri figli o ai più giovani. Oggi molti dicono anche あげました.'],pic:'<span>🐕</span><span>🍖</span>'},
{h:'〜て くださいませんか',x:['{漢字|かんじ}の {読|よ}み{方|かた}を {教|おし}え＜て くださいませんか＞。'],m:['A polite request. Softer than 〜て ください.','Una richiesta cortese, più gentile di 〜て ください.'],pic:'<span>🙏</span><span>✍️</span>'}
],
pract:{
'いただきました':[
{p:'👩‍🏫📗➡️🙋',a:'わたしは {先生|せんせい}に {本|ほん}を いただきました。',e:'I received a book from my teacher.',i:'Ho ricevuto un libro dall’insegnante.'},
{p:'👔✏️📄➡️🙋',a:'{課長|かちょう}に レポートを {直|なお}して いただきました。',e:'I had my section chief correct my report.',i:'Il caposezione mi ha corretto la relazione.',alt:['レポートを {課長|かちょう}に {直|なお}して いただきました。']},
{p:'👜❓',a:'すてきな バッグですね。 どこで {買|か}ったんですか。',r:'{部長|ぶちょう}の {奥様|おくさま}に いただいたんです。',e:'That’s a nice bag. Where did you buy it?',i:'Che bella borsa. Dove l’ha comprata?'}],
'くださいました':[
{p:'👔🎁➡️🙋',a:'{社長|しゃちょう}が お{祝|いわ}いを くださいました。',e:'The president gave me a gift to celebrate.',i:'Il presidente mi ha dato un regalo di auguri.'},
{p:'👩‍🏫📖➡️🙋',a:'{先生|せんせい}が わたしの {作文|さくぶん}を {読|よ}んで くださいました。',e:'My teacher kindly read my composition.',i:'L’insegnante ha letto gentilmente il mio tema.'},
{p:'👔🚗🚉➡️🙋',a:'{部長|ぶちょう}が {駅|えき}まで {送|おく}って くださいました。',e:'The department manager kindly took me to the station.',i:'Il capo mi ha accompagnato gentilmente alla stazione.'}],
'やりました':[
{p:'🐒🍌',a:'{子|こ}どもたちは さるに えさを やりました。',e:'The children fed the monkeys.',i:'I bambini hanno dato da mangiare alle scimmie.'},
{p:'🌷💧',a:'*{毎朝|まいあさ} *{花|はな}に ^{水|みず}を やります。',e:'I water the flowers every morning.',i:'Ogni mattina do l’acqua ai fiori.'},
{p:'👦📕',a:'{息子|むすこ}に {絵本|えほん}を {読|よ}んで やりました。',e:'I read my son a picture book.',i:'Ho letto un libro illustrato a mio figlio.'},
{p:'👶🧧',a:'わたしは まごに お{年玉|としだま}を やりました。',e:'I gave my grandchild New Year’s money.',i:'Ho dato a mio nipote i soldi di Capodanno.'}],
'〜て くださいませんか':[
{p:'📖🙏',a:'{説明書|せつめいしょ}の {読|よ}み{方|かた}を {教|おし}えて くださいませんか。',r:'ええ、 いいですよ。',e:'Could you please tell me how to read this manual?',i:'Potrebbe dirmi come si legge questo manuale?'},
{p:'🧳🙏',a:'この {荷物|にもつ}を あずかって くださいませんか。',e:'Could you please keep this luggage for me?',i:'Potrebbe tenermi questo bagaglio?'},
{p:'👗🔄🙏',a:'サイズを {取|と}り{替|か}えて くださいませんか。',e:'Could you please exchange this for another size?',i:'Potrebbe cambiarmi la taglia?'}]
},
talk:[
['{先生|せんせい}に {何|なに}を して いただきましたか。','{先生|せんせい}に 〜て いただきました。','What has your teacher done for you?','Che cosa ha fatto per te il tuo insegnante?'],
['{子|こ}どもの とき、 だれが {親切|しんせつ}に して くれましたか。','〜が 〜て くれました。 ／ 〜て くださいました。','Who was kind to you when you were a child?','Chi è stato gentile con te quando eri bambino?'],
['ペットに {何|なに}を やりますか。','〜に 〜を やります。 ／ ペットは いません。','What do you give your pet?','Che cosa dai al tuo animale?'],
['あなたの {国|くに}では {結婚|けっこん}の お{祝|いわ}いに {何|なに}を あげますか。','〜を あげます。','What do people give as wedding gifts in your country?','Che cosa si regala per un matrimonio nel tuo Paese?'],
['{先生|せんせい}に ていねいに {頼|たの}んで ください。','すみませんが、 〜て くださいませんか。','Ask your teacher for something politely.','Chiedi qualcosa all’insegnante con cortesia.']
],
quiz:[
['わたしは {先生|せんせい}に {辞書|じしょ}を ＿。',['いただきました','くださいました','くれました'],'I received from a superior: いただきました','Ho ricevuto da un superiore: いただきました'],
['{先生|せんせい}が わたしに {辞書|じしょ}を ＿。',['くださいました','いただきました','もらいました'],'A superior gave me: くださいました','Un superiore mi ha dato: くださいました'],
['わたしは {犬|いぬ}に えさを ＿。',['やりました','いただきました','くださいました'],'To an animal: やりました','A un animale: やりました'],
['{部長|ぶちょう}＿ {京都|きょうと}を {案内|あんない}して くださいました。',['が','に','を'],'The giver takes が with くださいました.','Con くださいました chi dà prende が.'],
['{部長|ぶちょう}＿ {写真|しゃしん}を とって いただきました。',['に','が','を'],'The giver takes に with いただきました.','Con いただきました chi dà prende に.'],
['すみませんが、 もう {一度|いちど} {言|い}って ＿。 🙏',['くださいませんか','いただきました','やりませんか'],'A polite request: 〜て くださいませんか','Richiesta cortese: 〜て くださいませんか'],
['{荷物|にもつ}を {持|も}って くださって、 ＿。 ありがとう ございました。',['たすかりました','とりかえました','あずかりました'],'たすかります = be a help','たすかります = essere d’aiuto'],
['{病院|びょういん}へ {行|い}って、 {友|とも}だちに ＿を あげます。 🏥💐',['おみまい','おとしだま','おいわい'],'おみまい = a gift to a sick person','おみまい = regalo a un malato'],
['お{父|とう}さんの お{父|とう}さんは ＿です。',['そふ','そぼ','おじ'],'そふ = grandfather','そふ = nonno'],
['{寒|さむ}いですから、 {手|て}に ＿を します。 🧤',['てぶくろ','くつした','ゆびわ'],'てぶくろ = gloves','てぶくろ = guanti'],
['お{母|かあ}さんの {妹|いもうと}は ＿です。',['おば','おじ','まご'],'おば = aunt','おば = zia']
]
};
