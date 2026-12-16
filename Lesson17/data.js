window.LESSON={
no:17,
title:['〜ないでください','don’t, must, need not','divieti e doveri'],
labels:{'どうし':['verbs','verbi'],'けいようし':['adjectives','aggettivi'],'びょうき・ほか':['health, others','salute, altro'],'ないけい':['ない-form','forma in ない'],'〜ないで ください':['please don’t','per favore, non'],'〜なければ なりません':['must','dovere'],'〜なくても いいです':['need not','non serve'],'〜までに':['by (a time)','entro']},
scene:A=>`<path fill="#d7eef0" d="M0 0h1000v430H0z"/><path fill="#8fc1c7" d="M0 200h1000v230H0z"/><path d="M60 30h170v120H60z" fill="#fff"/><path d="M130 50h30v26h26v30h-26v26h-30v-26h-26V76h26z" fill="#d1495b"/>${A.person(400,118,1.12,{top:'#ffffff',skin:'#e8b088',hair:'#2a1c17'})}<path d="M372 178q-4 40 28 40t30-40" fill="none" stroke="#1c2340" stroke-width="7"/><circle cx="430" cy="214" r="10" fill="#7a869c"/>${A.person(610,118,1.12,{top:'#7f6bb0',long:1})}<path d="M574 96h72v13h-72z" fill="#fff"/><path d="M640 130l48-22" stroke="#fff" stroke-width="10" stroke-linecap="round"/><circle cx="638" cy="131" r="7" fill="#d1495b"/><g transform="translate(800 50)"><path d="M8 0h74v22H8z" fill="#fff"/><path d="M0 22h90v118H0z" fill="#f58a1f"/><path d="M0 52h90v58H0z" fill="#fff"/><path d="M38 62h14v12h12v14H52v12H38V88H26V74h12z" fill="#d1495b"/></g><g transform="translate(910 140)"><ellipse rx="26" ry="14" fill="#fff"/><path d="M0-14a26 14 0 0 1 0 28z" fill="#d1495b"/></g>`,
hero:{q:'のどが {痛|いた}いです。 どう しますか。',a:[['くすり','medicine','medicina','くすりを {飲|の}まなければ なりません。'],['しごと','work','lavoro','{今日|きょう}は {会社|かいしゃ}へ {行|い}かなくても いいです。']]},
words:{
'どうし':[['🧠📝','おぼえます','memorize','memorizzare'],['❓🌫️','わすれます','forget','dimenticare'],['💸🚫','なくします','lose','perdere'],['📄📤','{出|だ}します','hand in / submit','consegnare'],['💰💳','はらいます','pay','pagare'],['🔄🎁','かえします','return (something)','restituire'],['🏠🚶','{出|で}かけます','go out','uscire di casa'],['👕⬇️','ぬぎます','take off (clothes)','togliersi (vestiti)'],['👜🏃','もって {行|い}きます','take (something with you)','portare via (con sé)'],['👜🤝','もって {来|き}ます','bring (something)','portare qui'],['😟','しんぱいします','worry','preoccuparsi'],['🌙👨‍💻','ざんぎょうします','work overtime','fare gli straordinari'],['✈️💼','しゅっちょうします','go on business trip','andare in viaggio d’affari'],['💊🥤','[くすりを] のみます','take medicine','prendere medicine'],['🛀🚿','[おふろに] {入|はい}ります','take a bath','fare il bagno']],
'けいようし':[['💎✨','たいせつ[な]','important / precious','importante / prezioso'],['✅👍','だいじょうぶ[な]','all right / okay','va bene / tutto ok'],['⚠️🚫','あぶない','dangerous','pericoloso']],
'びょうき・ほか':[['❓🤔','もんだい','problem / question','problema / domanda'],['✅💬','こたえ','answer','risposta'],['🚭','きんえん','no smoking','vietato fumare'],['🏥🪪','ほけんしょう','health insurance card','tessera sanitaria'],['🤒','ねつ','fever','febbre'],['🤧','びょうき','illness / sickness','malattia'],['💊','くすり','medicine','medicina'],['🧥','うわぎ','jacket / outerwear','giacca / soprabito'],['👕','したぎ','underwear','biancheria intima'],['🤕❓','どう しましたか','What’s the matter?','Che cos’ha? / Cosa succede?'],['💥','いたい','have a pain / hurt','fa male / doloroso'],['🙏✨','おだいじに','Take care (to sick person)','Riguardati / Si riguardi']]
},
pats:[
{h:'ないけい（ない-form）',m:['Group 1: change the “i” sound to “a”, then ない. あいます → あわない.','Gruppo 1: il suono “i” diventa “a”, poi ない. あいます → あわない.'],tbl:[['','〜ます','〜ない'],['1','{書|か}きます ／ {飲|の}みます','{書|か}＜かない＞ ／ {飲|の}＜まない＞'],['1','すいます ／ {待|ま}ちます','す＜わない＞ ／ {待|ま}＜たない＞'],['2','{食|た}べます ／ {見|み}ます','{食|た}べ＜ない＞ ／ {見|み}＜ない＞'],['3','{来|き}ます ／ します','＜こない＞ ／ ＜しない＞']]},
{h:'〜ないで ください',x:['ここで {写真|しゃしん}を とら＜ないで ください＞。'],m:['Please don’t …. It can also be kind: しんぱいしないで ください.','Per favore non …. Può essere anche gentile: しんぱいしないで ください.'],pic:'<span>📷</span><span>🙅</span>'},
{h:'〜なければ なりません',x:['{薬|くすり}を {飲|の}ま＜なければ なりません＞。'],m:['Must. Take い off ない and add ければ なりません.','Dovere. Si toglie い da ない e si aggiunge ければ なりません.'],pic:'<span>💊</span><span>❗</span>'},
{h:'〜なくても いいです',x:['あした {来|こ}＜なくても いいです＞。'],m:['You don’t have to. Take い off ない and add くても いいです.','Non è necessario. Si toglie い da ない e si aggiunge くても いいです.'],pic:'<span>📅</span><span>😌</span>'},
{h:'〜までに',x:['{金|きん}ようび＜までに＞ {本|ほん}を {返|かえ}して ください。'],m:['までに = by (a deadline). まで = until (it continues).','までに = entro (una scadenza). まで = fino a (continua).'],pic:'<span>📚</span><span>📅</span>'}
],
pract:{
'ないけい':[
{p:'{行|い}きます ➡️❌',a:'あぶないですから、 あそこへ {行|い}かないで ください。',e:'It’s dangerous, so please don’t go there.',i:'È pericoloso, non vada laggiù per favore.'},
{p:'{開|あ}けます ➡️❌',a:'{寒|さむ}いですから、 {窓|まど}を {開|あ}けないで ください。',e:'It’s cold, so please don’t open the window.',i:'Fa freddo, non apra la finestra per favore.'},
{p:'{心配|しんぱい}します ➡️❌',a:'だいじょうぶですから、 {心配|しんぱい}しないで ください。',e:'It’s all right, so please don’t worry.',i:'Va tutto bene, non si preoccupi.'}],
'〜ないで ください':[
{p:'🚭',a:'*ここで *たばこを ^すわないで ください。',e:'Please don’t smoke here.',i:'Per favore, non fumi qui.'},
{p:'👞❌',a:'*ここで *くつを ^ぬがないで ください。',e:'Please don’t take off your shoes here.',i:'Per favore, non si tolga le scarpe qui.'},
{p:'🔢🧠',a:'この {番号|ばんごう}を {忘|わす}れないで ください。',e:'Please don’t forget this number.',i:'Per favore, non dimentichi questo numero.'}],
'〜なければ なりません':[
{p:'📝✍️',a:'{試験|しけん}が ありますから、 {勉強|べんきょう}しなければ なりません。',e:'I have an exam, so I have to study.',i:'Ho un esame, quindi devo studiare.'},
{p:'💊',a:'*{毎日|まいにち} *{薬|くすり}を ^{飲|の}まなければ なりません。',e:'I have to take medicine every day.',i:'Devo prendere la medicina ogni giorno.'},
{p:'🌅',a:'あした {早|はや}く {起|お}きなければ なりません。',e:'I have to get up early tomorrow.',i:'Domani devo alzarmi presto.'}],
'〜なくても いいです':[
{p:'💴🙅',a:'お{金|かね}を {払|はら}わなくても いいです。',e:'You don’t have to pay.',i:'Non serve pagare.'},
{p:'👞🙅',a:'ここで くつを ぬがなくても いいです。',e:'You don’t have to take off your shoes here.',i:'Qui non serve togliersi le scarpe.',alt:['くつを ここで ぬがなくても いいです。']},
{p:'📅🙅',a:'あした {来|こ}なくても いいです。',e:'You don’t have to come tomorrow.',i:'Domani non serve che tu venga.'}],
'〜までに':[
{p:'📄 → 📅',a:'*あしたまでに *レポートを ^{出|だ}さなければ なりません。',e:'I have to hand in the report by tomorrow.',i:'Devo consegnare la relazione entro domani.'},
{p:'📚 → {金|きん}',a:'*{金|きん}ようびまでに *{本|ほん}を ^{返|かえ}して ください。',e:'Please return the book by Friday.',i:'Restituisca il libro entro venerdì.'}]
},
talk:[
['あした {何時|なんじ}に {起|お}きなければ なりませんか。','〜{時|じ}に {起|お}きなければ なりません。','What time do you have to get up tomorrow?','A che ora devi alzarti domani?'],
['{今週|こんしゅう} {何|なに}を しなければ なりませんか。','〜なければ なりません。','What do you have to do this week?','Che cosa devi fare questa settimana?'],
['{日|にち}ようび {会社|かいしゃ}へ {行|い}かなければ なりませんか。','いいえ、 {行|い}かなくても いいです。','Do you have to go to work on Sunday?','Domenica devi andare al lavoro?'],
['（🤒）どう しましたか。','のどが {痛|いた}いです。 ／ {熱|ねつ}が あります。','What’s the matter?','Che cosa si sente?'],
['{美術館|びじゅつかん}の {人|ひと}は {何|なん}と {言|い}いますか。','〜ないで ください。','What do museum staff say?','Che cosa dice il personale del museo?']
],
quiz:[
['のみます → ＿',['のまない','のみない','のむない'],'み → まない','み → まない'],
['すいます → ＿',['すわない','すあない','すいない'],'い → わない','い → わない'],
['{来|き}ます → ＿',['こない','きない','くない'],'きます is special: こない','きます è un’eccezione: こない'],
['ここで {写真|しゃしん}を とらない＿ ください。',['で','て','と'],'〜ないで ください = please don’t','〜ないで ください = per favore, non'],
['{病気|びょうき}ですから、 {薬|くすり}を ＿。',['のまなければ なりません','のまなくても いいです','のまないで ください'],'〜なければ なりません = must','〜なければ なりません = dovere'],
['あしたは {休|やす}みですから、 {学校|がっこう}へ ＿。',['いかなくても いいです','いかなければ なりません','いって います'],'〜なくても いいです = need not','〜なくても いいです = non serve'],
['{9時|くじ}＿ {来|き}て ください。 （before 9, by 9）',['までに','まで','から'],'までに = by','までに = entro'],
['「どう しましたか。」「のどが ＿です。」',['いたい','あぶない','たいせつ'],'いたい = hurts','いたい = fa male'],
['「{薬|くすり}を {飲|の}んで、 {休|やす}んで ください。」「はい。」「＿。」',['おだいじに','はじめまして','いただきます'],'Say おだいじに to a sick person.','おだいじに si dice a chi è malato.'],
['うちを {出|で}ます。 → ＿',['でかけます','ぬぎます','はらいます'],'でかけます = go out','でかけます = uscire'],
['🤒 38.5{度|ど}です。 ＿が あります。',['ねつ','うわぎ','こたえ'],'ねつ = fever','ねつ = febbre'],
['お{金|かね}を ＿。 💳',['はらいます','わすれます','ぬぎます'],'はらいます = pay','はらいます = pagare']
]
};
