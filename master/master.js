// 普通体マスター・丁寧体マスターの共通の動き。window.MASTER={form:'plain'|'polite'} を先に書く
(()=>{
const POLITE=window.MASTER.form==='polite',C=POLITE?'emerald':'indigo',$=id=>document.getElementById(id);
const ROWS={'く':'か き く け こ|ka ki ku ke ko','ぐ':'が ぎ ぐ げ ご|ga gi gu ge go','す':'さ し す せ そ|sa shi su se so','つ':'た ち つ て と|ta chi tsu te to','ぬ':'な に ぬ ね の|na ni nu ne no','ぶ':'ば び ぶ べ ぼ|ba bi bu be bo','む':'ま み む め も|ma mi mu me mo','る':'ら り る れ ろ|ra ri ru re ro','う':'わ い う え お|wa i u e o'};
for(const k in ROWS){const [ja,en]=ROWS[k].split('|');ROWS[k]={ja:ja.split(' '),en:en.split(' ')}}
// ---- ローマ字 ----
const RO={};('あいうえお a i u e o|かきくけこ ka ki ku ke ko|さしすせそ sa shi su se so|たちつてと ta chi tsu te to|なにぬねの na ni nu ne no|はひふへほ ha hi fu he ho|まみむめも ma mi mu me mo|やゆよ ya yu yo|らりるれろ ra ri ru re ro|わをん wa o n|がぎぐげご ga gi gu ge go|ざじずぜぞ za ji zu ze zo|だぢづでど da ji zu de do|ばびぶべぼ ba bi bu be bo|ぱぴぷぺぽ pa pi pu pe po').split('|').forEach(l=>{const [k,...r]=l.split(' ');[...k].forEach((c,i)=>RO[c]=r[i])});
const hira=s=>s.replace(/[ァ-ヶ]/g,m=>String.fromCharCode(m.charCodeAt(0)-0x60));
function word(s){s=hira(s);let o='';for(let i=0;i<s.length;i++){const c=s[i],y='ゃゅょ'.indexOf(s[i+1]);
  if(c==='っ'){const n=RO[s[i+1]]||'';o+=n.startsWith('ch')?'t':n[0]||'';continue}
  if(c==='ー'){o=o.replace(/.$/,v=>({a:'ā',i:'ī',u:'ū',e:'ē',o:'ō'}[v]||v));continue}
  if(y>=0&&s[i+1]){const b=RO[c].slice(0,-1);o+=(/(sh|ch|j)$/.test(b)?b:b+'y')+'auo'[y];i++;continue}
  if(c==='う'&&i&&i<s.length-1&&/[ou]$/.test(o)){o=o.slice(0,-1)+(o.endsWith('o')?'ō':'ū');continue}
  if(c==='ん'&&/[あいうえおやゆよ]/.test(s[i+1]||'')){o+="n'";continue}
  o+=RO[c]||c}
 return o}
const roma=s=>s.split(' ').map(word).join(' ');
// ---- 活用：[表記, ひらがな（分かち書き）] ×4（現在＋ 現在− 過去＋ 過去−）----
const TA={'う':'った','つ':'った','る':'った','む':'んだ','ぶ':'んだ','ぬ':'んだ','く':'いた','ぐ':'いだ','す':'した'};
function forms(cat,w,k){
 const j=(ws,ks)=>ws.map((x,i)=>[x,ks[i]]);
 const add=(a,b,ends,ek=ends)=>j(ends.map(e=>a+e),ek.map(e=>b+e));
 if(cat==='i'){const g=w==='いい',a=g?'よ':w.slice(0,-1),b=g?'よ':k.slice(0,-1),d=POLITE?'です':'',s=POLITE?' です':'';
  return [[w+d,k+s],[a+'くない'+d,b+'くない'+s],[a+'かった'+d,b+'かった'+s],[a+'くなかった'+d,b+'くなかった'+s]]}
 if(cat==='na')return POLITE?add(w,k,['です','じゃありません','でした','じゃありませんでした'],[' です',' じゃ ありません',' でした',' じゃ ありません でした'])
  :add(w,k,['だ','じゃない','だった','じゃなかった'],[' だ',' じゃ ない',' だった',' じゃ なかった']);
 const MASU=['ます','ません','ました','ませんでした'],MK=['ます','ません','ました','ません でした'],NAI=['ない','た','なかった'];
 if(cat==='v2'){const a=w.slice(0,-1),b=k.slice(0,-1);return POLITE?add(a,b,MASU,MK):[[w,k],...add(a,b,NAI)]}
 if(cat==='v3'){
  if(w.endsWith('来る')){const a=w.slice(0,-1),b=k.slice(0,-2);return POLITE?add(a,b+'き',MASU,MK):[[w,k],[a+'ない',b+'こない'],[a+'た',b+'きた'],[a+'なかった',b+'こなかった']]}
  const a=w.slice(0,-2),b=k.slice(0,-2);return POLITE?add(a+'し',b+'し',MASU,MK):[[w,k],...add(a+'し',b+'し',NAI)]}
 const e=k.slice(-1),a=w.slice(0,-1),b=k.slice(0,-1),r=ROWS[e].ja;
 if(POLITE)return add(a+r[1],b+r[1],MASU,MK);
 if(w==='ある')return [[w,k],['ない','ない'],['あった','あった'],['なかった','なかった']];
 const ta=/(行く)$/.test(w)?'った':TA[e];
 return [[w,k],[a+r[0]+'ない',b+r[0]+'ない'],[a+ta,b+ta],[a+r[0]+'なかった',b+r[0]+'なかった']]}
const IRR=(cat,w,i)=>!POLITE&&((w==='ある'&&(i===1||i===3))||(/行く$/.test(w)&&i===2))||(w==='いい'&&i>0)||(!POLITE&&cat==='v3'&&/来る$/.test(w)&&(i===1||i===3));
const vocab={};for(const p in MASTER_WORDS){vocab[p]={};for(const c in MASTER_WORDS[p])vocab[p][c]=MASTER_WORDS[p][c].trim().split('\n').map(l=>{const [w,k,en,it]=l.split('|');
 return {w,k,en,it,f:forms(c,w,k).map(([x,y],i)=>({x,y:y.replace(/ /g,''),r:roma(y)+(IRR(c,w,i)?' ★':''),}))}})}
window.vocab=vocab;
// ---- 画面 ----
const T={ja:{title:'日本語活用マスター ('+(POLITE?'丁寧体':'普通体')+')',hint:'ヒント',labels:['現在・肯定','現在・否定','過去・肯定','過去・否定'],cats:['動詞 G1','動詞 G2','動詞 G3','い形容詞','な形容詞'],start:'レッスンの範囲を選んでスタート！',cat:'カテゴリーを選んでください',irr:'★ = 特別な形'},
 en:{title:(POLITE?'Polite':'Plain')+' Form Master',hint:'Hint',labels:['Pres (+)','Pres (-)','Past (+)','Past (-)'],cats:['Verb G1','Verb G2','Verb G3','i-Adj','na-Adj'],start:'Choose the lessons to start!',cat:'Choose a category',irr:'★ = irregular form'},
 it:{title:'Forma '+(POLITE?'Cortese':'Piana')+' Master',hint:'Sugg.',labels:['Pres (+)','Pres (-)','Pass (+)','Pass (-)'],cats:['Verbo G1','Verbo G2','Verbo G3','i-Agg','na-Agg'],start:'Scegli le lezioni per iniziare!',cat:'Scegli una categoria',irr:'★ = forma irregolare'}};
const CATS=['v1','v2','v3','i','na'];let lang='ja',range='',cat='',at=0;
const on=(b,v)=>{b.classList.toggle('bg-'+C+'-600',v);b.classList.toggle('text-white',v);b.classList.toggle('is-on',v);b.setAttribute('aria-pressed',v)};
window.changeUILang=l=>{lang=l;const t=T[l];$('ui-title').innerText=t.title;$('ui-hint-label').innerText=t.hint;$('ui-irr').innerText=t.irr;
 document.querySelectorAll('.cat-btn').forEach(b=>b.innerText=t.cats[CATS.indexOf(b.dataset.cat)]);document.querySelectorAll('.lang-btn').forEach(b=>on(b,b.id==='btn-'+l));
 $('ui-welcome').innerText=range?t.cat:t.start;if(cat)show()};
window.setRange=r=>{range=r;document.querySelectorAll('.range-btn').forEach(b=>on(b,b.dataset.range===r));$('cat-container').classList.remove('hidden');$('ui-welcome').innerText=T[lang].cat;if(cat)setCategory(cat)};
window.setCategory=c=>{cat=c;at=0;document.querySelectorAll('.cat-btn').forEach(b=>on(b,b.dataset.cat===c));$('welcome-msg').classList.add('hidden');$('flashcard-area').classList.remove('hidden');show()};
const brk=x=>x.replace(/(じゃありません(でした)?|じゃなかった|じゃない|ませんでした|ません|なかった(です)?|ない(です)?)$/,m=>'<wbr>'+m.replace('せんでした',x.includes('じゃ')?'せん<wbr>でした':'せんでした'));
function show(){const list=vocab[range][cat],v=list[at],t=T[lang],h=$('v1-hint-box');
 const useHint=cat==='v1'&&!(v.w==='ある'&&!POLITE);h.style.opacity=useHint?1:0;
 if(useHint){const hot=POLITE?[1,2]:[0,2],tag=POLITE?['','ます','DICT']:['ない','','DICT'];
  $('hint-syllables').innerHTML=ROWS[v.k.slice(-1)][lang==='ja'?'ja':'en'].map((s,i)=>`<div class="leading-tight py-0.5 text-center ${hot[0]===i?'text-'+(POLITE?'emerald-600':'rose-500')+' text-xl':i===2?'text-'+C+'-600 text-lg':'text-slate-400 text-sm'}">${s}${tag[i]?`<span class="block text-[9px] font-bold text-slate-500">${tag[i]}</span>`:''}</div>`).join('')}
 $('target-main').innerText=lang==='it'?v.it:v.en;$('target-sub').innerText=lang==='it'?v.en:v.it;
 $('target-reading').innerText=v.k;$('target-kanji').innerText=v.w===v.k?'':v.w;
 $('current-idx').innerText=at+1;$('total-idx').innerText=list.length;$('ui-irr').style.visibility=v.f.some(f=>/★/.test(f.r))?'visible':'hidden';
 const col=[POLITE?'bg-emerald-600':'bg-blue-600','bg-rose-500','bg-amber-600','bg-slate-700'];
 $('cards-grid').innerHTML=v.f.map((f,i)=>`<button type="button" class="block w-full h-52 perspective" onclick="this.classList.toggle('card-flipped')"><span class="card-inner block"><span class="card-front bg-slate-50 border border-slate-200"><span class="text-lg md:text-2xl font-bold text-slate-500">${t.labels[i]}</span></span><span class="card-back ${col[i]} text-white"><span class="ans ${f.x.length>7?'text-base':'text-xl'} md:text-3xl font-black text-center leading-tight">${brk(f.x)}</span>${f.y===f.x?'':`<span class="ans-kana text-sm md:text-xl font-bold mt-1 text-center leading-snug">${brk(f.y)}</span>`}<span class="ans-ro ${/\S{17}/.test(f.r)?'ro-long ':''}bg-black/10 px-2 py-1 rounded-xl text-xs md:text-lg font-bold mt-1 md:mt-2 text-center leading-snug">${f.r}</span></span></span></button>`).join('')}
const go=d=>{const n=vocab[range][cat].length;at=(at+d+n)%n;show()};window.nextWord=()=>go(1);window.prevWord=()=>go(-1);
changeUILang('ja')})();
