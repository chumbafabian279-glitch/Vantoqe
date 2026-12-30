(() => {
  'use strict';
  const EMOJIS = ['❤️','😂','🔥','👏','😮','👍','😍','🥰','🙏','🎉','💯','😢','🤔','😎','✨','💜','💙','🤝'];
  let inbox = [], thread = [], activePeer = null, activeConversation = null;
  let loadingInbox = false, loadingThread = false, inboxLoadedFor = null, inboxRealtimeRefreshTimer = null;
  let searchText = '', replyTo = null, realtimeChannel = null, refreshTimer = null;
  let recorder = null, recorderStream = null, recorderChunks = [], recording = false;
  let signedMedia = new Map(), signedMediaExpiry = new Map(), signedMediaUserId = null, messageReadRows = [], reactionRows = [];
  let inboxFilter='All', conversationSettings=new Map(), messageSearchIds=new Set(), draftByConversation=new Map(), messageRequests=[];
  let remotePresenceStatus='idle', remotePresenceTimer=null, typingTimer=null, lastActiveAt=null, presenceRefreshTimer=null, presenceHeartbeatTimer=null;

  const ctx = () => window.vantoqeMessagingContext ? window.vantoqeMessagingContext() : null;

  const style=document.createElement('style');style.dataset.vantoqeMessageEnhancements='true';style.textContent=
    '.vq-msg-actions{display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin:3px 0 2px;position:relative}'+
    '.vq-msg-reactions{display:flex;gap:4px;flex-wrap:wrap;margin:0!important}'+
    '.vq-msg-reaction-chip,.vq-msg-reaction-add{border:1px solid #e7e2ef;background:#fff;color:#514965;border-radius:14px;padding:3px 8px;font-size:12px;min-height:28px;cursor:pointer}'+
    '.vq-msg-reaction-chip.mine{background:#eee8fb;border-color:#9b83d0;color:#563b91}'+
    '.vq-msg-reaction-add{font-size:15px;padding:2px 8px;color:#76629b}'+
    '.vq-msg-line{position:relative}'+
    '.vq-msg-peer-status{display:inline-flex;align-items:center;gap:5px;min-height:16px;color:#766d7e;font-size:11px;font-weight:500}'+
    '.vq-msg-peer-status .vq-msg-online-dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:#26a66a;box-shadow:0 0 0 2px #e7f5ec}'+
    '.vq-msg-peer-status.is-live{color:#4d3a70}';
  if(!document.querySelector('style[data-vantoqe-message-enhancements]'))document.head.appendChild(style);

  const $ = (s, root=document) => root.querySelector(s);
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const initials = p => String((p && (p.display_name || p.username)) || 'V').trim().slice(0,1).toUpperCase();
  const avatar = (p, size=48) => {
    const url = p && p.avatar_url;
    return '<span class="vq-msg-avatar" style="width:'+size+'px;height:'+size+'px">'+
      (url ? '<img src="'+esc(url)+'" alt="" loading="lazy">' : '<span>'+esc(initials(p))+'</span>')+'</span>';
  };
  const online = id => { const c=ctx(); try{return !!(c && c.isOnline && c.isOnline(id));}catch(_){return false;} };
  const canSeeActivity = id => { const c=ctx(); try{return !!(c && c.canSeeActivity && c.canSeeActivity(id));}catch(_){return false;} };
  function peerStatusText(){
    if(remotePresenceStatus==='recording')return 'Recording a voice note…';
    if(remotePresenceStatus==='typing')return 'Typing…';
    if(online(activePeer&&activePeer.id))return 'Active now';
    if(lastActiveAt&&canSeeActivity(activePeer&&activePeer.id))return 'Active '+relative(lastActiveAt);
    return '@'+esc(activePeer&&activePeer.username||'');
  }
  function updatePeerStatus(){const el=$('#vq-msg-peer-status');if(!el||!activePeer)return;const live=remotePresenceStatus==='typing'||remotePresenceStatus==='recording'||online(activePeer.id);el.classList.toggle('is-live',live);el.innerHTML=(online(activePeer.id)&&remotePresenceStatus==='idle'?'<i class="vq-msg-online-dot"></i>':'')+peerStatusText();}
  function broadcastPresence(status){
    const c=ctx();if(!c||!c.cloudUser||!realtimeChannel||!activeConversation||String(activeConversation).startsWith('request:'))return;
    try{realtimeChannel.send({type:'broadcast',event:'vq_presence',payload:{user_id:c.cloudUser.id,status:status,at:Date.now()}});}catch(_){ }
  }
  function setRemotePresence(status){remotePresenceStatus=status||'idle';clearTimeout(remotePresenceTimer);if(remotePresenceStatus!=='idle')remotePresenceTimer=setTimeout(()=>{remotePresenceStatus='idle';updatePeerStatus();},remotePresenceStatus==='recording'?12000:3500);updatePeerStatus();}
  async function loadPeerLastActive(peerId){
    const c=ctx();lastActiveAt=null;if(!c||!c.sb||!peerId||!canSeeActivity(peerId)){updatePeerStatus();return;}
    const q=await c.sb.from('user_presence').select('updated_at').eq('user_id',peerId).maybeSingle();
    if(!q.error&&q.data&&q.data.updated_at)lastActiveAt=q.data.updated_at;
    updatePeerStatus();
  }
  function sendTyping(){
    broadcastPresence('typing');clearTimeout(typingTimer);
    typingTimer=setTimeout(()=>broadcastPresence('idle'),1800);
  }
  const time = v => {
    if(!v)return '';
    const d=new Date(v);
    if(Number.isNaN(d.getTime()))return '';
    const now=new Date(), same=d.toDateString()===now.toDateString();
    return same ? d.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'}) : d.toLocaleDateString([], {month:'short',day:'numeric'});
  };
  const relative = v => {
    if(!v)return '';
    const ms=Date.now()-new Date(v).getTime();
    if(ms<60000)return 'Just now';
    if(ms<3600000)return Math.floor(ms/60000)+'m ago';
    if(ms<86400000)return Math.floor(ms/3600000)+'h ago';
    return time(v);
  };
  const profileUrl = p => {
    const c=ctx();
    if(!c || !c.sb || !p || !p.avatar_path)return null;
    try{return c.sb.storage.from('vantoqe-avatars').getPublicUrl(p.avatar_path).data.publicUrl;}catch(_){return null;}
  };
  const mapProfile = p => Object.assign({},p,{avatar_url:profileUrl(p)});
  const showError = msg => {
    const el=$('#vq-msg-error'); if(el)el.textContent=msg || 'Something went wrong. Please try again.';
  };
  const api = () => {
    const c=ctx();
    if(!c || !c.sb || !c.cloudUser)throw new Error('Please sign in to use messages.');
    return c;
  };

  async function loadInbox(force=false) {
    const c=ctx(); if(!c || !c.sb || !c.cloudUser)return;
    if(loadingInbox)return;
    if(!force && inboxLoadedFor===c.cloudUser.id)return;
    loadingInbox=true; inboxLoadedFor=c.cloudUser.id;
    try {
      const requestsQ=await c.sb.from('message_requests').select('id,sender_id,body,created_at').eq('recipient_id',c.cloudUser.id).eq('status','pending').order('created_at',{ascending:false});
      if(requestsQ.error)throw requestsQ.error;
      const requestRows=requestsQ.data||[];
      const requestProfiles=requestRows.length?await c.sb.from('profiles').select('id,username,display_name,avatar_path').in('id',[...new Set(requestRows.map(x=>x.sender_id))]):{data:[],error:null};
      if(requestProfiles.error)throw requestProfiles.error;
      const rp=new Map((requestProfiles.data||[]).map(x=>[x.id,mapProfile(x)]));
      messageRequests=requestRows.map(x=>Object.assign(rp.get(x.sender_id)||{},x,{is_request:true})).filter(x=>x.id&&x.username);
      const mine=await c.sb.from('conversation_members').select('conversation_id').eq('user_id',c.cloudUser.id);
      if(mine.error)throw mine.error;
      const conversationIds=[...new Set((mine.data||[]).map(x=>x.conversation_id))];
      if(!conversationIds.length){inbox=[];conversationSettings.clear();loadingInbox=false;paintInbox();return;}
      const [membersQ,settingsQ]=await Promise.all([
        c.sb.from('conversation_members').select('conversation_id,user_id').in('conversation_id',conversationIds),
        c.sb.from('conversation_user_settings').select('*').eq('user_id',c.cloudUser.id).in('conversation_id',conversationIds)
      ]);
      if(membersQ.error)throw membersQ.error;
      if(settingsQ.error)throw settingsQ.error;
      conversationSettings=new Map((settingsQ.data||[]).map(x=>[x.conversation_id,x]));
      const peerByConv=new Map(),peerIds=[];
      (membersQ.data||[]).forEach(x=>{if(x.user_id!==c.cloudUser.id){peerByConv.set(x.conversation_id,x.user_id);peerIds.push(x.user_id);}});
      const uniquePeerIds=[...new Set(peerIds)];
      const [profilesQ,messagesQ]=await Promise.all([
        uniquePeerIds.length?c.sb.from('profiles').select('id,username,display_name,avatar_path,message_visibility,show_activity,activity_visibility').in('id',uniquePeerIds):Promise.resolve({data:[],error:null}),
        c.sb.from('messages').select('id,conversation_id,sender_id,body,message_type,created_at,attachment_path').in('conversation_id',conversationIds).order('created_at',{ascending:false}).limit(2500)
      ]);
      if(profilesQ.error)throw profilesQ.error;
      if(messagesQ.error)throw messagesQ.error;
      const profiles=new Map((profilesQ.data||[]).map(x=>[x.id,mapProfile(x)]));
      const msgByConv=new Map();
      (messagesQ.data||[]).forEach(m=>{const a=msgByConv.get(m.conversation_id)||[];a.push(m);msgByConv.set(m.conversation_id,a);});
      const ids=(messagesQ.data||[]).map(x=>x.id);
      let reads=[];
      if(ids.length){const rd=await c.sb.from('message_reads').select('message_id,user_id').in('message_id',ids);if(!rd.error)reads=rd.data||[];}
      const readSet=new Set(reads.filter(x=>x.user_id===c.cloudUser.id).map(x=>x.message_id));
      inbox=conversationIds.map(cid=>{
        const p=profiles.get(peerByConv.get(cid));if(!p)return null;
        const list=msgByConv.get(cid)||[],latest=list[0]||null,settings=conversationSettings.get(cid)||{};
        return Object.assign(p,{conversation_id:cid,message_count:list.length,latest,unread_count:list.filter(x=>x.sender_id!==c.cloudUser.id&&!readSet.has(x.id)).length,last_activity:latest?latest.created_at:null,is_pinned:!!settings.is_pinned,is_muted:!!settings.is_muted,is_archived:!!settings.is_archived,is_hidden:!!settings.is_hidden});
      }).filter(Boolean).filter(p=>!p.is_hidden);
      inbox.sort((a,b)=>(Number(b.is_pinned)-Number(a.is_pinned))||((b.last_activity?new Date(b.last_activity).getTime():0)-(a.last_activity?new Date(a.last_activity).getTime():0)));
      loadingInbox=false;paintInbox();
    } catch(err) {
      console.warn('Vantoqe messaging inbox failed',err && err.message);
      loadingInbox=false;inboxLoadedFor=null;showError('Your messages could not be loaded. Please try again.');
    }
  }
  const msgIcon = (name,size=20) => {
    const paths={back:'<path d="m15 18-6-6 6-6"/><path d="M9 12h12"/>',more:'<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>',refresh:'<path d="M20 7v5h-5"/><path d="M4 17v-5h5"/><path d="M5.6 9a7 7 0 0 1 11.6-2L20 12M4 12l2.8 5a7 7 0 0 0 11.6-2"/>',bookmark:'<path d="M6 4.8A1.8 1.8 0 0 1 7.8 3h8.4A1.8 1.8 0 0 1 18 4.8V21l-6-4-6 4z"/>',send:'<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',plus:'<path d="M12 5v14M5 12h14"/>'};
    return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(paths[name]||'')+'</svg>';
  };

  function previewText(m) {
    if(!m)return 'Start a conversation';
    if(m.message_type==='image')return 'Photo';
    if(m.message_type==='video')return 'Video';
    if(m.message_type==='audio')return 'Voice message';
    if(m.message_type==='file')return m.body||'File';
    if(m.message_type==='collaboration')return 'Collaboration request';
    return m.body || 'Message';
  }

  function paintInbox() {
    const root=$('#vq-message-root'); if(!root)return;
    const q=searchText.toLowerCase();
    const source=inboxFilter==='Requests'?messageRequests:inbox;
    const list=source.filter(p=>{
      const text=String(p.display_name||'')+' '+String(p.username||'')+' '+String(p.latest&&p.latest.body||'')+' '+String(p.body||'');
      if(q&&!text.toLowerCase().includes(q)&&!messageSearchIds.has(p.conversation_id))return false;
      if(inboxFilter==='Unread')return p.unread_count>0&&!p.is_archived;
      if(inboxFilter==='Archived')return p.is_archived;
      if(inboxFilter==='Requests')return true;
      return !p.is_archived;
    });
    root.innerHTML='<section class="vq-msg-inbox">'+
      '<header class="vq-msg-inbox-head"><div><h1>Messages</h1></div><button class="vq-msg-icon-button" type="button" data-vqmsg="new" aria-label="New message">＋</button></header>'+
      '<label class="vq-msg-search"><span aria-hidden="true">⌕</span><input id="vq-msg-search" type="search" placeholder="Search people and messages" value="'+esc(searchText)+'" autocomplete="off"></label>'+
      '<nav class="vq-msg-filters" aria-label="Message filters">'+['All','Unread','Archived','Requests'].map(x=>'<button type="button" class="vq-msg-filter '+(inboxFilter===x?'active':'')+'" data-vqmsg="filter" data-filter="'+x+'">'+x+'</button>').join('')+'</nav>'+
      '<div id="vq-msg-error" class="vq-msg-error" role="alert"></div><div class="vq-msg-list" aria-label="Conversations">'+
      (list.length?list.map(p=>p.is_request?'<div class="vq-msg-row-wrap"><div class="vq-msg-row"><span class="vq-msg-avatar-wrap">'+avatar(p,54)+'</span><span class="vq-msg-row-main"><b>'+esc(p.display_name||p.username)+'</b><span class="vq-msg-preview">'+esc(p.body)+'</span><time>'+esc(time(p.created_at))+'</time><span><button type="button" data-vqmsg="accept-request" data-id="'+esc(p.id)+'" data-peer="'+esc(p.sender_id)+'">Accept</button> <button type="button" data-vqmsg="decline-request" data-id="'+esc(p.id)+'">Delete</button> <button type="button" data-vqmsg="block-request" data-peer="'+esc(p.sender_id)+'">Block</button></span></span></div></div>':'<div class="vq-msg-row-wrap"><button class="vq-msg-row" type="button" data-vqmsg="open" data-peer="'+esc(p.id)+'"><span class="vq-msg-avatar-wrap">'+avatar(p,54)+(online(p.id)?'<i class="vq-msg-online" aria-label="Online"></i>':'')+'</span><span class="vq-msg-row-main"><span class="vq-msg-row-top"><b>'+esc(p.display_name||p.username)+'</b><time>'+esc(time(p.latest&&p.latest.created_at))+'</time></span><span class="vq-msg-row-bottom"><span class="vq-msg-preview">'+(p.latest&&p.latest.sender_id===ctx().cloudUser.id?'You: ':'')+esc(previewText(p.latest))+'</span>'+(p.is_pinned?'<span aria-label="Pinned">⌖</span>':'')+(p.is_muted?'<span aria-label="Muted">◌</span>':'')+(p.unread_count?'<i class="vq-msg-unread">'+(p.unread_count>99?'99+':p.unread_count)+'</i>':'')+'</span></span></button><button type="button" class="vq-msg-row-menu" data-vqmsg="chat-actions" data-peer="'+esc(p.id)+'" aria-label="Conversation options">⋮</button></div>').join(''):
      '<div class="vq-msg-empty"><h2>'+(searchText?'No matching conversations':inboxFilter==='Requests'?'No message requests':inboxFilter==='Archived'?'No archived conversations':inboxFilter==='Unread'?'No unread messages':'Your inbox is ready')+'</h2><p>Search for a creator or start a conversation.</p><button type="button" data-vqmsg="new">New message</button></div>')+'</div></section>';
    const input=$('#vq-msg-search');if(input)input.addEventListener('input',async e=>{
      searchText=e.target.value;messageSearchIds.clear();
      if(searchText.trim().length>=2){const c=ctx(),ids=inbox.map(p=>p.conversation_id);if(c&&ids.length){const r=await c.sb.from('messages').select('conversation_id').in('conversation_id',ids).ilike('body','%'+searchText.trim().replace(/[%_]/g,'')+'%').limit(100);if(!r.error)(r.data||[]).forEach(x=>messageSearchIds.add(x.conversation_id));}}
      paintInbox();const n=$('#vq-msg-search');if(n){n.focus();n.setSelectionRange(searchText.length,searchText.length);}
    });
  }
  async function setConversationSetting(peerId,patch) {
    const c=api(),peer=inbox.find(x=>x.id===peerId);if(!peer||!peer.conversation_id)return;
    const cid=peer.conversation_id,old=conversationSettings.get(cid)||{conversation_id:cid,user_id:c.cloudUser.id};
    const next=Object.assign({},old,patch,{conversation_id:cid,user_id:c.cloudUser.id,updated_at:new Date().toISOString()});
    conversationSettings.set(cid,next);
    Object.assign(peer,{is_pinned:!!next.is_pinned,is_muted:!!next.is_muted,is_archived:!!next.is_archived,is_hidden:!!next.is_hidden});
    paintInbox();
    const q=await c.sb.from('conversation_user_settings').upsert(next,{onConflict:'conversation_id,user_id'});
    if(q.error){conversationSettings.set(cid,old);Object.assign(peer,{is_pinned:!!old.is_pinned,is_muted:!!old.is_muted,is_archived:!!old.is_archived,is_hidden:!!old.is_hidden});paintInbox();showError('Could not update this conversation.');throw q.error;}
  }
  async function chatActions(peerId) {
    const p=inbox.find(x=>x.id===peerId);if(!p)return;
    const choices=['Pin / unpin','Mute / unmute','Archive / unarchive','Mark read / unread','Delete for me','Block account','Report account'];
    const picked=window.prompt('Conversation options:\\n'+choices.map((x,i)=>(i+1)+'. '+x).join('\\n')+'\\n\\nEnter a number (1–7):');
    if(!picked)return;
    const c=api(),n=Number(picked);
    try{
      if(n===1)await setConversationSetting(peerId,{is_pinned:!p.is_pinned});
      else if(n===2)await setConversationSetting(peerId,{is_muted:!p.is_muted});
      else if(n===3)await setConversationSetting(peerId,{is_archived:!p.is_archived});
      else if(n===4){
        const latest=p.latest;if(!latest)return;
        if(p.unread_count){await c.sb.from('message_reads').upsert({message_id:latest.id,user_id:c.cloudUser.id,read_at:new Date().toISOString()},{onConflict:'message_id,user_id'});}
        else await c.sb.from('message_reads').delete().eq('message_id',latest.id).eq('user_id',c.cloudUser.id);
        inboxLoadedFor=null;await loadInbox(true);
      }else if(n===5){
        if(!window.confirm('Delete this conversation from your inbox? This only hides it for you; it does not delete the other person’s copy.'))return;
        await setConversationSetting(peerId,{is_hidden:true});
        inbox=inbox.filter(x=>x.id!==peerId);paintInbox();
      }else if(n===6){
        if(!window.confirm('Block this account? They will no longer be able to message you.'))return;
        const q=await c.sb.from('user_blocks').upsert({blocker_id:c.cloudUser.id,blocked_id:peerId},{onConflict:'blocker_id,blocked_id'});
        if(q.error)throw q.error;
        await setConversationSetting(peerId,{is_hidden:true});
        inbox=inbox.filter(x=>x.id!==peerId);paintInbox();
      }else if(n===7){
        const reason=window.prompt('Why are you reporting this account?');if(!reason)return;
        const q=await c.sb.from('content_reports').insert({reporter_id:c.cloudUser.id,reported_user_id:peerId,content_type:'user',content_id:peerId,reason:'other',details:reason});
        if(q.error)throw q.error;
        window.alert('Report submitted. Thank you for helping keep Vantoqe safe.');
      }
    }catch(err){console.warn('Conversation action failed',err&&err.message);showError('That action could not be completed. Please try again.');}
  }
  async function openConversation(peerId) {
    try {
      const c=api();
      let peer=inbox.find(x=>x.id===peerId);
      if(!peer){
        const q=await c.sb.from('profiles').select('id,username,display_name,avatar_path,message_visibility,show_activity,activity_visibility').eq('id',peerId).single();
        if(q.error)throw q.error;peer=mapProfile(q.data);
      }
      let conversationId=peer.conversation_id;
      if(!conversationId){
        const follow=await c.sb.from('follows').select('follower_id').eq('follower_id',c.cloudUser.id).eq('following_id',peerId).maybeSingle();
        if(follow.error)throw follow.error;
        if(!follow.data){
          activePeer=peer;activeConversation='request:'+peerId;replyTo=null;thread=[];paintThread();
          c.go({name:'conversation',id:activeConversation,peerId:peerId},true);return;
        }
        const q=await c.sb.rpc('ensure_direct_conversation',{p_recipient_id:peerId});
        if(q.error)throw q.error;
        conversationId=q.data;
      }
      activePeer=peer;activeConversation=conversationId;replyTo=null;thread=[];
      c.go({name:'conversation',id:conversationId,peerId:peerId},true);
      subscribeConversation(conversationId);
      await loadThread(conversationId,peerId);
    } catch(err) {
      console.warn('Could not open Vantoqe conversation',err && err.message);
      showError(window.vantoqeExplainError?window.vantoqeExplainError(err,'Could not start this conversation. Check message privacy and try again.'):'Could not start this conversation. Check message privacy and try again.');
    }
  }

  async function loadThread(conversationId,peerId) {
    const c=ctx(); if(!c || !c.sb || !c.cloudUser || !conversationId)return;
    if(loadingThread)return;
    loadingThread=true;
    try {
      const [m,peerQ]=await Promise.all([
        c.sb.from('messages').select('*').eq('conversation_id',conversationId).order('created_at',{ascending:false}).limit(400),
        activePeer ? Promise.resolve({data:activePeer,error:null}) : c.sb.from('profiles').select('id,username,display_name,avatar_path,show_activity,activity_visibility').eq('id',peerId).single()
      ]);
      if(m.error)throw m.error;
      if(peerQ.error)throw peerQ.error;
      if(activeConversation!==conversationId)return;
      activePeer=mapProfile(peerQ.data);
      thread=(m.data||[]).slice().reverse();
      if(signedMediaUserId!==c.cloudUser.id){signedMedia=new Map();signedMediaExpiry=new Map();signedMediaUserId=c.cloudUser.id;}
      messageReadRows=[];reactionRows=[];
      loadingThread=false;

      // Paint text immediately; storage signing and secondary metadata must not block the conversation.
      paintThread();
      const ids=thread.map(x=>x.id);
      if(!ids.length)return;
      const paths=[...new Set(thread.filter(x=>x.attachment_path).map(x=>x.attachment_path))];
      const pathsToSign=paths.filter(path=>!signedMedia.has(path)||(signedMediaExpiry.get(path)||0)<Date.now()+60000);
      const [readsQ,reactionsQ,signed]=await Promise.all([
        c.sb.from('message_reads').select('message_id,user_id,read_at').in('message_id',ids),
        c.sb.from('message_reactions').select('id,message_id,user_id,emoji').in('message_id',ids),
        pathsToSign.length ? c.sb.storage.from('vantoqe-messages').createSignedUrls(pathsToSign,3600) : Promise.resolve({data:[],error:null})
      ]);
      if(activeConversation!==conversationId)return;
      if(!readsQ.error)messageReadRows=readsQ.data||[];
      if(!reactionsQ.error)reactionRows=reactionsQ.data||[];
      if(!signed.error)(signed.data||[]).forEach(x=>{if(x.path&&x.signedUrl){signedMedia.set(x.path,x.signedUrl);signedMediaExpiry.set(x.path,Date.now()+55*60*1000);}});
      paintThread();

      const unread=thread.filter(x=>x.sender_id!==c.cloudUser.id&&!messageReadRows.some(r=>r.message_id===x.id&&r.user_id===c.cloudUser.id));
      if(unread.length){
        const rows=unread.map(x=>({message_id:x.id,user_id:c.cloudUser.id,read_at:new Date().toISOString()}));
        c.sb.from('message_reads').upsert(rows,{onConflict:'message_id,user_id'}).then(saved=>{
          if(!saved.error&&activeConversation===conversationId){messageReadRows.push(...rows);paintThread();}
        }).catch(err=>console.warn('Could not update message read state',err&&err.message));
      }
    } catch(err) {
      console.warn('Vantoqe conversation load failed',err && err.message);
      loadingThread=false;
      if(activeConversation===conversationId){showError('This conversation could not be loaded. Please try again.');paintThread();}
    }
  }
  function messageBody(m) {
    const url=m.attachment_path && signedMedia.get(m.attachment_path);
    if(m.message_type==='image' && url)return '<a href="'+esc(url)+'" target="_blank" rel="noopener"><img class="vq-msg-media" src="'+esc(url)+'" alt="Shared photo" loading="lazy" decoding="async"></a>';
    if(m.message_type==='video' && url)return '<video class="vq-msg-media" src="'+esc(url)+'" controls playsinline preload="metadata"></video>';
    if(m.message_type==='audio' && url)return '<audio class="vq-msg-audio" src="'+esc(url)+'" controls preload="metadata"></audio>';
    if(m.message_type==='file' && url)return '<a class="vq-msg-file-link" href="'+esc(url)+'" target="_blank" rel="noopener" download>'+esc(m.body||'Download file')+'</a>';
    if((m.message_type==='image'||m.message_type==='video'||m.message_type==='audio')&&!url)return '<span class="vq-msg-attachment-label">Loading attachment…</span>';
    if(m.message_type==='collaboration')return '<span class="vq-msg-attachment-label">Collaboration request</span><p>'+esc(m.body||'A collaboration request was shared.')+'</p>';
    return '<p>'+esc(m.body||'')+'</p>';
  }

  function paintThread() {
    const root=$('#vq-message-root'); if(!root)return;
    if(!activePeer){root.innerHTML='<div class="vq-msg-loading">Opening conversation…</div>';return;}
    const c=ctx(),me=c.cloudUser.id,peerOnline=online(activePeer.id);
    root.innerHTML =
      '<section class="vq-msg-conversation">'+
        '<header class="vq-msg-chat-head"><button type="button" class="vq-msg-back" data-vqmsg="back" aria-label="Back to inbox">'+msgIcon('back',22)+'</button>'+
          '<button type="button" class="vq-msg-peer" data-vqmsg="profile">'+avatar(activePeer,42)+'<span><b>'+esc(activePeer.display_name||activePeer.username)+'</b><small id="vq-msg-peer-status" class="vq-msg-peer-status">'+(peerOnline?'<i class="vq-msg-online-dot"></i> Active now':'@'+esc(activePeer.username))+'</small></span></button>'+
          '<button type="button" class="vq-msg-icon-button" data-vqmsg="refresh-thread" aria-label="Refresh conversation">'+msgIcon('more')+'</button></header>'+ 
        '<div id="vq-msg-error" class="vq-msg-error" role="alert"></div>'+
        '<div class="vq-msg-thread" id="vq-msg-thread">'+
          (thread.length?thread.map(m=>{
            const mine=m.sender_id===me;
            const reactions=reactionRows.filter(r=>r.message_id===m.id);
            const grouped=new Map();reactions.forEach(r=>grouped.set(r.emoji,(grouped.get(r.emoji)||0)+1));
            const myReaction=reactions.find(r=>r.user_id===me)?.emoji||'';
            const seen=mine && messageReadRows.some(r=>r.message_id===m.id&&r.user_id===activePeer.id);
            const reply=m.reply_to_message_id?thread.find(x=>x.id===m.reply_to_message_id):null;
            return '<article class="vq-msg-line '+(mine?'mine':'theirs')+'" data-message-id="'+esc(m.id)+'">'+
              '<div class="vq-msg-bubble '+(mine?'mine':'theirs')+'">'+
                (reply?'<div class="vq-msg-reply-preview">'+esc(reply.body||'Attachment')+'</div>':'')+
                messageBody(m)+
                '<div class="vq-msg-meta"><time>'+esc(time(m.created_at))+'</time>'+(mine?'<span>'+(seen?'Seen':'Sent')+'</span>':'')+'</div>'+
              '</div>'+
              '<div class="vq-msg-actions">'+(grouped.size?'<div class="vq-msg-reactions">'+[...grouped.entries()].map(x=>'<button type="button" class="vq-msg-reaction-chip '+(x[0]===myReaction?'mine':'')+'" data-vqmsg="react" data-id="'+esc(m.id)+'" data-emoji="'+esc(x[0])+'" aria-label="React with '+esc(x[0])+'">'+esc(x[0])+' '+x[1]+'</button>').join('')+'</div>':'')+
                '<button type="button" class="vq-msg-reaction-add" data-vqmsg="reaction-menu" data-id="'+esc(m.id)+'" aria-label="Add reaction">☺</button>'+
                '<button type="button" class="vq-msg-reply-action" data-vqmsg="reply" data-id="'+esc(m.id)+'">Reply</button></div>'+ 
            '</article>';
          }).join(''):'<div class="vq-msg-first"><div>✦</div><b>Start the conversation</b><span>Send a message to '+esc(activePeer.display_name||activePeer.username)+'.</span></div>')+
        '</div>'+
        (replyTo?'<div class="vq-msg-replying"><span>Replying to a message</span><button type="button" data-vqmsg="cancel-reply">×</button></div>':'')+
        '<div class="vq-msg-composer"><button type="button" class="vq-msg-attach" data-vqmsg="attach" aria-label="Attach media">＋</button>'+
          '<textarea id="vq-msg-input" rows="1" placeholder="Write a message…" aria-label="Write a message">'+esc(draftByConversation.get(activeConversation)||'')+'</textarea>'+
          '<button type="button" class="vq-msg-send" data-vqmsg="send" aria-label="Send message">'+msgIcon('send')+'</button>'+
          '<button type="button" class="vq-msg-voice" data-vqmsg="'+(recording?'stop-record':'record')+'" aria-label="'+(recording?'Stop voice recording':'Record voice message')+'">'+(recording?'■':'🎙')+'</button>'+
          '<input id="vq-msg-file" type="file" accept="image/*,video/*,audio/*,*/*" hidden>'+
        '</div>'+
      '</section>';
    const sc=$('#vq-msg-thread');if(sc)sc.scrollTop=sc.scrollHeight;
    const input=$('#vq-msg-input');if(input)input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendText();}});
    const file=$('#vq-msg-file');if(file)file.addEventListener('change',e=>{const f=e.target.files&&e.target.files[0];if(f)uploadAttachment(f);});
    if(input)input.addEventListener('input',()=>{draftByConversation.set(activeConversation,input.value);if(input.value.trim())sendTyping();else broadcastPresence('idle');});
  }

  async function sendText() {
    let failedBody='';
    try {
      const c=api(),input=$('#vq-msg-input'),body=(input&&input.value||'').trim();
      if(!body)return;
      if(body.length>5000)return showError('Messages must be 5,000 characters or fewer.');
      failedBody=body;
      if(String(activeConversation||'').startsWith('request:')){
        const peerId=String(activeConversation).slice(8);
        const req=await c.sb.from('message_requests').insert({sender_id:c.cloudUser.id,recipient_id:peerId,body}).select().single();
        if(req.error)throw req.error;
        thread.push({id:req.data.id,body,message_type:'text',sender_id:c.cloudUser.id,created_at:req.data.created_at,request_pending:true});
        draftByConversation.delete(activeConversation);input.value='';paintThread();
        showError('Message request sent. It will move to your chats if accepted.');
        return;
      }
      const payload={conversation_id:activeConversation,sender_id:c.cloudUser.id,body:body,message_type:'text',client_nonce:crypto.randomUUID()};
      if(replyTo)payload.reply_to_message_id=replyTo;
      const tempId='tmp-'+crypto.randomUUID(),conversationId=activeConversation,peerId=activePeer.id;
      const optimistic={id:tempId,conversation_id:conversationId,sender_id:c.cloudUser.id,body,message_type:'text',created_at:new Date().toISOString()};
      thread.push(optimistic);replyTo=null;input.value='';draftByConversation.delete(conversationId);paintThread();
      const q=await c.sb.from('messages').insert(payload).select().single();
      if(q.error)throw q.error;
      if(activeConversation===conversationId){const at=thread.findIndex(x=>x.id===tempId);if(at>=0)thread[at]=q.data;paintThread();loadThread(conversationId,peerId).catch(()=>{});}
      loadInbox(true).catch(()=>{});
    } catch(err) {
      const tempIndex=thread.findIndex(x=>String(x.id).startsWith('tmp-')&&x.body===failedBody);
      if(tempIndex>=0)thread.splice(tempIndex,1);
      const input=$('#vq-msg-input');if(input&&!input.value)input.value=failedBody;
      paintThread();
      console.warn('Message send failed',err && err.message);
      showError('Your message was not sent. Please check your connection and try again.');
    }
  }

  async function uploadAttachment(file, duration) {
    try {
      const c=api();
      if(file.size>25*1024*1024)throw new Error('Choose a file smaller than 25 MB.');
      const mime=file.type||'application/octet-stream';
      let type=mime.startsWith('image/')?'image':mime.startsWith('video/')?'video':mime.startsWith('audio/')?'audio':null;
      if(!type)throw new Error('Choose an image, video or audio file.');
      const ext=(file.name.split('.').pop()||({image:'jpg',video:'mp4',audio:'webm'}[type])).replace(/[^a-z0-9]/gi,'').toLowerCase()||'bin';
      const path=activeConversation+'/'+c.cloudUser.id+'/'+crypto.randomUUID()+'.'+ext;
      const up=await c.sb.storage.from('vantoqe-messages').upload(path,file,{contentType:mime,cacheControl:'31536000',upsert:false});
      if(up.error)throw up.error;
      const row={conversation_id:activeConversation,sender_id:c.cloudUser.id,body:file.name||({image:'Photo',video:'Video',audio:'Voice message'}[type]),message_type:type,attachment_path:path,attachment_mime:mime,client_nonce:crypto.randomUUID()};
      if(duration)row.duration_seconds=Math.min(600,Math.max(0,Math.round(duration)));
      if(replyTo)row.reply_to_message_id=replyTo;
      const sent=await c.sb.from('messages').insert(row).select().single();
      if(sent.error){await c.sb.storage.from('vantoqe-messages').remove([path]);throw sent.error;}
      replyTo=null;await loadThread(activeConversation,activePeer.id);await loadInbox(true);
    } catch(err) {
      console.warn('Message attachment failed',err && err.message);
      showError(err && err.message && err.message.includes('smaller')?'Choose a file smaller than 25 MB.':'The attachment could not be sent. Please try again.');
    }
  }

  async function toggleReaction(messageId, emoji) {
    const c=api(),userId=c.cloudUser.id;
    const previous=reactionRows.find(r=>r.message_id===messageId&&r.user_id===userId);
    const wasSame=!!(previous&&previous.emoji===emoji);
    const snapshot=reactionRows.map(r=>Object.assign({},r));
    try {
      if(wasSame)reactionRows=reactionRows.filter(r=>r!==previous);
      else if(previous)previous.emoji=emoji;
      else reactionRows.push({id:'local-'+messageId,message_id:messageId,user_id:userId,emoji});
      paintThread();
      const q=wasSame
        ? await c.sb.from('message_reactions').delete().eq('message_id',messageId).eq('user_id',userId)
        : await c.sb.from('message_reactions').upsert({message_id:messageId,user_id:userId,emoji},{onConflict:'message_id,user_id'});
      if(q.error)throw q.error;
    } catch(err) {
      reactionRows=snapshot;paintThread();console.warn('Message reaction failed',err&&err.message);showError('Could not update this reaction.');
    }
  }

  function openReactionPicker(id) {
    const old=$('.vq-msg-reaction-picker');if(old)old.remove();
    const line=document.querySelector('[data-message-id="'+CSS.escape(id)+'"]');if(!line)return;
    const picker=document.createElement('div');picker.className='vq-msg-reaction-picker';
    picker.innerHTML=EMOJIS.map(e=>'<button type="button" data-vqmsg="react" data-id="'+esc(id)+'" data-emoji="'+esc(e)+'">'+e+'</button>').join('');
    line.appendChild(picker);
  }

  async function startRecording() {
    try {
      if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder)throw new Error('Voice recording is not available in this browser.');
      recorderStream=await navigator.mediaDevices.getUserMedia({audio:true});
      recorderChunks=[];recorder=new MediaRecorder(recorderStream);recording=true;
      recorder.ondataavailable=e=>{if(e.data&&e.data.size)recorderChunks.push(e.data);};
      recorder.onstop=async()=>{
        broadcastPresence('idle');clearInterval(presenceHeartbeatTimer);presenceHeartbeatTimer=null;
        const blob=new Blob(recorderChunks,{type:recorder.mimeType||'audio/webm'});
        recorderStream&&recorderStream.getTracks().forEach(t=>t.stop());recorderStream=null;recording=false;recorder=null;
        const ext=(blob.type.split('/')[1]||'webm').split(';')[0];
        const file=new File([blob],'voice-message.'+ext,{type:blob.type});
        await uploadAttachment(file);
        paintThread();
      };
      recorder.start();broadcastPresence('recording');clearInterval(presenceHeartbeatTimer);presenceHeartbeatTimer=setInterval(()=>broadcastPresence('recording'),5000);paintThread();
    } catch(err) {
      recording=false;broadcastPresence('idle');clearInterval(presenceHeartbeatTimer);presenceHeartbeatTimer=null;showError('Could not start voice recording. Check microphone permission.');
    }
  }
  function stopRecording(){if(recorder&&recorder.state!=='inactive')recorder.stop();}

  function subscribeConversation(id) {
    const c=ctx();if(!c||!c.sb)return;
    if(realtimeChannel){c.sb.removeChannel(realtimeChannel);realtimeChannel=null;}
    remotePresenceStatus='idle';lastActiveAt=null;clearTimeout(remotePresenceTimer);clearTimeout(typingTimer);
    realtimeChannel=c.sb.channel('vq-message-'+id)
      .on('broadcast',{event:'vq_presence'},({payload})=>{if(payload&&payload.user_id!==c.cloudUser.id){setRemotePresence(payload.status);}})
      .on('postgres_changes',{event:'*',schema:'public',table:'messages',filter:'conversation_id=eq.'+id},()=>scheduleThreadRefresh())
      .on('postgres_changes',{event:'*',schema:'public',table:'message_reads'},()=>scheduleThreadRefresh())
      .on('postgres_changes',{event:'*',schema:'public',table:'message_reactions'},()=>scheduleThreadRefresh())
      .subscribe();
    loadPeerLastActive(activePeer&&activePeer.id).catch(()=>{});
    clearInterval(presenceRefreshTimer);presenceRefreshTimer=setInterval(()=>{if(activePeer)loadPeerLastActive(activePeer.id).catch(()=>{});},45000);
  }
  function scheduleThreadRefresh(){clearTimeout(refreshTimer);refreshTimer=setTimeout(()=>{if(activeConversation&&activePeer&&!loadingThread)loadThread(activeConversation,activePeer.id);},300);}
  function stopSubscription(){const c=ctx();broadcastPresence('idle');if(realtimeChannel&&c&&c.sb)c.sb.removeChannel(realtimeChannel);realtimeChannel=null;activeConversation=null;activePeer=null;thread=[];remotePresenceStatus='idle';lastActiveAt=null;clearTimeout(remotePresenceTimer);clearTimeout(typingTimer);clearInterval(presenceRefreshTimer);clearInterval(presenceHeartbeatTimer);presenceHeartbeatTimer=null;}

  function mount(route) {
    if(!route || !['messages','conversation'].includes(route.name))return;
    if(route.name==='messages'){
      stopSubscription();activePeer=null;
      if(!inboxLoadedFor || inboxLoadedFor!==(ctx()&&ctx().cloudUser&&ctx().cloudUser.id))loadInbox();
      paintInbox();
      return;
    }
    if(route.name==='conversation'){
      const id=route.id,peerId=route.peerId;
      if(!id || !peerId){const c=ctx();if(c)c.go({name:'messages'},false);return;}
      if(activeConversation!==id || !activePeer){
        activeConversation=id;activePeer=inbox.find(p=>p.id===peerId)||null;
        thread=[];paintThread();subscribeConversation(id);loadThread(id,peerId);
      } else {paintThread();}
    }
  }

  document.addEventListener('click', async e => {
    const b=e.target.closest('[data-vqmsg]');if(!b)return;
    const action=b.dataset.vqmsg,id=b.dataset.id;
    if(action==='open'){e.preventDefault();await openConversation(b.dataset.peer);return;}
    if(action==='filter'){e.preventDefault();inboxFilter=b.dataset.filter||'All';paintInbox();return;}
    if(action==='accept-request'){e.preventDefault();const c=api();const q=await c.sb.rpc('accept_message_request',{p_request_id:id});if(q.error){showError('Could not accept this request.');return;}inboxLoadedFor=null;await loadInbox(true);await openConversation(b.dataset.peer);return;}
    if(action==='decline-request'){e.preventDefault();const c=api();const q=await c.sb.from('message_requests').update({status:'declined',updated_at:new Date().toISOString()}).eq('id',id).eq('recipient_id',c.cloudUser.id);if(q.error){showError('Could not delete this request.');return;}messageRequests=messageRequests.filter(x=>x.id!==id);paintInbox();return;}
    if(action==='block-request'){e.preventDefault();const c=api();if(!confirm('Block this account?'))return;const q=await c.sb.from('user_blocks').upsert({blocker_id:c.cloudUser.id,blocked_id:b.dataset.peer},{onConflict:'blocker_id,blocked_id'});if(q.error){showError('Could not block this account.');return;}const rq=messageRequests.find(x=>x.sender_id===b.dataset.peer);if(rq)await c.sb.from('message_requests').update({status:'declined'}).eq('id',rq.id);messageRequests=messageRequests.filter(x=>x.sender_id!==b.dataset.peer);paintInbox();return;}

    if(action==='new'){e.preventDefault();const c=ctx();if(c)c.go({name:'explore'},true);return;}
    if(action==='chat-actions'){e.preventDefault();await chatActions(b.dataset.peer);return;}

    if(action==='back'){e.preventDefault();const c=ctx();if(c)c.go({name:'messages'},false);return;}
    if(action==='refresh'){e.preventDefault();inboxLoadedFor=null;await loadInbox(true);return;}
    if(action==='refresh-thread'){e.preventDefault();if(activeConversation&&activePeer)await loadThread(activeConversation,activePeer.id);return;}
    if(action==='send'){e.preventDefault();await sendText();return;}
    if(action==='attach'){e.preventDefault();$('#vq-msg-file')&&$('#vq-msg-file').click();return;}
    if(action==='record'){e.preventDefault();await startRecording();return;}
    if(action==='stop-record'){e.preventDefault();stopRecording();return;}
    if(action==='reaction-menu'){e.preventDefault();openReactionPicker(id);return;}
    if(action==='react'){e.preventDefault();await toggleReaction(id,b.dataset.emoji);return;}
    if(action==='reply'){e.preventDefault();replyTo=id;paintThread();$('#vq-msg-input')&&$('#vq-msg-input').focus();return;}
    if(action==='cancel-reply'){e.preventDefault();replyTo=null;paintThread();return;}
    if(action==='profile'){e.preventDefault();const c=ctx();if(c&&activePeer)c.go({name:'creator',id:activePeer.username},true);return;}
    if(action==='explore'){e.preventDefault();const c=ctx();if(c)c.go({name:'explore'},true);return;}
  },true);

  document.addEventListener('contextmenu',e=>{
    const bubble=e.target.closest('.vq-msg-bubble');if(bubble){e.preventDefault();openReactionPicker(bubble.dataset.id);}
  });
  let pressTimer=null;
  document.addEventListener('pointerdown',e=>{
    const bubble=e.target.closest('.vq-msg-bubble');if(!bubble)return;
    clearTimeout(pressTimer);pressTimer=setTimeout(()=>openReactionPicker(bubble.dataset.id),520);
  });
  ['pointerup','pointercancel','pointerleave'].forEach(t=>document.addEventListener(t,()=>clearTimeout(pressTimer)));
  document.addEventListener('visibilitychange',()=>{if(!document.hidden && activeConversation && activePeer)scheduleThreadRefresh();});
  window.addEventListener('vantoqe:realtime-updated',event=>{
    const tables=event&&event.detail&&event.detail.tables||[];
    if(!tables.some(t=>['messages','conversation_members','conversations','message_reads','message_reactions','message_requests','conversation_user_settings'].includes(t)))return;
    const c=ctx();if(!c||!c.S||!c.S.route||c.S.route.name!=='messages')return;
    clearTimeout(inboxRealtimeRefreshTimer);
    inboxRealtimeRefreshTimer=setTimeout(()=>{inboxLoadedFor=null;loadInbox(true);},350);
  });
  window.vantoqeMessaging={mount:mount,refresh:function(){inboxLoadedFor=null;loadInbox(true);}};
  const c=ctx();if(c && c.S && c.S.route)mount(c.S.route);
})();

/* Load the desktop layout as an additive stylesheet. */
(function(){
  if(document.querySelector('link[data-vantoqe-desktop]')) return;
  var link=document.createElement('link');
  link.rel='stylesheet';
  link.href='/desktop.css';
  link.dataset.vantoqeDesktop='true';
  document.head.appendChild(link);
})();
