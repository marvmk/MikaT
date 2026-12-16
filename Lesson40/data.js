window.LESSON={
no:40,
title:['〜か・〜かどうか・〜てみます','indirect questions, trying','domande indirette, provare'],
kanji:'n4',
labels:{'どうし':['verbs','verbi'],'けいようし':['adjectives','aggettivi'],'めいし':['nouns','nomi'],'いつ・どこ 〜か':['when, where …','quando, dove …'],'〜か どうか':['whether or not','se … o no'],'〜て みます':['try and see','provare a']},
scene:A=>`<path fill="#e0c3fc" d="M0 0h1000v430H0z"/><path fill="#7b5ea7" d="M0 200h1000v230H0z"/>${A.person(380,122,1.12,{top:'#2ec4b6',skin:'#e8b088',hair:'#2a1c17'})}<g transform="translate(560 90)"><path d="M54 54l56 56" stroke="#33415c" stroke-width="22" stroke-linecap="round"/><circle r="68" fill="#f1f9ff" stroke="#33415c" stroke-width="14"/><path d="M-18-18q2-22 24-22t24 22q0 14-18 22-8 4-8 16" stroke="#d62246" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="4" cy="36" r="8" fill="#d62246"/></g><g transform="translate(150 70)"><path d="M0 40h120v90H0z" fill="#e0a050"/><path d="M0 40l-26-30h60l26 30zM120 40l26-30H86L60 40z" fill="#f0bd78"/><path d="M50 70h20v30H50z" fill="#fff3d0"/></g><g transform="translate(760 70)"><path d="M20 0h90l8 130H82l-16-84-16 84H12z" fill="#33658a"/><path d="M20 0h90v14H20z" fill="#1c3d5a"/><path d="M138 10h18v110h-18z" fill="#ffd166"/><path d="M138 24h9M138 42h12M138 60h9M138 78h12M138 96h9" stroke="#1c2340" stroke-width="4"/></g>`,
hero:{q:'この {箱|はこ}に {何|なに}が {入|はい}って いますか。',a:[['わかりません','I don’t know','non lo so','{何|なに}が {入|はい}って いるか、 わかりません。'],['{開|あ}けます','open it','aprirla','{開|あ}けて みます。']]},
words:{
'どうし':[['🔢','かぞえます','count','contare'],['⚖️','はかります','measure, weigh','misurare / pesare'],['✅','たしかめます','confirm','confermare / verificare'],['👟👌','[サイズが] あいます','[the size] fit','[taglia] va bene'],['🛫','しゅっぱつします','depart','partire'],['🛬','とうちゃくします','arrive','arrivare'],['🥴','よいます','get drunk','ubriacarsi']],
'けいようし':[['⚠️','きけん','dangerous','pericoloso'],['🆘','ひつよう','necessary','necessario']],
'めいし':[['🌌','うちゅう','space, universe','spazio / universo'],['🌍','ちきゅう','earth','terra'],['🍻','ぼうねんかい','year-end party','festa di fine anno'],['🎍','しんねんかい','New Year’s party','festa di Capodanno'],['🥂','にじかい','second party','seconda festa'],['🏃‍♂️','マラソン','marathon','maratona'],['🎤','コンテスト','contest','concorso / gara'],['📄','もうしこみ','application','domanda / candidatura'],['🩹','きず','wound, scratch','ferita / graffio'],['👖','ズボン','trousers','pantaloni'],['📖🏠','おもて','face, front','parte davanti / facciata'],['📖🌑','うら','back (side)','parte dietro / rovescio']]
},
pats:[
{h:'いつ ／ どこ ／ {何|なに} 〜か、 〜',x:['{会議|かいぎ}は {何時|なんじ}に {終|お}わる＜か＞、 わかりません。','プレゼントは {何|なに}が いい＜か＞、 {考|かんが}えて ください。'],m:['A question inside a sentence: question word + plain form + か. な-adjectives and nouns take no だ.','Una domanda dentro la frase: parola interrogativa + forma piana + か. Aggettivi in な e nomi senza だ.'],pic:'<span>🕐</span><span>🤷</span>'},
{h:'〜か どうか、 〜',x:['{忘年会|ぼうねんかい}に {出席|しゅっせき}する＜か どうか＞、 {返事|へんじ}を ください。'],m:['With no question word: whether or not.','Senza parola interrogativa: se … o no.'],pic:'<span>🍻</span><span>❓</span>'},
{h:'まえに {来|く}る かたち',m:['The plain form goes before か.','Davanti a か va la forma piana.'],tbl:[['','〜か どうか'],['{来|き}ます','{来|く}る＜か どうか＞'],['{正|ただ}しい','{正|ただ}しい＜か どうか＞'],['{必要|ひつよう}[な]','{必要|ひつよう}＜か どうか＞'],['{本当|ほんとう}','{本当|ほんとう}＜か どうか＞']]},
{h:'〜て みます',x:['{新|あたら}しい {靴|くつ}を はい＜て みます＞。','{一度|いちど} お{好|この}み{焼|や}きを {食|た}べ＜て みたいです＞。'],m:['Do it and see what it is like.','Farlo per vedere com’è.'],pic:'<span>👟</span><span>🙂</span>'}
],
pract:{
'いつ・どこ 〜か':[
{p:'✈️🕐❓',a:'{飛行機|ひこうき}が {何時|なんじ}に {出発|しゅっぱつ}するか、 {調|しら}べて ください。',e:'Please check what time the plane departs.',i:'Controlli a che ora parte l’aereo.'},
{p:'🔑❓',a:'かぎを どこに {置|お}いたか、 {忘|わす}れて しまいました。',e:'I’ve forgotten where I put the key.',i:'Ho dimenticato dove ho messo la chiave.'},
{p:'🗣️❓',a:'{部長|ぶちょう}が {何|なん}と {言|い}ったか、 {教|おし}えて ください。',e:'Please tell me what the department manager said.',i:'Mi dica che cosa ha detto il capo.'},
{p:'👥🔢❓',a:'パーティーに {何人|なんにん} {来|く}るか、 わかりますか。',r:'いいえ、 まだ わかりません。',e:'Do you know how many people are coming to the party?',i:'Sai quante persone vengono alla festa?'}],
'〜か どうか':[
{p:'👟📏',a:'サイズが {合|あ}うか どうか、 {確|たし}かめて ください。',e:'Please check whether the size fits.',i:'Verifichi se la taglia va bene.'},
{p:'📝✅❓',a:'{答|こた}えが {正|ただ}しいか どうか、 わかりません。',e:'I don’t know whether the answer is correct.',i:'Non so se la risposta è giusta.'},
{p:'🍻❓',a:'{忘年会|ぼうねんかい}に {出|で}るか どうか、 {早|はや}く {決|き}めて ください。',e:'Please decide soon whether you’ll come to the year-end party.',i:'Decida presto se viene alla festa di fine anno.'},
{p:'🔐❓',a:'かぎを かけたか どうか、 {心配|しんぱい}です。',e:'I’m worried about whether I locked the door.',i:'Mi preoccupa non sapere se ho chiuso a chiave.'}],
'〜て みます':[
{p:'👖❓',a:'この ズボンを はいて みても いいですか。',r:'ええ、 どうぞ こちらで。',e:'May I try on these trousers?',i:'Posso provare questi pantaloni?'},
{p:'📦❓',a:'{重|おも}さを はかって みます。',e:'I’ll weigh it and see.',i:'Provo a pesarlo.'},
{p:'🥘😋',a:'{一度|いちど} お{好|この}み{焼|や}きを {食|た}べて みたいです。',e:'I’d like to try okonomiyaki once.',i:'Vorrei provare l’okonomiyaki una volta.',alt:['お{好|この}み{焼|や}きを {一度|いちど} {食|た}べて みたいです。']},
{p:'🙋📞',a:'もう {一度|いちど} {電話|でんわ}して みます。',e:'I’ll try calling once more.',i:'Provo a telefonare ancora una volta.'}]
},
talk:[
['{日本|にほん}で {何|なに}を して みたいですか。','〜て みたいです。','What would you like to try in Japan?','Che cosa vorresti provare in Giappone?'],
['はじめて {日本語|にほんご}を {話|はな}したのが いつか、 {覚|おぼ}えて いますか。','はい、 〜。 ／ いいえ、 いつか {覚|おぼ}えて いません。','Do you remember when you first spoke Japanese?','Ti ricordi quando hai parlato giapponese per la prima volta?'],
['{来年|らいねん}も {日本|にほん}に いますか。','いるか どうか、 まだ わかりません。','Will you be in Japan next year too?','Sarai in Giappone anche l’anno prossimo?'],
['{出|で}かける まえに、 {何|なに}を {確|たし}かめますか。','〜か どうか、 {確|たし}かめます。','What do you check before going out?','Che cosa controlli prima di uscire?'],
['{駅|えき}まで どのくらい かかるか、 {知|し}って いますか。','はい、 〜{分|ぷん}ぐらいです。 ／ いいえ、 {調|しら}べて みます。','Do you know how long it takes to the station?','Sai quanto ci vuole per arrivare alla stazione?']
],
quiz:[
['{会議|かいぎ}が {何時|なんじ}に {始|はじ}まる＿、 {教|おし}えて ください。',['か','か どうか','と'],'Question word + … か','Parola interrogativa + … か'],
['{彼|かれ}が {来|く}る＿、 わかりません。',['か どうか','どうか','と'],'No question word: か どうか','Senza parola interrogativa: か どうか'],
['この {話|はなし}は {本当|ほんとう}＿ どうか、 わかりません。',['か','だか','なか'],'Noun + か, with no だ','Nome + か, senza だ'],
['{日本|にほん}の お{菓子|かし}を ＿ みました。',['{食|た}べて','{食|た}べ','{食|た}べた'],'て-form + みます','Forma in て + みます'],
['この {靴|くつ}を はいて ＿ いいですか。',['みても','みては','みる'],'〜て みても いいですか = may I try?','〜て みても いいですか = posso provare?'],
['{誕生日|たんじょうび}が ＿か、 {忘|わす}れました。',['いつ','どう','だれ'],'いつか = when it is','いつか = quando è'],
['{荷物|にもつ}の {重|おも}さを ＿。 ⚖️',['はかります','かぞえます','あいます'],'はかります = measure, weigh','はかります = misurare, pesare'],
['{人|ひと}を ＿。 {1|いち}、 {2|に}、 {3|さん}…',['かぞえます','はかります','よいます'],'かぞえます = count','かぞえます = contare'],
['{飛行機|ひこうき}は {9時|くじ}に {東京|とうきょう}を ＿。 🛫',['しゅっぱつします','とうちゃくします','たしかめます'],'しゅっぱつします = depart','しゅっぱつします = partire'],
['{表|おもて} ↔ ＿',['うら','きず','ひつよう'],'Opposites: front ↔ back','Contrari: davanti ↔ dietro'],
['🍻 {12月|じゅうにがつ}に ＿を します。',['ぼうねんかい','しんねんかい','コンテスト'],'ぼうねんかい = year-end party','ぼうねんかい = festa di fine anno']
]
};
