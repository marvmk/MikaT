window.LESSON={
no:9,
title:['すき・じょうず','likes, skills, reasons','gusti, capacità, motivi'],
labels:{'どうし・けいようし':['verbs, adjectives','verbi, aggettivi'],'しゅみ':['hobbies','passatempi'],'もの・{家族|かぞく}':['things, family','cose, famiglia'],'すき・じょうず':['like, good at','piacere, bravo'],'あります・わかります':['have, understand','avere, capire'],'〜から':['because','perché'],'どのくらい？':['how well, how much','quanto']},
scene:()=>`<path fill="#f28482" d="M0 0h1000v430H0z"/><path d="M500 430L120 0h170zM500 430L420 0h160zM500 430L710 0h170zM500 430L0 180V60zM500 430L1000 180V60z" fill="#f59e8b"/><g transform="translate(380 120)"><circle r="62" fill="#fff"/><path d="M-48-38q30 38 0 78M48-38q-30 38 0 78" fill="none" stroke="#c0392b" stroke-width="7"/><path d="M-34-18l-10 4M-33 2h-11M-35 20l-10-3M34-18l10 4M33 2h11M35 20l10-3" stroke="#c0392b" stroke-width="5" stroke-linecap="round"/></g><g transform="translate(590 50)"><path d="M0 130V16L84 0v112" fill="none" stroke="#1c2340" stroke-width="14"/><path d="M0 16L84 0v24L0 40z" fill="#1c2340"/><ellipse cx="-16" cy="130" rx="27" ry="19" fill="#1c2340"/><ellipse cx="68" cy="112" rx="27" ry="19" fill="#1c2340"/></g><g transform="translate(60 120)"><path d="M60 0C100-34 168-6 168 52q0 60-66 60-22 0-14 22t-26 20C-14 150-18 30 60 0z" fill="#f2c38b"/><circle cx="52" cy="40" r="15" fill="#1b62a8"/><circle cx="100" cy="26" r="15" fill="#ffd166"/><circle cx="136" cy="60" r="15" fill="#2f7d5b"/><circle cx="34" cy="84" r="15" fill="#b3315f"/></g><g transform="translate(820 110) rotate(24)"><rect x="-22" y="40" width="44" height="130" rx="18" fill="#2b2f45"/><circle cy="10" r="42" fill="#c8d6e5"/><path d="M-38-6h76M-42 12h84M-36 30h72M-18-28v76M0-32v84M18-28v76" stroke="#8795a8" stroke-width="4"/><path d="M-28 42h56v14h-56z" fill="#ffd166"/></g>`,
hero:{q:'スポーツが すきですか。',a:[['はい','yes','sì','はい、 だいすきです。'],['いいえ','no','no','いいえ、 あまり すきじゃありません。']]},
words:{
'どうし・けいようし':[['💡','わかります','understand','capire'],['🙌','あります','have','avere'],['❤️','{好|す}き[な]','like','mi piace'],['💔','きらい[な]','dislike','non mi piace'],['🏆','じょうず[な]','good at','bravo a'],['😅','へた[な]','bad at','non bravo a']],
'しゅみ':[['🍳','{料理|りょうり}','cooking, dish','cucina, piatto'],['🥤','{飲|の}み{物|もの}','drink','bevanda'],['⚽','スポーツ','sports','sport'],['⚾','{野球|やきゅう}','baseball','baseball'],['💃','ダンス','dance','ballo'],['🎵','{音楽|おんがく}','music','musica'],['🎤','{歌|うた}','song','canzone'],['🎶','カラオケ','karaoke','karaoke'],['🎨','{絵|え}','picture, drawing','disegno, quadro']],
'もの・{家族|かぞく}':[['🪙','こまかい お{金|かね}','small change','spiccioli'],['🎫','チケット','ticket','biglietto'],['⏳','{時間|じかん}','time','tempo'],['🤵','ご{主人|しゅじん}','husband (someone else’s)','marito (di altri)'],['🤵','{主人|しゅじん}','my husband','mio marito'],['👰','{奥|おく}さん','wife (someone else’s)','moglie (di altri)'],['👰','{妻|つま}','my wife','mia moglie']]
},
pats:[
{h:'〜が {好|す}きです ／ じょうずです',x:['わたしは {音楽|おんがく}＜が＞ {好|す}きです。','{母|はは}は {料理|りょうり}＜が＞ じょうずです。'],m:['The thing you like or are good at takes が. Don’t say わたしは 〜が じょうずです about yourself; say すきです.','Ciò che piace o in cui si è bravi prende が. Di sé stessi non si dice 〜が じょうずです, ma すきです.'],pic:'<span>🎵</span><span>❤️</span>'},
{h:'〜が あります ／ わかります',x:['わたしは {車|くるま}＜が＞ あります。','{日本語|にほんご}＜が＞ わかります。'],m:['With あります (have) and わかります (understand), use が, not を.','Con あります (avere) e わかります (capire) si usa が, non を.'],pic:'<span>🚗</span><span>💡</span>'},
{h:'どのくらい？',m:['These words go before the verb.','Queste parole stanno prima del verbo.'],tbl:[['','わかります','あります'],['100%','＜よく＞ わかります','＜たくさん＞ あります'],['30%','＜{少|すこ}し＞ わかります','＜{少|すこ}し＞ あります'],['10%','＜あまり＞ わかりません','＜あまり＞ ありません'],['0%','＜{全然|ぜんぜん}＞ わかりません','＜{全然|ぜんぜん}＞ ありません']]},
{h:'〜から、 〜',x:['{時間|じかん}が ありません＜から＞、 {行|い}きません。'],m:['から comes after the reason: “because I have no time”.','から viene dopo il motivo: “perché non ho tempo”.'],pic:'<span>⏳</span><span>🙅</span>'},
{h:'どうして 〜か',x:['＜どうして＞ {早|はや}く {帰|かえ}りますか。','{用事|ようじ}が あります＜から＞。'],m:['Ask why with どうして and answer with 〜から.','Si chiede perché con どうして e si risponde con 〜から.'],pic:'<span>❓</span><span>🏠</span>'},
{h:'どんな 〜が {好|す}きですか',x:['＜どんな＞ スポーツが {好|す}きですか。','サッカーが {好|す}きです。'],m:['What kind of … do you like?','Che tipo di … ti piace?'],pic:'<span>⚽</span><span>⚾</span>'}
],
pract:{
'すき・じょうず':[
{p:'⚽❤️',a:'わたしは スポーツが {好|す}きです。',e:'I like sports.',i:'Mi piace lo sport.'},
{p:'🎬❤️❤️',a:'わたしは {映画|えいが}が だいすきです。',e:'I love movies.',i:'Mi piace tantissimo il cinema.'},
{p:'👩🍳🏆',a:'{母|はは}は {料理|りょうり}が じょうずです。',e:'My mother is good at cooking.',i:'Mia madre è brava a cucinare.'},
{p:'🐟💔',a:'わたしは {魚|さかな}が きらいです。',e:'I don’t like fish.',i:'Non mi piace il pesce.'},
{p:'🎾😅',a:'わたしは テニスが へたです。',e:'I’m bad at tennis.',i:'Non sono bravo a tennis.'},
{p:'🎤❓',a:'どんな {歌|うた}が {好|す}きですか。',r:'{日本|にほん}の {歌|うた}が {好|す}きです。',e:'What kind of songs do you like?',i:'Che tipo di canzoni ti piacciono?'}],
'あります・わかります':[
{p:'🚗🙌',a:'わたしは {車|くるま}が あります。',e:'I have a car.',i:'Ho una macchina.'},
{p:'🖊️❓',a:'ボールペンが ありますか。',r:'はい、 あります。',e:'Do you have a ballpoint pen?',i:'Hai una penna a sfera?'},
{p:'🇬🇧💡',a:'ミラーさんは {英語|えいご}が わかります。',e:'Mr. Miller understands English.',i:'Il signor Miller capisce l’inglese.'}],
'どのくらい？':[
{p:'🇯🇵💡💯',a:'*{日本語|にほんご}が *よく ^わかります。',e:'I understand Japanese well.',i:'Capisco bene il giapponese.'},
{p:'⏳ 30%',a:'*{時間|じかん}が *{少|すこ}し ^あります。',e:'I have a little time.',i:'Ho un po’ di tempo.'},
{p:'💰 0%',a:'*お{金|かね}が *{全然|ぜんぜん} ^ありません。',e:'I have no money at all.',i:'Non ho affatto soldi.'},
{p:'🎵 10%',a:'*{音楽|おんがく}が *あまり ^わかりません。',e:'I don’t understand music very well.',i:'Non capisco molto di musica.'}],
'〜から':[
{p:'🎂🍰',a:'{誕生日|たんじょうび}ですから、 ケーキを {買|か}います。',e:'It’s my birthday, so I’ll buy a cake.',i:'È il mio compleanno, quindi compro una torta.'},
{p:'⏳❌🙅',a:'{時間|じかん}が ありませんから、 {行|い}きません。',e:'I have no time, so I won’t go.',i:'Non ho tempo, quindi non vado.'},
{p:'🍣❤️',a:'すしが {好|す}きですから、 よく {食|た}べます。',e:'I like sushi, so I eat it often.',i:'Mi piace il sushi, quindi lo mangio spesso.'},
{p:'❓🏠',a:'どうして {早|はや}く {帰|かえ}りますか。',r:'{用事|ようじ}が ありますから。',e:'Why are you going home early?',i:'Perché torni a casa presto?'}]
},
talk:[
['どんな スポーツが {好|す}きですか。','〜が {好|す}きです。','What sports do you like?','Che sport ti piacciono?'],
['どんな {食|た}べ{物|もの}が きらいですか。','〜が きらいです。 ／ きらいな {食|た}べ{物|もの}は ありません。','What food do you dislike?','Che cibo non ti piace?'],
['{漢字|かんじ}が わかりますか。','はい、 {少|すこ}し わかります。 ／ いいえ、 あまり わかりません。','Do you understand kanji?','Capisci i kanji?'],
['{今日|きょう} {時間|じかん}が ありますか。','はい、 あります。 ／ いいえ、 ありません。 〜から。','Do you have time today?','Oggi hai tempo?'],
['どうして {日本語|にほんご}を {勉強|べんきょう}しますか。','〜が {好|す}きですから。','Why do you study Japanese?','Perché studi il giapponese?']
],
quiz:[
['わたしは {音楽|おんがく}＿ すきです。',['が','を','に'],'〜が すきです','〜が すきです'],
['{日本語|にほんご}＿ わかります。',['が','を','で'],'〜が わかります','〜が わかります'],
['お{金|かね}が ＿ ありません。 （0%）',['ぜんぜん','よく','たくさん'],'ぜんぜん + negative = not at all','ぜんぜん + negativo = per niente'],
['{英語|えいご}が ＿ わかります。 （100%）',['よく','あまり','ぜんぜん'],'よく = well','よく = bene'],
['お{金|かね}が ＿ あります。 💰💰💰',['たくさん','あまり','ぜんぜん'],'たくさん = a lot','たくさん = molto, molti'],
['{時間|じかん}が ありません＿、 {行|い}きません。',['から','が','と'],'から = because, so','から = perché, quindi'],
['「＿ {行|い}きませんか。」「{忙|いそが}しいですから。」',['どうして','どんな','どこ'],'どうして = why','どうして = perché'],
['「＿ {歌|うた}が すきですか。」「{日本|にほん}の {歌|うた}が すきです。」',['どんな','どうして','だれ'],'どんな + noun = what kind of','どんな + nome = che tipo di'],
['{好|す}き ↔ ＿',['きらい','へた','じょうず'],'Opposites: like ↔ dislike','Contrari: mi piace ↔ non mi piace'],
['じょうず ↔ ＿',['へた','きらい','{好|す}き'],'Opposites: good at ↔ bad at','Contrari: bravo ↔ non bravo'],
['わたしの ＿は {先生|せんせい}です。 👰',['つま','おくさん','ごしゅじん'],'Use つま for your own wife.','Per la propria moglie si dice つま.'],
['⚾ ＿が すきです。',['やきゅう','おんがく','ダンス'],'やきゅう = baseball','やきゅう = baseball']
]
};
