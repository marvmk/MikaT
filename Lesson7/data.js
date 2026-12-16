window.LESSON={
no:7,
title:['あげます・もらいます','giving and receiving','dare e ricevere'],
labels:{'どうし':['verbs','verbi'],'どうぐ':['tools','strumenti'],'もの・{人|ひと}':['things, people','cose, persone'],'〜で':['with a tool, in a language','con uno strumento, in una lingua'],'あげます':['giving','dare'],'もらいます':['receiving','ricevere'],'もう・まだ':['already, not yet','già, non ancora']},
scene:A=>`<path fill="#f7cad0" d="M0 0h1000v430H0z"/><path fill="#ee6c7d" d="M0 205h1000v225H0z"/><g fill="#fff" opacity=".75"><circle cx="90" cy="90" r="10"/><circle cx="230" cy="50" r="7"/><circle cx="760" cy="50" r="8"/><circle cx="930" cy="120" r="10"/><circle cx="160" cy="200" r="7"/><circle cx="860" cy="210" r="7"/></g>${A.person(330,118,1.2,{top:'#2f7d5b',skin:'#e8b088',hair:'#2a1c17'})}${A.person(670,118,1.2,{top:'#6b3fa0',long:1})}<g transform="translate(500 130)"><path d="M-52-30H52V56H-52z" fill="#1b62a8"/><path d="M-60-44H60v26H-60z" fill="#2c7cc9"/><path d="M-11-44h22V56h-22z" fill="#ffd166"/><path d="M0-44q-44-44-50-14-2 18 50 14 52 4 50-14-6-30-50 14z" fill="none" stroke="#ffd166" stroke-width="11"/></g><g transform="translate(437 168)"><circle r="17" fill="#e8b088"/></g><g transform="translate(563 168)"><circle r="17" fill="#ffd9bd"/></g>`,
hero:{q:'{誕生日|たんじょうび}に {何|なに}を あげますか。',a:[['{花|はな}','flowers','fiori','{花|はな}を あげます。'],['{本|ほん}','a book','un libro','{本|ほん}を あげます。']]},
words:{
'どうし':[['✂️','{切|き}ります','cut','tagliare'],['📮','{送|おく}ります','send','spedire'],['🎁','あげます','give','dare, regalare'],['🤲','もらいます','receive','ricevere'],['➡️','{貸|か}します','lend','prestare'],['⬅️','{借|か}ります','borrow','prendere in prestito'],['👩‍🏫','{教|おし}えます','teach','insegnare'],['🧑‍🎓','{習|なら}います','learn (from someone)','imparare (da qualcuno)'],['📞','[{電話|でんわ}を] かけます','make a phone call','fare una telefonata']],
'どうぐ':[['✋','{手|て}','hand','mano'],['🥢','はし','chopsticks','bacchette'],['🥄','スプーン','spoon','cucchiaio'],['🔪','ナイフ','knife','coltello'],['🍴','フォーク','fork','forchetta'],['✂️','はさみ','scissors','forbici'],['💻','パソコン','personal computer','computer'],['🕳️','パンチ','hole punch','perforatrice'],['📎','ホッチキス','stapler','pinzatrice'],['🩹','セロテープ','sticky tape','nastro adesivo'],['🧽','{消|け}しゴム','eraser','gomma']],
'もの・{人|ひと}':[['📄','{紙|かみ}','paper','carta'],['🌸','{花|はな}','flower','fiore'],['👔','シャツ','shirt','camicia'],['🎁','プレゼント','present, gift','regalo'],['📦','{荷物|にもつ}','baggage, parcel','bagaglio, pacco'],['💰','[お]{金|かね}','money','soldi'],['🎫','{切符|きっぷ}','ticket','biglietto'],['👨','お{父|とう}さん','father (someone else’s)','padre (di altri)'],['👩','お{母|かあ}さん','mother (someone else’s)','madre (di altri)'],['👨','{父|ちち}','my father','mio padre'],['👩','{母|はは}','my mother','mia madre'],['🛍️','おみやげ','souvenir','souvenir'],['🧳','{旅行|りょこう}','trip','viaggio']]
},
pats:[
{h:'〜で（🥢✂️）',x:['はし＜で＞ {食|た}べます。','「ありがとう」は イタリア{語|ご}＜で＞ 「Grazie」です。'],m:['で = with a tool, or in a language.','で = con uno strumento, oppure in una lingua.'],pic:'<span>🥢</span><span>🍱</span>'},
{h:'〜に 〜を あげます',x:['わたしは {母|はは}＜に＞ {花|はな}を ＜あげました＞。'],m:['に = to the person who gets it. おくります, かします, おしえます and かけます work the same way.','に = a chi riceve. Così anche おくります, かします, おしえます e かけます.'],pic:'<span>💐</span><span>👩</span>'},
{h:'〜に 〜を もらいます',x:['わたしは {父|ちち}＜に＞ {時計|とけい}を ＜もらいました＞。'],m:['に = from the person who gives it. You can also say から. かります and ならいます work the same way.','に = da chi dà. Si può dire anche から. Così anche かります e ならいます.'],pic:'<span>👨</span><span>⌚</span>'},
{h:'もう 〜ましたか',x:['＜もう＞ {昼|ひる}ごはんを {食|た}べ＜ましたか＞。','はい、 ＜もう＞ {食|た}べました。 ／ いいえ、 ＜まだ＞です。'],m:['Already? — Yes, already. / No, not yet.','Già? — Sì, già. / No, non ancora.'],pic:'<span>🍱</span><span>✅</span>'}
],
pract:{
'〜で':[
{p:'🥢🍱',a:'わたしは はしで {食|た}べます。',e:'I eat with chopsticks.',i:'Mangio con le bacchette.'},
{p:'🖊️📝',a:'*ボールペンで *{名前|なまえ}を ^{書|か}きます。',e:'I write my name with a ballpoint pen.',i:'Scrivo il mio nome con la penna a sfera.'},
{p:'✂️📄',a:'*はさみで *{紙|かみ}を ^{切|き}ります。',e:'I cut paper with scissors.',i:'Taglio la carta con le forbici.'},
{p:'🇮🇹🗣️',a:'「ありがとう」は イタリア{語|ご}で 「Grazie」です。',e:'“Arigatō” is “Grazie” in Italian.',i:'“Arigatō” in italiano si dice “Grazie”.'}],
'あげます':[
{p:'🎁➡️🧍',a:'*ミラーさんに *プレゼントを ^あげます。',e:'I’ll give Mr. Miller a present.',i:'Do un regalo al signor Miller.'},
{p:'💐➡️👩',a:'*{母|はは}に *{花|はな}を ^あげました。',e:'I gave my mother flowers.',i:'Ho regalato dei fiori a mia madre.'},
{p:'📧➡️👩‍🏫',a:'*{先生|せんせい}に *メールを ^{送|おく}ります。',e:'I’ll send my teacher an email.',i:'Mando un’email all’insegnante.'},
{p:'➡️📖🧑‍🤝‍🧑',a:'*{友|とも}だちに *{本|ほん}を ^{貸|か}しました。',e:'I lent my friend a book.',i:'Ho prestato un libro a un amico.'}],
'もらいます':[
{p:'🎁⬅️🧍',a:'*ミラーさんに *プレゼントを ^もらいました。',e:'I got a present from Mr. Miller.',i:'Ho ricevuto un regalo dal signor Miller.'},
{p:'⌚⬅️👨',a:'*{父|ちち}に *{時計|とけい}を ^もらいました。',e:'I got a watch from my father.',i:'Ho ricevuto un orologio da mio padre.'},
{p:'📞⬅️🧑‍🤝‍🧑',a:'*{友|とも}だちに *{電話|でんわ}を ^もらいました。',e:'I got a phone call from a friend.',i:'Ho ricevuto una telefonata da un amico.'},
{p:'🧑‍🎓⬅️👩‍🏫',a:'*{先生|せんせい}に *{日本語|にほんご}を ^{習|なら}います。',e:'I learn Japanese from my teacher.',i:'Imparo il giapponese dall’insegnante.'}],
'もう・まだ':[
{p:'🍱✅',a:'*もう *{昼|ひる}ごはんを ^{食|た}べましたか。',r:'はい、 もう {食|た}べました。',e:'Have you eaten lunch yet?',i:'Hai già pranzato?'},
{p:'🍱❌',a:'*もう *{晩|ばん}ごはんを ^{食|た}べましたか。',r:'いいえ、 まだです。',e:'Have you eaten dinner yet?',i:'Hai già cenato?'},
{p:'📮✅',a:'*もう *{荷物|にもつ}を ^{送|おく}りましたか。',r:'はい、 もう {送|おく}りました。',e:'Have you sent the parcel yet?',i:'Hai già spedito il pacco?'}]
},
talk:[
['{何|なに}で ごはんを {食|た}べますか。','はしで {食|た}べます。 ／ スプーンで {食|た}べます。','What do you eat with?','Con che cosa mangi?'],
['{誕生日|たんじょうび}に {何|なに}を もらいましたか。','〜に 〜を もらいました。','What did you get for your birthday?','Che cosa hai ricevuto per il compleanno?'],
['お{母|かあ}さんに {何|なに}を あげましたか。','{母|はは}に 〜を あげました。','What have you given your mother?','Che cosa hai regalato a tua madre?'],
['「ありがとう」は あなたの {国|くに}の ことばで {何|なん}ですか。','「〜」です。','How do you say “thank you” in your language?','Come si dice “grazie” nella tua lingua?'],
['もう {宿題|しゅくだい}を しましたか。','はい、 もう しました。 ／ いいえ、 まだです。','Have you done your homework yet?','Hai già fatto i compiti?']
],
quiz:[
['はし＿ ごはんを {食|た}べます。',['で','に','と'],'で = with a tool','で = con uno strumento'],
['わたしは {母|はは}＿ {花|はな}を あげました。',['に','で','を'],'に = to the person','に = alla persona'],
['わたしは {父|ちち}に {時計|とけい}を ＿。 （⌚⬅️👨）',['もらいました','あげました','{貸|か}しました'],'もらいます = receive','もらいます = ricevere'],
['「もう {食|た}べましたか。」「いいえ、 ＿です。」',['まだ','もう','はい'],'まだ = not yet','まだ = non ancora'],
['「もう {荷物|にもつ}を {送|おく}りましたか。」「はい、 ＿ {送|おく}りました。」',['もう','まだ','だれ'],'もう = already','もう = già'],
['「ありがとう」は {英語|えいご}＿ 「Thank you」です。',['で','を','に'],'で = in a language','で = in una lingua'],
['はさみで {紙|かみ}を ＿。',['{切|き}ります','{飲|の}みます','{習|なら}います'],'きります = cut','きります = tagliare'],
['{先生|せんせい}に {日本語|にほんご}を ＿。 （わたしは {学生|がくせい}です。）',['{習|なら}います','{教|おし}えます','{貸|か}します'],'ならいます = learn from someone','ならいます = imparare da qualcuno'],
['💰⬅️ {友|とも}だちに お{金|かね}を ＿。',['{借|か}ります','{貸|か}します','あげます'],'かります = borrow','かります = prendere in prestito'],
['🥄 ＿で {食|た}べます。',['スプーン','フォーク','ナイフ'],'スプーン = spoon','スプーン = cucchiaio'],
['わたしの ＿は {先生|せんせい}です。 👩',['{母|はは}','お{母|かあ}さん','{父|ちち}'],'Use はは for your own mother.','Per la propria madre si dice はは.'],
['{友|とも}だちに {電話|でんわ}を ＿。',['かけます','{飲|の}みます','{見|み}ます'],'でんわを かけます = make a call','でんわを かけます = telefonare']
]
};
