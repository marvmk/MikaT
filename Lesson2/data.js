window.LESSON={
no:2,
title:['これ・それ・あれ','this and that','questo e quello'],
labels:{'よむもの':['reading, cards','lettura, biglietti'],'つくえの うえ':['stationery, desk','cancelleria, scrivania'],'もちもの':['daily items','oggetti quotidiani'],'これ・それ・あれ':['this, that','questo, quello'],'この・だれの':['this …, whose','questo …, di chi'],'あいさつ':['greetings','saluti']},
scene:()=>`<path fill="#f3b3a6" d="M0 0h1000v430H0z"/><path fill="#8a4f2d" d="M0 235h1000v195H0z"/><path fill="#a9663c" d="M0 235h1000v22H0z"/><g transform="translate(60 130)"><path d="M0 20h120v120H0z" fill="#b3315f"/><path d="M8 28h112v104H8z" fill="#fff6e3"/><path d="M0 20q0-12 14-12h106v14H14z" fill="#d94f7c"/><path d="M24 52h70M24 72h70M24 92h46" stroke="#b3315f" stroke-width="6"/></g><g transform="translate(345 70)"><path d="M0 60h150v112H0z" fill="#1b62a8"/><path d="M45 60V40q0-18 30-18t30 18v20" fill="none" stroke="#123f6e" stroke-width="12"/><path d="M0 100h150v12H0z" fill="#123f6e"/><path d="M62 92h26v30H62z" fill="#ffd166"/></g><g transform="translate(570 40)"><path d="M0 100Q10 10 90 4q80 6 90 96-22-18-45 0-22-18-45 0-22-18-45 0-23-18-45 0z" fill="#ffd166"/><path d="M45 100Q52 30 90 4q38 26 45 96-22-18-45 0-22-18-45 0z" fill="#f7a400"/><path d="M90 96v92q0 18-17 18t-17-16" fill="none" stroke="#1c2340" stroke-width="8" stroke-linecap="round"/></g><g transform="translate(840 120)"><path d="M0 30h110v110H0z" rx="10" fill="#2b2f45"/><path d="M12 42h86v66H12z" fill="#8fd3f2"/><path d="M24 30L46 4M86 30L64 4" stroke="#2b2f45" stroke-width="6"/><circle cx="55" cy="124" r="6" fill="#ffd166"/></g>`,
hero:{q:'これは {何|なん}ですか。',a:[['かばん','bag','borsa','それは かばんです。'],['かさ','umbrella','ombrello','それは かさです。']]},
words:{
'よむもの':[['📖','{本|ほん}','book','libro'],['📕','{辞書|じしょ}','dictionary','dizionario'],['📚','{雑誌|ざっし}','magazine','rivista'],['📰','{新聞|しんぶん}','newspaper','giornale'],['📔','ノート','notebook','quaderno'],['🗒️','{手帳|てちょう}','pocket diary','agenda'],['🪪','{名刺|めいし}','business card','biglietto da visita'],['💳','カード','card','carta, tessera']],
'つくえの うえ':[['✏️','えんぴつ','pencil','matita'],['🖊️','ボールペン','ballpoint pen','penna a sfera'],['🖋️','シャープペンシル','mechanical pencil','portamine'],['💻','コンピューター','computer','computer'],['🗄️','{机|つくえ}','desk','scrivania'],['🪑','いす','chair','sedia']],
'もちもの':[['🔑','かぎ','key','chiave'],['⌚','{時計|とけい}','watch, clock','orologio'],['☂️','かさ','umbrella','ombrello'],['👜','かばん','bag','borsa'],['📺','テレビ','television','televisione'],['📻','ラジオ','radio','radio'],['📷','カメラ','camera','macchina fotografica'],['🚗','{車|くるま}','car','macchina'],['🍫','チョコレート','chocolate','cioccolato'],['☕','コーヒー','coffee','caffè']]
},
pats:[
{h:'これ・それ・あれ',m:['Use これ for things near me, それ for things near you, and あれ for things far from both of us.','これ per le cose vicine a me, それ per quelle vicine a te, あれ per quelle lontane da tutti e due.'],tbl:[['','これ','この ＋ もの'],['わたし 👇','＜これ＞は かさです。','＜この＞ かさは わたしのです。'],['あなた 👉','＜それ＞は かさです。','＜その＞ かさは わたしのです。'],['とおい 👀','＜あれ＞は かさです。','＜あの＞ かさは わたしのです。']]},
{h:'{何|なん}ですか',x:['それは ＜{何|なん}＞ですか。','これは {名刺|めいし}です。'],m:['What is it? Notice that それ in the question becomes これ in the answer.','Che cos’è? Nota che それ nella domanda diventa これ nella risposta.'],pic:'<span>❓</span><span>🪪</span>'},
{h:'はい、 そうです ／ いいえ、 ちがいます',x:['これは ボールペンですか。','はい、 ＜そうです＞。 ／ いいえ、 ＜ちがいます＞。'],m:['Short answers for questions with nouns.','Risposte brevi alle domande con un nome.'],pic:'<span>🖊️</span><span>✅</span>'},
{h:'〜ですか、 〜ですか',x:['これは ボールペン＜ですか＞、 えんぴつ＜ですか＞。','えんぴつです。'],m:['This or that? Do not answer with はい or いいえ.','Questo o quello? Non si risponde con はい o いいえ.'],pic:'<span>🖊️</span><span>✏️</span>'},
{h:'だれの ／ {何|なん}の',x:['これは ＜だれの＞ かばんですか。','{佐藤|さとう}さん＜の＞です。','これは ＜{何|なん}の＞ {雑誌|ざっし}ですか。','{車|くるま}＜の＞ {雑誌|ざっし}です。'],m:['だれの asks whose. 何の asks what it is about.','だれの chiede di chi è. 何の chiede di che cosa tratta.'],pic:'<span>👜</span><span>❓</span>'}
],
pract:{
'これ・それ・あれ':[
{p:'👇📕',a:'これは {辞書|じしょ}です。',e:'This is a dictionary.',i:'Questo è un dizionario.'},
{p:'👀☂️',a:'あれは かさです。',e:'That (over there) is an umbrella.',i:'Quello (laggiù) è un ombrello.'},
{p:'👉❓',a:'それは {何|なん}ですか。',r:'これは {名刺|めいし}です。',e:'What is that (near you)?',i:'Che cos’è quello (vicino a te)?'},
{p:'👇🖊️❓',a:'これは ボールペンですか。',r:'はい、 そうです。',e:'Is this a ballpoint pen?',i:'Questa è una penna a sfera?'},
{p:'👉📚❓',a:'それは {雑誌|ざっし}ですか。',r:'いいえ、 ちがいます。 {新聞|しんぶん}です。',e:'Is that a magazine?',i:'Quella è una rivista?'},
{p:'🖊️✏️❓',a:'これは ボールペンですか、 えんぴつですか。',r:'えんぴつです。',e:'Is this a ballpoint pen or a pencil?',i:'È una penna a sfera o una matita?',alt:['これは えんぴつですか、 ボールペンですか。']}],
'この・だれの':[
{p:'👇📖🙋',a:'この {本|ほん}は わたしのです。',e:'This book is mine.',i:'Questo libro è mio.'},
{p:'👜❓',a:'これは だれの かばんですか。',r:'{佐藤|さとう}さんのです。',e:'Whose bag is this?',i:'Di chi è questa borsa?'},
{p:'👀☂️❓',a:'あれは だれの かさですか。',r:'ミラーさんのです。',e:'Whose umbrella is that (over there)?',i:'Di chi è quell’ombrello (laggiù)?'},
{p:'📚🚗',a:'これは {何|なん}の {雑誌|ざっし}ですか。',r:'{車|くるま}の {雑誌|ざっし}です。',e:'What is this magazine about?',i:'Che rivista è questa?'},
{p:'💿🇯🇵',a:'これは {日本語|にほんご}の CDです。',e:'This is a Japanese-language CD.',i:'Questo è un CD di giapponese.'},
{p:'👉👜❓',a:'その かばんは あなたのですか。',r:'いいえ、 わたしのじゃありません。',e:'Is that bag yours?',i:'Quella borsa è tua?'}],
'あいさつ':[
{p:'🚪🙇',a:'はじめまして。 サントスです。 よろしく おねがいします。',e:'Nice to meet you. I’m Santos. (to a new neighbour)',i:'Piacere. Sono Santos. (a un nuovo vicino)'},
{p:'🎁',a:'これ、 ほんの きもちです。',r:'あ、 どうも。 {何|なん}ですか。',e:'This is just a little something for you.',i:'È solo un piccolo pensiero per Lei.'},
{p:'☕🤲',a:'コーヒーです。 どうぞ。',r:'どうも ありがとう ございます。',e:'It’s coffee. Here you are.',i:'È caffè. Prego.'},
{p:'🤝😊',a:'これから おせわに なります。',r:'こちらこそ、 よろしく。',e:'Thank you in advance for your help.',i:'La ringrazio fin d’ora per l’aiuto.'}]
},
talk:[
['これは {何|なん}ですか。','それは 〜です。','Point to something on your desk and ask.','Indica un oggetto sulla scrivania e chiedi.'],
['それは だれの 〜ですか。','わたしのです。 ／ 〜さんのです。','Ask whose it is.','Chiedi di chi è.'],
['これは えんぴつですか、 ボールペンですか。','〜です。','Is this a pencil or a ballpoint pen?','È una matita o una penna a sfera?'],
['その {本|ほん}は {何|なん}の {本|ほん}ですか。','{日本語|にほんご}の {本|ほん}です。','What is that book about?','Che libro è quello?'],
['その {時計|とけい}は あなたのですか。','はい、 わたしのです。 ／ いいえ、 わたしのじゃありません。','Is that watch yours?','Quell’orologio è tuo?']
],
quiz:[
['👇📖 ＿は {本|ほん}です。',['これ','あれ','だれ'],'これ = this, near me','これ = questo, vicino a me'],
['＿ かばんは わたしのです。',['この','これ','だれ'],'Before a noun, use この, not これ.','Davanti a un nome si usa この, non これ.'],
['「これは ＿の かさですか。」「ミラーさんのです。」',['だれ','{何|なん}','これ'],'だれの = whose','だれの = di chi'],
['「これは ＿の {雑誌|ざっし}ですか。」「{車|くるま}の {雑誌|ざっし}です。」',['{何|なん}','だれ','あの'],'何の = about what','何の = di che cosa'],
['「これは ノートですか。」「はい、 ＿。」',['そうです','ちがいます','だれです'],'はい、そうです = yes, it is','はい、そうです = sì, esatto'],
['「それは {新聞|しんぶん}ですか。」「いいえ、 ＿。 {雑誌|ざっし}です。」',['ちがいます','そうです','どうぞ'],'いいえ、ちがいます = no, it isn’t','いいえ、ちがいます = no'],
['この かぎは わたし＿です。',['の','は','も'],'わたしの = mine','わたしの = mio'],
['「それは {何|なん}ですか。」「＿は {手帳|てちょう}です。」',['これ','それ','あれ'],'それ in the question becomes これ in the answer.','それ nella domanda diventa これ nella risposta.'],
['「コーヒーです。 ＿。」「どうも ありがとう ございます。」',['どうぞ','ちがいます','いいえ'],'どうぞ = here you are','どうぞ = prego'],
['「これは えんぴつですか、 ボールペンですか。」「＿。」',['えんぴつです','はい、 そうです','いいえ、 ちがいます'],'Answer with the thing itself.','Si risponde con il nome dell’oggetto.'],
['☂️ これは ＿です。',['かさ','いす','ラジオ'],'かさ = umbrella','かさ = ombrello'],
['🔑 これは ＿です。',['かぎ','カメラ','{新聞|しんぶん}'],'かぎ = key','かぎ = chiave']
]
};
