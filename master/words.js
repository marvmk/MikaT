// 普通体マスター・丁寧体マスター共通の単語
// 書き方：漢字|ひらがな（辞書形）|英語|イタリア語
// v1=動詞グループ1  v2=グループ2  v3=グループ3  i=い形容詞  na=な形容詞
// 活用（〜ない、〜た、〜ます など）とローマ字は master.js が自動で作ります
window.MASTER_WORDS={
part1:{ // 第1課〜第10課
v1:`行く|いく|to go|andare
帰る|かえる|to go home, to return|tornare a casa
働く|はたらく|to work|lavorare
休む|やすむ|to rest, to take time off|riposare
終わる|おわる|to finish|finire
飲む|のむ|to drink|bere
吸う|すう|to smoke|fumare
聞く|きく|to listen, to hear|ascoltare, sentire
読む|よむ|to read|leggere
書く|かく|to write|scrivere
買う|かう|to buy|comprare
撮る|とる|to take (a photo)|fare (una foto)
会う|あう|to meet|incontrare
切る|きる|to cut|tagliare
送る|おくる|to send|spedire
もらう|もらう|to receive|ricevere
貸す|かす|to lend|prestare
習う|ならう|to learn (from someone)|imparare (da qualcuno)
わかる|わかる|to understand|capire
ある|ある|to exist (things), to have|esserci (cose), avere`,
v2:`食べる|たべる|to eat|mangiare
見る|みる|to see, to watch|vedere, guardare
起きる|おきる|to get up|alzarsi
寝る|ねる|to sleep, to go to bed|dormire, andare a letto
あげる|あげる|to give|dare, regalare
借りる|かりる|to borrow|prendere in prestito
教える|おしえる|to teach|insegnare
かける|かける|to make (a phone call)|fare (una telefonata)
いる|いる|to exist (people, animals)|esserci (persone, animali)`,
v3:`する|する|to do|fare
来る|くる|to come|venire
勉強する|べんきょうする|to study|studiare`,
i:`大きい|おおきい|big|grande
小さい|ちいさい|small|piccolo
新しい|あたらしい|new|nuovo
古い|ふるい|old (things)|vecchio
いい|いい|good|buono
悪い|わるい|bad|cattivo
暑い|あつい|hot (weather)|caldo (clima)
寒い|さむい|cold (weather)|freddo (clima)
冷たい|つめたい|cold (to the touch)|freddo (al tatto)
難しい|むずかしい|difficult|difficile
易しい|やさしい|easy|facile
高い|たかい|high, expensive|alto, costoso
安い|やすい|cheap|economico
低い|ひくい|low|basso
おもしろい|おもしろい|interesting|interessante
おいしい|おいしい|delicious|buono (cibo)
忙しい|いそがしい|busy|impegnato
楽しい|たのしい|fun|divertente
白い|しろい|white|bianco
黒い|くろい|black|nero
赤い|あかい|red|rosso
青い|あおい|blue|blu`,
na:`ハンサム|ハンサム|handsome|bello (uomo)
きれい|きれい|beautiful, clean|bello, pulito
静か|しずか|quiet|silenzioso
にぎやか|にぎやか|lively|animato
有名|ゆうめい|famous|famoso
親切|しんせつ|kind|gentile
元気|げんき|healthy, energetic|in forma
暇|ひま|free (time)|libero
便利|べんり|convenient|comodo, pratico
すてき|すてき|lovely, wonderful|splendido
好き|すき|to like|mi piace
嫌い|きらい|to dislike|non mi piace
上手|じょうず|good at|bravo a
下手|へた|bad at|non bravo a`},
part2:{ // 第11課〜第18課
v1:`かかる|かかる|to take (time, money)|volerci (tempo, denaro)
遊ぶ|あそぶ|to play, to hang out|giocare, uscire
泳ぐ|およぐ|to swim|nuotare
入る|はいる|to enter|entrare
出す|だす|to take out, to hand in|tirare fuori, consegnare
消す|けす|to turn off|spegnere
急ぐ|いそぐ|to hurry|affrettarsi
待つ|まつ|to wait|aspettare
曲がる|まがる|to turn (right, left)|girare (a destra, a sinistra)
持つ|もつ|to hold, to carry|tenere, portare
取る|とる|to take, to pass|prendere, passare
手伝う|てつだう|to help|aiutare
呼ぶ|よぶ|to call|chiamare
話す|はなす|to speak|parlare
降る|ふる|to rain|piovere
立つ|たつ|to stand up|alzarsi in piedi
座る|すわる|to sit down|sedersi
使う|つかう|to use|usare
置く|おく|to put|mettere
作る|つくる|to make|fare, produrre
売る|うる|to sell|vendere
知る|しる|to get to know|venire a sapere
住む|すむ|to live (in a place)|abitare
思い出す|おもいだす|to remember, to recall|ricordare
乗る|のる|to get on, to ride|salire su
押す|おす|to push|premere, spingere
なくす|なくす|to lose (a thing)|perdere (un oggetto)
払う|はらう|to pay|pagare
返す|かえす|to give back|restituire
脱ぐ|ぬぐ|to take off (clothes)|togliersi (i vestiti)
持って行く|もって いく|to take (a thing) with you|portare via con sé
洗う|あらう|to wash|lavare
弾く|ひく|to play (piano, guitar)|suonare (piano, chitarra)
歌う|うたう|to sing|cantare`,
v2:`迎える|むかえる|to go to meet, to welcome|andare a prendere, accogliere
疲れる|つかれる|to get tired|stancarsi
出る|でる|to go out, to leave|uscire
つける|つける|to turn on|accendere
開ける|あける|to open|aprire
閉める|しめる|to close|chiudere
止める|とめる|to stop, to park|fermare, parcheggiare
見せる|みせる|to show|mostrare
始める|はじめる|to start|iniziare
降りる|おりる|to get off|scendere da
乗り換える|のりかえる|to change (trains)|cambiare (treno)
浴びる|あびる|to take (a shower)|fare (una doccia)
入れる|いれる|to put in|mettere dentro
やめる|やめる|to quit|smettere, lasciare
覚える|おぼえる|to memorize|memorizzare
忘れる|わすれる|to forget|dimenticare
出かける|でかける|to go out|uscire di casa
できる|できる|to be able to|potere, saper fare
集める|あつめる|to collect|collezionare, raccogliere
捨てる|すてる|to throw away|buttare via
換える|かえる|to exchange|cambiare, scambiare`,
v3:`結婚する|けっこんする|to get married|sposarsi
買い物する|かいものする|to do the shopping|fare la spesa
食事する|しょくじする|to have a meal|mangiare, fare un pasto
散歩する|さんぽする|to take a walk|passeggiare
コピーする|コピーする|to copy|fotocopiare
研究する|けんきゅうする|to do research|fare ricerca
心配する|しんぱいする|to worry|preoccuparsi
残業する|ざんぎょうする|to work overtime|fare gli straordinari
出張する|しゅっちょうする|to go on a business trip|andare in viaggio d’affari
持って来る|もって くる|to bring (a thing)|portare qui
運転する|うんてんする|to drive|guidare
予約する|よやくする|to reserve|prenotare
見学する|けんがくする|to visit for study|visitare per studio`,
i:`近い|ちかい|near|vicino
遠い|とおい|far|lontano
速い|はやい|fast|veloce
早い|はやい|early|presto
遅い|おそい|slow, late|lento, tardi
多い|おおい|many, much|molti, molto
少ない|すくない|few, little|pochi, poco
暖かい|あたたかい|warm|mite, tiepido
涼しい|すずしい|cool|fresco
甘い|あまい|sweet|dolce
辛い|からい|spicy|piccante
重い|おもい|heavy|pesante
軽い|かるい|light (weight)|leggero
欲しい|ほしい|to want (a thing)|volere (una cosa)
寂しい|さびしい|lonely|triste, solo
広い|ひろい|wide, spacious|ampio, spazioso
狭い|せまい|narrow, small|stretto, piccolo
若い|わかい|young|giovane
長い|ながい|long|lungo
短い|みじかい|short|corto
明るい|あかるい|bright|luminoso
暗い|くらい|dark|buio
危ない|あぶない|dangerous|pericoloso`,
na:`簡単|かんたん|easy, simple|facile, semplice
大変|たいへん|hard, tough|faticoso, duro
大切|たいせつ|important|importante
大丈夫|だいじょうぶ|all right|a posto, va bene`},
part3:{ // 第19課〜第25課
v1:`登る|のぼる|to climb|salire, scalare
泊まる|とまる|to stay (at a hotel)|alloggiare (in un hotel)
なる|なる|to become|diventare
要る|いる|to need|avere bisogno di
直す|なおす|to repair, to correct|riparare, correggere
思う|おもう|to think|pensare
言う|いう|to say|dire
勝つ|かつ|to win|vincere
役に立つ|やく に たつ|to be useful|essere utile
はく|はく|to put on (shoes, trousers)|mettersi (scarpe, pantaloni)
かぶる|かぶる|to put on (a hat)|mettersi (un cappello)
回す|まわす|to turn (a knob)|girare (una manopola)
引く|ひく|to pull|tirare
触る|さわる|to touch|toccare
動く|うごく|to move, to work|muoversi, funzionare
歩く|あるく|to walk|camminare
渡る|わたる|to cross (a bridge)|attraversare (un ponte)
連れて行く|つれて いく|to take (a person) with you|portare (una persona) con sé
着く|つく|to arrive|arrivare
頑張る|がんばる|to do your best|fare del proprio meglio`,
v2:`調べる|しらべる|to check, to look up|controllare, cercare
足りる|たりる|to be enough|bastare
負ける|まける|to lose (a game)|perdere (una partita)
着る|きる|to put on (a shirt)|mettersi (una camicia)
生まれる|うまれる|to be born|nascere
変える|かえる|to change|cambiare
気をつける|き を つける|to be careful|fare attenzione
くれる|くれる|to give (to me)|dare (a me)
考える|かんがえる|to think about|pensare, riflettere`,
v3:`掃除する|そうじする|to clean (a room)|pulire (una stanza)
洗濯する|せんたくする|to do the laundry|fare il bucato
練習する|れんしゅうする|to practice|esercitarsi
修理する|しゅうりする|to repair|riparare
電話する|でんわする|to phone|telefonare
引っ越しする|ひっこしする|to move house|traslocare
連れて来る|つれて くる|to bring (a person)|portare qui (una persona)
紹介する|しょうかいする|to introduce|presentare
案内する|あんないする|to show around|fare da guida
説明する|せつめいする|to explain|spiegare
留学する|りゅうがくする|to study abroad|studiare all’estero`,
i:`眠い|ねむい|sleepy|assonnato
強い|つよい|strong|forte
弱い|よわい|weak|debole
すごい|すごい|amazing|incredibile`,
na:`無理|むり|impossible|impossibile
無駄|むだ|wasteful, no use|inutile, uno spreco
不便|ふべん|inconvenient|scomodo`}
};
