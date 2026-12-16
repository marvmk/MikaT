window.LESSON={
no:42,
title:['〜ために・〜のに','purpose and use','scopo e uso'],
kanji:'n4',
labels:{'どうし・けいようし':['verbs, adjectives','verbi, aggettivi'],'めいし':['nouns','nomi'],'〜ために':['in order to','per (fare)'],'〜の ために':['for the sake of','per (qualcuno)'],'〜のに {使|つか}います':['used for','serve per'],'〜のに かかります':['it takes','ci vuole']},
scene:A=>`<path fill="#ffdf8e" d="M0 0h1000v430H0z"/><path fill="#d9a441" d="M0 196h1000v234H0z"/><path d="M130 200L290 30l160 170z" fill="#e0ad55"/><path d="M290 30l160 170H330z" fill="#b98231"/><path d="M0 200l90-90 90 90z" fill="#cf9843"/><circle cx="880" cy="60" r="38" fill="#fff3c4"/>${A.person(500,120,1.12,{top:'#6d597a',skin:'#ffd9bd'})}<g transform="translate(600 60)"><path d="M14 0h60l-8 84H22z" fill="#d5eef2"/><path d="M18 42h52l-4 42H22z" fill="#f28482"/><path d="M8-10h72V4H8z" fill="#33415c"/><path d="M20 84h48l10 46H10z" fill="#33415c"/><circle cx="44" cy="108" r="9" fill="#ffd166"/></g><g transform="translate(730 80)"><path d="M8 30h94q12 76-12 80H20Q-4 106 8 30z" fill="#c1121f"/><path d="M102 50l34-26 6 10-34 44z" fill="#c1121f"/><path d="M22 30q32-60 66 0" fill="none" stroke="#1c2340" stroke-width="9"/><path d="M4 24h102v12H4z" fill="#8f0d18"/></g>`,
hero:{q:'{何|なん}の ために {日本語|にほんご}を {勉強|べんきょう}して いますか。',a:[['{仕事|しごと}','work','il lavoro','{日本|にほん}で {働|はたら}く ために、 {勉強|べんきょう}して います。'],['{家族|かぞく}','family','la famiglia','{家族|かぞく}の ために、 {勉強|べんきょう}して います。']]},
words:{
'どうし・けいようし':[['🎁','つつみます','wrap','avvolgere'],['🔥🚰','わかします','boil','bollire'],['🥣','まぜます','mix','mescolare'],['🧮','けいさんします','calculate','calcolare'],['📕','あつい','thick','spesso / grosso'],['📄','うすい','thin','sottile']],
'めいし':[['⚖️','べんごし','lawyer','avvocato'],['🎻','おんがくか','musician','musicista'],['📜','れきし','history','storia'],['⚔️','せんそう','war','guerra'],['🕊️','へいわ','peace','pace'],['🥤','ミキサー','mixer','frullatore'],['🍵','やかん','kettle','bollitore'],['🧴','せんぬき','cap opener','apribottiglie'],['🥫','かんきり','can opener','apriscatole'],['🥫🍱','かんづめ','canned food','cibo in scatola'],['🧮','そろばん','abacus','abaco'],['🌡️','たいおんけい','thermometer','termometro'],['🥕','ざいりょう','material, ingredient','materiale / ingrediente'],['🪨','いし','stone','pietra'],['📐','ピラミッド','pyramid','piramide']]
},
pats:[
{h:'〜ために、 〜',x:['{自分|じぶん}の {店|みせ}を {持|も}つ ＜ために＞、 {貯金|ちょきん}して います。','{健康|けんこう}＜の ために＞、 {野菜|やさい}を {食|た}べます。'],m:['In order to. Dictionary form of a verb you control, or noun + の.','Per, allo scopo di. Forma del dizionario di un verbo volontario, oppure nome + の.'],pic:'<span>🏪</span><span>💰</span>'},
{h:'〜ために ／ 〜ように',m:['ために = something you decide to do. ように = a result you hope for: potential verbs, ない-form.','ために = qualcosa che si decide di fare. ように = un risultato sperato: verbi potenziali, forma in ない.'],tbl:[['','〜'],['{自分|じぶん}で {決|き}めます','{弁護士|べんごし}に なる ＜ために＞ {勉強|べんきょう}します'],['{自分|じぶん}で {決|き}められません','{話|はな}せる＜ように＞ {練習|れんしゅう}します']]},
{h:'〜のに {使|つか}います ／ いいです ／ {便利|べんり}です',x:['この はさみは {花|はな}を {切|き}る＜のに {使|つか}います＞。','この かばんは {旅行|りょこう}＜に {便利|べんり}です＞。'],m:['What a thing is for, or good for. Dictionary form + のに, or noun + に.','A che cosa serve una cosa. Forma del dizionario + のに, oppure nome + に.'],pic:'<span>✂️</span><span>💐</span>'},
{h:'〜のに 〜が かかります ／ {必要|ひつよう}です',x:['うちを {建|た}てる＜のに＞ {3000万円|さんぜんまんえん} ＜かかりました＞。','{駅|えき}へ {行|い}く＜のに＞ {1時間|いちじかん} ＜かかります＞。'],m:['The time or money needed to do something.','Il tempo o il denaro necessario per fare qualcosa.'],pic:'<span>🏠</span><span>💴</span>'}
],
pract:{
'〜ために':[
{p:'🚗💰',a:'{車|くるま}を {買|か}う ために、 {貯金|ちょきん}して います。',e:'I’m saving money to buy a car.',i:'Risparmio per comprare una macchina.'},
{p:'⚖️📚',a:'{弁護士|べんごし}に なる ために、 {法律|ほうりつ}を {勉強|べんきょう}して います。',e:'I’m studying law to become a lawyer.',i:'Studio legge per diventare avvocato.'},
{p:'🎻🎓',a:'{音楽|おんがく}を {勉強|べんきょう}する ために、 イタリアへ {来|き}ました。',e:'I came to Italy to study music.',i:'Sono venuto in Italia per studiare musica.'}],
'〜の ために':[
{p:'👨‍👩‍👧💼',a:'{父|ちち}は {家族|かぞく}の ために {働|はたら}いて います。',e:'My father works for his family.',i:'Mio padre lavora per la famiglia.'},
{p:'💪🚶',a:'{健康|けんこう}の ために、 {毎日|まいにち} {歩|ある}いて います。',e:'I walk every day for my health.',i:'Cammino ogni giorno per la mia salute.',alt:['{毎日|まいにち} {健康|けんこう}の ために、 {歩|ある}いて います。']},
{p:'❓🇯🇵',a:'{何|なん}の ために {日本|にほん}へ {来|き}ましたか。',r:'{歴史|れきし}を {研究|けんきゅう}する ために {来|き}ました。',e:'For what purpose did you come to Japan?',i:'Per quale scopo è venuto in Giappone?',alt:['{日本|にほん}へ {何|なん}の ために {来|き}ましたか。']}],
'〜のに {使|つか}います':[
{p:'🍾',a:'せんぬきは びんを {開|あ}けるのに {使|つか}います。',e:'A bottle opener is used for opening bottles.',i:'L’apribottiglie serve per aprire le bottiglie.'},
{p:'🥤🍓',a:'ミキサーは {果物|くだもの}を まぜるのに {便利|べんり}です。',e:'A blender is handy for mixing fruit.',i:'Il frullatore è comodo per frullare la frutta.'},
{p:'🧮❓',a:'これは {何|なに}に {使|つか}うんですか。',r:'{計算|けいさん}するのに {使|つか}います。',e:'What is this used for?',i:'A che cosa serve questo?'},
{p:'👜✈️',a:'この かばんは {旅行|りょこう}に いいです。',e:'This bag is good for travelling.',i:'Questa borsa va bene per i viaggi.'}],
'〜のに かかります':[
{p:'📕⏳',a:'この {本|ほん}を {読|よ}むのに {2週間|にしゅうかん} かかりました。',e:'It took me two weeks to read this book.',i:'Ci ho messo due settimane a leggere questo libro.'},
{p:'🏠💴❓',a:'うちを {建|た}てるのに いくら {必要|ひつよう}ですか。',e:'How much do you need to build a house?',i:'Quanto serve per costruire una casa?'},
{p:'🚉⏱️',a:'{駅|えき}へ {行|い}くのに {20分|にじゅっぷん} かかります。',e:'It takes twenty minutes to get to the station.',i:'Ci vogliono venti minuti per andare alla stazione.'}]
},
talk:[
['{何|なん}の ために {日本語|にほんご}を {勉強|べんきょう}して いますか。','〜ために、 {勉強|べんきょう}して います。','Why are you studying Japanese?','Per quale scopo studi giapponese?'],
['{健康|けんこう}の ために、 {何|なに}を して いますか。','{健康|けんこう}の ために、 〜て います。','What do you do for your health?','Che cosa fai per la tua salute?'],
['{貯金|ちょきん}して いますか。 {何|なん}の ためですか。','はい、 〜ために、 {貯金|ちょきん}して います。 ／ いいえ、 して いません。','Are you saving money? What for?','Stai risparmiando? Per che cosa?'],
['（✂️ 🌡️ 🥫）これは {何|なに}に {使|つか}いますか。','〜のに {使|つか}います。','What is this used for?','A che cosa serve?'],
['うちから {学校|がっこう}や {会社|かいしゃ}へ {行|い}くのに どのくらい かかりますか。','〜{分|ふん} かかります。','How long does it take to get to school or work?','Quanto ci metti per andare a scuola o al lavoro?']
],
quiz:[
['{留学|りゅうがく}する ＿、 {貯金|ちょきん}して います。',['ために','ほうが','ことを'],'A goal you decide: ために','Uno scopo deciso da te: ために'],
['{家族|かぞく}＿ ために {働|はたら}きます。',['の','を','が'],'Noun + の ために','Nome + の ために'],
['{速|はや}く {泳|およ}げる＿、 {練習|れんしゅう}して います。',['ように','ために','ことに'],'Potential form + ように','Forma potenziale + ように'],
['はさみは {紙|かみ}を {切|き}る＿ {使|つか}います。',['のに','ように','のを'],'What it is for: 〜のに 使います','A che cosa serve: 〜のに 使います'],
['この {辞書|じしょ}は {漢字|かんじ}を ＿のに いいです。',['{調|しら}べる','{調|しら}べて','{調|しら}べた'],'Dictionary form + のに','Forma del dizionario + のに'],
['この {橋|はし}を {造|つく}るのに {5年|ごねん} ＿。',['かかりました','あがりました','なりました'],'〜のに 〜 かかります = it takes','〜のに 〜 かかります = ci vuole'],
['お{湯|ゆ}を ＿。 ♨️',['わかします','まぜます','つつみます'],'おゆを わかします = boil water','おゆを わかします = far bollire l’acqua'],
['プレゼントを ＿。 🎁',['つつみます','わかします','けいさんします'],'つつみます = wrap','つつみます = incartare'],
['せんそう ↔ ＿',['へいわ','れきし','べんごし'],'Opposites: war ↔ peace','Contrari: guerra ↔ pace'],
['{熱|ねつ}を はかるのに ＿を {使|つか}います。',['たいおんけい','そろばん','かんきり'],'たいおんけい = thermometer','たいおんけい = termometro'],
['{厚|あつ}い {本|ほん} ↔ ＿ {本|ほん}',['うすい','ほそい','かるい'],'Opposites: thick ↔ thin','Contrari: spesso ↔ sottile']
]
};
