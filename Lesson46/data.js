window.LESSON={
no:46,
title:['〜ところです・〜ばかりです','just now, just done, should be','proprio ora, appena, dovrebbe'],
kanji:'n4',
labels:{'どうし':['verbs','verbi'],'めいし':['nouns','nomi'],'ほかの ことば':['other words','altre parole'],'〜ところです':['about to, in the middle of, just did','sto per, sto facendo, ho appena'],'〜ばかりです':['it’s only been a short time','è da poco che'],'〜はずです':['it should be','dovrebbe']},
scene:A=>`<path fill="#c9d6ff" d="M0 0h1000v430H0z"/><path fill="#6a7fbf" d="M0 200h1000v230H0z"/><path d="M0 190h1000v12H0z" fill="#53659f"/><g transform="translate(160 76)"><path d="M0 44h150v84H0z" fill="#f1f3f5"/><path d="M0 30h150v18H0z" fill="#495057"/><path d="M14 66h122v46H14z" fill="#343a40"/><path d="M34 22q-8-12 0-24M74 22q-8-12 0-24M114 22q-8-12 0-24" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M30 100q14-34 26-8 12-34 24 0 14-26 30 8z" fill="#ff8c42"/></g>${A.person(430,122,1.12,{top:'#e07a5f',skin:'#ffd9bd'})}<g transform="translate(600 88)"><circle r="62" fill="#fff" stroke="#1c2340" stroke-width="11"/><path d="M0 0V-38M0 0h28" stroke="#1c2340" stroke-width="9" stroke-linecap="round"/><path d="M0 0L0-50A50 50 0 0 1 50 0z" fill="#ffd166" opacity=".7"/><circle r="6" fill="#d62246"/></g><g transform="translate(730 80)"><path d="M0 20h130v84H0z" fill="#f4a261"/><path d="M130 50h44l26 28v26h-70z" fill="#e76f51"/><path d="M142 60h26l16 20h-42z" fill="#dff1ff"/><circle cx="40" cy="108" r="19" fill="#1c2340"/><circle cx="160" cy="108" r="19" fill="#1c2340"/><path d="M42 40h46v40H42z" fill="#fff"/></g>`,
hero:{q:'もしもし、 {今|いま} {何|なに}を して いますか。',a:[['これから','about to','sto per','これから {昼|ひる}ごはんを {食|た}べる ところです。'],['{今|いま}','right now','proprio adesso','{今|いま} {昼|ひる}ごはんを {食|た}べて いる ところです。'],['たった {今|いま}','just finished','ho appena finito','たった {今|いま} {昼|ひる}ごはんを {食|た}べた ところです。']]},
words:{
'どうし':[['🥩🔥','やきます','bake, grill, roast','cuocere al forno, grigliare'],['🤝📄','わたします','hand over','consegnare, dare'],['🏠🏃‍♂️','かえって きます','come back','tornare, rientrare'],['🚌💨','[バスが] {出|で}ます','[a bus] leave','[l’autobus] parte']],
'めいし':[['🏠❌','るす','absence','assenza'],['🚚📦','たくはいびん','delivery service','corriere espresso'],['🕵️‍♂️💡','げんいん','cause','causa, motivo'],['💉🏥','ちゅうしゃ','injection','iniezione'],['🍱🤤','しょくよく','appetite','appetito'],['📜✨','パンフレット','pamphlet','opuscolo, volantino'],['📻🎶','ステレオ','stereo','stereo'],['👉📍','こちら','here, this way','da questa parte, qui'],['📍👤','〜の ところ','place around ~','il posto di ~, verso ~'],['🍳🔥','ガスレンジ','gas range','fornello a gas']],
'ほかの ことば':[['🎯✨','ちょうど','exactly','esattamente, proprio'],['⏳✨','たった いま','just now','proprio ora, poco fa'],['🕒❓','いま いいですか','Is now a good time?','Va bene adesso?']]
},
pats:[
{h:'〜ところです',m:['Which stage are you at? Use the dictionary form, 〜て いる or the た-form.','A che punto sei? Si usa la forma del dizionario, 〜て いる o la forma in た.'],tbl:[['','〜ところです'],['これから','{始|はじ}まる ＜ところです＞'],['{今|いま}','{調|しら}べて いる ＜ところです＞'],['たった {今|いま}','{帰|かえ}って {来|き}た ＜ところです＞']]},
{h:'〜る ／ 〜て いる ／ 〜た ところです',x:['ちょうど {今|いま}から {試合|しあい}が {始|はじ}まる ＜ところです＞。','{今|いま} {原因|げんいん}を {調|しら}べて いる ＜ところです＞。','たった {今|いま} バスが {出|で}た ＜ところです＞。'],m:['Just before, during, just after.','Subito prima, durante, subito dopo.'],pic:'<span>🚌</span><span>💨</span>'},
{h:'〜ばかりです',x:['さっき {昼|ひる}ごはんを {食|た}べた ＜ばかりです＞。','{木村|きむら}さんは {先月|せんげつ} この {会社|かいしゃ}に {入|はい}った ＜ばかりです＞。'],m:['た-form + ばかり. You feel that little time has passed; it can even be months. ところ is only for a moment ago.','Forma in た + ばかり. Si sente che è passato poco tempo, anche mesi. ところ vale solo per un attimo fa.'],pic:'<span>👶</span><span>🆕</span>'},
{h:'〜はずです',x:['{荷物|にもつ}は あした {届|とど}く ＜はずです＞。','{部長|ぶちょう}は {今日|きょう} {忙|いそが}しい ＜はずです＞。'],m:['It should be so: you have a good reason to think it. な-adjective + な; noun + の.','Dovrebbe essere così: c’è un buon motivo per pensarlo. Aggettivo in な + な; nome + の.'],pic:'<span>📦</span><span>📅</span>'}
],
pract:{
'〜ところです':[
{p:'🚪🚶 これから',a:'これから {出|で}かける ところです。',e:'I’m just about to go out.',i:'Sto per uscire.'},
{p:'🥩🔥 {今|いま}',a:'{今|いま} {肉|にく}を {焼|や}いて いる ところです。',e:'I’m grilling the meat right now.',i:'Sto grigliando la carne proprio adesso.'},
{p:'🚌💨 たった{今|いま}',a:'たった {今|いま} バスが {出|で}た ところです。',e:'The bus has just left.',i:'L’autobus è appena partito.'},
{p:'📞❓',a:'もう {資料|しりょう}を {送|おく}りましたか。',r:'いいえ、 {今|いま} {準備|じゅんび}して いる ところです。',e:'Have you sent the documents yet?',i:'Ha già inviato i documenti?'}],
'〜ばかりです':[
{p:'🇯🇵✈️🆕',a:'*{先週|せんしゅう} *{日本|にほん}へ ^{来|き}た ばかりです。',e:'I only came to Japan last week.',i:'Sono arrivato in Giappone solo la settimana scorsa.'},
{p:'💻🆕💥',a:'{買|か}った ばかりなのに、 もう {壊|こわ}れて しまいました。',e:'I only just bought it, and it’s already broken.',i:'L’ho appena comprato ed è già rotto.'},
{p:'👶🍼',a:'この {赤|あか}ちゃんは {生|う}まれた ばかりです。',e:'This baby has only just been born.',i:'Questo bambino è appena nato.'}],
'〜はずです':[
{p:'📦📅',a:'*{荷物|にもつ}は *あした ^{届|とど}く はずです。',e:'The parcel should arrive tomorrow.',i:'Il pacco dovrebbe arrivare domani.'},
{p:'🏠❌🔦',a:'{電気|でんき}が {消|き}えて いますから、 {留守|るす}の はずです。',e:'The lights are off, so they should be out.',i:'Le luci sono spente, quindi non dovrebbe esserci nessuno.'},
{p:'👨❓',a:'{渡辺|わたなべ}さんは {来|く}るでしょうか。',r:'ええ、 {来|く}る はずです。 きのう {電話|でんわ}が ありましたから。',e:'Will Ms. Watanabe come, I wonder?',i:'La signora Watanabe verrà?'},
{p:'🇮🇹🗣️',a:'{彼女|かのじょ}は ローマに {住|す}んで いたから、 イタリア{語|ご}が {上手|じょうず}な はずです。',e:'She lived in Rome, so her Italian should be good.',i:'Ha vissuto a Roma, quindi il suo italiano dovrebbe essere buono.'}]
},
talk:[
['（📞） もしもし、 {今|いま} いいですか。','すみません。 {今|いま} 〜て いる ところです。 ／ はい、 いいですよ。','Hello, is now a good time?','Pronto, va bene se parliamo adesso?'],
['この {授業|じゅぎょう}の あと、 {何|なに}を しますか。','〜ます。 ／ まだ {決|き}めて いません。','What will you do after this lesson?','Che cosa fai dopo questa lezione?'],
['{最近|さいきん} {始|はじ}めた ことが ありますか。','〜を {始|はじ}めた ばかりです。','Is there anything you’ve recently started?','C’è qualcosa che hai iniziato da poco?'],
['{買|か}った ばかりの {物|もの}を {紹介|しょうかい}して ください。','これは {先週|せんしゅう} {買|か}った ばかりの 〜です。','Introduce something you’ve just bought.','Presenta una cosa che hai appena comprato.'],
['あなたの {国|くに}は {今|いま} どんな {天気|てんき}ですか。','{今|いま} 〜{月|がつ}ですから、 〜はずです。','What should the weather be like in your country now?','Che tempo dovrebbe fare adesso nel tuo Paese?']
],
quiz:[
['これから {映画|えいが}が ＿ ところです。',['{始|はじ}まる','{始|はじ}まった','{始|はじ}まって いた'],'About to: dictionary form','Sta per: forma del dizionario'],
['たった {今|いま} {駅|えき}に ＿ ところです。',['{着|つ}いた','{着|つ}く','{着|つ}いて'],'Just did: た-form','Ha appena: forma in た'],
['{今|いま} レポートを ＿ ところです。 ✍️',['{書|か}いて いる','{書|か}き','{書|か}いて'],'Right now: 〜て いる','Proprio adesso: 〜て いる'],
['{去年|きょねん} {結婚|けっこん}した ＿です。',['ばかり','ところ','ように'],'Last year, but it feels recent: ばかり','L’anno scorso, ma sembra poco tempo: ばかり'],
['{日本|にほん}へ ＿ ばかりです。',['{来|き}た','{来|く}る','{来|き}て'],'た-form + ばかりです','Forma in た + ばかりです'],
['{会議|かいぎ}は {3時|さんじ}までですから、 もう {終|お}わって いる ＿です。',['はず','こと','まま'],'A good reason: はずです','Un buon motivo: はずです'],
['あしたは {休|やす}み＿ はずです。',['の','な','だ'],'Noun + の はずです','Nome + の はずです'],
['{受付|うけつけ}の {人|ひと}に {書類|しょるい}を ＿。 🤝📄',['わたします','やきます','でます'],'わたします = hand over','わたします = consegnare'],
['ピンポーン。 …だれも いません。 ＿です。 🏠❌',['るす','しょくよく','げんいん'],'るす = not at home','るす = assente'],
['{病気|びょうき}で ＿が ありません。 {何|なに}も {食|た}べたくないです。',['しょくよく','ちゅうしゃ','たくはいびん'],'しょくよく = appetite','しょくよく = appetito'],
['{事故|じこ}の ＿を {調|しら}べます。',['げんいん','るす','ガスレンジ'],'げんいん = cause','げんいん = causa']
]
};
