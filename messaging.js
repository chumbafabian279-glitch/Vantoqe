(() => {
  'use strict';
  const EMOJIS = ['❤️','😂','🔥','👏','😎','🤝'];
  let inbox = [], thread = [], activePeer = null, activeConversation = null;
  let loadingInbox = false, loadingThread = false, inboxLoadedFor = null, inboxRealtimeRefreshTimer = null, groupDetailsRefreshTimer = null;
  let searchText = '', replyTo = null, realtimeChannel = null, refreshTimer = null;
  let recorder = null, recorderStream = null, recorderChunks = [], recording = false;
  let signedMedia = new Map(), signedMediaExpiry = new Map(), signedMediaUserId = null, messageReadRows = [], reactionRows = [];
  let inboxFilter='All', conversationSettings=new Map(), messageSearchIds=new Set(), draftByConversation=new Map(), messageRequests=[];
  let messagePrivacy='Everyone',groupRestriction='require_approval',groupPeople=[],groupSelected=new Set(),groupSearch='',groupInvites=[];
  let storyGroups=[], storyUrls=new Map(), storiesLoadedFor=null, storyViewerNode=null, storyRefreshTimer=null;
  let groupDetails=null, groupDetailMembers=[], groupDetailRequests=[], groupDetailInvites=[], groupDetailEvents=[], groupSharedMedia=[], groupAddMode=false, groupBlockedPeers=[], groupDraftTitle='', groupDraftDescription='', groupDraftRules='', groupDraftPhoto=null, groupDraftPhotoUrl=null, groupCreateStep=1;
  let remotePresenceStatus='idle', remotePresenceTimer=null, typingTimer=null, lastActiveAt=null, presenceRefreshTimer=null, presenceHeartbeatTimer=null;

  const ctx = () => window.vantoqeMessagingContext ? window.vantoqeMessagingContext() : null;

  window.addEventListener('error',event=>{const c=ctx();if(!c||!c.S||!c.S.route||c.S.route.name!=='messages')return;const root=$('#vq-message-root');if(root&&!root.querySelector('.vq-msg-inbox')){root.innerHTML='<section class="vq-msg-inbox"><header class="vq-msg-inbox-head"><h1>Messages</h1></header><div class="vq-msg-error" role="alert">Messages encountered a loading error. Please try again.</div><button type="button" data-vqmsg="retry" style="margin:18px;padding:12px 18px;border:0;border-radius:12px;background:#7657ae;color:#fff;font-weight:700">Try again</button></section>';}console.error('Vantoqe messaging window error',event.message);});
  window.addEventListener('unhandledrejection',event=>{const c=ctx();if(!c||!c.S||!c.S.route||c.S.route.name!=='messages')return;console.error('Vantoqe messaging promise rejection',event.reason);});
  const style=document.createElement('style');style.dataset.vantoqeMessageEnhancements='true';style.textContent=
    '.vq-msg-line{position:relative;overflow:visible}'+
    '.vq-msg-meta{display:flex;align-items:center;justify-content:flex-end;gap:6px}'+
    '.vq-msg-meta .vq-msg-meta-left{display:inline-flex;align-items:center;gap:6px}'+
    '.vq-msg-inline-reaction{font-size:13px;line-height:1;display:inline-block;margin-left:2px}'+
    '.vq-msg-reaction-picker{position:absolute;z-index:20;top:-42px;display:flex;align-items:center;gap:4px;padding:6px 8px;background:#fdfbf9;border:1px solid #e6dfd6;border-radius:22px;box-shadow:0 5px 20px rgba(43,32,69,.16);white-space:nowrap}'+
    '.vq-msg-line.mine .vq-msg-reaction-picker{right:8px}.vq-msg-line.theirs .vq-msg-reaction-picker{left:8px}'+
    '.vq-msg-reaction-picker button{border:0;background:transparent;border-radius:50%;width:32px;height:32px;padding:0;font-size:19px;cursor:pointer}'+
    '.vq-msg-reaction-picker button:active{background:#fce5de}'+
    '.vq-msg-story-strip{display:flex;gap:14px;overflow-x:auto;padding:0 18px 15px;scrollbar-width:none}'+
    '.vq-msg-story-strip::-webkit-scrollbar{display:none}'+
    ' .vq-msg-story{flex:0 0 70px;width:70px;border:0;background:transparent;padding:0;display:flex;flex-direction:column;align-items:center;gap:6px;color:#2b2045;font-family:inherit;font-size:11px;font-weight:500;cursor:pointer}'+
    '.vq-msg-story-ring{width:66px;height:66px;border-radius:50%;padding:3px;border:2px solid #e0503a;display:grid;place-items:center;background:#fdfbf9;position:relative}'+
    '.vq-msg-story-ring .vq-msg-avatar{width:56px!important;height:56px!important;border:0!important}'+
    '.vq-msg-story-add{position:absolute;right:-1px;bottom:0;width:21px;height:21px;border-radius:50%;background:#e0503a;color:#fff;border:2px solid #fdfbf9;font-size:15px;line-height:17px}'+
    '.vq-msg-story-name{max-width:70px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
    '.vq-msg-story-audience-dialog,.vq-msg-story-viewers{position:fixed;inset:0;z-index:100004;background:rgba(12,8,20,.62);display:grid;place-items:center;padding:18px}.vq-msg-story-audience-dialog section,.vq-msg-story-viewers section{width:min(100%,440px);max-height:82dvh;overflow:auto;background:#fdfbf9;color:#2b2045;border-radius:20px;padding:18px;box-shadow:0 16px 50px #0004}.vq-msg-story-audience-dialog header,.vq-msg-story-viewers header{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;font-size:18px}.vq-msg-story-audience-dialog header button,.vq-msg-story-viewers header button{border:0;background:transparent;color:#2b2045;font-size:26px}.vq-msg-story-audience-dialog label{display:grid;gap:7px;margin:14px 0;font-size:13px;font-weight:700}.vq-msg-story-audience-dialog select,.vq-msg-story-audience-dialog input{width:100%;min-height:44px;border:1px solid #e6dfd6;border-radius:12px;padding:8px 11px;background:#fff;color:#2b2045}.vq-msg-story-audience-dialog p{font-size:13px;color:#766d7e}.vq-msg-story-choose-file{width:100%;min-height:46px;border:0;border-radius:13px;background:#7657ae;color:#fff;font-weight:700}.vq-msg-story-viewers-button{position:absolute;z-index:4;right:14px;bottom:calc(18px + env(safe-area-inset-bottom));border:1px solid #fff8;border-radius:22px;background:#2b2045dd;color:#fff;padding:10px 14px;font-weight:700}.vq-msg-story-viewers-list{display:grid;gap:12px}.vq-msg-story-viewer-row{display:flex;align-items:center;gap:11px;padding:8px 0;border-bottom:1px solid #eee8e1}.vq-msg-story-viewer-row span{display:grid;gap:2px}.vq-msg-story-viewer-row small,.vq-msg-story-viewers-empty{color:#766d7e;font-size:12px}'+
    '.vq-msg-story-viewer{position:fixed;inset:0;z-index:99999;background:#08070b;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center}'+
    '.vq-msg-story-viewer img,.vq-msg-story-viewer video{max-width:100%;max-height:82dvh;object-fit:contain}'+
    '.vq-msg-story-viewer-head{position:absolute;top:env(safe-area-inset-top,0);left:0;right:0;display:flex;align-items:center;gap:10px;padding:14px;z-index:2;background:linear-gradient(#0008,transparent)}'+
    '.vq-msg-story-viewer-head .vq-msg-avatar{width:38px!important;height:38px!important}'+
    '.vq-msg-story-viewer-close{margin-left:auto;border:0;background:transparent;color:#fff;font-size:28px;padding:5px 10px}'+
    '.vq-msg-story-caption{position:absolute;bottom:env(safe-area-inset-bottom,0);left:0;right:0;text-align:center;padding:18px;color:#fff;background:linear-gradient(transparent,#0008)}'+
    '.vq-msg-story-prev,.vq-msg-story-next{position:absolute;top:50%;transform:translateY(-50%);width:44px;height:64px;border:0;background:#0002;color:#fff;font-size:38px;z-index:3}.vq-msg-story-prev{left:0}.vq-msg-story-next{right:0}'+
    '.vq-msg-peer-status{display:inline-flex;align-items:center;gap:5px;min-height:16px;color:#766d7e;font-size:11px;font-weight:500}'+
    '.vq-msg-peer-status .vq-msg-online-dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:#26a66a;box-shadow:0 0 0 2px #e7f5ec}'+
    '.vq-msg-peer-status.is-live{color:#4d3a70}'+
    '.vq-msg-action-veil{position:fixed;inset:0;z-index:100000;background:rgba(15,12,20,.48);display:flex;align-items:flex-end;justify-content:center}'+
    '.vq-msg-action-sheet{width:min(100%,560px);max-height:82dvh;overflow:auto;background:#fdfbf9;color:#2b2045;border-radius:22px 22px 0 0;padding:12px 16px calc(18px + env(safe-area-inset-bottom,0));box-shadow:0 -8px 30px #0002}'+
    '.vq-msg-action-sheet header{display:flex;align-items:center;justify-content:space-between;padding:8px 4px 14px;border-bottom:1px solid #e6dfd6;font-size:16px}'+
    '.vq-msg-action-sheet header button{border:0;background:transparent;color:#2b2045;font-size:28px;width:42px;height:42px}'+
    '.vq-msg-action-options{display:flex;flex-direction:column}'+
    '.vq-msg-action-option{min-height:50px;text-align:left;border:0;border-bottom:1px solid #eee8e1;background:transparent;color:#2b2045;font:500 15px sans-serif;padding:12px 8px;cursor:pointer}'+
    '.vq-msg-action-option:active{background:#fce5de}'+
    '.vq-msg-action-sheet{box-sizing:border-box;max-height:calc(82dvh - env(safe-area-inset-bottom,0));padding-bottom:max(18px,env(safe-area-inset-bottom,0));overscroll-behavior:contain}'+
    '.vq-msg-action-sheet button{min-width:0;max-width:100%;color:#2b2045}'+
    '.vq-msg-action-sheet [data-sheet-close]{background:#eee8e1!important;color:#2b2045!important;border:1px solid #c9c0d0!important;border-radius:50%}'+
    '.vq-msg-action-option{background:transparent;color:#2b2045!important;line-height:1.35;white-space:normal}'+
    '.vq-msg-story-audience-dialog header button,.vq-msg-story-viewers header button{background:#eee8e1!important;color:#2b2045!important;border:1px solid #c9c0d0!important;border-radius:50%;width:42px;height:42px}'+
    '.vq-msg-action-reactions{display:flex;justify-content:space-around;gap:8px;padding:14px 2px 4px}'+
    '.vq-msg-action-reactions button{width:42px;height:42px;border:0;border-radius:50%;background:#f5eee8;font-size:22px}'+
    '.vq-msg-fullscreen{position:fixed;inset:0;z-index:100001;background:#08070b;display:grid;place-items:center}'+
    '.vq-msg-fullscreen img{max-width:100%;max-height:100%;object-fit:contain}'+
    'body.vq-msg-chat-open{overflow:hidden!important}'+
    'body.vq-msg-chat-open #top,body.vq-msg-chat-open #nav{display:none!important}'+
    'body.vq-msg-chat-open #app,body.vq-msg-chat-open #view{position:relative!important;width:100%!important;max-width:none!important;margin:0!important;padding:0!important}'+
    'body.vq-msg-chat-open #view{height:100dvh!important;min-height:100dvh!important;overflow:hidden!important}'+
    'body.vq-msg-chat-open #vq-message-root{position:fixed!important;inset:0!important;z-index:90!important;width:100vw!important;height:100dvh!important;min-height:0!important;margin:0!important;padding:0!important;overflow:hidden!important;background:#fff!important}'+
    'body.vq-msg-chat-open .vq-msg-conversation{position:absolute!important;inset:0!important;display:flex!important;flex-direction:column!important;width:100%!important;max-width:none!important;height:100%!important;min-height:0!important;margin:0!important;border:0!important;overflow:hidden!important;background:#fff!important}'+
    'body.vq-msg-chat-open .vq-msg-chat-head{flex:0 0 calc(62px + env(safe-area-inset-top,0px))!important;height:calc(62px + env(safe-area-inset-top,0px))!important;padding:env(safe-area-inset-top,0px) 14px 0!important;box-sizing:border-box!important}'+
    'body.vq-msg-chat-open .vq-msg-thread{flex:1 1 0!important;min-height:0!important;height:auto!important;overflow-y:auto!important;padding:16px 14px 18px!important;-webkit-overflow-scrolling:touch!important}'+
    'body.vq-msg-chat-open .vq-msg-composer{position:relative!important;z-index:2!important;display:flex!important;flex:0 0 auto!important;align-items:flex-end!important;gap:8px!important;width:100%!important;box-sizing:border-box!important;padding:10px 12px calc(12px + env(safe-area-inset-bottom,0px))!important;background:#fff!important;border-top:1px solid #dedbe5!important;box-shadow:0 -4px 14px rgba(34,28,48,.06)!important}'+
    'body.vq-msg-chat-open .vq-msg-composer textarea{display:block!important;flex:1 1 auto!important;min-width:0!important;min-height:46px!important;max-height:120px!important;box-sizing:border-box!important;border:1.5px solid #b9b1ca!important;border-radius:16px!important;background:#f4f2f8!important;color:#24202d!important;padding:12px 14px!important;font-size:16px!important;line-height:1.35!important;opacity:1!important;outline:none!important}'+
    'body.vq-msg-chat-open .vq-msg-composer textarea::placeholder{color:#777181!important;opacity:1!important}'+
    'body.vq-msg-chat-open .vq-msg-composer textarea:focus{border-color:#7658b9!important;box-shadow:0 0 0 3px rgba(118,88,185,.14)!important}'+
    'body.vq-msg-chat-open .vq-msg-attach,body.vq-msg-chat-open .vq-msg-voice,body.vq-msg-chat-open .vq-msg-send{width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important}'+
    'body.vq-msg-chat-open .vq-msg-replying{flex:0 0 auto!important}'+
    '@media(min-width:700px){body.vq-msg-chat-open #vq-message-root{inset:0!important}body.vq-msg-chat-open .vq-msg-conversation{max-width:none!important}}';
  style.textContent += 'html:has(body.vq-msg-chat-open),body.vq-msg-chat-open{width:100%;height:100%;min-height:100%;margin:0!important;padding:0!important;overflow:hidden!important;overscroll-behavior:none!important}body.vq-msg-chat-open #app,body.vq-msg-chat-open #view{position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;min-height:100dvh!important;max-width:none!important;margin:0!important;padding:0!important;overflow:hidden!important}body.vq-msg-chat-open #vq-message-root{position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;min-height:100dvh!important;max-height:100dvh!important;z-index:100000!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;overflow:hidden!important}body.vq-msg-chat-open .vq-msg-conversation{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:none!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;display:flex!important;flex-direction:column!important;overflow:hidden!important}body.vq-msg-chat-open .vq-msg-thread{flex:1 1 0!important;min-height:0!important;overflow-y:auto!important;overscroll-behavior:contain!important}';
  style.textContent += '.vq-msg-inbox-tools{display:flex!important;align-items:center!important;gap:8px!important}.vq-msg-inbox-tools .vq-msg-icon-button{flex:0 0 40px!important}';
  style.textContent += 'body.vq-msg-inbox-open{overflow:hidden!important}body.vq-msg-inbox-open #top,body.vq-msg-inbox-open #nav{display:none!important}body.vq-msg-inbox-open #app,body.vq-msg-inbox-open #view{position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;max-width:none!important;margin:0!important;padding:0!important;overflow:hidden!important}body.vq-msg-inbox-open #vq-message-root{position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;min-height:100dvh!important;max-height:100dvh!important;z-index:100000!important;margin:0!important;padding:0!important;overflow:hidden!important;background:#fff!important}body.vq-msg-inbox-open .vq-msg-inbox{display:flex!important;flex-direction:column!important;width:100%!important;height:100%!important;min-height:0!important;max-height:100%!important;overflow:hidden!important;box-sizing:border-box!important;padding:calc(env(safe-area-inset-top,0px) + 8px) 0 calc(env(safe-area-inset-bottom,0px) + 6px)!important}body.vq-msg-inbox-open .vq-msg-inbox-head,body.vq-msg-inbox-open .vq-msg-story-strip,body.vq-msg-inbox-open .vq-msg-search,body.vq-msg-inbox-open .vq-msg-filters{flex:0 0 auto!important}body.vq-msg-inbox-open .vq-msg-list{flex:1 1 auto!important;min-height:0!important;overflow-y:auto!important;overscroll-behavior:contain!important;-webkit-overflow-scrolling:touch!important}';
  style.textContent += '.vq-msg-readonly{padding:16px;text-align:center;background:#f2eee9;color:#766d7e;border-top:1px solid #e6dfd6;font-size:13px;font-weight:600}.vq-msg-settings-page{min-height:calc(100dvh - 145px);padding:22px 0 28px;background:#F8F5F0;color:#2A2142}.vq-msg-settings-head{display:flex;align-items:center;gap:12px;margin-bottom:24px}.vq-msg-settings-head h1{font:700 30px/1.15 var(--serif,Georgia,serif);margin:0}.vq-msg-settings-back{width:44px;height:44px;display:grid;place-items:center;border-radius:50%;background:#FCFBF9;border:1px solid #E9E0D8}.vq-msg-settings-card{background:var(--card,#FCFBF9);border:1px solid var(--line,#E9E0D8);border-radius:18px;padding:17px;margin:0 0 14px}.vq-msg-settings-card h2{font:700 21px/1.2 var(--serif,Georgia,serif);margin:0 0 8px}.vq-msg-settings-card p{font-size:13px;color:#7B6F8E;margin:0 0 14px}.vq-msg-choice{display:flex;align-items:center;gap:12px;min-height:54px;padding:10px 0;border-top:1px solid #E9E0D8;cursor:pointer}.vq-msg-choice input{accent-color:var(--coral,#E1503A);width:19px;height:19px}.vq-msg-choice span{display:flex;flex-direction:column;gap:2px;font-weight:700}.vq-msg-choice small{font-weight:400;color:var(--mut,#7B6F8E)}.vq-msg-settings-primary{width:100%;min-height:48px;border-radius:14px;background:#E1503A;color:white;font-weight:700;text-align:center;padding:10px 16px;margin-top:12px}.vq-msg-settings-primary:disabled{opacity:.45}.vq-msg-settings-search{width:100%;height:46px;border:1px solid #E9E0D8;border-radius:13px;background:#FCFBF9;padding:0 13px;color:#2A2142;margin-bottom:12px}.vq-msg-group-person{display:flex;align-items:center;gap:12px;padding:10px 2px;border-bottom:1px solid #E9E0D8}.vq-msg-group-person input{width:20px;height:20px;accent-color:var(--coral,#E1503A);margin-left:auto}.vq-msg-settings-error{color:var(--err,#B8321F);font-size:13px;min-height:18px;margin-top:8px}';

  style.textContent += '.vq-msg-group-create-open{overflow:hidden!important}.vq-msg-group-create-open #vq-message-root{position:fixed!important;inset:0!important;z-index:100002!important;width:100vw!important;height:100dvh!important;min-height:100dvh!important;margin:0!important;padding:0!important;overflow:hidden!important;background:#faf8f5!important}.vq-msg-group-create-page{position:absolute;inset:0;display:flex;flex-direction:column;min-height:0;height:100%;overflow:hidden;background:#faf8f5;color:#292238;padding:calc(12px + env(safe-area-inset-top,0px)) 18px calc(12px + env(safe-area-inset-bottom,0px));box-sizing:border-box}.vq-group-create-head{display:flex;align-items:center;gap:13px;flex:0 0 auto;padding:4px 0 17px}.vq-group-create-back{width:44px;height:44px;flex:0 0 44px;border:1px solid #e8e2dc;border-radius:50%;background:#fff;color:#292238;display:grid;place-items:center}.vq-group-create-head h1{font:700 25px/1.15 var(--serif,Georgia,serif);margin:0}.vq-group-create-head p{margin:4px 0 0;color:#7c7484;font-size:13px}.vq-group-selected-strip{display:flex;align-items:center;gap:12px;flex:0 0 auto;min-height:88px;padding:7px 0 13px;overflow-x:auto;scrollbar-width:none}.vq-group-selected-strip::-webkit-scrollbar{display:none}.vq-group-selected-empty{font-size:13px;color:#898290}.vq-group-selected-person{display:flex;flex:0 0 62px;flex-direction:column;align-items:center;gap:5px;font-size:10px;color:#62596f;overflow:hidden}.vq-group-selected-person .vq-msg-avatar{width:48px!important;height:48px!important}.vq-group-selected-person span:last-child{max-width:62px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vq-group-picker-search{height:48px;display:flex;align-items:center;gap:9px;flex:0 0 auto;padding:0 14px;border:1px solid #e8e2dc;border-radius:15px;background:#fff;margin:3px 0 13px}.vq-group-picker-search>span{font-size:22px;color:#82798b}.vq-group-picker-search input{width:100%;min-width:0;border:0;outline:0;background:transparent;color:#292238;font:inherit;font-size:15px}.vq-group-people-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px 8px;align-content:start;overflow-y:auto;overscroll-behavior:contain;flex:1 1 auto;min-height:0;padding:3px 0 18px}.vq-group-person-tile{position:relative;display:flex;min-width:0;min-height:112px;flex-direction:column;align-items:center;justify-content:flex-start;gap:5px;padding:9px 4px;border:1px solid transparent;border-radius:16px;background:transparent;color:#292238;font:inherit;cursor:pointer}.vq-group-person-tile.is-selected{background:#f0ebf8;border-color:#8064b5}.vq-group-person-avatar{position:relative;display:block;width:68px;height:68px}.vq-group-person-avatar>.vq-msg-avatar{width:62px!important;height:62px!important}.vq-group-person-avatar .vq-msg-avatar img{width:100%;height:100%;object-fit:cover;border-radius:50%}.vq-group-check{position:absolute;right:0;bottom:1px;width:23px;height:23px;border:2px solid #faf8f5;border-radius:50%;display:grid;place-items:center;background:#fff;color:#fff;font-size:13px;font-weight:800}.is-selected .vq-group-check{background:#7657ae;border-color:#faf8f5}.vq-group-person-tile b{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;font-weight:700}.vq-group-person-tile small{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#82798b;font-size:10px}.vq-group-no-results{grid-column:1/-1;text-align:center;color:#82798b;padding:30px 8px}.vq-group-create-footer{display:flex;align-items:center;justify-content:space-between;gap:12px;flex:0 0 auto;padding:12px 0 calc(2px + env(safe-area-inset-bottom,0px));border-top:1px solid #e8e2dc;background:#faf8f5}.vq-group-create-footer>span{font-size:13px;color:#71697b}.vq-group-create-footer button{min-height:48px;min-width:128px;padding:0 20px;border:0;border-radius:14px;background:#7657ae;color:#fff;font-size:15px;font-weight:700}.vq-group-create-footer button:disabled{opacity:.42}.vq-group-create-footer .vq-group-create-secondary{min-width:90px;background:#eee9f3;color:#514765}.vq-group-details-content{display:flex;flex:1 1 auto;flex-direction:column;align-items:center;justify-content:flex-start;gap:28px;padding:36px 8px;overflow-y:auto}.vq-group-photo-picker{display:flex;flex-direction:column;align-items:center;gap:10px;color:#393047;font-weight:700;font-size:14px;cursor:pointer}.vq-group-photo-picker img,.vq-group-photo-placeholder{width:112px;height:112px;border-radius:50%;object-fit:cover}.vq-group-photo-placeholder{display:grid;place-items:center;background:#eee9f3;color:#7657ae;font-size:38px;font-weight:300}.vq-group-photo-picker small{display:block;text-align:center;margin-top:4px;color:#8a8291;font-weight:400}.vq-group-name-field{display:flex;flex-direction:column;gap:9px;width:100%;max-width:460px;font-size:14px;font-weight:700}.vq-group-name-field>span{color:#d34d3c}.vq-group-name-field input{height:54px;padding:0 15px;border:1px solid #dcd5e3;border-radius:14px;background:#fff;color:#292238;font:inherit;font-size:16px;outline:none}.vq-group-name-field input:focus{border-color:#7657ae;box-shadow:0 0 0 3px #7657ae20}.vq-group-members-summary{font-size:12px;color:#82798b}.vq-msg-group-create-page .vq-msg-settings-error{flex:0 0 auto;padding-top:4px}.vq-msg-group-create-open .vq-msg-chat-open #vq-message-root{z-index:100002!important}@media(min-width:640px){.vq-group-people-grid{grid-template-columns:repeat(5,minmax(0,1fr));gap:16px 12px}.vq-msg-group-create-page{padding-left:max(24px,calc((100vw - 760px)/2));padding-right:max(24px,calc((100vw - 760px)/2))}}';

  if(!document.querySelector('style[data-vantoqe-message-enhancements]'))document.head.appendChild(style);

  const $ = (s, root=document) => root.querySelector(s);
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const avatar = (p, size=48) => {
    const url = p && p.avatar_url;
    const fallback = '<span aria-hidden="true" style="width:100%;height:100%;display:grid;place-items:center;border-radius:50%;background:linear-gradient(150deg,#B04BFF,#5B5BFF);color:#fff;border:0"><svg width="'+Math.round(size*.56)+'" height="'+Math.round(size*.56)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg></span>';
    return '<span class="vq-msg-avatar" style="width:'+size+'px;height:'+size+'px;overflow:hidden;border:0">'+
      (url ? '<img src="'+esc(url)+'" alt="" loading="lazy">' : fallback)+'</span>';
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
      // Requests and group invitations are secondary inbox sections. A problem in either
      // must never prevent the actual conversation list from loading.
      const [requestsQ,gi]=await Promise.all([
        c.sb.from('message_requests').select('id,sender_id,body,created_at').eq('recipient_id',c.cloudUser.id).eq('status','pending').order('created_at',{ascending:false}),
        c.sb.from('group_invites').select('id,conversation_id,inviter_id,created_at').eq('invitee_id',c.cloudUser.id).eq('status','pending').order('created_at',{ascending:false})
      ]);
      if(requestsQ.error)console.warn('Message requests unavailable',requestsQ.error.message);
      if(gi.error)console.warn('Group invitations unavailable',gi.error.message);
      const requestRows=requestsQ.error?[]:(requestsQ.data||[]);
      const inviteRows=gi.error?[]:(gi.data||[]);
      const [inviteProfiles,inviteGroups]=await Promise.all([
        inviteRows.length?c.sb.from('profiles').select('id,username,display_name,avatar_path').in('id',[...new Set(inviteRows.map(x=>x.inviter_id))]):Promise.resolve({data:[],error:null}),
        inviteRows.length?c.sb.from('conversations').select('id,title').in('id',[...new Set(inviteRows.map(x=>x.conversation_id))]):Promise.resolve({data:[],error:null})
      ]);
      if(inviteProfiles.error)console.warn('Group inviter profiles unavailable',inviteProfiles.error.message);
      if(inviteGroups.error)console.warn('Group invitation details unavailable',inviteGroups.error.message);
      const ip=new Map((inviteProfiles.data||[]).map(x=>[x.id,mapProfile(x)]));
      const ig=new Map((inviteGroups.data||[]).map(x=>[x.id,x]));
      groupInvites=inviteRows.map(x=>Object.assign({},x,{inviter:ip.get(x.inviter_id)||{username:'creator'},group:ig.get(x.conversation_id)||{title:'Group'}}));
      const requestProfiles=requestRows.length?await c.sb.from('profiles').select('id,username,display_name,avatar_path').in('id',[...new Set(requestRows.map(x=>x.sender_id))]):{data:[],error:null};
      if(requestProfiles.error)console.warn('Message request profiles unavailable',requestProfiles.error.message);
      const rp=new Map((requestProfiles.data||[]).map(x=>[x.id,mapProfile(x)]));
      messageRequests=requestRows.map(x=>Object.assign(rp.get(x.sender_id)||{},x,{is_request:true})).filter(x=>x.id&&x.username);
      const mine=await c.sb.from('conversation_members').select('conversation_id').eq('user_id',c.cloudUser.id);
      if(mine.error)throw mine.error;
      const conversationIds=[...new Set((mine.data||[]).map(x=>x.conversation_id))];
      if(!conversationIds.length){inbox=[];conversationSettings.clear();loadingInbox=false;paintInbox();return;}
      const [membersQ,settingsQ,conversationsQ]=await Promise.all([
        c.sb.from('conversation_members').select('conversation_id,user_id').in('conversation_id',conversationIds),
        c.sb.from('conversation_user_settings').select('*').eq('user_id',c.cloudUser.id).in('conversation_id',conversationIds),
        c.sb.from('conversations').select('id,is_group,title,photo_path,group_calls_enabled,is_ended').in('id',conversationIds)
      ]);
      if(membersQ.error)throw membersQ.error;
      if(settingsQ.error)console.warn('Conversation preferences unavailable',settingsQ.error.message);
      if(conversationsQ.error)throw conversationsQ.error;
      conversationSettings=new Map((settingsQ.data||[]).map(x=>[x.conversation_id,x]));
      const conversationMeta=new Map((conversationsQ.data||[]).map(x=>[x.id,x]));
      const groupPhotoPaths=[...new Set((conversationsQ.data||[]).filter(x=>x.is_group&&x.photo_path).map(x=>x.photo_path))];
      const groupPhotoSigned=groupPhotoPaths.length?await c.sb.storage.from('vantoqe-group-media').createSignedUrls(groupPhotoPaths,3600):{data:[],error:null};
      if(groupPhotoSigned.error)console.warn('Group photos unavailable',groupPhotoSigned.error.message);
      const groupPhotoUrls=new Map((groupPhotoSigned.data||[]).map(x=>[x.path,x.signedUrl]));
      const membersByConv=new Map(),peerIds=[];
      (membersQ.data||[]).forEach(x=>{if(x.user_id!==c.cloudUser.id){const list=membersByConv.get(x.conversation_id)||[];list.push(x.user_id);membersByConv.set(x.conversation_id,list);peerIds.push(x.user_id);}});
      const uniquePeerIds=[...new Set(peerIds)];
      const [profilesQ,messagesQ]=await Promise.all([
        uniquePeerIds.length?c.sb.from('profiles').select('id,username,display_name,avatar_path,message_visibility,show_activity,activity_visibility').in('id',uniquePeerIds):Promise.resolve({data:[],error:null}),
        c.sb.from('messages').select('id,conversation_id,sender_id,body,message_type,created_at,attachment_path').in('conversation_id',conversationIds).order('created_at',{ascending:false}).limit(2500)
      ]);
      if(profilesQ.error)console.warn('Conversation participant profiles unavailable',profilesQ.error.message);
      if(messagesQ.error)throw messagesQ.error;
      const profiles=new Map((profilesQ.data||[]).map(x=>[x.id,mapProfile(x)]));
      const msgByConv=new Map();
      (messagesQ.data||[]).forEach(m=>{const a=msgByConv.get(m.conversation_id)||[];a.push(m);msgByConv.set(m.conversation_id,a);});
      const ids=(messagesQ.data||[]).map(x=>x.id);
      let reads=[];
      if(ids.length){const rd=await c.sb.from('message_reads').select('message_id,user_id').in('message_id',ids);if(!rd.error)reads=rd.data||[];}
      const readSet=new Set(reads.filter(x=>x.user_id===c.cloudUser.id).map(x=>x.message_id));
      inbox=conversationIds.map(cid=>{
        const meta=conversationMeta.get(cid)||{},memberIds=membersByConv.get(cid)||[];
        const list=msgByConv.get(cid)||[],latest=list[0]||null,settings=conversationSettings.get(cid)||{};
        let p;
        if(meta.is_group){
          const people=memberIds.map(id=>profiles.get(id)).filter(Boolean);
          const groupName=meta.title||('Group · '+(people.slice(0,2).map(x=>x.display_name||x.username).join(', ')||'Group chat'));
          p={id:cid,username:'group',display_name:groupName,avatar_url:groupPhotoUrls.get(meta.photo_path)||null,is_group:true,group_calls_enabled:!!meta.group_calls_enabled,is_ended:!!meta.is_ended,group_members:people,member_count:memberIds.length+1};
        }else p=profiles.get(memberIds[0])||{
          id:memberIds[0],username:'creator',display_name:'Conversation',avatar_url:null,
          conversation_id:cid,is_unresolved_profile:true
        };
        if(!p)return null;
        return Object.assign(p,{conversation_id:cid,message_count:list.length,latest,unread_count:list.filter(x=>x.sender_id!==c.cloudUser.id&&!readSet.has(x.id)).length,last_activity:latest?latest.created_at:null,is_pinned:!!settings.is_pinned,is_muted:!!settings.is_muted,is_archived:!!settings.is_archived,is_hidden:!!settings.is_hidden});
      }).filter(Boolean).filter(p=>!p.is_hidden);
      inbox.sort((a,b)=>(Number(b.is_pinned)-Number(a.is_pinned))||((b.last_activity?new Date(b.last_activity).getTime():0)-(a.last_activity?new Date(a.last_activity).getTime():0)));
      loadingInbox=false;paintInbox();
    } catch(err) {
      console.warn('Vantoqe messaging inbox failed',err && err.message);
      loadingInbox=false;inboxLoadedFor=null;
      try{paintInbox();showError('Your messages could not be loaded. Check your connection, then tap the refresh icon.');}
      catch(renderError){console.error('Vantoqe inbox fallback render failed',renderError);const root=$('#vq-message-root');if(root)root.innerHTML='<section class="vq-msg-inbox"><header class="vq-msg-inbox-head"><h1>Messages</h1></header><p class="vq-msg-error" role="alert">Messages are temporarily unavailable.</p><button type="button" data-vqmsg="retry">Try again</button></section>';}
    }
  }
  const msgIcon = (name,size=20) => {
    const paths={back:'<path d="m15 18-6-6 6-6"/><path d="M9 12h12"/>',more:'<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.7 1.7-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5v.2h-2.4v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1L8 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H6.7v-2.4h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9L8 8.6l1.7-1.7.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5v-.2h2.4v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.7 1.7-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.2V14h-.2a1.7 1.7 0 0 0-1.5 1z"/>',refresh:'<path d="M20 7v5h-5"/><path d="M4 17v-5h5"/><path d="M5.6 9a7 7 0 0 1 11.6-2L20 12M4 12l2.8 5a7 7 0 0 0 11.6-2"/>',bookmark:'<path d="M6 4.8A1.8 1.8 0 0 1 7.8 3h8.4A1.8 1.8 0 0 1 18 4.8V21l-6-4-6 4z"/>',send:'<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',plus:'<path d="M12 5v14M5 12h14"/>'};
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

  async function loadStories(){
    const c=ctx();if(!c||!c.sb||!c.cloudUser)return;
    const userId=c.cloudUser.id;
    try{
      const q=await c.sb.from('stories').select('id,user_id,media_path,media_type,caption,audience,created_at,expires_at').is('deleted_at',null).eq('moderation_hidden',false).gt('expires_at',new Date().toISOString()).order('created_at',{ascending:true}).limit(120);
      if(q.error)throw q.error;
      const rows=q.data||[],ids=[...new Set(rows.map(x=>x.user_id))];
      const profilesQ=ids.length?await c.sb.from('profiles').select('id,username,display_name,avatar_path').in('id',ids):{data:[],error:null};
      if(profilesQ.error)throw profilesQ.error;
      const profiles=new Map((profilesQ.data||[]).map(p=>[p.id,mapProfile(p)]));
      const paths=[...new Set(rows.map(x=>x.media_path).filter(Boolean))];
      const signed=paths.length?await c.sb.storage.from('story-media').createSignedUrls(paths,3600):{data:[],error:null};
      const urls=new Map((signed.data||[]).map(x=>[x.path,x.signedUrl]));
      storyUrls=urls;
      const groups=new Map();
      rows.forEach(story=>{
        const user=profiles.get(story.user_id);if(!user||!urls.get(story.media_path))return;
        if(!groups.has(story.user_id))groups.set(story.user_id,{user,stories:[]});
        groups.get(story.user_id).stories.push(story);
      });
      storyGroups=[...groups.values()];
      storiesLoadedFor=userId;
    }catch(err){console.warn('Vantoqe stories could not be loaded',err&&err.message);storyGroups=[];}
  }
  function chooseStoryFile(){
    const c=ctx();if(!c||!c.cloudUser)return;
    const old=document.querySelector('.vq-msg-story-audience-dialog');if(old)old.remove();
    const dialog=document.createElement('div');dialog.className='vq-msg-story-audience-dialog';
    dialog.innerHTML='<section role="dialog" aria-modal="true" aria-label="Create a story"><header><b>Share a story</b><button type="button" data-close-story-setup aria-label="Close">×</button></header><label>Who can view this story<select data-story-audience><option value="everyone">Everyone</option><option value="followers" selected>Followers</option><option value="selected">Selected people</option></select></label><label data-story-selected-wrap hidden>Selected usernames<input data-story-selected-users type="text" placeholder="username1, username2"></label><p>Choose a photo or video after selecting your audience.</p><button type="button" class="vq-msg-story-choose-file">Choose photo or video</button></section>';
    document.body.appendChild(dialog);
    const audience=dialog.querySelector('[data-story-audience]'),selected=dialog.querySelector('[data-story-selected-wrap]');
    audience.addEventListener('change',()=>{selected.hidden=audience.value!=='selected';});
    dialog.querySelector('[data-close-story-setup]').onclick=()=>dialog.remove();
    dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.remove();});
    dialog.querySelector('.vq-msg-story-choose-file').onclick=()=>{
      const input=document.createElement('input');input.type='file';input.accept='image/*,video/*';
      input.onchange=()=>{const file=input.files&&input.files[0];if(!file)return;const names=(dialog.querySelector('[data-story-selected-users]')?.value||'').split(',').map(x=>x.trim().replace(/^@/,'').toLowerCase()).filter(Boolean);const aud=audience.value;dialog.remove();uploadStory(file,aud,names);};
      input.click();
    };
  }
  async function uploadStory(file,audience='followers',selectedNames=[]){
    let path=null;
    try{
      const c=api(),mime=file.type||'';
      const type=mime.startsWith('video/')?'video':mime.startsWith('image/')?'image':'';
      if(!type)throw new Error('Choose a photo or video for your story.');
      if(file.size>50*1024*1024)throw new Error('Choose a story smaller than 50 MB.');
      const allowed=['everyone','followers','selected'];if(!allowed.includes(audience))audience='followers';
      const ext=(file.name.split('.').pop()||(type==='video'?'mp4':'jpg')).replace(/[^a-z0-9]/gi,'').toLowerCase()||'jpg';
      path=c.cloudUser.id+'/'+crypto.randomUUID()+'.'+ext;
      const uploaded=await c.sb.storage.from('story-media').upload(path,file,{contentType:mime,cacheControl:'3600',upsert:false});
      if(uploaded.error)throw uploaded.error;
      let selectedUsers=[];
      if(audience==='selected'){
        const names=[...new Set(selectedNames)];
        if(!names.length)throw new Error('Add at least one username for the selected audience.');
        const profiles=await c.sb.from('profiles').select('id,username').in('username',names);
        if(profiles.error)throw profiles.error;
        selectedUsers=profiles.data||[];
        if(selectedUsers.length!==names.length)throw new Error('Check the selected usernames and try again.');
      }
      const saved=await c.sb.from('stories').insert({user_id:c.cloudUser.id,media_path:path,media_type:type,caption:'',audience}).select('id').single();
      if(saved.error)throw saved.error;
      if(audience==='selected'){
        const allowed=await c.sb.from('story_viewers').insert(selectedUsers.map(x=>({story_id:saved.data.id,viewer_id:x.id,creator_id:c.cloudUser.id})));
        if(allowed.error){await c.sb.from('stories').delete().eq('id',saved.data.id);throw allowed.error;}
      }
      storiesLoadedFor=null;await loadStories();paintInbox();
    }catch(err){
      if(path)try{await (ctx()?.sb).storage.from('story-media').remove([path]);}catch(_){}
      console.warn('Vantoqe story upload failed',err&&err.message);
      showError(err&&err.message&&(/50 MB|username|audience/i.test(err.message))?err.message:'Your story could not be uploaded. Please try again.');
    }
  }
  function closeStoryViewer(){if(storyViewerNode){storyViewerNode.remove();storyViewerNode=null;}}
  async function recordMessageStoryView(story){
    const c=ctx();if(!c||!c.sb||!c.cloudUser||!story||story.user_id===c.cloudUser.id)return;
    const q=await c.sb.from('story_views').insert({story_id:story.id,viewer_id:c.cloudUser.id,creator_id:story.user_id});
    if(q.error&&q.error.code!=='23505')console.warn('Story view could not be recorded',q.error.message);
  }
  async function showMessageStoryViewers(story){
    const c=api();if(!story||story.user_id!==c.cloudUser.id)return;
    const q=await c.sb.from('story_views').select('viewer_id,viewed_at').eq('story_id',story.id).order('viewed_at',{ascending:false});
    if(q.error){showError('Could not load story viewers.');return;}
    const ids=[...new Set((q.data||[]).map(x=>x.viewer_id))];
    const profiles=ids.length?await c.sb.from('profiles').select('id,username,display_name,avatar_path').in('id',ids):{data:[],error:null};
    if(profiles.error){showError('Could not load story viewers.');return;}
    const byId=new Map((profiles.data||[]).map(p=>[p.id,mapProfile(p)]));
    const veil=document.createElement('div');veil.className='vq-msg-story-viewers';
    veil.innerHTML='<section role="dialog" aria-modal="true" aria-label="Story viewers"><header><b>Story viewers · '+ids.length+'</b><button type="button" data-close-story-viewers aria-label="Close">×</button></header><div class="vq-msg-story-viewers-list">'+(ids.length?ids.map(id=>{const p=byId.get(id)||{username:'creator',display_name:'Creator'};return '<div class="vq-msg-story-viewer-row">'+avatar(p,42)+'<span><b>'+esc(p.display_name||p.username)+'</b><small>@'+esc(p.username||'creator')+'</small></span></div>';}).join(''):'<p class="vq-msg-story-viewers-empty">No views yet.</p>')+'</div></section>';
    veil.querySelector('[data-close-story-viewers]').onclick=()=>veil.remove();veil.addEventListener('click',e=>{if(e.target===veil)veil.remove();});document.body.appendChild(veil);
  }
  async function showStoryGroup(userId,index=0){
    const group=storyGroups.find(g=>g.user.id===userId);if(!group||!group.stories.length)return;
    closeActionSheet();
    document.querySelectorAll('.vq-msg-story-audience-dialog,.vq-msg-story-viewers').forEach(node=>node.remove());
    closeStoryViewer();
    let at=Math.max(0,Math.min(index,group.stories.length-1));
    const viewer=document.createElement('div');viewer.className='vq-msg-story-viewer';storyViewerNode=viewer;
    const render=async()=>{
      const story=group.stories[at],url=storyUrls.get(story.media_path),c=ctx();
      if(c&&c.cloudUser&&story.user_id!==c.cloudUser.id)recordMessageStoryView(story).catch(()=>{});
      let viewerCount=0;if(c&&c.cloudUser&&story.user_id===c.cloudUser.id){const vc=await c.sb.from('story_views').select('viewer_id',{count:'exact',head:true}).eq('story_id',story.id);if(!vc.error)viewerCount=vc.count||0;}
      let myReaction=null,reactionCount=0,ownerReplies=[];
      if(c&&c.sb&&c.cloudUser&&story.user_id===c.cloudUser.id){const rp=await c.sb.from('story_replies').select('id,user_id,body,created_at').eq('story_id',story.id).order('created_at',{ascending:false}).limit(30);if(!rp.error){const ids=[...new Set((rp.data||[]).map(x=>x.user_id))];const ps=ids.length?await c.sb.from('profiles').select('id,username,display_name').in('id',ids):{data:[]};const by=new Map((ps.data||[]).map(x=>[x.id,x]));ownerReplies=(rp.data||[]).map(x=>({...x,profile:by.get(x.user_id)}));}}
      if(c&&c.sb&&c.cloudUser){const rr=await c.sb.from('story_reactions').select('user_id,reaction').eq('story_id',story.id);if(!rr.error){reactionCount=(rr.data||[]).length;myReaction=(rr.data||[]).find(x=>x.user_id===c.cloudUser.id)?.reaction||null;}}
      viewer.innerHTML='<div class="vq-msg-story-viewer-head">'+avatar(group.user,38)+'<span><b>'+esc(group.user.display_name||group.user.username)+'</b><br><small>'+esc(relative(story.created_at))+'</small></span><button type="button" class="vq-msg-story-viewer-close" data-vqmsg="close-story" aria-label="Close story">×</button></div>'+
        (story.media_type==='video'?'<video src="'+esc(url)+'" controls autoplay playsinline></video>':'<img src="'+esc(url)+'" alt="Story">')+
        (story.caption?'<div class="vq-msg-story-caption">'+esc(story.caption)+'</div>':'')+
        (c&&c.cloudUser&&story.user_id===c.cloudUser.id?'<button type="button" class="vq-msg-story-viewers-button" data-vqmsg="story-viewers" data-id="'+esc(story.id)+'">Viewers · '+viewerCount+'</button>':'')+
        '<button type="button" class="vq-msg-story-prev" aria-label="Previous story">‹</button><button type="button" class="vq-msg-story-next" aria-label="Next story">›</button>';
      const prev=viewer.querySelector('.vq-msg-story-prev'),next=viewer.querySelector('.vq-msg-story-next');
      prev.onclick=e=>{e.stopPropagation();if(at>0){at--;render().catch(err=>console.warn('Story viewer refresh failed',err&&err.message));}};
      next.onclick=e=>{e.stopPropagation();if(at<group.stories.length-1){at++;render().catch(err=>console.warn('Story viewer refresh failed',err&&err.message));}else closeStoryViewer();};
    };
    viewer.addEventListener('click',e=>{if(e.target===viewer)closeStoryViewer();});
    document.body.appendChild(viewer);render().catch(err=>{console.warn('Story viewer failed',err&&err.message);closeStoryViewer();});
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
      '<header class="vq-msg-inbox-head"><div><h1>Messages</h1></div><div class="vq-msg-inbox-tools"><button class="vq-msg-icon-button" type="button" data-vqmsg="refresh" aria-label="Refresh conversations" title="Refresh conversations">'+msgIcon('refresh',20)+'</button><button class="vq-msg-icon-button" type="button" data-vqmsg="message-settings" aria-label="Message privacy settings" title="Who can message you">'+msgIcon('menu',20)+'</button></div></header>'+
      '<div class="vq-msg-story-strip" aria-label="Stories">'+
        '<button type="button" class="vq-msg-story" data-vqmsg="my-story"><span class="vq-msg-story-ring">'+avatar(ctx()&&ctx().cloudUser?{display_name:'You'}:null,56)+'<i class="vq-msg-story-add">+</i></span><span class="vq-msg-story-name">My story</span></button>'+
        storyGroups.filter(g=>g.user.id!==(ctx()&&ctx().cloudUser&&ctx().cloudUser.id)).map(g=>'<button type="button" class="vq-msg-story" data-vqmsg="story" data-peer="'+esc(g.user.id)+'"><span class="vq-msg-story-ring">'+avatar(g.user,56)+'</span><span class="vq-msg-story-name">'+esc((g.user.display_name||g.user.username||'').split(' ')[0])+'</span></button>').join('')+
      '</div>'+
      '<label class="vq-msg-search"><span aria-hidden="true">⌕</span><input id="vq-msg-search" type="search" placeholder="Search people and messages" value="'+esc(searchText)+'" autocomplete="off"></label>'+
      '<nav class="vq-msg-filters" aria-label="Message filters">'+['All','Unread','Archived','Requests'].map(x=>'<button type="button" class="vq-msg-filter '+(inboxFilter===x?'active':'')+'" data-vqmsg="filter" data-filter="'+x+'">'+x+'</button>').join('')+'</nav>'+
      '<div id="vq-msg-error" class="vq-msg-error" role="alert" aria-live="polite"></div>'+
      (groupInvites.length?'<section class="vq-msg-settings-card"><h2>Group invitations</h2>'+groupInvites.map(x=>'<div class="vq-msg-group-person">'+avatar(x.inviter,42)+'<span><b>'+esc(x.group.title||'Group invitation')+'</b><small>Invited by @'+esc(x.inviter.username)+'</small></span><button type="button" data-vqmsg="accept-group-invite" data-id="'+esc(x.id)+'">Accept</button><button type="button" data-vqmsg="decline-group-invite" data-id="'+esc(x.id)+'">Decline</button></div>').join('')+'</section>':'')+
      '<div class="vq-msg-list" aria-label="Conversations">'+
      (list.length?list.map(p=>p.is_request?'<div class="vq-msg-row-wrap"><div class="vq-msg-row"><span class="vq-msg-avatar-wrap">'+avatar(p,54)+'</span><span class="vq-msg-row-main"><b>'+esc(p.display_name||p.username)+'</b><span class="vq-msg-preview">'+esc(p.body)+'</span><time>'+esc(time(p.created_at))+'</time><span><button type="button" data-vqmsg="accept-request" data-id="'+esc(p.id)+'" data-peer="'+esc(p.sender_id)+'">Accept</button> <button type="button" data-vqmsg="decline-request" data-id="'+esc(p.id)+'">Delete</button> <button type="button" data-vqmsg="block-request" data-peer="'+esc(p.sender_id)+'">Block</button></span></span></div></div>':'<div class="vq-msg-row-wrap"><button class="vq-msg-row" type="button" data-vqmsg="open" data-peer="'+esc(p.id)+'"><span class="vq-msg-avatar-wrap">'+avatar(p,54)+(online(p.id)?'<i class="vq-msg-online" aria-label="Online"></i>':'')+'</span><span class="vq-msg-row-main"><span class="vq-msg-row-top"><b>'+esc(p.display_name||p.username)+'</b><time>'+esc(time(p.latest&&p.latest.created_at))+'</time></span><span class="vq-msg-row-bottom"><span class="vq-msg-preview">'+(p.latest&&p.latest.sender_id===ctx().cloudUser.id?'You: ':'')+esc(previewText(p.latest))+'</span>'+(p.is_pinned?'<span aria-label="Pinned">⌖</span>':'')+(p.is_muted?'<span aria-label="Muted">◌</span>':'')+(p.unread_count?'<i class="vq-msg-unread">'+(p.unread_count>99?'99+':p.unread_count)+'</i>':'')+'</span></span></button></div>').join(''):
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
  let activeActionSheet=null, editingMessageId=null;
  const savedMessageKey=()=>{const c=ctx();return 'vq_saved_messages_'+(c&&c.cloudUser?c.cloudUser.id:'guest');};
  const hiddenMessageKey=()=>{const c=ctx();return 'vq_hidden_messages_'+(c&&c.cloudUser?c.cloudUser.id:'guest');};
  const readLocalSet=key=>{try{return new Set(JSON.parse(localStorage.getItem(key)||'[]'));}catch(_){return new Set();}};
  const writeLocalSet=(key,set)=>{try{localStorage.setItem(key,JSON.stringify([...set]));}catch(_){}};
  function closeActionSheet(){if(activeActionSheet){activeActionSheet.remove();activeActionSheet=null;}}
  function openActionSheet(title,items,footerHtml){
    closeActionSheet();
    document.querySelectorAll('.vq-msg-story-audience-dialog,.vq-msg-story-viewers').forEach(node=>node.remove());
    const veil=document.createElement('div');veil.className='vq-msg-action-veil';
    veil.innerHTML='<section class="vq-msg-action-sheet" role="dialog" aria-modal="true" aria-label="'+esc(title)+'"><header><b>'+esc(title)+'</b><button type="button" data-sheet-close aria-label="Close">×</button></header><div class="vq-msg-action-options">'+items.map((it,i)=>'<button type="button" class="vq-msg-action-option" data-sheet-index="'+i+'">'+esc(it.label)+'</button>').join('')+'</div>'+(footerHtml||'')+'</section>';
    veil.addEventListener('click',e=>{if(e.target===veil||e.target.closest('[data-sheet-close]'))closeActionSheet();});
    veil.querySelectorAll('[data-sheet-index]').forEach(b=>b.addEventListener('click',async()=>{const item=items[Number(b.dataset.sheetIndex)];if(!item)return;closeActionSheet();try{await item.run();}catch(err){console.warn('Messaging action failed',err&&err.message);showError('That action could not be completed. Please try again.');}}));
    document.body.appendChild(veil);activeActionSheet=veil;
  }
  async function reportUser(peerId){
    const reason=window.prompt('Why are you reporting this account?');if(!reason)return;
    const c=api(),q=await c.sb.from('content_reports').insert({reporter_id:c.cloudUser.id,reported_user_id:peerId,content_type:'user',content_id:peerId,reason:'other',details:reason});
    if(q.error)throw q.error;showError('Report submitted. Thank you for helping keep Vantoqe safe.');
  }
  async function blockUser(peerId){
    const c=api();if(!window.confirm('Block this account? They will no longer be able to message you.'))return;
    const q=await c.sb.from('user_blocks').upsert({blocker_id:c.cloudUser.id,blocked_id:peerId},{onConflict:'blocker_id,blocked_id'});
    if(q.error)throw q.error;
    const p=inbox.find(x=>x.id===peerId);if(p&&p.conversation_id)await setConversationSetting(peerId,{is_hidden:true});
    inbox=inbox.filter(x=>x.id!==peerId);paintInbox();
  }
  async function chatActions(peerId,insideConversation=false){
    const p=inbox.find(x=>x.id===peerId)||activePeer;if(!p)return;
    const c=api();
    const items=[
      {label:p.is_pinned?'Unpin conversation':'Pin conversation',run:()=>setConversationSetting(peerId,{is_pinned:!p.is_pinned})},
      {label:p.is_muted?'Unmute notifications':'Mute notifications',run:()=>setConversationSetting(peerId,{is_muted:!p.is_muted})},
      {label:p.is_archived?'Unarchive conversation':'Archive conversation',run:()=>setConversationSetting(peerId,{is_archived:!p.is_archived})},
      {label:p.unread_count?'Mark as read':'Mark as unread',run:async()=>{const latest=p.latest||thread[thread.length-1];if(!latest)return;const q=p.unread_count?await c.sb.from('message_reads').upsert({message_id:latest.id,user_id:c.cloudUser.id,read_at:new Date().toISOString()},{onConflict:'message_id,user_id'}):await c.sb.from('message_reads').delete().eq('message_id',latest.id).eq('user_id',c.cloudUser.id);if(q.error)throw q.error;inboxLoadedFor=null;await loadInbox(true);}},
      ...(p.is_group?[]:[
        {label:'Block account',run:()=>blockUser(peerId)},
        {label:'Report account',run:()=>reportUser(peerId)}
      ]),
      {label:'Delete chat',run:async()=>{if(!window.confirm('Remove this conversation from your inbox? The other person’s copy will remain.'))return;await setConversationSetting(peerId,{is_hidden:true});inbox=inbox.filter(x=>x.id!==peerId);paintInbox();}}
    ];
    if(insideConversation){
      if(p.is_group&&!p.is_ended&&p.group_calls_enabled)items.push({label:'Start group call',run:()=>{if(typeof window.vantoqeStartGroupCall==='function')return window.vantoqeStartGroupCall(p.conversation_id);showError('Group calls are not connected yet.');}});
      if(!p.is_group)items.push(
        {label:'📞 Voice call',run:()=>{if(typeof window.vantoqeStartVoiceCall==='function')return window.vantoqeStartVoiceCall(p.id);showError('Voice calls are not connected in this version yet.');}},
        {label:'🎥 Video call',run:()=>{if(typeof window.vantoqeStartVideoCall==='function')return window.vantoqeStartVideoCall(p.id);showError('Video calls are not connected in this version yet.');}},
        {label:'View profile',run:()=>{const x=ctx();if(x)x.go({name:'creator',id:p.username},true);}}
      );
      items.push(
        {label:'Search in chat',run:()=>{const term=window.prompt('Search messages in this conversation');if(!term)return;const found=thread.find(m=>String(m.body||'').toLowerCase().includes(term.toLowerCase()));if(found){const el=document.querySelector('[data-message-id="'+CSS.escape(found.id)+'"]');el&&el.scrollIntoView({behavior:'smooth',block:'center'});}else showError('No matching messages found.');}},
        {label:'Shared media',run:()=>{const media=thread.filter(m=>m.attachment_path);openActionSheet('Shared media',media.map(m=>({label:previewText(m),run:()=>{closeActionSheet();const el=document.querySelector('[data-message-id="'+CSS.escape(m.id)+'"]');el&&el.scrollIntoView({behavior:'smooth',block:'center'});}})));}}
      );
    }
    openActionSheet(p.display_name||p.username||'Conversation',items);
  }
  async function openMessageMenu(id){
    const m=thread.find(x=>String(x.id)===String(id));if(!m||String(id).startsWith('tmp-'))return;
    const c=api(),mine=m.sender_id===c.cloudUser.id,saved=readLocalSet(savedMessageKey()),hidden=readLocalSet(hiddenMessageKey());
    let groupRole=null;if(activePeer&&activePeer.is_group){const rr=await c.sb.rpc('group_member_role',{p_group:activeConversation});if(!rr.error)groupRole=rr.data;}
    const items=[];
    if(!m.deleted_at){
      items.push({label:'Reply',run:()=>{replyTo=m.id;editingMessageId=null;paintThread();$('#vq-msg-input')&&$('#vq-msg-input').focus();}});
      items.push({label:'Copy',run:async()=>{const text=m.body||previewText(m);try{await navigator.clipboard.writeText(text);showError('Copied.');}catch(_){showError('Copy was blocked by your browser.');}}});
      items.push({label:'Forward',run:()=>{const destinations=inbox.filter(x=>x.conversation_id&&x.id!==activePeer.id);openActionSheet('Forward to',destinations.map(p=>({label:p.display_name||p.username,run:async()=>{const row={conversation_id:p.conversation_id,sender_id:c.cloudUser.id,body:m.body||previewText(m),message_type:m.message_type||'text',client_nonce:crypto.randomUUID()};if(m.attachment_path){row.attachment_path=m.attachment_path;row.attachment_mime=m.attachment_mime;}const q=await c.sb.from('messages').insert(row);if(q.error)throw q.error;showError('Message forwarded.');loadInbox(true).catch(()=>{});}})));}});
      items.push({label:saved.has(m.id)?'Remove from saved':'Save',run:()=>{saved.has(m.id)?saved.delete(m.id):saved.add(m.id);writeLocalSet(savedMessageKey(),saved);showError(saved.has(m.id)?'Message saved on this device.':'Message removed from saved.');}});
      if(m.message_type==='image'&&signedMedia.get(m.attachment_path))items.push({label:'View full screen',run:()=>{const v=document.createElement('div');v.className='vq-msg-fullscreen';v.innerHTML='<img src="'+esc(signedMedia.get(m.attachment_path))+'" alt="Shared photo">';v.onclick=()=>v.remove();document.body.appendChild(v);}});
      if(mine&&m.message_type==='text')items.push({label:'Edit',run:()=>{editingMessageId=m.id;replyTo=null;const input=$('#vq-msg-input');if(input){input.value=m.body||'';input.focus();}showError('Edit your message, then press Send to save the change.');}});
      if(mine)items.push({label:'Unsend for everyone',run:async()=>{if(!window.confirm('Unsend this message for everyone?'))return;const q=await c.sb.from('messages').delete().eq('id',m.id).eq('sender_id',c.cloudUser.id);if(q.error)throw q.error;thread=thread.filter(x=>x.id!==m.id);await loadThread(activeConversation,activePeer.id);}});
      else items.push({label:'Report',run:async()=>{const reason=window.prompt('Why are you reporting this message?');if(!reason)return;const q=await c.sb.from('content_reports').insert({reporter_id:c.cloudUser.id,reported_user_id:m.sender_id,content_type:'message',content_id:m.id,reason:'other',details:reason});if(q.error)throw q.error;showError('Report submitted.');}});
      if(activePeer&&activePeer.is_group&&!mine&&['owner','admin'].includes(groupRole))items.push({label:'Remove message for everyone',run:async()=>{if(!confirm('Remove this message for everyone in the group?'))return;const q=await c.sb.rpc('group_remove_message',{p_group:activeConversation,p_message:m.id});if(q.error)throw q.error;await loadThread(activeConversation,activePeer.id);}});
    }
    items.push({label:'Delete for me',run:()=>{hidden.add(m.id);writeLocalSet(hiddenMessageKey(),hidden);thread=thread.filter(x=>x.id!==m.id);paintThread();}});
    const footer='<div class="vq-msg-action-reactions">'+EMOJIS.map(e=>'<button type="button" data-sheet-reaction="'+esc(e)+'" aria-label="React '+esc(e)+'">'+e+'</button>').join('')+'</div>';
    openActionSheet('Message',items,footer);
    const node=activeActionSheet;
    node.querySelectorAll('[data-sheet-reaction]').forEach(b=>b.addEventListener('click',async()=>{const emoji=b.dataset.sheetReaction;closeActionSheet();await toggleReaction(id,emoji);}));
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
          if(peer.message_visibility!=='Everyone'){
            showError('This creator is not accepting message requests.');
            return;
          }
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
      const locallyHidden=readLocalSet(hiddenMessageKey());
      thread=(m.data||[]).slice().reverse().filter(row=>!locallyHidden.has(row.id));
      if(signedMediaUserId!==c.cloudUser.id){signedMedia=new Map();signedMediaExpiry=new Map();signedMediaUserId=c.cloudUser.id;}
      messageReadRows=[];reactionRows=[];groupReceiptUsers=new Set();
      if(activePeer&&activePeer.is_group){const mr=await c.sb.from('conversation_members').select('user_id,read_receipts_enabled').eq('conversation_id',conversationId).is('removed_at',null);if(!mr.error)groupReceiptUsers=new Set((mr.data||[]).filter(x=>x.read_receipts_enabled!==false).map(x=>x.user_id));}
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
        '<header class="vq-msg-chat-head"><button type="button" class="vq-msg-back" data-vqmsg="back" aria-label="Back to inbox">←</button>'+
          (activePeer.is_group?'<button type="button" class="vq-msg-peer" data-vqmsg="group-details">'+avatar(activePeer,42)+'<span><b>'+esc(activePeer.display_name||'Group chat')+'</b><small id="vq-msg-peer-status" class="vq-msg-peer-status">Group conversation · View details</small></span></button>':'<button type="button" class="vq-msg-peer" data-vqmsg="profile">'+avatar(activePeer,42)+'<span><b>'+esc(activePeer.display_name||activePeer.username)+'</b><small id="vq-msg-peer-status" class="vq-msg-peer-status">'+(peerOnline?'<i class="vq-msg-online-dot"></i> Active now':'@'+esc(activePeer.username))+'</small></span></button>')+
          '<button type="button" class="vq-msg-icon-button" data-vqmsg="chat-header-actions" aria-label="Conversation options">'+msgIcon('more')+'</button></header>'+ 
        '<div id="vq-msg-error" class="vq-msg-error" role="alert"></div>'+
        '<div class="vq-msg-thread" id="vq-msg-thread">'+
          (thread.length?thread.map(m=>{
            const mine=m.sender_id===me;
            const myReaction=reactionRows.find(r=>r.message_id===m.id&&r.user_id===me)?.emoji||'';
            const seen=mine && (activePeer.is_group ? messageReadRows.filter(r=>r.message_id===m.id&&r.user_id!==me&&groupReceiptUsers.has(r.user_id)).length>0 : messageReadRows.some(r=>r.message_id===m.id&&r.user_id===activePeer.id));
            const seenCount=activePeer.is_group&&mine?messageReadRows.filter(r=>r.message_id===m.id&&r.user_id!==me&&groupReceiptUsers.has(r.user_id)).length:0;
            const reply=m.reply_to_message_id?thread.find(x=>x.id===m.reply_to_message_id):null;
            return '<article class="vq-msg-line '+(mine?'mine':'theirs')+'" data-message-id="'+esc(m.id)+'">'+
              '<div class="vq-msg-bubble '+(mine?'mine':'theirs')+'" data-id="'+esc(m.id)+'">'+
                (reply?'<div class="vq-msg-reply-preview">'+esc(reply.body||'Attachment')+'</div>':'')+
                messageBody(m)+
                '<div class="vq-msg-meta"><span class="vq-msg-meta-left"><time>'+esc(time(m.created_at))+'</time>'+(mine?'<span>'+(activePeer.is_group?(seenCount?'Seen by '+seenCount:'Sent'):(seen?'Seen':'Sent'))+'</span>':'')+'</span>'+(myReaction?'<span class="vq-msg-inline-reaction" aria-label="Your reaction">'+esc(myReaction)+'</span>':'')+'</div>'+
              '</div>'+
            '</article>';
          }).join(''):'<div class="vq-msg-first"><div>✦</div><b>Start the conversation</b><span>Send a message to '+esc(activePeer.display_name||activePeer.username)+'.</span></div>')+
        '</div>'+
        (activePeer.is_group&&activePeer.is_ended?'<div class="vq-msg-readonly">This group has ended. Its message history is read-only.</div>':(replyTo?'<div class="vq-msg-replying"><span>Replying to a message</span><button type="button" data-vqmsg="cancel-reply">×</button></div>':'')+
        '<div class="vq-msg-composer"><button type="button" class="vq-msg-attach" data-vqmsg="attach" aria-label="Attach media">＋</button>'+
          '<textarea id="vq-msg-input" rows="1" placeholder="Write a message…" aria-label="Write a message">'+esc(draftByConversation.get(activeConversation)||'')+'</textarea>'+
          '<button type="button" class="vq-msg-send" data-vqmsg="send" aria-label="Send message">'+msgIcon('send')+'</button>'+
          '<button type="button" class="vq-msg-voice" data-vqmsg="'+(recording?'stop-record':'record')+'" aria-label="'+(recording?'Stop voice recording':'Record voice message')+'">'+(recording?'■':'🎙')+'</button>'+
          '<input id="vq-msg-file" type="file" accept="image/*,video/*,audio/*,*/*" hidden>'+
        '</div>')+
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
      if(editingMessageId){
        const editingId=editingMessageId;
        const q=await c.sb.from('messages').update({body}).eq('id',editingId).eq('sender_id',c.cloudUser.id).select().single();
        if(q.error)throw q.error;
        const at=thread.findIndex(m=>m.id===editingId);if(at>=0)thread[at]=q.data;
        editingMessageId=null;input.value='';paintThread();showError('Message updated.');return;
      }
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
    const old=$('.vq-msg-reaction-picker');if(old){old.remove();if(old.dataset.id===id)return;}
    const line=document.querySelector('[data-message-id="'+CSS.escape(id)+'"]');if(!line)return;
    const picker=document.createElement('div');picker.className='vq-msg-reaction-picker';picker.dataset.id=id;
    picker.innerHTML=EMOJIS.map(e=>'<button type="button" data-vqmsg="react" data-id="'+esc(id)+'" data-emoji="'+esc(e)+'" aria-label="React '+esc(e)+'">'+e+'</button>').join('');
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
      .on('postgres_changes',{event:'*',schema:'public',table:'group_events',filter:'conversation_id=eq.'+id},()=>scheduleGroupDetailsRefresh())
      .on('postgres_changes',{event:'*',schema:'public',table:'group_invite_requests',filter:'conversation_id=eq.'+id},()=>scheduleGroupDetailsRefresh())
      .on('postgres_changes',{event:'*',schema:'public',table:'group_invites',filter:'conversation_id=eq.'+id},()=>scheduleGroupDetailsRefresh())
      .on('postgres_changes',{event:'*',schema:'public',table:'conversation_members',filter:'conversation_id=eq.'+id},()=>scheduleGroupDetailsRefresh())
      .on('postgres_changes',{event:'*',schema:'public',table:'conversations',filter:'id=eq.'+id},()=>scheduleGroupDetailsRefresh())
      .subscribe();
    loadPeerLastActive(activePeer&&activePeer.id).catch(()=>{});
    clearInterval(presenceRefreshTimer);presenceRefreshTimer=setInterval(()=>{if(activePeer)loadPeerLastActive(activePeer.id).catch(()=>{});},45000);
  }
  function scheduleThreadRefresh(){clearTimeout(refreshTimer);refreshTimer=setTimeout(()=>{if(activeConversation&&activePeer&&!loadingThread)loadThread(activeConversation,activePeer.id);},300);}
  function scheduleGroupDetailsRefresh(){
    clearTimeout(groupDetailsRefreshTimer);
    groupDetailsRefreshTimer=setTimeout(()=>{
      const root=$('#vq-message-root');
      if(groupDetails&&root&&root.querySelector('#vq-g-title'))openGroupDetails();
      else scheduleThreadRefresh();
    },350);
  }
  function stopSubscription(){const c=ctx();broadcastPresence('idle');if(realtimeChannel&&c&&c.sb)c.sb.removeChannel(realtimeChannel);realtimeChannel=null;activeConversation=null;activePeer=null;thread=[];remotePresenceStatus='idle';lastActiveAt=null;clearTimeout(remotePresenceTimer);clearTimeout(typingTimer);clearInterval(presenceRefreshTimer);clearInterval(presenceHeartbeatTimer);presenceHeartbeatTimer=null;}

  async function loadMessagePrivacy(){
    const c=api();
    const q=await c.sb.from('profiles').select('message_visibility,group_invite_visibility').eq('id',c.cloudUser.id).maybeSingle();
    if(q.error)throw q.error;
    messagePrivacy=q.data&&q.data.message_visibility==='Followers'?'Followers':'Everyone';groupRestriction=q.data&&['allow','require_approval','block'].includes(q.data.group_invite_visibility)?q.data.group_invite_visibility:'require_approval';
  }
  function paintMessageSettings(){
    const root=$('#vq-message-root');if(!root)return;
    root.innerHTML='<section class="vq-msg-settings-page">'+
      '<header class="vq-msg-settings-head"><button class="vq-msg-settings-back" type="button" data-vqmsg="settings-back" aria-label="Back">'+msgIcon('back',21)+'</button><h1>Messages and calls</h1></header>'+
      '<section class="vq-msg-settings-card"><h2>Who can message you</h2><p>People you follow can always message you. Choose what happens when someone else tries to reach you.</p>'+
      '<label class="vq-msg-choice"><input type="radio" name="vq-message-privacy" data-vqmsg="privacy-choice" data-value="Everyone" '+(messagePrivacy==='Everyone'?'checked':'')+'><span>Message requests<small>People you don’t follow can send a request. You decide whether to accept it.</small></span></label>'+
      '<label class="vq-msg-choice"><input type="radio" name="vq-message-privacy" data-vqmsg="privacy-choice" data-value="Followers" '+(messagePrivacy==='Followers'?'checked':'')+'><span>Block message requests<small>People you don’t follow can’t send you a message request.</small></span></label>'+
      '<div id="vq-msg-settings-error" class="vq-msg-settings-error" role="alert"></div></section>'+
      '<section class="vq-msg-settings-card"><h2>Start a group</h2><p>Choose people and invite them into a group conversation.</p><button type="button" class="vq-msg-settings-primary" data-vqmsg="start-group">Start a group</button></section>'+
      '<section class="vq-msg-settings-card"><h2>Group restrictions</h2><p>Choose how other people can add you to their group conversations.</p>'+
      '<label class="vq-msg-choice"><input type="radio" name="vq-group-restriction" data-vqmsg="group-restriction" data-value="allow" '+(groupRestriction==='allow'?'checked':'')+'><span>Allow invitations<small>People can add you directly to their groups.</small></span></label>'+
      '<label class="vq-msg-choice"><input type="radio" name="vq-group-restriction" data-vqmsg="group-restriction" data-value="require_approval" '+(groupRestriction==='require_approval'?'checked':'')+'><span>Require approval<small>You receive an invitation and choose whether to join.</small></span></label>'+
      '<label class="vq-msg-choice"><input type="radio" name="vq-group-restriction" data-vqmsg="group-restriction" data-value="block" '+(groupRestriction==='block'?'checked':'')+'><span>Block invitations<small>People cannot add or invite you to groups.</small></span></label>'+
      '<div id="vq-group-settings-error" class="vq-msg-settings-error" role="alert"></div></section></section>';
  }
  async function saveMessagePrivacy(next){
    const c=api(),old=messagePrivacy;messagePrivacy=next;paintMessageSettings();
    const q=await c.sb.from('profiles').update({message_visibility:next,updated_at:new Date().toISOString()}).eq('id',c.cloudUser.id);
    if(q.error){messagePrivacy=old;paintMessageSettings();const e=$('#vq-msg-settings-error');if(e)e.textContent='Could not save this setting. Your previous choice has been restored.';return;}
    const e=$('#vq-msg-settings-error');if(e)e.textContent='Saved';
  }
  async function saveGroupRestriction(next){
    const c=api(),old=groupRestriction;groupRestriction=next;paintMessageSettings();
    const q=await c.sb.from('profiles').update({group_invite_visibility:next,updated_at:new Date().toISOString()}).eq('id',c.cloudUser.id);
    if(q.error){groupRestriction=old;paintMessageSettings();const e=$('#vq-group-settings-error');if(e)e.textContent='Could not save this setting. Your previous choice has been restored.';return;}
    const e=$('#vq-group-settings-error');if(e)e.textContent='Saved';
  }
  async function loadGroupPeople(){
    try{
      const c=api();groupSelected.clear();groupSearch='';
      const p=await c.sb.from('profiles').select('id,username,display_name,avatar_path').neq('id',c.cloudUser.id).order('username').limit(500);
      if(p.error)throw p.error;
      const blocks=await c.sb.from('user_blocks').select('blocker_id,blocked_id').or('blocker_id.eq.'+c.cloudUser.id+',blocked_id.eq.'+c.cloudUser.id);
      if(blocks.error)throw blocks.error;
      const blocked=new Set((blocks.data||[]).map(x=>x.blocker_id===c.cloudUser.id?x.blocked_id:x.blocker_id));
      groupPeople=(p.data||[]).filter(x=>!blocked.has(x.id)).map(mapProfile);
    }catch(err){groupPeople=[];}
  }
  function paintGroupPicker(){
    const root=$('#vq-message-root');if(!root)return;
    document.body.classList.add('vq-msg-group-create-open');
    const q=groupSearch.trim().toLowerCase();
    const list=groupPeople.filter(p=>(String(p.display_name||'')+' '+String(p.username||'')).toLowerCase().includes(q));
    const selected=groupPeople.filter(p=>groupSelected.has(p.id));
    const head='<header class="vq-group-create-head"><button class="vq-group-create-back" type="button" data-vqmsg="group-back" aria-label="Back">'+msgIcon('back',21)+'</button><div><h1>'+(groupCreateStep===1?'New group':'Group details')+'</h1><p>'+(groupCreateStep===1?'Choose people to add':'Finish setting up your group')+'</p></div></header>';
    if(groupCreateStep===1){
      root.innerHTML='<section class="vq-msg-group-create-page">'+head+
        '<div class="vq-group-selected-strip" aria-label="Selected people">'+(selected.length?selected.map(p=>'<div class="vq-group-selected-person">'+avatar(p,48)+'<span>@'+esc(p.username)+'</span></div>').join(''):'<span class="vq-group-selected-empty">Selected people will appear here</span>')+'</div>'+
        '<div class="vq-group-picker-search"><span aria-hidden="true">⌕</span><input id="vq-msg-group-search" type="search" placeholder="Search people" value="'+esc(groupSearch)+'" autocomplete="off" aria-label="Search people"></div>'+
        '<div class="vq-group-people-grid">'+(list.length?list.map(p=>'<button type="button" class="vq-group-person-tile '+(groupSelected.has(p.id)?'is-selected':'')+'" data-vqmsg="group-toggle" data-peer="'+esc(p.id)+'" aria-pressed="'+(groupSelected.has(p.id)?'true':'false')+'">'+
          '<span class="vq-group-person-avatar">'+avatar(p,62)+'<span class="vq-group-check" aria-hidden="true">'+(groupSelected.has(p.id)?'✓':'')+'</span></span><b>'+esc(p.display_name||p.username)+'</b><small>@'+esc(p.username)+'</small></button>').join(''):'<p class="vq-group-no-results">No matching people found.</p>')+'</div>'+
        '<footer class="vq-group-create-footer"><span>'+selected.length+' selected</span><button type="button" data-vqmsg="group-next" '+(selected.length<1?'disabled':'')+'>Continue <span aria-hidden="true">→</span></button></footer>'+
        '<div class="vq-msg-settings-error" id="vq-msg-group-error" role="alert"></div></section>';
      const input=$('#vq-msg-group-search');if(input)input.addEventListener('input',e=>{groupSearch=e.target.value;const pos=groupSearch.length;paintGroupPicker();const n=$('#vq-msg-group-search');if(n){n.focus();n.setSelectionRange(pos,pos);}});
      return;
    }
    const photoPreview=groupDraftPhotoUrl?'<img src="'+esc(groupDraftPhotoUrl)+'" alt="Group picture preview">':'<span class="vq-group-photo-placeholder" aria-hidden="true">＋</span>';
    root.innerHTML='<section class="vq-msg-group-create-page">'+head+
      '<div class="vq-group-details-content"><label class="vq-group-photo-picker" for="vq-msg-group-photo-draft">'+photoPreview+'<span> Add group picture <small>Optional</small></span></label>'+
      '<input id="vq-msg-group-photo-draft" type="file" accept="image/png,image/jpeg,image/webp" hidden>'+
      '<label class="vq-group-name-field" for="vq-msg-group-title">Group name <span>*</span><input id="vq-msg-group-title" maxlength="60" required placeholder="Enter group name" value="'+esc(groupDraftTitle)+'"></label>'+
      '<p class="vq-group-members-summary">'+selected.length+' '+(selected.length===1?'person':'people')+' selected</p></div>'+
      '<footer class="vq-group-create-footer"><button class="vq-group-create-secondary" type="button" data-vqmsg="group-prev">Back</button><button type="button" data-vqmsg="group-create" '+(!groupDraftTitle.trim()?'disabled':'')+'>Create group</button></footer>'+
      '<div class="vq-msg-settings-error" id="vq-msg-group-error" role="alert"></div></section>';
    const title=$('#vq-msg-group-title');if(title)title.addEventListener('input',()=>{groupDraftTitle=title.value;const b=$('[data-vqmsg="group-create"]');if(b)b.disabled=!groupDraftTitle.trim();});
  }
  async function createMessageGroup(){
    const c=api(),ids=[...groupSelected],title=groupDraftTitle.trim();
    if(!ids.length){groupCreateStep=1;paintGroupPicker();return;}
    if(!title){const e=$('#vq-msg-group-error');if(e)e.textContent='Enter a group name to continue.';return;}
    const button=$('[data-vqmsg="group-create"]');if(button){button.disabled=true;button.textContent='Creating group…';}
    try{
      const q=await c.sb.rpc('create_message_group',{p_member_ids:ids,p_title:title,p_description:null});
      if(q.error)throw q.error;
      const groupId=q.data;
      let postCreateNotice='';
      const patch={};
      if(groupDraftPhoto){
        try{
          const ext=(groupDraftPhoto.name.split('.').pop()||'jpg').toLowerCase().replace(/[^a-z0-9]/g,'');
          const photoPath=groupId+'/'+crypto.randomUUID()+'.'+ext;
          const up=await c.sb.storage.from('vantoqe-group-media').upload(photoPath,groupDraftPhoto,{contentType:groupDraftPhoto.type,upsert:false});
          if(up.error)throw up.error;
          patch.photo_path=photoPath;
        }catch(photoError){postCreateNotice='Group created. The photo could not be uploaded; you can add it from Group details.';}
      }
      if(Object.keys(patch).length){
        const saved=await c.sb.rpc('group_update_settings',{p_group:groupId,p_patch:patch});
        if(saved.error)postCreateNotice=postCreateNotice||'Group created, but some details could not be saved. You can update them in Group details.';
      }
      groupDraftPhoto=null;if(groupDraftPhotoUrl)URL.revokeObjectURL(groupDraftPhotoUrl);groupDraftPhotoUrl=null;groupDraftRules='';groupDraftTitle='';groupDraftDescription='';groupCreateStep=1;document.body.classList.remove('vq-msg-group-create-open');
      inboxLoadedFor=null;await loadInbox(true);
      const group=inbox.find(x=>x.conversation_id===groupId)||{id:groupId,conversation_id:groupId,is_group:true,title:title,username:title,display_name:title,avatar_url:null};
      activePeer=group;activeConversation=groupId;thread=[];replyTo=null;
      c.go({name:'conversation',id:groupId,peerId:groupId},true);
      subscribeConversation(groupId);await loadThread(groupId,groupId);
      if(postCreateNotice)showError(postCreateNotice);
    }catch(err){
      paintGroupPicker();const e=$('#vq-msg-group-error');
      if(e)e.textContent=window.vantoqeExplainError?window.vantoqeExplainError(err,'The group could not be created. Please try again.'):'The group could not be created. Please try again.';
    }
  }


  async function loadGroupDetails(){
    const c=api(),gid=activeConversation;
    const [g,m,r,inv,e,media,me,blocks]=await Promise.all([
      c.sb.from('conversations').select('id,title,description,photo_path,rules,allow_member_messages,allow_member_add_people,allow_member_edit_details,invite_link_enabled,invite_link_token,invite_link_admin_approval,group_calls_enabled,is_ended,ended_at').eq('id',gid).single(),
      c.sb.from('conversation_members').select('conversation_id,user_id,joined_at,role,notifications,read_receipts_enabled,muted_until,removed_at').eq('conversation_id',gid).is('removed_at',null).order('joined_at'),
      c.sb.from('group_invite_requests').select('id,requester_id,created_at,status').eq('conversation_id',gid).eq('status','pending').order('created_at'),
      c.sb.from('group_invites').select('id,invitee_id,inviter_id,created_at,status').eq('conversation_id',gid).eq('status','pending').order('created_at',{ascending:false}),
      c.sb.from('group_events').select('id,actor_id,event_type,target_user_id,details,created_at').eq('conversation_id',gid).order('created_at',{ascending:false}).limit(40),
      c.sb.from('messages').select('id,body,message_type,attachment_path,created_at,sender_id').eq('conversation_id',gid).not('attachment_path','is',null).order('created_at',{ascending:false}).limit(60),
      c.sb.from('conversation_members').select('notifications,read_receipts_enabled,muted_until,role').eq('conversation_id',gid).eq('user_id',c.cloudUser.id).maybeSingle(),
      c.sb.from('user_blocks').select('blocker_id,blocked_id').or('blocker_id.eq.'+c.cloudUser.id+',blocked_id.eq.'+c.cloudUser.id)
    ]);
    for(const x of [g,m,r,inv,e,media,me,blocks])if(x.error)throw x.error;
    const ids=[...new Set([...(m.data||[]).map(x=>x.user_id),...(r.data||[]).map(x=>x.requester_id),...(inv.data||[]).flatMap(x=>[x.invitee_id,x.inviter_id]),...(e.data||[]).map(x=>x.actor_id).filter(Boolean),...(e.data||[]).map(x=>x.target_user_id).filter(Boolean)])];
    const p=ids.length?await c.sb.from('profiles').select('id,username,display_name,avatar_path').in('id',ids):{data:[],error:null};
    if(p.error)throw p.error;
    if(g.data.photo_path){const photo=await c.sb.storage.from('vantoqe-group-media').createSignedUrl(g.data.photo_path,3600);if(!photo.error&&photo.data&&photo.data.signedUrl){g.data.photo_url=photo.data.signedUrl;if(activePeer)activePeer.avatar_url=photo.data.signedUrl;}}
    const profiles=new Map((p.data||[]).map(x=>[x.id,mapProfile(x)]));
    groupDetails=Object.assign({},g.data,{my_membership:me.data||{},my_role:(me.data&&me.data.role)||'member'});if(activePeer){activePeer.is_ended=!!g.data.is_ended;activePeer.group_calls_enabled=!!g.data.group_calls_enabled;activePeer.display_name=g.data.title||activePeer.display_name;}
    groupDetailMembers=(m.data||[]).map(x=>Object.assign({},x,{profile:profiles.get(x.user_id)||{username:'creator'}}));
    groupDetailRequests=(r.data||[]).map(x=>Object.assign({},x,{profile:profiles.get(x.requester_id)||{username:'creator'}}));
    groupDetailInvites=(inv.data||[]).map(x=>Object.assign({},x,{profile:profiles.get(x.invitee_id)||{username:'creator'}}));
    groupDetailEvents=(e.data||[]).map(x=>Object.assign({},x,{actor:profiles.get(x.actor_id),target:profiles.get(x.target_user_id)}));
    const mediaPaths=[...new Set((media.data||[]).map(x=>x.attachment_path).filter(Boolean))];const signedShared=mediaPaths.length?await c.sb.storage.from('vantoqe-messages').createSignedUrls(mediaPaths,3600):{data:[],error:null};const sharedUrls=new Map((signedShared.data||[]).map(x=>[x.path,x.signedUrl]));groupSharedMedia=(media.data||[]).map(x=>Object.assign({},x,{signed_url:sharedUrls.get(x.attachment_path)}));const blockIds=new Set((blocks.data||[]).flatMap(x=>[x.blocker_id,x.blocked_id]));groupBlockedPeers=groupDetailMembers.filter(x=>blockIds.has(x.user_id)&&x.user_id!==c.cloudUser.id);
  }
  async function paintGroupAddPicker(){
    groupAddMode=true;
    await loadGroupPeople();
    const root=$('#vq-message-root');if(!root)return;
    const q=groupSearch.trim().toLowerCase(),list=groupPeople.filter(p=>(String(p.display_name||'')+' '+String(p.username||'')).toLowerCase().includes(q));
    root.innerHTML='<section class="vq-msg-settings-page"><header class="vq-msg-settings-head"><button class="vq-msg-settings-back" type="button" data-vqmsg="group-add-back">←</button><h1>Add people</h1></header><section class="vq-msg-settings-card"><input class="vq-msg-settings-search" id="vq-msg-group-search" type="search" placeholder="Search people" value="'+esc(groupSearch)+'"><div>'+(list.length?list.map(p=>'<label class="vq-msg-group-person">'+avatar(p,42)+'<span><b>'+esc(p.display_name||p.username)+'</b><small>@'+esc(p.username)+'</small></span><input type="checkbox" data-vqmsg="group-toggle" data-peer="'+esc(p.id)+'"></label>').join(''):'<p>No matching people.</p>')+'</div><div id="vq-msg-group-error" class="vq-msg-settings-error"></div><button class="vq-msg-settings-primary" data-vqmsg="group-add-members" '+(groupSelected.size?'':'disabled')+'>Add selected people</button></section></section>';
    const input=$('#vq-msg-group-search');if(input)input.addEventListener('input',e=>{groupSearch=e.target.value;paintGroupAddPicker();});
  }
  function paintGroupDetails(){
    const root=$('#vq-message-root');if(!root||!groupDetails)return;
    const g=groupDetails,owner=g.my_role==='owner',admin=owner,canEditDetails=owner||!!g.allow_member_edit_details,canAddPeople=owner||!!g.allow_member_add_people;
    const me=ctx()&&ctx().cloudUser;
    if(!style.dataset.vqGroupDetailsLayout){
      style.dataset.vqGroupDetailsLayout='true';
      style.textContent+='.vq-msg-story-replies{position:absolute;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));max-height:30%;overflow:auto;background:#2A2142dd;color:#fff;border-radius:14px;padding:8px 12px;z-index:4}.vq-msg-story-replies p{font-size:13px;margin:6px 0;line-height:1.4}';
      style.textContent+='.vq-msg-story-actions{position:absolute;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom));display:flex;gap:8px;align-items:center;z-index:4}.vq-msg-story-actions>button,.vq-msg-story-actions form button{border:0;border-radius:20px;background:#E0503A;color:#fff;padding:11px 14px;font-weight:700}.vq-msg-story-actions form{display:flex;flex:1;gap:6px;min-width:0}.vq-msg-story-actions input{flex:1;min-width:0;border:1px solid #ffffff88;border-radius:22px;background:#2A2142;color:#fff;padding:10px 13px}.vq-msg-story-actions input::placeholder{color:#eee}';
      style.textContent+='.vq-group-detail-page{height:100%;min-height:0;max-height:100%;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-y;padding:0 16px calc(30px + env(safe-area-inset-bottom));background:#F8F5F0;color:#2A2142}.vq-group-detail-topbar{height:58px;display:flex;align-items:center;gap:12px;position:sticky;top:0;z-index:5;background:#F8F5F0;border-bottom:1px solid #E7DED5}.vq-group-detail-topbar button{width:42px;height:42px;border:0;border-radius:12px;background:#EFE8E1;color:#2A2142;font-size:23px}.vq-group-detail-topbar strong{font-size:17px;font-weight:700;color:#2A2142}.vq-group-detail-hero{display:flex;flex-direction:column;align-items:center;text-align:center;padding:22px 8px 20px;gap:8px;background:#F8F5F0}.vq-group-detail-avatar{width:92px;height:92px;margin:0;position:relative;border:3px solid #fff;border-radius:50%;object-fit:cover;background:#E9DFD5;display:grid;place-items:center;color:#2A2142;font-size:36px;box-shadow:0 2px 8px #2A21421a}.vq-group-detail-hero h2{font-size:24px;line-height:1.2;margin:4px 0 0;color:#2A2142}.vq-group-detail-hero p{font-size:13px;color:#756B7A;margin:0;max-width:440px}.vq-group-detail-status{display:inline-flex;padding:5px 10px;border-radius:20px;background:#FCE9E4;color:#C84D3C;font-size:11px;font-weight:700}.vq-group-detail-actions{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin:0 0 18px}.vq-group-detail-actions button,.vq-group-detail-actions a{min-width:0;min-height:66px;border:1px solid #E7DED5;border-radius:14px;background:#fff;color:#2A2142;text-decoration:none;display:flex;flex-direction:column;gap:6px;align-items:center;justify-content:center;font-size:12px;font-weight:700}.vq-group-detail-action-icon{font-size:20px;color:#E0503A}.vq-group-detail-section{background:#fff;border:1px solid #E7DED5;border-radius:15px;padding:16px;margin:0 0 12px;box-shadow:0 2px 8px #2A21420a}.vq-group-detail-section>h3{font-size:15px;color:#2A2142;margin:0 0 12px}.vq-group-detail-section>p{font-size:13px;line-height:1.5;color:#756B7A}.vq-group-detail-members{display:flex;flex-direction:column;gap:4px}.vq-group-detail-member{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid #EEE7E0;min-width:0}.vq-group-detail-member:last-child{border-bottom:0}.vq-group-detail-member>span:nth-child(2){flex:1;min-width:0}.vq-group-detail-member b,.vq-group-detail-member small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vq-group-detail-member b{font-size:13px;color:#2A2142}.vq-group-detail-member small{font-size:11px;color:#756B7A;margin-top:3px}.vq-group-detail-member button{border:1px solid #E8B9AE;border-radius:9px;background:#FCE9E4;color:#A83E32;padding:8px;font-size:11px;font-weight:700}.vq-group-detail-member-strip{display:flex;gap:17px;overflow-x:auto;padding:4px 0 8px;scrollbar-width:none}.vq-group-detail-member-strip::-webkit-scrollbar{display:none}.vq-group-detail-member-chip{flex:0 0 66px;display:flex;flex-direction:column;align-items:center;gap:5px;text-align:center;color:#2A2142;font-size:11px}.vq-group-detail-member-chip .vq-msg-avatar{width:58px!important;height:58px!important;border:2px solid #F2B544}.vq-group-detail-member-chip b{max-width:66px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11px}.vq-group-detail-member-chip small{color:#C65A46;font-size:10px}.vq-group-detail-link{display:flex;align-items:center;gap:12px;min-height:56px;border-top:1px solid #EEE7E0;color:#2A2142;text-decoration:none;font-size:14px;font-weight:600}.vq-group-detail-link:first-of-type{border-top:0}.vq-group-detail-link>span:first-child{width:30px;text-align:center;color:#E0503A;font-size:19px}.vq-group-detail-link>span:nth-child(2){flex:1}.vq-group-detail-link small{display:block;color:#756B7A;font-size:11px;font-weight:400;margin-top:3px}.vq-group-detail-link>span:last-child{color:#A69AA6;font-size:20px}.vq-group-detail-section details{border-top:1px solid #EEE7E0;padding:12px 0}.vq-group-detail-section details:first-of-type{border-top:0;padding-top:0}.vq-group-detail-section summary{font-size:14px;font-weight:700;color:#2A2142;cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;min-height:32px}.vq-group-detail-section summary:after{content:\'＋\';color:#E0503A}.vq-group-detail-section details[open] summary:after{content:\'−\'}.vq-group-detail-danger{color:#C43D32!important}.vq-group-detail-section .vq-msg-settings-primary{margin-top:10px;background:#E0503A;color:#fff;border:0;border-radius:10px}.vq-group-detail-section .vq-msg-choice{margin-top:10px;color:#2A2142}.vq-group-detail-section .vq-msg-choice small{color:#756B7A}.vq-group-detail-empty{font-size:13px;color:#756B7A}.vq-group-detail-error{margin:8px 0;color:#C43D32;font-size:13px}.vq-group-role-panel{border:1px solid #E7DED5;background:#FFF8F1;border-radius:15px;padding:15px;margin:0 0 12px}.vq-group-role-panel h3{margin:0 0 4px;color:#2A2142;font-size:16px}.vq-group-role-panel p{margin:0 0 10px;color:#756B7A;font-size:12px}.vq-group-role-action{display:flex;align-items:center;gap:12px;width:100%;min-height:54px;padding:9px 4px;border:0;border-top:1px solid #EEE7E0;background:transparent;color:#2A2142;text-align:left;font:600 14px inherit}.vq-group-role-action span:first-child{font-size:21px;width:32px;text-align:center;color:#E0503A}.vq-group-role-action span:nth-child(2){flex:1}.vq-group-role-action small{display:block;color:#756B7A;font-size:11px;font-weight:400;margin-top:3px}.vq-group-role-action span:last-child{font-size:20px}.vq-group-role-action.danger{color:#C43D32}.vq-group-detail-seeall{border:0;background:transparent;color:#E0503A;font-size:13px;font-weight:700;padding:4px}.vq-group-detail-section .vq-msg-settings-primary:disabled{opacity:.4}.vq-group-detail-section input,.vq-group-detail-section textarea,.vq-group-detail-section select{max-width:100%;box-sizing:border-box;background:#fff;color:#2A2142;border:1px solid #D9CEC4;border-radius:10px;padding:10px}.vq-group-detail-section code{color:#A84335;overflow-wrap:anywhere}@media(max-width:380px){.vq-group-detail-actions{gap:6px}.vq-group-detail-actions button,.vq-group-detail-actions a{font-size:10px}}';
    }
    const options=(name,val,yes,no,disabled=false)=>'<label class="vq-msg-choice"><input type="checkbox" data-vqmsg="group-setting" data-key="'+name+'" '+(val?'checked':'')+(disabled?' disabled':'')+'><span>'+yes+'<small>'+no+'</small></span></label>';
    const groupPhoto=g.photo_url?'<img class="vq-group-detail-avatar" src="'+esc(g.photo_url)+'" alt="Group picture">':'<div class="vq-group-detail-avatar" aria-label="Group picture">V</div>';
    const memberRows=groupDetailMembers.map(x=>'<div class="vq-group-detail-member">'+avatar(x.profile,42)+'<span><b>'+esc(x.profile.display_name||x.profile.username)+'</b><small>@'+esc(x.profile.username)+' · '+esc(x.role)+'</small></span>'+(owner&&x.user_id!==me.id?'<button data-vqmsg="member-role" data-peer="'+x.user_id+'" data-role="'+(x.role==='admin'?'member':'admin')+'">'+(x.role==='admin'?'Remove admin':'Make admin')+'</button>':'')+(admin&&x.user_id!==me.id&&x.role!=='owner'?'<button data-vqmsg="remove-member" data-peer="'+x.user_id+'">Remove</button>':'')+(owner&&x.user_id!==me.id?'<button data-vqmsg="transfer-owner" data-peer="'+x.user_id+'">Transfer</button>':'')+'</div>').join('');
    const previewMembers=groupDetailMembers.slice(0,4).map(x=>'<div class="vq-group-detail-member-chip">'+avatar(x.profile,58)+'<b>'+esc(x.profile.display_name||x.profile.username)+'</b><small>'+(x.user_id===me.id?'You':esc(x.role==='owner'?'Owner':x.role==='admin'?'Admin':''))+'</small></div>').join('');
    const muted=g.my_membership.muted_until&&new Date(g.my_membership.muted_until)>new Date();
    const rolePanel=owner?
      '<section class="vq-group-role-panel"><h3>♛ Group Owner Controls</h3><p>You are the owner of this group.</p><button class="vq-group-role-action" data-vqmsg="group-manage-members"><span>♧</span><span>Manage Members<small>Add or remove members and appoint admins</small></span><span>›</span></button><button class="vq-group-role-action" data-vqmsg="group-transfer-picker"><span>♙</span><span>Transfer Ownership<small>Choose another group member as owner</small></span><span>›</span></button><button class="vq-group-role-action danger" data-vqmsg="end-group"><span>⊘</span><span>End Group<small>Close this group for everyone</small></span><span>›</span></button></section>':
      admin?
      '' :
      '<section class="vq-group-role-panel"><h3>♙ Your Group Options</h3><p>Manage how you experience this group.</p><button class="vq-group-role-action" data-vqmsg="toggle-group-mute"><span>♩</span><span>'+(muted?'Unmute Notifications':'Mute Notifications')+'<small>Control alerts from this group</small></span><span>›</span></button><button class="vq-group-role-action danger" data-vqmsg="leave-group" '+(g.is_ended?'disabled':'')+'><span>⇥</span><span>Leave Group<small>Leave this group conversation</small></span><span>›</span></button><button class="vq-group-role-action danger" data-vqmsg="report-group"><span>⚑</span><span>Report Group<small>Tell us about a concern</small></span><span>›</span></button></section>';
    root.innerHTML='<section class="vq-group-detail-page"><header class="vq-group-detail-topbar"><button type="button" data-vqmsg="group-details-back" aria-label="Back to conversation">←</button><strong>Group Details</strong></header>'+
      '<section class="vq-group-detail-hero">'+groupPhoto+'<h2>'+esc(g.title||'Group')+'</h2><p>'+groupDetailMembers.length+' members · '+(g.is_ended?'Group ended':'Group')+'</p>'+(g.description?'<p>'+esc(g.description)+'</p>':'')+'<span class="vq-group-detail-status">'+(g.is_ended?'Ended':owner?'Owner':admin?'Admin':'Member')+'</span></section>'+
      '<div class="vq-group-detail-actions"><button type="button" data-vqmsg="toggle-group-mute"><span class="vq-group-detail-action-icon">♩</span>'+(muted?'Unmute':'Mute')+'</button><a href="#vq-group-shared-media"><span class="vq-group-detail-action-icon">▧</span>Media</a><button type="button" data-vqmsg="copy-group-link" '+(!g.invite_link_enabled||!g.invite_link_token?'disabled':'')+'><span class="vq-group-detail-action-icon">↗</span>Invite</button><a href="#vq-group-settings"><span class="vq-group-detail-action-icon">⚙</span>Settings</a></div>'+
      '<section class="vq-group-detail-section"><h3>Members · '+groupDetailMembers.length+' <button type="button" class="vq-group-detail-seeall" data-vqmsg="group-manage-members">See all ›</button></h3><div class="vq-group-detail-member-strip">'+(previewMembers||'<p class="vq-group-detail-empty">No members yet.</p>')+'</div>'+(g.is_ended||!canAddPeople?'':'<button type="button" class="vq-msg-settings-primary" data-vqmsg="add-group-people">Add people</button>')+'</section>'+
      rolePanel+
      '<section class="vq-group-detail-section" id="vq-group-members"><h3>Member list and roles</h3><details><summary>View all members · '+groupDetailMembers.length+'</summary><div class="vq-group-detail-members">'+(memberRows||'<p class="vq-group-detail-empty">No members to show.</p>')+'</div></details></section>'+
      (owner?'<section class="vq-group-detail-section" id="vq-group-requests"><h3>Requests and invitations</h3><details><summary>Pending invitations · '+groupDetailInvites.length+'</summary>'+(groupDetailInvites.length?groupDetailInvites.map(x=>'<div class="vq-msg-group-person">'+avatar(x.profile,40)+'<span><b>@'+esc(x.profile.username)+'</b><small>Invited '+esc(time(x.created_at))+'</small></span></div>').join(''):'<p class="vq-group-detail-empty">No pending invitations.</p>')+'</details><details><summary>Join requests · '+groupDetailRequests.length+'</summary>'+(groupDetailRequests.length?groupDetailRequests.map(x=>'<div class="vq-msg-group-person">'+avatar(x.profile,40)+'<span><b>@'+esc(x.profile.username)+'</b></span><button data-vqmsg="review-group-request" data-id="'+x.id+'" data-accept="true">Approve</button><button data-vqmsg="review-group-request" data-id="'+x.id+'" data-accept="false">Decline</button></div>').join(''):'<p class="vq-group-detail-empty">No pending requests.</p>')+'</details></section>':'')+
      (groupBlockedPeers.length?'<section class="vq-group-detail-section"><h3>Shared group safety</h3><p>You have an account block involving '+groupBlockedPeers.length+' member(s) in this shared group. Blocking does not remove either person from the group. You can leave the group if you do not want to remain in this shared space.</p></section>':'')+
      '<section class="vq-group-detail-section" id="vq-group-settings"><h3>Group Settings</h3><a class="vq-group-detail-link" href="#vq-group-edit"><span>✎</span><span>Edit group details<small>Group name, picture, description and rules</small></span><span>›</span></a><a class="vq-group-detail-link" href="#vq-group-permissions"><span>⚙</span><span>Permissions<small>Who can message, add people and edit details</small></span><span>›</span></a><a class="vq-group-detail-link" href="#vq-group-shared-media"><span>▧</span><span>Shared media<small>Photos, videos and files</small></span><span>›</span></a><a class="vq-group-detail-link" href="#vq-group-invite"><span>↗</span><span>Invite link<small>Share or reset your group link</small></span><span>›</span></a>'+
      '<details id="vq-group-edit"><summary>Edit group details</summary><div class="vq-msg-group-person">'+(g.photo_path?'<span>Group picture is set</span>':'<span>No group picture</span>')+'<button type="button" data-vqmsg="group-photo" '+(!owner||g.is_ended?'disabled':'')+'>Change picture</button><input id="vq-group-photo-file" type="file" accept="image/png,image/jpeg,image/webp" hidden></div><label class="vq-msg-choice"><span>Group name</span><input id="vq-g-title" maxlength="60" value="'+esc(g.title||'')+'" '+(!canEditDetails?'disabled':'')+'></label><label class="vq-msg-choice"><span>Description</span><textarea id="vq-g-description" maxlength="1000" '+(!admin&&!g.allow_member_edit_details?'disabled':'')+'>'+esc(g.description||'')+'</textarea></label><label class="vq-msg-choice"><span>Rules</span><textarea id="vq-g-rules" maxlength="3000" '+(!admin&&!g.allow_member_edit_details?'disabled':'')+'>'+esc(g.rules||'')+'</textarea></label><button class="vq-msg-settings-primary" data-vqmsg="save-group-details" '+(g.is_ended||!canEditDetails?'disabled':'')+'>Save details</button></details>'+
      (owner?'<details id="vq-group-permissions"><summary>Member permissions</summary><p>Only the group owner can change these controls.</p>'+options('allow_member_messages',g.allow_member_messages,'Members can send messages','Turn off to make the chat admin-only',!admin||g.is_ended)+options('allow_member_add_people',g.allow_member_add_people,'Members can add people','Admins can still invite members',!admin||g.is_ended)+options('allow_member_edit_details',g.allow_member_edit_details,'Members can edit group details','The owner controls this permission',!admin||g.is_ended)+options('invite_link_enabled',g.invite_link_enabled,'Invite link enabled','Turn off to disable the current link',!admin||g.is_ended)+options('invite_link_admin_approval',g.invite_link_admin_approval,'Approve link join requests','Require an admin to approve new members',!admin||g.is_ended)+options('group_calls_enabled',g.group_calls_enabled,'Group calls enabled','Allow members to start group calls',!admin||g.is_ended)+'<button class="vq-msg-settings-primary" data-vqmsg="save-group-permissions" '+(!owner||g.is_ended?'disabled':'')+'>Save permissions</button></details>':'')+
      (owner?'<details id="vq-group-invite"><summary>Invite link</summary><p>'+(g.invite_link_enabled?'Invite link is enabled.':'Invite link is disabled.')+'</p><p>Invite link token: <code>'+esc(g.invite_link_token||'Not generated')+'</code></p><button class="vq-msg-settings-primary" data-vqmsg="copy-group-link" '+(!g.invite_link_enabled||!g.invite_link_token?'disabled':'')+'>Copy invite link</button><button class="vq-msg-settings-primary" data-vqmsg="reset-group-link" '+(!owner||g.is_ended?'disabled':'')+'>Reset invite link</button></details>':'')+
      '<details><summary>Your preferences</summary><p>'+(muted?'Notifications are muted.':'Notifications are active.')+'</p><label class="vq-msg-choice"><span>Notifications</span><select id="vq-g-notifications"><option value="all" '+((g.my_membership.notifications||'all')==='all'?'selected':'')+'>All messages</option><option value="mentions" '+(g.my_membership.notifications==='mentions'?'selected':'')+'>Mentions only</option><option value="none" '+(g.my_membership.notifications==='none'?'selected':'')+'>None</option></select></label>'+options('read_receipts_enabled',g.my_membership.read_receipts_enabled!==false,'Read receipts','Let other members know when you have read messages',g.is_ended)+'<button class="vq-msg-settings-primary" data-vqmsg="save-my-group-settings">Save my preferences</button></details>'+
      '<details><summary>Safety and leaving</summary><button class="vq-msg-settings-primary" data-vqmsg="report-group">Report group</button>'+(owner&&!g.is_ended?'<button class="vq-msg-settings-primary vq-group-detail-danger" data-vqmsg="end-group">End group</button>':!owner?'<button class="vq-msg-settings-primary vq-group-detail-danger" data-vqmsg="leave-group" '+(g.is_ended?'disabled':'')+'>Leave group</button>':'')+'</details></section>'+
      '<section class="vq-group-detail-section" id="vq-group-shared-media"><h3>Shared Media</h3>'+(groupSharedMedia.length?groupSharedMedia.map(x=>x.signed_url?'<a class="vq-group-detail-link" href="'+esc(x.signed_url)+'" target="_blank" rel="noopener"><span>▧</span><span>'+esc(x.body||x.message_type)+'<small>'+esc(time(x.created_at))+'</small></span><span>↗</span></a>':'<p>'+esc(x.message_type)+' · '+esc(time(x.created_at))+'</p>').join(''):'<p class="vq-group-detail-empty">No shared media yet.</p>')+'</section>'+
      '<section class="vq-group-detail-section"><h3>Group Activity</h3><details><summary>Recent activity · '+groupDetailEvents.length+'</summary>'+(groupDetailEvents.length?groupDetailEvents.map(x=>'<p>'+esc(x.actor&&x.actor.username?'@'+x.actor.username:'A member')+' · '+esc(x.event_type.replace(/_/g,' '))+(x.target&&x.target.username?' · @'+esc(x.target.username):'')+' · '+esc(time(x.created_at))+'</p>').join(''):'<p class="vq-group-detail-empty">No activity yet.</p>')+'</details></section>'+
      (g.is_ended?'<section class="vq-group-detail-section"><p>This group has ended. Messages and calls are disabled. Its history remains available.</p></section>':'')+
      '<div id="vq-group-detail-error" class="vq-group-detail-error" role="alert"></div></section>';
  }
  async function openGroupDetails(){try{await loadGroupDetails();paintGroupDetails();}catch(err){showError('Group details could not be loaded. Please try again.');}}
  async function groupPatch(patch){const c=api(),q=await c.sb.rpc('group_update_settings',{p_group:activeConversation,p_patch:patch});if(q.error)throw q.error;await openGroupDetails();}

  function mount(route) {
    if(!route)return;
    const currentUser=ctx()&&ctx().cloudUser;
    const inviteToken=new URLSearchParams(location.search).get('group_invite');
    if(currentUser&&inviteToken&&!window.__vqGroupInviteHandled){
      window.__vqGroupInviteHandled=true;
      api().sb.rpc('group_join_by_link',{p_token:inviteToken}).then(async result=>{
        history.replaceState({},'',location.pathname);
        if(result.error)showError('This group invitation link is invalid, expired or unavailable.');
        else{inboxLoadedFor=null;await loadInbox(true);showError('Group invitation processed.');}
      }).catch(()=>showError('Could not join this group.'));
    }
    document.body.classList.toggle('vq-msg-chat-open',route.name==='conversation');
    document.body.classList.toggle('vq-msg-inbox-open',route.name==='messages');
    if(route.name!=='message-settings')document.body.classList.remove('vq-msg-group-create-open');
    if(route.name!=='messages'&&storyRefreshTimer){clearInterval(storyRefreshTimer);storyRefreshTimer=null;}
    if(!['messages','conversation','message-settings'].includes(route.name))return;
    if(route.name==='message-settings'){stopSubscription();loadMessagePrivacy().then(paintMessageSettings).catch(()=>{paintMessageSettings();const e=$('#vq-msg-settings-error');if(e)e.textContent='Your message setting could not be loaded.';});return;}
    if(route.name==='messages'){
      stopSubscription();activePeer=null;
      const c=ctx(),userId=c&&c.cloudUser&&c.cloudUser.id;
      const root=$('#vq-message-root');
      if(!root)return;
      try{
        paintInbox();
      }catch(error){
        console.error('Vantoqe messages render failed',error);
        root.innerHTML='<section class="vq-msg-inbox"><header class="vq-msg-inbox-head"><h1>Messages</h1></header><div class="vq-msg-error" role="alert">Messages could not be displayed. Please close and reopen Messages. Your conversations have not been deleted.</div><button type="button" data-vqmsg="retry" style="margin:18px;padding:12px 18px;border:0;border-radius:12px;background:#7657ae;color:#fff;font-weight:700">Try again</button></section>';
      }
      if(userId){
        storiesLoadedFor=null;
        loadStories().then(()=>{if(ctx()&&ctx().S&&ctx().S.route&&ctx().S.route.name==='messages')paintInbox();}).catch(error=>console.warn('Vantoqe message stories failed',error));
        if(!inboxLoadedFor || inboxLoadedFor!==userId || !inbox.length)loadInbox(true);
      }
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

  function rootGroupSettings(patch){document.querySelectorAll('[data-vqmsg="group-setting"]').forEach(x=>{if(x.dataset.key!=='read_receipts_enabled')patch[x.dataset.key]=!!x.checked;});}
  document.addEventListener('change',async e=>{
    if(e.target&&e.target.id==='vq-msg-group-photo-draft'){
      const file=e.target.files&&e.target.files[0];if(!file)return;
      if(file.size>5*1024*1024||!['image/png','image/jpeg','image/webp'].includes(file.type)){showError('Choose a PNG, JPG or WebP image smaller than 5 MB.');e.target.value='';return;}
      groupDraftPhoto=file;if(groupDraftPhotoUrl)URL.revokeObjectURL(groupDraftPhotoUrl);groupDraftPhotoUrl=URL.createObjectURL(file);paintGroupPicker();return;
    }
    if(e.target&&e.target.id==='vq-group-photo-file'){
      const file=e.target.files&&e.target.files[0];if(!file)return;
      if(file.size>5*1024*1024){showError('Choose a group photo smaller than 5 MB.');return;}
      try{const c=api(),ext=(file.name.split('.').pop()||'jpg').toLowerCase().replace(/[^a-z0-9]/g,'');const path=activeConversation+'/'+crypto.randomUUID()+'.'+ext;
        const up=await c.sb.storage.from('vantoqe-group-media').upload(path,file,{contentType:file.type,upsert:false});if(up.error)throw up.error;
        const saved=await c.sb.rpc('group_update_settings',{p_group:activeConversation,p_patch:{photo_path:path}});if(saved.error){await c.sb.storage.from('vantoqe-group-media').remove([path]);throw saved.error;}
        await openGroupDetails();showError('Group photo updated.');
      }catch(err){showError('Could not update the group photo.');}
    }
  });
  document.addEventListener('submit',async e=>{const form=e.target.closest('form[data-vqmsg-form="story-reply"]');if(!form)return;e.preventDefault();const c=api(),sid=form.dataset.story,body=String(new FormData(form).get('body')||'').trim();if(!body)return;const button=form.querySelector('button');if(button)button.disabled=true;const q=await c.sb.from('story_replies').insert({story_id:sid,user_id:c.cloudUser.id,body});if(q.error){if(button)button.disabled=false;showError('Your story reply could not be sent. Please try again.');return;}form.reset();showError('Story reply sent privately to the creator.');});
  document.addEventListener('click', async e => {
    const jump=e.target.closest('a[href^="#vq-group-"]');if(jump){const target=document.querySelector(jump.getAttribute('href'));if(target){e.preventDefault();if(target.tagName==='DETAILS')target.open=true;target.scrollIntoView({behavior:'smooth',block:'start'});}return;}
    const b=e.target.closest('[data-vqmsg]');if(!b)return;
    const action=b.dataset.vqmsg,id=b.dataset.id;
    if(action==='retry'){e.preventDefault();inboxLoadedFor=null;await loadInbox(true);return;}
    if(action==='open'){e.preventDefault();await openConversation(b.dataset.peer);return;}
    if(action==='my-story'){e.preventDefault();await loadStories();const mine=storyGroups.find(g=>g.user.id===(ctx()&&ctx().cloudUser&&ctx().cloudUser.id));if(mine)showStoryGroup(mine.user.id);else chooseStoryFile();return;}
    if(action==='story'){e.preventDefault();await loadStories();showStoryGroup(b.dataset.peer);return;}
    if(action==='story-react'){e.preventDefault();const c=api(),sid=b.dataset.story;const old=await c.sb.from('story_reactions').select('user_id').eq('story_id',sid).eq('user_id',c.cloudUser.id).maybeSingle();if(old.error){showError('Could not update your story reaction.');return;}const q=old.data?await c.sb.from('story_reactions').delete().eq('story_id',sid).eq('user_id',c.cloudUser.id):await c.sb.from('story_reactions').upsert({story_id:sid,user_id:c.cloudUser.id,reaction:'❤️'},{onConflict:'story_id,user_id'});if(q.error){showError('Could not update your story reaction.');return;}const g=storyGroups.find(x=>x.stories.some(st=>st.id===sid));if(g)showStoryGroup(g.user.id,g.stories.findIndex(st=>st.id===sid));return;}
    if(action==='close-story'){e.preventDefault();closeStoryViewer();return;}
    if(action==='story-viewers'){e.preventDefault();const story=storyGroups.flatMap(g=>g.stories).find(x=>x.id===id);if(story)await showMessageStoryViewers(story);return;}
    if(action==='filter'){e.preventDefault();inboxFilter=b.dataset.filter||'All';paintInbox();return;}
    if(action==='accept-group-invite'||action==='decline-group-invite'){e.preventDefault();const c=api();const r=await c.sb.rpc('respond_to_group_invite',{p_invite_id:id,p_accept:action==='accept-group-invite'});if(r.error){showError('Could not update this group invitation.');return;}groupInvites=groupInvites.filter(x=>x.id!==id);inboxLoadedFor=null;await loadInbox(true);return;}
    if(action==='accept-request'){e.preventDefault();const c=api();const q=await c.sb.rpc('accept_message_request',{p_request_id:id});if(q.error){showError('Could not accept this request.');return;}inboxLoadedFor=null;await loadInbox(true);await openConversation(b.dataset.peer);return;}
    if(action==='decline-request'){e.preventDefault();const c=api();const q=await c.sb.from('message_requests').update({status:'declined',updated_at:new Date().toISOString()}).eq('id',id).eq('recipient_id',c.cloudUser.id);if(q.error){showError('Could not delete this request.');return;}messageRequests=messageRequests.filter(x=>x.id!==id);paintInbox();return;}
    if(action==='block-request'){e.preventDefault();const c=api();if(!confirm('Block this account?'))return;const q=await c.sb.from('user_blocks').upsert({blocker_id:c.cloudUser.id,blocked_id:b.dataset.peer},{onConflict:'blocker_id,blocked_id'});if(q.error){showError('Could not block this account.');return;}const rq=messageRequests.find(x=>x.sender_id===b.dataset.peer);if(rq)await c.sb.from('message_requests').update({status:'declined'}).eq('id',rq.id);messageRequests=messageRequests.filter(x=>x.sender_id!==b.dataset.peer);paintInbox();return;}

    if(action==='new'){e.preventDefault();const c=ctx();if(c)c.go({name:'explore'},true);return;}
    if(action==='message-settings'){e.preventDefault();const c=ctx();if(c)c.go({name:'message-settings'},true);return;}
    if(action==='settings-back'){e.preventDefault();const c=ctx();if(c){const prior=c.S&&c.S.stack&&c.S.stack.length?c.S.stack.pop():{name:'messages'};c.S.route=prior;c.render();window.scrollTo(0,0);}return;}
    if(action==='privacy-choice'){e.preventDefault();await saveMessagePrivacy(b.dataset.value);return;}
    if(action==='group-restriction'){e.preventDefault();await saveGroupRestriction(b.dataset.value);return;}
    if(action==='start-group'){e.preventDefault();document.body.classList.add('vq-msg-group-create-open');groupCreateStep=1;groupDraftTitle='';groupDraftDescription='';groupDraftRules='';groupDraftPhoto=null;if(groupDraftPhotoUrl)URL.revokeObjectURL(groupDraftPhotoUrl);groupDraftPhotoUrl=null;await loadGroupPeople();paintGroupPicker();return;}
    if(action==='group-back'){e.preventDefault();if(groupCreateStep===2){groupCreateStep=1;paintGroupPicker();}else{document.body.classList.remove('vq-msg-group-create-open');groupDraftTitle='';groupDraftDescription='';groupDraftRules='';groupDraftPhoto=null;if(groupDraftPhotoUrl)URL.revokeObjectURL(groupDraftPhotoUrl);groupDraftPhotoUrl=null;paintMessageSettings();}return;}
    if(action==='group-toggle'){e.preventDefault();const uid=b.dataset.peer;if(groupSelected.has(uid))groupSelected.delete(uid);else groupSelected.add(uid);if(groupAddMode)paintGroupAddPicker();else paintGroupPicker();return;}
    if(action==='group-next'){e.preventDefault();groupCreateStep=2;paintGroupPicker();return;}
    if(action==='group-prev'){e.preventDefault();groupDraftTitle=$('#vq-msg-group-title')&&$('#vq-msg-group-title').value||groupDraftTitle;groupCreateStep=1;paintGroupPicker();return;}
    if(action==='group-create'){e.preventDefault();groupDraftTitle=$('#vq-msg-group-title')&&$('#vq-msg-group-title').value||'';await createMessageGroup();return;}
    if(action==='group-details'){e.preventDefault();await openGroupDetails();return;}
    if(action==='group-manage-members'){e.preventDefault();const el=$('#vq-group-members');if(el){el.scrollIntoView({behavior:'smooth',block:'start'});const d=el.querySelector('details');if(d)d.open=true;}return;}
    if(action==='group-pending-requests'){e.preventDefault();const el=$('#vq-group-requests');if(el){el.scrollIntoView({behavior:'smooth',block:'start'});el.querySelectorAll('details').forEach(d=>{if(d.textContent.includes('Join requests'))d.open=true;});}return;}
    if(action==='group-transfer-picker'){e.preventDefault();const el=$('#vq-group-members');if(el){el.scrollIntoView({behavior:'smooth',block:'start'});const d=el.querySelector('details');if(d)d.open=true;}return;}
    if(action==='add-group-people'){e.preventDefault();groupSelected.clear();groupSearch='';await paintGroupAddPicker();return;}
    if(action==='group-add-back'){e.preventDefault();groupAddMode=false;await openGroupDetails();return;}
    if(action==='group-add-members'){e.preventDefault();try{const q=await api().sb.rpc('group_add_members',{p_group:activeConversation,p_member_ids:[...groupSelected]});if(q.error)throw q.error;groupAddMode=false;await openGroupDetails();showError('Invitations sent.');}catch(err){showError(window.vantoqeExplainError?window.vantoqeExplainError(err,'Could not add these people to the group.'):'Could not add these people to the group.');}return;}
    if(action==='group-photo'){e.preventDefault();$('#vq-group-photo-file')&&$('#vq-group-photo-file').click();return;}
    if(action==='group-details-back'){e.preventDefault();paintThread();return;}
    if(action==='save-group-details'){e.preventDefault();try{await groupPatch({title:$('#vq-g-title').value.trim(),description:$('#vq-g-description').value,rules:$('#vq-g-rules').value});}catch(err){showError('Could not save group details.');}return;}
    if(action==='save-group-permissions'){e.preventDefault();const patch={};rootGroupSettings(patch);try{await groupPatch(patch);}catch(err){showError('Could not save group permissions.');}return;}
    if(action==='copy-group-link'){e.preventDefault();if(groupDetails&&groupDetails.invite_link_token){const url=location.origin+'/?group_invite='+encodeURIComponent(groupDetails.invite_link_token);try{await navigator.clipboard.writeText(url);showError('Invite link copied.');}catch(_){showError('Could not copy the invite link.');}}return;}
    if(action==='reset-group-link'){e.preventDefault();try{await groupPatch({reset_invite_link:true,invite_link_enabled:true});}catch(err){showError('Could not reset the invite link.');}return;}
    if(action==='member-role'){e.preventDefault();const c=api();try{const q=await c.sb.rpc('group_set_role',{p_group:activeConversation,p_user:b.dataset.peer,p_role:b.dataset.role});if(q.error)throw q.error;await openGroupDetails();}catch(err){showError('Could not update this member role.');}return;}
    if(action==='remove-member'){e.preventDefault();if(!confirm('Remove this member from the group?'))return;try{const q=await api().sb.rpc('group_remove_member',{p_group:activeConversation,p_user:b.dataset.peer});if(q.error)throw q.error;await openGroupDetails();}catch(err){showError('Could not remove this member.');}return;}
    if(action==='transfer-owner'){e.preventDefault();if(!confirm('Transfer group ownership to this member?'))return;try{const q=await api().sb.rpc('group_transfer_ownership',{p_group:activeConversation,p_user:b.dataset.peer});if(q.error)throw q.error;await openGroupDetails();}catch(err){showError('Could not transfer ownership.');}return;}
    if(action==='review-group-request'){e.preventDefault();try{const q=await api().sb.rpc('group_respond_request',{p_request_id:id,p_accept:b.dataset.accept==='true'});if(q.error)throw q.error;await openGroupDetails();}catch(err){showError('Could not review this join request.');}return;}
    if(action==='toggle-group-mute'){e.preventDefault();try{const c=api(),current=groupDetails&&groupDetails.my_membership.muted_until,muted=current&&new Date(current)>new Date(),until=muted?null:new Date(Date.now()+8*60*60*1000).toISOString();const q=await c.sb.rpc('group_update_my_preferences',{p_group:activeConversation,p_notifications:groupDetails.my_membership.notifications||'all',p_read_receipts:groupDetails.my_membership.read_receipts_enabled!==false,p_muted_until:until});if(q.error)throw q.error;await openGroupDetails();}catch(err){showError('Could not update group mute settings.');}return;}
    if(action==='save-my-group-settings'){e.preventDefault();try{const c=api(),notification=$('#vq-g-notifications').value,receipt=document.querySelector('[data-vqmsg="group-setting"][data-key="read_receipts_enabled"]').checked;const q=await c.sb.rpc('group_update_my_preferences',{p_group:activeConversation,p_notifications:notification,p_read_receipts:receipt,p_muted_until:groupDetails&&groupDetails.my_membership.muted_until||null});if(q.error)throw q.error;showError('Saved');await openGroupDetails();}catch(err){showError('Could not save your group preferences.');}return;}
    if(action==='leave-group'){e.preventDefault();if(!confirm('Leave this group? You will lose access until invited again.'))return;try{const q=await api().sb.rpc('group_leave',{p_group:activeConversation});if(q.error)throw q.error;stopSubscription();inboxLoadedFor=null;await loadInbox(true);const c=ctx();if(c)c.go({name:'messages'},false);}catch(err){showError('Could not leave this group.');}return;}
    if(action==='end-group'){e.preventDefault();if(!confirm('End this group for everyone? The chat becomes read-only and invite links stop working.'))return;try{const q=await api().sb.rpc('group_end',{p_group:activeConversation});if(q.error)throw q.error;await openGroupDetails();}catch(err){showError('Could not end this group.');}return;}
    if(action==='report-group'){e.preventDefault();const reason=prompt('Why are you reporting this group?');if(!reason)return;try{const q=await api().sb.from('group_reports').insert({conversation_id:activeConversation,reporter_id:api().cloudUser.id,reason:reason.slice(0,1000)});if(q.error)throw q.error;showError('Report submitted.');}catch(err){showError('Could not submit the report.');}return;}
    if(action==='chat-actions'){e.preventDefault();await chatActions(b.dataset.peer,false);return;}
    if(action==='chat-header-actions'){e.preventDefault();await chatActions(activePeer&&activePeer.id,true);return;}

    if(action==='back'){e.preventDefault();const c=ctx();if(c)c.go({name:'messages'},false);return;}
    if(action==='refresh'){e.preventDefault();inboxLoadedFor=null;await loadInbox(true);return;}
    if(action==='refresh-thread'){e.preventDefault();if(activeConversation&&activePeer)await loadThread(activeConversation,activePeer.id);return;}
    if(action==='send'){e.preventDefault();await sendText();return;}
    if(action==='music-toggle'){e.preventDefault();const box=b.closest('.vq-msg-music'),audio=box&&box.querySelector('audio');if(audio){if(audio.paused)audio.play().catch(()=>showError('This audio could not be played.'));else audio.pause();}return;}
    if(action==='attach'){e.preventDefault();$('#vq-msg-file')&&$('#vq-msg-file').click();return;}
    if(action==='record'){e.preventDefault();await startRecording();return;}
    if(action==='stop-record'){e.preventDefault();stopRecording();return;}
    if(action==='reaction-menu'){e.preventDefault();openMessageMenu(id);return;}
    if(action==='react'){e.preventDefault();await toggleReaction(id,b.dataset.emoji);const picker=$('.vq-msg-reaction-picker');if(picker)picker.remove();return;}
    if(action==='reply'){e.preventDefault();replyTo=id;paintThread();$('#vq-msg-input')&&$('#vq-msg-input').focus();return;}
    if(action==='cancel-reply'){e.preventDefault();replyTo=null;paintThread();return;}
    if(action==='profile'){e.preventDefault();const c=ctx();if(c&&activePeer)c.go({name:'creator',id:activePeer.username},true);return;}
    if(action==='explore'){e.preventDefault();const c=ctx();if(c)c.go({name:'explore'},true);return;}
  },true);

  let pressTimer=null,pressStartX=0,pressStartY=0,pressHeld=false;
  document.addEventListener('contextmenu',e=>{const bubble=e.target.closest('.vq-msg-bubble');if(bubble){e.preventDefault();openMessageMenu(bubble.dataset.id);}});
  document.addEventListener('pointerdown',e=>{const bubble=e.target.closest('.vq-msg-bubble');if(!bubble)return;pressHeld=false;pressStartX=e.clientX;pressStartY=e.clientY;clearTimeout(pressTimer);pressTimer=setTimeout(()=>{pressHeld=true;try{navigator.vibrate&&navigator.vibrate(20);}catch(_){}openMessageMenu(bubble.dataset.id);},450);});
  document.addEventListener('pointermove',e=>{if(Math.hypot(e.clientX-pressStartX,e.clientY-pressStartY)>10)clearTimeout(pressTimer);});
  ['pointerup','pointercancel','pointerleave'].forEach(t=>document.addEventListener(t,()=>clearTimeout(pressTimer)));
  document.addEventListener('input',e=>{if(e.target.matches('.vq-msg-music input[type="range"]')){const box=e.target.closest('.vq-msg-music'),audio=box&&box.querySelector('audio');if(audio&&audio.duration)audio.currentTime=audio.duration*(Number(e.target.value)/100);}});
  document.addEventListener('change',e=>{if(e.target.matches('.vq-msg-music input[type="range"]')){const box=e.target.closest('.vq-msg-music'),audio=box&&box.querySelector('audio');if(audio&&audio.duration)audio.currentTime=audio.duration*(Number(e.target.value)/100);}});
  document.addEventListener('timeupdate',e=>{const audio=e.target;if(!(audio instanceof HTMLAudioElement)||!audio.closest('.vq-msg-music'))return;const box=audio.closest('.vq-msg-music'),range=box.querySelector('input[type="range"]'),time=box.querySelector('small'),button=box.querySelector('button');if(range&&audio.duration)range.value=String(audio.currentTime/audio.duration*100);if(time){const n=Math.floor(audio.currentTime||0);time.textContent=Math.floor(n/60)+':'+String(n%60).padStart(2,'0');}if(button)button.textContent=audio.paused?'▶':'Ⅱ';},true);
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
