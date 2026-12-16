window.LESSON={
no:43,
title:['〜そうです・〜てきます','it looks like, go and do','sembra, vado a fare'],
kanji:'n4',
labels:{'どうし':['verbs','verbi'],'けいようし':['adjectives','aggettivi'],'{雨|あめ}が {降|ふ}りそうです':['about to happen','sta per succedere'],'おいしそうです':['it looks …','sembra …'],'〜て きます':['go, do it, and come back','vado a fare e torno'],'〜そうです':['it looks …','sembra …']},
scene:A=>`<path fill="#9fb8ad" d="M0 0h1000v430H0z"/><path fill="#4f6d7a" d="M0 200h1000v230H0z"/><g fill="#5b6f80"><ellipse cx="640" cy="42" rx="92" ry="34"/><ellipse cx="560" cy="54" rx="60" ry="26"/><ellipse cx="720" cy="56" rx="62" ry="24"/></g><path d="M650 66l-22 40h18l-12 34 38-48h-20l16-26z" fill="#ffd166"/><g transform="translate(700 106)"><path d="M0 84L14 34h88l14 50z" fill="#fff"/><path d="M8 34q0-24 24-22 4-24 28-20 26-4 28 18 24 0 20 24z" fill="#f7b7c5"/><circle cx="58" cy="-14" r="13" fill="#c1121f"/><path d="M8 58h100" stroke="#f2a65a" stroke-width="10"/></g>${A.person(440,122,1.12,{top:'#ffd166',long:1,skin:'#e8b088',hair:'#2a1c17'})}<g transform="translate(170 64)"><path d="M0 0h130v34H0z" fill="#8a5a3b"/><path d="M0 34h130v12H0z" fill="#6b4226"/><path d="M96 46v14" stroke="#6b4226" stroke-width="5"/><path d="M24 100l40-18 34 30-40 20z" fill="#e76f51" transform="rotate(-14 60 104)"/><path d="M14 70v16M46 62v14M112 78v18" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`,
hero:{q:'{今日|きょう}の {天気|てんき}は どうですか。',a:[['☁️','dark clouds','nuvole scure','{今|いま}にも {雨|あめ}が {降|ふ}りそうです。'],['🌤️','blue sky','cielo sereno','{晴|は}れそうです。 ちょっと {散歩|さんぽ}して きます。']]},
words:{
'どうし':[['📈','ふえます','increase','aumentare'],['📉','へります','decrease','diminuire'],['🆙','あがります','rise','alzarsi / salire'],['🔽','さがります','fall','scendere / cadere'],['✂️','きれます','break, snap','rompersi / spezzarsi'],['🔘❌','とれます','come off','staccarsi'],['📦📉','おちます','fall down','cadere (bagaglio)'],['⛽❌','なくなります','run out','esaurirsi / finire']],
'けいようし':[['💪','じょうぶ','strong','forte / resistente'],['👽','へん','strange','strano'],['🍀','しあわせ','happy','felice / fortunato'],['🍛','からい','hot, spicy','piccante'],['🥱','つまらない','boring','noioso'],['🧥','コート','coat','cappotto']]
},
pats:[
{h:'〜そうです（{動詞|どうし}）',x:['{今|いま}にも {雨|あめ}が {降|ふ}り＜そうです＞。','シャツの ボタンが とれ＜そうです＞よ。'],m:['It looks as if it’s about to happen. ます-form without ます + そうです.','Sembra che stia per succedere. Forma in ます senza ます + そうです.'],pic:'<span>☁️</span><span>☔</span>'},
{h:'〜そうです（{形容詞|けいようし}）',x:['この {料理|りょうり}は {辛|から}＜そうです＞。','{彼女|かのじょ}は {頭|あたま}が よさ＜そうです＞。'],m:['It looks …, judging by appearance. You haven’t tried it yet. You can’t use it for things obvious at a glance: きれい, あかい.','Sembra …, a giudicare dall’aspetto. Non si usa per cose evidenti: きれい, あかい.'],pic:'<span>🍛</span><span>🌶️</span>'},
{h:'かたち',m:['Take off ます, い or な, then add そうです. いい becomes よさそう.','Si toglie ます, い o な e si aggiunge そうです. いい diventa よさそう.'],tbl:[['','〜そうです'],['{落|お}ちます','{落|お}ち＜そうです＞'],['おいしい','おいし＜そうです＞'],['いい','よさ＜そうです＞'],['{丈夫|じょうぶ}[な]','{丈夫|じょうぶ}＜そうです＞']]},
{h:'〜て きます',x:['ちょっと たばこを {買|か}っ＜て きます＞。','{台所|だいどころ}から コップを {取|と}っ＜て きます＞。'],m:['Go, do it, and come back. Say it when you leave for a moment.','Andare, fare una cosa e tornare. Si dice quando ci si allontana per un momento.'],pic:'<span>🏃</span><span>🔙</span>'}
],
pract:{
'{雨|あめ}が {降|ふ}りそうです':[
{p:'☁️☔ {降|ふ}ります',a:'{今|いま}にも {雨|あめ}が {降|ふ}りそうです。',e:'It looks like it’s going to rain any moment.',i:'Sembra che stia per piovere.'},
{p:'📦😱 {落|お}ちます',a:'あっ、 {荷物|にもつ}が {落|お}ちそうですよ。',e:'Oh, the luggage looks like it’s going to fall!',i:'Ah, il bagaglio sta per cadere!'},
{p:'⛽📉 なくなります',a:'ガソリンが なくなりそうです。',e:'We’re about to run out of petrol.',i:'La benzina sta per finire.'},
{p:'📈🌡️ ふえます',a:'これから {子|こ}どもの {数|かず}は ふえそうです。',e:'It looks as if the number of children will increase.',i:'Sembra che il numero dei bambini aumenterà.'}],
'おいしそうです':[
{p:'🍰😋',a:'この ケーキは おいしそうです。',e:'This cake looks delicious.',i:'Questa torta sembra buona.'},
{p:'👰😊',a:'{二人|ふたり}は しあわせそうですね。',e:'The two of them look happy.',i:'Quei due sembrano felici.'},
{p:'🪑💪',a:'この いすは {丈夫|じょうぶ}そうです。',e:'This chair looks strong.',i:'Questa sedia sembra robusta.'},
{p:'💼😰',a:'その {仕事|しごと}は {大変|たいへん}そうですね。 {手伝|てつだ}いましょうか。',r:'ありがとう ございます。 {助|たす}かります。',e:'That work looks hard. Shall I help?',i:'Quel lavoro sembra faticoso. Ti aiuto?'}],
'〜て きます':[
{p:'🥤🏃🔙',a:'ちょっと {飲|の}み{物|もの}を {買|か}って きます。',r:'{行|い}ってらっしゃい。',e:'I’ll just go and buy a drink.',i:'Vado un attimo a comprare da bere.'},
{p:'📞🔙',a:'ちょっと {電話|でんわ}を かけて きます。',e:'I’ll just go and make a phone call.',i:'Vado un attimo a fare una telefonata.'},
{p:'❓🚪',a:'どこへ {行|い}くんですか。',r:'ちょっと {郵便局|ゆうびんきょく}へ {行|い}って きます。',e:'Where are you going?',i:'Dove vai?'}]
},
talk:[
['（☁️） {今日|きょう}の {天気|てんき}を {見|み}て ください。 どう なりそうですか。','〜そうです。','Look at the sky. What is the weather going to do?','Guarda il cielo. Che tempo farà?'],
['（🍛 🍰 🍋） {写真|しゃしん}の {食|た}べ{物|もの}は どうですか。','おいしそうです。 ／ あまそうです。 ／ 〜そうです。','How does the food in the picture look?','Come sembra il cibo nella foto?'],
['{先生|せんせい}は {今日|きょう} {元気|げんき}そうですか。','はい、 〜そうです。 ／ いいえ、 ちょっと 〜そうです。','Does your teacher look well today?','L’insegnante sembra in forma oggi?'],
['{来年|らいねん}は どんな {年|とし}に なりそうですか。','{忙|いそが}しく なりそうです。 ／ いい {年|とし}に なりそうです。','What kind of year does next year look like being?','Che anno sembra che sarà il prossimo?'],
['（🚪） ちょっと {外|そと}へ {行|い}きます。 {友|とも}だちに {何|なん}と {言|い}いますか。','ちょっと 〜て きます。','You are going out for a moment. What do you tell your friend?','Esci un momento. Che cosa dici al tuo amico?']
],
quiz:[
['{今|いま}にも {雨|あめ}が ＿そうです。 ☁️',['{降|ふ}り','{降|ふ}って','{降|ふ}ろう'],'ます-form + そうです','Forma in ます + そうです'],
['この ケーキは ＿そうです。 🍰',['おいし','おいしく','おいしくて'],'Take off い: おいしそう','Si toglie い: おいしそう'],
['{彼|かれ}は {頭|あたま}が ＿そうです。',['よさ','いく','よく'],'いい → よさそう','いい → よさそう'],
['この かばんは ＿そうです。 💪',['じょうぶ','じょうぶな','じょうぶに'],'Take off な: じょうぶそう','Si toglie な: じょうぶそう'],
['ちょっと ジュースを {買|か}って ＿。 すぐ {戻|もど}ります。',['きます','あります','います'],'〜て きます = go, do it, and come back','〜て きます = andare, fare e tornare'],
['ひもが ＿そうです。 {危|あぶ}ないですよ。 ✂️',['きれ','きれく','きれて'],'きれます → きれそう','きれます → きれそう'],
['ふえます ↔ ＿',['へります','あがります','とれます'],'Opposites: increase ↔ decrease','Contrari: aumentare ↔ diminuire'],
['あがります ↔ ＿',['さがります','ふえます','きれます'],'Opposites: rise ↔ fall','Contrari: salire ↔ scendere'],
['シャツの ボタンが ＿。',['とれました','へりました','さがりました'],'ボタンが とれます = a button comes off','ボタンが とれます = si stacca un bottone'],
['{機械|きかい}の {音|おと}が ＿です。 {故障|こしょう}かも しれません。',['へん','しあわせ','じょうぶ'],'へん = strange','へん = strano'],
['（🍛 まだ {食|た}べて いません） この カレーは ＿。',['からそうです','からかったです','からくないです'],'Not tasted yet: it looks spicy','Non ancora assaggiato: sembra piccante']
]
};
