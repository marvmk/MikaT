window.LESSON={
no:50,
title:['けんじょうご','humble language','linguaggio umile'],
kanji:'n4',
labels:{'どうし':['verbs','verbi'],'めいし':['nouns','nomi'],'けんじょうご':['humble verbs','verbi umili'],'お〜します':['I’ll do it for you','lo faccio io per Lei'],'とくべつな ことば':['special verbs','verbi speciali'],'じこしょうかい':['introducing yourself','presentarsi'],'そんけいご 👆':['honorific: the other person','onorifico: l’altra persona'],'けんじょうご 👇':['humble: me','umile: io']},
scene:A=>`<path fill="#31446b" d="M0 0h1000v430H0z"/><path fill="#8f2d56" d="M0 200h1000v230H0z"/><path fill="#b5446e" d="M0 190h1000v12H0z"/><path d="M210 0L300 200H120zM790 0l90 200H700z" fill="#ffe9a8" opacity=".28"/><path d="M150 0q-40 110-150 190V0zM850 0q40 110 150 190V0z" fill="#c1121f"/><g fill="#ffd166"><path d="M360 30l5 12 12 1-9 9 3 13-11-7-11 7 3-13-9-9 12-1zM560 18l5 12 12 1-9 9 3 13-11-7-11 7 3-13-9-9 12-1zM680 44l5 12 12 1-9 9 3 13-11-7-11 7 3-13-9-9 12-1zM250 60l5 12 12 1-9 9 3 13-11-7-11 7 3-13-9-9 12-1z"/></g>${A.person(470,124,1.12,{top:'#ffffff',long:1,skin:'#e8b088',hair:'#2a1c17'})}<g transform="translate(590 96)"><path d="M-6 30h12v110H-6z" fill="#adb5bd"/><path d="M-18-26h36v46q0 14-18 14t-18-14z" fill="#e9ecef"/><path d="M-18-6h36M-18 8h36" stroke="#6c757d" stroke-width="4"/></g><g transform="translate(330 120)"><path d="M0 0h70l-16 70H16z" fill="#ffd166"/><path d="M0 8q-24 0-20 22 6 18 28 16M70 8q24 0 20 22-6 18-28 16" fill="none" stroke="#ffd166" stroke-width="8"/></g>`,
hero:{q:'{失礼|しつれい}ですが、 お{名前|なまえ}は？',a:[['ミラー','name','il nome','ミラーと {申|もう}します。'],['アメリカ','where from','da dove','アメリカから {参|まい}りました。']]},
words:{
'どうし':[['😰🧠','きんちょうします','become tense / nervous','innervosirsi, tendersi'],['📡📺','ほうそうします','broadcast','trasmettere, diffondere'],['📹🎬','[ビデオに] とります','record [on video]','registrare [su video]'],['🌟✨','[ゆめが] かないます','[dream] come true','[sogno] avverarsi']],
'めいし':[['🌳🏞️','しぜん','nature','natura'],['🦒🦒','きりん','giraffe','giraffa'],['🐘🐘','ぞう','elephant','elefante'],['🚩👤','ガイド','guide','guida'],['📸📖','アルバム','album','album']],
'けんじょうご':[['🏃‍♂️💨','まいります','go, come (humble)','andare, venire (umile)'],['🏠🚶','おります','be (humble)','essere, stare (umile)'],['🍱😋','いただきます','eat, drink, receive (humble)','mangiare, bere, ricevere (umile)'],['🗣️💬','もうします','say, be named (humble)','dire, chiamarsi (umile)'],['💼✨','いたします','do (humble)','fare (umile)'],['👁️📜','はいけんします','see, look at (humble)','vedere, guardare (umile)'],['🧠❓','ぞんじて おります','know (humble)','sapere, conoscere (umile)'],['🤝✨','おめに かかります','meet (humble)','incontrare (umile)']]
},
pats:[
{h:'お〜します ／ ご〜します',x:['{重|おも}そうですね。 ＜お＞{持|も}ち＜します＞。','わたしが {今日|きょう}の {予定|よてい}を ＜ご＞{説明|せつめい}＜します＞。'],m:['I do something for you, humbly. お + ます-form; ご + します-noun (but おでんわ します). Only for actions that concern the other person.','Faccio qualcosa per Lei, con umiltà. お + forma in ます; ご + nome dei verbi in します (ma おでんわ します). Solo per azioni che riguardano l’altra persona.'],pic:'<span>🧳</span><span>🙋</span>'},
{h:'とくべつな ことば',m:['Two ways to be polite: raise the other person, or lower yourself.','Due modi di essere cortesi: innalzare l’altro o abbassare sé stessi.'],tbl:[['','そんけいご 👆','けんじょうご 👇'],['{行|い}きます ／ {来|き}ます','いらっしゃいます','＜{参|まい}ります＞'],['います','いらっしゃいます','＜おります＞'],['{食|た}べます ／ {飲|の}みます','{召|め}し{上|あ}がります','＜いただきます＞'],['{言|い}います','おっしゃいます','＜{申|もう}します＞'],['します','なさいます','＜いたします＞'],['{見|み}ます','ご{覧|らん}に なります','＜{拝見|はいけん}します＞'],['{知|し}って います','ご{存|ぞん}じです','＜{存|ぞん}じて おります＞'],['{会|あ}います','お{会|あ}いに なります','＜お{目|め}に かかります＞']]},
{h:'〜と {申|もう}します ／ 〜から {参|まい}りました',x:['ワンと {申|もう}＜します＞。 {中国|ちゅうごく}から {参|まい}＜りました＞。','{神戸|こうべ}の {病院|びょういん}に {勤|つと}めて ＜おります＞。'],m:['Introduce yourself formally. Use humble verbs for yourself and your own family or company.','Presentarsi in modo formale. I verbi umili si usano per sé, per la propria famiglia o azienda.'],pic:'<span>🙇</span><span>📇</span>'},
{h:'〜ございます',x:['お{手洗|てあら}いは {2階|にかい}に ＜ございます＞。','はい、 {山田|やまだ}＜で ございます＞。'],m:['Very polite あります and です. You’ll hear it in shops, hotels and on the phone.','Forma molto cortese di あります e です. Si sente nei negozi, negli alberghi e al telefono.'],pic:'<span>🛎️</span><span>☎️</span>'}
],
pract:{
'お〜します':[
{p:'🧳🙋 {持|も}ちます',a:'{荷物|にもつ}を お{持|も}ちします。',r:'ありがとう ございます。',e:'I’ll carry your luggage.',i:'Le porto io il bagaglio.'},
{p:'☔🌂 {貸|か}します',a:'かさを お{貸|か}ししましょうか。',r:'すみません。 お{願|ねが}いします。',e:'Shall I lend you an umbrella?',i:'Le presto un ombrello?'},
{p:'🏯🙋 {案内|あんない}します',a:'{京都|きょうと}を ご{案内|あんない}します。',e:'I’ll show you around Kyoto.',i:'Le faccio visitare Kyoto.'},
{p:'📞⏰ {連絡|れんらく}します',a:'あとで こちらから ご{連絡|れんらく}します。',e:'We’ll contact you later.',i:'La contattiamo noi più tardi.',alt:['こちらから あとで ご{連絡|れんらく}します。']}],
'とくべつな ことば':[
{p:'🚶🏢 {行|い}きます',a:'*あした *{9時|くじ}に ^そちらへ {参|まい}ります。',e:'I’ll come to your office at nine tomorrow.',i:'Verrò da Lei domani alle nove.'},
{p:'📄👀 {見|み}ます',a:'{先生|せんせい}の {論文|ろんぶん}を {拝見|はいけん}しました。',e:'I have read your paper, professor.',i:'Professore, ho letto il suo articolo.'},
{p:'👔🤝 {会|あ}います',a:'{社長|しゃちょう}の {奥様|おくさま}に お{目|め}に かかりました。',e:'I met the president’s wife.',i:'Ho incontrato la moglie del presidente.'},
{p:'👤❓ {知|し}って います',a:'{伊藤|いとう}さんを ご{存|ぞん}じですか。',r:'はい、 {存|ぞん}じて おります。',e:'Do you know Mr. Ito?',i:'Conosce il signor Ito?'}],
'じこしょうかい':[
{p:'🙇📇',a:'はじめまして。 ミラーと {申|もう}します。',e:'How do you do? My name is Miller.',i:'Piacere. Mi chiamo Miller.'},
{p:'🇮🇹✈️',a:'イタリアから {参|まい}りました。',e:'I’m from Italy.',i:'Vengo dall’Italia.'},
{p:'🏠❓',a:'どちらに お{住|す}まいですか。',r:'{東京|とうきょう}に {住|す}んで おります。',e:'Where do you live?',i:'Dove abita?'},
{p:'🙏🙇',a:'どうぞ よろしく お{願|ねが}い いたします。',e:'I look forward to working with you.',i:'Piacere di conoscerLa, conto su di Lei.'}]
},
talk:[
['{敬語|けいご}で {自己紹介|じこしょうかい}を して ください。','〜と {申|もう}します。 〜から {参|まい}りました。 〜て おります。','Introduce yourself in formal language.','Presentati con il linguaggio formale.'],
['どちらに お{住|す}まいですか。','〜に {住|す}んで おります。','Where do you live?','Dove abita?'],
['（🧳👵） {重|おも}そうな {荷物|にもつ}を {持|も}って いる {人|ひと}が います。 {何|なん}と {言|い}いますか。','お〜しましょうか。','Someone is carrying heavy luggage. What do you say?','Una persona porta un bagaglio pesante. Che cosa dici?'],
['{夢|ゆめ}は {何|なん}ですか。 かないましたか。','〜たいです。 ／ 〜が かないました。','What is your dream? Has it come true?','Qual è il tuo sogno? Si è avverato?'],
['{日本語|にほんご}の {勉強|べんきょう}を して、 {何|なに}が いちばん よかったですか。','〜のが いちばん よかったです。','What has been the best thing about studying Japanese?','Qual è stata la cosa più bella dello studio del giapponese?']
],
quiz:[
['{荷物|にもつ}を お{持|も}ち＿。 （わたしが {持|も}ちます）',['します','に なります','ください'],'I do it: お〜します','Lo faccio io: お〜します'],
['{社長|しゃちょう}は もう お{帰|かえ}り＿。',['に なりました','しました','いたしました'],'The president does it: お〜に なります','Lo fa il presidente: お〜に なります'],
['はじめまして。 ミラーと ＿。',['もうします','おっしゃいます','まいります'],'I say: もうします','Io dico: もうします'],
['ブラジルから ＿。 （わたし）',['まいりました','いらっしゃいました','おりました'],'I came: まいりました','Io sono venuto: まいりました'],
['{先生|せんせい}の お{手紙|てがみ}を ＿。 （わたし）',['はいけんしました','ごらんに なりました','めしあがりました'],'I read or saw it: はいけんします','L’ho letta io: はいけんします'],
['{部長|ぶちょう}の お{宅|たく}で {晩|ばん}ごはんを ＿。 （わたし）',['いただきました','めしあがりました','なさいました'],'I ate: いただきます','Io ho mangiato: いただきます'],
['わたしは {大阪|おおさか}に {住|す}んで ＿。',['おります','いらっしゃいます','ございます'],'I live: 〜て おります','Io abito: 〜て おります'],
['わたしが {駅|えき}まで ＿します。',['お{送|おく}り','ご{送|おく}り','{送|おく}り'],'お + ます-form + します','お + forma in ます + します'],
['わたしが {予定|よてい}を ＿します。',['ご{説明|せつめい}','お{説明|せつめい}','{説明|せつめい}に'],'ご + せつめいします','ご + せつめいします'],
['{夢|ゆめ}が ＿。 🌟',['かないました','ほうそうしました','はいけんしました'],'ゆめが かないます = a dream comes true','ゆめが かないます = un sogno si avvera'],
['スピーチの まえに、 ＿。 😰',['きんちょうします','ほうそうします','かないます'],'きんちょうします = get nervous','きんちょうします = emozionarsi']
]
};
