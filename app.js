(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s);

/* Centered app-icon loading screen */
let vantoqeLoaderHidden=false;
function hideVantoqeLoader(){
  if(vantoqeLoaderHidden)return;
  vantoqeLoaderHidden=true;
  const loader=document.getElementById('vantoqe-loading');
  if(!loader)return;
  loader.classList.add('is-leaving');
  setTimeout(()=>loader.remove(),280);
}
function showVantoqeLoader(){
  if(!document.body||document.getElementById('vantoqe-loading'))return;
  const loader=document.createElement('div');
  loader.id='vantoqe-loading';
  loader.setAttribute('role','status');
  loader.setAttribute('aria-label','Loading Vantoqe');
  const icon=document.createElement('img');
  icon.src='assets/icon-256.png';
  icon.alt='';
  icon.decoding='async';
  loader.appendChild(icon);
  document.body.appendChild(loader);
}
if(document.body)showVantoqeLoader();
else document.addEventListener('DOMContentLoaded',showVantoqeLoader,{once:true});
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const day=n=>{const d=new Date();d.setHours(23,59,0,0);d.setDate(d.getDate()+n);return d};
const fmt=d=>d.toLocaleDateString('en',{month:'short',day:'numeric'});
const left=d=>{const n=Math.max(1,Math.ceil((d-new Date())/864e5));return n+(n===1?' day':' days')};
const fol=n=>n>=1000?(n/1000).toFixed(n>=10000?0:1).replace(/\.0$/,'')+'K':String(n);

const IC={
chev:'<path d="m9 6 6 6-6 6"/>',
copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>',
book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 8h6M9 12h6"/>',
music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
shapes:'<rect x="3" y="3" width="8" height="8" rx="1.500"/><circle cx="17" cy="7" r="4"/><path d="m12 21-4-7h8z"/>',
play:'<path d="M7 4.500v15l12-7.500z"/>',
volume:'<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.500 8.500a5 5 0 0 1 0 7M18.500 6a8.500 8.500 0 0 1 0 12"/>',
mute:'<path d="M11 5 6 9H3v6h3l5 4zM22 9l-6 6M16 9l6 6"/>',
home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15z"/><path d="M10 21h4"/>',
mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.600-6 8-6s8 2 8 6"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.500-3.500"/>',
filter:'<path d="M4 5h16l-6 8v6l-4-2v-4z"/>',
heart:'<path d="M12 20.500C5 16 3.500 12 3.500 9.200A4.200 4.200 0 0 1 12 7.200a4.200 4.200 0 0 1 8.500 2C20.500 12 19 16 12 20.500z"/>',
bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',
comment:'<path d="M21 12a8 8 0 0 1-11.500 7.200L4 20.500l1.400-4.600A8 8 0 1 1 21 12z"/>',
trophy:'<path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4v2a4 4 0 0 0 4 4M16 6h4v2a4 4 0 0 1-4 4M12 14v4M8 21h8M10 18h4"/>',
check:'<path d="m5 12.500 4.500 4.500L19 7.500"/>',
x:'<path d="M6 6l12 12M18 6 6 18"/>',
upload:'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
users:'<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-3.500 3-5.500 6.500-5.500s6.500 2 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 15c2.200.700 3.500 2.500 3.500 5"/>',
back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
star:'<path d="m12 3 2.700 5.600 6.100.9-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.9z"/>',
share:'<circle cx="18" cy="5" r="2.500"/><circle cx="6" cy="12" r="2.500"/><circle cx="18" cy="19" r="2.500"/><path d="m8.200 10.800 7.600-4.400M8.200 13.200l7.600 4.400"/>',
image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="1.800"/><path d="m21 15-5-5L5 21"/>',
send:'<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>',
trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
pencil:'<path d="M4 20l1-4L16.500 4.500a2 2 0 0 1 3 3L8 19z"/>',
settings:'<path d="M12.200 2h-.4a2 2 0 0 0-2 2v.2a2 2 0 0 1-1 1.700l-.4.250a2 2 0 0 1-2 0l-.150-.080a2 2 0 0 0-2.700.730l-.2.380a2 2 0 0 0 .730 2.700l.150.100a2 2 0 0 1 1 1.700v.5a2 2 0 0 1-1 1.750l-.150.090a2 2 0 0 0-.730 2.700l.2.380a2 2 0 0 0 2.700.730l.150-.080a2 2 0 0 1 2 0l.4.250a2 2 0 0 1 1 1.700V20a2 2 0 0 0 2 2h.4a2 2 0 0 0 2-2v-.2a2 2 0 0 1 1-1.700l.4-.250a2 2 0 0 1 2 0l.150.080a2 2 0 0 0 2.700-.730l.2-.390a2 2 0 0 0-.730-2.700l-.150-.080a2 2 0 0 1-1-1.750v-.5a2 2 0 0 1 1-1.750l.150-.090a2 2 0 0 0 .730-2.700l-.2-.380a2 2 0 0 0-2.700-.730l-.150.080a2 2 0 0 1-2 0l-.4-.250a2 2 0 0 1-1-1.700V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
chat:'<path d="M21 12a8 8 0 0 1-8 8H4l1.500-3.500A8 8 0 1 1 21 12z"/>'
};
const ic=(n,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
const badge=`<span class="verified" title="Verified creator">${ic('check',13)}</span>`;

/* generated artwork so the prototype needs no image files */
let uid=0;
function art(a,alt){
  const [c1,c2,c3]=a.c;uid++;
  const r=n=>{const x=Math.sin(n*12.9898+(a.s||1)*78.233)*43758.5453;return x-Math.floor(x)};
  let g='';
  if(a.k==='vase'){
    g=`<rect width="400" height="400" fill="${c1}"/><path d="M0 0h400v120L0 230z" fill="#fff" opacity=".2"/><rect y="312" width="400" height="88" fill="${c2}"/><path d="M118 330V232a20 20 0 0 1 20-20h12v-86a18 18 0 0 1 18-18h64a18 18 0 0 1 18 18v86h12a20 20 0 0 1 20 20v98h-44v-56a22 22 0 0 0-44 0v56z" fill="${c3}"/><ellipse cx="200" cy="108" rx="30" ry="7" fill="#000" opacity=".25"/>`;
  }else if(a.k==='sun'){
    g=`<defs><linearGradient id="g${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="400" height="400" fill="url(#g${uid})"/><circle cx="270" cy="150" r="62" fill="${c3}"/><path d="M0 290Q110 220 210 275T400 255V400H0z" fill="#2A2142" opacity=".85"/><path d="M0 345Q140 295 260 335T400 322V400H0z" fill="#2A2142"/>`;
  }else if(a.k==='waves'){
    g=`<rect width="400" height="400" fill="${c1}"/>`;
    for(let i=0;i<5;i++){const y=110+i*60;g+=`<path d="M0 ${y}Q100 ${y-44} 200 ${y}T400 ${y}V400H0z" fill="${i%2?c2:c3}" opacity="${.55+i*.1}"/>`}
  }else if(a.k==='grid'){
    g=`<rect width="400" height="400" fill="${c1}"/>`;
    for(let i=0;i<5;i++)for(let j=0;j<5;j++){const t=r(i*7+j+1),x=60+i*56+28,y=60+j*56+28;
      g+=t<.34?`<circle cx="${x}" cy="${y}" r="22" fill="${c2}"/>`:t<.67?`<rect x="${x-22}" y="${y-22}" width="44" height="44" rx="9" fill="${c3}"/>`:`<circle cx="${x}" cy="${y}" r="11" fill="${c3}"/>`}
  }else if(a.k==='arch'){
    g=`<rect width="400" height="400" fill="${c1}"/><path d="M50 340V220a60 60 0 0 1 120 0v120z" fill="${c2}"/><path d="M160 340V150a70 70 0 0 1 140 0v190z" fill="${c3}"/><path d="M290 340V250a45 45 0 0 1 90 0v90z" fill="${c2}" opacity=".8"/><rect y="340" width="400" height="60" fill="#000" opacity=".14"/>`;
  }else if(a.k==='portrait'){
    g=`<rect width="400" height="400" fill="${c1}"/><circle cx="200" cy="170" r="118" fill="${c2}" opacity=".4"/><circle cx="200" cy="150" r="58" fill="${c3}"/><path d="M80 400c0-90 50-130 120-130s120 40 120 130z" fill="${c2}"/>`;
  }else{
    g=`<rect width="400" height="400" fill="${c1}"/><circle cx="300" cy="100" r="84" fill="${c2}"/><text x="200" y="310" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="290" fill="${c3}">${esc(a.t||'V')}</text>`;
  }
  return `<svg class="art" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" ${alt?`role="img" aria-label="${esc(alt)}"`:'aria-hidden="true"'}>${g}</svg>`;
}

/* data */
const ME={h:'chumbafabian',n:'chumbafabian',sp:['Creator'],bio:'Making room for good work.',f:0,link:'',me:true};
const PPL=[];
const person=h=>(S.activeId&&h===ME.h)?ME:PPL.find(p=>p.h===h);
const accountByHandle=h=>S.accounts.find(x=>x.h===h&&x.id!==S.activeId);
const creatorHasBlockedViewer=h=>{const owner=accountByHandle(h);return !!(owner&&owner.data?.blockedUsers?.has(ME.h))};
const postHiddenByBlock=p=>!!(S.activeId&&p&&p.by!==ME.h&&creatorHasBlockedViewer(p.by));
const CATS=['Photography','Digital art','Painting & drawing','Creative writing','Graphic design','Objects & craft'];
const PAL=[['#F6E4B6','#E1503A','#3F2B63'],['#D9D0EA','#2336B8','#2A2142'],['#CFE6D8','#F5CB5C','#3F2B63'],['#F4C9BA','#7A4B8C','#2A2142']];
const CATART={'Photography':'sun','Digital art':'waves','Painting & drawing':'arch','Creative writing':'type','Graphic design':'grid','Other':'portrait'};

const S={
  route:{name:'home'},stack:[],
  filter:'All work',filterOpen:false,liked:new Set(),saved:new Set(),openC:new Set(),
  following:new Set(),followStats:{},followPending:new Set(),incomingFollowRequests:[],q:'',cat:'All',callsTab:'open',pay:'All',chTab:'entries',
  admin:false,myVotes:new Set(),badges:[],collabs:[],responded:new Set(),file:null,fileUrl:null,pfCat:'All',
  posts:[],
  chs:[],
  ents:[],
  opps:[],
  notes:[],
  threads:[]
};
const others=h=>PPL.filter(x=>x.h!==h&&!x.acct);
const acctFollowers=h=>S.accounts.filter(a=>a.id!==S.activeId&&a.h!==h&&a.data.following.has(h)).map(a=>person(a.h)).filter(Boolean);
const isAcct=h=>h===ME.h||S.accounts.some(a=>a.h===h);
const followersOf=h=>{let l=isAcct(h)?[]:others(h).filter((x,i)=>(x.h.length+h.length+i)%3!==0);l=[...l,...acctFollowers(h).filter(x=>!l.includes(x))];if(S.following.has(h)&&h!==ME.h)l=[ME,...l];return l};
const followingOf=h=>{if(h===ME.h)return PPL.filter(x=>S.following.has(x.h));const a=S.accounts.find(x=>x.h===h&&x.id!==S.activeId);if(a)return [...a.data.following].map(person).filter(Boolean);return others(h).filter((x,i)=>(x.h.length*2+h.length+i)%2===0)};

/* accounts: several people can use the app on one device */
const SESSION_KEYS=['following','myVotes','badges','collabs','liked','saved','openC','responded','threads','notes','admin','invites'];
const MENU_SESSION_KEYS=['blockedUsers','mutedUsers','notInterestedPosts','menuReports'];
const snapshot=()=>{const d={};SESSION_KEYS.forEach(k=>d[k]=S[k]);MENU_SESSION_KEYS.forEach(k=>d[k]=S[k]);return d};
const freshData=()=>({following:new Set(),myVotes:new Set(),badges:[],collabs:[],liked:new Set(),saved:new Set(),openC:new Set(),responded:new Set(),threads:[],notes:[{id:'n'+Date.now(),t:'info',text:'Welcome to Vantoqe. Post your first piece to start your portfolio.',unread:1,ago:'now'}],admin:false,invites:[],blockedUsers:new Set(),mutedUsers:new Set(),notInterestedPosts:new Set(),menuReports:[]});
S.invites=[];
S.accounts=[];S.activeId=null;S.auth=null;
S.posts.forEach(p=>p.cm.forEach((m,i)=>{if(!m.id)m.id=p.id+'c'+i}));S.threads.forEach(t=>t.msgs.forEach((m,i)=>{if(!m.id)m.id='m'+i}));
const acctOf=h=>S.accounts.find(a=>a.h===h&&a.id!==S.activeId);
const computeF=h=>S.accounts.filter(a=>a.id!==S.activeId&&a.h!==h&&a.data.following.has(h)).length;
function saveSession(){const a=S.accounts.find(x=>x.id===S.activeId);if(!a)return;a.data=snapshot();a.profile={n:ME.n,bio:ME.bio,sp:ME.sp,link:ME.link,img:ME.img||null}}
function loadSession(a){
  SESSION_KEYS.forEach(k=>S[k]=a.data[k]);MENU_SESSION_KEYS.forEach(k=>S[k]=a.data[k]??(k==='menuReports'?[]:new Set()));S.activeId=a.id;
  Object.assign(ME,{h:a.h,n:a.profile.n,bio:a.profile.bio,sp:a.profile.sp,link:a.profile.link,img:a.profile.img,f:computeF(a.h)});
  Object.assign(S,{route:{name:'home'},stack:[],q:'',cat:'All',filter:'All work',filterOpen:false,pay:'All',callsTab:'open',chTab:'entries',pfCat:'All'});
}
function rebuildShadows(){
  for(let i=PPL.length-1;i>=0;i--)if(PPL[i].acct)PPL.splice(i,1);
  S.accounts.forEach(a=>{if(a.id===S.activeId)return;const q=a.profile;PPL.push({h:a.h,n:q.n,sp:q.sp,cat:'',bio:q.bio,f:computeF(a.h),loc:'',isNew:1,link:q.link,img:q.img,acct:1})});
}
function activate(a){saveSession();a.loggedIn=true;loadSession(a);rebuildShadows();S.auth=null;render();window.scrollTo(0,0)}
function notifyAcct(h,text,go){const a=acctOf(h);if(a)a.data.notes.unshift({id:'n'+Date.now()+Math.random(),t:'info',text,from:ME.h,go,unread:1,ago:'now'})}
function deliver(h,t,id){const a=acctOf(h);if(!a)return;let th=a.data.threads.find(x=>x.h===ME.h);if(!th){th={h:ME.h,msgs:[]};a.data.threads.unshift(th)}th.msgs.push({id,me:0,t});notifyAcct(h,`${ME.n} sent you a message.`)}
const GATE={newShot:'create a Shot',startShared:'start a shared post',shMode:'edit this post',suggestEdit:'suggest an edit',startProject:'start a collab project',takeRole:'join a collab project',svLike:'like shorts',svSave:'save shorts',svFollow:'follow creators',addShortComment:'comment on shorts',svShare:'share shorts',like:'like posts',save:'save posts',saveW:'save posts',addComment:'comment on posts',follow:'follow creators',pfollow:'follow creators',startThread:'send messages',invite:'collaborate with creators',compose:'post your work',respond:'respond to calls',newCall:'publish a call',join:'join challenges',vote:'vote in challenges',sharePost:'share posts',share:'share portfolios',editProfile:'edit your profile',findMsg:'send messages',sendMsg:'send messages',toggleAdmin:'use admin tools',startRelay:'start Pass the Piece',addTurn:'add to a piece',shareRelay:'share pieces'};
function enterGuest(){
  Object.assign(ME,{h:'',n:'',bio:'',sp:['Creator'],link:'',img:null,f:0});
  const g=freshData();SESSION_KEYS.forEach(k=>S[k]=g[k]);MENU_SESSION_KEYS.forEach(k=>S[k]=g[k]);S.notes=[];
  Object.assign(S,{route:{name:'home'},stack:[],q:'',cat:'All',filter:'All work',filterOpen:false,pay:'All',callsTab:'open',chTab:'entries',pfCat:'All'});
}
function promptJoin(what){
  openModal(`<h2>Join vantoqe.</h2><p class="sub" style="margin-bottom:18px">Create a free account to ${what}.</p><div class="gap" style="gap:10px"><button class="btn block lift" data-act="goAuth" data-id="up">Create account</button><button class="btn ghost block" data-act="goAuth" data-id="in">Sign in</button><button class="btn ghost block" data-act="closeModal" style="border:0">Keep browsing</button></div>`);
}
enterGuest();
/* Pass the Piece: creators build one piece together, a turn at a time */
S.shorts=[];
S.relays=[];
S.projects=[];
S.shared=[];
const RL=id=>S.relays.find(r=>r.id===id);
const lastTurn=r=>r.turns[r.turns.length-1];
const PIECE=(k,id)=>k==='shared'?S.shared.find(x=>x.id===id):k==='relay'?S.relays.find(x=>x.id===id):S.projects.find(x=>x.id===id);
const pOwner=(k,p)=>k==='relay'?(p.by||(p.turns[0]&&p.turns[0].by)):p.by;
const isOwner=(k,p)=>!!S.activeId&&!!p&&pOwner(k,p)===ME.h;
const isBlocked=p=>!!S.activeId&&!!p&&(p.blocked||[]).includes(ME.h);
const pKind={shared:'shared',relay:'relay',project:'project'};
const canAdd=r=>!!S.activeId&&!r.done&&!isBlocked(r)&&lastTurn(r).by!==ME.h&&(!r.passTo||r.passTo===ME.h);
const authors=r=>[...new Set(r.turns.map(t=>t.by))];
const CH=id=>S.chs.find(c=>c.id===id);
const ENT=id=>S.ents.find(e=>e.id===id);
const entries=id=>S.ents.filter(e=>e.ch===id);
const votes=e=>e.v+(S.myVotes.has(e.id)?1:0);
function stage(c){const n=new Date();if(c.announced)return'completed';if(n<c.start)return'upcoming';if(n<c.submitBy)return'active';if(n<c.voteBy)return'voting';return'closed'}
const STL={upcoming:['Coming up','lav'],active:['Open for entries','mint'],voting:['Voting now','gold'],completed:['Results in','peach'],closed:['Results soon','peach']};
const stPill=c=>{const s=STL[stage(c)];return `<span class="pill ${s[1]}">${s[0]}</span>`};
function when(c){const s=stage(c);return s==='upcoming'?`Opens ${fmt(c.start)}`:s==='active'?`${left(c.submitBy)} left to submit`:s==='voting'?`Voting ends ${fmt(c.voteBy)}`:s==='completed'?'Winners announced':'Results pending'}
const usedVotes=id=>[...S.myVotes].filter(v=>{const e=ENT(v);return e&&e.ch===id}).length;
const unread=()=>S.notes.filter(n=>n.unread).length+(S.incomingFollowRequests||[]).length;
const note=(text,go,extra)=>S.notes.unshift(Object.assign({id:'n'+Date.now()+Math.random(),t:'info',text,go,unread:1,ago:'now'},extra||{}));

function media(p){
  if(p.img)return `<img src="${p.img}" alt="${esc(p.title||'Uploaded work')}">`;
  if(p.text)return `<div class="textcard" style="background:${p.bg||'var(--plum)'};color:${p.fg||'#F6F1EA'}">${esc(p.text)}</div>`;
  return art(p.art,p.title||p.cap);
}
function avatar(p,s=46){
  if(p.img)return `<span class="av" style="width:${s}px;height:${s}px"><img src="${p.img}" alt="" style="width:100%;height:100%;object-fit:cover;display:block"></span>`;
  if(p.me||!p.av)return `<span class="av" style="width:${s}px;height:${s}px;background:linear-gradient(150deg,#B04BFF,#5B5BFF)">${ic('user',Math.round(s*.55))}</span>`;
  return `<span class="av" style="width:${s}px;height:${s}px">${art(p.av)}</span>`;
}
const nm=p=>esc(p.n)+(p.v?badge:'');
function commentAuthor(h,action='creator'){const p=person(h)||{h,n:h};return `<button class="cmt-author" style="display:inline-flex;align-items:center;gap:6px;vertical-align:middle;border:0;background:none;padding:0;color:inherit;font:inherit" data-act="${action}" data-id="${esc(h)}">${avatar(p,24)}<span>@${esc(h)}</span></button>`}

const ICON=document.querySelector('link[rel="icon"]').href;
/* chrome */
function chrome(){
  const r=S.route.name,u=unread();
  const callsBtn=`<button class="ibtn" data-act="tab" data-id="calls" aria-label="Calls" ${['calls','challenge','relay','project','shared','pieceStudio'].includes(r)?'aria-current="true"':''}>${ic('briefcase',24)}</button>`;
  const navItem=(t,cur,u)=>t[0]==='fab'?`<button class="fab" data-act="compose" aria-label="Post your work">${ic('plus',28)}</button>`:t[0]==='shorts'?`<button class="tab" data-act="openShorts">${ic('play',22)}<span>Shots</span></button>`:`<button class="tab" data-act="tab" data-id="${t[0]}" ${cur===t[0]?'aria-current="page"':''}>${ic(t[2],22)}<span>${t[1]}</span>${t[0]==='activity'&&u?'<span class="dot"></span>':''}</button>`;
  if(!S.activeId){
    $('#top').innerHTML=`<button class="brand" data-act="tab" data-id="home" aria-label="Vantoqe home"><img class="logo-img" src="${ICON}" alt="" width="40" height="40"><span class="wm1">vantoqe</span></button>${callsBtn}<button class="btn ghost sm" data-act="goAuth" data-id="in">Sign in</button><button class="btn sm" data-act="goAuth" data-id="up">Join</button>`;
    const gc=({creator:'explore',challenge:'calls',relay:'calls',project:'calls',shared:'calls'})[r]||r;
    $('#nav').style.gridTemplateColumns='repeat(4,1fr)';
    $('#nav').innerHTML=[['home','Home','home'],['explore','Explore','compass'],['shorts'],['fab']].map(t=>navItem(t,gc,0)).join('');
    return;
  }
  $('#nav').style.gridTemplateColumns='';
  $('#top').innerHTML=`<button class="brand" data-act="tab" data-id="home" aria-label="Vantoqe home"><img class="logo-img" src="${ICON}" alt="" width="40" height="40"><span class="wm1">vantoqe</span></button>
   ${callsBtn}`;
  const cur=({creator:'explore',challenge:'calls',relay:'calls',project:'calls',shared:'calls',pieceStudio:'calls',thread:'messages',settings:'profile',saved:'profile'})[r]||r;
  const T=[['home','Home','home'],['explore','Explore','compass'],['shorts'],['fab'],['activity','Activity','bell'],['messages','Messages','mail'],['profile','Profile','user']];
  $('#nav').innerHTML=T.map(t=>navItem(t,cur,u)).join('');
}
function render(){renderInner();scheduleSave();hideVantoqeLoader();if(S.activeId&&S.route.name==='home')refreshLiveHome(false)}
function renderInner(){
  if(S.auth){$('#top').style.display='none';$('#nav').style.display='none';$('#view').innerHTML=vAuth();return}
  $('#top').style.display='';$('#nav').style.display='';
  const r=S.route;const isMessaging=r.name==='messages'||r.name==='thread';$('#app').classList.toggle('messaging-fullscreen',isMessaging);$('#top').style.display=isMessaging?'none':'';$('#nav').style.display=isMessaging?'none':'';document.body.classList.toggle('messaging-active',isMessaging);let h='';
  if(r.name==='home')h=vHome();
  else if(r.name==='explore')h=vExplore();
  else if(r.name==='calls')h=vCalls();
  else if(r.name==='challenge')h=vChallenge(r.id);
  else if(r.name==='activity')h=vActivity();
  else if(r.name==='messages')h=vMessages();
  else if(r.name==='thread')h=vThread(r.id);
  else if(r.name==='creator')h=vProfile(person(r.id));
  else if(r.name==='profile')h=vProfile(ME);
  else if(r.name==='settings')h=vSettings();
  else if(r.name==='saved')h=vSaved();
  else if(r.name==='relay')h=vRelay(r.id);
  else if(r.name==='pieceStudio')h=pieceStudioView(r.id);
  else if(r.name==='project')h=vProject(r.id);
  else if(r.name==='shared')h=vShared(r.id);
  if(r.name!=='shared')S.sh=null;
  $('#view').innerHTML=h;chrome();if(r.name==='shared')shPending();
}
function go(route,push){
  if(!S.activeId&&['activity','messages','thread','profile','settings','saved','pieceStudio'].includes(route.name)){promptJoin('see your activity, messages and profile');return}
  if(S.route.name==='activity')S.notes.forEach(n=>n.unread=0);
  if(push)S.stack.push(S.route);else S.stack=[];
  S.route=route;S.pfCat='All';S.chTab='entries';
  render();window.scrollTo(0,0);
  if(VANTOQE_MESSAGE_SYNC){clearInterval(VANTOQE_MESSAGE_SYNC);VANTOQE_MESSAGE_SYNC=null;}
  if(VANTOQE_FOLLOW_SYNC){clearInterval(VANTOQE_FOLLOW_SYNC);VANTOQE_FOLLOW_SYNC=null;}
  if(route.name==='activity'){
   syncIncomingFollowRequests().then(()=>{if(S.route.name==='activity')render()}).catch(error=>toast(error.message||'Follow requests could not be loaded.'));
   VANTOQE_FOLLOW_SYNC=setInterval(()=>{if(S.route.name==='activity')syncIncomingFollowRequests().then(()=>{if(S.route.name==='activity')render()}).catch(()=>{});},8000);
  }
  if(route.name==='profile'||route.name==='creator'){
   const handle=route.name==='profile'?ME.h:route.id;
   syncVantoqeFollowStats(handle).then(()=>{if((S.route.name==='profile'&&handle===ME.h)||(S.route.name==='creator'&&S.route.id===handle))render()}).catch(()=>{});
   VANTOQE_FOLLOW_SYNC=setInterval(()=>{const current=S.route.name==='profile'?ME.h:S.route.name==='creator'?S.route.id:null;if(current)syncVantoqeFollowStats(current).then(()=>{if((S.route.name==='profile'&&current===ME.h)||(S.route.name==='creator'&&S.route.id===current))render()}).catch(()=>{});},3000);
  }
  if(route.name==='messages'||route.name==='thread'){
   syncVantoqeMessages().then(()=>{if((S.route.name==='messages'||S.route.name==='thread')&&!['msg','msg-search'].includes(document.activeElement?.id))render()}).catch(()=>{});
   VANTOQE_MESSAGE_SYNC=setInterval(()=>{if(S.route.name==='messages'||S.route.name==='thread')syncVantoqeMessages().then(()=>{if(!['msg','msg-search'].includes(document.activeElement?.id))render()}).catch(()=>{});},6000);
  }
}

/* Horizontal page swiping: one deliberate left/right gesture changes one main page. */
const PAGE_SWIPES=['home','explore','calls','activity','messages','profile'];
let pageSwipeStart=null,pageSwipeLocked=false;
function pageSwipeAllowed(target){
  if(S.auth||$('#modal')?.classList.contains('on')||SV.on)return false;
  if(!PAGE_SWIPES.includes(S.route.name))return false;
  if(target.closest('input,textarea,select,button,a,[contenteditable="true"],video,audio,.svfeed,.carousel,.hscroll,.horizontal-scroll,[data-no-page-swipe]'))return false;
  return true;
}
function pageSwipeStartAt(e){
  if(!pageSwipeAllowed(e.target))return;
  const t=e.touches[0];pageSwipeStart={x:t.clientX,y:t.clientY};pageSwipeLocked=false;
}
function pageSwipeMove(e){
  if(!pageSwipeStart)return;
  const t=e.touches[0],dx=t.clientX-pageSwipeStart.x,dy=t.clientY-pageSwipeStart.y;
  if(!pageSwipeLocked&&Math.abs(dx)>12&&Math.abs(dx)>Math.abs(dy)*1.25)pageSwipeLocked=true;
  if(pageSwipeLocked)e.preventDefault();
}
function pageSwipeEnd(e){
  if(!pageSwipeStart)return;
  const t=e.changedTouches[0],dx=t.clientX-pageSwipeStart.x,dy=t.clientY-pageSwipeStart.y;
  pageSwipeStart=null;
  if(!pageSwipeLocked||Math.abs(dx)<65||Math.abs(dx)<Math.abs(dy)*1.35)return;
  const current=PAGE_SWIPES.indexOf(S.route.name),next=current+(dx<0?1:-1);
  if(next<0||next>=PAGE_SWIPES.length)return;
  const view=$('#view');
  view.classList.remove('swipe-next','swipe-prev');
  void view.offsetWidth;
  view.classList.add(dx<0?'swipe-next':'swipe-prev');
  go({name:PAGE_SWIPES[next]});
  setTimeout(()=>view.classList.remove('swipe-next','swipe-prev'),320);
}
document.addEventListener('touchstart',pageSwipeStartAt,{passive:true});
document.addEventListener('touchmove',pageSwipeMove,{passive:false});
document.addEventListener('touchend',pageSwipeEnd,{passive:true});
document.addEventListener('touchcancel',()=>{pageSwipeStart=null;pageSwipeLocked=false},{passive:true});

/* log in / create account */
function vAuth(){
  const a=S.auth,up=a.mode==='up';
  return `<div style="padding-top:34px"><img class="logo-img" src="${ICON}" alt="" style="width:72px;height:72px;border-radius:22px;margin:0 auto"><p class="wm1" style="text-align:center;margin-top:10px">vantoqe</p></div>
  <h1 class="h1" style="text-align:center;margin-top:20px">${up?'Make room for your work.':'Welcome back.'}</h1>
  
  <div class="seg" role="group" aria-label="Log in or create account"><button data-act="authMode" data-id="in" aria-pressed="${!up}">Log in</button><button data-act="authMode" data-id="up" aria-pressed="${up}">Create account</button></div>
  <div class="gap mt2">
   ${up?`<div class="field"><label for="a-name">Name</label><input id="a-name" maxlength="40" autocomplete="name"></div>`:''}
   <div class="field"><label for="a-user">Username</label><input id="a-user" maxlength="30" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${esc(a.prefill||'')}"></div>
   <div class="field"><label for="a-pass">Password</label><input id="a-pass" type="password" autocomplete="${up?'new-password':'current-password'}" data-enter="${up?'signUp':'signIn'}">${up?'<span class="hint">At least 8 characters.</span>':''}</div>
   <p class="err" id="err" role="alert"></p>
   <button class="btn block lift" data-act="${up?'signUp':'signIn'}">${up?'Create account':'Log in'}</button>
  </div>
  ${!up&&S.accounts.length?`<h2 class="sec mt2" style="font-size:22px">On this device</h2><div class="mt">${S.accounts.map(x=>`<button class="card th" data-act="pickAcct" data-id="${x.id}">${avatar(x.id===S.activeId?ME:person(x.h),48)}<span class="wt"><b>${esc(x.profile.n)}</b><span class="hd"><span class="hl">@${x.h}</span></span></span><span class="pill ${x.loggedIn?'mint':''}" style="margin-left:auto">${x.loggedIn?'Continue':'Log in'}</span></button>`).join('')}</div>`:''}
  <p class="mt2" style="text-align:center"><button class="btn ghost" data-act="browseLiveGuest">Watch public live sessions</button></p>
  <p class="mt2" style="text-align:center"><button class="btn ghost" data-act="authCancel">${S.activeId?'Cancel':'Keep browsing'}</button></p>
  <p class="mt2" style="text-align:center"><button class="ulink" data-act="askReset">Reset prototype data</button></p>
  `;
}
function vSaved(){
  const l=S.posts.filter(x=>S.saved.has(x.id));
  return `<button class="back" data-act="back">${ic('back',20)}Settings</button>
  <h1 class="h1" style="margin-top:12px">Saved.</h1>
  ${l.length?l.map(postCard).join(''):`<div class="empty"><div class="ico">${ic('bookmark',30)}</div><h3>Nothing saved yet.</h3><p>Tap the bookmark on any post to keep it here.</p><button class="btn" data-act="tab" data-id="home">Browse the feed</button></div>`}`;
}
function vSettings(){
  return `<button class="back" data-act="back">${ic('back',20)}Profile</button>
  <h1 class="h1" style="margin-top:12px">Settings.</h1>
  <div class="card pcard row" style="gap:14px;margin-top:0">${avatar(ME,56)}<span class="wt" style="flex:1"><b style="font-size:18px">${esc(ME.n)}</b><span class="hd"><span class="hl">@${ME.h}</span></span></span><button class="btn sm ghost" data-act="editProfile">Edit profile</button></div>
  <button class="card th mt" data-act="savedPage">${ic('bookmark',22)}<span class="wt"><b>Saved posts</b><span class="hd">${S.posts.filter(x=>S.saved.has(x.id)).length} saved</span></span></button>
  <h2 class="sec mt2" style="font-size:22px">App permissions</h2>
  <button class="card th mt" data-act="requestCameraMic"><span class="wt"><b>Camera and microphone</b><span class="hd">Allow recording, calls and live broadcasts</span></span><span class="pill">Manage</span></button>
  <button class="card th mt" data-act="enableNotifications"><span class="wt"><b>Notifications</b><span class="hd">Allow Vantoqe to show notifications</span></span><span class="pill">Enable</span></button>
  <button class="btn ghost block mt" data-act="openPermissionSettings">Open Android app permission settings</button>
  <h2 class="sec mt2" style="font-size:22px">Accounts</h2>
  <div class="gap mt" style="gap:10px">${S.accounts.map(a=>{const act=a.id===S.activeId;return `<div class="card pcard row" style="gap:12px;margin:0;padding:14px 16px"><span class="who" style="flex:1">${avatar(act?ME:person(a.h),44)}<span class="wt"><b>${esc(act?ME.n:a.profile.n)}</b><span class="hd"><span class="hl">@${a.h}</span></span></span></span>${act?'<span class="pill mint">Active</span>':`<button class="btn sm ${a.loggedIn?'':'ghost'}" data-act="${a.loggedIn?'switchAcc':'pickAcct'}" data-id="${a.id}">${a.loggedIn?'Switch':'Log in'}</button>`}</div>`}).join('')}</div>
  <button class="btn ghost block mt" data-act="addAccount">${ic('plus',18)}Add another account</button>
  <h2 class="sec mt2" style="font-size:22px">Creator tools</h2>
  <button class="card switch mt" role="switch" aria-checked="${S.admin}" data-act="toggleAdmin"><span><b>Admin view</b><br><span class="sub">Prototype switch to try the Challenge admin tools.</span></span><span class="tg"></span></button>
  <button class="btn ghost block mt2" data-act="logout" style="color:var(--err)">Log out of @${ME.h}</button>
  <button class="btn ghost block mt" data-act="askReset">Reset prototype data</button>`;
}
function accountsModal(){
  openModal(`<h2>Accounts</h2><p class="sub" style="margin-bottom:14px">Switch between accounts on this device.</p>
  <div class="gap" style="gap:8px">${S.accounts.map(a=>{const act=a.id===S.activeId;return `<div class="row" style="gap:10px"><span class="who" style="flex:1">${avatar(act?ME:person(a.h),46)}<span class="wt"><b>${esc(act?ME.n:a.profile.n)}</b><span class="hd"><span class="hl">@${a.h}</span></span></span></span>${act?'<span class="pill mint">Active</span>':`<button class="btn sm ${a.loggedIn?'':'ghost'}" data-act="${a.loggedIn?'switchAcc':'pickAcct'}" data-id="${a.id}">${a.loggedIn?'Switch':'Log in'}</button>`}</div>`}).join('')}</div>
  <div class="gap mt2" style="gap:10px"><button class="btn ghost block" data-act="addAccount">${ic('plus',18)}Add another account</button><button class="btn ghost block" data-act="logout">Log out of @${ME.h}</button></div>`);
}

/* home */
function postCard(p){
  const c=person(p.by),liked=S.liked.has(p.id),saved=S.saved.has(p.id);
  const tag=S.activeId&&!c.me&&!S.following.has(c.h)?`<span class="pill">${c.isNew?'New here':'Worth meeting'}</span>`:'';
  return `<article class="card post" data-lp="post" data-id="${p.id}" data-copy="${esc((p.title?p.title+'. ':'')+(p.text||p.cap||''))}"${c.me?' data-lp-own="1"':''}>
  <div class="ph"><button class="who" data-act="creator" data-id="${c.h}">${avatar(c,46)}<span class="wt"><b>${nm(c)}</b><span class="hd"><span class="hl">@${c.h}</span> · ${esc(p.date)}</span></span></button><div class="ph-right">${tag}<button class="post-more" data-act="postMenu" data-id="${esc(p.id)}" aria-label="Post options" aria-haspopup="dialog">${ic('more-vertical',22)}</button></div></div>
  <div class="media">${media(p)}</div>
  <div class="acts">
   <button class="act" data-act="like" data-id="${p.id}" aria-pressed="${liked}" aria-label="Like">${ic('heart')}${p.likes+(liked?1:0)}</button>
   <button class="act" data-act="toggleC" data-id="${p.id}" aria-label="Comments">${ic('comment')}${p.cm.length}</button>
   <button class="act" data-act="sharePost" data-id="${p.id}" aria-label="Share post">${ic('share',22)}</button>
   <button class="act end" data-act="save" data-id="${p.id}" aria-pressed="${saved}" aria-label="Save">${ic('bookmark')}</button>
  </div>
  <p class="cap"><b>${esc(p.title||'')}</b>${p.title&&p.cap?' · ':''}${esc(p.cap||'')}</p>
  <p class="tags">${p.tags.map(t=>'#'+esc(t)).join('  ')}</p>
  <p class="visit"><button data-act="creator" data-id="${c.h}">View portfolio</button></p>

  </article>`;
}
function liveHomeSection(){
  if(!S.activeId||!liveHomeStreams.length)return '';
  return `<section class="live-home-section">
    <div class="row between"><div><h2 class="sec">Live now</h2><p class="sub">Creators broadcasting right now</p></div><button class="chip" data-act="watchLive">See all</button></div>
    <div class="live-home-list">${liveHomeStreams.map(s=>`<button class="live-home-card" data-act="joinLive" data-id="${esc(s.id)}">
      <span class="live-home-avatar">${ic('play',22)}<i>LIVE</i></span>
      <span class="live-home-copy"><b>@${esc(s.host?.username||'creator')}</b><span>${esc(s.title||'Live session')}</span><small>${esc(s.host?.display_name||'Vantoqe creator')}</small></span>
      <span class="live-home-arrow">${ic('chev',18)}</span>
    </button>`).join('')}</div>
  </section>`;
}
function vHome(){
  const list=S.posts.filter(p=>(S.filter==='All work'||p.cat===S.filter)&&!postHiddenByBlock(p)&&!(S.activeId&&p.by!==ME.h&&S.mutedUsers.has(p.by))&&!(S.activeId&&S.notInterestedPosts.has(p.id))).sort((a,b)=>{const k=p=>p.by===ME.h?0:S.following.has(p.by)?1:2;return k(a)-k(b)});
  return `<h1 class="hero">A little more <em>signal.</em><br>A lot less scroll.</h1>
  ${liveHomeSection()}
  
  ${relayTeaser()}
  ${shortsRail()}
  <hr class="rule" style="margin-top:20px">
  <div class="row between" style="align-items:flex-start"><div><h2 class="sec">Your orbit</h2></div>
   <button class="chip" data-act="filterToggle" aria-expanded="${S.filterOpen}">${ic('filter',18)}${esc(S.filter)}</button></div>
  ${S.filterOpen?`<div class="chips mt">${['All work',...CATS].map(c=>`<button class="chip" data-act="setFilter" data-id="${esc(c)}" aria-pressed="${S.filter===c}">${esc(c)}</button>`).join('')}</div>`:''}
  ${list.length?list.map(postCard).join(''):`<div class="empty mt"><div class="ico">${ic('image',30)}</div><h3>Nothing here yet.</h3><p>No posts in ${esc(S.filter)} so far. Be the first to share something.</p><button class="btn" data-act="compose">Post your work</button></div>`}`;
}

/* explore */
function score(p,q){
  const toks=q.toLowerCase().split(/\s+/).filter(Boolean);if(!toks.length)return 1;
  const works=S.posts.filter(x=>x.by===p.h).map(x=>[x.title,x.cap,x.tags.join(' ')].join(' ')).join(' ');
  let s=0;
  for(const t of toks){
    let h=0;
    if((p.n+' '+p.h).toLowerCase().includes(t))h+=3;
    if((p.sp.join(' ')+' '+p.cat).toLowerCase().includes(t))h+=2;
    if((p.bio+' '+p.loc+' '+works).toLowerCase().includes(t))h+=1;
    if(!h)return 0;s+=h;
  }
  return s+(p.isNew?1.5:0);
}
function pCard(p){
  const f=S.following.has(p.h),pending=S.followPending.has(p.h),followers=S.followStats[p.h]?.followers??p.f;
  return `<div class="card pcard"><button class="who" data-act="creator" data-id="${p.h}" style="display:block;width:100%">${avatar(p,64)}<div style="margin-top:14px"><b style="font-size:19px">${nm(p)}</b><div class="hd"><span class="hl">@${p.h}</span> · ${esc(p.sp.join(', '))}</div></div></button>
  <p class="bio">${esc(p.bio)}</p>
  <div class="row between"><span class="mono sub">${fol(followers)} followers</span><button class="btn sm ${f?'following':''}" data-act="follow" data-id="${p.h}">${f?'Following':pending?'Requested':'Follow'}</button></div></div>`;
}
function exploreResults(){
  const q=S.q.trim();
  let list=PPL.filter(p=>p.h!==ME.h&&p.h!==(VANTOQE_SESSION?.user?.user_metadata?.username||'')&&(S.cat==='All'||p.cat===S.cat)).map(p=>[p,score(p,q)]).filter(x=>x[1]>0);
  if(q)list.sort((a,b)=>b[1]-a[1]||a[0].f-b[0].f);
  if(!list.length)return `<div class="empty"><div class="ico">${ic('search',30)}</div><h3>No creators match yet.</h3><p>Nothing for “${esc(q||S.cat)}”. Try a craft like photography, a city like Lagos, or clear the filter.</p><button class="btn ghost" data-act="clearSearch">Clear search</button></div>`;
  const fresh=!q&&S.cat==='All'?PPL.filter(p=>p.h!==ME.h&&p.h!==(VANTOQE_SESSION?.user?.user_metadata?.username||'')&&(p.isNew||p.f<1000)):[ ];
  return (fresh.length?`<h2 class="sec mt2">New to Vantoqe</h2><p class="sub">Fresh voices, no follower count needed.</p><div class="hrow mt">${fresh.map(p=>`<button class="card mini" data-act="creator" data-id="${p.h}">${avatar(p,52)}<b>${esc(p.n)}</b><span class="sub">${esc(p.sp[0])}${p.loc?' · '+esc(p.loc):''}</span></button>`).join('')}</div>`:'')
   +`<h2 class="sec mt2">${q?'Results':'Everyone'}</h2>`+list.map(x=>pCard(x[0])).join('');
}
function vExplore(){
  return `<h1 class="h1">Find your people.</h1>
  <div class="banner">${ic('users',20)}a growing circle</div>
  <label class="search mt">${ic('search',22)}<input id="q" type="search" value="${esc(S.q)}" placeholder="Search by name, handle, or craft" aria-label="Search creators"></label>
  <div class="chips mt">${['photography','poetry','ceramics','Lagos','pattern'].map(s=>`<button class="chip" data-act="suggest" data-id="${s}">${s}</button>`).join('')}</div>
  <div class="chips">${['All',...CATS].map(c=>`<button class="chip" data-act="setCat" data-id="${esc(c)}" aria-pressed="${S.cat===c}">${esc(c)}</button>`).join('')}</div>
  <div id="results">${exploreResults()}</div>`;
}

/* calls + challenges */
function profileRelays(q){const l=S.relays.filter(r=>r.turns.some(t=>t.by===q.h));return l.length?`<h2 class="sec mt2">Pass the Piece</h2><div class="mt">${l.map(relayCard).join('')}</div>`:''}
function relayPill(r){
  if(r.done)return '<span class="pill peach">Finished</span>';
  if(S.activeId&&r.passTo===ME.h)return '<span class="pill coral">Your turn</span>';
  if(r.passTo)return `<span class="pill lav">Passed to @${esc(r.passTo)}</span>`;
  return '<span class="pill mint">Open to anyone</span>';
}
function relayCard(r){
  const lt=lastTurn(r),prev=r.kind==='words'?`<div class="textcard" style="background:var(--plum);color:#F6F1EA;font-size:14px;padding:12px;line-height:1.15">${esc(lt.text)}</div>`:(lt.img?`<img src="${lt.img}" alt="">`:art(lt.art));
  return `<button class="card ch" data-act="openRelay" data-id="${r.id}"><span class="cv">${prev}</span><span><span class="row wrap" style="gap:6px">${relayPill(r)}</span><h3>${esc(r.title)}</h3><span class="sub">${r.turns.length} of ${r.max} turns · ${authors(r).slice(0,3).map(x=>'@'+x).join(', ')}</span></span></button>`;
}
function vRelays(){
 const list=S.pieceProjects||[];
 const cards=list.filter(p=>!p._invited).map(p=>'<article class="card pcard"><span class="pill lav">'+esc((p.formats||[]).join(' · ')||'Creative project')+'</span><h3 class="sec mt">'+esc(p.title)+'</h3><p class="sub">'+esc(p.description||'Collaborative creative work')+'</p><p class="sub">'+esc(p.visibility)+' · '+(p._branches||[]).length+' branches</p><button class="btn sm block mt" data-act="pieceOpen" data-id="'+p.id+'">Open studio</button></article>').join('');
 const invites=list.filter(p=>p._invited).map(p=>'<article class="card pcard"><h3>'+esc(p.title)+'</h3><p class="sub">You have been invited to collaborate.</p><button class="btn sm" data-act="pieceAccept" data-id="'+p._inviteId+'">Accept invitation</button></article>').join('');
 return '<section><div class="card pcard" style="padding:22px;background:linear-gradient(135deg,#17131e,#241832)"><span class="mono sub">VANTOQE CREATIVE STUDIO</span><h2 class="h1">Pass the Piece</h2><p class="sub">Create a shared work with photography, video, Shorts, writing, illustration and audio. Continue the same sequence or branch into a Remix without overwriting the original.</p><button class="btn lift block" data-act="pieceNew">'+ic('plus',18)+'Create a piece</button><button class="btn ghost block mt" data-act="startShared">'+ic('image',18)+'Start a Shared Post</button></div>'+sharedSections()+
 (invites?'<h2 class="sec mt2">Invitations</h2>'+invites:'')+
 (cards?'<h2 class="sec mt2">Your creative projects</h2>'+cards:'')+
 (S.pieceLoading?'<p class="sub mt">Loading your studio…</p>':'')+
 (S.activeId&&!list.length&&!S.pieceLoading?'<div class="empty"><h3>Your studio is ready</h3><p>Start with a creative idea and add formats as the work grows.</p></div>':'')+
 (!S.activeId?'<div class="empty"><h3>Sign in to create and join pieces</h3></div>':'')+'</section>';
}

(function(){if(document.getElementById('piece-studio-css'))return;const e=document.createElement('style');e.id='piece-studio-css';e.textContent='.piece-hero{padding:22px;border:1px solid #40344d;border-radius:22px;background:linear-gradient(135deg,#17131e,#241832);margin-bottom:20px}.piece-studio video,.piece-studio img{width:100%;max-height:460px;object-fit:cover;border-radius:12px}.piece-toolbar,.piece-branches,.piece-tools,.piece-invite{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0}.piece-item,.piece-section{padding:14px;margin:12px 0;border:1px solid #40344d;border-radius:16px;background:#141119}.piece-item textarea{width:100%;min-height:150px;padding:14px;color:#fff;background:#0c0b10;border:1px solid #4b4057;border-radius:12px;font:16px/1.5 var(--serif)}.piece-tools select,.piece-section select,.piece-invite input{background:#0c0b10;color:#fff;border:1px solid #4b4057;border-radius:9px;padding:9px;min-height:40px}.piece-invite input{flex:1;min-width:120px}';document.head.appendChild(e)})();
/* Pass the Piece v2.0 — Supabase-backed collaborative studio */
S.pieceProjects=[];S.pieceLoading=false;S.pieceCurrent=null;S.pieceBranch=null;S.pieceVersions=[];
function pieceReq(path,method,body){return vantoqeMessageRequest(path,method||'GET',body===undefined?null:body)}
async function pieceLoad(){
 if(!S.activeId||!VANTOQE_SESSION?.user?.id)return;S.pieceLoading=true;
 try{const rows=await pieceReq('creative_projects?select=*&order=updated_at.desc&limit=100');const out=[];
 for(const p of rows||[]){const a=await pieceReq('creative_project_contributors?project_id=eq.'+p.id+'&select=*');const b=await pieceReq('creative_project_branches?project_id=eq.'+p.id+'&select=*');const inv=(a||[]).find(x=>x.user_id===VANTOQE_SESSION.user.id&&x.status==='invited');p._contributors=a||[];p._branches=b||[];p._invited=!!inv;p._inviteId=inv?.id;out.push(p)}S.pieceProjects=out;
 }catch(e){toast(e.message||'Could not load Pass the Piece projects.')}finally{S.pieceLoading=false;if(S.route.name==='calls'&&S.callsTab==='relays')render()}
}
async function pieceOpen(id){
 let p=(S.pieceProjects||[]).find(x=>x.id===id);if(!p){const q=await pieceReq('creative_projects?id=eq.'+id+'&select=*&limit=1');p=q?.[0]}if(!p)throw new Error('This piece is unavailable.');
 const b=await pieceReq('creative_project_branches?project_id=eq.'+id+'&select=*&order=created_at.asc');const c=await pieceReq('creative_project_contributors?project_id=eq.'+id+'&select=*');p._branches=b||[];p._contributors=c||[];
 if(!S.pieceBranch||!p._branches.some(x=>x.id===S.pieceBranch))S.pieceBranch=p._branches[0]?.id;
 p._items=S.pieceBranch?await pieceReq('creative_project_items?project_id=eq.'+id+'&branch_id=eq.'+S.pieceBranch+'&select=*&order=sort_order.asc,created_at.asc'):[];
 for(const x of p._items||[])if(x.storage_path)x._url=await pieceSigned(x.storage_path);
 const ids=[...new Set([p.owner_id,...p._contributors.map(x=>x.user_id),(p._items||[]).map(x=>x.contributor_id)].flat())];if(ids.length){const ps=await pieceReq('profiles?id=in.('+ids.join(',')+')&select=id,username,display_name');(ps||[]).forEach(cacheMessageProfile)}
 S.pieceCurrent=p;return p;
}
async function pieceSigned(path){
 const token=await ensureVantoqeSession(),r=await fetch(VANTOQE_SUPABASE_URL+'/storage/v1/object/sign/piece-assets/'+path.split('/').map(encodeURIComponent).join('/'),{method:'POST',headers:{apikey:VANTOQE_STORAGE_KEY,Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({expiresIn:3600})});
 if(!r.ok)return '';const d=await r.json();return d.signedURL?(d.signedURL.startsWith('http')?d.signedURL:VANTOQE_SUPABASE_URL+'/storage/v1'+d.signedURL):'';
}
function pieceStudioView(id){
 const p=S.pieceCurrent;if(!p||p.id!==id)return '<button class="back" data-act="back">Back</button><div class="empty">Opening studio…</div>';
 const owner=p.owner_id===VANTOQE_SESSION?.user?.id,member=(p._contributors||[]).find(x=>x.user_id===VANTOQE_SESSION?.user?.id&&x.status==='accepted'),edit=owner||!!(member&&member.role==='editor');
 const branches=(p._branches||[]).map(b=>'<button class="chip" data-act="pieceBranch" data-id="'+b.id+'" aria-pressed="'+(b.id===S.pieceBranch)+'">'+esc(b.title)+' · '+esc(b.branch_type)+'</button>').join('');
 const items=(p._items||[]).map(x=>{const c=x.content||{},u=PPL.find(q=>q.id===x.contributor_id);let body=x.item_type==='writing'?'<textarea class="piece-writing" data-piece-id="'+x.id+'" aria-label="Writing contribution">'+esc(c.text||'')+'</textarea>':x._url?(x.item_type==='audio'?'<audio controls src="'+esc(x._url)+'"></audio>':(x.item_type==='video'||x.item_type==='short'?'<video controls playsinline src="'+esc(x._url)+'" data-piece-video="'+x.id+'" style="'+(x.item_type==='short'?'aspect-ratio:9/16;object-fit:cover':'')+'"></video>':'<img src="'+esc(x._url)+'" alt="'+esc(x.title)+'" style="filter:'+esc(c.filter||'none')+';transform:rotate('+Number(c.rotation||0)+'deg);aspect-ratio:'+esc(c.crop||'auto')+'">')):'<p class="sub">Media preview unavailable</p>';
 return '<article class="card pcard piece-item"><div class="row between"><span class="sub">'+esc(x.item_type)+' · '+esc(u?.h||String(x.contributor_id).slice(0,8))+'</span><span class="sub">'+new Date(x.created_at).toLocaleDateString()+'</span></div><h3 class="sec mt">'+esc(x.title||'Contribution')+'</h3>'+body+(edit&&x.item_type!=='writing'?'<div class="piece-tools"><label>Filter <select data-piece-filter="'+x.id+'"><option value="none">Original</option><option value="grayscale(1)" '+(c.filter==='grayscale(1)'?'selected':'')+'>Mono</option><option value="sepia(.5)" '+(c.filter==='sepia(.5)'?'selected':'')+'>Warm</option><option value="saturate(1.6)" '+(c.filter==='saturate(1.6)'?'selected':'')+'>Vivid</option></select></label><label>Rotate <select data-piece-rotate="'+x.id+'"><option value="0">0°</option><option value="90" '+(Number(c.rotation)===90?'selected':'')+'>90°</option><option value="180" '+(Number(c.rotation)===180?'selected':'')+'>180°</option><option value="270" '+(Number(c.rotation)===270?'selected':'')+'>270°</option></select></label><label>Crop <select data-piece-crop="'+x.id+'"><option value="auto">Original</option><option value="1 / 1" '+(c.crop==='1 / 1'?'selected':'')+'>Square</option><option value="4 / 5" '+(c.crop==='4 / 5'?'selected':'')+'>Portrait</option><option value="16 / 9" '+(c.crop==='16 / 9'?'selected':'')+'>Landscape</option></select></label><label>Caption <input data-piece-caption="'+x.id+'" value="'+esc(c.caption||'')+'" placeholder="Add a caption"></label>'+(x.item_type==='video'||x.item_type==='short'?'<label>Trim start (s) <input type="number" min="0" step="0.1" data-piece-trim-start="'+x.id+'" value="'+Number(c.trim_start||0)+'"></label><label>Trim end (s) <input type="number" min="0" step="0.1" data-piece-trim-end="'+x.id+'" value="'+Number(c.trim_end||0)+'"></label><label>Speed <select data-piece-speed="'+x.id+'"><option value="0.5" '+(Number(c.speed)===0.5?'selected':'')+'>0.5×</option><option value="1" '+(!c.speed||Number(c.speed)===1?'selected':'')+'>1×</option><option value="1.5" '+(Number(c.speed)===1.5?'selected':'')+'>1.5×</option><option value="2" '+(Number(c.speed)===2?'selected':'')+'>2×</option></select></label>':'')+'</div>':'')+(c.caption?'<p class="bio">'+esc(c.caption)+'</p>':'')+'</article>'}).join('');
 const people=(p._contributors||[]).map(x=>'<p class="sub">'+esc(PPL.find(q=>q.id===x.user_id)?.h||String(x.user_id).slice(0,8))+' · '+esc(x.role)+' · '+esc(x.status)+'</p>').join('');
 return '<section class="piece-studio"><button class="back" data-act="back">← Pass the Piece</button><span class="mono sub">CREATIVE STUDIO</span><h1 class="h1">'+esc(p.title)+'</h1><p class="sub">'+esc(p.description||'Collaborative creative work')+' · '+esc(p.visibility)+'</p><div class="piece-toolbar">'+(edit?'<button class="btn sm" data-act="pieceAddWriting">＋ Writing</button><button class="btn sm ghost" data-act="pieceUploadKind" data-id="photo">＋ Photo</button><button class="btn sm ghost" data-act="pieceUploadKind" data-id="video">＋ Video</button><button class="btn sm ghost" data-act="pieceUploadKind" data-id="short">＋ Short</button><button class="btn sm ghost" data-act="pieceUploadKind" data-id="illustration">＋ Illustration</button><button class="btn sm ghost" data-act="pieceUploadKind" data-id="audio">＋ Audio</button><button class="btn sm ghost" data-act="pieceSaveVersion">Save version</button>':'')+'<button class="btn sm ghost" data-act="pieceVersions">Version history</button>'+(edit&&p.allow_continue?'<button class="btn sm ghost" data-act="pieceContinue">Continue</button>':'')+(edit&&p.allow_remix?'<button class="btn sm ghost" data-act="pieceRemix">Remix</button>':'')+'</div><div class="piece-branches">'+branches+'</div><p class="sub" id="piece-save-status">Autosave is on for writing contributions.</p>'+(items||'<div class="empty">Add the first contribution to this branch.</div>')+'<div class="card pcard mt"><h3 class="sec">Contributors & attribution</h3><p class="sub">Project owner · '+esc(PPL.find(q=>q.id===p.owner_id)?.h||String(p.owner_id).slice(0,8))+'</p>'+people+(owner?'<div class="piece-invite"><input id="piece-invite-name" placeholder="Invite by username"><select id="piece-invite-role" aria-label="Contributor permission"><option value="editor">Editor</option><option value="viewer">Viewer</option></select><button class="btn sm" data-act="pieceInvite">Invite</button></div>':'')+'</div>'+(owner?'<div class="card pcard mt"><h3 class="sec">Project controls</h3><label>Visibility <select id="piece-vis"><option value="private" '+(p.visibility==='private'?'selected':'')+'>Private</option><option value="unlisted" '+(p.visibility==='unlisted'?'selected':'')+'>Unlisted</option><option value="public" '+(p.visibility==='public'?'selected':'')+'>Public</option></select></label> <label>Contribution <select id="piece-mode"><option value="both" '+(p.contribution_mode==='both'?'selected':'')+'>Continue & Remix</option><option value="continue" '+(p.contribution_mode==='continue'?'selected':'')+'>Continue only</option><option value="remix" '+(p.contribution_mode==='remix'?'selected':'')+'>Remix only</option></select></label> <button class="btn sm" data-act="pieceSettings">Save</button></div>':'')+'<div id="piece-version-list" class="card pcard mt" hidden></div><input id="piece-file" type="file" accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,audio/mpeg,audio/mp4,audio/wav" hidden></section>';
}
async function pieceCreate(){
 const title=$('#piece-title').value.trim(),description=$('#piece-description').value.trim(),formats=[...document.querySelectorAll('[name=piece-format]:checked')].map(x=>x.value),visibility=$('#piece-new-vis').value,mode=$('#piece-new-mode').value,e=$('#piece-create-error');
 if(title.length<3){e.textContent='Enter a title of at least 3 characters.';return}if(!formats.length){e.textContent='Choose at least one format.';return}
 try{const rows=await pieceReq('creative_projects','POST',{owner_id:VANTOQE_SESSION.user.id,title,description,formats,visibility,contribution_mode:mode,allow_continue:mode!=='remix',allow_remix:mode!=='continue',status:'active'});const p=rows?.[0];if(!p)throw new Error('Project creation failed.');
 const b=await pieceReq('creative_project_branches','POST',{project_id:p.id,branch_type:'original',title:'Original',created_by:VANTOQE_SESSION.user.id});if(!b?.[0])throw new Error('Could not create the first branch.');
 await pieceReq('creative_project_versions','POST',{project_id:p.id,branch_id:b[0].id,version_number:1,snapshot:[],created_by:VANTOQE_SESSION.user.id});closeModal();await pieceLoad();await pieceOpen(p.id);go({name:'pieceStudio',id:p.id},true);
 }catch(err){e.textContent=err.message||'Could not create the piece.'}
}
async function pieceAdd(type){
 const p=S.pieceCurrent,rows=await pieceReq('creative_project_items','POST',{project_id:p.id,branch_id:S.pieceBranch,contributor_id:VANTOQE_SESSION.user.id,item_type:type,title:type==='writing'?'Writing contribution':type+' contribution',content:type==='writing'?{text:''}:{filter:'none',rotation:0},sort_order:(p._items||[]).length});
 if(!rows?.[0])throw new Error('Could not add contribution.');await pieceOpen(p.id);render();
}
async function pieceUploadFile(file){
 if(!file)return;const p=S.pieceCurrent;if(file.size>100*1024*1024)throw new Error('Maximum upload size is 100 MB.');
 const type=S.pieceUploadType||(file.type.startsWith('video/')?'video':file.type.startsWith('audio/')?'audio':'photo');S.pieceUploadType=null;const token=await ensureVantoqeSession(),path=p.id+'/'+Date.now()+'_'+file.name.replace(/[^a-zA-Z0-9._-]/g,'_');
 const r=await fetch(VANTOQE_SUPABASE_URL+'/storage/v1/object/piece-assets/'+path.split('/').map(encodeURIComponent).join('/'),{method:'POST',headers:{apikey:VANTOQE_STORAGE_KEY,Authorization:'Bearer '+token,'Content-Type':file.type,'x-upsert':'false'},body:file});
 if(!r.ok){const d=await r.json().catch(()=>({}));throw new Error(d.message||'Upload failed.')}
 await pieceReq('creative_project_items','POST',{project_id:p.id,branch_id:S.pieceBranch,contributor_id:VANTOQE_SESSION.user.id,item_type:type,title:file.name,storage_path:path,content:{filter:'none',rotation:0},sort_order:(p._items||[]).length});await pieceOpen(p.id);render();
}
async function pieceSaveText(id,text){
 const item=S.pieceCurrent?._items?.find(x=>x.id===id);if(!item)return;item.content={...(item.content||{}),text};
 try{await pieceReq('creative_project_items?id=eq.'+id,'PATCH',{content:item.content,updated_at:new Date().toISOString()});const n=$('#piece-save-status');if(n)n.textContent='Saved'}catch(e){const n=$('#piece-save-status');if(n)n.textContent='Autosave failed. Check your connection.'}
}
async function pieceSaveVersion(){
 const p=S.pieceCurrent,branch=S.pieceBranch,vs=await pieceReq('creative_project_versions?branch_id=eq.'+branch+'&select=version_number&order=version_number.desc&limit=1'),num=(vs?.[0]?.version_number||0)+1;
 const snapshot=(p._items||[]).map(x=>({item_type:x.item_type,title:x.title,content:x.content||{},storage_path:x.storage_path||null,sort_order:x.sort_order}));
 await pieceReq('creative_project_versions','POST',{project_id:p.id,branch_id:branch,version_number:num,snapshot,created_by:VANTOQE_SESSION.user.id});toast('Version '+num+' saved');
}
async function pieceVersions(){
 const rows=await pieceReq('creative_project_versions?branch_id=eq.'+S.pieceBranch+'&select=id,version_number,created_at,snapshot&order=version_number.desc&limit=30');S.pieceVersions=rows||[];const box=$('#piece-version-list');box.hidden=false;box.innerHTML='<h3 class="sec">Version history</h3>'+S.pieceVersions.map(x=>'<div class="row between mt"><span class="sub">Version '+x.version_number+' · '+new Date(x.created_at).toLocaleString()+'</span><button class="btn sm ghost" data-act="pieceRestore" data-id="'+x.id+'">Restore</button></div>').join('')||'<p class="sub">No versions yet.</p>';
}
async function pieceRestore(id){
 const v=S.pieceVersions.find(x=>x.id===id),p=S.pieceCurrent;if(!v)return;if(!confirm('Restore this version to the current branch?'))return;
 await pieceReq('creative_project_items?branch_id=eq.'+S.pieceBranch,'DELETE');const rows=(v.snapshot||[]).map((x,i)=>({project_id:p.id,branch_id:S.pieceBranch,contributor_id:VANTOQE_SESSION.user.id,item_type:x.item_type,title:x.title,content:x.content||{},storage_path:x.storage_path,sort_order:i}));
 if(rows.length)await pieceReq('creative_project_items','POST',rows);await pieceOpen(p.id);render();toast('Version restored');
}
async function pieceRemix(){
 const p=S.pieceCurrent,title=prompt('Name your Remix branch','Remix by '+ME.h);if(!title?.trim())return;const b=await pieceReq('creative_project_branches','POST',{project_id:p.id,parent_branch_id:S.pieceBranch,branch_type:'remix',title:title.trim().slice(0,80),created_by:VANTOQE_SESSION.user.id}),branch=b?.[0];if(!branch)throw new Error('Could not create remix branch.');
 const rows=(p._items||[]).map((x,i)=>({project_id:p.id,branch_id:branch.id,contributor_id:VANTOQE_SESSION.user.id,item_type:x.item_type,title:x.title,content:{...(x.content||{}),source_contributor_id:x.contributor_id,remixed_from_item:x.id},storage_path:x.storage_path,sort_order:i}));if(rows.length)await pieceReq('creative_project_items','POST',rows);S.pieceBranch=branch.id;await pieceOpen(p.id);render();toast('Remix created. Original branch preserved.');
}
async function pieceInvite(){
 const p=S.pieceCurrent,u=$('#piece-invite-name').value.trim().replace(/^@/,'').toLowerCase(),rows=await pieceReq('profiles?username=eq.'+encodeURIComponent(u)+'&select=id&limit=1');if(!rows?.length)throw new Error('Creator not found.');
 await pieceReq('creative_project_contributors','POST',{project_id:p.id,user_id:rows[0].id,invited_by:VANTOQE_SESSION.user.id,role:($('#piece-invite-role')?.value||'editor'),status:'invited'});await pieceOpen(p.id);render();toast('Invitation sent');
}

/* shared posts: one post that everyone adds to */
const SH_COLORS=['#FFFFFF','#2A2142','#E1503A','#F5CB5C','#3E7FD0','#6CC4A1'];
const SH_EMOJI=['🌅','✨','❤️','🔥','🌿','🥁','🎶','📷','🖌️','👏','🌍','⭐'];
const SH_FILTERS={Warm:'sepia(.35) saturate(1.3) hue-rotate(-10deg)',Cool:'saturate(1.1) hue-rotate(15deg) brightness(1.03)',Mono:'grayscale(1) contrast(1.1)',Vivid:'saturate(1.6) contrast(1.08)',Fade:'contrast(.85) brightness(1.1) saturate(.8)',Soft:'blur(.6px) brightness(1.05)'};
const SHD=id=>S.shared.find(x=>x.id===id);
const shPeople=x=>[...new Set([x.by,...x.layers.map(l=>l.by)])];
const shFilter=x=>x.layers.filter(l=>l.type==='filter').map(l=>SH_FILTERS[l.name]).filter(Boolean).join(' ');
const shPt=(st,e)=>{const r=st.getBoundingClientRect();return [Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100)),Math.max(0,Math.min(125,(e.clientY-r.top)/r.height*125))]};
function shMedia(m){
  if(m.type==='video')return `<video class="shv" loop muted playsinline preload="metadata">${m.clip?`<source src="${CLIPS[m.clip].mp4}" type="video/mp4"><source src="${CLIPS[m.clip].webm}" type="video/webm">`:`<source src="${m.src}" type="${esc(m.vtype||'video/mp4')}">`}</video>`;
  return m.img?`<img src="${m.img}" alt="">`:art(m.art);
}
function shLayerSVG(l){
  if(l.type==='text')return `<text x="${l.x}" y="${l.y}" text-anchor="middle" font-size="${l.size}" font-weight="700" font-family="DM Sans,system-ui,sans-serif" fill="${l.color}" stroke="${l.color==='#FFFFFF'?'rgba(0,0,0,.5)':'rgba(255,255,255,.6)'}" stroke-width=".5" paint-order="stroke">${esc(l.text)}</text>`;
  if(l.type==='sticker')return `<text x="${l.x}" y="${l.y}" text-anchor="middle" dominant-baseline="central" font-size="${l.size}">${l.emoji}</text>`;
  if(l.type==='draw')return l.strokes.map(s=>`<polyline points="${s.pts}" fill="none" stroke="${s.color}" stroke-width="${s.w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  return '';
}
function shPending(){
  const g=$('#shpend'),sh=S.sh,st=$('.sstage');if(!g||!st)return;
  const x=SHD(st.dataset.id);if(!x)return;let out='';
  if(sh&&sh.id===x.id){
    if(sh.mode==='draw')[...sh.strokes,...(sh.cur?[sh.cur]:[])].forEach(s=>{out+=`<polyline points="${s.pts.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')}" fill="none" stroke="${s.color}" stroke-width="${s.w}" stroke-linecap="round" stroke-linejoin="round"/>`});
    else if(sh.mode==='text'){const q=sh.pos||[50,62];if(sh.text)out=shLayerSVG({type:'text',x:q[0],y:q[1],size:sh.size,color:sh.color,text:sh.text})}
    else if(sh.mode==='sticker'){const q=sh.pos||[50,62];out=shLayerSVG({type:'sticker',x:q[0],y:q[1],size:sh.size*2.2,emoji:sh.emoji})}
  }
  g.innerHTML=out;
  const b=st.querySelector('.shbase');if(b)b.style.filter=(shFilter(x)+' '+(sh&&sh.id===x.id&&sh.mode==='filter'&&sh.filter?SH_FILTERS[sh.filter]:'')).trim();
}
function modPanel(k,p){
  if(!isOwner(k,p))return '';
  const b=p.blocked||[];
  return `<h2 class="sec mt2" style="font-size:22px">Restricted people</h2><div class="mt">${b.length?b.map(q=>`<div class="card pcard row between" style="margin:8px 0;padding:12px 14px;gap:8px">${uChip(q)}<button class="btn sm ghost" data-act="unrestrict" data-k="${k}" data-id="${p.id}" data-h="${esc(q)}">Allow again</button></div>`).join(''):'<p class="sub">Nobody is restricted.</p>'}</div><button class="btn ghost block mt" data-act="restrictPick" data-k="${k}" data-id="${p.id}">${ic('x',18)}Restrict someone</button>`;
}
function sharedCard(x){
  const m=x.media,prev=m.type==='video'?(m.clip?`<img src="${CLIPS[m.clip].poster}" alt="">`:`<video src="${m.src}#t=0.1" muted playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover"></video>`):shMedia(m);
  const me=!!S.activeId&&shPeople(x).includes(ME.h);
  return `<button class="card ch" data-act="openShared" data-id="${x.id}"><span class="cv">${prev}</span><span><span class="row wrap" style="gap:6px"><span class="pill ${x.done?'peach':'mint'}">${x.done?'Finished':'Open to add'}</span>${me?'<span class="pill gold">You’re in</span>':''}</span><h3>${esc(x.title)}</h3><span class="sub">${x.layers.length} ${x.layers.length===1?'addition':'additions'} · ${shPeople(x).slice(0,3).map(q=>'@'+q).join(', ')}</span></span></button>`;
}
function sharedSections(){
  const a=S.shared.filter(x=>!x.done),f=S.shared.filter(x=>x.done);
  return `${a.length?`<h2 class="sec mt2">Shared posts</h2>${a.map(sharedCard).join('')}`:''}${f.length?`<h2 class="sec mt2">Finished shared posts</h2>${f.map(sharedCard).join('')}`:''}`;
}
function profileShared(q){const l=S.shared.filter(x=>shPeople(x).includes(q.h));return l.length?`<h2 class="sec mt2">Shared posts</h2><div class="mt">${l.map(sharedCard).join('')}</div>`:''}
function layerLabel(l){return l.type==='text'?`Text: “${l.text}”`:l.type==='sticker'?`Sticker ${l.emoji}`:l.type==='draw'?'Drawing':`Look: ${l.name}`}
function shPanel(x,sh){
  if(!sh||!sh.mode)return '';
  const sw=SH_COLORS.map(c=>`<button class="swatch ${sh.color===c?'on':''}" style="background:${c}" data-act="shColor" data-c="${c}" aria-label="Colour ${c}"></button>`).join('');
  const seg=(items,cur,act)=>`<div class="seg" role="group">${items.map(i=>`<button data-act="${act}" data-v="${i[1]}" aria-pressed="${cur===i[1]}">${i[0]}</button>`).join('')}</div>`;
  let body='';
  if(sh.mode==='draw')body=`<div class="row wrap" style="gap:8px">${sw}</div>${seg([['Thin',.8],['Medium',1.6],['Bold',3]],sh.w,'shWidth')}<div class="row" style="gap:8px"><button class="btn sm ghost" data-act="shUndo">Undo</button><span class="sub">${sh.strokes.length} ${sh.strokes.length===1?'stroke':'strokes'}</span></div>`;
  else if(sh.mode==='text')body=`<div class="field"><input id="sh-text" maxlength="40" placeholder="Type your words" value="${esc(sh.text)}" aria-label="Your words"></div><div class="row wrap" style="gap:8px">${sw}</div>${seg([['S',5],['M',7],['L',10]],sh.size,'shSize')}<p class="sub">Tap the picture to place it.</p>`;
  else if(sh.mode==='sticker')body=`<div class="row wrap" style="gap:8px">${SH_EMOJI.map(e=>`<button class="emo ${sh.emoji===e?'on':''}" data-act="shEmoji" data-e="${e}" aria-label="Sticker ${e}">${e}</button>`).join('')}</div>${seg([['S',5],['M',7],['L',10]],sh.size,'shSize')}<p class="sub">Tap the picture to place it.</p>`;
  else body=`<div class="row wrap" style="gap:8px">${Object.keys(SH_FILTERS).map(n=>`<button class="chip" data-act="shPickFilter" data-n="${n}" aria-pressed="${sh.filter===n}">${n}</button>`).join('')}</div>`;
  return `<div class="card pcard mt" style="margin-bottom:0"><div class="gap" style="gap:14px">${body}<div class="row" style="gap:8px"><button class="btn" data-act="shCommit" style="flex:1">Add to the post</button><button class="btn ghost" data-act="shCancel">Cancel</button></div></div></div>`;
}
function vShared(id){
  const x=SHD(id);if(!x)return '';
  const own=!!S.activeId&&x.by===ME.h,sh=S.sh&&S.sh.id===id?S.sh:null,edit=!!sh&&!x.done&&sh.mode&&sh.mode!=='filter';
  const tools=[['text','Text','comment'],['draw','Draw','pencil'],['sticker','Sticker','star'],['filter','Look','image']];
  const layers=x.layers.map(l=>{const mine=!!S.activeId&&l.by===ME.h&&!x.done,own2=own&&!mine;return `<div class="card pcard row between wrap" style="margin:8px 0;padding:12px 14px;gap:8px" data-lp="layer" data-id="${l.id}" data-pid="${x.id}" data-copy="${esc(l.text||'')}"${mine?' data-lp-own="1"':''}${own2?' data-lp-mod="1"':''}${(mine||own)&&l.type==='text'?' data-lp-edit="1"':''} data-by="${esc(l.by)}"><span style="min-width:0"><b>${esc(layerLabel(l))}</b><br><span class="sub">${esc(l.at||'')}${l.editedBy?' · edited by owner':''}</span></span>${uChip(l.by)}</div>`}).join('');
  return `<button class="back" data-act="back">${ic('back',20)}Back</button>
  <div class="row wrap mt" style="gap:8px"><span class="pill ${x.done?'peach':'mint'}">${x.done?'Finished':'Open to add'}</span><span class="pill lav">Shared post</span></div>
  <h1 class="h1" style="margin-top:12px" data-lp="shared" data-id="${x.id}" data-copy="${esc(x.title)}"${own?' data-lp-own="1" data-lp-edit="1"':''}${x.done?' data-lp-done="1"':''}>${esc(x.title)}</h1>
  ${x.note?`<p style="font-size:18px;margin-bottom:12px">${esc(x.note)}</p>`:''}
  <div class="row wrap" style="gap:8px"><span class="mono sub">Started by</span>${uChip(x.by)}</div>
  <div class="sstage${edit?' editing':''}" data-id="${x.id}"><div class="shbase" style="${shFilter(x)?`filter:${shFilter(x)}`:''}">${shMedia(x.media)}</div><svg class="sov" viewBox="0 0 100 125" preserveAspectRatio="none" aria-hidden="true">${x.layers.map(shLayerSVG).join('')}<g id="shpend"></g></svg></div>
  ${x.media.type==='video'?`<button class="btn ghost sm mt" data-act="shPlay">${ic('play',16)}Play or pause</button>`:''}
  ${x.done?'':isBlocked(x)?`<div class="banner mt">${ic('x',20)}The person who started this post has restricted you from adding.</div>`:`<div class="seg mt" role="group" aria-label="Add to this post">${tools.map(t=>`<button data-act="shMode" data-id="${x.id}" data-m="${t[0]}" aria-pressed="${!!sh&&sh.mode===t[0]}">${t[1]}</button>`).join('')}</div>`}
  ${shPanel(x,sh)}
  <h2 class="sec mt2">Additions</h2>
  <div class="mt">${layers||'<p class="sub">Nothing added yet.</p>'}</div>
  <h2 class="sec mt2">Credits</h2>
  <div class="row wrap mt" style="gap:8px">${shPeople(x).map(q=>uChip(q)).join('')}</div>
  ${modPanel('shared',x)}
  <button class="btn ghost block mt" data-act="shShare" data-id="${x.id}">${ic('share',18)}Share this post</button>`;
}
/* collab projects */
const ROLES={Photographer:{type:'image',icon:'camera',credit:'Photography',hint:'Add a photograph that fits the idea.'},Illustrator:{type:'image',icon:'pencil',credit:'Illustration',hint:'Add an illustration or drawing.'},Writer:{type:'text',icon:'book',credit:'Words',hint:'Write a short piece to go with it.'},Musician:{type:'audio',icon:'music',credit:'Music',hint:'Add an original soundtrack.'},Designer:{type:'image',icon:'shapes',credit:'Design',hint:'Add a design: a poster, pattern or lettering.'}};
const PJ=id=>S.projects.find(x=>x.id===id);
const TYPEICON={image:'image',text:'book',audio:'music',video:'play'};
const TYPEHINT={image:'Add an image for this role.',text:'Write your part.',audio:'Add an audio file.',video:'Add a short video.'};
const RD=r=>ROLES[r.role]||{type:r.type||'image',icon:TYPEICON[r.type||'image'],credit:r.role,hint:TYPEHINT[r.type||'image']};
const pjDone=x=>x.roles.every(r=>r.by);
const pjFilled=x=>x.roles.filter(r=>r.by).length;
const pjPeople=x=>[...new Set(x.roles.filter(r=>r.by).map(r=>r.by))];
const pjMine=x=>!!S.activeId&&x.roles.some(r=>r.by===ME.h);
function contribBody(r){
  const c=r.c,t=RD(r).type;
  if(t==='text')return `<div class="textcard" style="background:var(--plum);color:#F6F1EA;height:auto;min-height:140px;border-radius:20px;font-size:21px">${esc(c.text)}</div>`;
  if(t==='audio')return `<div class="audiocard"><span class="svc2">${ic('music',24)}</span><div style="flex:1;min-width:0"><b>${esc(c.title||'Soundtrack')}</b><audio controls preload="none" src="${c.src}"></audio></div></div>`;
  if(t==='video')return `<video controls playsinline preload="metadata" src="${c.src}" style="width:100%;max-height:420px;border-radius:20px;background:#000"></video>${c.title?`<p class="sub" style="margin-top:8px">${esc(c.title)}</p>`:''}`;
  return `<div class="media" style="aspect-ratio:4/3;border-radius:20px">${c.img?`<img src="${c.img}" alt="${esc(c.note||r.role)}">`:art(c.art,c.note||r.role)}</div>${c.note?`<p class="sub" style="margin-top:8px">${esc(c.note)}</p>`:''}`;
}
function pjPill(x){return pjDone(x)?'<span class="pill peach">Finished</span>':`<span class="pill mint">${x.roles.length-pjFilled(x)} open</span>`}
function projectCard(x){
  const f=x.roles.find(r=>r.by&&RD(r).type==='image'),prev=f?(f.c.img?`<img src="${f.c.img}" alt="">`:art(f.c.art)):`<div class="textcard" style="background:var(--plum);color:#F6F1EA;font-size:15px;padding:12px">${esc(x.title)}</div>`;
  const open=x.roles.filter(r=>!r.by).map(r=>r.role);
  return `<button class="card ch" data-act="openProject" data-id="${x.id}"><span class="cv">${prev}</span><span><span class="row wrap" style="gap:6px">${pjPill(x)}${pjMine(x)?'<span class="pill gold">You’re in</span>':''}</span><h3>${esc(x.title)}</h3><span class="sub">${pjDone(x)?pjPeople(x).slice(0,3).map(q=>'@'+q).join(', '):'Needs '+open.join(', ')}</span></span></button>`;
}
function projectSections(){
  const act=S.projects.filter(x=>!pjDone(x)),fin=S.projects.filter(pjDone);
  return `${act.length?`<h2 class="sec mt2">Collab projects</h2>${act.map(projectCard).join('')}`:''}${fin.length?`<h2 class="sec mt2">Finished projects</h2>${fin.map(projectCard).join('')}`:''}`;
}
function profileProjects(q){const l=S.projects.filter(x=>x.roles.some(r=>r.by===q.h));return l.length?`<h2 class="sec mt2">Collab projects</h2><div class="mt">${l.map(projectCard).join('')}</div>`:''}
function vProject(id){
  const x=PJ(id);if(!x)return '';
  const done=pjDone(x),n=pjFilled(x),mine=pjMine(x),isO=isOwner('project',x);
  const roles=x.roles.map(r=>{
    const R=RD(r);
    if(r.by){const own=S.activeId&&r.by===ME.h&&!done;
      return `<div class="card pcard" style="margin:12px 0;padding:16px" data-lp="role" data-id="${x.id}" data-r="${r.id}" data-copy="${esc((r.c&&(r.c.text||r.c.note||r.c.title))||'')}"${own?' data-lp-own="1" data-lp-del="1"':isO?' data-lp-mod="1" data-by="'+esc(r.by)+'"':''}${own||isO?' data-lp-edit="1"':''}><div class="row between wrap" style="gap:8px"><span class="pill lav">${ic(R.icon,14)}${esc(r.role)}</span>${uChip(r.by)}</div><div class="mt">${contribBody(r)}</div>${r.c&&r.c.editedBy?'<p class="sub mt">Edited by the project owner</p>':''}</div>`}
    return `<div class="card pcard" style="margin:12px 0;padding:16px;border-style:dashed"><div class="row between wrap" style="gap:8px"><span class="pill lav">${ic(R.icon,14)}${esc(r.role)}</span><span class="sub">Open</span></div><p class="sub mt">${R.hint}</p><button class="btn sm mt" data-act="takeRole" data-id="${x.id}" data-r="${r.id}" ${mine||isBlocked(x)?'disabled':''}>Take this role</button></div>`;
  }).join('');
  const credits=done?`<h2 class="sec mt2">Credits</h2><div class="card pcard mt" style="margin:0;padding:6px 16px">${x.roles.map(r=>`<div class="row between wrap" style="padding:10px 0;gap:8px"><span class="mono sub">${RD(r).credit}</span>${uChip(r.by)}</div>`).join('')}</div><button class="btn ghost block mt" data-act="shareProject" data-id="${x.id}">${ic('share',18)}Share this project</button>`:'';
  return `<button class="back" data-act="back">${ic('back',20)}Back</button>
  <div class="row wrap mt" style="gap:8px">${pjPill(x)}<span class="pill lav">Collab project</span></div>
  <h1 class="h1" style="margin-top:12px" data-lp="project" data-id="${x.id}" data-copy="${esc(x.title+'. '+x.brief)}"${isO?' data-lp-own="1" data-lp-edit="1"':''}${isO&&!done?' data-lp-del="1"':''}>${esc(x.title)}</h1>
  <p style="font-size:18px;margin-bottom:12px">${esc(x.brief)}</p>
  <div class="row wrap" style="gap:8px;margin-bottom:10px"><span class="mono sub">Started by</span>${uChip(x.by)}</div>
  <div class="dots" aria-label="${n} of ${x.roles.length} roles filled">${x.roles.map((r,i)=>`<i class="${r.by?'on':''}"></i>`).join('')}</div>
  <p class="sub">${n} of ${x.roles.length} roles filled</p>
  ${mine&&!done?`<div class="banner mt">${ic('users',20)}You’re in this project</div>`:''}${isBlocked(x)&&!done?`<div class="banner mt">${ic('x',20)}The person who started this project has restricted you from adding.</div>`:''}
  <div class="mt">${roles}</div>${credits}${modPanel('project',x)}
`;
}
function turnBody(t,kind){
  if(kind==='words')return `<p class="tw">${esc(t.text)}</p>`;
  return `<div class="media" style="aspect-ratio:4/3;border-radius:20px">${t.img?`<img src="${t.img}" alt="${esc(t.note||'Turn')}">`:art(t.art,t.note||'Turn')}</div>${t.note?`<p class="sub" style="margin-top:8px">${esc(t.note)}</p>`:''}`;
}
const uChip=h=>{const q=person(h);return `<button class="uchip" data-act="creator" data-id="${h}">${q?avatar(q,28):''}<span><span class="at">@</span>${esc(h)}</span></button>`};
function vRelay(id){
  const r=RL(id);if(!r)return '';
  const w=r.kind==='words',n=r.turns.length,isO=isOwner('relay',r);
  let cta='';
  if(!r.done){
    if(S.activeId&&isBlocked(r))cta=`<div class="banner">${ic('x',20)}The person who started this piece has restricted you from adding.</div>`;
    else if(canAdd(r)||!S.activeId)cta=`<button class="btn lift block" data-act="addTurn" data-id="${r.id}">Add your turn</button>`;
    else if(lastTurn(r).by===ME.h)cta=`<div class="banner">${ic('users',20)}Waiting for the next creator</div>`;
    else if(r.passTo)cta=`<div class="banner">${ic('users',20)}Waiting for @${esc(r.passTo)}</div>`;
  }
  const fin=r.done?`<h2 class="sec mt2">The finished piece</h2>${w?`<div class="plum mt" style="padding:28px"><p class="finished">${r.turns.map(t=>esc(t.text)).join('<br>')}</p></div>`:`<div class="grid2 mt">${r.turns.map(t=>`<div class="work"><span class="wmd">${t.img?`<img src="${t.img}" alt="">`:art(t.art,t.note)}</span></div>`).join('')}</div>`}
   <div class="row wrap mt" style="gap:8px">${authors(r).map(uChip).join('')}</div><button class="btn ghost block mt" data-act="shareRelay" data-id="${r.id}">${ic('share',18)}Share this piece</button>`:'';
  const chain=r.turns.map((t,i)=>{
    const own=!!S.activeId&&t.by===ME.h,sg=t.sugg||[],mySg=!!S.activeId&&sg.some(q=>q.by===ME.h);
    const sgUI=own&&sg.length?`<div class="mt">${sg.map(q=>`<div class="card pcard" style="margin:8px 0 0;padding:12px 14px;background:var(--gold-soft)"><span class="mono sub">Suggested edit from</span> ${uChip(q.by)}${q.text?`<p style="margin-top:8px;font-family:var(--serif);font-size:19px;line-height:1.25">${esc(q.text)}</p>`:''}${q.note?`<p class="sub" style="margin-top:6px">${esc(q.note)}</p>`:''}<div class="row mt" style="gap:8px">${q.text?`<button class="btn sm" data-act="applySugg" data-id="${t.id}" data-pid="${r.id}" data-s="${q.id}">Apply this edit</button>`:''}<button class="btn sm ghost" data-act="dismissSugg" data-id="${t.id}" data-pid="${r.id}" data-s="${q.id}">${q.text?'Dismiss':'Done'}</button></div></div>`).join('')}</div>`:'';
    return `<div class="turn"><span>${avatar(person(t.by)||{h:t.by,n:t.by},44)}</span><div class="card pcard" style="margin:0;padding:16px" data-lp="turn" data-id="${t.id}" data-pid="${r.id}" data-copy="${esc(t.text||'')}"${own?' data-lp-own="1" data-lp-edit="1" data-lp-del="1"':isO?' data-lp-mod="1" data-by="'+esc(t.by)+'"':' data-lp-sugg="1"'}${mySg?' data-lp-mysugg="1"':''}><div class="row between wrap" style="gap:6px">${uChip(t.by)}<span class="mono sub">Turn ${i+1} · ${esc(t.at)}${t.editedBy&&t.editedBy!==t.by?' · edited by owner':t.edited?' · edited':''}</span></div><div class="mt">${turnBody(t,r.kind)}</div>${mySg?'<span class="pill gold mt">Your suggestion is waiting</span>':''}${sgUI}</div></div>`}).join('')
   +(r.done?'':`<div class="turn"><span class="av" style="width:44px;height:44px;background:var(--seg);color:var(--mut);font-weight:700">?</span><div class="slot">Turn ${n+1} of ${r.max} · ${r.passTo?'passed to @'+esc(r.passTo):'open to anyone'}</div></div>`);
  return `<button class="back" data-act="back">${ic('back',20)}Back</button>
  <div class="row wrap mt" style="gap:8px">${relayPill(r)}<span class="pill lav">${w?'Words':'Images'}</span></div>
  <h1 class="h1" style="margin-top:12px" data-lp="relay" data-id="${r.id}" data-copy="${esc(r.title)}"${isO?' data-lp-own="1" data-lp-edit="1"':''}>${esc(r.title)}</h1>
  <div class="dots" aria-label="${n} of ${r.max} turns done">${Array.from({length:r.max},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</div>
  <p class="sub">${n} of ${r.max} turns</p>
  <div class="mt">${cta}</div>${fin}
  <h2 class="sec mt2" style="font-size:22px">The chain</h2><div class="mt">${chain}</div>${modPanel('relay',r)}`;
}
/* long-press menu */
const LPT={relay:'Piece',layer:'Addition',shared:'Shared post',post:'Post',comment:'Comment',msg:'Message',entry:'Entry',turn:'Turn',role:'Your part',project:'Project',call:'Call',note:'Notification',invite:'Request',collab:'Collaboration',work:'Work',short:'Short',scomment:'Comment'};
function lpOptions(d){
  const O=[],own=!!d.lpOwn,copy=d.copy||'';
  const add=(l,i,a,dd,danger)=>O.push({l,i,a,d:dd||{},danger});
  const cp=()=>{if(copy)add('Copy text','copy','lpCopy',{t:copy})};
  switch(d.lp){
   case 'post':add(S.saved.has(d.id)?'Unsave':'Save','bookmark','save',{id:d.id});add('Share','share','sharePost',{id:d.id});cp();if(own){add('Edit','pencil','editPost',{id:d.id});add('Delete','trash','askDel',{kind:'post',id:d.id},1)}break;
   case 'comment':cp();if(own){add('Edit','pencil','editComment',{id:d.id,pid:d.pid});add('Delete','trash','askDel',{kind:'comment',id:d.id,pid:d.pid},1)}break;
   case 'msg':cp();if(own){add('Edit','pencil','msgMenu',{id:d.id,h:d.h});add('Delete','trash','askDel',{kind:'message',id:d.id,pid:d.h},1)}break;
   case 'entry':cp();if(d.lpEdit)add('Edit entry','pencil','join',{id:d.ch});if(d.lpDel)add('Delete','trash','askDel',{kind:'entry',id:d.id},1);break;
   case 'turn':cp();if(d.lpEdit)add('Edit my turn','pencil','editTurn',{id:d.id,pid:d.pid});if(d.lpSugg&&!d.lpMysugg)add('Suggest an edit','pencil','suggestEdit',{id:d.id,pid:d.pid});if(d.lpMysugg)add('Withdraw my suggestion','trash','withdrawSugg',{id:d.id,pid:d.pid},1);if(d.lpDel)add('Delete my turn','trash','askDel',{kind:'turn',id:d.id,pid:d.pid},1);if(d.lpMod){add('Edit their turn','pencil','editTurn',{id:d.id,pid:d.pid});add('Delete their turn','trash','askDel',{kind:'turn',id:d.id,pid:d.pid},1);if(d.by)add('Restrict @'+d.by+' from adding','x','restrictAdd',{k:'relay',id:d.pid,h:d.by},1)}break;
   case 'role':cp();if(d.lpEdit)add(own?'Edit my part':'Edit their part','pencil','editRole',{id:d.id,r:d.r});if(d.lpDel)add('Remove my part','trash','askRole',{id:d.id,r:d.r},1);else if(d.lpMod){add('Remove their part','trash','askRole',{id:d.id,r:d.r},1);if(d.by)add('Restrict @'+d.by+' from adding','x','restrictAdd',{k:'project',id:d.id,h:d.by},1)}break;
   case 'layer':cp();if(d.lpEdit)add(own?'Edit text':'Edit their text','pencil','shEditLayer',{id:d.id,pid:d.pid});if(own)add('Delete my addition','trash','shDelLayer',{id:d.id,pid:d.pid},1);else if(d.lpMod){add('Delete their addition','trash','shDelLayer',{id:d.id,pid:d.pid},1);if(d.by)add('Restrict @'+d.by+' from adding','x','restrictAdd',{k:'shared',id:d.pid,h:d.by},1)}break;
   case 'relay':add('Share','share','shareRelay',{id:d.id});cp();if(d.lpEdit){add('Edit details','pencil','editPiece',{k:'relay',id:d.id});add('Restrict someone','x','restrictPick',{k:'relay',id:d.id})}break;
   case 'shared':add('Share','share','shShare',{id:d.id});cp();if(d.lpEdit){add('Edit details','pencil','editPiece',{k:'shared',id:d.id});add('Restrict someone','x','restrictPick',{k:'shared',id:d.id});add(d.lpDone?'Reopen for edits':'Mark as finished','star','shToggleDone',{id:d.id})}if(own)add('Delete post','trash','shDelPost',{id:d.id},1);break;
   case 'project':add('Share','share','shareProject',{id:d.id});cp();if(d.lpEdit){add('Edit details','pencil','editPiece',{k:'project',id:d.id});add('Restrict someone','x','restrictPick',{k:'project',id:d.id})}if(d.lpDel)add('Delete project','trash','askProject',{id:d.id},1);break;
   case 'call':cp();if(d.lpDel)add('Delete','trash','askDel',{kind:'call',id:d.id},1);if(d.lpReq)add('Withdraw request','trash','askDel',{kind:'request',id:d.id},1);break;
   case 'note':cp();add('Delete','trash','askDel',{kind:'note',id:d.id},1);break;
   case 'invite':add('Withdraw request','trash','withdrawInvite',{id:d.id},1);break;
   case 'collab':add('Remove collaboration','trash','askDel',{kind:'collab',id:d.id},1);break;
   case 'work':{const w=S.posts.find(x=>x.id===d.id);if(!w)break;add(S.saved.has(d.id)?'Unsave':'Save','bookmark','save',{id:d.id});add('Share','share','sharePost',{id:d.id});cp();if(own){add(w.feat?'Unfeature':'Feature','star','featureWork',{id:d.id});add('Edit','pencil','editPost',{id:d.id});add('Delete','trash','askDel',{kind:'post',id:d.id},1)}break}
   case 'short':add(S.saved.has(d.id)?'Unsave':'Save','bookmark','svSave',{id:d.id});add('Share','share','svShare',{id:d.id});cp();if(own)add('Delete','trash','svDelete',{id:d.id},1);break;
   case 'scomment':cp();if(own){add('Edit','pencil','svEditComment',{id:d.id,pid:d.pid});add('Delete','trash','svDelComment',{id:d.id,pid:d.pid},1)}break;
  }
  return O;
}
const LP={t:null,x:0,y:0,el:null,fired:false};
function lpOpen(el){
  const O=lpOptions(el.dataset);if(!O.length)return;
  const attrs=o=>Object.entries(o.d).map(([k,v])=>` data-${k}="${esc(v)}"`).join('');
  openModal(`<p class="lpt">${LPT[el.dataset.lp]||'Options'}</p><div class="gap" style="gap:8px">${O.map(o=>`<button class="lpb ${o.danger?'danger':''}" data-act="${o.a}" data-close="1"${attrs(o)}>${ic(o.i,22)}${esc(o.l)}</button>`).join('')}</div>`);
}
function lpCancel(){clearTimeout(LP.t);LP.t=null;if(LP.el){LP.el.classList.remove('lp-hold');LP.el=null}}
document.addEventListener('pointerdown',e=>{
  LP.fired=false;if(e.pointerType==='mouse'&&e.button!==0)return;
  const el=e.target.closest('[data-lp]');if(!el||e.target.closest('input,textarea,select,audio,video[controls]'))return;
  lpCancel();LP.x=e.clientX;LP.y=e.clientY;LP.el=el;el.classList.add('lp-hold');
  LP.t=setTimeout(()=>{LP.t=null;LP.fired=true;el.classList.remove('lp-hold');LP.el=null;try{if(navigator.vibrate)navigator.vibrate(12)}catch(_){}lpOpen(el)},480);
});
document.addEventListener('pointermove',e=>{if(LP.t&&Math.hypot(e.clientX-LP.x,e.clientY-LP.y)>10)lpCancel()});
['pointerup','pointercancel','dragstart'].forEach(ev=>document.addEventListener(ev,lpCancel));
document.addEventListener('contextmenu',e=>{const el=e.target.closest('[data-lp]');if(!el||e.target.closest('input,textarea'))return;e.preventDefault();if(!LP.fired){LP.fired=true;lpCancel();lpOpen(el)}});
/* Desktop: double-click an owned feed post to open its existing management menu. */
document.addEventListener('dblclick',e=>{
  if(e.pointerType==='touch')return;
  const el=e.target.closest('[data-lp="post"]');
  if(!el||el.dataset.lpOwn!=='1'||e.target.closest('button,a,input,textarea,select,[contenteditable="true"]'))return;
  e.preventDefault();
  lpCancel();
  lpOpen(el);
});
/* shorts */
const SV={on:false,muted:true,obs:null};
const fmtDur=s=>Math.floor(s/60)+':'+String(Math.round(s%60)).padStart(2,'0');
const posterOf=s=>s.clip?CLIPS[s.clip].poster:'';
const srcOf=s=>s.clip?`<source src="${CLIPS[s.clip].mp4}" type="video/mp4"><source src="${CLIPS[s.clip].webm}" type="video/webm">`:`<source src="${s.url}" type="${esc(s.type||'video/mp4')}">`;
function shortThumb(s){
  return `<button class="sthumb" data-act="openShorts" data-id="${s.id}" aria-label="Watch short by @${esc(s.by)}">${s.clip?`<img src="${posterOf(s)}" alt="">`:`<video src="${s.url}#t=0.1" muted playsinline preload="metadata"></video>`}<span class="sgrad"></span><span class="sdur">${fmtDur(s.dur)}</span><span class="sby">@${esc(s.by)}</span></button>`;
}
function shortsRail(){
  return `<div class="row between mt2"><h2 class="sec">Shots</h2><div class="row" style="gap:8px"><button class="chip" data-act="newShot">${ic('plus',16)}Create</button><button class="chip" data-act="openShorts">${ic('play',16)}Watch</button></div></div>
  <div class="hrow mt">${S.shorts.map(shortThumb).join('')}</div>`;
}
function profileShorts(p){const l=S.shorts.filter(s=>s.by===p.h);return l.length?`<h2 class="sec mt2">Shots</h2><div class="hrow mt">${l.map(shortThumb).join('')}</div>`:''}
function shortActs(s){
  const liked=S.liked.has(s.id),saved=S.saved.has(s.id),own=!!S.activeId&&s.by===ME.h;
  const b=(act,icn,label,on,aria)=>`<button class="svb ${on?'on':''}" data-act="${act}" data-id="${s.id}" aria-label="${aria}"${on!==null?` aria-pressed="${on}"`:''}><span class="svc">${ic(icn,26)}</span><span>${label}</span></button>`;
  return b('svLike','heart',s.likes+(liked?1:0),liked,'Like')+b('svComments','comment',s.cm.length,null,'Comments')+b('svSave','bookmark','Save',saved,'Save')+b('svShare','share','Share',null,'Share')+b('svMute',SV.muted?'mute':'volume',SV.muted?'Sound off':'Sound on',null,'Toggle sound')+'';
}
function shortSlide(s){
 const c=person(s.by)||{h:s.by,n:s.by},own=!!S.activeId&&s.by===ME.h,fol=S.following.has(s.by),tm=shotOverlayMeta(s.textOverlay,{x:8,y:38},24),sm=shotOverlayMeta(s.sticker,{x:8,y:38},42);
 const text=tm.text?'<div class="sv-published-text" style="left:'+Number(tm.position?.x??8)+'%;top:'+Number(tm.position?.y??38)+'%;font-size:'+Number(tm.size??24)+'px">'+esc(tm.text)+'</div>':'';
 const sticker=sm.text?'<div class="sv-published-sticker" style="left:'+Number(sm.position?.x??8)+'%;top:'+Number(sm.position?.y??38)+'%;font-size:'+Number(sm.size??42)+'px">'+esc(sm.text)+'</div>':'';
 return '<section class="sv" id="sv-'+s.id+'" data-id="'+s.id+'" data-lp="short" data-copy="'+esc(s.cap)+'"'+(own?' data-lp-own="1"':'')+'><video class="svv filter-'+esc(s.filter||'none')+'" loop muted playsinline preload="metadata"'+(posterOf(s)?' poster="'+posterOf(s)+'"':'')+'>'+srcOf(s)+'</video>'+text+sticker+(s.glitter?'<div class="sv-published-glitter">✦ · ✧ · ✦</div>':'')+(s.cap?'<div class="sv-published-caption">'+esc(s.cap)+'</div>':'')+'<button class="svtap" data-act="svToggle" aria-label="Play or pause"></button><div class="svgrad"></div><div class="svinfo"><div class="row" style="gap:10px"><button class="uchip" data-act="svCreator" data-id="'+esc(c.h)+'">'+avatar(c,28)+'<span><span class="at">@</span>'+esc(c.h)+'</span></button>'+(own?'':'<button class="svfol" data-act="svFollow" data-id="'+esc(c.h)+'">'+(fol?'Following':'Follow')+'</button>')+'</div><p class="svtags">'+s.tags.map(t=>'#'+esc(t)).join('  ')+'</p></div><div class="svacts">'+shortActs(s)+'</div><div class="svbar"><i></i></div></section>';
}
function openShorts(startId){
  if(!S.shorts.length)return;
  const el=$('#shorts');el.hidden=false;SV.on=true;document.body.style.overflow='hidden';
  el.innerHTML=`<div class="svtop"><button class="ibtn svbtn" data-act="closeShorts" aria-label="Close">${ic('x',24)}</button><b>Shots</b></div><div class="svfeed" id="svfeed">${S.shorts.map(shortSlide).join('')}</div>`;
  const feed=$('#svfeed');
  if(SV.obs)SV.obs.disconnect();
  SV.obs=new IntersectionObserver(es=>es.forEach(en=>{
    const v=en.target.querySelector('video');
    if(en.isIntersecting){v.muted=SV.muted;en.target.classList.remove('paused');const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{})}
    else{v.pause();try{v.currentTime=0}catch(e){}}
  }),{root:feed,threshold:.65});
  feed.querySelectorAll('.sv').forEach(sl=>{
    SV.obs.observe(sl);const v=sl.querySelector('video'),bar=sl.querySelector('.svbar i');
    v.addEventListener('timeupdate',()=>{if(v.duration)bar.style.width=(v.currentTime/v.duration*100)+'%'});
  });
  const t=startId&&$('#sv-'+startId);if(t)t.scrollIntoView({block:'start'});
}
function closeShorts(){
  const el=$('#shorts');el.querySelectorAll('video').forEach(v=>v.pause());
  if(SV.obs){SV.obs.disconnect();SV.obs=null}
  el.hidden=true;el.innerHTML='';SV.on=false;document.body.style.overflow=$('#modal').classList.contains('on')?'hidden':'';
}
function refreshShort(id){const s=S.shorts.find(x=>x.id===id),a=$('#sv-'+id+' .svacts');if(s&&a)a.innerHTML=shortActs(s)}
function refreshAllShorts(){S.shorts.forEach(s=>refreshShort(s.id))}
function shareShort(s){
  const url='https://vantoqe.app/shot/'+s.id;
  if(navigator.share){navigator.share({title:'A short on Vantoqe',url}).catch(()=>{})}
  else if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(url).then(()=>toast('Link copied'),()=>toast('Your link: '+url));
  else toast('Your link: '+url);
}
function commentsMarkup(items,id,kind){
  return items.length?items.map(m=>kind==='short'
    ?`<div class="comment-item" data-lp="scomment" data-id="${m.id}" data-pid="${id}" data-copy="${esc(m.t)}"${S.activeId&&m.h===ME.h?' data-lp-own="1"':''}>${commentAuthor(m.h,'svCreator')} <span>${esc(m.t)}${m.edited?' <small class="sub">(edited)</small>':''}</span></div>`
    :`<div class="comment-item" data-lp="comment" data-id="${m.id}" data-pid="${id}" data-copy="${esc(m.t)}"${S.activeId&&m.h===ME.h?' data-lp-own="1"':''}>${commentAuthor(m.h)} <span>${esc(m.t)}${m.edited?' <small class="sub">(edited)</small>':''}</span></div>`).join('')
    :'<p class="sub">No comments yet. Be the first to join the conversation.</p>';
}
function postCommentsModal(id){
  const p=S.posts.find(x=>x.id===id);if(!p)return;
  openModal(`<div class="comment-head"><h2>Comments</h2><span class="mono sub">${p.cm.length}</span></div>
  <div class="comment-list" id="comment-list">${commentsMarkup(p.cm,id,'post')}</div>
  <div class="comment-compose">${S.activeId?`<div class="inline"><input id="cm-text" data-enter="addComment" data-id="${id}" placeholder="Add a comment…" aria-label="Add a comment" maxlength="240"><button class="btn sm" data-act="addComment" data-id="${id}">Post</button></div>`:'<button class="btn ghost block" data-act="addComment">Sign in to comment</button>'}</div>`);
  $('#modal').classList.add('comments-mode');
}
function shortCommentsModal(id){
  const s=S.shorts.find(x=>x.id===id);if(!s)return;
  openModal(`<div class="comment-head"><h2>Comments</h2><span class="mono sub">${s.cm.length}</span></div>
  <div class="comment-list" id="comment-list">${commentsMarkup(s.cm,id,'short')}</div>
  <div class="comment-compose">${S.activeId?`<div class="inline"><input id="sc-text" data-enter="addShortComment" data-id="${id}" placeholder="Add a comment…" aria-label="Add a comment" maxlength="240"><button class="btn sm" data-act="addShortComment" data-id="${id}">Post</button></div>`:'<button class="btn ghost block" data-act="addShortComment">Sign in to comment</button>'}</div>`);
  $('#modal').classList.add('comments-mode');
}
function relayTeaser(){
  const mine=S.relays.find(r=>canAdd(r)&&r.passTo===ME.h),open=S.relays.filter(r=>!r.done);
  return `<button class="plum feat" data-act="goRelays" style="margin:18px 0 6px;padding:22px"><span class="mono">${mine?'Your turn':'Pass the Piece'}</span><h3 style="font-size:27px;margin:8px 0 0">${mine?esc(mine.title):`${open.length} pieces waiting for a turn`}</h3></button>`;
}
function vCalls(){
  return `<h1 class="h1">Make something together.</h1>
  
  <div class="seg" role="group" aria-label="Calls and challenges"><button data-act="callsTab" data-id="open" aria-pressed="${S.callsTab==='open'}">Open calls</button><button data-act="callsTab" data-id="challenges" aria-pressed="${S.callsTab==='challenges'}">Challenges</button><button data-act="callsTab" data-id="relays" aria-pressed="${S.callsTab==='relays'}">Pass the Piece</button></div>
  <div class="mt2">${S.callsTab==='open'?vOpen():S.callsTab==='relays'?vRelays():vChallenges()}</div>`;
}
const PAYC={Paid:'gold',Unpaid:'lav',Volunteer:'mint'};
function vOpen(){
  const l=S.opps.filter(o=>S.pay==='All'||o.pay===S.pay);
  return `<button class="btn lift block" data-act="newCall">${ic('plus',20)}Publish a call</button>
  <div class="chips mt">${['All','Paid','Unpaid','Volunteer'].map(p=>`<button class="chip" data-act="payFilter" data-id="${p}" aria-pressed="${S.pay===p}">${p}</button>`).join('')}</div>
  ${l.length?l.map(o=>{const c=person(o.by),sent=S.responded.has(o.id);return `<article class="card pcard" data-lp="call" data-id="${o.id}" data-copy="${esc(o.title+'. '+o.desc)}"${c.me?' data-lp-own="1" data-lp-del="1"':''}${sent&&!c.me?' data-lp-req="1"':''}><div class="row wrap" style="gap:8px"><span class="pill ${PAYC[o.pay]}">${o.pay}</span><span class="pill lav">${esc(o.kind)}</span></div>
   <h3 class="sec mt" style="font-size:24px">${esc(o.title)}</h3><p class="bio">${esc(o.desc)}</p>
   <div class="row between"><button class="who" data-act="creator" data-id="${c.h}">${avatar(c,34)}<span class="wt"><b style="font-size:15px">${esc(c.n)}</b><span class="hd" style="font-size:13px">${esc(o.where)}</span></span></button>
   ${c.me?'':sent?`<span class="pill mint">Request sent</span>`:`<button class="btn sm" data-act="respond" data-id="${o.id}">Respond</button>`}</div></article>`}).join(''):`<div class="empty"><div class="ico">${ic('briefcase',30)}</div><h3>No ${S.pay.toLowerCase()} calls yet.</h3><p>Try another filter, or publish the first one.</p></div>`}`;
}
function chCard(c){
  return `<button class="card ch" data-act="openCh" data-id="${c.id}"><span class="cv">${art(c.art)}</span><span><span class="row wrap" style="gap:6px">${stPill(c)}</span><h3>${esc(c.title)}</h3><span class="sub">${esc(c.cat)} · ${entries(c.id).length} entries<br>${when(c)}</span></span></button>`;
}
function vChallenges(){
  const groups=[['Open for entries',c=>stage(c)==='active'],['Voting now',c=>stage(c)==='voting'],['Coming up',c=>stage(c)==='upcoming'],['Finished',c=>['completed','closed'].includes(stage(c))]];
  const f=S.chs.find(c=>c.feat&&['active','voting'].includes(stage(c)));
  const pop=[...S.chs].sort((a,b)=>entries(b.id).length-entries(a.id).length)[0];
  return `${S.admin?`<button class="btn lift block" data-act="newChallenge">${ic('plus',20)}New challenge</button><div class="mt"></div>`:''}
  ${f?`<button class="plum feat" data-act="openCh" data-id="${f.id}"><div class="cv">${art(f.art)}</div><span class="mono">Featured · ${esc(f.cat)}</span><h3>${esc(f.title)}</h3><p>${esc(f.desc)}</p><p class="mono mt">${when(f)}</p></button>`:''}
  ${pop&&entries(pop.id).length?`<p class="sub mt2">Most entries right now: <b style="color:var(--ink)">${esc(pop.title)}</b></p>`:''}
  ${groups.map(g=>{const l=S.chs.filter(g[1]);return l.length?`<h2 class="sec mt2">${g[0]}</h2>${l.map(chCard).join('')}`:''}).join('')}`;
}
function entryCard(e,c,rank){
  const p=person(e.by),st=stage(c),mine=e.by===ME.h,voted=S.myVotes.has(e.id);
  const body=e.text?`<div class="media" style="aspect-ratio:2/1"><div class="textcard" style="background:var(--plum);color:#F6F1EA">${esc(e.text)}</div></div>`:`<div class="media" style="aspect-ratio:4/3">${e.img?`<img src="${e.img}" alt="${esc(e.title)}">`:art(e.art,e.title)}</div>`;
  let btn='';
  if(st==='voting')btn=mine?`<button class="btn sm ghost" disabled>Your entry</button>`:`<button class="btn sm ${voted?'':'ghost'}" data-act="vote" data-id="${e.id}" aria-pressed="${voted}">${voted?'Voted':'Vote'}</button>`;
  
  return `<article class="card entry" data-lp="entry" data-id="${e.id}" data-ch="${c.id}" data-copy="${esc(e.text||e.title)}"${mine?' data-lp-own="1"':''}${mine&&st==='active'?' data-lp-edit="1"':''}${mine&&st!=='completed'?' data-lp-del="1"':''}>${body}<div class="eb"><div class="row between"><h4>${esc(e.title)}</h4>${st==='voting'||st==='completed'?`<span class="mono sub">${votes(e)} votes</span>`:''}</div>
  ${e.desc?`<p class="sub">${esc(e.desc)}</p>`:''}
  <div class="row between"><button class="uchip" data-act="creator" data-id="${p.h}" aria-label="View @${p.h}">${avatar(p,28)}<span><span class="at">@</span>${p.h}</span></button><span class="row" style="gap:8px">${S.admin?`<button class="btn sm ghost" data-act="removeEntry" data-id="${e.id}" aria-label="Remove entry">${ic('trash',16)}Remove</button>`:''}${btn}</span></div></div></article>`;
}
function vChallenge(id){
  const c=CH(id);if(!c)return '';
  const st=stage(c),es=entries(id),mine=es.find(e=>e.by===ME.h),n=new Date();
  const steps=[['Opens',c.start],['Entries close',c.submitBy],['Voting ends',c.voteBy]];
  const cls=i=>{const d=steps[i][1];return n>=d?'done':(i===0||n>=steps[i-1][1])?'now':''};
  const sorted=[...es].sort((a,b)=>votes(b)-votes(a));
  let cta='';
  if(st==='active')cta=`<button class="btn lift block" data-act="join" data-id="${id}">${mine?'Edit your entry':'Join and submit'}</button>`;
  else if(st==='voting')cta=`<div class="banner">${ic('heart',20)}${S.activeId?`You have ${3-usedVotes(id)} of 3 votes left`:'Sign in to vote'}</div>`;
  else if(st==='upcoming')cta=`<div class="banner">${ic('trophy',20)}Opens ${fmt(c.start)}. Entries start then.</div>`;
  const adm=S.admin?`<div class="card pcard"><b>Admin tools</b><p class="sub">Prototype only. In the real build these need role-based permissions.</p><div class="row wrap mt" style="gap:8px">
    ${st==='active'?`<button class="btn sm ghost" data-act="openVoting" data-id="${id}">Open voting now</button>`:''}
    ${['voting','closed'].includes(st)?`<button class="btn sm" data-act="announce" data-id="${id}">Announce winners</button>`:''}
    <span class="sub">Remove inappropriate entries from the cards below.</span></div></div>`:'';
  let tab='';
  if(S.chTab==='entries'){
    tab=es.length?es.map(e=>entryCard(e,c)).join(''):`<div class="empty"><div class="ico">${ic('image',30)}</div><h3>No entries yet.</h3><p>${st==='active'?'Be the first to submit.':'Entries will appear here.'}</p></div>`;
  }else if(S.chTab==='board'){
    tab=sorted.length?sorted.map((e,i)=>{const p=person(e.by);return `<div class="card lb"><span class="rank">${i+1}</span><span><b>${esc(e.title)}</b><br><button class="ulink sub" data-act="creator" data-id="${p.h}">@${p.h}</button></span><span class="mono">${votes(e)}</span></div>`}).join(''):`<div class="empty"><h3>Leaderboard is empty.</h3><p>Votes will rank entries here.</p></div>`;
  }else{
    tab=`<ul class="rules mt">${c.rules.map(r=>`<li>${esc(r)}</li>`).join('')}<li>You get 3 votes per challenge, one per entry. You can't vote for your own work.</li></ul>`;
  }
  let win='';
  if(st==='completed'){
    win=`<h2 class="sec mt2">Winners</h2><div class="podium">${(c.winners||[]).map((wid,i)=>{const e=ENT(wid);if(!e)return '';const p=person(e.by);return `<div class="card pc"><div class="pm">${e.text?`<div class="textcard" style="background:var(--plum);color:#F6F1EA">${esc(e.text)}</div>`:e.img?`<img src="${e.img}" alt="${esc(e.title)}">`:art(e.art,e.title)}</div><div class="pt"><span class="pill ${['gold','lav','peach'][i]}">${['1st','2nd','3rd'][i]} place</span><b>${esc(e.title)}</b><span class="sub"><button class="ulink" data-act="creator" data-id="${p.h}">@${p.h}</button> · ${votes(e)} votes</span></div></div>`}).join('')}</div>`;
  }
  return `<button class="back" data-act="back">${ic('back',20)}Back</button>
  <div class="media mt" style="aspect-ratio:16/9;border-radius:28px">${art(c.art,c.title)}</div>
  <div class="row wrap mt" style="gap:8px">${stPill(c)}<span class="pill lav">${esc(c.cat)}</span></div>
  <h1 class="h1" style="margin-top:12px">${esc(c.title)}</h1><p class="lede" style="margin-bottom:16px">${esc(c.desc)}</p>
  <p class="sub">${es.length} ${es.length===1?'entry':'entries'} so far</p>
  <div class="tl mt">${steps.map((s,i)=>`<div class="${cls(i)}"><i></i><span>${s[0]}</span><span class="mono sub">${fmt(s[1])}</span></div>`).join('')}</div>
  <div class="mt">${cta}</div>${win}<div class="mt">${adm}</div>
  <div class="seg mt2" role="group" aria-label="Challenge sections">${[['entries','Entries'],['board','Leaderboard'],['rules','Rules']].map(t=>`<button data-act="chTab" data-id="${t[0]}" aria-pressed="${S.chTab===t[0]}">${t[1]}</button>`).join('')}</div>
  <div class="mt">${tab}</div>`;
}

/* activity + messages */
function noteKind(n){
  const t=(n.text||'').toLowerCase();
  if(n.pending||/invited you to collaborate|photo and poem/.test(t))return {i:'users',k:'mint',g:'req'};
  if(/following you/.test(t))return {i:'users',k:'coral',g:'ppl'};
  if(/liked/.test(t))return {i:'heart',k:'coral',g:'ppl'};
  if(/commented/.test(t))return {i:'comment',k:'lav',g:'ppl'};
  if(/message/.test(t))return {i:'mail',k:'mint',g:'ppl'};
  if(/suggest/.test(t))return {i:'pencil',k:'gold',g:'mk'};
  if(/passed you|piece|relay/.test(t))return {i:'play',k:'lav',g:'mk'};
  if(n.t==='challenge'||/challenge|voting|placed|results/.test(t))return {i:'trophy',k:'gold',g:'mk'};
  if(/role|finished|credits|added to/.test(t))return {i:'star',k:'gold',g:'mk'};
  return {i:'bell',k:'lav',g:'mk'};
}
function noteText(n){
  let t=esc(n.text);const q=n.from&&person(n.from);
  if(q&&q.n){const nm=esc(q.n);if(t.startsWith(nm))t='<b>'+nm+'</b>'+t.slice(nm.length)}
  return t.replace(/“([^”]+)”/g,'<b>“$1”</b>');
}
function noteCard(n){
  const k=noteKind(n),q=n.from&&person(n.from),ago=n.ago==='now'?'Just now':n.ago+' ago';
  const lead=q?`<span class="anav">${avatar(q,54)}<span class="anb k-${k.k}">${ic(k.i,13)}</span></span>`:`<span class="anav"><span class="anico k-${k.k}">${ic(k.i,24)}</span></span>`;
  const main=`${lead}<span class="antx"><span>${noteText(n)}</span><span class="ant">${ago}${n.status?' · '+esc(n.status):''}</span></span>`;
  return `<article class="an${n.unread?' new':''}" data-lp="note" data-id="${n.id}" data-copy="${esc(n.text)}" data-lp-del="1">${n.go?`<button class="anmain" data-act="goNote" data-id="${n.id}">${main}</button><span class="anch">${ic('chev',20)}</span>`:`<div class="anmain">${main}</div><span></span>`}${n.pending?`<div class="anact"><button class="btn sm" data-act="collab" data-id="${n.id}" data-v="accept">Accept</button><button class="btn sm ghost" data-act="collab" data-id="${n.id}" data-v="decline">Decline</button></div>`:''}</article>`;
}
function vActivity(){
  const u=unread(),f=S.actF||'all';
  const match=n=>f==='all'||(f==='req'&&(n.pending||noteKind(n).g==='req'))||(f!=='req'&&noteKind(n).g===f);
  const list=S.notes.filter(match),fresh=list.filter(n=>n.unread),old=list.filter(n=>!n.unread);
  const chips=[['all','All'],['req','Requests'],['ppl','People'],['mk','Creations']].map(c=>`<button class="chip" data-act="actFilter" data-id="${c[0]}" aria-pressed="${f===c[0]}">${c[1]}</button>`).join('');
  const sec=(t,l,badge)=>l.length?`<div class="ash"><h2 class="sec" style="font-size:22px">${t}</h2>${badge?`<span class="pill coral">${l.length}</span>`:`<span class="mono sub">${l.length}</span>`}</div>${l.map(noteCard).join('')}`:'';
  const showFollowRequests=f==='all'||f==='req';
  const followRequests=(showFollowRequests&&S.incomingFollowRequests.length)?`<div class="ash"><h2 class="sec" style="font-size:22px">Follow requests</h2><span class="pill coral">${S.incomingFollowRequests.length}</span></div>${S.incomingFollowRequests.map(r=>{const p=person(r.username)||{h:r.username,n:r.username};return `<article class="an"><button class="anmain" data-act="creator" data-id="${esc(r.username)}"><span class="anav">${avatar(p,54)}<span class="anb k-mint">${ic('users',13)}</span></span><span class="antx"><span><b>${esc(p.n)}</b> requested to follow you</span><span class="ant">@${esc(r.username)} · ${r.createdAt?new Date(r.createdAt).toLocaleDateString():'Recently'}</span></span></button><div class="anact"><button class="btn sm" data-act="followRequest" data-id="${esc(r.requesterId)}" data-v="accept">Accept</button><button class="btn sm ghost" data-act="followRequest" data-id="${esc(r.requesterId)}" data-v="decline">Decline</button></div></article>`}).join('')}`:''; 
  const body=followRequests+(!list.length&&!followRequests?`<div class="empty mt"><div class="ico">${ic('bell',30)}</div><h3>A little quiet, for now.</h3><p>When someone follows, likes, comments, messages, or answers a collaboration call, you will find it here.</p></div>`:!list.length?'':sec('New',fresh,1)+sec(fresh.length?'Earlier':'All activity',old,0));
  const sent=S.invites.length?`<div class="ash"><h2 class="sec" style="font-size:22px">Requests you sent</h2><span class="mono sub">${S.invites.length}</span></div>${S.invites.map(i=>{const o=person(i.to);return o?`<article class="an" data-lp="invite" data-id="${i.id}"><button class="anmain" data-act="creator" data-id="${o.h}"><span class="anav">${avatar(o,54)}<span class="anb k-gold">${ic('users',13)}</span></span><span class="antx"><span><b>${esc(o.n)}</b></span><span class="ant">Waiting for a reply</span></span></button><span class="pill gold">Pending</span></article>`:''}).join('')}`:'';
  return `<section class="activity-page"><div class="row between" style="align-items:flex-end;margin-top:30px"><h1 class="h1" style="margin:0">Activity</h1>${u?`<span class="pill coral" style="margin-bottom:8px">${u} new</span>`:''}</div>
  ${S.notes.length||S.incomingFollowRequests.length?`<div class="achips" role="group" aria-label="Filter activity">${chips}</div>`:''}${body}${sent}</section>`;
}
function vMessages(){
  const threads=S.threads.slice().sort((a,b)=>{const am=a.msgs[a.msgs.length-1],bm=b.msgs[b.msgs.length-1];return (bm?.ts||0)-(am?.ts||0)});
  return `<section class="msg-screen msg-inbox">
    <header class="msg-page-head"><div><div class="msg-eyebrow">VANTOQE DIRECT</div><h1>Messages</h1><p>Your creative conversations, all in one place.</p></div><button class="msg-new-button" data-act="findMsg" aria-label="New message">${ic('plus',21)}<span>New</span></button></header>
    <label class="msg-search">${ic('search',19)}<input id="msg-search" type="search" placeholder="Search conversations or creators" autocomplete="off"></label>
    <div class="msg-active-block"><div class="msg-section-title"><b>Active creators</b><span>People you follow</span></div><div class="msg-active-strip">${PPL.filter(p=>p.h!==ME.h&&S.following.has(p.h)).slice(0,16).map(p=>`<button class="msg-active-person" data-act="startThread" data-id="${esc(p.h)}"><span class="msg-active-avatar">${avatar(p,54)}<i></i></span><span>${esc(p.n.split(' ')[0])}</span></button>`).join('')||'<span class="msg-active-empty">Creators you follow will appear here.</span>'}</div></div>
    <div class="msg-section-title msg-conversation-heading"><b>Conversations</b><span>${threads.length} chats</span></div>
    <div class="msg-conversation-list">${threads.length?threads.map(t=>{const p=person(t.h),m=t.msgs[t.msgs.length-1],preview=m?(m.me?'You: ':'')+(m.t||'Attachment'):'Start a conversation';return `<button class="msg-conversation-row" data-act="thread" data-id="${esc(t.h)}" data-search="${esc((p?.n||t.h)+' '+t.h+' '+preview).toLowerCase()}"><span data-act="creator" data-id="${esc(t.h)}" role="link">${avatar(p,54)}</span><span class="msg-conversation-copy"><b>${esc(p?.n||t.h)}</b><small>@${esc(t.h)}</small><span>${esc(preview)}</span></span><span class="msg-conversation-meta"><time>${m?.time||''}</time>${m?.unread?'<i class="msg-unread-dot"></i>':''}</span></button>`}).join(''):`<div class="msg-empty-state"><span class="msg-empty-icon">${ic('messages-square',30)}</span><b>Your conversations start here</b><p>Find a creator you follow and start a conversation.</p><button class="msg-primary-action" data-act="findMsg">Find creators</button></div>`}</div>
  </section>`;
}
function vThread(h){
  const p=person(h),t=S.threads.find(x=>x.h===h);if(!t)return `<section class="msg-screen msg-thread"><header class="msg-thread-head"><button class="msg-icon-button" data-act="back" aria-label="Back to messages">${ic('back',22)}</button><div class="msg-thread-person">${avatar(p,44)}<span><b>${esc(p?.n||h)}</b><small>@${esc(h)}</small></span></div></header><div class="msg-empty-state"><b>Conversation unavailable</b><p>Return to your inbox and open another conversation.</p></div></section>`;
  return `<section class="msg-screen msg-thread">
    <header class="msg-thread-head"><button class="msg-icon-button" data-act="back" aria-label="Back to messages">${ic('back',22)}</button><button class="msg-thread-person" data-act="creator" data-id="${esc(p?.h||h)}">${avatar(p,44)}<span><b>${esc(p?.n||h)}</b><small>${p?.online?'Active now':'@'+esc(h)}</small></span></button><div class="msg-thread-tools"><button class="msg-icon-button" data-act="msgVideo" data-id="${esc(h)}" aria-label="Video call">${ic('video',21)}</button><button class="msg-icon-button" data-act="msgLink" data-id="${esc(h)}" aria-label="Share a link">${ic('link',21)}</button></div></header>
    <div class="msg-chat-body" id="msg-chat-body">${t.msgs.map(m=>`<div class="msg-bubble-row ${m.me?'is-mine':''}"><div class="msg-bubble ${m.me?'is-mine':''}" data-lp="msg" data-id="${esc(m.id)}" data-h="${esc(h)}" data-copy="${esc(m.t||'')}" ${m.me?'data-lp-own="1"':''}>${m.type==='image'&&m.url?`<a href="${esc(m.url)}" target="_blank" rel="noopener"><img src="${esc(m.url)}" alt="Shared photo" style="display:block;max-width:min(65vw,300px);max-height:360px;object-fit:contain;border-radius:12px"></a>`:m.type==='audio'&&m.url?`<audio controls preload="none" src="${esc(m.url)}" style="max-width:240px"></audio>`:m.type==='link'?`<a href="${esc(m.t)}" target="_blank" rel="noopener">${esc(m.t)}</a>`:esc(m.t||'')}${m.edited?'<small class="msg-edited">edited</small>':''}<small class="msg-time">${m.time||''}${m.me&&m.seen?' · Seen':''}</small></div></div>`).join('')||'<div class="msg-chat-welcome"><span>✦</span><b>This is the beginning of your conversation</b><small>Send a message to get things started.</small></div>'}</div>
    <div class="msg-composer"><button class="msg-composer-tool" data-act="msgPhoto" data-id="${esc(h)}" aria-label="Share a photo">${ic('image',21)}</button><button class="msg-composer-tool" data-act="msgCamera" data-id="${esc(h)}" aria-label="Open camera">${ic('camera',21)}</button><button class="msg-composer-tool" data-act="msgVoice" data-id="${esc(h)}" aria-label="Record a voice note">${ic('mic',21)}</button><input id="msg" data-enter="sendMsg" data-id="${esc(h)}" placeholder="Write a message…" aria-label="Write a message" maxlength="500"><button class="msg-send-button" data-act="sendMsg" data-id="${esc(h)}" aria-label="Send message">${ic('send',19)}</button></div>
  </section>`;
}

/* profile / portfolio */
function savedGrid(){const l=S.posts.filter(x=>S.saved.has(x.id));return l.length?`<div class="grid2">${l.map(w=>`<button class="work" data-act="viewWork" data-id="${w.id}" data-lp="work" data-copy="${esc((w.title||'')+(w.cap?'. '+w.cap:''))}"${S.activeId&&w.by===ME.h?' data-lp-own="1"':''}><span class="wmd">${media(w)}</span><span>${esc(w.title||'Untitled')}</span></button>`).join('')}</div>`:'<p class="sub">Tap the bookmark on any post to keep it here.</p>'}
function vProfile(p){
  if(p&&!p.me&&creatorHasBlockedViewer(p.h))return `<button class="back" data-act="back">${ic('back',20)}Back</button><div class="empty mt"><div class="ico">${ic('lock',28)}</div><h3>This profile isn’t available.</h3><p>You can’t view this creator’s profile or posts.</p></div>`;
  const works=S.posts.filter(x=>x.by===p.h&&!postHiddenByBlock(x)),cats=[...new Set(works.map(w=>w.cat))];
  const shown=works.filter(w=>S.pfCat==='All'||w.cat===S.pfCat).sort((a,b)=>(b.feat?1:0)-(a.feat?1:0));
  const f=S.following.has(p.h),pending=S.followPending.has(p.h),stats=S.followStats[p.h];
  return `${p.me?`<div style="display:flex;justify-content:flex-end;margin-top:12px"><button class="ibtn" data-act="settings" aria-label="Settings" style="width:46px;height:46px;background:var(--card);border:1px solid var(--line);color:var(--ink)">${ic('settings',24)}</button></div>`:`<button class="back" data-act="back">${ic('back',20)}Explore</button>`}
  <div class="card pf mt">${p.me?`<button class="avbtn" data-act="editProfile" aria-label="Change profile photo">${avatar(p,96)}<span class="pen">${ic('pencil',14)}</span></button>`:avatar(p,96)}
   <h2>${nm(p)}</h2><p class="hd mono" style="margin-top:6px;white-space:normal">@${p.h} · ${p.me?'Creator':esc(p.sp.join(', '))}${p.loc?' · '+esc(p.loc):''}</p>
   <p class="mt" style="color:var(--mut);font-size:18px">${esc(p.bio)}</p>
   ${p.link?`<p class="mt"><b>${esc(p.link)}</b></p>`:''}
   <div class="stats"><button data-act="people" data-id="${p.h}" data-kind="followers" aria-label="See followers"><b>${fol(stats?.followers??p.f+(f?1:0))}</b> followers</button><button data-act="people" data-id="${p.h}" data-kind="following" aria-label="See who they follow"><b>${stats?.following??followingOf(p.h).length}</b> following</button></div>
   <div class="row wrap" style="gap:8px">${p.me?`<button class="btn ghost" data-act="editProfile">Edit profile</button><button class="btn ghost" data-act="share" data-id="${p.h}">${ic('share',18)}Share portfolio</button>`
    :`<button class="btn ${f?'following':''}" data-act="follow" data-id="${p.h}">${f?'Following':pending?'Requested':'Follow'}</button><button class="btn ghost" data-act="startThread" data-id="${p.h}">Message</button>${S.invites.some(i=>i.to===p.h)?'<button class="btn ghost" disabled>Request sent</button>':`<button class="btn ghost" data-act="invite" data-id="${p.h}">Collaborate</button>`}<button class="btn ghost" data-act="share" data-id="${p.h}" aria-label="Share portfolio">${ic('share',18)}</button>`}</div></div>
  <p class="mono mt2" style="color:var(--coral)">Selected work</p><h2 class="h1" style="margin:4px 0 8px;font-size:40px">Portfolio</h2>
  ${cats.length>1?`<div class="chips mt">${['All',...cats].map(c=>`<button class="chip" data-act="pfCat" data-id="${esc(c)}" aria-pressed="${S.pfCat===c}">${esc(c)}</button>`).join('')}</div>`:''}
  <div class="mt">${shown.length?`<div class="grid2">${shown.map(w=>`<button class="work" data-act="viewWork" data-id="${w.id}" data-lp="work" data-copy="${esc((w.title||'')+(w.cap?'. '+w.cap:''))}"${S.activeId&&w.by===ME.h?' data-lp-own="1"':''}><span class="wmd">${media(w)}</span><span>${w.feat?'★ ':''}${esc(w.title||'Untitled')}</span></button>`).join('')}</div>`:`<div class="empty"><div class="ico">${ic('image',30)}</div><h3>${p.me?'Your portfolio starts with one piece.':'Nothing here yet.'}</h3><p>${p.me?'Post your first photograph, painting, or piece of writing. You can feature the best ones.':'Check back soon.'}</p>${p.me?'<button class="btn" data-act="compose">Post your work</button>':''}</div>`}</div>
  ${profileShorts(p)}
  ${profileProjects(p)}
  ${profileShared(p)}
  ${profileRelays(p)}
  ${p.me?`<h2 class="sec mt2">Saved</h2><div class="mt">${savedGrid()}</div>
   <h2 class="sec mt2">Collaborations</h2><div class="mt">${S.collabs.length?S.collabs.map(c=>{const o=person(c.h);return `<div class="card th" style="cursor:default" data-lp="collab" data-id="${c.id||''}" data-lp-del="1"><button class="who" data-act="creator" data-id="${o.h}">${avatar(o,44)}<span class="wt"><b>${esc(o.n)}</b><span class="hd">${esc(c.t)}</span></span></button></div>`}).join(''):'<p class="sub">Accepted collaborations will show here.</p>'}</div>
   `:''}`;
}

/* modals */
function openModal(html){
  const m=$('#modal');m.innerHTML=`<div class="scrim" data-act="closeModal"></div><div class="sheet" role="dialog" aria-modal="true"><button class="ibtn x" data-act="closeModal" aria-label="Close">${ic('x',22)}</button>${html}</div>`;
  m.classList.add('on');document.body.style.overflow='hidden';
  const f=$('#modal input:not([type=file]):not(#live-comment-input),#modal textarea,#modal select');if(f)f.focus({preventScroll:true});
}
function closeModal(){$('#modal').classList.remove('on');$('#modal').innerHTML='';document.body.style.overflow='';S.file=null;S.fileUrl=null}
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2800)}
const drop=(prev)=>`<label class="drop" for="file"><div id="prev" style="width:100%;display:grid;justify-items:center;gap:6px">${prev?`<img src="${prev}" alt="Preview of your upload">`:`<div class="ico">${ic('image',30)}</div><b>Choose an image</b>`}</div><input id="file" type="file" accept="image/jpeg,image/png,image/webp"></label>`;
const catOpts=(sel)=>CATS.map(c=>`<option ${c===sel?'selected':''}>${esc(c)}</option>`).join('');

function peopleModal(h,kind){
  const owner=person(h),isF=kind==='followers',list=isF?followersOf(h):followingOf(h);
  const more=isF&&!owner.me?Math.max(0,(S.followStats[h]?.followers??owner.f+(S.following.has(h)?1:0))-list.length):0;
  const m=$('#modal .sheet');
  const html=`<h2>${isF?'Followers':'Following'}</h2><p class="sub" style="margin-bottom:14px">${isF?'People who follow':'People followed by'} ${esc(owner.n)}</p>
  ${list.length?`<div class="gap" style="gap:8px">${list.map(p=>`<div class="row" style="gap:10px"><button class="who" style="flex:1" data-act="openPerson" data-id="${p.h}">${avatar(p,46)}<span class="wt"><b>${nm(p)}</b><span class="hd"><span class="hl">@${p.h}</span></span></span></button>${p.me?'<span class="sub">You</span>':`<button class="btn sm ${S.following.has(p.h)?'following':''}" data-act="pfollow" data-id="${p.h}" data-h="${h}" data-kind="${kind}">${S.following.has(p.h)?'Following':S.followPending.has(p.h)?'Requested':'Follow'}</button>`}</div>`).join('')}</div>${more?`<p class="sub mt">and ${fol(more)} more</p>`:''}`:`<div class="empty"><h3 style="font-size:24px">${isF?'No followers yet.':'Not following anyone yet.'}</h3><p>${isF?'Share your portfolio and post your work to be found.':'Find creators in Explore.'}</p></div>`}`;
  if(m&&$('#modal').classList.contains('on'))m.innerHTML=`<button class="ibtn x" data-act="closeModal" aria-label="Close">${ic('x',22)}</button>`+html;else openModal(html);
}
function creationMenu(){
  openModal(`<div class="creation-menu">
    <p class="eyebrow">MAKE SOMETHING</p><h2>Create</h2>
    <p class="creation-intro">Choose what you'd like to share with the Vantoqe community.</p>
    <div class="creation-options">
      <button class="create-option" data-act="createPost">
        <span class="create-icon post-icon">${ic('image',25)}</span>
        <span class="create-copy"><b>Create a post</b><small>Share a photo, artwork or writing</small></span><span class="create-arrow">${ic('chev',18)}</span>
      </button>
      <button class="create-option" data-act="newShot">
        <span class="create-icon short-icon">${ic('play',25)}</span>
        <span class="create-copy"><b>Create a Shot</b><small>Record, edit and share a video</small></span><span class="create-arrow">${ic('chev',18)}</span>
      </button>
      <button class="create-option" data-act="goLive">
        <span class="create-icon live-icon">${ic('volume',25)}</span>
        <span class="create-copy"><b>Go live</b><small>Broadcast to your audience</small></span><span class="create-arrow">${ic('chev',18)}</span>
      </button>
    </div>
  </div>`);
}
function composeModal(){
  S.file=null;S.fileUrl=null;
  openModal(`<div class="creation-form">
    <p class="eyebrow">SHARE YOUR WORK</p><h2>Create a post</h2>
    <p class="creation-intro">Give your work a place to be seen.</p>
    ${drop()}
    <div class="field"><label for="p-title">Title</label><input id="p-title" maxlength="60" placeholder="Name this piece"></div>
    <div class="field"><label for="p-cap">Caption</label><textarea id="p-cap" maxlength="400" placeholder="Tell people about your work…"></textarea></div>
    <div class="field"><label for="p-cat">Category</label><select id="p-cat">${catOpts('Photography')}</select></div>
    <p class="err" id="err" role="alert"></p><button class="btn block lift creation-submit" data-act="publish">Publish</button>
  </div>`);
}
function liveSetupModal(){
  openModal(`<div class="creation-form live-setup">
    <p class="eyebrow">CONNECT WITH YOUR COMMUNITY</p><h2>Go live</h2>
    <p class="creation-intro">Set up your broadcast before inviting viewers in.</p>
    <div class="live-preview"><span class="live-orbit">${ic('volume',42)}</span><span class="live-tag"><i></i> LIVE BROADCAST</span></div>
    <div class="field"><label for="live-title">Live title</label><input id="live-title" maxlength="100" placeholder="What are you sharing?"></div>
    <div class="field live-audience-field"><span class="field-label">Who can watch?</span><div class="live-audience-choices"><label class="live-audience-choice"><input type="radio" name="live-audience" value="public"><span><b>Everyone</b><small>Anyone can find and join your live.</small></span></label><label class="live-audience-choice"><input type="radio" name="live-audience" value="followers" checked><span><b>Followers only</b><small>Only people who follow you can join.</small></span></label></div></div>
    <p class="live-note">${ic('users',18)} <span>Your audience setting controls who can see your live session.</span></p>
    <p class="err" id="err" role="alert"></p><button class="btn block lift creation-submit" data-act="startLive">Start live</button><button class="btn ghost block mt" data-act="watchLive">Watch creators who are live</button>
  </div>`);
}

/* Supabase username session and LiveKit room integration */
const VANTOQE_SUPABASE_URL='https://irbtmqolheahmonekddy.supabase.co';
const VANTOQE_STORAGE_KEY='sb_publishable_iQ_Ttxae5i2QTRj0jUZSfw_9DG131Du';
const VANTOQE_SHOTS_BUCKET='vantoqe-shorts';
const VANTOQE_AUTH_URL=VANTOQE_SUPABASE_URL+'/functions/v1/vantoqe-auth';
const VANTOQE_LIVE_URL=VANTOQE_SUPABASE_URL+'/functions/v1/vantoqe-live';
const VANTOQE_SESSION_KEY='vantoqe-auth-session-v1';
let VANTOQE_SESSION=null,VANTOQE_FOLLOW_SYNC=null,liveRoom=null,liveStreamId=null,liveRole=null,liveClientPromise=null,liveVideoTrack=null,liveFacingMode='user',liveInteractionTimer=null,liveHomeStreams=[],liveHomeBusy=false;const liveSeenReactionIds=new Set();
try{VANTOQE_SESSION=JSON.parse(localStorage.getItem(VANTOQE_SESSION_KEY)||'null')}catch(_){VANTOQE_SESSION=null}
function storeVantoqeSession(r){VANTOQE_SESSION={access_token:r.session.access_token,refresh_token:r.session.refresh_token,expires_at:r.session.expires_at||Math.floor(Date.now()/1000)+3600,user:r.user};try{localStorage.setItem(VANTOQE_SESSION_KEY,JSON.stringify(VANTOQE_SESSION))}catch(_){}}
function clearVantoqeSession(){VANTOQE_SESSION=null;try{localStorage.removeItem(VANTOQE_SESSION_KEY)}catch(_){}}
async function vantoqeAuth(body){const r=await fetch(VANTOQE_AUTH_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Authentication failed.');return d}
async function ensureVantoqeSession(){if(!VANTOQE_SESSION?.access_token||!VANTOQE_SESSION?.refresh_token)throw new Error('Sign in with your Vantoqe username and password before using Go Live.');if(Number(VANTOQE_SESSION.expires_at||0)>Date.now()/1000+90)return VANTOQE_SESSION.access_token;const r=await vantoqeAuth({action:'refresh',refresh_token:VANTOQE_SESSION.refresh_token});storeVantoqeSession(r);return VANTOQE_SESSION.access_token}
/* Supabase-backed direct messaging. RLS remains the authority for privacy, membership and blocks. */
let VANTOQE_MESSAGE_SYNC=null;
async function vantoqeMessageRequest(path,method='GET',body=null){
 const token=await ensureVantoqeSession();
 const headers={'apikey':VANTOQE_STORAGE_KEY,'Authorization':'Bearer '+token,'Accept':'application/json'};
 if(body!==null)headers['Content-Type']='application/json';
 if(method==='POST')headers['Prefer']='return=representation';
 const response=await fetch(VANTOQE_SUPABASE_URL+'/rest/v1/'+path,{method,headers,body:body===null?undefined:JSON.stringify(body)});
 const raw=await response.text();let data=null;try{data=raw?JSON.parse(raw):null}catch(_){}
 if(!response.ok)throw new Error(data?.message||data?.hint||'Message service could not complete the request.');
 return data;
}
async function syncVantoqeFollowStats(username){
 if(!VANTOQE_SESSION?.user?.id||!username)return null;
 const myId=VANTOQE_SESSION.user.id;
 const profiles=await vantoqeMessageRequest('profiles?username=eq.'+encodeURIComponent(username)+'&select=id,username,display_name,bio,website,creative_categories,avatar_path,account_visibility&limit=1');
 const profile=profiles?.[0];if(!profile)return null;cacheMessageProfile(profile);
 const [followers,following,relation,pending]=await Promise.all([
  vantoqeMessageRequest('follows?following_id=eq.'+encodeURIComponent(profile.id)+'&select=follower_id'),
  vantoqeMessageRequest('follows?follower_id=eq.'+encodeURIComponent(profile.id)+'&select=following_id'),
  profile.id===myId?Promise.resolve([{follower_id:myId}]):vantoqeMessageRequest('follows?follower_id=eq.'+encodeURIComponent(myId)+'&following_id=eq.'+encodeURIComponent(profile.id)+'&select=follower_id'),
  profile.id===myId?Promise.resolve([]):vantoqeMessageRequest('follow_requests?requester_id=eq.'+encodeURIComponent(myId)+'&target_id=eq.'+encodeURIComponent(profile.id)+'&status=eq.pending&select=requester_id')
 ]);
 S.followStats[username]={followers:(followers||[]).length,following:(following||[]).length};
 if(username===ME.h)ME.f=(followers||[]).length;
 if(profile.id!==myId){if(relation?.length)S.following.add(username);else S.following.delete(username);if(pending?.length)S.followPending.add(username);else S.followPending.delete(username)}
 return S.followStats[username];
}
async function toggleVantoqeFollow(username){
 if(!VANTOQE_SESSION?.user?.id)throw new Error('Sign in again to follow creators.');
 const myId=VANTOQE_SESSION.user.id;
 const rows=await vantoqeMessageRequest('profiles?username=eq.'+encodeURIComponent(username)+'&select=id,username,display_name,bio,website,creative_categories,avatar_path,account_visibility&limit=1');
 const target=rows?.[0];if(!target)throw new Error('This creator account could not be found.');
 if(target.id===myId)throw new Error('You cannot follow your own account.');
 cacheMessageProfile(target);
 if(target.account_visibility==='Private'){
  const pending=await vantoqeMessageRequest('follow_requests?requester_id=eq.'+encodeURIComponent(myId)+'&target_id=eq.'+encodeURIComponent(target.id)+'&status=eq.pending&select=requester_id');
  if(pending?.length){await vantoqeMessageRequest('follow_requests?requester_id=eq.'+encodeURIComponent(myId)+'&target_id=eq.'+encodeURIComponent(target.id),'DELETE');S.followPending.delete(username);return 'cancelled'}
  await vantoqeMessageRequest('follow_requests','POST',{requester_id:myId,target_id:target.id,status:'pending'});
  S.followPending.add(username);return 'requested';
 }
 const existing=await vantoqeMessageRequest('follows?follower_id=eq.'+encodeURIComponent(myId)+'&following_id=eq.'+encodeURIComponent(target.id)+'&select=follower_id');
 const wasFollowing=!!existing?.length;
 const targetStats=S.followStats[username]||{followers:target.f||0,following:0};
 const ownStats=S.followStats[ME.h]||{followers:ME.f||0,following:0};
 if(wasFollowing){
  S.following.delete(username);S.followStats[username]={...targetStats,followers:Math.max(0,targetStats.followers-1)};S.followStats[ME.h]={...ownStats,following:Math.max(0,ownStats.following-1)};render();
  try{await vantoqeMessageRequest('follows?follower_id=eq.'+encodeURIComponent(myId)+'&following_id=eq.'+encodeURIComponent(target.id),'DELETE')}
  catch(error){S.following.add(username);S.followStats[username].followers++;S.followStats[ME.h].following++;render();throw error}
  return 'unfollowed';
 }
 S.following.add(username);S.followPending.delete(username);S.followStats[username]={...targetStats,followers:targetStats.followers+1};S.followStats[ME.h]={...ownStats,following:ownStats.following+1};render();
 try{await vantoqeMessageRequest('follows','POST',{follower_id:myId,following_id:target.id})}
 catch(error){S.following.delete(username);S.followStats[username].followers=Math.max(0,S.followStats[username].followers-1);S.followStats[ME.h].following=Math.max(0,S.followStats[ME.h].following-1);render();throw error}
 return 'followed';
}
async function syncIncomingFollowRequests(){
 if(!VANTOQE_SESSION?.user?.id||!S.activeId)return [];
 const myId=VANTOQE_SESSION.user.id;
 const requests=await vantoqeMessageRequest('follow_requests?target_id=eq.'+encodeURIComponent(myId)+'&status=eq.pending&select=requester_id,target_id,created_at&order=created_at.desc&limit=100');
 const ids=[...new Set((requests||[]).map(x=>x.requester_id).filter(Boolean))];
 if(!ids.length){S.incomingFollowRequests=[];return []}
 const profiles=await vantoqeMessageRequest('profiles?id=in.('+ids.join(',')+')&select=id,username,display_name,bio,website,creative_categories,avatar_path,account_visibility');
 (profiles||[]).forEach(cacheMessageProfile);
 const byId=new Map((profiles||[]).map(p=>[p.id,p]));
 S.incomingFollowRequests=(requests||[]).map(req=>{const p=byId.get(req.requester_id);return p?{requesterId:req.requester_id,username:p.username,createdAt:req.created_at}:null}).filter(Boolean);
 return S.incomingFollowRequests;
}
async function decideFollowRequest(d){
 if(!VANTOQE_SESSION?.user?.id)throw new Error('Sign in again to manage follow requests.');
 const requesterId=d.id,me=VANTOQE_SESSION.user.id;
 const req=S.incomingFollowRequests.find(x=>x.requesterId===requesterId);
 if(!req)throw new Error('This follow request is no longer pending.');
 const filter='requester_id=eq.'+encodeURIComponent(requesterId)+'&target_id=eq.'+encodeURIComponent(me)+'&status=eq.pending';
 if(d.v==='accept'){
  await vantoqeMessageRequest('follows','POST',{follower_id:requesterId,following_id:me});
  try{await vantoqeMessageRequest('follow_requests?'+filter,'PATCH',{status:'accepted',updated_at:new Date().toISOString()})}
  catch(error){try{await vantoqeMessageRequest('follows?follower_id=eq.'+encodeURIComponent(requesterId)+'&following_id=eq.'+encodeURIComponent(me),'DELETE')}catch(_){}throw error}
 }else{
  await vantoqeMessageRequest('follow_requests?'+filter,'PATCH',{status:'declined',updated_at:new Date().toISOString()});
 }
 await syncIncomingFollowRequests();
 await syncVantoqeFollowStats(ME.h);
 render();
 toast(d.v==='accept'?'Follow request accepted':'Follow request declined');
}
async function loadMessageCreators(){
 const rows=await vantoqeMessageRequest('profiles?select=id,username,display_name,bio,website,creative_categories,avatar_path&order=created_at.desc&limit=100');
 (rows||[]).forEach(cacheMessageProfile);return rows||[];
}
function cacheMessageProfile(p){
 if(!p?.username)return;
 const entry={id:p.id,h:p.username,n:p.display_name||p.username,bio:p.bio||'',sp:Array.isArray(p.creative_categories)&&p.creative_categories.length?p.creative_categories:['Creator'],link:p.website||'',img:null,f:0,acct:1,accountVisibility:p.account_visibility||'Public'};
 const at=PPL.findIndex(x=>x.h===entry.h);if(at>=0)PPL[at]=Object.assign(PPL[at],entry);else PPL.unshift(entry);
}
async function syncVantoqeMessages(){
 if(!VANTOQE_SESSION?.user?.id||!S.activeId)return;
 const myId=VANTOQE_SESSION.user.id;
 const memberships=await vantoqeMessageRequest('conversation_members?user_id=eq.'+encodeURIComponent(myId)+'&select=conversation_id');
 const threads=[];
 for(const membership of (memberships||[])){
  const cid=membership.conversation_id;
  const peers=await vantoqeMessageRequest('conversation_members?conversation_id=eq.'+encodeURIComponent(cid)+'&user_id=neq.'+encodeURIComponent(myId)+'&select=user_id&limit=1');
  if(!peers?.length)continue;
  const peerId=peers[0].user_id;
  const profiles=await vantoqeMessageRequest('profiles?id=eq.'+encodeURIComponent(peerId)+'&select=id,username,display_name,bio,website,creative_categories,avatar_path&limit=1');
  const profile=profiles?.[0];if(!profile?.username)continue;
  cacheMessageProfile(profile);
  const rows=await vantoqeMessageRequest('messages?conversation_id=eq.'+encodeURIComponent(cid)+'&select=id,sender_id,body,created_at,read_at,message_type,attachment_path,attachment_mime,duration_seconds&order=created_at.asc&limit=100');
  const msgs=await Promise.all((rows||[]).map(async m=>{let url=null;if(m.attachment_path){try{const token=await ensureVantoqeSession();const signedResponse=await fetch(VANTOQE_SUPABASE_URL+'/storage/v1/object/sign/vantoqe-messages/'+m.attachment_path.split('/').map(encodeURIComponent).join('/'),{method:'POST',headers:{apikey:VANTOQE_STORAGE_KEY,Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({expiresIn:3600})});if(!signedResponse.ok)throw new Error('Attachment preview unavailable');const signed=await signedResponse.json();url=signed?.signedURL?(signed.signedURL.startsWith('http')?signed.signedURL:VANTOQE_SUPABASE_URL+'/storage/v1'+signed.signedURL):null}catch(_){}}return {id:m.id,me:m.sender_id===myId,t:m.body||'',ts:Date.parse(m.created_at)||0,time:new Date(m.created_at).toLocaleTimeString([], {hour:'numeric',minute:'2-digit'}),seen:!!m.read_at,type:m.message_type,attachmentPath:m.attachment_path,mime:m.attachment_mime,duration:m.duration_seconds,url}}));
  threads.push({h:profile.username,conversationId:cid,msgs});
 }
 threads.sort((a,b)=>(b.msgs[b.msgs.length-1]?.ts||0)-(a.msgs[a.msgs.length-1]?.ts||0));
 S.threads=threads;return threads;
}
async function openCloudMessageThread(username){
 if(!VANTOQE_SESSION?.user?.id)throw new Error('Sign in again to send messages.');
 const rows=await vantoqeMessageRequest('profiles?username=eq.'+encodeURIComponent(username)+'&select=id,username,display_name,bio,website,creative_categories,avatar_path&limit=1');
 const peer=rows?.[0];if(!peer)throw new Error('This creator profile is no longer available.');
 if(peer.id===VANTOQE_SESSION.user.id)throw new Error('You cannot message your own account.');
 cacheMessageProfile(peer);
 const directKey=[VANTOQE_SESSION.user.id,peer.id].sort().join(':');
 let found=await vantoqeMessageRequest('conversations?direct_key=eq.'+encodeURIComponent(directKey)+'&select=id&limit=1');
 let conversation=found?.[0];
 if(!conversation){
  try{
   const created=await vantoqeMessageRequest('conversations','POST',{created_by:VANTOQE_SESSION.user.id,direct_key:directKey});
   conversation=created?.[0];if(!conversation)throw new Error('Conversation could not be created.');
   await vantoqeMessageRequest('conversation_members','POST',[{conversation_id:conversation.id,user_id:VANTOQE_SESSION.user.id},{conversation_id:conversation.id,user_id:peer.id}]);
  }catch(error){
   const retry=await vantoqeMessageRequest('conversations?direct_key=eq.'+encodeURIComponent(directKey)+'&select=id&limit=1').catch(()=>[]);
   if(retry?.[0])conversation=retry[0];else throw error;
  }
 }
 await syncVantoqeMessages();return conversation?.id;
}

async function vantoqeLiveApi(action,extra={}){const token=await ensureVantoqeSession();const r=await fetch(VANTOQE_LIVE_URL,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},body:JSON.stringify({action,...extra})});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'The live service could not complete that request.');return d}
async function vantoqeLiveGuestApi(action,extra={}){const r=await fetch(VANTOQE_LIVE_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...extra})});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Public live viewing is unavailable right now.');return d}
function liveKitClient(){if(!liveClientPromise)liveClientPromise=import('https://esm.sh/livekit-client@2.15.6').catch(()=>{liveClientPromise=null;throw new Error('Live video tools could not load. Check your internet connection and try again.')});return liveClientPromise}
function liveStageModal(role,title){
  const host=role==='host';
  openModal(`<div class="creation-form live-setup live-stage">
    <p class="eyebrow">${host?'YOU ARE BROADCASTING':'LIVE SESSION'}</p><h2>${esc(title||'Live session')}</h2>
    <div class="live-stage-frame">
      <video id="vantoqe-live-video" autoplay playsinline ${host?'muted':''}></video>
      <div id="vantoqe-live-wait" class="live-video-wait">Connecting to live video…</div>
      <div id="vantoqe-live-reaction-layer" class="live-reaction-layer" aria-live="off"></div>
      <div class="live-stage-top"><span class="live-status-pill"><i></i> LIVE</span>${host?'<button class="live-flip-camera" data-act="flipLiveCamera" aria-label="Switch front or rear camera">↻ Flip camera</button>':''}</div>
    </div>
    ${role==='guest'?'':'<div class="live-reaction-controls" aria-label="Send a reaction">'+['❤️','👏','🔥','😂','😍','😮'].map(x=>'<button type="button" data-act="sendLiveReaction" data-id="'+x+'" aria-label="Send '+x+' reaction">'+x+'</button>').join('')+'</div>'}
    <p id="vantoqe-live-status" class="sub live-status-text">${role==='guest'?'Watching as a guest. Sign in to react.':'Connecting camera and microphone…'}</p>
    <p id="vantoqe-live-error" class="err" role="alert"></p>
    ${host?'<button class="btn block lift" data-act="endLiveNow">End live session</button>':'<button class="btn ghost block" data-act="leaveLiveNow">Leave live session</button>'}
  </div>`);
}
async function connectLiveRoom(payload,role){
  const kit=await liveKitClient(),room=new kit.Room({adaptiveStream:true,dynacast:true});
  liveRoom=room;liveStreamId=payload.stream.id;liveRole=role;
  room.on(kit.RoomEvent.TrackSubscribed,(track)=>{
    if(track.kind==='video'){const el=$('#vantoqe-live-video');if(el){track.attach(el);el.style.display='block'}}
    else if(track.kind==='audio')track.attach();
    const wait=$('#vantoqe-live-wait');if(wait)wait.style.display='none';
  });
  room.on(kit.RoomEvent.TrackUnsubscribed,(track)=>track.detach());
  room.on(kit.RoomEvent.Disconnected,()=>{const status=$('#vantoqe-live-status');if(status)status.textContent='You have left the live session.';if(liveRoom===room)liveRoom=null});
  await room.connect(payload.serverUrl,payload.token);
  if(role==='host'){
    const tracks=await kit.createLocalTracks({audio:true,video:{facingMode:liveFacingMode,resolution:{width:720,height:1280}}});
    for(const track of tracks){
      await room.localParticipant.publishTrack(track);
      if(track.kind==='video'){
        liveVideoTrack=track;
        const el=$('#vantoqe-live-video');if(el){track.attach(el);el.muted=true;const wait=$('#vantoqe-live-wait');if(wait)wait.style.display='none'}
      }
    }
    const status=$('#vantoqe-live-status');if(status)status.textContent='Your camera and microphone are live. Viewers can now join.';
  }else{
    const status=$('#vantoqe-live-status');if(status)status.textContent='Connected. Waiting for the broadcaster’s video…';
  }
  startLiveInteractionPolling();
}
async function startLiveSession(){const title=$('#live-title')?.value.trim(),audience=$('input[name="live-audience"]:checked')?.value||'followers',err=$('#err');if(!title){if(err)err.textContent='Add a title for your live session.';return}const btn=$('[data-act="startLive"]');if(btn){btn.disabled=true;btn.textContent='Starting…'}try{await ensureVantoqeSession();liveFacingMode='user';const payload=await vantoqeLiveApi('start',{title,audience});liveStageModal('host',title);await connectLiveRoom(payload,'host');refreshLiveHome(true)}catch(e){if(liveRoom||liveStreamId){await endLiveSession(true)}else if($('#modal').classList.contains('on')){const el=$('#err');if(el)el.textContent=e.message}else toast(e.message);if(btn){btn.disabled=false;btn.textContent='Start live'}}}
async function flipLiveCamera(){if(liveRole!=='host'||!liveVideoTrack)return toast('Camera switching is available to the broadcaster.');const next=liveFacingMode==='user'?'environment':'user';const b=$('[data-act="flipLiveCamera"]');if(b)b.disabled=true;try{await liveVideoTrack.restartTrack({facingMode:next});liveFacingMode=next;const el=$('#vantoqe-live-video');if(el){liveVideoTrack.attach(el);el.muted=true}toast(next==='environment'?'Rear camera':'Front camera')}catch(e){const er=$('#vantoqe-live-error');if(er)er.textContent='Could not switch cameras. Your live session is still running.'}finally{if(b)b.disabled=false}}
function renderLiveReaction(reaction,username){const layer=$('#vantoqe-live-reaction-layer');if(!layer)return;const el=document.createElement('span');el.className='live-floating-reaction';el.textContent=reaction;el.setAttribute('aria-label',username+' reacted');el.style.left=(12+Math.random()*76)+'%';layer.appendChild(el);setTimeout(()=>el.remove(),2600)}
function renderLiveComments(comments){const list=$('#live-comment-list');if(!list)return;const atBottom=!list.dataset.loaded||(list.scrollHeight-list.scrollTop-list.clientHeight<28);list.innerHTML=comments.length?comments.map(c=>'<p class="live-comment"><b>@'+esc(c.author?.username||'creator')+'</b> '+esc(c.body)+'</p>').join(''):'<p class="sub">No comments yet. Start the conversation.</p>';if(atBottom)list.scrollTop=list.scrollHeight;list.dataset.loaded='1'}
function updateLiveCommentCount(count){const b=$('#live-comment-count');if(b)b.textContent=count+' '+(count===1?'comment':'comments')}
async function refreshLiveInteractions(){if(!liveStreamId)return;try{const snap=liveRole==='guest'?await vantoqeLiveGuestApi('guestSnapshot',{streamId:liveStreamId}):await vantoqeLiveApi('snapshot',{streamId:liveStreamId});(snap.reactions||[]).forEach(r=>{if(!liveSeenReactionIds.has(r.id)){liveSeenReactionIds.add(r.id);renderLiveReaction(r.reaction,r.username||'A viewer')}})}catch(e){if(!/ended|unavailable|followers/.test(e.message||'')){const er=$('#vantoqe-live-error');if(er)er.textContent=e.message}}}
function startLiveInteractionPolling(){stopLiveInteractionPolling();liveSeenReactionIds.clear();refreshLiveInteractions();liveInteractionTimer=setInterval(refreshLiveInteractions,2200)}
function stopLiveInteractionPolling(){if(liveInteractionTimer){clearInterval(liveInteractionTimer);liveInteractionTimer=null}}
async function sendLiveReaction(reaction){if(!liveStreamId)return;renderLiveReaction(reaction,'You');try{const result=await vantoqeLiveApi('react',{streamId:liveStreamId,reaction});if(result.id)liveSeenReactionIds.add(result.id)}catch(e){const er=$('#vantoqe-live-error');if(er)er.textContent=e.message}}
async function sendLiveComment(){const input=$('#live-comment-input'),body=input?.value.trim();if(!body)return toast('Write a comment first.');const btn=$('[data-act="sendLiveComment"]');if(btn)btn.disabled=true;try{await vantoqeLiveApi('comment',{streamId:liveStreamId,body});if(input)input.value='';await refreshLiveInteractions()}catch(e){const er=$('#vantoqe-live-error');if(er)er.textContent=e.message}finally{if(btn)btn.disabled=false}}
function toggleLiveComments(){const panel=$('#live-comments-panel');if(!panel)return;panel.hidden=!panel.hidden;if(!panel.hidden){const input=$('#live-comment-input');if(input)input.focus({preventScroll:true})}}
async function refreshLiveHome(silent=true){if(!S.activeId||S.route.name!=='home'||liveHomeBusy)return;liveHomeBusy=true;try{const result=await vantoqeLiveApi('list');const next=result.streams||[];const old=liveHomeStreams.map(x=>x.id+':'+x.title).join('|'),fresh=next.map(x=>x.id+':'+x.title).join('|');liveHomeStreams=next;if(old!==fresh&&S.route.name==='home'){$('#view').innerHTML=vHome();scheduleSave()}}catch(e){if(!silent)toast(e.message)}finally{liveHomeBusy=false}}
setInterval(()=>{if(S.activeId&&S.route.name==='home')refreshLiveHome(true)},15000);
async function endLiveSession(callServer=true){const room=liveRoom,streamId=liveStreamId,role=liveRole;stopLiveInteractionPolling();liveRoom=null;liveStreamId=null;liveRole=null;liveVideoTrack=null;try{if(room){room.localParticipant?.trackPublications?.forEach(p=>p.track?.stop());await room.disconnect()}}catch(_){}if(callServer&&role==='host'&&streamId){try{await vantoqeLiveApi('end',{streamId})}catch(e){toast(e.message)}}closeModal();if(callServer)toast('Live session ended.');if(S.activeId&&S.route.name==='home')refreshLiveHome(true)}
async function browseLiveSessions(guestMode=false){try{const result=guestMode?await vantoqeLiveGuestApi('list'):await vantoqeLiveApi('list'),streams=result.streams||[];openModal('<div class="creation-form"><p class="eyebrow">VANTOQE LIVE</p><h2>Live now</h2>'+(streams.length?streams.map(s=>'<button class="card th" style="width:100%;text-align:left;margin:8px 0" data-act="joinLive" data-guest="'+(guestMode?'1':'0')+'" data-id="'+esc(s.id)+'"><span class="pill" style="color:#fff;background:#c6384b">● LIVE</span><b style="display:block;margin-top:8px">'+esc(s.title)+'</b><span class="sub">@'+esc(s.host?.username||'creator')+' · '+esc(s.host?.display_name||'Creator')+'</span></button>').join(''):'<p class="sub">No public live sessions right now.</p>')+(guestMode?'<p class="sub mt">You can watch without an account. Sign in to react.</p>':'')+'<button class="btn ghost block mt" data-act="closeModal">Close</button></div>')}catch(e){openModal('<h2>Live sessions</h2><p class="err">'+esc(e.message)+'</p><button class="btn ghost block" data-act="closeModal">Close</button>')}}
async function joinLiveSession(id,guestMode=false){try{const payload=guestMode?await vantoqeLiveGuestApi('join',{streamId:id}):await vantoqeLiveApi('join',{streamId:id});const role=guestMode?'guest':'viewer';liveStageModal(role,payload.stream.title);await connectLiveRoom(payload,role)}catch(e){const el=$('#err');if(el)el.textContent=e.message;else toast(e.message)}}

/* actions */

/* Vantoqe Shots — clean recording, editing and publishing flow */
const SHOT_MAX_SECONDS=1200,SHOT_MAX_BYTES=50*1024*1024;
let shotRecorder=null,shotCameraStream=null,shotAudioTrack=null,shotRecordStream=null,shotCanvas=null,shotDrawRaf=0;
let shotChunks=[],shotClips=[],shotClipDurations=[],shotClipPreviewUrl=null,shotStartedAt=0,shotElapsed=0,shotClock=null,shotPausedAt=0,shotPausedTotal=0,shotDiscardOnStop=false,shotFacingMode='user';
function shotFormat(n){n=Math.max(0,Math.floor(n||0));return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
function shotReleaseMedia(){
 if(shotDrawRaf)cancelAnimationFrame(shotDrawRaf);shotDrawRaf=0;
 if(shotClock){clearInterval(shotClock);shotClock=null}
 [shotCameraStream,shotRecordStream].forEach(s=>s&&s.getTracks().forEach(t=>{try{t.stop()}catch(_){}}));
 if(shotAudioTrack)try{shotAudioTrack.stop()}catch(_){}
 shotCameraStream=null;shotAudioTrack=null;shotRecordStream=null;shotCanvas=null;
}
function shotStopCleanup(){
 shotDiscardOnStop=true;
 if(shotRecorder&&shotRecorder.state!=='inactive'){try{shotRecorder.stop()}catch(_){}}
 else shotReleaseMedia();
 shotChunks=[];
}
function shotStartMenu(){
 shotStopCleanup();shotClips=[];shotClipDurations=[];if(shotClipPreviewUrl){URL.revokeObjectURL(shotClipPreviewUrl);shotClipPreviewUrl=null}
 openModal('<div class="creation-form shot-create"><p class="eyebrow">VIDEO STORYTELLING</p><h2>Create a Shot</h2><p class="creation-intro">Record a new video or choose one from your gallery.</p><button class="shot-choice" data-act="startShotRecord"><span class="shot-choice-icon">'+ic('camera',26)+'</span><span><b>Record</b><small>Use your phone camera</small></span>'+ic('chev',18)+'</button><button class="shot-choice" data-act="chooseShotUpload"><span class="shot-choice-icon">'+ic('image',26)+'</span><span><b>Upload</b><small>Choose an existing video</small></span>'+ic('chev',18)+'</button><input id="shot-file" type="file" accept="video/mp4,video/webm,video/quicktime" hidden><p class="err" id="err" role="alert"></p></div>');
}
function shotDrawCameraFrame(){
 const v=$('#shot-camera-preview'),c=shotCanvas;
 if(c&&v&&v.readyState>=2&&v.videoWidth&&v.videoHeight){
  const x=c.getContext('2d'),scale=Math.max(c.width/v.videoWidth,c.height/v.videoHeight),w=c.width/scale,h=c.height/scale;
  x.drawImage(v,(v.videoWidth-w)/2,(v.videoHeight-h)/2,w,h,0,0,c.width,c.height);
 }
 if(shotRecorder&&shotRecorder.state!=='inactive')shotDrawRaf=requestAnimationFrame(shotDrawCameraFrame);
}
async function shotStartRecording(){
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){toast('Camera recording is not supported on this device.');return}
 try{
  if(window.vantoqeRequestAppPermissions)await window.vantoqeRequestAppPermissions(['camera','microphone']);
  const raw=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:shotFacingMode},width:{ideal:720},height:{ideal:1280}},audio:{echoCancellation:true,noiseSuppression:true}});
  shotCameraStream=new MediaStream(raw.getVideoTracks());shotAudioTrack=raw.getAudioTracks()[0]||null;
  shotCanvas=document.createElement('canvas');shotCanvas.width=720;shotCanvas.height=1280;
  if(!shotCanvas.captureStream)throw new Error('Camera video recording is not supported by this Android WebView. Update Android System WebView and try again.');
  shotRecordStream=shotCanvas.captureStream(30);if(shotAudioTrack)shotRecordStream.addTrack(shotAudioTrack);
  shotChunks=[];shotElapsed=0;shotPausedAt=0;shotPausedTotal=0;shotStartedAt=Date.now();shotDiscardOnStop=false;
  openModal('<div class="shot-recorder"><div class="row between"><h2>Record a Shot</h2><b class="shot-rec-indicator">● REC</b></div><video id="shot-camera-preview" autoplay muted playsinline></video><div class="row between"><strong id="shot-record-time" class="shot-record-time">00:00</strong><button class="btn ghost sm" data-act="flipShotCamera">Flip camera</button></div><div class="shot-record-actions"><button class="btn ghost" data-act="pauseShotRecord">Pause</button><button class="btn lift" data-act="stopShotRecord">Finish</button><button class="btn ghost" data-act="cancelShotRecord">Cancel</button></div><p class="sub">Pause and resume to record in sections.</p><p class="err" id="err" role="alert"></p></div>');
  const preview=$('#shot-camera-preview');if(!preview)throw new Error('Camera preview could not be opened.');
  preview.srcObject=shotCameraStream;await preview.play();
  const mime=['video/webm;codecs=vp8,opus','video/webm;codecs=vp8','video/webm','video/mp4'].find(x=>MediaRecorder.isTypeSupported(x))||'';
  const rec=new MediaRecorder(shotRecordStream,mime?{mimeType:mime,videoBitsPerSecond:900000,audioBitsPerSecond:96000}:{videoBitsPerSecond:900000,audioBitsPerSecond:96000});
  shotRecorder=rec;rec.ondataavailable=e=>{if(e.data?.size)shotChunks.push(e.data)};
  rec.onerror=()=>{const er=$('#err');if(er)er.textContent='Recording stopped because the browser reported an error.'};
  rec.onstop=()=>{
   const blob=new Blob(shotChunks,{type:rec.mimeType||'video/webm'}),duration=Math.min(SHOT_MAX_SECONDS,Math.max(1,Math.round((Date.now()-shotStartedAt-shotPausedTotal)/1000))),discard=shotDiscardOnStop;
   shotRecorder=null;shotChunks=[];shotReleaseMedia();if(discard)return;
   if(!blob.size){toast('No video was recorded. Please try again.');return}
   shotClips.push(blob);shotClipDurations.push(duration);shotClipReview();
  };
  rec.start(1000);shotDrawCameraFrame();
  shotClock=setInterval(()=>{
   if(!shotRecorder||shotRecorder.state==='inactive')return;
   if(shotRecorder.state==='recording')shotElapsed=(Date.now()-shotStartedAt-shotPausedTotal)/1000;
   const t=$('#shot-record-time');if(t)t.textContent=shotFormat(shotElapsed);
   if(shotClipDurations.reduce((a,b)=>a+b,0)+shotElapsed>=SHOT_MAX_SECONDS){toast('Video too long.');shotStopRecording()}
  },250);
 }catch(e){shotReleaseMedia();shotRecorder=null;const er=$('#err');if(er)er.textContent=e.message||'Camera and microphone permission is needed to record.'}
}
function shotClipReview(){
 const total=shotClipDurations.reduce((a,b)=>a+b,0),last=shotClips[shotClips.length-1];
 if(shotClipPreviewUrl){URL.revokeObjectURL(shotClipPreviewUrl);shotClipPreviewUrl=null}
 const preview=last?(shotClipPreviewUrl=URL.createObjectURL(last)):'';
 openModal('<div class="shot-clip-review"><p class="eyebrow">VIDEO STORYTELLING</p><h2>Your Shot clips</h2><p class="sub">'+shotClips.length+' clip'+(shotClips.length===1?'':'s')+' · '+shotFormat(total)+' total</p>'+(preview?'<video class="shot-clip-preview" src="'+preview+'" controls playsinline></video>':'<div class="shot-clip-empty">Record your first clip to begin.</div>')+'<div class="shot-clip-actions">'+(total<SHOT_MAX_SECONDS?'<button class="btn ghost" data-act="addShotClip">Add another clip</button>':'')+(shotClips.length?'<button class="btn ghost" data-act="deleteLastShotClip">Delete last clip</button>':'')+'<button class="btn lift" data-act="continueShotClips" '+(!shotClips.length?'disabled':'')+'>Preview and edit</button></div><button class="btn ghost block" data-act="cancelShotClipFlow">Cancel</button><p class="err" id="err" role="alert"></p></div>');
}
function shotAddClip(){if(shotClipDurations.reduce((a,b)=>a+b,0)>=SHOT_MAX_SECONDS){toast('Video too long.');return}shotStartRecording()}
function shotDeleteLastClip(){if(!shotClips.length)return;shotClips.pop();shotClipDurations.pop();shotClipReview()}
async function shotCombineClips(clips){
 if(clips.length===1)return clips[0];
 if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream)throw new Error('This device cannot combine video clips. Update Android System WebView and try again.');
 const canvas=document.createElement('canvas');canvas.width=720;canvas.height=1280;
 const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Video editing is unavailable on this device.');
 const stream=canvas.captureStream(30),AudioCtx=window.AudioContext||window.webkitAudioContext;
 let audioCtx=null,destination=null,recorder=null,raf=0;
 if(AudioCtx){audioCtx=new AudioCtx();destination=audioCtx.createMediaStreamDestination();destination.stream.getAudioTracks().forEach(t=>stream.addTrack(t));await audioCtx.resume()}
 const mime=['video/webm;codecs=vp8,opus','video/webm;codecs=vp8','video/webm','video/mp4'].find(x=>MediaRecorder.isTypeSupported(x))||'';
 const parts=[];
 try{
  recorder=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:850000,audioBitsPerSecond:96000}:{videoBitsPerSecond:850000,audioBitsPerSecond:96000});
  recorder.ondataavailable=e=>{if(e.data?.size)parts.push(e.data)};
  const stopped=new Promise(resolve=>recorder.onstop=()=>resolve(new Blob(parts,{type:recorder.mimeType||mime||'video/webm'})));
  recorder.start(1000);
  for(const clip of clips){
   const url=URL.createObjectURL(clip),video=document.createElement('video');video.preload='auto';video.playsInline=true;video.src=url;
   await new Promise((resolve,reject)=>{video.onloadedmetadata=resolve;video.onerror=()=>reject(new Error('A recorded clip could not be opened.'))});
   let source=null;if(audioCtx&&destination){try{source=audioCtx.createMediaElementSource(video);source.connect(destination)}catch(_){}}
   const ended=new Promise((resolve,reject)=>{video.onended=resolve;video.onerror=()=>reject(new Error('A recorded clip could not be played.'))});
   const draw=()=>{if(video.readyState>=2&&video.videoWidth&&video.videoHeight){const scale=Math.max(canvas.width/video.videoWidth,canvas.height/video.videoHeight),w=canvas.width/scale,h=canvas.height/scale;ctx.drawImage(video,(video.videoWidth-w)/2,(video.videoHeight-h)/2,w,h,0,0,canvas.width,canvas.height)}if(!video.ended)raf=requestAnimationFrame(draw)};
   await video.play();draw();await ended;if(raf)cancelAnimationFrame(raf);raf=0;
   try{source?.disconnect()}catch(_){}video.pause();video.removeAttribute('src');video.load();URL.revokeObjectURL(url);
  }
  recorder.stop();const blob=await stopped;if(!blob.size)throw new Error('The clips could not be combined. Please try again.');return blob;
 }finally{
  if(raf)cancelAnimationFrame(raf);if(recorder&&recorder.state!=='inactive')try{recorder.stop()}catch(_){}
  stream.getTracks().forEach(t=>t.stop());if(destination)destination.stream.getTracks().forEach(t=>t.stop());if(audioCtx)try{await audioCtx.close()}catch(_){}
 }
}
async function shotContinueClips(){
 if(!shotClips.length)return;
 const button=$('[data-act="continueShotClips"]'),err=$('#err');if(button){button.disabled=true;button.textContent='Combining clips…'}
 try{
  const blob=await shotCombineClips(shotClips);if(blob.size>SHOT_MAX_BYTES)throw new Error('The combined video is larger than the 50 MB upload limit. Record shorter clips.');
  const type=blob.type||shotClips[0].type||'video/webm',duration=shotClipDurations.reduce((a,b)=>a+b,0),url=URL.createObjectURL(blob);
  if(shotClipPreviewUrl){URL.revokeObjectURL(shotClipPreviewUrl);shotClipPreviewUrl=null}
  S.shotDraft={blob,url,type,duration,caption:'',text:'',sticker:'',textPosition:{x:8,y:38},stickerPosition:{x:8,y:38},textSize:24,stickerSize:42,filter:'none',glitter:false,trimStart:0,trimEnd:duration,musicUrl:'',musicName:'',originalVolume:100,musicVolume:70};
  shotClips=[];shotClipDurations=[];shotRenderEditor();
 }catch(e){if(err)err.textContent=e.message||'Could not combine clips.';if(button){button.disabled=false;button.textContent='Preview and edit'}}
}
function shotCancelClipFlow(){shotClips=[];shotClipDurations=[];if(shotClipPreviewUrl){URL.revokeObjectURL(shotClipPreviewUrl);shotClipPreviewUrl=null}closeModal()}
function shotPauseRecording(){if(shotRecorder?.state==='recording'){shotPausedAt=Date.now();shotRecorder.pause();const b=document.querySelector('[data-act="pauseShotRecord"]');if(b){b.dataset.act='resumeShotRecord';b.textContent='Resume'}}}
function shotResumeRecording(){if(shotRecorder?.state==='paused'){shotPausedTotal+=Date.now()-shotPausedAt;shotPausedAt=0;shotRecorder.resume();const b=document.querySelector('[data-act="resumeShotRecord"]');if(b){b.dataset.act='pauseShotRecord';b.textContent='Pause'}}}
function shotStopRecording(){if(!shotRecorder||shotRecorder.state==='inactive')return;if(shotRecorder.state==='paused'&&shotPausedAt){shotPausedTotal+=Date.now()-shotPausedAt;shotPausedAt=0}if(shotClock){clearInterval(shotClock);shotClock=null}shotRecorder.stop()}
function shotCancelRecording(){shotStopCleanup();closeModal()}
async function shotFlipCamera(){
 if(!shotCameraStream)return;
 try{shotFacingMode=shotFacingMode==='user'?'environment':'user';const next=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:shotFacingMode},width:{ideal:720},height:{ideal:1280}},audio:false});const old=shotCameraStream;shotCameraStream=new MediaStream(next.getVideoTracks());old.getTracks().forEach(t=>t.stop());const v=$('#shot-camera-preview');if(v){v.srcObject=shotCameraStream;await v.play().catch(()=>{})}}
 catch(_){toast('Could not switch cameras. Check camera permission and try again.')}
}
function shotLoadFile(f,input){
 const er=$('#err');if(!f)return;
 if(String(f.type||'').indexOf('video/')!==0){if(er)er.textContent='Choose an MP4, WebM or QuickTime video.';input.value='';return}
 if(f.size>SHOT_MAX_BYTES){if(er)er.textContent='This video is larger than the current 50 MB upload limit.';input.value='';return}
 const url=URL.createObjectURL(f),v=document.createElement('video');v.preload='metadata';
 v.onloadedmetadata=()=>{const duration=Number(v.duration)||0;if(duration>SHOT_MAX_SECONDS){if(er)er.textContent='Video too long.';URL.revokeObjectURL(url);input.value='';return}if(!duration||!Number.isFinite(duration)){if(er)er.textContent='This video could not be read.';URL.revokeObjectURL(url);return}S.shotDraft={blob:f,url,type:f.type,duration,caption:'',text:'',sticker:'',textPosition:{x:8,y:38},stickerPosition:{x:8,y:38},textSize:24,stickerSize:42,filter:'none',glitter:false,trimStart:0,trimEnd:duration,musicUrl:'',musicName:'',originalVolume:100,musicVolume:70};shotRenderEditor()};
 v.onerror=()=>{if(er)er.textContent='This video could not be opened.';URL.revokeObjectURL(url)};v.src=url;
}
function shotOpenTool(name){
 const d=S.shotDraft,p=$('#shot-tool-panel');if(!d||!p)return;
 const html={
  text:'<label for="shot-text-input">Text on video</label><input id="shot-text-input" maxlength="90" value="'+esc(d.text)+'" placeholder="Add text"><button class="btn sm" data-act="shotApplyTool" data-id="text">Apply text</button><p class="sub">Drag text to move it; use its corner handle to resize.</p>',
  captions:'<label for="shot-caption-input">Caption</label><textarea id="shot-caption-input" maxlength="200" placeholder="Write a caption">'+esc(d.caption)+'</textarea><button class="btn sm" data-act="shotApplyTool" data-id="captions">Apply caption</button><p class="sub">Captions stay fixed at the bottom-left and cannot be resized.</p>',
  stickers:'<p class="sub">Choose a sticker</p><div class="shot-sticker-grid">'+['✨','❤️','⭐','🔥','👏','🌈','🎨','🌸','😂','💫','🎵','🙌'].map(x=>'<button class="shot-sticker" data-act="shotApplyTool" data-id="sticker:'+x+'">'+x+'</button>').join('')+'</div><p class="sub">Drag a sticker to move it; resize it with the corner handle.</p>',
  glitter:'<p>Glitter effect</p><button class="btn sm" data-act="shotApplyTool" data-id="glitter">'+(d.glitter?'Turn glitter off':'Turn glitter on')+'</button>',
  filters:'<p class="sub">Choose a look</p><div class="shot-filter-grid">'+['none','warm','mono','dream','vivid'].map(x=>'<button class="chip" data-act="shotApplyTool" data-id="filter:'+x+'">'+(x==='none'?'Original':x[0].toUpperCase()+x.slice(1))+'</button>').join('')+'</div>',
  music:'<button class="btn sm ghost" data-act="shotUseLibraryTrack">Use Vantoqe soundtrack</button><label for="shot-music-file">Or choose music or a sound file</label><input id="shot-music-file" type="file" accept="audio/*"><p class="sub">'+(d.musicName?'Selected: '+esc(d.musicName):'Choose the built-in Vantoqe track or add a sound file from your device.')+'</p><label for="shot-original-volume">Original video volume</label><input id="shot-original-volume" type="range" min="0" max="100" value="'+d.originalVolume+'"><label for="shot-music-volume">Music volume</label><input id="shot-music-volume" type="range" min="0" max="100" value="'+d.musicVolume+'"><button class="btn sm" data-act="shotApplyTool" data-id="music">Preview music mix</button><p class="sub">Music and original sound are mixed into the published video.</p>'
 };
 p.innerHTML=html[name]||'';p.dataset.tool=name;
}
function shotApply(action){
 const d=S.shotDraft;if(!d)return;
 if(action==='text')d.text=$('#shot-text-input')?.value.trim()||'';
 else if(action==='captions')d.caption=$('#shot-caption-input')?.value.trim()||'';
 else if(action.indexOf('sticker:')===0)d.sticker=action.slice(8);
 else if(action==='glitter')d.glitter=!d.glitter;
 else if(action.indexOf('filter:')===0)d.filter=action.slice(7);
 else if(action==='music'){d.originalVolume=Number($('#shot-original-volume')?.value||100);d.musicVolume=Number($('#shot-music-volume')?.value||70);const v=$('#shot-preview');if(v)v.volume=d.originalVolume/100;if(d.musicUrl){const au=new Audio(d.musicUrl);au.volume=d.musicVolume/100;au.play().catch(()=>{});setTimeout(()=>{au.pause();au.currentTime=0},2500)}}
 shotRenderEditor();if(action.indexOf('sticker:')===0)shotOpenTool('stickers');if(action.indexOf('filter:')===0)shotOpenTool('filters');if(action==='music')shotOpenTool('music');
}
function shotRenderEditor(){
 const d=S.shotDraft;if(!d)return;
 const toolbar=[['text','book','Text'],['captions','book','Captions'],['stickers','shapes','Stickers'],['glitter','star','Glitter'],['filters','filter','Filters'],['music','music','Music']];
 const tools=toolbar.map(x=>'<button data-act="shotTool" data-id="'+x[0]+'" aria-label="'+x[2]+'"><span>'+ic(x[1],19)+'</span><small>'+x[2]+'</small></button>').join('');
 const tp=d.textPosition||{x:8,y:38},sp=d.stickerPosition||{x:8,y:38};
 const text=d.text?'<div class="shot-movable shot-text" data-movable="text" style="left:'+tp.x+'%;top:'+tp.y+'%;font-size:'+d.textSize+'px">'+esc(d.text)+'<span class="shot-resize">↘</span></div>':'';
 const sticker=d.sticker?'<div class="shot-movable shot-sticker-overlay" data-movable="sticker" style="left:'+sp.x+'%;top:'+sp.y+'%;font-size:'+d.stickerSize+'px">'+esc(d.sticker)+'<span class="shot-resize">↘</span></div>':'';
 const caption=d.caption?'<div class="shot-caption-overlay">'+esc(d.caption)+'</div>':'';
 openModal('<div class="shot-editor"><div class="row between"><div><p class="eyebrow">SHOT EDITOR</p><h2>Preview your Shot</h2></div><button class="btn sm ghost" data-act="shotCancel">Discard</button></div><div class="shot-stage-wrap"><div class="shot-stage filter-'+esc(d.filter)+' '+(d.glitter?'has-glitter':'')+'" id="shot-stage"><video id="shot-preview" src="'+d.url+'" playsinline controls></video>'+text+sticker+caption+'</div><div class="shot-toolbar">'+tools+'</div></div><div class="shot-trim"><div class="row between"><b>Trim video</b><span class="sub">'+shotFormat(d.trimStart)+' – '+shotFormat(d.trimEnd)+'</span></div><label>Start<input id="shot-trim-start" type="range" min="0" max="'+d.duration+'" step=".1" value="'+d.trimStart+'"></label><label>End<input id="shot-trim-end" type="range" min="0" max="'+d.duration+'" step=".1" value="'+d.trimEnd+'"></label></div><div id="shot-tool-panel" class="shot-tool-panel"></div><p class="err" id="err" role="alert"></p><button class="btn block lift" data-act="shotPublish">Publish Shot</button></div>');
 const v=$('#shot-preview');if(v)v.volume=d.originalVolume/100;
}
async function shotExportTrim(d){
 const needsTrim=d.trimStart>.05||d.trimEnd<d.duration-.15,needsMusic=!!d.musicUrl;if(!needsTrim&&!needsMusic)return d.blob;
 const video=document.createElement('video');video.src=d.url;video.playsInline=true;video.preload='auto';
 await new Promise((resolve,reject)=>{video.onloadedmetadata=resolve;video.onerror=()=>reject(new Error('Video could not be prepared for export.'))});
 const canvas=document.createElement('canvas');canvas.width=720;canvas.height=1280;const ctx=canvas.getContext('2d');
 const AudioCtx=window.AudioContext||window.webkitAudioContext;if(!ctx||!canvas.captureStream||!AudioCtx)throw new Error('Video editing export is not supported on this device.');
 const audioCtx=new AudioCtx(),dest=audioCtx.createMediaStreamDestination(),source=audioCtx.createMediaElementSource(video),gain=audioCtx.createGain();
 gain.gain.value=(d.originalVolume==null?100:d.originalVolume)/100;source.connect(gain);gain.connect(dest);
 let music=null;if(d.musicUrl){music=new Audio(d.musicUrl);music.loop=true;const ms=audioCtx.createMediaElementSource(music),mg=audioCtx.createGain();mg.gain.value=(d.musicVolume==null?70:d.musicVolume)/100;ms.connect(mg);mg.connect(dest)}
 const stream=canvas.captureStream(30);dest.stream.getAudioTracks().forEach(t=>stream.addTrack(t));
 const mime=['video/webm;codecs=vp8,opus','video/webm','video/mp4'].find(x=>MediaRecorder.isTypeSupported(x))||'';
 const rec=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:900000,audioBitsPerSecond:96000}:{videoBitsPerSecond:900000,audioBitsPerSecond:96000}),parts=[];
 rec.ondataavailable=e=>{if(e.data?.size)parts.push(e.data)};const stopped=new Promise(resolve=>rec.onstop=()=>resolve(new Blob(parts,{type:rec.mimeType||'video/webm'})));
 let raf=0;
 try{
  await audioCtx.resume();video.currentTime=d.trimStart;await new Promise(resolve=>{if(Math.abs(video.currentTime-d.trimStart)<.02)return resolve();video.onseeked=resolve});
  const draw=()=>{if(video.readyState>=2&&video.videoWidth&&video.videoHeight){const scale=Math.max(canvas.width/video.videoWidth,canvas.height/video.videoHeight),w=canvas.width/scale,h=canvas.height/scale;ctx.drawImage(video,(video.videoWidth-w)/2,(video.videoHeight-h)/2,w,h,0,0,canvas.width,canvas.height)}if(video.currentTime>=d.trimEnd){video.pause();if(music)music.pause();if(rec.state!=='inactive')rec.stop();return}raf=requestAnimationFrame(draw)};
  rec.start(1000);await video.play();if(music)await music.play().catch(()=>{});draw();const blob=await stopped;if(!blob.size)throw new Error('The edited video could not be exported. Please try again.');return blob;
 }finally{if(raf)cancelAnimationFrame(raf);video.pause();if(music)music.pause();if(rec.state!=='inactive')try{rec.stop()}catch(_){}stream.getTracks().forEach(t=>t.stop());dest.stream.getTracks().forEach(t=>t.stop());try{await audioCtx.close()}catch(_){}}
}
function shotOverlayMeta(raw,pos,size){try{const o=JSON.parse(raw);if(o&&typeof o==='object'&&Object.prototype.hasOwnProperty.call(o,'text'))return o}catch(_){}return {text:raw||'',position:pos,size:size}}
async function shotPublish(){
 const d=S.shotDraft,e=$('#err');if(!d)return;if(d.trimEnd<=d.trimStart){if(e)e.textContent='Choose a valid video section.';return}
 const b=document.querySelector('[data-act="shotPublish"]');if(b){b.disabled=true;b.textContent='Preparing video…'}let uploadedPath=null;
 try{
  const token=await ensureVantoqeSession(),userId=VANTOQE_SESSION?.user?.id;if(!userId)throw new Error('Sign in again before publishing a Shot.');
  const blob=await shotExportTrim(d);if(blob.size>SHOT_MAX_BYTES)throw new Error('This edited video is larger than the current 50 MB upload limit. Shorten it or use a smaller source video.');
  const mime=(blob.type||d.type||'video/webm').split(';')[0].toLowerCase(),ext=mime==='video/mp4'?'mp4':mime==='video/quicktime'?'mov':'webm',path=userId+'/'+Date.now()+'-'+(crypto.randomUUID?crypto.randomUUID():Math.random().toString(36).slice(2))+'.'+ext;
  if(b)b.textContent='Uploading 0%';await uploadShotToCloud(blob,path,token,(sent,total)=>{if(b)b.textContent='Uploading '+Math.min(100,Math.round(sent/Math.max(1,total)*100))+'%'});
  uploadedPath=path;if(b)b.textContent='Saving Shot…';
  const record={creator_id:userId,caption:d.caption||'',media_path:path,tags:[],text_overlay:JSON.stringify({text:d.text||'',position:d.textPosition||{x:8,y:38},size:d.textSize||24}),sticker:JSON.stringify({text:d.sticker||'',position:d.stickerPosition||{x:8,y:38},size:d.stickerSize||42}),filter:d.filter||'none',glitter:!!d.glitter,duration_seconds:Math.round(d.trimEnd-d.trimStart)};
  const saved=await fetch(VANTOQE_SUPABASE_URL+'/rest/v1/shorts?select=*',{method:'POST',headers:{apikey:VANTOQE_STORAGE_KEY,Authorization:'Bearer '+token,'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify(record)});
  const rows=await saved.json().catch(()=>[]);if(!saved.ok)throw new Error(rows.message||rows.error||'The video uploaded, but its Shot record could not be saved.');
  const row=rows[0]||record,s={id:row.id,cloudId:row.id,cloudPath:path,by:ME.h,url:shotPublicUrl(path),type:mime,dur:record.duration_seconds,cap:record.caption,tags:[],likes:0,cm:[],textOverlay:record.text_overlay,sticker:record.sticker,filter:record.filter,glitter:record.glitter};
  S.shorts.unshift(s);S.shotDraft=null;try{URL.revokeObjectURL(d.url);if(d.musicUrl)URL.revokeObjectURL(d.musicUrl)}catch(_){}
  closeModal();toast('Shot uploaded and published');if(SV.on)closeShorts();render();scheduleSave();openShorts(s.id);
 }catch(err){if(uploadedPath){try{const t=await ensureVantoqeSession();await fetch(VANTOQE_SUPABASE_URL+'/storage/v1/object/'+VANTOQE_SHOTS_BUCKET+'/'+storagePathUrl(uploadedPath),{method:'DELETE',headers:{apikey:VANTOQE_STORAGE_KEY,Authorization:'Bearer '+t}})}catch(_){}}
  if(e)e.textContent=err.message||'Could not upload this Shot. Check your connection and try again.';if(b){b.disabled=false;b.textContent='Publish Shot'}}
}
function storagePathUrl(path){return path.split('/').map(encodeURIComponent).join('/')}
function shotPublicUrl(path){return VANTOQE_SUPABASE_URL+'/storage/v1/object/public/'+VANTOQE_SHOTS_BUCKET+'/'+storagePathUrl(path)}
async function uploadShotToCloud(blob,path,token,onProgress){
 const mime=(blob.type||'video/webm').split(';')[0].toLowerCase(),encoded=storagePathUrl(path);
 if(blob.size<=6*1024*1024){const r=await fetch(VANTOQE_SUPABASE_URL+'/storage/v1/object/'+VANTOQE_SHOTS_BUCKET+'/'+encoded,{method:'POST',headers:{apikey:VANTOQE_STORAGE_KEY,Authorization:'Bearer '+token,'Content-Type':mime,'cache-control':'3600','x-upsert':'false'},body:blob});if(!r.ok){const x=await r.json().catch(()=>({}));throw new Error(x.message||x.error||'Video upload failed.')}if(onProgress)onProgress(blob.size,blob.size);return}
 const {Upload}=await import('https://esm.sh/tus-js-client@4.3.1'),endpoint=VANTOQE_SUPABASE_URL.replace('.supabase.co','.storage.supabase.co')+'/storage/v1/upload/resumable';
 await new Promise((resolve,reject)=>{const up=new Upload(blob,{endpoint,retryDelays:[0,1000,3000,5000,10000,20000],headers:{apikey:VANTOQE_STORAGE_KEY,Authorization:'Bearer '+token,'x-upsert':'false'},uploadDataDuringCreation:true,removeFingerprintOnSuccess:true,metadata:{bucketName:VANTOQE_SHOTS_BUCKET,objectName:path,contentType:mime,cacheControl:'3600'},chunkSize:6*1024*1024,onError:reject,onProgress:(a,b)=>onProgress&&onProgress(a,b),onSuccess:resolve});up.findPreviousUploads().then(old=>{if(old.length)up.resumeFromPreviousUpload(old[0]);up.start()}).catch(reject)});
}
async function loadCloudShorts(){
 try{const url=VANTOQE_SUPABASE_URL+'/rest/v1/shorts?select=id,creator_id,caption,media_path,tags,created_at,text_overlay,sticker,filter,glitter,duration_seconds,profiles(username,display_name,avatar_path)&order=created_at.desc&limit=100',r=await fetch(url,{headers:{apikey:VANTOQE_STORAGE_KEY}});if(!r.ok)return false;
  const rows=await r.json(),cloud=rows.map(row=>{const p=Array.isArray(row.profiles)?row.profiles[0]:row.profiles,u=p?.username||row.creator_id;return {id:row.id,cloudId:row.id,cloudPath:row.media_path,by:u,url:shotPublicUrl(row.media_path),type:(row.media_path||'').endsWith('.mp4')?'video/mp4':(row.media_path||'').endsWith('.mov')?'video/quicktime':'video/webm',dur:Number(row.duration_seconds)||0,cap:row.caption||'',tags:row.tags||[],likes:0,cm:[],textOverlay:row.text_overlay||'',sticker:row.sticker||'',filter:row.filter||'none',glitter:!!row.glitter,createdAt:row.created_at,creatorName:p?.display_name||u,avatarPath:p?.avatar_path||null}});
  const ids=new Set(cloud.map(x=>x.id)),local=S.shorts.filter(x=>!x.cloudId&&!ids.has(x.id));S.shorts=[...cloud,...local];if(BOOTED){if(SV.on){const feed=$('#svfeed'),at=feed?feed.scrollTop:0;openShorts();const next=$('#svfeed');if(next)next.scrollTop=at}else render()}return true;
 }catch(e){console.warn('Cloud Shots could not be loaded',e);return false}
}
function shotCancel(){const d=S.shotDraft;S.shotDraft=null;shotStopCleanup();shotClips=[];shotClipDurations=[];if(shotClipPreviewUrl){URL.revokeObjectURL(shotClipPreviewUrl);shotClipPreviewUrl=null}if(d)try{URL.revokeObjectURL(d.url);if(d.musicUrl)URL.revokeObjectURL(d.musicUrl)}catch(_){}closeModal()}
document.addEventListener('input',e=>{
 if(e.target.id==='shot-trim-start'&&S.shotDraft){S.shotDraft.trimStart=Math.min(Number(e.target.value),S.shotDraft.trimEnd-.2);const v=$('#shot-preview');if(v)v.currentTime=S.shotDraft.trimStart;const t=document.querySelector('.shot-trim .sub');if(t)t.textContent=shotFormat(S.shotDraft.trimStart)+' – '+shotFormat(S.shotDraft.trimEnd)}
 if(e.target.id==='shot-trim-end'&&S.shotDraft){S.shotDraft.trimEnd=Math.max(Number(e.target.value),S.shotDraft.trimStart+.2);const t=document.querySelector('.shot-trim .sub');if(t)t.textContent=shotFormat(S.shotDraft.trimStart)+' – '+shotFormat(S.shotDraft.trimEnd)}
 if(e.target.id==='shot-original-volume'&&S.shotDraft){S.shotDraft.originalVolume=Number(e.target.value);const v=$('#shot-preview');if(v)v.volume=Number(e.target.value)/100}
 if(e.target.id==='shot-music-volume'&&S.shotDraft)S.shotDraft.musicVolume=Number(e.target.value);
});
document.addEventListener('change',e=>{
 if(e.target.id==='shot-file'){const f=e.target.files&&e.target.files[0];if(f)shotLoadFile(f,e.target)}
 if(e.target.id==='shot-music-file'){const f=e.target.files&&e.target.files[0];if(f&&S.shotDraft){if(S.shotDraft.musicUrl)URL.revokeObjectURL(S.shotDraft.musicUrl);S.shotDraft.musicUrl=URL.createObjectURL(f);S.shotDraft.musicName=f.name;shotOpenTool('music')}}
});
document.addEventListener('pointerdown',e=>{
 const item=e.target.closest('.shot-movable');if(!item||!S.shotDraft)return;
 const d=S.shotDraft,k=item.dataset.movable,sx=e.clientX,sy=e.clientY,stage=$('#shot-stage').getBoundingClientRect(),resize=e.target.classList.contains('shot-resize'),pos=k==='text'?(d.textPosition||(d.textPosition={x:8,y:38})):(d.stickerPosition||(d.stickerPosition={x:8,y:38})),base=k==='text'?(d.textSize||24):(d.stickerSize||42);e.preventDefault();
 const move=ev=>{if(resize){const z=Math.max(16,Math.min(100,base+(ev.clientX-sx)*.35));item.style.fontSize=z+'px';if(k==='text')d.textSize=z;else d.stickerSize=z}else{pos.x=Math.max(0,Math.min(88,pos.x+(ev.clientX-sx)/stage.width*100));pos.y=Math.max(0,Math.min(92,pos.y+(ev.clientY-sy)/stage.height*100));item.style.left=pos.x+'%';item.style.top=pos.y+'%'}};
 const up=()=>{document.removeEventListener('pointermove',move);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up)};document.addEventListener('pointermove',move);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);
});
const ACT={
 tab(d){if(d.sub)S.callsTab=d.sub;go({name:d.id})},
 back(){if(S.stack.length){const r=S.stack.pop();S.route=r;render();window.scrollTo(0,0)}else go({name:'home'})},
 creator(d){if(!person(d.id)){toast('This account is no longer available.');return}go(d.id===ME.h?{name:'profile'}:{name:'creator',id:d.id},true)},
 async follow(d){try{const result=await toggleVantoqeFollow(d.id);toast(result==='followed'?'Following '+(person(d.id)?.n||d.id):result==='unfollowed'?'Unfollowed':result==='requested'?'Follow request sent':'Follow request cancelled');if(result==='followed')notifyAcct(d.id,`${ME.n} started following you.`);await syncVantoqeFollowStats(d.id);await syncVantoqeFollowStats(ME.h);render()}catch(error){toast(error.message||'Follow could not be updated.')}},
 like(d){const on=!S.liked.has(d.id);on?S.liked.add(d.id):S.liked.delete(d.id);if(on){const q=S.posts.find(x=>x.id===d.id);if(q&&q.by!==ME.h)notifyAcct(q.by,`${ME.n} liked “${q.title||'your post'}”.`)}render()},
 save(d){S.saved.has(d.id)?(S.saved.delete(d.id),toast('Removed from saved')):(S.saved.add(d.id),toast('Saved'));render()},
 toggleC(d){postCommentsModal(d.id)},
 addComment(d){const i=$('#cm-text'),t=i?i.value.trim():'';if(!t)return toast('Write a comment first.');const q=S.posts.find(p=>p.id===d.id);if(!q)return;q.cm.push({id:'c'+Date.now()+Math.random().toString(36).slice(2,5),h:ME.h,t});if(q.by!==ME.h)notifyAcct(q.by,`${ME.n} commented on “${q.title||'your post'}”.`);postCommentsModal(d.id);const list=$('#comment-list');if(list)list.scrollTop=list.scrollHeight;const btn=document.querySelector(`[data-act="toggleC"][data-id="${d.id}"]`);if(btn)btn.innerHTML=ic('comment')+q.cm.length;},
 filterToggle(){S.filterOpen=!S.filterOpen;render()},
 setFilter(d){S.filter=d.id;S.filterOpen=false;render()},
 setCat(d){S.cat=d.id;render()},
 suggest(d){S.q=d.id;render()},
 clearSearch(){S.q='';S.cat='All';render()},
 compose(){creationMenu()},
 createPost(){composeModal()},
 goLive(){liveSetupModal()},
 startLive(){startLiveSession()},
 watchLive(){browseLiveSessions()},
 browseLiveGuest(){browseLiveSessions(true)},
 joinLive(d){joinLiveSession(d.id,d.guest==='1')},
 flipLiveCamera(){flipLiveCamera()},
 toggleLiveComments(){toggleLiveComments()},
 sendLiveReaction(d){sendLiveReaction(d.id)},
 sendLiveComment(){sendLiveComment()},
 endLiveNow(){endLiveSession(true)},
 leaveLiveNow(){endLiveSession(false)},
 publish(){
  const t=$('#p-title').value.trim(),cap=$('#p-cap').value.trim(),cat=$('#p-cat').value,e=$('#err');
  if(t.length<2){e.textContent='Add a title.';return}
  if(!S.fileUrl&&cat!=='Creative writing'){e.textContent='Choose an image, or switch the category to Creative writing.';return}
  if(!S.fileUrl&&!cap){e.textContent='Write your piece in the caption box.';return}
  const p={id:'p'+Date.now(),by:ME.h,cat,title:t,cap:S.fileUrl?cap:'',tags:[],likes:0,date:fmt(new Date()),cm:[],feat:0};
  if(S.fileUrl)p.img=S.fileUrl;else{p.text=cap;p.bg='#3F2B63'}
  S.posts.unshift(p);S.fileUrl=null;closeModal();toast('Published');go({name:'home'});
 },
 callsTab(d){S.callsTab=d.id;render();if(d.id==='relays'&&S.activeId)pieceLoad()},
 newShot(){shotStartMenu()},
 startShotRecord(){shotStartRecording()},
 chooseShotUpload(){const input=$('#shot-file');if(input)input.click()},
 pauseShotRecord(){shotPauseRecording()},
 resumeShotRecord(){shotResumeRecording()},
 stopShotRecord(){shotStopRecording()},
 cancelShotRecord(){shotCancelRecording()},
 flipShotCamera(){shotFlipCamera()},
 addShotClip(){shotAddClip()},
 deleteLastShotClip(){shotDeleteLastClip()},
 continueShotClips(){shotContinueClips()},
 cancelShotClipFlow(){shotCancelClipFlow()},
 shotTool(d){shotOpenTool(d.id)},
 shotApplyTool(d){shotApply(d.id)},
 shotUseLibraryTrack(){const d=S.shotDraft;if(!d||!window.AUDIO?.a1){toast('The Vantoqe soundtrack is not available right now.');return}d.musicUrl=window.AUDIO.a1;d.musicName='Vantoqe original soundtrack';shotOpenTool('music');toast('Vantoqe soundtrack selected')},
 shotPublish(){shotPublish()},
 shotCancel(){shotCancel()},
 openShorts(d){openShorts(d&&d.id)},
 closeShorts(){closeShorts()},
 svToggle(d,b){const v=b.parentElement.querySelector('video');if(v.paused){const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{});b.parentElement.classList.remove('paused')}else{v.pause();b.parentElement.classList.add('paused')}},
 svMute(){SV.muted=!SV.muted;document.querySelectorAll('#shorts video').forEach(v=>v.muted=SV.muted);refreshAllShorts()},
 svLike(d){const on=!S.liked.has(d.id);on?S.liked.add(d.id):S.liked.delete(d.id);const s=S.shorts.find(x=>x.id===d.id);if(on&&s&&s.by!==ME.h)notifyAcct(s.by,`${ME.n} liked your short.`);refreshShort(d.id)},
 svSave(d){const on=!S.saved.has(d.id);on?S.saved.add(d.id):S.saved.delete(d.id);toast(on?'Saved':'Removed from saved');refreshShort(d.id)},
 async svFollow(d){try{const result=await toggleVantoqeFollow(d.id);if(result==='followed')notifyAcct(d.id,`${ME.n} started following you.`);document.querySelectorAll(`#shorts .svfol[data-id="${d.id}"]`).forEach(b=>b.textContent=result==='followed'?'Following':result==='requested'?'Requested':'Follow');await syncVantoqeFollowStats(d.id);await syncVantoqeFollowStats(ME.h);render()}catch(error){toast(error.message||'Follow could not be updated.')}},
 svShare(d){const s=S.shorts.find(x=>x.id===d.id);if(s)shareShort(s)},
 svCreator(d){closeModal();closeShorts();ACT.creator(d)},
 svComments(d){shortCommentsModal(d.id)},
 addShortComment(d){
  const i=$('#sc-text'),t=i?i.value.trim():'';if(!t)return toast('Write a comment first.');
  const s=S.shorts.find(x=>x.id===d.id);if(!s)return;s.cm.push({id:'vc'+Date.now(),h:ME.h,t});if(s.by!==ME.h)notifyAcct(s.by,`${ME.n} commented on your short.`);
  shortCommentsModal(d.id);const list=$('#comment-list');if(list)list.scrollTop=list.scrollHeight;refreshShort(d.id);
 },
 svDelete(d){openModal(`<h2>Delete this short?</h2><p class="sub" style="margin-bottom:18px">It will be removed for everyone. This can’t be undone.</p><div class="gap" style="gap:10px"><button class="btn block lift" data-act="svDoDelete" data-id="${esc(d.id)}">Delete</button><button class="btn ghost block" data-act="closeModal">Cancel</button></div>`)},
 svDoDelete(d){
  const i=S.shorts.findIndex(x=>x.id===d.id);if(i<0)return;S.shorts.splice(i,1);S.liked.delete(d.id);S.saved.delete(d.id);closeModal();toast('Short deleted');
  if(SV.on){if(S.shorts.length)openShorts((S.shorts[i]||S.shorts[i-1]).id);else closeShorts()}render();
 },
 openProject(d){go({name:'project',id:d.id},true)},
 startProject(){
  openModal(`<h2>Start a collab project</h2><div class="gap mt">
  <div class="field"><label for="p-ttl">Title</label><input id="p-ttl" maxlength="50"></div>
  <div class="field"><label for="p-brief">The idea</label><textarea id="p-brief" maxlength="200" placeholder="What are you making together?" style="min-height:90px"></textarea></div>
  <div class="field"><label>Roles you need</label><div id="role-chips" style="display:flex;flex-wrap:wrap;gap:8px">${Object.keys(ROLES).map(k=>`<label class="chip rolechk"><input type="checkbox" name="roles" value="${k}" ${k==='Photographer'||k==='Writer'||k==='Musician'?'checked':''}>${k}</label>`).join('')}</div></div>
  <div class="field"><label for="p-custom">Need a different role? Type it</label><div class="inline"><input id="p-custom" maxlength="30" placeholder="e.g. Voice actor" data-enter="addCustomRole"><select id="p-ctype" aria-label="What they will add" style="width:auto;flex:none"><option value="image">Image</option><option value="text">Writing</option><option value="audio">Audio</option><option value="video">Video</option></select></div><button class="btn sm ghost" data-act="addCustomRole" style="justify-self:start">${ic('plus',16)}Add role</button></div>
  <p class="err" id="err" role="alert"></p><button class="btn block lift" data-act="createProject">Start the project</button></div>`);
 },
 addCustomRole(){
  const i=$('#p-custom'),e=$('#err'),name=i.value.trim().replace(/\s+/g,' '),type=$('#p-ctype').value;
  if(name.length<2){e.textContent='Type a role name, like Voice actor.';return}
  if([...document.querySelectorAll('#modal input[name=roles]')].some(q=>q.value.toLowerCase()===name.toLowerCase())){e.textContent='That role is already on the list.';return}
  e.textContent='';const lb=document.createElement('label');lb.className='chip rolechk';lb.innerHTML=`<input type="checkbox" name="roles" value="${esc(name)}" data-type="${type}" checked>${esc(name)}`;
  $('#role-chips').appendChild(lb);i.value='';i.focus();
 },
 createProject(){
  const e=$('#err'),title=$('#p-ttl').value.trim(),brief=$('#p-brief').value.trim(),inp=[...document.querySelectorAll('#modal input[name=roles]:checked')],sel=inp.map(i=>i.value);
  if(title.length<3){e.textContent='Give the project a title.';return}
  if(brief.length<10){e.textContent='Describe the idea in a sentence or two.';return}
  if(sel.length<2){e.textContent='Choose at least two roles.';return}
  const x={id:'pj'+Date.now(),title,brief,by:ME.h,roles:inp.map((q,i)=>({id:'ro'+Date.now()+i,role:q.value,type:q.dataset.type||undefined,by:null,c:null}))};
  S.projects.unshift(x);closeModal();S.callsTab='relays';toast('Project started');go({name:'project',id:x.id},true);
 },
 takeRole(d){
  const x=PJ(d.id),r=x.roles.find(q=>q.id===d.r),R=RD(r);
  S.file=null;S.fileUrl=null;S.aUrl=null;S.pvUrl=null;
  openModal(`<h2>${esc(r.role)}</h2><p class="sub" style="margin-bottom:14px">${esc(x.title)}</p><div class="gap">
  ${R.type==='image'?`${drop()}<div class="field"><label for="c-note">Note (optional)</label><input id="c-note" maxlength="80"></div>`:R.type==='text'?`<div class="field"><label for="c-text">Your writing</label><textarea id="c-text" maxlength="400" style="min-height:140px"></textarea></div>`:R.type==='video'?`<label class="drop" for="pvfile"><div id="pvprev" style="width:100%;display:grid;justify-items:center;gap:6px"><div class="ico">${ic('play',30)}</div><b>Choose a video</b></div><input id="pvfile" type="file" accept="video/mp4,video/webm,video/quicktime"></label><div class="field"><label for="c-title">Title</label><input id="c-title" maxlength="60"></div>`:`<label class="drop" for="afile"><div id="aprev" style="width:100%;display:grid;justify-items:center;gap:6px"><div class="ico">${ic('music',30)}</div><b>Choose an audio file</b></div><input id="afile" type="file" accept="audio/*"></label><div class="field"><label for="c-title">Title</label><input id="c-title" maxlength="60"></div>`}
  <p class="err" id="err" role="alert"></p><button class="btn block lift" data-act="saveRole" data-id="${x.id}" data-r="${r.id}">Add my part</button></div>`);
 },
 saveRole(d){
  const x=PJ(d.id),r=x.roles.find(q=>q.id===d.r),R=RD(r),e=$('#err');
  if(!S.activeId||r.by||pjMine(x)||isBlocked(x)){e.textContent='This role isn’t available.';return}
  let c;
  if(R.type==='image'){if(!S.fileUrl){e.textContent='Choose an image first.';return}c={img:S.fileUrl,note:$('#c-note').value.trim()}}
  else if(R.type==='text'){const t=$('#c-text').value.trim();if(t.length<10){e.textContent='Write at least a sentence or two.';return}c={text:t}}
  else if(R.type==='video'){if(!S.pvUrl){e.textContent='Choose a video first.';return}c={src:S.pvUrl,title:$('#c-title').value.trim()}}
  else{if(!S.aUrl){e.textContent='Choose an audio file first.';return}c={src:S.aUrl,title:$('#c-title').value.trim()||'Soundtrack'}}
  r.by=ME.h;r.c=c;r.at=fmt(new Date());
  const go2={name:'project',id:x.id},team=[...new Set([x.by,...pjPeople(x)])].filter(q=>q!==ME.h);
  if(pjDone(x)){
    pjPeople(x).forEach(q=>{
      if(q===ME.h){if(!S.badges.some(b=>b.ch===x.id))S.badges.push({t:'Collab',s:x.title,ch:x.id})}
      else{const a=acctOf(q);if(a){if(!a.data.badges.some(b=>b.ch===x.id))a.data.badges.push({t:'Collab',s:x.title,ch:x.id})}}
    });
    team.forEach(q=>notifyAcct(q,`“${x.title}” is finished. Your name is in the credits.`,go2));
  }else team.forEach(q=>notifyAcct(q,`${ME.n} took the ${r.role} role in “${x.title}”.`,go2));
  S.fileUrl=null;S.aUrl=null;S.pvUrl=null;closeModal();toast(pjDone(x)?'The project is finished':'You’re in');render();
 },
 askRole(d){openModal(`<h2>Remove your part?</h2><p class="sub" style="margin-bottom:18px">The role opens up again for someone else.</p><div class="gap" style="gap:10px"><button class="btn block lift" data-act="doRole" data-id="${esc(d.id)}" data-r="${esc(d.r)}">Remove</button><button class="btn ghost block" data-act="closeModal">Cancel</button></div>`)},
 doRole(d){const x=PJ(d.id),r=x&&x.roles.find(q=>q.id===d.r);if(r&&r.by&&((r.by===ME.h&&!pjDone(x))||isOwner('project',x))){const rb=r.by;r.by=null;r.c=null;if(rb!==ME.h)notifyAcct(rb,`${ME.n} removed your part from “${x.title}”.`,{name:'project',id:x.id})}closeModal();toast('Removed');render()},
 editRole(d){
  const x=PJ(d.id),r=x&&x.roles.find(q=>q.id===d.r);if(!r||!r.by||!(r.by===ME.h||isOwner('project',x)))return;
  const t=RD(r).type,c=r.c||{};
  const f=t==='text'?`<div class="field"><label for="er-v">The writing</label><textarea id="er-v" maxlength="400" style="min-height:140px">${esc(c.text||'')}</textarea></div>`:t==='image'?`<div class="field"><label for="er-v">Note</label><input id="er-v" maxlength="80" value="${esc(c.note||'')}"></div>`:`<div class="field"><label for="er-v">Title</label><input id="er-v" maxlength="60" value="${esc(c.title||'')}"></div>`;
  openModal(`<h2>Edit ${r.by===ME.h?'your':'their'} part</h2><p class="sub" style="margin-bottom:14px">${esc(r.role)}</p><div class="gap">${f}<p class="err" id="err" role="alert"></p><button class="btn block lift" data-act="saveRoleEdit" data-id="${esc(x.id)}" data-r="${esc(r.id)}">Save</button></div>`);
 },
 saveRoleEdit(d){
  const x=PJ(d.id),r=x&&x.roles.find(q=>q.id===d.r),e=$('#err');if(!r||!r.by||!(r.by===ME.h||isOwner('project',x)))return;
  const t=RD(r).type,v=$('#er-v').value.trim();
  if(t==='text'){if(v.length<10){e.textContent='Write at least a sentence or two.';return}r.c.text=v}else if(t==='image')r.c.note=v;else r.c.title=v||r.c.title;
  if(r.by!==ME.h){r.c.editedBy=ME.h;notifyAcct(r.by,`${ME.n} edited your part in “${x.title}”.`,{name:'project',id:x.id})}
  closeModal();toast('Saved');render();
 },
 askProject(d){openModal(`<h2>Delete this project?</h2><p class="sub" style="margin-bottom:18px">It will be removed for everyone. This can’t be undone.</p><div class="gap" style="gap:10px"><button class="btn block lift" data-act="doProject" data-id="${esc(d.id)}">Delete</button><button class="btn ghost block" data-act="closeModal">Cancel</button></div>`)},
 doProject(d){const x=PJ(d.id);if(x&&x.by===ME.h&&!pjDone(x)){S.projects=S.projects.filter(q=>q.id!==d.id);closeModal();toast('Project deleted');S.callsTab='relays';go({name:'calls'})}else closeModal()},
 shareProject(d){
  const url='https://vantoqe.app/project/'+d.id;
  if(navigator.share){navigator.share({title:'Vantoqe',url}).catch(()=>{});return}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(url).then(()=>toast('Link copied'),()=>toast('Link: '+url));else toast('Link: '+url);
 },
 lpCopy(d){
  const t=d.t||'',fb=()=>{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(_){}a.remove();toast(ok?'Copied':'Couldn’t copy')};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(()=>toast('Copied'),fb);else fb();
 },
 editPost(d){
  const w=S.posts.find(x=>x.id===d.id);if(!w||w.by!==ME.h)return;
  openModal(`<h2>Edit post</h2><div class="gap mt"><div class="field"><label for="ep-title">Title</label><input id="ep-title" maxlength="60" value="${esc(w.title||'')}"></div><div class="field"><label for="ep-text">${w.text?'Writing':'Caption'}</label><textarea id="ep-text" maxlength="600" style="min-height:120px">${esc(w.text||w.cap||'')}</textarea></div><p class="err" id="err" role="alert"></p><button class="btn block lift" data-act="savePost" data-id="${w.id}">Save changes</button></div>`);
 },
 savePost(d){
  const w=S.posts.find(x=>x.id===d.id);if(!w||w.by!==ME.h)return;
  const t=$('#ep-title').value.trim(),x=$('#ep-text').value.trim();
  if(w.text&&!x){$('#err').textContent='Your writing can’t be empty.';return}
  w.title=t;if(w.text)w.text=x;else w.cap=x;w.edited=1;closeModal();toast('Saved');render();
 },
 svEditComment(d){
  const s=S.shorts.find(x=>x.id===d.pid),m=s&&s.cm.find(c=>c.id===d.id);if(!m||m.h!==ME.h)return;
  openModal(`<h2>Edit comment</h2><div class="gap mt"><div class="field"><textarea id="sce" maxlength="240" aria-label="Your comment">${esc(m.t)}</textarea></div><p class="err" id="err" role="alert"></p><button class="btn block lift" data-act="svSaveComment" data-id="${esc(d.id)}" data-pid="${esc(d.pid)}">Save</button></div>`);
 },
 svSaveComment(d){
  const s=S.shorts.find(x=>x.id===d.pid),m=s&&s.cm.find(c=>c.id===d.id),t=$('#sce').value.trim();
  if(!m||m.h!==ME.h)return;if(!t){$('#err').textContent='Write something first.';return}
  m.t=t;m.edited=1;shortCommentsModal(d.pid);refreshShort(d.pid);
 },
 svDelComment(d){
  const s=S.shorts.find(x=>x.id===d.pid);if(!s)return;const m=s.cm.find(c=>c.id===d.id);if(!m||m.h!==ME.h)return;
  s.cm=s.cm.filter(c=>c.id!==d.id);toast('Deleted');shortCommentsModal(d.pid);refreshShort(d.pid);
 },
 askReset(){openModal(`<h2>Reset the prototype?</h2><p class="sub" style="margin-bottom:18px">Every account, post and change you made is erased, and the demo data comes back.</p><div class="gap" style="gap:10px"><button class="btn block lift" data-act="doReset">Reset everything</button><button class="btn ghost block" data-act="closeModal">Cancel</button></div>`)},
 doReset(){BOOTED=false;DB.del().finally(()=>location.reload())},
 openShared(d){go({name:'shared',id:d.id},true)},
 shPlay(){const v=$('.sstage video');if(v){if(v.paused){const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{})}else v.pause()}},
 shShare(d){
  const url='https://vantoqe.app/shared/'+d.id;
  if(navigator.share){navigator.share({title:'Vantoqe',url}).catch(()=>{});return}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(url).then(()=>toast('Link copied'),()=>toast('Link: '+url));else toast('Link: '+url);
 },
 shMode(d){
  const x=SHD(d.id);if(!x||x.done)return;if(isBlocked(x))return toast('You’ve been restricted from adding to this post.');
  if(S.sh&&S.sh.id===x.id&&S.sh.mode===d.m){S.sh=null}
  else S.sh={id:x.id,mode:d.m,color:'#FFFFFF',size:7,w:1.6,text:'',emoji:'🌅',strokes:[],cur:null,pos:null,filter:'Warm'};
  render();if(S.sh&&S.sh.mode==='text'){const i=$('#sh-text');if(i)i.focus()}
 },
 shColor(d){if(S.sh){S.sh.color=d.c;render()}},
 shWidth(d){if(S.sh){S.sh.w=parseFloat(d.v);render()}},
 shSize(d){if(S.sh){S.sh.size=parseFloat(d.v);render()}},
 shEmoji(d){if(S.sh){S.sh.emoji=d.e;render()}},
 shPickFilter(d){if(S.sh){S.sh.filter=d.n;render()}},
 shUndo(){if(S.sh&&S.sh.strokes.length){S.sh.strokes.pop();shPending();render()}},
 shCancel(){S.sh=null;render()},
 shCommit(){
  const sh=S.sh,x=sh&&SHD(sh.id);if(!x||x.done||!S.activeId)return;if(isBlocked(x)){S.sh=null;toast('You’ve been restricted from adding to this post.');render();return}
  let l={id:'ly'+Date.now(),by:ME.h,at:fmt(new Date())};
  if(sh.mode==='draw'){if(!sh.strokes.length)return toast('Draw something first.');l.type='draw';l.strokes=sh.strokes.map(s=>({color:s.color,w:s.w,pts:s.pts.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')}))}
  else if(sh.mode==='text'){const t=sh.text.trim();if(!t)return toast('Type your words first.');const q=sh.pos||[50,62];Object.assign(l,{type:'text',text:t,x:+q[0].toFixed(1),y:+q[1].toFixed(1),size:sh.size,color:sh.color})}
  else if(sh.mode==='sticker'){const q=sh.pos||[50,62];Object.assign(l,{type:'sticker',emoji:sh.emoji,x:+q[0].toFixed(1),y:+q[1].toFixed(1),size:+(sh.size*2.2).toFixed(1)})}
  else Object.assign(l,{type:'filter',name:sh.filter});
  x.layers.push(l);S.sh=null;
  if(!S.badges.some(b=>b.ch===x.id))S.badges.push({t:'Shared post',s:x.title,ch:x.id});
  shPeople(x).filter(q=>q!==ME.h).forEach(q=>notifyAcct(q,`${ME.n} added to “${x.title}”.`,{name:'shared',id:x.id}));
  toast('Added');render();
 },
 shEditLayer(d){
  const x=SHD(d.pid),l=x&&x.layers.find(q=>q.id===d.id);if(!l||l.type!=='text'||(l.by!==ME.h&&!isOwner('shared',x)))return;
  openModal(`<h2>Edit ${l.by===ME.h?'your':'their'} words</h2><div class="gap mt"><div class="field"><input id="sl-text" maxlength="40" value="${esc(l.text)}" aria-label="The words"></div><p class="err" id="err" role="alert"></p><button class="btn block lift" data-act="shSaveLayer" data-id="${esc(l.id)}" data-pid="${esc(x.id)}">Save</button></div>`);
 },
 shSaveLayer(d){
  const x=SHD(d.pid),l=x&&x.layers.find(q=>q.id===d.id),t=$('#sl-text').value.trim();
  if(!l||(l.by!==ME.h&&!isOwner('shared',x)))return;if(!t){$('#err').textContent='Write something first.';return}
  l.text=t;if(l.by!==ME.h){l.editedBy=ME.h;notifyAcct(l.by,`${ME.n} edited your words in “${x.title}”.`,{name:'shared',id:x.id})}
  closeModal();toast('Saved');render();
 },
 shDelLayer(d){openModal(`<h2>Delete this addition?</h2><p class="sub" style="margin-bottom:18px">The post goes back to how it was without it.</p><div class="gap" style="gap:10px"><button class="btn block lift" data-act="shDoDelLayer" data-id="${esc(d.id)}" data-pid="${esc(d.pid)}">Delete</button><button class="btn ghost block" data-act="closeModal">Cancel</button></div>`)},
 shDoDelLayer(d){
  const x=SHD(d.pid);if(x){const l=x.layers.find(q=>q.id===d.id);if(l&&(l.by===ME.h||isOwner('shared',x))){x.layers=x.layers.filter(q=>q.id!==d.id);if(l.by!==ME.h)notifyAcct(l.by,`${ME.n} removed your addition from “${x.title}”.`,{name:'shared',id:x.id})}}
  closeModal();toast('Deleted');render();
 },
 shToggleDone(d){const x=SHD(d.id);if(!x||x.by!==ME.h)return;x.done=!x.done;S.sh=null;toast(x.done?'Marked as finished':'Reopened for edits');render()},
 shDelPost(d){openModal(`<h2>Delete this post?</h2><p class="sub" style="margin-bottom:18px">It disappears for everyone who added to it. This can’t be undone.</p><div class="gap" style="gap:10px"><button class="btn block lift" data-act="shDoDelPost" data-id="${esc(d.id)}">Delete</button><button class="btn ghost block" data-act="closeModal">Cancel</button></div>`)},
 shDoDelPost(d){const x=SHD(d.id);if(x&&x.by===ME.h){S.shared=S.shared.filter(q=>q.id!==d.id);closeModal();toast('Post deleted');S.callsTab='relays';go({name:'calls'})}else closeModal()},
 startShared(){
  S.shUrl=null;S.shType='';S.shVType='';
  openModal(`<h2>Start a shared post</h2><div class="gap mt">
  <label class="drop" for="shfile"><div id="shprev" style="width:100%;display:grid;justify-items:center;gap:6px"><div class="ico">${ic('image',30)}</div><b>Choose a photo or video</b></div><input id="shfile" type="file" accept="image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime"></label>
  <div class="field"><label for="sh-title">Title</label><input id="sh-title" maxlength="50"></div>
  <div class="field"><label for="sh-note">What should others add? (optional)</label><input id="sh-note" maxlength="120"></div>
  <p class="err" id="err" role="alert"></p><button class="btn block lift" data-act="createShared">Start the post</button></div>`);
 },
 createShared(){
  const e=$('#err'),title=$('#sh-title').value.trim(),note=$('#sh-note').value.trim();
  if(!S.shUrl){e.textContent='Choose a photo or video first.';return}
  if(title.length<3){e.textContent='Give the post a title.';return}
  const m=S.shType==='video'?{type:'video',src:S.shUrl,vtype:S.shVType}:{type:'image',img:S.shUrl};
  const x={id:'sh'+Date.now(),title,note,by:ME.h,media:m,layers:[],done:false};
  S.shared.unshift(x);S.shUrl=null;closeModal();S.callsTab='relays';toast('Post started');go({name:'shared',id:x.id},true);
 },
 actFilter(d){S.actF=d.id;render()},
 editPiece(d){
  const p=PIECE(d.k,d.id);if(!isOwner(d.k,p))return;
  const f=`<div class="field"><label for="ep-t">Title</label><input id="ep-t" maxlength="50" value="${esc(p.title)}"></div>`+(d.k==='project'?`<div class="field"><label for="ep-n">The idea</label><textarea id="ep-n" maxlength="200" style="min-height:90px">${esc(p.brief||'')}</textarea></div>`:d.k==='shared'?`<div class="field"><label for="ep-n">What should others add?</label><input id="ep-n" maxlength="120" value="${esc(p.note||'')}"></div>`:'');
  openModal(`<h2>Edit details</h2><div class="gap mt">${f}<p class="err" id="err" role="alert"></p><button class="btn block lift" data-act="savePiece" data-k="${d.k}" data-id="${esc(d.id)}">Save changes</button></div>`);
 },
 savePiece(d){
  const p=PIECE(d.k,d.id),e=$('#err');if(!isOwner(d.k,p))return;
  const t=$('#ep-t').value.trim(),n=$('#ep-n')?$('#ep-n').value.trim():'';
  if(t.length<3){e.textContent='Give it a title.';return}
  if(d.k==='project'&&n.length<10){e.textContent='Describe the idea in a sentence or two.';return}
  p.title=t;if(d.k==='project')p.brief=n;if(d.k==='shared')p.note=n;
  closeModal();toast('Saved');render();
 },
 restrictPick(d){
  const p=PIECE(d.k,d.id);if(!isOwner(d.k,p))return;
  const contrib=d.k==='relay'?authors(p):d.k==='shared'?shPeople(p):pjPeople(p),blocked=p.blocked||[];
  const ppl=[...new Set([...contrib,...PPL.map(q=>q.h)])].filter(q=>q&&q!==ME.h&&!blocked.includes(q)&&person(q));
  openModal(`<h2>Restrict someone</h2><p class="sub" style="margin-bottom:14px">They can’t add to this piece. What they already added stays unless you remove it.</p><div class="gap" style="gap:8px">${ppl.map(q=>{const o=person(q);return `<button class="card th" style="margin:0" data-act="doRestrict" data-k="${d.k}" data-id="${esc(d.id)}" data-h="${esc(q)}">${avatar(o,44)}<span class="wt"><b>${nm(o)}</b><span class="hd">@${esc(q)}${contrib.includes(q)?' · contributor':''}</span></span></button>`}).join('')||'<p class="sub">There’s nobody left to restrict.</p>'}</div>`);
 },
 restrictAdd(d){
  const p=PIECE(d.k,d.id),o=person(d.h);if(!isOwner(d.k,p)||!o||d.h===ME.h)return;
  openModal(`<h2>Restrict @${esc(d.h)}?</h2><p class="sub" style="margin-bottom:18px">They won’t be able to add to “${esc(p.title)}”. You can allow them again any time.</p><div class="gap" style="gap:10px"><button class="btn block lift" data-act="doRestrict" data-k="${d.k}" data-id="${esc(d.id)}" data-h="${esc(d.h)}">Restrict</button><button class="btn ghost block" data-act="closeModal">Cancel</button></div>`);
 },
 doRestrict(d){
  const p=PIECE(d.k,d.id);if(!isOwner(d.k,p)||d.h===ME.h)return;
  p.blocked=p.blocked||[];if(!p.blocked.includes(d.h))p.blocked.push(d.h);
  notifyAcct(d.h,`You can no longer add to “${p.title}”.`,{name:d.k,id:p.id});
  closeModal();toast('@'+d.h+' restricted');render();
 },
 unrestrict(d){
  const p=PIECE(d.k,d.id);if(!isOwner(d.k,p))return;
  p.blocked=(p.blocked||[]).filter(q=>q!==d.h);
  notifyAcct(d.h,`You can add to “${p.title}” again.`,{name:d.k,id:p.id});
  toast('@'+d.h+' can add again');render();
 },
 goRelays(){S.callsTab='relays';go({name:'calls'})},
 openRelay(d){go({name:'relay',id:d.id},true)},
 relayKind(d){
  $('#r-kind').value=d.id;$('#blk-words').style.display=d.id==='words'?'':'none';$('#blk-image').style.display=d.id==='image'?'':'none';
  document.querySelectorAll('#modal [data-act=relayKind]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===d.id)));
 },
 startRelay(){
  S.file=null;S.fileUrl=null;
  openModal(`<h2>Pass the Piece</h2><div class="gap mt">
  <div class="field"><label for="r-title">Title</label><input id="r-title" maxlength="50" placeholder="Name the piece"></div>
  <div class="seg" role="group" aria-label="Kind of piece"><button data-act="relayKind" data-id="words" aria-pressed="true">Words</button><button data-act="relayKind" data-id="image" aria-pressed="false">Images</button></div>
  <input type="hidden" id="r-kind" value="words">
  <div id="blk-words" class="field"><label for="r-text">Your opening line</label><textarea id="r-text" maxlength="120" style="min-height:90px"></textarea></div>
  <div id="blk-image" style="display:none" class="gap">${drop()}<div class="field"><label for="r-note">Note (optional)</label><input id="r-note" maxlength="80"></div></div>
  <div class="field"><label for="r-max">Turns in the piece</label><select id="r-max">${[3,4,5,6,7,8].map(n=>`<option ${n===5?'selected':''}>${n}</option>`).join('')}</select></div>
  <div class="field"><label for="r-pass">Pass the next turn to</label><select id="r-pass"><option value="">Anyone</option>${PPL.filter(q=>q.h!==ME.h).map(q=>`<option value="${q.h}">${esc(q.n)}</option>`).join('')}</select></div>
  <p class="err" id="err" role="alert"></p><button class="btn block lift" data-act="createRelay">Start Pass the Piece</button></div>`);
 },
 createRelay(){
  const e=$('#err'),title=$('#r-title').value.trim(),kind=$('#r-kind').value,max=+$('#r-max').value,pass=$('#r-pass').value;
  if(title.length<3){e.textContent='Give the piece a title.';return}
  const t={id:'t'+Date.now(),by:ME.h,at:fmt(new Date())};
  if(kind==='words'){const x=$('#r-text').value.trim();if(x.length<3){e.textContent='Write your opening line.';return}t.text=x}
  else{if(!S.fileUrl){e.textContent='Choose an image to start with.';return}t.img=S.fileUrl;t.note=$('#r-note').value.trim()}
  const r={id:'r'+Date.now(),title,kind,max,by:ME.h,passTo:pass||null,done:false,turns:[t]};
  S.relays.unshift(r);
  if(pass)notifyAcct(pass,`${ME.n} passed you “${title}”. It’s your turn.`,{name:'relay',id:r.id});
  S.fileUrl=null;closeModal();S.callsTab='relays';toast('Pass the Piece started');go({name:'relay',id:r.id},true);
 },
 addTurn(d){
  const r=RL(d.id),w=r.kind==='words',lt=lastTurn(r),fin=r.turns.length+1>=r.max;
  S.file=null;S.fileUrl=null;
  openModal(`<h2>Your turn</h2><p class="sub" style="margin-bottom:14px">${esc(r.title)} · turn ${r.turns.length+1} of ${r.max}</p>
  ${w?`<div class="card pcard" style="margin:0 0 14px;padding:14px"><span class="mono sub">Last line</span><p style="font-family:var(--serif);font-size:20px;line-height:1.2;margin-top:4px">${esc(lt.text)}</p></div>`:`<div class="media" style="aspect-ratio:16/9;border-radius:20px;margin-bottom:14px">${lt.img?`<img src="${lt.img}" alt="">`:art(lt.art,'Previous turn')}</div>`}
  <div class="gap">${w?`<div class="field"><label for="t-text">Add the next line</label><textarea id="t-text" maxlength="120" style="min-height:90px"></textarea></div>`:`${drop()}<div class="field"><label for="t-note">Note (optional)</label><input id="t-note" maxlength="80"></div>`}
  ${fin?'<p class="sub">Your turn finishes the piece.</p>':`<div class="field"><label for="t-pass">Pass it to</label><select id="t-pass"><option value="">Anyone</option>${PPL.filter(q=>q.h!==ME.h&&q.h!==lt.by).map(q=>`<option value="${q.h}">${esc(q.n)}</option>`).join('')}</select></div>`}
  <p class="err" id="err" role="alert"></p><button class="btn block lift" data-act="saveTurn" data-id="${r.id}">${fin?'Finish the piece':'Pass it on'}</button></div>`);
 },
 saveTurn(d){
  const r=RL(d.id),e=$('#err');if(!canAdd(r)){e.textContent='It isn’t your turn right now.';return}
  const t={id:'t'+Date.now(),by:ME.h,at:fmt(new Date())};
  if(r.kind==='words'){const x=$('#t-text').value.trim();if(x.length<3){e.textContent='Write a line of at least a few letters.';return}t.text=x}
  else{if(!S.fileUrl){e.textContent='Choose an image for your turn.';return}t.img=S.fileUrl;t.note=$('#t-note').value.trim()}
  const sel=$('#t-pass'),pass=sel?sel.value:'';
  const others=authors(r).filter(x=>x!==ME.h);
  r.turns.push(t);r.passTo=pass||null;
  if(r.turns.length>=r.max){
    r.done=true;r.passTo=null;
    authors(r).forEach(x=>{
      if(x===ME.h){if(!S.badges.some(b=>b.ch===r.id))S.badges.push({t:'Relay',s:r.title,ch:r.id})}
      else{const a=acctOf(x);if(a){if(!a.data.badges.some(b=>b.ch===r.id))a.data.badges.push({t:'Relay',s:r.title,ch:r.id});notifyAcct(x,`“${r.title}” is finished. Your name is on it.`,{name:'relay',id:r.id})}}
    });
  }else{
    others.forEach(x=>{if(x!==pass)notifyAcct(x,`${ME.n} added a turn to “${r.title}”.`,{name:'relay',id:r.id})});
    if(pass)notifyAcct(pass,`${ME.n} passed you “${r.title}”. It’s your turn.`,{name:'relay',id:r.id});
  }
  S.fileUrl=null;closeModal();toast(r.done?'The piece is finished':'Passed on');render();
 },
 editTurn(d){
  const r=RL(d.pid),t=r&&r.turns.find(x=>x.id===d.id);if(!t||(t.by!==ME.h&&!isOwner('relay',r)))return;
  S.file=null;S.fileUrl=null;const w=r.kind==='words',modr=t.by!==ME.h;
  openModal(`<h2>Edit ${modr?'their':'your'} turn</h2><p class="sub" style="margin-bottom:14px">${esc(r.title)}</p><div class="gap">${w?`<div class="field"><label for="te-text">The line</label><textarea id="te-text" maxlength="120" style="min-height:90px">${esc(t.text||'')}</textarea></div>`:`${modr?'':drop(t.img||'')}<div class="field"><label for="te-note">Note (optional)</label><input id="te-note" maxlength="80" value="${esc(t.note||'')}"></div>`}<p class="err" id="err" role="alert"></p><button class="btn block lift" data-act="saveTurnEdit" data-id="${esc(t.id)}" data-pid="${esc(r.id)}">Save changes</button></div>`);
 },
 saveTurnEdit(d){
  const r=RL(d.pid),t=r&&r.turns.find(x=>x.id===d.id),e=$('#err');if(!t||(t.by!==ME.h&&!isOwner('relay',r)))return;
  if(r.kind==='words'){const x=$('#te-text').value.trim();if(x.length<3){e.textContent='Write a line of at least a few letters.';return}if(x!==t.text){t.text=x;t.edited=1}}
  else{const n=$('#te-note').value.trim();if(S.fileUrl&&t.by===ME.h){t.img=S.fileUrl;delete t.art;t.edited=1}if(n!==(t.note||'')){t.note=n;t.edited=1}}
  if(t.edited&&t.by!==ME.h){t.editedBy=ME.h;notifyAcct(t.by,`${ME.n} edited your turn in “${r.title}”.`,{name:'relay',id:r.id})}
  S.fileUrl=null;closeModal();toast('Saved');render();
 },
 suggestEdit(d){
  const r=RL(d.pid),t=r&&r.turns.find(x=>x.id===d.id);if(!t||t.by===ME.h)return;
  if((t.sugg||[]).some(q=>q.by===ME.h))return toast('You already suggested an edit here.');
  const w=r.kind==='words';
  openModal(`<h2>Suggest an edit</h2><p class="sub" style="margin-bottom:14px">@${esc(t.by)} decides whether to use it.</p><div class="gap">${w?`<div class="field"><label for="sg-text">Your suggested wording</label><textarea id="sg-text" maxlength="120" style="min-height:90px">${esc(t.text||'')}</textarea></div><div class="field"><label for="sg-note">Why? (optional)</label><input id="sg-note" maxlength="100"></div>`:`<div class="field"><label for="sg-note">What would you change?</label><textarea id="sg-note" maxlength="140" style="min-height:90px"></textarea></div>`}<p class="err" id="err" role="alert"></p><button class="btn block lift" data-act="saveSuggestion" data-id="${esc(t.id)}" data-pid="${esc(r.id)}">Send suggestion</button></div>`);
 },
 saveSuggestion(d){
  const r=RL(d.pid),t=r&&r.turns.find(x=>x.id===d.id),e=$('#err');if(!t||t.by===ME.h||!S.activeId)return;
  const w=r.kind==='words',note=$('#sg-note').value.trim();let text='';
  if(w){text=$('#sg-text').value.trim();if(text.length<3){e.textContent='Write the wording you suggest.';return}if(text===t.text){e.textContent='Change something first.';return}}
  else if(note.length<5){e.textContent='Say what you would change.';return}
  (t.sugg=t.sugg||[]).push({id:'sg'+Date.now(),by:ME.h,text,note,at:fmt(new Date())});
  notifyAcct(t.by,`${ME.n} suggested an edit to your turn in “${r.title}”.`,{name:'relay',id:r.id});
  closeModal();toast('Suggestion sent');render();
 },
 applySugg(d){
  const r=RL(d.pid),t=r&&r.turns.find(x=>x.id===d.id),q=t&&(t.sugg||[]).find(x=>x.id===d.s);if(!t||t.by!==ME.h||!q)return;
  if(q.text){t.text=q.text;t.edited=1}t.sugg=t.sugg.filter(x=>x.id!==q.id);
  notifyAcct(q.by,`${ME.n} used your suggestion in “${r.title}”.`,{name:'relay',id:r.id});toast('Edit applied');render();
 },
 dismissSugg(d){const r=RL(d.pid),t=r&&r.turns.find(x=>x.id===d.id);if(!t||t.by!==ME.h)return;t.sugg=(t.sugg||[]).filter(x=>x.id!==d.s);toast('Dismissed');render()},
 withdrawSugg(d){const r=RL(d.pid),t=r&&r.turns.find(x=>x.id===d.id);if(!t)return;t.sugg=(t.sugg||[]).filter(x=>x.by!==ME.h);toast('Suggestion withdrawn');render()},
 shareRelay(d){
  const url='https://vantoqe.app/relay/'+d.id;
  if(navigator.share){navigator.share({title:'Vantoqe',url}).catch(()=>{});return}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(url).then(()=>toast('Link copied'),()=>toast('Link: '+url));else toast('Link: '+url);
 },
 payFilter(d){S.pay=d.id;render()},
 openCh(d){go({name:'challenge',id:d.id},true)},
 chTab(d){S.chTab=d.id;render()},
 join(d){
  const c=CH(d.id),ex=entries(d.id).find(e=>e.by===ME.h),w=c.cat==='Creative writing';
  S.file=null;S.fileUrl=null;
  openModal(`<h2>${ex?'Edit your entry':'Join the challenge'}</h2><p class="sub" style="margin-bottom:16px">${esc(c.title)} · closes ${fmt(c.submitBy)}</p><div class="gap">
  ${w?`<div class="field"><label for="f-text">Your entry</label><textarea id="f-text" maxlength="800" placeholder="Write it here">${esc(ex?ex.text:'')}</textarea>${c.words?`<span class="hint">Exactly ${c.words} words.</span>`:''}</div>`:drop(ex&&ex.img)}
  <div class="field"><label for="f-title">Title</label><input id="f-title" maxlength="60" value="${esc(ex?ex.title:'')}"></div>
  ${w?'':`<div class="field"><label for="f-desc">Description</label><textarea id="f-desc" maxlength="280">${esc(ex?ex.desc:'')}</textarea></div>`}
  <p class="err" id="err" role="alert"></p><button class="btn block lift" data-act="submitEntry" data-id="${c.id}">${ex?'Save changes':'Submit entry'}</button></div>`);
 },
 submitEntry(d){
  const c=CH(d.id),e=$('#err');
  if(stage(c)!=='active'){e.textContent='This challenge is not taking entries right now.';return}
  const title=$('#f-title').value.trim();if(title.length<2){e.textContent='Add a title for your entry.';return}
  const ex=entries(c.id).find(x=>x.by===ME.h),w=c.cat==='Creative writing';let text,img,desc;
  if(w){text=$('#f-text').value.trim();if(!text){e.textContent='Write your entry.';return}
   const n=text.split(/\s+/).length;if(c.words&&n!==c.words){e.textContent=`This challenge needs exactly ${c.words} words. You wrote ${n}.`;return}}
  else{img=S.fileUrl||(ex&&ex.img);if(!img){e.textContent='Choose an image to submit.';return}desc=$('#f-desc').value.trim()}
  if(ex)Object.assign(ex,{title,text,img,desc});
  else{S.ents.push({id:'e'+Date.now(),ch:c.id,by:ME.h,title,text,img,desc,v:0});
   if(!S.badges.some(b=>b.ch===c.id))S.badges.push({t:'Participant',s:c.title,ch:c.id});
   note(`We received your entry to “${c.title}”.`,{name:'challenge',id:c.id})}
  S.fileUrl=null;closeModal();toast(ex?'Entry updated':'Entry received');render();
 },
 vote(d){
  const e=ENT(d.id),c=CH(e.ch);
  if(stage(c)!=='voting')return toast('Voting is not open for this challenge.');
  if(e.by===ME.h)return toast('You can’t vote for your own entry.');
  if(S.myVotes.has(e.id)){S.myVotes.delete(e.id);toast('Vote removed')}
  else{if(usedVotes(c.id)>=3)return toast('You’ve used all 3 votes. Remove one to vote again.');S.myVotes.add(e.id);toast('Vote counted')}
  render();
 },
 removeEntry(d){const e=ENT(d.id);S.ents=S.ents.filter(x=>x.id!==d.id);S.myVotes.delete(d.id);if(e.by===ME.h)note('An entry of yours was removed by an administrator.');toast('Entry removed');render()},
 openVoting(d){const c=CH(d.id);c.submitBy=new Date(Date.now()-1000);note(`Voting is open for “${c.title}”.`,{name:'challenge',id:c.id});toast('Voting is open');render()},
 announce(d){
  const c=CH(d.id),top=[...entries(c.id)].sort((a,b)=>votes(b)-votes(a)).slice(0,3);
  if(!top.length)return toast('There are no entries to rank yet.');
  top.forEach(e=>{e.v=votes(e);S.myVotes.delete(e.id)});
  c.announced=1;c.winners=top.map(e=>e.id);
  note(`Results are in for “${c.title}”.`,{name:'challenge',id:c.id});
  top.forEach((e,i)=>{const pl=['1st','2nd','3rd'][i];if(e.by===ME.h){S.badges.push({t:pl+' place',s:c.title,ch:c.id});note(`You placed ${pl} in “${c.title}”.`,{name:'challenge',id:c.id})}else{const a=acctOf(e.by);if(a){a.data.badges.push({t:pl+' place',s:c.title,ch:c.id});a.data.notes.unshift({id:'n'+Date.now()+i,t:'info',text:`You placed ${pl} in “${c.title}”.`,go:{name:'challenge',id:c.id},unread:1,ago:'now'})}}});
  toast('Winners announced');render();
 },
 newChallenge(){
  openModal(`<h2>New challenge</h2><p class="sub" style="margin-bottom:16px">Admins only in the real app.</p><div class="gap">
  <div class="field"><label for="n-title">Title</label><input id="n-title" maxlength="60"></div>
  <div class="field"><label for="n-cat">Category</label><select id="n-cat">${[...CATS.filter(c=>c!=='Objects & craft'),'Other'].map(c=>`<option>${esc(c)}</option>`).join('')}</select></div>
  <div class="field"><label for="n-desc">Description</label><textarea id="n-desc"></textarea></div>
  <div class="field"><label for="n-rules">Rules</label><textarea id="n-rules" placeholder="One rule per line"></textarea></div>
  <div class="field"><label for="n-s">Opens</label><input id="n-s" type="date"></div>
  <div class="field"><label for="n-e">Entries close</label><input id="n-e" type="date"></div>
  <div class="field"><label for="n-v">Voting ends</label><input id="n-v" type="date"></div>
  <p class="err" id="err" role="alert"></p><button class="btn block lift" data-act="createChallenge">Create challenge</button></div>`);
 },
 createChallenge(){
  const e=$('#err'),title=$('#n-title').value.trim(),cat=$('#n-cat').value,desc=$('#n-desc').value.trim();
  const dt=id=>{const v=$(id).value;return v?new Date(v+'T23:59:00'):null};
  const s=dt('#n-s'),en=dt('#n-e'),v=dt('#n-v');
  if(title.length<4){e.textContent='Give the challenge a title of at least 4 characters.';return}
  if(!desc){e.textContent='Add a short description.';return}
  if(!s||!en||!v){e.textContent='Set all three dates.';return}
  if(!(s<en&&en<v)){e.textContent='Dates must run in order: opens, entries close, voting ends.';return}
  const rules=$('#n-rules').value.split('\n').map(x=>x.trim()).filter(Boolean);
  const c={id:'c'+Date.now(),title,cat,desc,start:s,submitBy:en,voteBy:v,art:{k:CATART[cat],c:PAL[S.chs.length%4],t:title[0].toUpperCase(),s:S.chs.length+2},rules:rules.length?rules:['One entry per creator.','Everything must be original work.']};
  S.chs.unshift(c);note(`New challenge: “${title}”.`,{name:'challenge',id:c.id});closeModal();toast('Challenge created');go({name:'challenge',id:c.id},true);
 },
 newCall(){
  openModal(`<h2>Publish a call</h2><p class="sub" style="margin-bottom:16px">Say what you need and what you can offer.</p><div class="gap">
  <div class="field"><label for="o-title">Title</label><input id="o-title" maxlength="80"></div>
  <div class="field"><label for="o-kind">Type</label><select id="o-kind">${['Collaboration','Photography assignment','Writing','Design project','Exhibition','Job','Competition'].map(k=>`<option>${k}</option>`).join('')}</select></div>
  <div class="field"><label for="o-pay">Pay</label><select id="o-pay"><option>Paid</option><option>Unpaid</option><option>Volunteer</option></select></div>
  <div class="field"><label for="o-where">Where</label><input id="o-where" placeholder="City or Remote" maxlength="40"></div>
  <div class="field"><label for="o-desc">Details</label><textarea id="o-desc" maxlength="400"></textarea></div>
  <p class="err" id="err" role="alert"></p><button class="btn block lift" data-act="createCall">Publish call</button></div>`);
 },
 createCall(){
  const e=$('#err'),title=$('#o-title').value.trim(),desc=$('#o-desc').value.trim(),where=$('#o-where').value.trim();
  if(title.length<4){e.textContent='Add a clear title.';return}
  if(!where){e.textContent='Say where this happens, or write Remote.';return}
  if(desc.length<20){e.textContent='Add a few details, at least 20 characters.';return}
  S.opps.unshift({id:'o'+Date.now(),title,by:ME.h,kind:$('#o-kind').value,pay:$('#o-pay').value,where,desc});
  S.pay='All';S.callsTab='open';closeModal();toast('Published');render();
 },
 respond(d){
  const o=S.opps.find(x=>x.id===d.id);
  openModal(`<h2>Introduce yourself</h2><p class="sub" style="margin-bottom:16px">${esc(o.title)}</p><div class="gap">
  <div class="field"><label for="r-note">Your note</label><textarea id="r-note" maxlength="500" placeholder="Say what you’d bring, and why this call caught your eye."></textarea><span class="hint">A note that says more than “I’m interested.”</span></div>
  <p class="err" id="err" role="alert"></p><button class="btn block lift" data-act="sendResponse" data-id="${o.id}">Send request</button></div>`);
 },
 sendResponse(d){
  const t=$('#r-note').value.trim();if(t.length<20){$('#err').textContent='Say a little more. At least 20 characters.';return}
  S.responded.add(d.id);closeModal();toast('Request sent');render();
 },
 collab(d){
  const n=S.notes.find(x=>x.id===d.id);if(!n)return;n.pending=0;
  const yes=d.v==='accept';n.status=yes?'Accepted':'Declined';
  const snd=n.invId?acctOf(n.from):null;
  if(snd)snd.data.invites=snd.data.invites.filter(i=>i.id!==n.invId);
  if(yes){
   S.collabs.push({id:'k'+Date.now(),h:n.from,t:n.what||'Photo and poem pairing'});
   if(snd){snd.data.collabs.push({id:'k'+Date.now()+'s',h:ME.h,t:n.what||'Collaboration'});snd.data.notes.unshift({id:'n'+Date.now()+Math.random(),t:'info',text:`${ME.n} accepted your collaboration request.`,unread:1,ago:'now'})}
   toast('Collaboration accepted');
  }else toast('Declined');
  render();
 },
 withdrawInvite(d){const i=S.invites.find(x=>x.id===d.id);if(!i)return;S.invites=S.invites.filter(x=>x.id!==d.id);const a=acctOf(i.to);if(a)a.data.notes=a.data.notes.filter(n=>n.invId!==i.id);toast('Request withdrawn');render()},
 postMenu(d){
  const q=S.posts.find(x=>x.id===d.id);if(!q)return;
  if(!S.activeId)return promptJoin('manage post options');
  const own=q.by===ME.h,blocked=S.blockedUsers.has(q.by),muted=S.mutedUsers.has(q.by);
  const items=own?[
    ['Edit post','pencil','editPost'],['Delete post','trash','askDel','post']
  ]:[
    ['Not interested','eye-off','notInterested'],[muted?'Unmute account':'Mute account',muted?'volume-2':'volume-x','toggleMute'],[blocked?'Unblock account':'Block account',blocked?'user-check':'ban','toggleBlock'],['Report post','flag','reportPost']
  ];
  openModal(`<h2>Post options</h2><div class="post-menu-list">${items.map(([label,icon,act,kind])=>`<button class="post-menu-item ${act==='reportPost'||act==='toggleBlock'&&!blocked||act==='askDel'?'danger':''}" data-act="${act}" data-id="${esc(q.id)}" data-kind="${kind||''}">${ic(icon,21)}<span>${label}</span></button>`).join('')}</div>`);
 },
 notInterested(d){const q=S.posts.find(x=>x.id===d.id);if(!q||q.by===ME.h)return;S.notInterestedPosts.add(q.id);closeModal();scheduleSave();toast('You’ll see less like this');render()},
 toggleMute(d){const q=S.posts.find(x=>x.id===d.id);if(!q||q.by===ME.h)return;const on=!S.mutedUsers.has(q.by);on?S.mutedUsers.add(q.by):S.mutedUsers.delete(q.by);closeModal();scheduleSave();toast(on?'Account muted':'Account unmuted');render()},
 toggleBlock(d){const q=S.posts.find(x=>x.id===d.id);if(!q||q.by===ME.h)return;const on=!S.blockedUsers.has(q.by);if(on){openModal(`<h2>Block @${esc(q.by)}?</h2><p class="sub">They won’t be able to see your profile or posts. You can still see their public content unless they block you too.</p><div class="gap mt"><button class="btn block lift" data-act="confirmBlock" data-id="${esc(q.by)}">Block account</button><button class="btn ghost block" data-act="closeModal">Cancel</button></div>`);return}S.blockedUsers.delete(q.by);closeModal();scheduleSave();toast('Account unblocked');render()},
 confirmBlock(d){if(!d.id||d.id===ME.h)return;S.blockedUsers.add(d.id);closeModal();scheduleSave();toast('Account blocked');render()},
 reportPost(d){const q=S.posts.find(x=>x.id===d.id);if(!q||q.by===ME.h)return;openModal(`<h2>Report post</h2><p class="sub">Tell us why this post should be reviewed.</p><div class="gap mt"><div class="field"><label for="post-report-reason">Reason</label><select id="post-report-reason"><option value="">Choose a reason</option><option>Spam</option><option>Harassment or bullying</option><option>Hate or abusive content</option><option>False or misleading content</option><option>Inappropriate content</option><option>Other</option></select></div><div class="field"><label for="post-report-details">Additional details (optional)</label><textarea id="post-report-details" maxlength="600" placeholder="Add context to help the review"></textarea></div><p class="err" id="err" role="alert"></p><button class="btn block lift" data-act="submitPostReport" data-id="${esc(q.id)}">Submit report</button></div>`);},
 submitPostReport(d){const q=S.posts.find(x=>x.id===d.id),reason=$('#post-report-reason')?.value,details=$('#post-report-details')?.value.trim()||'';if(!q||q.by===ME.h)return;if(!reason){$('#err').textContent='Choose a reason before submitting.';return}S.menuReports.unshift({id:'r'+Date.now(),postId:q.id,postOwner:q.by,reason,details,createdAt:new Date().toISOString(),status:'pending'});closeModal();scheduleSave();toast('Report submitted for review');},
 sharePost(d){
  const q=S.posts.find(x=>x.id===d.id);if(!q)return;
  const url='https://vantoqe.app/p/'+q.id,text=`${q.title||'A post'} by ${person(q.by).n} on Vantoqe`;
  if(navigator.share){navigator.share({title:'Vantoqe',text,url}).catch(()=>{});return}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(url).then(()=>toast('Link copied'),()=>toast('Link: '+url));else toast('Link: '+url);
 },
 saveW(d){ACT.save(d);ACT.viewWork(d)},
 editComment(d){
  const q=S.posts.find(x=>x.id===d.pid),m=q&&q.cm.find(x=>x.id===d.id);if(!m)return;
  openModal(`<h2>Edit comment</h2><div class="gap mt"><div class="field"><label for="c-edit">Your comment</label><textarea id="c-edit" maxlength="240">${esc(m.t)}</textarea></div><p class="err" id="err" role="alert"></p><button class="btn block lift" data-act="saveComment" data-id="${m.id}" data-pid="${d.pid}">Save changes</button></div>`);
 },
 saveComment(d){
  const v=$('#c-edit').value.trim();if(!v){$('#err').textContent='A comment can’t be empty. Delete it instead.';return}
  const q=S.posts.find(x=>x.id===d.pid),m=q.cm.find(x=>x.id===d.id);if(m.t!==v){m.t=v;m.edited=1}
  closeModal();toast('Comment updated');render();
 },
 msgMenu(d){
  const t=S.threads.find(x=>x.h===d.h),m=t&&t.msgs.find(x=>x.id===d.id);if(!m)return;
  openModal(`<h2>Your message</h2><div class="gap mt"><div class="field"><label for="m-text">Message</label><textarea id="m-text" maxlength="500">${esc(m.t)}</textarea></div><p class="err" id="err" role="alert"></p><button class="btn block lift" data-act="saveMsg" data-id="${m.id}" data-h="${d.h}">Save changes</button><button class="btn ghost block" data-act="askDel" data-kind="message" data-id="${m.id}" data-pid="${d.h}" style="color:var(--err)">${ic('trash',18)}Delete message</button></div>`);
 },
 saveMsg(d){
  const v=$('#m-text').value.trim();if(!v){$('#err').textContent='A message can’t be empty. Delete it instead.';return}
  const t=S.threads.find(x=>x.h===d.h),m=t.msgs.find(x=>x.id===d.id);
  if(m.t!==v){m.t=v;m.edited=1;const a=acctOf(d.h);if(a){const th=a.data.threads.find(x=>x.h===ME.h),mm=th&&th.msgs.find(x=>x.id===d.id);if(mm){mm.t=v;mm.edited=1}}}
  closeModal();toast('Message updated');render();
 },
 askDel(d){
  const T={post:['Delete this post?','It will be removed from the feed and your portfolio. This can’t be undone.'],comment:['Delete this comment?','This can’t be undone.'],call:['Delete this call?','It will no longer appear in Open calls.'],entry:['Delete your entry?','It will be removed from the challenge along with its votes.'],collab:['Remove this collaboration?','It will disappear from your profile.'],message:['Delete this message?','It will be removed for everyone in the conversation.'],turn:['Delete your turn?','The piece closes up around the gap. You can add a new turn later if it’s open.']}[d.kind];
  if(!T)return ACT.doDel(d);
  openModal(`<h2>${T[0]}</h2><p class="sub" style="margin-bottom:18px">${T[1]}</p><div class="gap" style="gap:10px"><button class="btn block lift" data-act="doDel" data-kind="${esc(d.kind)}" data-id="${esc(d.id||'')}" data-pid="${esc(d.pid||'')}">Delete</button><button class="btn ghost block" data-act="closeModal">Cancel</button></div>`);
 },
 doDel(d){
  const k=d.kind,id=d.id,pid=d.pid;
  if(k==='turn'){const r=RL(pid);if(r){const i=r.turns.findIndex(t=>t.id===id),t0=r.turns[i];if(i>=0&&(t0.by===ME.h||isOwner('relay',r))){if(!r.by)r.by=pOwner('relay',r);const rb=t0.by;r.turns.splice(i,1);if(r.done&&r.turns.length<r.max)r.done=false;if(i>=r.turns.length||!r.turns.length)r.passTo=null;if(rb!==ME.h)notifyAcct(rb,`${ME.n} removed your turn from “${r.title}”.`,{name:'relay',id:r.id});if(!r.turns.length){S.relays=S.relays.filter(x=>x.id!==pid);Object.assign(S,{route:{name:'calls'},stack:[],callsTab:'relays'})}else if(rb===ME.h&&!r.turns.some(t=>t.by===ME.h))S.badges=S.badges.filter(b=>b.ch!==pid)}}closeModal();toast('Deleted');render();return}
  if(k==='post'){S.posts=S.posts.filter(x=>x.id!==id);S.saved.delete(id);S.liked.delete(id);S.openC.delete(id)}
  else if(k==='comment'){const q=S.posts.find(x=>x.id===pid);if(q)q.cm=q.cm.filter(m=>m.id!==id)}
  else if(k==='call'){S.opps=S.opps.filter(o=>o.id!==id)}
  else if(k==='request'){S.responded.delete(id)}
  else if(k==='entry'){const e=ENT(id);if(e){S.ents=S.ents.filter(x=>x.id!==id);S.myVotes.delete(id);if(!entries(e.ch).some(x=>x.by===ME.h))S.badges=S.badges.filter(b=>!(b.ch===e.ch&&b.t==='Participant'))}}
  else if(k==='collab'){S.collabs=S.collabs.filter(c=>c.id!==id)}
  else if(k==='note'){const n=S.notes.find(x=>x.id===id);if(n&&n.pending&&n.invId){const a=acctOf(n.from);if(a)a.data.invites=a.data.invites.filter(i=>i.id!==n.invId)}S.notes=S.notes.filter(x=>x.id!==id)}
  else if(k==='message'){const t=S.threads.find(x=>x.h===pid);if(t)t.msgs=t.msgs.filter(m=>m.id!==id);const a=acctOf(pid);if(a){const th=a.data.threads.find(x=>x.h===ME.h);if(th)th.msgs=th.msgs.filter(m=>m.id!==id)}}
  closeModal();toast(k==='request'?'Request withdrawn':k==='note'?'Removed':'Deleted');render();
 },
 goNote(d){const n=S.notes.find(x=>x.id===d.id);if(n&&n.go)go(Object.assign({},n.go),true)},
 async followRequest(d){try{await decideFollowRequest(d)}catch(error){toast(error.message||'Follow request could not be updated.')}},
 async thread(d){try{await syncVantoqeMessages();if(!S.threads.some(t=>t.h===d.id))throw new Error('This conversation could not be loaded. Please refresh your inbox and try again.');go({name:'thread',id:d.id},true)}catch(error){toast(error.message||'Could not open this conversation.')}},
 async startThread(d){try{await openCloudMessageThread(d.id);go({name:'thread',id:d.id},true)}catch(error){toast(error.message||'Could not open this conversation.')}},
 async findMsg(){
  try{await loadMessageCreators()}catch(error){toast('Creator list could not be loaded.');}
  openModal(`<h2>Find someone</h2><p class="sub" style="margin-bottom:14px">Choose a creator to message.</p><div class="gap">${PPL.filter(p=>p.h!==ME.h).map(p=>`<div class="card th" style="margin:0;display:flex;align-items:center;gap:12px"><button data-act="creator" data-id="${esc(p.h)}" aria-label="Open @${esc(p.h)} profile">${avatar(p,44)}</button><span class="wt" style="flex:1"><button data-act="creator" data-id="${esc(p.h)}"><b>${nm(p)}</b></button><span class="hd">${esc((p.sp||['Creator']).join(', '))}</span></span><button class="btn sm" data-act="startThread" data-id="${esc(p.h)}">Message</button></div>`).join('')}</div>`);
 },
 msgVideo(d){const p=person(d.id);openModal(`<h2>Video call</h2><p class="sub">Video calling is not connected to this version yet. A real call needs a signalling and media service; this button will not pretend to start one.</p><button class="btn block mt" data-act="closeModal">Close</button>`)},
 msgLink(d){openModal(`<h2>Share a link</h2><p class="sub">Paste a web link to send in this conversation.</p><div class="field mt"><input id="msg-link" type="url" placeholder="https://…"></div><button class="btn block mt" data-act="msgSendLink" data-id="${esc(d.id)}">Send link</button>`)},
 async msgSendLink(d){const el=$('#msg-link'),url=(el?.value||'').trim();if(!(url.startsWith('https://')||url.startsWith('http://')))return toast('Enter a valid web link.');const thread=S.threads.find(x=>x.h===d.id);if(!thread?.conversationId)return toast('Open the conversation again before sending.');try{await vantoqeMessageRequest('messages','POST',{conversation_id:thread.conversationId,sender_id:VANTOQE_SESSION.user.id,body:url,message_type:'link',client_nonce:crypto.randomUUID?crypto.randomUUID():null});await syncVantoqeMessages();closeModal();render()}catch(error){toast(error.message||'Link was not sent.')}},
 async uploadMessageAttachment(username,file,type,duration=0){
  const thread=S.threads.find(x=>x.h===username);if(!thread?.conversationId)return toast('Open the conversation again before attaching a file.');
  const isImage=type==='image',limit=isImage?15*1024*1024:20*1024*1024;
  if(!file||file.size===0)return toast('That file is empty.');if(file.size>limit)return toast(isImage?'Choose a photo smaller than 15 MB.':'Choose an audio recording smaller than 20 MB.');
  const allowed=isImage?['image/jpeg','image/png','image/webp','image/gif']:['audio/webm','audio/ogg','audio/mp4','audio/mpeg','audio/wav','audio/aac'];
  if(!allowed.includes(file.type))return toast(isImage?'Choose a JPG, PNG, WebP or GIF photo.':'This device produced an unsupported audio format.');
  const token=await ensureVantoqeSession(),ext=(file.type.split('/')[1]||'bin').replace('jpeg','jpg').replace(/[^a-z0-9]/g,'');
  const path=thread.conversationId+'/'+VANTOQE_SESSION.user.id+'/'+Date.now()+'-'+(crypto.randomUUID?crypto.randomUUID():'upload')+'.'+ext;
  const url=VANTOQE_SUPABASE_URL+'/storage/v1/object/vantoqe-messages/'+path.split('/').map(encodeURIComponent).join('/');
  const up=await fetch(url,{method:'POST',headers:{apikey:VANTOQE_STORAGE_KEY,Authorization:'Bearer '+token,'Content-Type':file.type,'x-upsert':'false'},body:file});
  if(!up.ok){const err=await up.json().catch(()=>({}));throw new Error(err.message||'Attachment upload failed.');}
  try{await vantoqeMessageRequest('messages','POST',{conversation_id:thread.conversationId,sender_id:VANTOQE_SESSION.user.id,body:isImage?'Photo':'Voice note',message_type:type,attachment_path:path,attachment_mime:file.type,duration_seconds:duration||null,client_nonce:crypto.randomUUID?crypto.randomUUID():null});}
  catch(error){await fetch(url,{method:'DELETE',headers:{apikey:VANTOQE_STORAGE_KEY,Authorization:'Bearer '+token}}).catch(()=>{});throw error;}
  await syncVantoqeMessages();render();
 },
 msgPhoto(d){const input=document.createElement('input');input.type='file';input.accept='image/jpeg,image/png,image/webp,image/gif';input.onchange=async()=>{const file=input.files?.[0];if(!file)return;try{await ACT.uploadMessageAttachment(d.id,file,'image')}catch(error){toast(error.message||'Photo could not be sent.')}};input.click()},
 msgCamera(d){const input=document.createElement('input');input.type='file';input.accept='image/*';input.setAttribute('capture','environment');input.onchange=async()=>{const file=input.files?.[0];if(!file)return;try{await ACT.uploadMessageAttachment(d.id,file,'image')}catch(error){toast(error.message||'Photo could not be sent.')}};input.click()},
 msgVoice(d){if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return toast('Voice recording is not supported by this browser.');openModal(`<h2>Voice note</h2><p class="sub">Allow microphone access, then record your message.</p><div id="voice-status" class="card mt" style="text-align:center;padding:22px">Ready to record</div><div class="row mt"><button class="btn block" data-act="beginVoice" data-id="${esc(d.id)}">Start recording</button><button class="btn ghost" data-act="closeModal">Cancel</button></div>`)},
 async beginVoice(d){try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});const recorder=new MediaRecorder(stream);const chunks=[];const started=Date.now();recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};recorder.onerror=()=>{stream.getTracks().forEach(t=>t.stop());toast('Recording failed. Please try again.');};recorder.onstop=async()=>{stream.getTracks().forEach(t=>t.stop());const blob=new Blob(chunks,{type:recorder.mimeType||'audio/webm'});try{await ACT.uploadMessageAttachment(d.id,blob,'audio',Math.round((Date.now()-started)/1000));closeModal()}catch(error){toast(error.message||'Voice note could not be sent.')}};recorder.start();const status=$('#voice-status');if(status)status.textContent='Recording…';const btn=document.querySelector('[data-act="beginVoice"]');if(btn){btn.textContent='Stop and send';btn.dataset.act='stopVoice';btn.dataset.id=d.id;btn.dataset.started=String(started)}window.__vantoqeRecorder=recorder; }catch(error){toast('Microphone permission is needed to record a voice note.')}},
 stopVoice(){const recorder=window.__vantoqeRecorder;if(recorder&&recorder.state!=='inactive')recorder.stop();window.__vantoqeRecorder=null},
 pickPerson(d){closeModal();ACT.startThread(d)},
 async sendMsg(d){
  const i=$('#msg'),textValue=i?.value?.trim()||'';if(!textValue)return;
  const thread=S.threads.find(x=>x.h===d.id);if(!thread?.conversationId)return toast('Open the conversation again before sending.');
  const btn=document.querySelector('[data-act="sendMsg"][data-id="'+CSS.escape(d.id)+'"]');if(btn)btn.disabled=true;
  try{
   const nonce=crypto.randomUUID?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==='x'?r:(r&3|8)).toString(16)});
   await vantoqeMessageRequest('messages','POST',{conversation_id:thread.conversationId,sender_id:VANTOQE_SESSION.user.id,body:textValue,message_type:'text',client_nonce:nonce});
   await syncVantoqeMessages();render();const n=$('#msg');if(n)n.focus();window.scrollTo(0,document.body.scrollHeight);
  }catch(error){toast(error.message||'Message was not sent. Please try again.');if(btn)btn.disabled=false;}
 },
 invite(d){
  if(S.invites.some(x=>x.to===d.id))return toast('You already sent a request to '+person(d.id).n+'.');
  const inv={id:'i'+Date.now(),to:d.id};S.invites.push(inv);
  const a=acctOf(d.id);if(a)a.data.notes.unshift({id:'n'+Date.now()+Math.random(),t:'collab',from:ME.h,invId:inv.id,what:'Collaboration',text:`${ME.n} invited you to collaborate.`,pending:1,unread:1,ago:'now'});
  toast('Request sent to '+person(d.id).n);render();
 },
 share(d){
  const url=`vantoqe.app/${d.id}`;
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(url).then(()=>toast('Portfolio link copied'),()=>toast('Your link: '+url));else toast('Your link: '+url);
 },
 editProfile(){
  S.file=null;S.fileUrl=null;S.rmPhoto=false;
  openModal(`<h2>Edit profile</h2><div class="gap mt">
  <div class="field avpick"><span style="font-weight:700;font-size:14px">Profile photo</span><div class="row"><div id="prev">${avatar(ME,84)}</div>
   <div class="gap" style="gap:8px;justify-items:start"><label class="btn sm ghost" for="file">${ic('upload',16)}Change photo</label><input id="file" class="vh" type="file" accept="image/jpeg,image/png,image/webp">${ME.img?'<button class="btn sm ghost" data-act="removePhoto">Remove photo</button>':''}</div></div>
   </div>
  <div class="field"><label for="e-name">Display name</label><input id="e-name" maxlength="40" value="${esc(ME.n)}"></div>
  <div class="field"><label for="e-bio">Bio</label><textarea id="e-bio" maxlength="160">${esc(ME.bio)}</textarea></div>
  <div class="field"><label for="e-sp">Specialties</label><input id="e-sp" value="${esc(ME.sp.join(', '))}" placeholder="Photography, Poetry"></div>
  <div class="field"><label for="e-link">Website</label><input id="e-link" value="${esc(ME.link)}" placeholder="yourname.com"></div>
  <p class="err" id="err" role="alert"></p><button class="btn block lift" data-act="saveProfile">Save changes</button></div>`);
 },
 saveProfile(){
  const n=$('#e-name').value.trim();if(n.length<2){$('#err').textContent='Add a display name.';return}
  if(S.fileUrl)ME.img=S.fileUrl;else if(S.rmPhoto)ME.img=null;
  ME.n=n;ME.bio=$('#e-bio').value.trim();ME.sp=$('#e-sp').value.split(',').map(x=>x.trim()).filter(Boolean);if(!ME.sp.length)ME.sp=['Creator'];ME.link=$('#e-link').value.trim();
  closeModal();toast('Saved');render();
 },
 people(d){peopleModal(d.id,d.kind)},
 async pfollow(d){try{const result=await toggleVantoqeFollow(d.id);if(result==='followed')notifyAcct(d.id,`${ME.n} started following you.`);await syncVantoqeFollowStats(d.id);await syncVantoqeFollowStats(d.h);peopleModal(d.h,d.kind);render();toast(result==='followed'?'Following':result==='unfollowed'?'Unfollowed':result==='requested'?'Follow request sent':'Follow request cancelled')}catch(error){toast(error.message||'Follow could not be updated.')}},
 openPerson(d){closeModal();ACT.creator(d)},
 removePhoto(){S.rmPhoto=true;S.fileUrl=null;$('#prev').innerHTML=`<span class="av" style="width:84px;height:84px;background:linear-gradient(150deg,#B04BFF,#5B5BFF)">${ic('user',46)}</span>`;toast('Photo will be removed when you save')},
 pfCat(d){S.pfCat=d.id;render()},
 viewWork(d){
  const w=S.posts.find(p=>p.id===d.id),own=w.by===ME.h;
  openModal(`<h2>${esc(w.title||'Untitled')}</h2><p class="sub" style="margin-bottom:14px">${esc(w.cat)} · ${esc(w.date)}</p><div class="media" style="border-radius:22px">${media(w)}</div>
  ${w.cap&&!w.text?`<p class="mt">${esc(w.cap)}</p>`:''}
  <div class="row wrap mt" style="gap:8px"><button class="btn sm ghost" data-act="saveW" data-id="${w.id}">${ic('bookmark',16)}${S.saved.has(w.id)?'Saved':'Save'}</button><button class="btn sm ghost" data-act="sharePost" data-id="${w.id}">${ic('share',16)}Share</button></div>`);
 },
 featureWork(d){const w=S.posts.find(p=>p.id===d.id);w.feat=w.feat?0:1;closeModal();toast(w.feat?'Featured':'Unfeatured');render()},
 deleteWork(d){S.posts=S.posts.filter(p=>p.id!==d.id);closeModal();toast('Deleted');render()},
 accounts(){accountsModal()},
 settings(){go({name:'settings'},true)},
 async requestCameraMic(){
  try{await window.vantoqeRequestAppPermissions?.(['camera','microphone']);toast('Camera and microphone permission request sent. If blocked, open Android app settings.')}
  catch(err){toast('Could not request camera and microphone permissions. Open Android app settings.')}
 },
 async enableNotifications(){
  try{const result=await window.vantoqeRequestAppPermissions?.(['notifications']);const state=result?.notifications||'requested';toast(state==='granted'?'Notifications permission enabled.':'Notification permission request sent.')}
  catch(err){toast('Could not request notification permission. Open Android app settings.')}
 },
 openPermissionSettings(){window.vantoqeOpenAppPermissionSettings?.()},
 savedPage(){go({name:'saved'},true)},
 authMode(d){S.auth.mode=d.id;S.auth.prefill='';render()},
 authCancel(){if(S.auth){S.auth=null;render();window.scrollTo(0,0)}},
 goAuth(d){closeModal();S.auth={mode:d.id};render();window.scrollTo(0,0)},
 addAccount(){closeModal();S.auth={mode:'in',adding:true};render();window.scrollTo(0,0)},
 pickAcct(d){
  closeModal();const a=S.accounts.find(x=>x.id===d.id);if(!a)return;
  if(a.loggedIn){activate(a);toast('Switched to @'+a.h)}
  else{S.auth={mode:'in',prefill:a.h,adding:!!(S.auth&&S.auth.adding)||!!S.activeId};render();setTimeout(()=>{const f=$('#a-pass');if(f)f.focus()},0)}
 },
 switchAcc(d){closeModal();const a=S.accounts.find(x=>x.id===d.id);if(a&&a.id!==S.activeId){activate(a);toast('Switched to @'+a.h)}},
 async signIn(){
  const e=$('#err'),u=$('#a-user').value.trim().toLowerCase().replace(/^@/,''),pw=$('#a-pass').value;
  if(!u){e.textContent='Enter your username.';return}if(!pw){e.textContent='Enter your password.';return}
  const b=$('[data-act="signIn"]');if(b)b.disabled=true;
  try{const result=await vantoqeAuth({action:'login',username:u,password:pw});const meta=result.user?.user_metadata||{},display=meta.display_name||u;
   let a=S.accounts.find(x=>x.id===result.user.id||x.h===u);
   if(!a){a={id:result.user.id,h:u,pass:null,loggedIn:true,profile:{n:display,bio:'',sp:['Creator'],link:'',img:null},data:freshData()};S.accounts.push(a)}
   else{a.id=result.user.id;a.h=u;a.pass=null;a.loggedIn=true;a.profile={...a.profile,n:display}}
   storeVantoqeSession(result);activate(a);loadCloudShorts();toast('Welcome back, '+display.split(' ')[0]);
  }catch(err){e.textContent=err.message||'Sign in failed. Please try again.'}finally{if(b)b.disabled=false}
 },
 async signUp(){
  const e=$('#err'),n=$('#a-name').value.trim(),u=$('#a-user').value.trim().toLowerCase().replace(/^@/,''),pw=$('#a-pass').value;
  if(n.length<2){e.textContent='Add your name.';return}if(!/^[a-z0-9_]{3,20}$/.test(u)){e.textContent='Usernames are 3 to 20 letters, numbers or underscores.';return}if(pw.length<8){e.textContent='Choose a password of at least 8 characters.';return}
  const b=$('[data-act="signUp"]');if(b)b.disabled=true;
  try{const result=await vantoqeAuth({action:'signup',username:u,password:pw,display_name:n});
   const a={id:result.user.id,h:u,pass:null,loggedIn:true,profile:{n,bio:'New on Vantoqe.',sp:['Creator'],link:'',img:null},data:freshData()};
   storeVantoqeSession(result);S.accounts.push(a);activate(a);loadCloudShorts();toast('Welcome to Vantoqe, '+n.split(' ')[0]);
  }catch(err){e.textContent=err.message||'Account creation failed. Please try again.'}finally{if(b)b.disabled=false}
 },
 logout(){
  saveSession();const a=S.accounts.find(x=>x.id===S.activeId);if(a)a.loggedIn=false;
  clearVantoqeSession();if(liveRoom)endLiveSession(true);
  S.activeId=null;enterGuest();rebuildShadows();closeModal();S.auth=null;render();window.scrollTo(0,0);toast('Logged out');
 },
 toggleAdmin(){S.admin=!S.admin;toast(S.admin?'Admin view on':'Admin view off');render()},

 pieceNew(){if(!S.activeId){promptJoin('create a Pass the Piece');return;}openModal('<h2>Create a piece</h2><div class="gap mt"><div class="field"><label for="piece-title">Title</label><input id="piece-title" maxlength="100"></div><div class="field"><label for="piece-description">Creative direction</label><textarea id="piece-description" maxlength="2000"></textarea></div><fieldset class="field"><legend>Formats</legend>'+['photo','video','short','writing','illustration','audio'].map(x=>'<label><input type="checkbox" name="piece-format" value="'+x+'" '+(x==='writing'?'checked':'')+'> '+x+'</label> ').join('')+'</fieldset><div class="field"><label for="piece-new-vis">Visibility</label><select id="piece-new-vis"><option value="private">Private</option><option value="unlisted">Unlisted</option><option value="public">Public</option></select></div><div class="field"><label for="piece-new-mode">Contribution mode</label><select id="piece-new-mode"><option value="both">Continue & Remix</option><option value="continue">Continue only</option><option value="remix">Remix only</option></select></div><p id="piece-create-error" class="err" role="alert"></p><button class="btn block lift" data-act="pieceCreate">Create studio</button></div>')},
 async pieceCreate(){await pieceCreate()},
 async pieceOpen(d){try{await pieceOpen(d.id);go({name:'pieceStudio',id:d.id},true)}catch(e){toast(e.message||'Could not open studio')}},
 async pieceAccept(d){try{await pieceReq('creative_project_contributors?id=eq.'+d.id,'PATCH',{status:'accepted'});await pieceLoad();toast('Invitation accepted')}catch(e){toast(e.message||'Could not accept invitation')}},
 async pieceAddWriting(){try{await pieceAdd('writing')}catch(e){toast(e.message||'Could not add writing')}},
 pieceUpload(){S.pieceUploadType=null;const f=$('#piece-file');if(f)f.click()},
 pieceUploadKind(d){S.pieceUploadType=d.id;const f=$('#piece-file');if(f){f.accept=d.id==='photo'||d.id==='illustration'?'image/*':d.id==='audio'?'audio/*':'video/*';f.click()}},
 async pieceBranch(d){try{S.pieceBranch=d.id;await pieceOpen(S.pieceCurrent.id);render()}catch(e){toast(e.message||'Could not switch branch')}},
 async pieceContinue(){try{await pieceAdd('writing')}catch(e){toast(e.message||'Could not continue')}},
 async pieceRemix(){try{await pieceRemix()}catch(e){toast(e.message||'Could not create remix')}},
 async pieceSaveVersion(){try{await pieceSaveVersion()}catch(e){toast(e.message||'Could not save version')}},
 async pieceVersions(){try{await pieceVersions()}catch(e){toast(e.message||'Could not load versions')}},
 async pieceRestore(d){try{await pieceRestore(d.id)}catch(e){toast(e.message||'Could not restore version')}},
 async pieceInvite(){try{await pieceInvite()}catch(e){toast(e.message||'Could not invite creator')}},
 async pieceSettings(){try{const p=S.pieceCurrent,m=$('#piece-mode').value,v=$('#piece-vis').value;await pieceReq('creative_projects?id=eq.'+p.id,'PATCH',{visibility:v,contribution_mode:m,allow_continue:m!=='remix',allow_remix:m!=='continue',updated_at:new Date().toISOString()});await pieceOpen(p.id);render();toast('Saved')}catch(e){toast(e.message||'Could not save controls')}},
 closeModal
};

document.addEventListener('change',async e=>{
 if(e.target?.id==='piece-file'){const f=e.target.files?.[0];if(f){try{await pieceUploadFile(f)}catch(err){toast(err.message||'Upload failed')}e.target.value='';}}
 const el=e.target;if(el?.matches('[data-piece-filter],[data-piece-rotate],[data-piece-crop],[data-piece-caption],[data-piece-trim-start],[data-piece-trim-end],[data-piece-speed]')){const id=el.dataset.pieceFilter||el.dataset.pieceRotate||el.dataset.pieceCrop||el.dataset.pieceCaption||el.dataset.pieceTrimStart||el.dataset.pieceTrimEnd||el.dataset.pieceSpeed,item=S.pieceCurrent?._items?.find(x=>x.id===id);if(!item)return;const c={...(item.content||{})};if(el.dataset.pieceFilter)c.filter=el.value;else if(el.dataset.pieceRotate)c.rotation=Number(el.value);else if(el.dataset.pieceCrop)c.crop=el.value;else if(el.dataset.pieceCaption)c.caption=el.value;else if(el.dataset.pieceTrimStart)c.trim_start=Number(el.value);else if(el.dataset.pieceTrimEnd)c.trim_end=Number(el.value);else if(el.dataset.pieceSpeed)c.speed=Number(el.value);item.content=c;try{await pieceReq('creative_project_items?id=eq.'+id,'PATCH',{content:c,updated_at:new Date().toISOString()});const card=el.closest('.piece-item'),img=card?.querySelector('img'),video=card?.querySelector('video');if(img){img.style.filter=c.filter||'none';img.style.transform='rotate('+Number(c.rotation||0)+'deg)';if(c.crop&&c.crop!=='auto')img.style.aspectRatio=c.crop}if(video&&c.speed)video.playbackRate=c.speed}catch(err){toast('Edit could not be saved')}}
});
let pieceAutosaveTimer=null;
document.addEventListener('input',e=>{const el=e.target;if(el?.matches('.piece-writing')){clearTimeout(pieceAutosaveTimer);pieceAutosaveTimer=setTimeout(()=>pieceSaveText(el.dataset.pieceId,el.value),800)}});
document.addEventListener('input',e=>{if(e.target?.id==='msg-search'){const q=e.target.value.trim().toLowerCase();document.querySelectorAll('.msg-conversation-row').forEach(row=>{row.hidden=!!q&&!row.dataset.search.includes(q)})}});
document.addEventListener('click',e=>{if(LP.fired){LP.fired=false;e.preventDefault();e.stopPropagation();return}const b=e.target.closest('[data-act]');if(!b||b.disabled)return;const a=b.dataset.act,f=ACT[a];if(!f)return;e.preventDefault();if(b.dataset.close)closeModal();if(a==='closeModal'&&liveRoom){endLiveSession(true);return}if(!S.activeId&&GATE[a]){promptJoin(GATE[a]);return}f(b.dataset,b)},true);
document.addEventListener('input',e=>{if(e.target.id==='q'){S.q=e.target.value;$('#results').innerHTML=exploreResults()}});
document.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&e.target.dataset&&e.target.dataset.enter&&!S.activeId&&GATE[e.target.dataset.enter]){e.preventDefault();promptJoin(GATE[e.target.dataset.enter]);return}
  if(e.key==='Escape'){if($('#modal').classList.contains('on'))closeModal();else if(SV.on)closeShorts()}
  if(e.key==='Enter'&&e.target.dataset&&e.target.dataset.enter){e.preventDefault();ACT[e.target.dataset.enter](e.target.dataset)}
});
document.addEventListener('pointerdown',e=>{
  const st=e.target.closest('.sstage.editing');if(!st||!S.sh||S.sh.id!==st.dataset.id)return;
  const q=shPt(st,e);
  if(S.sh.mode==='draw'){e.preventDefault();S.sh.cur={color:S.sh.color,w:S.sh.w,pts:[q]};try{st.setPointerCapture(e.pointerId)}catch(_){}shPending()}
  else{S.sh.pos=q;shPending()}
});
document.addEventListener('pointermove',e=>{
  if(!S.sh||!S.sh.cur)return;const st=$('.sstage.editing');if(!st)return;
  const q=shPt(st,e),l=S.sh.cur.pts[S.sh.cur.pts.length-1];
  if(Math.hypot(q[0]-l[0],q[1]-l[1])>.5){S.sh.cur.pts.push(q);shPending()}
});
['pointerup','pointercancel'].forEach(t=>document.addEventListener(t,()=>{
  if(S.sh&&S.sh.cur){if(S.sh.cur.pts.length===1)S.sh.cur.pts.push([S.sh.cur.pts[0][0]+.1,S.sh.cur.pts[0][1]]);S.sh.strokes.push(S.sh.cur);S.sh.cur=null;shPending();render()}
}));
document.addEventListener('input',e=>{if(e.target.id==='sh-text'&&S.sh){S.sh.text=e.target.value;shPending()}});
document.addEventListener('change',e=>{
  if(e.target.id==='shfile'){
    const f=e.target.files[0],er=$('#err');if(!f)return;
    if(/^image\//.test(f.type)){
      if(!['image/jpeg','image/png','image/webp'].includes(f.type)){if(er)er.textContent='That file type isn’t supported. Please choose another.';e.target.value='';return}
      imgToDataUrl(f).then(u=>{S.shUrl=u;S.shType='image';if(er)er.textContent='';$('#shprev').innerHTML=`<img src="${u}" alt="Preview" style="width:100%;max-height:280px;object-fit:cover;border-radius:18px">`}).catch(()=>{if(er)er.textContent='That image can’t be read. Please choose another.'});return;
    }
    if(!/^video\//.test(f.type)){if(er)er.textContent='That file isn’t a photo or video. Please choose another.';e.target.value='';return}
    if(f.size>80*1024*1024){if(er)er.textContent='That video is too large. Please choose a smaller one.';e.target.value='';return}
    const url=URL.createObjectURL(f),vv=document.createElement('video');vv.preload='metadata';
    vv.onloadedmetadata=()=>{if(vv.duration>60){if(er)er.textContent='That video is too long. Please keep it under 60 seconds.';URL.revokeObjectURL(url);e.target.value='';return}S.shUrl=url;S.shType='video';S.shVType=f.type;fileToData(f).then(u=>{if(u)S.shUrl=u});if(er)er.textContent='';$('#shprev').innerHTML=`<video class="vprev" src="${url}" muted playsinline controls></video>`};
    vv.onerror=()=>{if(er)er.textContent='That video can’t be played here. Please choose another.';URL.revokeObjectURL(url);e.target.value=''};
    vv.src=url;return;
  }
  if(e.target.id==='pvfile'){
    const f=e.target.files[0],er=$('#err');if(!f)return;
    if(!/^video\//.test(f.type)){if(er)er.textContent='That file isn’t a supported video. Please choose another.';e.target.value='';return}
    if(f.size>80*1024*1024){if(er)er.textContent='That video is too large. Please choose a smaller one.';e.target.value='';return}
    const url=URL.createObjectURL(f),vv=document.createElement('video');vv.preload='metadata';
    vv.onloadedmetadata=()=>{if(vv.duration>120){if(er)er.textContent='That video is too long. Please keep it under 2 minutes.';URL.revokeObjectURL(url);e.target.value='';return}S.pvUrl=url;fileToData(f).then(u=>{if(u)S.pvUrl=u});if(er)er.textContent='';$('#pvprev').innerHTML=`<video class="vprev" src="${url}" muted playsinline controls></video><span class="sub">${esc(f.name)}</span>`};
    vv.onerror=()=>{if(er)er.textContent='That video can’t be played here. Please choose another.';URL.revokeObjectURL(url);e.target.value=''};
    vv.src=url;return;
  }
  if(e.target.id==='afile'){
    const f=e.target.files[0],er=$('#err');if(!f)return;
    if(!/^audio\//.test(f.type)){if(er)er.textContent='That file isn’t a supported audio file. Please choose another.';e.target.value='';return}
    if(f.size>20*1024*1024){if(er)er.textContent='That audio file is too large. Please choose a smaller one.';e.target.value='';return}
    if(S.aUrl&&String(S.aUrl).startsWith('blob:'))URL.revokeObjectURL(S.aUrl);S.aUrl=URL.createObjectURL(f);fileToData(f).then(u=>{if(u)S.aUrl=u});if(er)er.textContent='';
    $('#aprev').innerHTML=`<audio controls src="${S.aUrl}" style="width:100%"></audio><span class="sub">${esc(f.name)}</span>`;return;
  }
  if(e.target.id!=='file')return;
  const f=e.target.files[0],er=$('#err');if(!f)return;
  if(!['image/jpeg','image/png','image/webp'].includes(f.type)){if(er)er.textContent='That file type isn’t supported. Please choose a photo.';e.target.value='';return}
  if(f.size>10*1024*1024){if(er)er.textContent='That image is too large. Please choose a smaller one.';e.target.value='';return}
  if(S.fileUrl&&String(S.fileUrl).startsWith('blob:'))URL.revokeObjectURL(S.fileUrl);
  S.file=f;S.fileUrl=null;if(er)er.textContent='';S.rmPhoto=false;
  const isAv=!!e.target.closest('.avpick');
  imgToDataUrl(f).then(u=>{S.fileUrl=u;const pv=$('#prev');if(pv)pv.innerHTML=isAv?`<img class="avimg" src="${u}" alt="Preview of your new profile photo">`:`<img src="${u}" alt="Preview of your upload"><span class="sub">${esc(f.name)}</span>`}).catch(()=>{const e2=$('#err');if(e2)e2.textContent='That image can’t be read. Please choose another.'});
});

/* saving: accounts, posts and everything else survive a reload */
const STATE_KEY='vantoqe-prototype-state';
let BOOTED=false,LATE=false,SAVE_T=null,WARNED=false;
const DB={
  mode:'none',
  async get(){
    if(window.storage){try{const r=await window.storage.get(STATE_KEY,false);this.mode='storage';return r&&r.value}catch(e){if(e&&e.code==='read_failed')this.mode='storage';}}
    try{const v=localStorage.getItem(STATE_KEY);this.mode='local';return v}catch(e){}
    return null;
  },
  async set(v){
    if(window.storage){try{const r=await window.storage.set(STATE_KEY,v,false);if(r){this.mode='storage';return true}}catch(e){}}
    try{localStorage.setItem(STATE_KEY,v);this.mode='local';return true}catch(e){return false}
  },
  async del(){
    if(window.storage){try{await window.storage.delete(STATE_KEY,false)}catch(e){}}
    try{localStorage.removeItem(STATE_KEY)}catch(e){}
  }
};
const SEED_SIG=[SESSION_KEYS.join(),S.posts.map(x=>x.id).join(),S.shorts.map(x=>x.id).join(),S.relays.map(x=>x.id).join(),S.projects.map(x=>x.id).join(),S.ents.map(x=>x.id).join(),S.chs.map(x=>x.id).join(),S.opps.map(x=>x.id).join(),S.shared.map(x=>x.id).join()].join('|');
const jsonRep=function(k,v){const raw=this[k];if(raw instanceof Date)return {$date:raw.getTime()};if(raw instanceof Set)return {$set:[...raw]};return v};
const jsonRev=(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?(Array.isArray(v.$set)?new Set(v.$set):('$date' in v?new Date(v.$date):v)):v;
const isBlob=u=>typeof u==='string'&&u.startsWith('blob:');
function stateText(){
  saveSession();
  const o=JSON.parse(JSON.stringify({sig:SEED_SIG,activeId:S.activeId,accounts:S.accounts,posts:S.posts,shorts:S.shorts,relays:S.relays,projects:S.projects,ents:S.ents,chs:S.chs,opps:S.opps,shared:S.shared},jsonRep));
  o.shorts=o.shorts.filter(s=>!isBlob(s.url));
  o.shared=o.shared.filter(x=>!(x.media.type==='video'&&isBlob(x.media.src)));
  o.projects.forEach(x=>x.roles.forEach(r=>{if(r.c&&isBlob(r.c.src)){r.by=null;r.c=null}}));
  return JSON.stringify(o);
}
async function saveNow(){
  if(!BOOTED)return;
  let t;try{t=stateText()}catch(e){return}
  const ok=await DB.set(t);
  if(!ok&&!WARNED){WARNED=true;toast('Storage is full. Recent changes may not be kept after a reload.')}
  paintNote();
}
function scheduleSave(){if(!BOOTED)return;clearTimeout(SAVE_T);SAVE_T=setTimeout(saveNow,700)}
function paintNote(){}
async function restore(){
  const raw=await DB.get();if(!raw||LATE)return false;
  let o;try{o=JSON.parse(raw,jsonRev)}catch(e){return false}
  if(!o||o.sig!==SEED_SIG||!Array.isArray(o.accounts)||!o.accounts.length)return false;
  const f=freshData();
  o.accounts.forEach(a=>{a.data=a.data||{};SESSION_KEYS.forEach(k=>{if(a.data[k]===undefined)a.data[k]=f[k]});MENU_SESSION_KEYS.forEach(k=>{if(a.data[k]===undefined)a.data[k]=f[k]})});
  S.accounts=o.accounts;S.posts=o.posts||S.posts;S.shorts=o.shorts||S.shorts;S.relays=o.relays||S.relays;S.projects=o.projects||S.projects;S.ents=o.ents||S.ents;S.chs=o.chs||S.chs;S.opps=o.opps||S.opps;S.shared=o.shared||S.shared;
  const a=S.accounts.find(x=>x.id===o.activeId);
  if(a)loadSession(a);else{S.activeId=null;enterGuest()}
  S.auth=null;rebuildShadows();return true;
}
function imgToDataUrl(f,max=1280,q=.82){
  return new Promise((res,rej)=>{
    const u=URL.createObjectURL(f),im=new Image();
    im.onload=()=>{const sc=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*sc));c.height=Math.max(1,Math.round(im.height*sc));const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);try{res(c.toDataURL('image/jpeg',q))}catch(e){rej(e)}};
    im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('bad image'))};im.src=u;
  });
}
function fileToData(f,limit=1200*1024){
  return new Promise(res=>{if(f.size>limit)return res(null);const r=new FileReader();r.onload=()=>res(r.result);r.onerror=()=>res(null);r.readAsDataURL(f)});
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(SAVE_T);saveNow()}});
window.addEventListener('pagehide',()=>{clearTimeout(SAVE_T);saveNow()});
(async()=>{
  const t=new Promise(r=>setTimeout(()=>{LATE=true;r(false)},1800));
  try{await Promise.race([restore(),t])}catch(e){}
  BOOTED=true;render();paintNote();loadCloudShorts();
})();
})();
