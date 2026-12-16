window.LESSON={
no:1,
title:['じこしょうかい','introducing yourself','presentarsi'],
labels:{'しごと':['jobs','lavori'],'ばしょ':['places','luoghi'],'{人|ひと}・あいさつ':['people, greetings','persone, saluti'],'〜です':['I am …','sono …'],'〜じゃありません':['I am not …','non sono …'],'〜も／〜の':['also, of','anche, di'],'〜ですか':['questions','domande']},
scene:A=>`<path fill="#ffd166" d="M0 0h1000v430H0z"/><path fill="#ef8354" d="M0 250h1000v180H0z"/><path d="M60 60h150v190H60zM800 120h150v130H800z" fill="#fff3d0"/><path d="M240 110h110v140H240zM660 70h120v180H660z" fill="#f7b538"/><g fill="#4f8fc0"><path d="M80 80h30v34H80zM125 80h30v34h-30zM170 80h24v34h-24zM80 134h30v34H80zM125 134h30v34h-30zM170 134h24v34h-24zM680 92h34v30h-34zM728 92h34v30h-34zM680 140h34v30h-34zM728 140h34v30h-34zM820 142h30v30h-30zM866 142h30v30h-30z"/></g>${A.person(400,118,1.15,{top:'#1b62a8'})}${A.person(600,118,1.15,{top:'#b3315f',long:1,skin:'#e8b088',hair:'#2a1c17'})}${A.person(130,200,1.1,{top:'#2f7d5b',skin:'#a86a43',hair:'#1e1414'})}${A.person(870,200,1.1,{top:'#6b3fa0',long:1,skin:'#ffe1cc',hair:'#b4602a'})}`,
hero:{q:'わたしは {学生|がくせい}です。 あなたは？',a:[['{学生|がくせい}','student','studente','わたしも {学生|がくせい}です。'],['かいしゃいん','company employee','impiegato/a','わたしは {会社員|かいしゃいん}です。']]},
words:{
'しごと':[['👩‍🏫','{先生|せんせい}','teacher','insegnante'],['🧑‍🎓','{学生|がくせい}','student','studente'],['💼','{会社員|かいしゃいん}','company employee','impiegato/a'],['💴','{銀行員|ぎんこういん}','bank employee','impiegato/a di banca'],['🧑‍⚕️','{医者|いしゃ}','doctor','medico'],['🧑‍🔬','{研究者|けんきゅうしゃ}','researcher','ricercatore, ricercatrice'],['⚙️','エンジニア','engineer','ingegnere']],
'ばしょ':[['🏛️','{大学|だいがく}','university','università'],['🏥','{病院|びょういん}','hospital','ospedale'],['🏢','{会社|かいしゃ}','company','azienda, ditta'],['🏦','{銀行|ぎんこう}','bank','banca']],
'{人|ひと}・あいさつ':[['🙋','わたし','I','io'],['🫵','あなた','you','tu, Lei'],['🧍','あの {人|ひと}','that person','quella persona'],['❓','だれ','who','chi'],['🎂','なんさい','how old','quanti anni'],['🤝','はじめまして','nice to meet you','piacere'],['🙇','どうぞ よろしく','pleased to meet you','molto piacere']]
},
pats:[
{h:'〜は 〜です',x:['わたし＜は＞ エンジニア＜です＞。'],m:['A is B. は is read “wa”.','A è B. は si legge “wa”.'],pic:'<span>🙋</span><span>⚙️</span>'},
{h:'〜は 〜じゃありません',x:['わたしは {学生|がくせい}＜じゃありません＞。'],m:['A is not B.','A non è B.'],pic:'<span>🙅</span><span>🎓</span>'},
{h:'〜ですか',x:['あの {人|ひと}は {先生|せんせい}です＜か＞。','はい、 {先生|せんせい}です。 ／ いいえ、 {学生|がくせい}です。'],m:['Add か to ask. The word order does not change.','Aggiungi か per fare una domanda. L’ordine delle parole non cambia.'],pic:'<span>❓</span><span>👩‍🏫</span>'},
{h:'〜も',x:['わたしは {会社員|かいしゃいん}です。','グプタさん＜も＞ {会社員|かいしゃいん}です。'],m:['Also. も takes the place of は.','Anche. も sostituisce は.'],pic:'<span>💼</span><span>💼</span>'},
{h:'〜の',x:['ミラーさんは さくら{大学|だいがく}＜の＞ {学生|がくせい}です。'],m:['の joins two nouns: a student of Sakura University.','の unisce due nomi: uno studente dell’università Sakura.'],pic:'<span>🏛️</span><span>🧑‍🎓</span>'}
],
pract:{
'〜です':[
{p:'🙋🇺🇸',a:'わたしは マイク・ミラーです。',e:'I am Mike Miller.',i:'Sono Mike Miller.'},
{p:'💼',a:'わたしは {会社員|かいしゃいん}です。',e:'I am a company employee.',i:'Sono un impiegato.'},
{p:'👩‍🏫',a:'あの {人|ひと}は {先生|せんせい}です。',e:'That person is a teacher.',i:'Quella persona è un’insegnante.'},
{p:'🤝',a:'はじめまして。 わたしは ミラーです。 どうぞ よろしく。',e:'How do you do? I am Miller. Pleased to meet you.',i:'Piacere. Sono Miller. Molto lieto.'}],
'〜じゃありません':[
{p:'🎓❌',a:'わたしは {学生|がくせい}じゃありません。',e:'I am not a student.',i:'Non sono uno studente.'},
{p:'🧑‍⚕️❌',a:'サントスさんは {医者|いしゃ}じゃありません。',e:'Mr. Santos is not a doctor.',i:'Il signor Santos non è un medico.'},
{p:'⚙️❌',a:'あの {人|ひと}は エンジニアじゃありません。',e:'That person is not an engineer.',i:'Quella persona non è un ingegnere.'}],
'〜も／〜の':[
{p:'💼💼',a:'グプタさんも {会社員|かいしゃいん}です。',e:'I am a company employee. Mr. Gupta is one too.',i:'Io sono un impiegato. Anche il signor Gupta lo è.'},
{p:'🏛️🧑‍🎓',a:'テレザさんは さくら{大学|だいがく}の {学生|がくせい}です。',e:'Teresa is a student at Sakura University.',i:'Teresa è una studentessa dell’università Sakura.'},
{p:'🏢💼',a:'ミラーさんは IMCの {社員|しゃいん}です。',e:'Mr. Miller is an employee of IMC.',i:'Il signor Miller è un dipendente della IMC.'}],
'〜ですか':[
{p:'❓👩‍🏫',a:'あの {人|ひと}は {先生|せんせい}ですか。',r:'いいえ、 {学生|がくせい}です。',e:'Is that person a teacher?',i:'Quella persona è un’insegnante?'},
{p:'❓🧍',a:'あの {人|ひと}は だれですか。',r:'ミラーさんです。',e:'Who is that person?',i:'Chi è quella persona?'},
{p:'❓🎂',a:'テレザちゃんは なんさいですか。',r:'{9|きゅう}さいです。',e:'How old is Teresa?',i:'Quanti anni ha Teresa?'}]
},
talk:[
['はじめまして。 わたしは 〜です。','はじめまして。 〜です。 どうぞ よろしく。','Introduce yourself.','Presentati.'],
['{会社員|かいしゃいん}ですか。','はい、 {会社員|かいしゃいん}です。 ／ いいえ、 〜です。','Are you a company employee?','Sei un impiegato?'],
['{日本人|にほんじん}ですか。','いいえ、 {日本人|にほんじん}じゃありません。 〜{人|じん}です。','Are you Japanese?','Sei giapponese?'],
['{先生|せんせい}は {医者|いしゃ}ですか。','いいえ、 {医者|いしゃ}じゃありません。','Is your teacher a doctor?','Il tuo insegnante è un medico?'],
['あの {人|ひと}は だれですか。','〜さんです。','Who is that person? (Point to a picture.)','Chi è quella persona? (Indica una foto.)']
],
quiz:[
['わたし＿ {学生|がくせい}です。',['は','の','か'],'は marks the topic.','は indica di chi o di che cosa si parla.'],
['わたしは {会社員|かいしゃいん}です。 グプタさん＿ {会社員|かいしゃいん}です。',['も','の','か'],'も = also','も = anche'],
['ミラーさんは IMC＿ {社員|しゃいん}です。',['の','は','も'],'の joins two nouns.','の unisce due nomi.'],
['あの {人|ひと}は {先生|せんせい}です＿。',['か','の','も'],'か makes a question.','か forma una domanda.'],
['「{学生|がくせい}ですか。」「いいえ、 {学生|がくせい}＿。」',['じゃありません','です','ですか'],'After いいえ: 〜じゃありません','Dopo いいえ: 〜じゃありません'],
['「あの {人|ひと}は ＿ですか。」「ミラーさんです。」',['だれ','なんさい','はい'],'だれ = who','だれ = chi'],
['「テレザちゃんは ＿ですか。」「{9|きゅう}さいです。」',['なんさい','だれ','わたし'],'なんさい = how old','なんさい = quanti anni'],
['＿。 わたしは ミラーです。 どうぞ よろしく。',['はじめまして','いいえ','だれ'],'Say はじめまして when you first meet.','はじめまして si dice al primo incontro.'],
['🧑‍⚕️ あの {人|ひと}は ＿です。',['{医者|いしゃ}','エンジニア','{銀行員|ぎんこういん}'],'いしゃ = doctor','いしゃ = medico'],
['さくら＿の {学生|がくせい}です。',['{大学|だいがく}','{医者|いしゃ}','{会社員|かいしゃいん}'],'だいがく = university','だいがく = università'],
['「{会社員|かいしゃいん}ですか。」「＿、 {会社員|かいしゃいん}です。」',['はい','いいえ','だれ'],'はい = yes','はい = sì']
]
};
