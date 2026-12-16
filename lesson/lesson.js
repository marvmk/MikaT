// 「レッスン」ページ共通のしくみ。各課の内容は LessonN/data.js にあります。
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const {no:NO,title:TITLE,hero:HERO,words:WORDS,pats:PATS,pract:PRACT,talk:TALK,quiz:QUIZ,labels:LABELS={}}=window.LESSON;

const N5=new Set('一二三四五六七八九十百千万円日月火水木金土年時分半今何午前後毎先間人男女子父母友学生校本名語国中外上下左右東西南北大小高長白行来見聞読書話食休出入天気雨電車山川0123456789,');
// 初級Ⅱ(kanji:'n4')では、N4の漢字も出す
if(window.LESSON.kanji==='n4')for(const c of '会同事自社発者地業方新場員立開手力問代明動京目通言理体田主題意不作用度強公持野以思家世多正安院心界教文元重近考画海売知道集別物使品計死特私始朝運終台広住無真有口少町料工建空急止送切転研足究楽起着店病質待試族銀早映親験英医仕去味写字答夜音注帰古歌買悪図週室歩風紙黒花春赤青館屋色走秋夏習駅洋旅服夕借曜飲肉貸堂鳥飯勉冬昼茶弟牛魚兄犬妹姉漢所')N5.add(c);
const R=s=>s.replace(/\{(.+?)\|(.+?)\}/g,(m,a,b)=>[...a].every(c=>N5.has(c))?`<ruby>${a}<rt>${b}</rt></ruby>`:b);
const clean=s=>s.replace(/[*^]/g,'');
const kana=s=>s.replace(/\{.+?\|(.+?)\}/g,'$1'),plain=s=>s.replace(/\{(.+?)\|.+?\}/g,'$1').replace(/[ \[\]]/g,'');
const RO={};('あいうえお a i u e o|かきくけこ ka ki ku ke ko|さしすせそ sa shi su se so|たちつてと ta chi tsu te to|なにぬねの na ni nu ne no|はひふへほ ha hi fu he ho|まみむめも ma mi mu me mo|やゆよ ya yu yo|らりるれろ ra ri ru re ro|わをん wa o n|ゔ vu|がぎぐげご ga gi gu ge go|ざじずぜぞ za ji zu ze zo|だぢづでど da ji zu de do|ばびぶべぼ ba bi bu be bo|ぱぴぷぺぽ pa pi pu pe po').split('|').forEach(l=>{const [k,...r]=l.split(' ');[...k].forEach((c,i)=>RO[c]=r[i])});
const FIX=o=>o.replace('sakuradaigaku','Sakura Daigaku').replace('hitoride','hitori de').replace('odaijini','odaiji ni').replace(/^ūn$/,'uun').replace('dōka','dō ka').replace('nanode','na node').replace('dōiu','dō iu');
const word=w=>FIX(w.split(/([A-Za-z]+)/).map((t,i)=>i%2?t:kw(t)).join(''));
const kw=w=>{let o='',d=0;w=w.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
 for(let i=0;i<w.length;i++){const c=w[i],n=w[i+1];
  if(c==='っ'){d=1;continue}
  if(c==='ー'){o=o.replace(/[aiueo]$/,v=>({a:'ā',i:'ī',u:'ū',e:'ē',o:'ō'})[v]);continue}
  let r=RO[c]??({'、':',','。':'.','「':'“','」':'”','／':' / ','・':' ','！':'!','？':'?','：':':'})[c]??c;
  if(n&&'ゃゅょぃぇぁぉ'.includes(n)){const v={ゃ:'ya',ゅ:'yu',ょ:'yo',ぃ:'i',ぇ:'e',ぁ:'a',ぉ:'o'}[n];r=c==='て'?'t'+v:/^(sh|ch|j)/.test(r)?r.replace(/i$/,'')+v.replace('y',''):r.slice(0,-1)+v;i++}
  if(c==='ん'&&n&&'あいうえおやゆよ'.includes(n))r="n'";
  if(d){r=(r.startsWith('ch')?'t':r[0])+r;d=0}o+=r}
 return o.replace(/ou/g,'ō').replace(/uu/g,'ū')};
const KEEP=new Set('とても この その あの でも なに だれも こども ひと いもうと おとうと くに くだもの たべもの のみもの もの はは デパート ノート テスト ポスト チョコレート いつも どうも どこも なにも あと ちょっと もっと そと まで へや ほんや どの おと ずっと のんで よんで あそんで すんで やすんで えらんで およいで いそいで ぬいで おっと きもの けど こと えいが とこや ううん それで だれにも こんで なんでも しなもの わすれもの ので どうか かも やっと きっと ひも こと ほど たのんで みなと なので だので きょうと おくりもの こいびと'.split(' '));
const NAMES=/(^|[ “(])(mirā|santosu|shumitto|guputa|tereza|satō(?=san)|maria|kimura|okinawa|hokkaidō|oosakajō|oosaka|burajirujin|furansugo|suzuki|watanabe|kurara|katō|itō|indoneshia|tawapon|doitsu|gohho|beru|bītoruzu|hakone|tōhoku|mona riza|genjimonogatari|murasakishikibu|da vinchi|tanaka|yamada|maiku mirā|nihonryōri|nihonjin|itariajin|amerikajin|kyōto|nihongo|nihon|itariago|eigo|itaria|amerika|furansu|burajiru|tōkyō|kyōto|ōsaka|fujisan|shinjuku|rōma|airando)(san|chan)?(?=$|[ .,?!”)])/g;
const part=t=>{if(t==='は')return 'wa';if(t==='へ')return 'e';if(KEEP.has(t))return word(t);const m=t.match(/^(.+?)(より|から|まで|[のがをにもでとはへや])$/);return m?word(m[1])+' '+({は:'wa',へ:'e'}[m[2]]||word(m[2])):word(t)};
const NA='きれい|べんり|ふべん|ひま|げんき|しずか|あめ|やすみ|がくせい|テスト|にちようび|びょうき|てんき|かじ|じゅっぷん|ざんねん|ちゅうし';
const roma=(s,cap=true)=>{const o=kana(s).replace(/([^ ])かも /g,'$1 かも ').replace(/([るうくすつぬむぐぶ])な(?=[！」。と]|$)/g,'$1 な').replace(/([んくう])できま/g,'$1 できま').replace(/([^ ])なのに/g,'$1 な のに').replace(/([るうくすつぬむぐぶただい])のに(?=[ 、]|$)/g,'$1 のに').replace(/([^ 「])なら(?=、| |／|$)/g,'$1 なら').replace(/([^ ])なので(?=、)/g,'$1 な ので').replace(/([るうくすつぬむぐぶたい])ので(?=、)/g,'$1 ので').replace(/([るうくすつぬむぐぶたい])の([はがを])(?= )/g,'$1 の $2').replace(/([^ ])か(?=、| どうか)/g,'$1 か').replace(/(でしょう|[もこよろぼそおとごの]う)か(?=。|$)/g,'$1 か').replace(/([^ ])ように/g,'$1 ように').replace(/(ねん)まえ/g,'$1 まえ').replace(/からだと/g,'から だと').replace(/([るいぬくすつむぐぶうた])ほど/g,'$1 ほど').replace(/(かんたん|びょういん|しゃいん|こういん|がくいん)です/g,'$1 です').replace(/([^ 「])なんです/g,'$1 な ん です').replace(/([るうくすつぬむぐぶいたただ])んです/g,'$1 ん です').replace(/([^ ])しか(?= )/g,'$1 しか').replace(/([いただるうくむぐぶつ])し(?=[、…])/g,'$1 し').replace(/([^ ])だ し/g,'$1 だ し').replace(/([^ 「んいく])([でに])([はも])(?=[ 、。])/g,(m,a,b,c,o,t)=>b==='に'&&/[なあ]/.test(a)&&(!o||/[ 「]/.test(t[o-1]))?m:a+' '+b+' '+c).replace(new RegExp('('+NA+')(だった|じゃなかった|じゃない|だ|でも)','g'),'$1 $2').replace(/(でしょう)/g,' $1').replace(/([^ ])(までに|けど)/g,'$1 $2').replace(/(しずか|ゆうめい|しんせつ|きれい|きらい|ひま|すき|べんり|すてき|たいせつ|しんぱい|いろいろ|じょうず|ひつよう|へん|じゆう|そう)な(?= )/g,'$1 な').replace(/(など|(?<!いた)だけ)/g,' $1').replace(/へ(?=も|（)/g,' へ ').replace(/(じゃ)(ありません)/g,' $1 $2').replace(/(でした|です)(か?)/g,' $1 $2').replace(/(ます|ました|ません|ましょう|いい)(ね|よ)/g,'$1 $2').replace(/(ます|ました|ません|ましょう)(か)/g,'$1 $2').replace(/ +([、。」？])/g,'$1').replace(/」「/g,'」 「').trim().split(/ +/).map(t=>{t=t.replace(/(\d[\d,:.]*)(?=[^\d,:.%×])/,'$1 ');const m=t.match(/^(「?)(.*?)([、。」？！…]*)$/);return word(m[1])+(m[2]?part(m[2]):'')+word(m[3])}).join(' ').replace(NAMES,(m,a,b,c)=>a+b.replace(/(^| )(.)/g,(m,x,y)=>x+y.toUpperCase())+(c?'-'+c:''));return cap?o.replace(/(^“?|— |[.?!]”? “?)([a-zāīūēō])/g,(m,a,b)=>a+b.toUpperCase()):o};
const J=(s,c='')=>`<p class="ja ${c}">${R(s)}</p><span class="ro">${roma(s)}</span>`;
const M=(e,i)=>`<span class="en" lang="en">${e}</span><span class="it" lang="it">${i}</span>`;
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const load=(k,d)=>{try{return Object.assign(d,JSON.parse(localStorage.getItem(k)||'{}'))}catch(e){return d}},save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const set=load('mikat-settings',{furi:true,roma:true,en:true,it:true,quiet:false}),prog=load('mikat-L'+NO,{known:[],done:[],best:0});
const canSay='speechSynthesis' in window;
const say=t=>{if(set.quiet||!canSay)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(plain(t));u.lang='ja-JP';u.rate=.85;const v=speechSynthesis.getVoices().find(v=>v.lang.startsWith('ja'));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}};
// ボタンの下に付ける小さい英語・イタリア語(英語がオンなら英語、英語がオフならイタリア語)
const SUB={'ことば':['Words','Parole'],'ぶんけい':['Patterns','Strutture'],'れんしゅう':['Practice','Esercizi'],'{話|はな}す':['Talk','Parlare'],'クイズ':['Quiz','Quiz'],
'けいようし':['adjectives','aggettivi'],'きせつ・{天気|てんき}':['seasons, weather','stagioni, tempo'],'たべもの・ばしょ':['food, places','cibo, luoghi'],
'〜より':['than','più … di'],'どちら':['which one?','quale dei due?'],'いちばん':['the most','il più'],'かこ':['past','passato'],'いいえ、〜':['saying no','dire di no'],
'カード':['say it','dillo'],'ならべる':['put in order','metti in ordine'],
'ふりがな':['readings above kanji','lettura dei kanji'],'ローマじ':['romaji','romaji'],'{声|こえ}を {出|だ}さない':['silent mode','senza audio'],
'{聞|き}く':['listen','ascolta'],'こたえを {聞|き}く':['hear the reply','ascolta la risposta'],'{日本語|にほんご}を {見|み}る':['show the Japanese','mostra il giapponese'],'こたえを {見|み}る':['show the answer','mostra la risposta'],
'おぼえた':['I know it','la so'],'もう いちど':['not yet','non ancora'],'{前|まえ}':['back','indietro'],'つぎ':['next','avanti'],'ぜんぶ もどす':['start over','ricomincia'],
'ヒント':['hint','suggerimento'],'ヒントを けす':['hide the hint','nascondi'],'{新|あたら}しい クイズ':['new quiz','nuovo quiz'],'はい':['yes','sì'],'いいえ':['no','no']};
const T=(t,x=SUB[t])=>`<span>${R(t)}</span>${x?`<span class="s e" lang="en">${x[0]}</span><span class="s i" lang="it">${x[1]}</span>`:''}`;
const SND=(t,l='{聞|き}く')=>canSay?`<button class="btn w snd" data-say="${encodeURIComponent(t)}">${T(l)}</button>`:'';

const STEPS=[['words','ことば'],['pats','ぶんけい'],['pract','れんしゅう'],['talk','{話|はな}す'],['quiz','クイズ']];
const rw=s=>{const t=kana(s).replace(/\[(な|お)\]/g,'').replace(/[\[\]]/g,'');return t.includes(' ')?roma(t,false):word(t).replace(NAMES,(m,a,b)=>a+b[0].toUpperCase()+b.slice(1))};
for(const k in WORDS)WORDS[k]=WORDS[k].map(([p,j,e,i])=>[p,j,rw(j),e,i]);
Object.assign(SUB,LABELS);
const all=Object.values(WORDS).flat();
let step='words',cat=Object.keys(WORDS)[0],wi=0,open=false,grp=Object.keys(PRACT)[0],pi=0,way='',built=[],tiles=[],z=null,talkOpen=new Set();

const bar=()=>{$('#steps').innerHTML=STEPS.map(([k,t])=>`<button id="s-${k}" data-step="${k}" ${k===step?'aria-current="step"':''}>${T(t).replace('</span>',prog.done.includes(k)?'<span class="ok" role="img" aria-label="できた">✓</span></span>':'</span>')}</button>`).join('')};
const settings=()=>{const b=document.body.classList;b.toggle('nofuri',!set.furi);b.toggle('noroma',!set.roma);b.toggle('noen',!set.en);b.toggle('noit',!set.it);b.toggle('quiet',set.quiet);
 $('#set').innerHTML=[['furi','ふりがな'],['roma','ローマじ'],['en','English'],['it','Italiano'],['quiet','{声|こえ}を {出|だ}さない']].map(([k,t])=>`<button id="o-${k}" data-set="${k}" aria-pressed="${set[k]}"><span>${T(t)}</span></button>`).join('')};
const finish=k=>{if(!prog.done.includes(k)){prog.done.push(k);save('mikat-L'+NO,prog);bar()}};
const head=(t,e,i)=>`<h2>${R(t)}</h2>${M(e,i)}`;
const chips=(list,now,k)=>`<div class="chips">${list.map((c,i)=>`<button data-${k}="${i}" aria-pressed="${c===now}">${T(c)}</button>`).join('')}</div>`;
const nextBtn=k=>`<button class="btn" data-step="${k}">${(t=>T(`つぎは「${t}」`,SUB[t].map((x,i)=>(i?'avanti: ':'next: ')+x.toLowerCase())))(STEPS.find(s=>s[0]===k)[1])}</button>`;

const V={
words(){const L=WORDS[cat],w=L[wi],left=L.filter(x=>!prog.known.includes(x[2])).length;
 return head('ことば','Say the word, then check. Tap “おぼえた” when you know it.','Di’ la parola, poi controlla. Tocca “おぼえた” quando la sai.')+chips(Object.keys(WORDS),cat,'cat')+
 `<p class="count">${T(`おぼえた ことば ${prog.known.length} / ${all.length}`,["words you know","parole che sai"])}</p><div class="meter"><div style="width:${prog.known.length/all.length*100}%"></div></div><div class="card"><p class="count">${wi+1} / ${L.length}${prog.known.includes(w[2])?'・おぼえた':''}</p><div class="pic">${w[0]}</div><div class="mean">${M(w[3],w[4])}</div>${open?
 `<div class="ans"><p class="ja word">${R(w[1])}</p><span class="ro">${w[2]}</span><div class="row"><button class="btn" id="know">${T('おぼえた')}</button><button class="btn w" id="again">${T('もう いちど')}</button>${SND(w[1].replace(/\[(な|お)\]/g,''))}</div></div>`:
 `<div class="row"><button class="btn" id="open">${T('{日本語|にほんご}を {見|み}る')}</button></div>`}</div><div class="row" style="justify-content:center"><button class="btn w" id="wprev">${T('{前|まえ}')}</button><button class="btn w" id="wnext">${T('つぎ')}</button>${left===0||prog.known.length>=all.length?nextBtn('pats'):''}</div>
 <details><summary>${T(`ことばを ぜんぶ {見|み}る(${all.length})`,['see all the words','vedi tutte le parole'])}</summary><div class="words">${all.map(x=>`<div><span class="p">${x[0].replace(/^(\p{Extended_Pictographic}\uFE0F?(?:\u200D\p{Extended_Pictographic}\uFE0F?)*).*$/u,'$1')}</span><span class="b"><span class="ja">${R(x[1])}</span><span class="ro">${x[2]}</span>${M(x[3],x[4])}</span></div>`).join('')}</div></details>`},
pats(){const em=s=>R(s).replace(/＜/g,'<em>').replace(/＞/g,'</em>'),no=s=>s.replace(/[＜＞]/g,'');
 const X=s=>`<p class="ja">${em(s)}</p><span class="ro">${roma(no(s))}</span>`;
 const cell=(c,i)=>`<td><span class="${i?'ja':''} cell">${em(c)}</span><span class="ro">${/[ぁ-んァ-ヶ|]/.test(c)?roma(no(c).replace('[な]',''),false)+(c.includes('[な]')?' [na]':''):''}</span></td>`;
 return head('ぶんけい','The patterns of this lesson.','Le strutture di questa lezione.')+`<div style="margin-top:18px">${PATS.map(p=>`<div class="pat"><div class="${p.pic?'':'wide'}"><h3>${R(p.h)}</h3>${(p.x||[]).map(X).join('')}${M(p.m[0],p.m[1])}${p.tbl?`<div class="tw"><table><tr>${p.tbl[0].map(h=>`<th>${T(h,LABELS[h]||SUB[h])}</th>`).join('')}</tr>${p.tbl.slice(1).map(r=>`<tr>${r.map(cell).join('')}</tr>`).join('')}</table></div>`:''}</div>${p.pic?`<div class="big">${p.pic}</div>`:''}</div>`).join('')}</div><div class="row">${nextBtn('pract')}</div>`},
pract(){const L=PRACT[grp],q=L[pi],w=way||(set.quiet?'order':'say');
 const top=`<div class="pic">${R(q.p)}</div><div class="mean">${M(q.e,q.i)}</div>`;
 const res=`<div class="ans">${J(clean(q.a))}${q.r?`<div style="margin-top:8px">${J('— '+q.r).replace('>— ','>— ')}</div>`:''}</div>`;
 let body;
 if(w==='say')body=open?res+`<div class="row">${SND(clean(q.a))}${q.r?SND(q.r,'こたえを {聞|き}く'):''}<button class="btn" id="pnext">${T('つぎ')}</button></div>`:`<div class="row"><button class="btn" id="open">${T('こたえを {見|み}る')}</button></div>`;
 else{const full=built.length===tiles.length,ok=full&&check(q);
 body=`<div class="slot">${built.map((t,i)=>`<button class="tile" data-un="${i}">${R(tiles[t])}</button>`).join('')}</div><div class="tiles">${tiles.map((t,i)=>built.includes(i)?'':`<button class="tile" data-tile="${i}">${R(t)}</button>`).join('')}</div>${full?(ok?`<p class="good ja">そうです！</p>${M('That’s right!','Giusto!')}${res}<div class="row">${SND(clean(q.a))}<button class="btn" id="pnext">${T('つぎ')}</button></div>`:`<p class="bad ja">もう いちど。 ことばを おすと、 もどります。</p>${M('Not yet. Tap a word to take it back.','Non ancora. Tocca una parola per toglierla.')}<div class="row"><button class="btn w" id="clear">${T('ぜんぶ もどす')}</button><button class="btn w" id="give">${T('こたえを {見|み}る')}</button></div>`):''}`;
 if(open&&!ok)body=`${res}<div class="row"><button class="btn" id="pnext">${T('つぎ')}</button></div>`}
 return head('れんしゅう',w==='say'?'Look at the picture and make the sentence.':'Tap the words in the right order.',w==='say'?'Guarda l’immagine e forma la frase.':'Tocca le parole nell’ordine giusto.')+chips(Object.keys(PRACT),grp,'grp')+
 `<div class="chips"><button data-way="say" aria-pressed="${w==='say'}">${T('カード')}</button><button data-way="order" aria-pressed="${w==='order'}">${T('ならべる')}</button></div><div class="card"><p class="count">${pi+1} / ${L.length}</p>${top}${body}</div>`},
talk(){return head('{話|はな}す','Ask each other. Tap the hint if you need it.','Fatevi le domande a vicenda. Tocca il suggerimento se serve.')+`<div style="margin-top:14px">${TALK.map((t,i)=>`<div class="talk">${J(t[0])}${M(t[2],t[3])}${talkOpen.has(i)?`<div class="h"><p class="ja">${R(t[1])}</p></div>`:''}<div class="row"><button class="btn w" data-hint="${i}">${T(talkOpen.has(i)?'ヒントを けす':'ヒント')}</button>${SND(t[0])}</div></div>`).join('')}</div><div class="row">${nextBtn('quiz')}</div>`},
quiz(){if(!z)z={qs:shuf(QUIZ).slice(0,10),i:0,ok:0,miss:[],pick:null};const q=z.qs[z.i];
 if(!q){const d=new Date();return `<div class="card"><p class="count">第${NO}課 ${TITLE[0]}</p><p class="ja word">${z.ok} / ${z.qs.length}</p><p>${d.getFullYear()}/${d.getMonth()+1}/${d.getDate()}</p><div class="mean">${M('Homework: take a screenshot and send it to your teacher.','Compiti: fai uno screenshot e mandalo all’insegnante.')}</div><div class="row">${z.miss.length?`<button class="btn" id="qmiss">${T(`まちがえた ${z.miss.length}もんを もう いちど`,['retry the ones you missed','rifai quelle sbagliate'])}</button>`:''}<button class="btn w" id="qnew">${T('{新|あたら}しい クイズ')}</button></div></div>`}
 if(!z.op||z.op.i!==z.i)z.op={i:z.i,l:shuf(q[1])};const done=z.pick!==null,good=z.pick===q[1][0];
 return head('クイズ','Choose the right words.','Scegli le parole giuste.')+`<div class="card" style="margin-top:14px"><p class="count">${z.i+1} / ${z.qs.length}</p>${J(done?q[0].replace('＿',q[1][0]):q[0].replace('＿','（　）'))}<div class="opts">${z.op.l.map((o,i)=>`<button data-op="${i}" class="${done?(o===q[1][0]?'ok':o===z.pick?'ng':''):''}">${R(o)}<span class="ro">${roma(o,false)}</span></button>`).join('')}</div>${done?`<div class="ans"><p class="ja ${good?'good':'bad'}">${good?'そうです！':'こたえは「'+R(q[1][0])+'」です。'}</p>${M(good?'That’s right!':'This is the right answer.',good?'Giusto!':'Questa è la risposta giusta.')}${M(q[2],q[3])}<div class="row"><button class="btn" id="qnext">${T('つぎ')}</button>${SND(q[0].replace('＿',q[1][0]))}</div></div>`:''}</div>`}
};
const norm=s=>s.replace(/[、。 ]/g,'');
// 「*」から次の「*」か「^」までのことばは、順番を入れかえても正解にする
const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));
const orders=a=>{const pre=[],g=[],post=[];let m=0;for(const t of a.split(' ')){if(t[0]==='*'){g.push([]);m=1}else if(t[0]==='^')m=2;(m===1?g[g.length-1]:m===2?post:pre).push(norm(clean(t)))}return perms(g).map(p=>[...pre,...p.flat(),...post].join('|'))};
const check=q=>{const b=built.map(t=>norm(tiles[t])).join('|');return [q.a,...(q.alt||[])].some(s=>orders(s).includes(b))};
const deal=()=>{built=[];open=false;const a=clean(PRACT[grp][pi].a).split(' ');do tiles=shuf(a);while(a.length>1&&tiles.join()===a.join())};
const draw=()=>{$('#view').innerHTML=V[step]()};
const goStep=k=>{if(step==='pats'||step==='talk')finish(step);step=k;open=false;if(k==='pract')deal();bar();draw();scrollTo(0,$('#view').offsetTop-$('#bar').offsetHeight)};
const moveW=d=>{const n=WORDS[cat].length;wi=(wi+d+n)%n;open=false;draw()};
const nextP=()=>{const g=Object.keys(PRACT);if(pi+1<PRACT[grp].length)pi++;else{const k=g.indexOf(grp);if(k===g.length-1){finish('pract');goStep('talk');return}grp=g[k+1];pi=0}deal();draw()};
const hero=i=>{const t=i===null?HERO.q:HERO.a[i][3];$('#heroq').innerHTML=J(t);HERO.a.forEach((_,k)=>$('#pk'+(k+1)).setAttribute('aria-pressed',k===i));if(i!==null)say(t)};

document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.set){set[d.set]=!set[d.set];save('mikat-settings',set);if(d.set==='quiet'){way='';if(set.quiet&&canSay)speechSynthesis.cancel();if(step==='pract')deal()}settings();draw()}
 else if(d.step)goStep(d.step);
 else if(d.say)say(decodeURIComponent(d.say));
 else if(d.cat){cat=Object.keys(WORDS)[d.cat];wi=0;open=false;draw()}
 else if(d.grp){grp=Object.keys(PRACT)[d.grp];pi=0;deal();draw()}
 else if(d.way){way=d.way;deal();draw()}
 else if(d.tile){built.push(+d.tile);draw()}
 else if(d.un){if(!(built.length===tiles.length&&check(PRACT[grp][pi]))){built.splice(+d.un,1);draw()}}
 else if(d.hint){const i=+d.hint;talkOpen.has(i)?talkOpen.delete(i):talkOpen.add(i);draw()}
 else if(d.op){if(z.pick===null){const q=z.qs[z.i];z.pick=z.op.l[d.op];z.pick===q[1][0]?z.ok++:z.miss.push(q);draw()}}
 else({open(){open=true;draw();if(step==='words')say(WORDS[cat][wi][1].replace(/\[(な|お)\]/g,''));else say(clean(PRACT[grp][pi].a))},give(){open=true;draw()},clear(){built=[];draw()},
 know(){const r=WORDS[cat][wi][2];if(!prog.known.includes(r))prog.known.push(r);save('mikat-L'+NO,prog);if(prog.known.length>=all.length)finish('words');bar();moveW(1)},
 again(){prog.known=prog.known.filter(x=>x!==WORDS[cat][wi][2]);save('mikat-L'+NO,prog);bar();moveW(1)},
 wprev(){moveW(-1)},wnext(){moveW(1)},pnext(){nextP()},
 qnext(){z.i++;z.pick=null;if(z.i>=z.qs.length){prog.best=Math.max(prog.best,z.ok);finish('quiz');save('mikat-L'+NO,prog)}draw()},
 qmiss(){z={qs:shuf(z.miss),i:0,ok:0,miss:[],pick:null};draw()},qnew(){z=null;draw()},pk1(){hero(0)},pk2(){hero(1)},pk3(){hero(2)}})[b.id]?.()});
const art={person(x,y,k,o){const h=o.hair||'#33262b',sk=o.skin||'#ffd9bd';return `<g transform="translate(${x} ${y}) scale(${k}) translate(-100 -100)">${o.long?`<path d="M42 108C36 50 68 34 100 34s64 16 58 74l3 46q-16 8-30 2V80H69v76q-14 6-30-2z" fill="${h}"/>`:''}<path d="M30 ${o.tall||212}q0-60 50-62h40q50 2 50 62z" fill="${o.top}"/><path d="M86 144h28v14q-14 14-28 0z" fill="${sk}"/><circle cx="50" cy="108" r="9" fill="${sk}"/><circle cx="150" cy="108" r="9" fill="${sk}"/><ellipse cx="100" cy="106" rx="50" ry="52" fill="${sk}"/>${o.long?`<path d="M49 104C47 62 70 46 100 46s53 16 51 58q-6-22-20-28-32 8-62 0-14 6-20 28z" fill="${h}"/>`:`<path d="M48 104C40 56 64 34 102 38c40-4 58 26 50 66l-7-8c0-12-5-18-11-23-20 6-44 5-60-3-11 6-16 14-18 26z" fill="${h}"/>`}<path d="M70 107q10-13 20 0M110 107q10-13 20 0M84 126q16 14 32 0" fill="none" stroke="#1c2340" stroke-width="5" stroke-linecap="round"/><ellipse cx="66" cy="121" rx="10" ry="6" fill="#ff6f7d" opacity=".55"/><ellipse cx="134" cy="121" rx="10" ry="6" fill="#ff6f7d" opacity=".55"/></g>`}};
document.body.insertAdjacentHTML('afterbegin',`<header class="top"><div class="in"><a href="../shokyu${NO>25?2:1}.html">‹ ポータル<span class="s e">all lessons</span><span class="s i">tutte le lezioni</span></a><div class="ttl"><h1>第${NO}課 ${TITLE[0].replace(/〜/g,'〜\u2060').replace(/・/g,'・<wbr>')}</h1><span class="en">Lesson ${NO}: ${TITLE[1]}</span><span class="it">Lezione ${NO}: ${TITLE[2]}</span></div></div></header><div id="hero"><svg id="scene" viewBox="0 0 1000 430" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${window.LESSON.scene(art)}</svg><div class="in"><div class="ask"><div id="heroq" aria-live="polite"></div><div class="pair">${HERO.a.map((a,i)=>`<button id="pk${i+1}" aria-pressed="false">${T(a[0],[a[1],a[2]])}</button>`).join('')}</div></div></div></div><div class="in" id="set"></div><nav id="bar" aria-label="ステップ"><div class="in" id="steps"></div></nav><main class="in" id="view"></main>`);
settings();hero(null);bar();draw();
if(location.hash==='#test')window.__t={roma,word,kana,clean,rw,R,orders};
}
