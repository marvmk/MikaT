window.LESSON={
no:25,
title:['〜たら・〜ても','if and even if','se e anche se'],
labels:{'どうし':['verbs','verbi'],'めいし':['nouns','nomi'],'〜たら（if）':['if …','se …'],'〜たら（when）':['when, after','quando, dopo che'],'〜ても':['even if','anche se'],'{気持|きも}ち':['feelings','sentimenti']},
scene:A=>`<path fill="#ffd97d" d="M0 0h500v430H0z"/><path fill="#5d7392" d="M500 0h500v430H500z"/><circle cx="210" cy="74" r="44" fill="#f77f00"/><g stroke="#f77f00" stroke-width="10" stroke-linecap="round"><path d="M210 14V0M140 74h-22M280 74h22M162 26l-14-14M258 26l14-14M162 122l-14 14M258 122l14 14"/></g><path d="M0 206h500v224H0z" fill="#8ab17d"/><path d="M500 206h500v224H500z" fill="#4d7a66"/><g fill="#8fa5c2"><ellipse cx="700" cy="40" rx="90" ry="28"/><ellipse cx="770" cy="28" rx="70" ry="26"/><ellipse cx="900" cy="48" rx="80" ry="24"/></g><g stroke="#bfe0f7" stroke-width="6" stroke-linecap="round"><path d="M650 84l-8 24M700 90l-8 24M750 84l-8 24M810 90l-8 24M870 84l-8 24M930 90l-8 24M670 134l-8 24M780 134l-8 24M850 138l-8 24M910 134l-8 24"/></g>${A.person(430,136,1.02,{top:'#d1495b',skin:'#ffd9bd'})}${A.person(588,146,1.02,{top:'#f2c14e',long:1,skin:'#e8b088',hair:'#2a1c17'})}<path d="M486 78q8-66 104-68 92 4 104 70-18-14-36 0-16-16-34 0-18-16-36 0-16-14-34 0-16-14-34 0-16-14-34-2z" fill="#d1495b"/><path d="M590 78v22" stroke="#1c2340" stroke-width="6"/>`,
hero:{q:'あした {雨|あめ}が {降|ふ}ったら、 どう しますか。',a:[['うち','home','casa','{雨|あめ}が {降|ふ}ったら、 うちに います。'],['でかけます','go out','uscire','{雨|あめ}が {降|ふ}っても、 {出|で}かけます。']]},
words:{
'どうし':[['🤔','かんがえます','think, consider','pensare, considerare'],['🚉🏁','つきます','arrive [at the station]','arrivare [alla stazione]'],['🎓🌍','りゅうがくします','study abroad','studiare all’estero'],['👴👵','とります','grow old','invecchiare'],['💪✨','がんばります','do one’s best','fare del proprio meglio']],
'めいし':[['🏞️','いなか','countryside, hometown','campagna, paese natale'],['🏛️🌍','たいしかん','embassy','ambasciata'],['💼🚅','てんきん','transfer','trasferimento (di lavoro)'],['🌏','もし [〜たら]','if','se (ipotesi)'],['💯','いくら [〜ても]','however much','per quanto']]
},
pats:[
{h:'〜たら ／ 〜ても',m:['た-form + ら = if, when. て-form + も = even if.','Forma in た + ら = se, quando. Forma in て + も = anche se.'],tbl:[['','〜たら','〜ても'],['{降|ふ}ります','{降|ふ}っ＜たら＞','{降|ふ}っ＜ても＞'],['ありません','なかっ＜たら＞','なくて＜も＞'],['{安|やす}い','{安|やす}かっ＜たら＞','{安|やす}くて＜も＞'],['ひま ／ {雨|あめ}','ひまだっ＜たら＞','{雨|あめ}で＜も＞']]},
{h:'もし 〜たら、 〜',x:['もし お{金|かね}が あっ＜たら＞、 {旅行|りょこう}したいです。'],m:['If …. もし shows it is only an idea.','Se …. もし indica che è solo un’ipotesi.'],pic:'<span>💰</span><span>✈️</span>'},
{h:'〜たら、 〜（when）',x:['{10時|じゅうじ}に なっ＜たら＞、 {出|で}かけましょう。'],m:['When something certain has happened, then do the next thing.','Quando una cosa certa è avvenuta, si fa la successiva.'],pic:'<span>🕙</span><span>🚶</span>'},
{h:'〜ても、 〜',x:['{雨|あめ}が {降|ふ}っ＜ても＞、 {出|で}かけます。','いくら {考|かんが}え＜ても＞、 わかりません。'],m:['Even if …, the result does not change. いくら 〜ても = however much.','Anche se …, il risultato non cambia. いくら 〜ても = per quanto.'],pic:'<span>🌧️</span><span>🚶</span>'}
],
pract:{
'〜たら（if）':[
{p:'🌧️🏠',a:'{雨|あめ}が {降|ふ}ったら、 {出|で}かけません。',e:'If it rains, I won’t go out.',i:'Se piove, non esco.'},
{p:'💰✈️',a:'もし お{金|かね}が あったら、 {旅行|りょこう}したいです。',e:'If I had money, I’d want to travel.',i:'Se avessi i soldi, vorrei viaggiare.'},
{p:'🏷️🛒',a:'{安|やす}かったら、 パソコンを {買|か}いたいです。',e:'If it’s cheap, I want to buy a PC.',i:'Se costa poco, vorrei comprare un computer.'},
{p:'😌🤝',a:'ひまだったら、 {手伝|てつだ}って ください。',e:'If you’re free, please help me.',i:'Se sei libero, aiutami per favore.'}],
'〜たら（when）':[
{p:'🏠🛀',a:'うちへ {帰|かえ}ったら、 すぐ おふろに {入|はい}ります。',e:'When I get home, I’ll take a bath right away.',i:'Appena torno a casa, faccio il bagno.'},
{p:'🚉📞',a:'{駅|えき}に {着|つ}いたら、 {電話|でんわ}を ください。',e:'Please call me when you arrive at the station.',i:'Quando arrivi alla stazione, chiamami.'},
{p:'🎓❓',a:'{大学|だいがく}を {出|で}たら、 {何|なに}を しますか。',r:'{留学|りゅうがく}したいです。',e:'What will you do after graduating?',i:'Che cosa farai dopo la laurea?'}],
'〜ても':[
{p:'🌧️🚶',a:'{雨|あめ}が {降|ふ}っても、 {出|で}かけます。',e:'Even if it rains, I’ll go out.',i:'Anche se piove, esco.'},
{p:'🏃✍️',a:'{忙|いそが}しくても、 {毎日|まいにち} {日本語|にほんご}を {勉強|べんきょう}します。',e:'Even if I’m busy, I study Japanese every day.',i:'Anche se ho da fare, studio giapponese ogni giorno.',alt:['{忙|いそが}しくても、 {日本語|にほんご}を {毎日|まいにち} {勉強|べんきょう}します。']},
{p:'📅💼❓',a:'{日|にち}ようびでも、 {働|はたら}きますか。',r:'はい、 {日|にち}ようびでも、 {働|はたら}きます。',e:'Do you work even on Sundays?',i:'Lavori anche di domenica?'},
{p:'💭❓',a:'いくら {考|かんが}えても、 わかりません。',e:'However much I think, I don’t understand.',i:'Per quanto ci pensi, non capisco.'}]
},
talk:[
['もし {1億円|いちおくえん} あったら、 {何|なに}を したいですか。','〜たいです。','If you had 100 million yen, what would you want to do?','Se avessi 100 milioni di yen, che cosa vorresti fare?'],
['あした いい {天気|てんき}だったら、 {何|なに}を しますか。','〜ます。','What will you do if the weather is nice tomorrow?','Che cosa farai se domani c’è bel tempo?'],
['{国|くに}へ {帰|かえ}ったら、 {何|なに}を したいですか。','〜たいです。','What do you want to do when you go back to your country?','Che cosa vuoi fare quando torni nel tuo Paese?'],
['{病気|びょうき}でも、 {会社|かいしゃ}へ {行|い}きますか。','はい、 {行|い}きます。 ／ いいえ、 {休|やす}みます。','Do you go to work even if you are sick?','Vai al lavoro anche se sei malato?'],
['{年|とし}を とったら、 どこに {住|す}みたいですか。','〜に {住|す}みたいです。','Where do you want to live when you are old?','Dove vuoi vivere da anziano?']
],
quiz:[
['{雨|あめ}が ＿、 {行|い}きません。',['ふったら','ふっても','ふるたら'],'た-form + ら = if','Forma in た + ら = se'],
['{雨|あめ}が ＿、 {行|い}きます。',['ふっても','ふるても','ふっては'],'て-form + も = even if','Forma in て + も = anche se'],
['＿、 {買|か}います。 （🏷️ if it’s cheap）',['やすかったら','やすいだら','やすいたら'],'い → かったら','い → かったら'],
['＿、 {手伝|てつだ}って ください。 （if you are free）',['ひまだったら','ひまかったら','ひまなら だ'],'な-adjective: だったら','Aggettivo in な: だったら'],
['{高|たか}＿、 {買|か}います。 （even if it’s expensive）',['くても','いでも','かっても'],'い → くても','い → くても'],
['＿ お{金|かね}が あったら、 {旅行|りょこう}したいです。',['もし','いくら','まだ'],'もし = if (supposing)','もし = se (ipotesi)'],
['＿ {飲|の}んでも、 {元気|げんき}に なりません。',['いくら','もし','もう'],'いくら 〜ても = however much','いくら 〜ても = per quanto'],
['{駅|えき}に ＿、 {電話|でんわ}を ください。',['ついたら','ついても','つくと も'],'When you arrive, then …','Quando arrivi, allora …'],
['{日|にち}ようび＿、 {働|はたら}きます。 （even on Sundays）',['でも','たら','だら'],'Noun + でも','Nome + でも'],
['✈️🎓 アメリカに ＿。',['りゅうがくします','てんきんします','つきません'],'りゅうがくします = study abroad','りゅうがくします = studiare all’estero'],
['あした テストです。 ＿。',['がんばります','とります','つきます'],'がんばります = do one’s best','がんばります = impegnarsi al massimo']
]
};
