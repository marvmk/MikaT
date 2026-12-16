window.LESSON={
no:5,
title:['いきます・きます','going places','andare e venire'],
labels:{'どうし・ばしょ':['verbs, places','verbi, luoghi'],'のりもの':['transport','mezzi di trasporto'],'{人|ひと}・ほか':['people, others','persone, altro'],'〜へ':['to a place','verso un luogo'],'〜で':['by transport','con un mezzo'],'だれと':['with whom','con chi'],'いつ':['when, dates','quando, date']},
scene:()=>`<path fill="#8ecae6" d="M0 0h1000v430H0z"/><circle cx="130" cy="90" r="42" fill="#fff3c4"/><path d="M240 300L470 60q30-22 60 0l230 240z" fill="#4a6fa5"/><path d="M398 135L470 60q30-22 60 0l72 75-34-8-26 26-42-28-40 28-26-26z" fill="#fff"/><path d="M0 170q250-50 500-10t500-20v290H0z" fill="#7fb069"/><path d="M0 200q300-30 1000 0v230H0z" fill="#5f9150"/><g fill="#fff" opacity=".9"><ellipse cx="290" cy="80" rx="60" ry="16"/><ellipse cx="760" cy="150" rx="70" ry="18"/></g><g transform="translate(700 46) rotate(-8)"><path d="M0 24q60-26 170-12l34-22 10 2-14 34q-90 22-190 8-12-4-10-10z" fill="#fff"/><path d="M80 24l-34 44h18l58-40z" fill="#c9d6e2"/><path d="M10 20q16-8 34-9v7z" fill="#1c2340"/></g><path d="M0 212h1000v10H0z" fill="#8d8577"/><g transform="translate(-250 136)"><path d="M0 0h860q110 6 170 74H0z" fill="#fff"/><path d="M0 46h1014l16 28H0z" fill="#1b62a8"/><path d="M880 12q60 12 92 32h-84z" fill="#1c2340"/><g fill="#1c2340"><path d="M60 14h50v20H60zM130 14h50v20h-50zM200 14h50v20h-50zM270 14h50v20h-50zM340 14h50v20h-50zM690 14h50v20h-50zM760 14h50v20h-50z"/></g></g>`,
hero:{q:'{何|なん}で {東京|とうきょう}へ {行|い}きますか。',a:[['しんかんせん','bullet train','Shinkansen','しんかんせんで {行|い}きます。'],['ひこうき','airplane','aereo','ひこうきで {行|い}きます。']]},
words:{
'どうし・ばしょ':[['👉','{行|い}きます','go','andare'],['👈','{来|き}ます','come','venire'],['🏠','{帰|かえ}ります','go home, return','tornare a casa'],['🏫','{学校|がっこう}','school','scuola'],['🛒','スーパー','supermarket','supermercato'],['🚉','{駅|えき}','station','stazione']],
'のりもの':[['✈️','{飛行機|ひこうき}','airplane','aereo'],['🚢','{船|ふね}','ship, boat','nave'],['🚃','{電車|でんしゃ}','train','treno'],['🚇','{地下鉄|ちかてつ}','subway','metropolitana'],['🚄','{新幹線|しんかんせん}','bullet train','Shinkansen'],['🚌','バス','bus','autobus'],['🚕','タクシー','taxi','taxi'],['🚲','{自転車|じてんしゃ}','bicycle','bicicletta'],['🚶','{歩|ある}いて','on foot','a piedi'],['🐢','ふつう','local train','treno locale'],['⚡','とっきゅう','limited express','treno espresso']],
'{人|ひと}・ほか':[['🧑‍🤝‍🧑','{友|とも}だち','friend','amico, amica'],['👨','かれ','he, boyfriend','lui, fidanzato'],['👩','かのじょ','she, girlfriend','lei, fidanzata'],['👨‍👩‍👧','{家族|かぞく}','family','famiglia'],['🧍','{一人|ひとり}で','alone','da solo, da sola'],['🎂','{誕生日|たんじょうび}','birthday','compleanno']]
},
pats:[
{h:'〜へ {行|い}きます ／ {来|き}ます ／ {帰|かえ}ります',x:['わたしは スーパー＜へ＞ {行|い}きます。','うち＜へ＞ {帰|かえ}ります。'],m:['へ shows direction and is read “e”. Use どこへも 行きません for “I’m not going anywhere”.','へ indica la direzione e si legge “e”. どこへも 行きません = non vado da nessuna parte.'],pic:'<span>🚶</span><span>🛒</span>'},
{h:'〜で（🚃🚌✈️）',x:['{電車|でんしゃ}＜で＞ {会社|かいしゃ}へ {行|い}きます。','{歩|ある}いて {駅|えき}へ {行|い}きます。'],m:['で = by a means of transport. “On foot” is あるいて, with no で.','で = con un mezzo. “A piedi” è あるいて, senza で.'],pic:'<span>🚃</span><span>🏢</span>'},
{h:'〜と',x:['{家族|かぞく}＜と＞ {日本|にほん}へ {来|き}ました。','{一人|ひとり}で {行|い}きました。'],m:['と = together with. “Alone” is ひとりで, with no と.','と = insieme a. “Da solo” è ひとりで, senza と.'],pic:'<span>👨‍👩‍👧</span><span>✈️</span>'},
{h:'いつ',x:['＜いつ＞ {日本|にほん}へ {来|き}ましたか。','{7月|しちがつ}＜に＞ {来|き}ました。'],m:['Use に with dates and months, but not with いつ, らいしゅう or きょねん.','Si usa に con date e mesi, ma non con いつ, らいしゅう o きょねん.'],pic:'<span>📅</span><span>❓</span>'},
{h:'{何月|なんがつ} {何日|なんにち}',m:['Months: 4 しがつ, 7 しちがつ, 9 くがつ. Days with special readings:','Mesi: 4 しがつ, 7 しちがつ, 9 くがつ. Giorni con letture particolari:'],tbl:[['','','',''],['1','ついたち','8','ようか'],['2','ふつか','9','ここのか'],['3','みっか','10','とおか'],['4','よっか','14','じゅうよっか'],['5','いつか','20','はつか'],['6','むいか','24','にじゅうよっか'],['7','なのか','？','なんにち']]}
],
pract:{
'〜へ':[
{p:'🛒',a:'わたしは スーパーへ {行|い}きます。',e:'I go to the supermarket.',i:'Vado al supermercato.'},
{p:'🏠',a:'*わたしは *うちへ ^{帰|かえ}ります。',e:'I go home.',i:'Torno a casa.'},
{p:'❓',a:'*あした *どこへ ^{行|い}きますか。',r:'{学校|がっこう}へ {行|い}きます。',e:'Where are you going tomorrow?',i:'Dove vai domani?'},
{p:'🙅',a:'*{日|にち}ようび *どこへも ^{行|い}きません。',e:'I’m not going anywhere on Sunday.',i:'Domenica non vado da nessuna parte.'}],
'〜で':[
{p:'✈️🇯🇵',a:'*{飛行機|ひこうき}で *{日本|にほん}へ ^{行|い}きました。',e:'I went to Japan by plane.',i:'Sono andato in Giappone in aereo.'},
{p:'🚶🚉',a:'*{歩|ある}いて *{駅|えき}へ ^{行|い}きます。',e:'I go to the station on foot.',i:'Vado in stazione a piedi.'},
{p:'❓🚄',a:'*{何|なん}で *{東京|とうきょう}へ ^{行|い}きますか。',r:'{新幹線|しんかんせん}で {行|い}きます。',e:'How do you go to Tokyo?',i:'Come vai a Tokyo?'},
{p:'🚲🏫',a:'*{自転車|じてんしゃ}で *{学校|がっこう}へ ^{行|い}きます。',e:'I go to school by bicycle.',i:'Vado a scuola in bicicletta.'}],
'だれと':[
{p:'🧑‍🤝‍🧑🏬',a:'*{友|とも}だちと *デパートへ ^{行|い}きました。',e:'I went to the department store with a friend.',i:'Sono andato ai grandi magazzini con un amico.'},
{p:'👨‍👩‍👧🇯🇵',a:'*{家族|かぞく}と *{日本|にほん}へ ^{来|き}ました。',e:'I came to Japan with my family.',i:'Sono venuto in Giappone con la mia famiglia.'},
{p:'🧍🏥',a:'*{一人|ひとり}で *{病院|びょういん}へ ^{行|い}きました。',e:'I went to the hospital alone.',i:'Sono andato in ospedale da solo.'},
{p:'❓⛩️',a:'*だれと *{京都|きょうと}へ ^{行|い}きましたか。',r:'かのじょと {行|い}きました。',e:'Who did you go to Kyoto with?',i:'Con chi sei andato a Kyoto?'}],
'いつ':[
{p:'🎂❓',a:'{誕生日|たんじょうび}は いつですか。',r:'{10月|じゅうがつ} {1日|ついたち}です。',e:'When is your birthday?',i:'Quand’è il tuo compleanno?'},
{p:'📅 20',a:'*{20日|はつか}に *{日本|にほん}へ ^{行|い}きます。',e:'I go to Japan on the 20th.',i:'Vado in Giappone il 20.'},
{p:'📅 14',a:'あしたは {14日|じゅうよっか}です。',e:'Tomorrow is the 14th.',i:'Domani è il 14.'},
{p:'❓🇯🇵',a:'*いつ *{日本|にほん}へ ^{来|き}ましたか。',r:'{7月|しちがつ}に {来|き}ました。',e:'When did you come to Japan?',i:'Quando sei venuto in Giappone?'}]
},
talk:[
['{誕生日|たんじょうび}は いつですか。','〜{月|がつ} 〜{日|にち}です。','When is your birthday?','Quand’è il tuo compleanno?'],
['{何|なん}で {会社|かいしゃ}へ {行|い}きますか。','〜で {行|い}きます。 ／ {歩|ある}いて {行|い}きます。','How do you get to work?','Come vai al lavoro?'],
['いつ {日本|にほん}へ {来|き}ましたか。','〜{月|がつ}に {来|き}ました。','When did you come to Japan?','Quando sei venuto in Giappone?'],
['きのう どこへ {行|い}きましたか。','〜へ {行|い}きました。 ／ どこへも {行|い}きませんでした。','Where did you go yesterday?','Dove sei andato ieri?'],
['だれと {行|い}きましたか。','〜と {行|い}きました。 ／ {一人|ひとり}で {行|い}きました。','Who did you go with?','Con chi ci sei andato?']
],
quiz:[
['スーパー＿ {行|い}きます。',['へ','を','と'],'へ = to a place','へ = verso un luogo'],
['{電車|でんしゃ}＿ {会社|かいしゃ}へ {行|い}きます。',['で','と','へ'],'で = by (transport)','で = con (un mezzo)'],
['{友|とも}だち＿ {京都|きょうと}へ {行|い}きました。',['と','で','へ'],'と = with a person','と = con una persona'],
['{7月|しちがつ}＿ {日本|にほん}へ {来|き}ました。',['に','で','と'],'Use に with months and dates.','Con mesi e date si usa に.'],
['「＿で {東京|とうきょう}へ {行|い}きますか。」「{新幹線|しんかんせん}で {行|い}きます。」',['{何|なん}','だれ','いつ'],'何で = by what transport','何で = con che mezzo'],
['「＿と {行|い}きましたか。」「{家族|かぞく}と {行|い}きました。」',['だれ','{何|なん}','どこ'],'だれと = with whom','だれと = con chi'],
['「{誕生日|たんじょうび}は ＿ですか。」「{10月|じゅうがつ} {1日|ついたち}です。」',['いつ','どこ','だれ'],'いつ = when','いつ = quando'],
['＿ {駅|えき}へ {行|い}きます。 🚶',['{歩|ある}いて','{歩|ある}いてで','{歩|ある}くで'],'あるいて has no で.','あるいて non vuole で.'],
['{仕事|しごと}は 6{時|じ}に おわります。 うちへ ＿。',['{帰|かえ}ります','{来|き}ます','おきます'],'かえります = go back home','かえります = tornare a casa'],
['20{日|にち} = ＿',['はつか','ふつか','にじゅうにち'],'The 20th is はつか.','Il 20 si dice はつか.'],
['4{月|がつ} = ＿',['しがつ','よんがつ','よがつ'],'April is しがつ.','Aprile si dice しがつ.'],
['きのう どこへ＿ {行|い}きませんでした。',['も','に','で'],'どこへも + negative = nowhere','どこへも + negativo = da nessuna parte']
]
};
