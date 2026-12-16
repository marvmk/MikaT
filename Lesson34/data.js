window.LESSON={
no:34,
title:['〜とおりに・〜あとで','step by step','passo dopo passo'],
kanji:'n4',
labels:{'どうし':['verbs','verbi'],'けいようし':['adjectives','aggettivi'],'めいし・ほか':['nouns, others','nomi, altro'],'〜とおりに':['exactly as','proprio come'],'〜あとで':['after','dopo'],'〜て ／ 〜ないで':['with, without doing','con, senza fare']},
scene:A=>`<path fill="#fde2e4" d="M0 0h1000v430H0z"/><path fill="#c98f6b" d="M0 206h1000v224H0z"/><path fill="#a8714f" d="M0 198h1000v12H0z"/>${A.person(370,118,1.1,{top:'#e07a5f',long:1,skin:'#ffd9bd'})}<path d="M334 162h72v60h-72z" fill="#fff"/>${A.person(640,118,1.1,{top:'#3d5a80',skin:'#e8b088',hair:'#2a1c17'})}<path d="M604 162h72v60h-72z" fill="#fff"/><g transform="translate(452 24)"><path d="M0 0h108v128H0z" fill="#fff"/><path d="M14 18h16v16H14zM14 52h16v16H14zM14 86h16v16H14z" fill="#e07a5f"/><path d="M42 26h52M42 60h52M42 94h40" stroke="#8d99a6" stroke-width="7" stroke-linecap="round"/></g><g transform="translate(90 104)"><path d="M10 40h130v46q0 14-14 14H24q-14 0-14-14z" fill="#3d405b"/><path d="M0 32h150v14H0z" fill="#22243a"/><path d="M40 18q-10-14 0-28M76 18q-10-14 0-28M112 18q-10-14 0-28" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/></g><g transform="translate(800 96)"><path d="M0 20h44v84H0z" fill="#3b1f12"/><path d="M12 0h20v22H12z" fill="#c1121f"/><path d="M0 46h44v30H0z" fill="#fff"/><path d="M76 46h66v42q0 16-16 16H92q-16 0-16-16z" fill="#fff"/><path d="M76 46h66v10H76z" fill="#81b29a"/></g>`,
hero:{q:'どう やって {作|つく}りますか。',a:[['{説明書|せつめいしょ}','instructions','istruzioni','{説明書|せつめいしょ}の とおりに {作|つく}ります。'],['{先生|せんせい}','the teacher','l’insegnante','{先生|せんせい}が {言|い}った とおりに {作|つく}ります。']]},
words:{
'どうし':[['🦷🪥','[はを] みがきます','brush [one’s teeth]','lavarsi [i denti]'],['🧱','くみたてます','assemble','montare / assemblare'],['📂','おります','bend, fold','piegare'],['💡','きが つきます','become aware of','accorgersi di'],['🥣','[しょうゆを] つけます','put [in soy sauce]','mettere [nella soia]'],['🔎','みつかります','[a key] be found','[chiave] viene trovata'],['👔','[ネクタイを] します','put on [a tie]','mettere [la cravatta]'],['❓','しつもんします','ask a question','fare una domanda']],
'けいようし':[['🥢','ほそい','thin [objects]','sottile'],['🥖','ふとい','thick [objects]','grosso / spesso']],
'めいし・ほか':[['💃','ぼんおどり','Bon festival dance','danza del festival Bon'],['🏋️','スポーツクラブ','sports club','club sportivo'],['🪑','かぐ','furniture','mobili / arredamento'],['🔑','キー','key','chiave'],['🚗🎗️','シートベルト','seat belt','cintura di sicurezza'],['📖🛠️','せつめいしょ','manual / instructions','manuale / istruzioni'],['📊','ず','figure / drawing','figura / disegno'],['➡️','やじるし','arrow','freccia'],['⬜','しろ','white','bianco'],['🟥','あか','red','rosso'],['🟦','あお','blue','blu'],['⬛🟦','こん','navy blue','blu scuro / navy'],['🟨','きいろ','yellow','giallo'],['🟫','ちゃいろ','brown','marrone'],['🥣🖤','しょうゆ','soy sauce','salsa di soia'],['🥫','ソース','sauce','salsa'],['🤵','おきゃく','guest / customer','ospite / cliente'],['🌃','ゆうべ','last night','ieri sera']]
},
pats:[
{h:'〜とおりに',x:['わたしが {言|い}う ＜とおりに＞ {書|か}いて ください。','{番号|ばんごう}＜の とおりに＞ ボタンを {押|お}します。'],m:['Exactly as. Verb in the dictionary or た-form, or noun + の.','Proprio come. Verbo nella forma del dizionario o in た, oppure nome + の.'],pic:'<span>👩‍🏫</span><span>✍️</span>'},
{h:'〜あとで',x:['{仕事|しごと}が {終|お}わった ＜あとで＞、 {飲|の}みに {行|い}きます。','{食事|しょくじ}＜の あとで＞、 コーヒーを {飲|の}みます。'],m:['After. Verb in the た-form, or noun + の. 〜てから stresses “right after”.','Dopo. Verbo nella forma in た, oppure nome + の. 〜てから sottolinea “subito dopo”.'],pic:'<span>💼</span><span>🍺</span>'},
{h:'〜て 〜 ／ 〜ないで 〜',x:['かさを {持|も}っ＜て＞ {出|で}かけます。','{砂糖|さとう}を {入|い}れ＜ないで＞ コーヒーを {飲|の}みます。'],m:['In what state you do something: with, or without.','In quale stato si fa qualcosa: con, o senza.'],pic:'<span>☂️</span><span>🚶</span>'},
{h:'〜ないで、 〜（かわりに）',x:['{日|にち}ようびは どこも {行|い}か＜ないで＞、 うちで {休|やす}みます。'],m:['Instead of doing one thing, you do the other.','Invece di fare una cosa, se ne fa un’altra.'],pic:'<span>🙅</span><span>🏠</span>'}
],
pract:{
'〜とおりに':[
{p:'🗣️✍️',a:'わたしが {言|い}う とおりに {書|か}いて ください。',e:'Please write exactly as I say.',i:'Scriva proprio come dico io.'},
{p:'📖🪑',a:'{説明書|せつめいしょ}の とおりに いすを {組|く}み{立|た}てました。',e:'I assembled the chair following the instructions.',i:'Ho montato la sedia seguendo le istruzioni.'},
{p:'👀💃',a:'わたしが やる とおりに やって ください。',e:'Please do it exactly as I do.',i:'Faccia proprio come faccio io.'},
{p:'👩🍳',a:'{母|はは}に {習|なら}った とおりに {料理|りょうり}を {作|つく}りました。',e:'I cooked the way I learned from my mother.',i:'Ho cucinato come mi ha insegnato mia madre.'}],
'〜あとで':[
{p:'🍚🪥',a:'ごはんを {食|た}べた あとで、 {歯|は}を みがきます。',e:'I brush my teeth after eating.',i:'Dopo aver mangiato mi lavo i denti.'},
{p:'💼🍺',a:'{仕事|しごと}の あとで、 {飲|の}みに {行|い}きませんか。',r:'ええ、 {行|い}きましょう。',e:'Would you like to go for a drink after work?',i:'Ti va di andare a bere qualcosa dopo il lavoro?'},
{p:'⚽💧',a:'スポーツクラブへ {行|い}った あとで、 {水|みず}を たくさん {飲|の}みます。',e:'I drink a lot of water after going to the sports club.',i:'Dopo essere andato al club sportivo bevo molta acqua.'}],
'〜て ／ 〜ないで':[
{p:'☂️🚶',a:'かさを {持|も}って {出|で}かけます。',e:'I go out with an umbrella.',i:'Esco con l’ombrello.'},
{p:'☕🍬❌',a:'{砂糖|さとう}を {入|い}れないで コーヒーを {飲|の}みます。',e:'I drink coffee without sugar.',i:'Bevo il caffè senza zucchero.'},
{p:'🥣🍣',a:'しょうゆを つけて {食|た}べて ください。',e:'Please eat it with soy sauce.',i:'Lo mangi con la salsa di soia.'},
{p:'💡😴',a:'ゆうべは {電気|でんき}を {消|け}さないで {寝|ね}て しまいました。',e:'Last night I fell asleep without turning off the light.',i:'Ieri sera mi sono addormentato senza spegnere la luce.'},
{p:'🚌❌🚶',a:'バスに {乗|の}らないで、 {駅|えき}まで {歩|ある}きます。',e:'I walk to the station instead of taking the bus.',i:'Invece di prendere l’autobus vado in stazione a piedi.'}]
},
talk:[
['うちへ {帰|かえ}った あとで、 {何|なに}を しますか。','〜た あとで、 〜ます。','What do you do after you get home?','Che cosa fai dopo essere tornato a casa?'],
['コーヒーに {何|なに}を {入|い}れますか。','〜を {入|い}れて {飲|の}みます。 ／ {何|なに}も {入|い}れないで {飲|の}みます。','What do you put in your coffee?','Che cosa metti nel caffè?'],
['あなたの {国|くに}の {料理|りょうり}の {作|つく}り{方|かた}を {教|おし}えて ください。','まず 〜。 {次|つぎ}に 〜。 それから 〜。','Explain how to cook a dish from your country.','Spiega come si prepara un piatto del tuo Paese.'],
['{朝|あさ}ごはんを {食|た}べないで {出|で}かける ことが ありますか。','はい、 ときどき あります。 ／ いいえ、 ありません。','Do you ever leave home without eating breakfast?','Ti capita di uscire senza fare colazione?'],
['わたしが {言|い}う とおりに、 {絵|え}を かいて ください。','（{丸|まる}、 {三角|さんかく}、 {四角|しかく}…）','Draw a picture exactly as I say. (Teacher gives instructions.)','Disegna proprio come dico io. (L’insegnante dà le istruzioni.)']
],
quiz:[
['{先生|せんせい}が ＿ とおりに {書|か}きました。',['{言|い}った','{言|い}って','{言|い}い'],'た-form + とおりに','Forma in た + とおりに'],
['{説明書|せつめいしょ}＿ とおりに {組|く}み{立|た}てて ください。',['の','が','に'],'Noun + の とおりに','Nome + の とおりに'],
['ごはんを ＿ あとで、 {薬|くすり}を {飲|の}みます。',['{食|た}べた','{食|た}べる','{食|た}べて'],'た-form + あとで','Forma in た + あとで'],
['{会議|かいぎ}＿ あとで、 {電話|でんわ}します。',['の','が','を'],'Noun + の あとで','Nome + の あとで'],
['{牛乳|ぎゅうにゅう}を ＿ {紅茶|こうちゃ}を {飲|の}みます。 🥛❌',['{入|い}れないで','{入|い}れなくて','{入|い}れない'],'Without doing: 〜ないで','Senza fare: 〜ないで'],
['めがねを ＿ {本|ほん}を {読|よ}みます。 👓',['かけて','かける','かけた'],'With glasses on: かけて','Con gli occhiali: かけて'],
['{日|にち}ようびは {働|はたら}かないで、 {家族|かぞく}と ＿。',['{休|やす}みます','{働|はたら}きます','{会社|かいしゃ}へ {行|い}きます'],'Not working, but resting','Invece di lavorare, si riposa'],
['{歯|は}を ＿。 🪥',['みがきます','おります','つけます'],'はを みがきます = brush one’s teeth','はを みがきます = lavarsi i denti'],
['{細|ほそ}い ↔ ＿',['ふとい','ながい','たかい'],'Opposites: thin ↔ thick','Contrari: sottile ↔ grosso'],
['{車|くるま}に {乗|の}ったら、 ＿を して ください。',['シートベルト','ソース','やじるし'],'シートベルト = seat belt','シートベルト = cintura di sicurezza'],
['🍣 すしに ＿を つけます。',['しょうゆ','ちゃいろ','かぐ'],'しょうゆ = soy sauce','しょうゆ = salsa di soia']
]
};
