window.LESSON={
no:13,
title:['ほしい・〜たい','wishes and plans','desideri e progetti'],
labels:{'どうし':['verbs','verbi'],'けいようし':['adjectives','aggettivi'],'めいし':['nouns, phrases','nomi, frasi'],'ほしい':['want something','volere qualcosa'],'〜たい':['want to do','voler fare'],'〜に {行|い}きます':['go to do','andare a fare'],'どこか・{何|なに}か':['somewhere, something','da qualche parte, qualcosa']},
scene:A=>`<path fill="#8fd6e8" d="M0 0h1000v430H0z"/><path fill="#f6d28b" d="M0 190h1000v240H0z"/><path fill="#2a9cc0" d="M0 150h1000v44q-60 16-120 0t-120 0-120 0-120 0-120 0-120 0-120 0-120 0z"/><circle cx="880" cy="60" r="36" fill="#fff3c4"/>${A.person(330,120,1.1,{top:'#d1495b'})}<g fill="#fff"><circle cx="420" cy="96" r="8"/><circle cx="446" cy="82" r="12"/><ellipse cx="590" cy="76" rx="134" ry="66"/></g><g transform="translate(540 74)"><path d="M-44 8q2-16 16-18l10-18h36l14 18q18 2 18 18v12h-94z" fill="#d1495b"/><path d="M-12-22h12v13h-19zM6-22h10l8 13H6z" fill="#bfe0f7"/><circle cx="-22" cy="20" r="9" fill="#1c2340"/><circle cx="28" cy="20" r="9" fill="#1c2340"/></g><g transform="translate(650 76)"><path d="M-30-14h60v40h-60z" fill="#1b62a8"/><path d="M-34-24h68v14h-68zM-6-24H6v50H-6z" fill="#ffd166"/></g><path d="M100 60l110 60H100zM96 50h8v110h-8z" fill="#fff"/><path d="M50 150h130l-22 26H74z" fill="#d1495b"/>`,
hero:{q:'{今|いま} {何|なに}が いちばん ほしいですか。',a:[['{時間|じかん}','time','tempo','{時間|じかん}が ほしいです。'],['{車|くるま}','a car','una macchina','{車|くるま}が ほしいです。']]},
words:{
'どうし':[['🎮','あそびます','play / hang out','giocare / uscire'],['🏊','およぎます','swim','nuotare'],['🤝','むかえます','go to meet / welcome','accogliere / andare a prendere'],['😫','つかれます','get tired','stancarsi'],['✉️📤','{出|だ}します','send [a letter]','spedire [una lettera]'],['🚪📥','{入|はい}ります','enter','entrare'],['🚪📤','{出|で}ます','go out','uscire'],['💍','けっこんします','marry','sposarsi'],['🛍️','かいものします','do shopping','fare la spesa / shopping'],['🍱','しょくじします','have a meal','mangiare / consumare un pasto'],['🌳🚶','さんぽします','take a walk [in a park]','passeggiare [nel parco]']],
'けいようし':[['🏋️‍♂️','たいへん[な]','hard / tough','faticoso / duro'],['🎁✨','ほしい','want','volere'],['😢','さびしい','lonely','solitario / triste'],['🏟️','ひろい','wide / spacious','largo / spazioso'],['🚪🤏','せまい','narrow','stretto / piccolo']],
'めいし':[['🏊‍♂️🏢','プール','swimming pool','piscina'],['🏞️','{川|かわ}','river','fiume'],['🎨🏛️','びじゅつ','arts','arte'],['🎣','つり','fishing','pesca'],['⛷️','スキー','skiing','sci'],['👨‍💻💬','かいぎ','meeting','riunione / meeting'],['🍱❓','おなかが すきました。','I’m hungry.','Ho fame.'],['🍱✅','おなかが いっぱいです。','I’m full.','Sono pieno.'],['🥤❓','のどが かわきました。','I’m thirsty.','Ho sete.']]
},
pats:[
{h:'〜が ほしいです',x:['わたしは {車|くるま}＜が ほしいです＞。','{今|いま} {何|なに}も ＜ほしくないです＞。'],m:['Want a thing. ほしい works like an い-adjective.','Volere una cosa. ほしい si comporta come un aggettivo in い.'],pic:'<span>🙋</span><span>🚗</span>'},
{h:'〜たいです',m:['Want to do. Take ます off the verb and add たいです. Use it for yourself, or to ask “you”.','Voler fare. Si toglie ます dal verbo e si aggiunge たいです. Si usa per sé, o per chiedere a “tu”.'],tbl:[['','はい','いいえ'],['{食|た}べます','{食|た}べ＜たいです＞','{食|た}べ＜たくないです＞'],['{飲|の}みます','{飲|の}み＜たいです＞','{飲|の}み＜たくないです＞'],['{行|い}きます','{行|い}き＜たいです＞','{行|い}き＜たくないです＞']]},
{h:'〜へ 〜に {行|い}きます',x:['デパートへ {買|か}い{物|もの}＜に＞ {行|い}きます。','{京都|きょうと}へ お{寺|てら}を {見|み}＜に＞ {行|い}きます。'],m:['Purpose: noun + に, or verb without ます + に. Also with 来ます and 帰ります.','Scopo: nome + に, oppure verbo senza ます + に. Anche con 来ます e 帰ります.'],pic:'<span>🛍️</span><span>🚶</span>'},
{h:'どこか ／ {何|なに}か',x:['{冬休|ふゆやす}みに ＜どこか＞ {行|い}きましたか。','のどが かわきましたから、 ＜{何|なに}か＞ {飲|の}みたいです。'],m:['どこか = somewhere, 何か = something.','どこか = da qualche parte, 何か = qualcosa.'],pic:'<span>❓</span><span>🗺️</span>'}
],
pract:{
'ほしい':[
{p:'🚗',a:'わたしは {車|くるま}が ほしいです。',e:'I want a car.',i:'Vorrei una macchina.'},
{p:'💻',a:'わたしは {新|あたら}しい パソコンが ほしいです。',e:'I want a new computer.',i:'Vorrei un computer nuovo.'},
{p:'❓🎂',a:'*{誕生日|たんじょうび}に *{何|なに}が ^ほしいですか。',r:'{時計|とけい}が ほしいです。',e:'What do you want for your birthday?',i:'Che cosa vuoi per il compleanno?'},
{p:'🙅',a:'{今|いま} {何|なに}も ほしくないです。',e:'I don’t want anything now.',i:'Adesso non voglio niente.'}],
'〜たい':[
{p:'🍣',a:'わたしは すしを {食|た}べたいです。',e:'I want to eat sushi.',i:'Voglio mangiare il sushi.'},
{p:'🎬',a:'*{友|とも}だちと *{映画|えいが}を ^{見|み}たいです。',e:'I want to see a movie with a friend.',i:'Voglio vedere un film con un amico.'},
{p:'❓🗺️',a:'*{日本|にほん}で *どこへ ^{行|い}きたいですか。',r:'{沖縄|おきなわ}へ {行|い}きたいです。',e:'Where in Japan do you want to go?',i:'Dove vuoi andare in Giappone?'},
{p:'😫🙅',a:'つかれましたから、 {何|なに}も したくないです。',e:'I’m tired, so I don’t want to do anything.',i:'Sono stanco, quindi non voglio fare niente.'}],
'〜に {行|い}きます':[
{p:'🏬🛍️',a:'*デパートへ *{買|か}い{物|もの}に ^{行|い}きます。',e:'I’m going to the department store to shop.',i:'Vado ai grandi magazzini a fare spese.'},
{p:'🏞️🚶',a:'*{公園|こうえん}へ *{散歩|さんぽ}に ^{行|い}きます。',e:'I’m going to the park for a walk.',i:'Vado al parco a passeggiare.'},
{p:'📮✉️',a:'{郵便局|ゆうびんきょく}へ {手紙|てがみ}を {出|だ}しに {行|い}きます。',e:'I’m going to the post office to send a letter.',i:'Vado alla posta a spedire una lettera.',alt:['{手紙|てがみ}を {出|だ}しに {郵便局|ゆうびんきょく}へ {行|い}きます。']},
{p:'🇯🇵✍️',a:'*{日本|にほん}へ *{勉強|べんきょう}に ^{来|き}ました。',e:'I came to Japan to study.',i:'Sono venuto in Giappone a studiare.'},
{p:'🌊🏊',a:'*{海|うみ}へ *{泳|およ}ぎに ^{行|い}きたいです。',e:'I want to go to the sea to swim.',i:'Voglio andare al mare a nuotare.'}],
'どこか・{何|なに}か':[
{p:'🌞❓',a:'*{日|にち}ようびに *どこか ^{行|い}きましたか。',r:'いいえ、 どこも {行|い}きませんでした。',e:'Did you go anywhere on Sunday?',i:'Domenica sei andato da qualche parte?'},
{p:'🥤',a:'のどが かわきましたから、 {何|なに}か {飲|の}みたいです。',e:'I’m thirsty, so I want something to drink.',i:'Ho sete, vorrei bere qualcosa.'}]
},
talk:[
['{今|いま} {何|なに}が いちばん ほしいですか。','〜が ほしいです。 〜から。','What do you want most now?','Che cosa vorresti di più adesso?'],
['{日本|にほん}で {何|なに}を したいですか。','〜を したいです。','What do you want to do in Japan?','Che cosa vuoi fare in Giappone?'],
['{週末|しゅうまつ} どこか {行|い}きたいですか。','はい、 〜へ {行|い}きたいです。 ／ いいえ、 どこも {行|い}きたくないです。','Do you want to go anywhere this weekend?','Questo fine settimana vuoi andare da qualche parte?'],
['{日本|にほん}へ {何|なに}を しに {来|き}ましたか。','〜に {来|き}ました。','What did you come to Japan to do?','Che cosa sei venuto a fare in Giappone?'],
['どんな うちが ほしいですか。','〜い うちが ほしいです。 ／ 〜な うちが ほしいです。','What kind of house do you want?','Che tipo di casa vorresti?']
],
quiz:[
['わたしは {車|くるま}＿ ほしいです。',['が','に','へ'],'〜が ほしいです','〜が ほしいです'],
['わたしは {日本|にほん}へ ＿です。',['いきたい','いきますたい','いくたい'],'Verb without ます + たい','Verbo senza ます + たい'],
['おなかが いっぱいですから、 {何|なに}も ＿です。',['たべたくない','たべたいない','たべない たい'],'Negative: 〜たくないです','Negativo: 〜たくないです'],
['デパートへ くつを ＿に {行|い}きます。',['かい','かいます','かう'],'Verb without ます + に 行きます','Verbo senza ます + に 行きます'],
['{公園|こうえん}へ さんぽ＿ {行|い}きます。',['に','を','が'],'Purpose: noun + に','Scopo: nome + に'],
['「{日|にち}ようびに ＿ {行|い}きましたか。」「はい、 {海|うみ}へ {行|い}きました。」',['どこか','どこも','だれか'],'どこか = somewhere','どこか = da qualche parte'],
['のどが ＿から、 {水|みず}を {飲|の}みたいです。',['かわきました','すきました','つかれました'],'のどが かわきました = I’m thirsty','のどが かわきました = ho sete'],
['おなかが ＿から、 {何|なに}か {食|た}べたいです。',['すきました','いっぱいです','かわきました'],'おなかが すきました = I’m hungry','おなかが すきました = ho fame'],
['この {部屋|へや}は ＿です。 もっと {大|おお}きい {部屋|へや}が ほしいです。',['せまい','ひろい','さびしい'],'せまい = small (room)','せまい = piccolo, stretto'],
['🏊 プールで ＿。',['およぎます','あそびに','つかれます'],'およぎます = swim','およぎます = nuotare'],
['{去年|きょねん} ＿。 かのじょは {今|いま} わたしの つまです。',['けっこんしました','さんぽしました','しょくじしました'],'けっこんします = get married','けっこんします = sposarsi']
]
};
