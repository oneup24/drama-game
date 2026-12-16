/* 我的短劇人生（幽默的）— 12 集短劇拍攝遊戲 */
(function(){
  'use strict';

  var STORE = "sd_drama_v2";
  var BEST = "sd_best_v2";
  var MAX_EP = 12;

  // ---------- 劇種 ----------
  var GENRES = {
    rich: {
      name: "豪門恩怨",
      blurb: "爭產、認親、巴掌。最有收視，最容易得罪人。",
      p1: "豪門大宅", p2: "集團董事會", p3: "半山婚禮",
      r1: "私生女", r2: "集團太子",
      ending: "豪門的燈一熄，你就由棋子變成執棋的人。"
    },
    school: {
      name: "校園甜寵",
      blurb: "暗戀、誤會、天台告白。口碑穩，熱度慢熱。",
      p1: "教室後排", p2: "天台", p3: "畢業舞會",
      r1: "轉學生", r2: "校隊隊長",
      ending: "鐘聲一響，操場上還有人記得你那一句台詞。"
    },
    medical: {
      name: "醫療狗血",
      blurb: "急症室、失憶、生離死別。收視起伏最大。",
      p1: "急症室", p2: "手術室外", p3: "病房",
      r1: "實習醫生", r2: "天才外科醫生",
      ending: "白袍除低之後，你終於記得自己叫咩名。"
    },
    revenge: {
      name: "懸疑復仇",
      blurb: "線索、反轉、雨夜。熱度靠話題，口碑靠邏輯。",
      p1: "舊宅", p2: "警局", p3: "雨夜巷口",
      r1: "失蹤者的妹妹", r2: "私家偵探",
      ending: "真相播出嗰晚，全城一齊失眠。"
    },
    time: {
      name: "穿越奇情",
      blurb: "王爺、宮規、現代腦。最容易爆，也最容易爛尾。",
      p1: "古代王府", p2: "宮廷夜宴", p3: "客棧",
      r1: "現代社畜", r2: "王爺",
      ending: "你由一個時代，穿去另一個時代，收視都跟住你。"
    }
  };

  // ---------- 角色 ----------
  var ROLES = {
    lead:    { name: "主角", blurb: "戲份最多，收視起點高，但觀眾對你要求最高。", rating: 44, heat: 34, rep: 44 },
    villain: { name: "反派", blurb: "熱度起點最高，口碑最難守。罵你的人也是觀眾。", rating: 38, heat: 48, rep: 28 },
    support: { name: "綠葉", blurb: "收視起點低，但口碑最容易養。爆紅靠一句台詞。", rating: 28, heat: 24, rep: 54 }
  };

  // ---------- 12 集場次 ----------
  var SCENES = [
    { id:1, title:"認錯人",
      text:"你在{p1}被誤認成{r1}。全場靜晒，等你講第一句。",
      opts:[
        { label:"低頭否認，先保住份工", tag:"隱忍", r:-1, h:1, p:3, cast:{director:1} },
        { label:"將錯就錯，演到底", tag:"狗血", r:4, h:3, p:-2, cast:{writer:-1, rival:-1} },
        { label:"即興加一句反問，全場更靜", tag:"名台詞", r:2, h:5, p:1, cast:{writer:2} }
      ] },
    { id:2, title:"身份秘密",
      text:"劇本要你在{p2}承認自己是{r2}的骨肉。對手戲嘅演員已經企定。",
      opts:[
        { label:"照本宣科，眼淚準時滴落", tag:"標準", r:3, h:2, p:2, cast:{director:2} },
        { label:"否認到底，加一場甩門", tag:"衝突", r:4, h:4, p:-3, cast:{rival:-2} },
        { label:"改一句台詞，把秘密吞返落肚", tag:"留白", r:1, h:3, p:3, cast:{writer:3} }
      ] },
    { id:3, title:"巴掌名場面",
      text:"導演要你在{p1}甩{r2}一巴掌。全組等你打完，先可以收工。",
      opts:[
        { label:"真打，一次過", tag:"狗血", r:6, h:5, p:-4, cast:{rival:-4, director:1} },
        { label:"借位，事後補一句道歉", tag:"體面", r:2, h:1, p:4, cast:{rival:2} },
        { label:"反過來被打，讓觀眾心疼", tag:"反轉", r:3, h:6, p:1, cast:{writer:1} }
      ] },
    { id:4, title:"三角關係",
      text:"編劇臨時加一個第三者。你要在{p3}選邊站，仲要即場改對白。",
      opts:[
        { label:"選有錢嗰個", tag:"現實", r:5, h:2, p:-3, cast:{rival:-1} },
        { label:"選真心嗰個", tag:"純愛", r:1, h:1, p:5, cast:{writer:2} },
        { label:"兩個都唔選，自己搞事業", tag:"清醒", r:2, h:4, p:2, cast:{director:1} }
      ] },
    { id:5, title:"街頭意外",
      text:"劇本寫你在{p2}外遇到車禍。特技組問你：要唔要真撞？",
      opts:[
        { label:"真撞，收視要緊", tag:"搏命", r:7, h:4, p:-5, cast:{director:-1} },
        { label:"只擦傷，留返條命下一集", tag:"保守", r:3, h:2, p:3, cast:{writer:2} },
        { label:"改成救人，反轉形象", tag:"洗白", r:4, h:3, p:4, cast:{assistant:2} }
      ] },
    { id:6, title:"醒來之後",
      text:"你喺{p3}醒來，所有人話你失憶。你其實記得晒。",
      opts:[
        { label:"真的演失憶，邊個都唔認得", tag:"失憶", r:5, h:3, p:-2, cast:{rival:-1} },
        { label:"裝失憶，暗中查真相", tag:"懸念", r:3, h:5, p:2, cast:{writer:2} },
        { label:"拒絕失憶，即刻攤牌", tag:"硬碰", r:2, h:4, p:1, cast:{director:-1} }
      ] },
    { id:7, title:"被陷害",
      text:"{r1}把證據塞入你櫃桶，{p2}所有人都望住你。",
      opts:[
        { label:"認咗佢，先保住劇組", tag:"忍", r:2, h:2, p:2, cast:{director:1} },
        { label:"當眾反駁，攞出錄音", tag:"反擊", r:5, h:6, p:1, cast:{rival:-3} },
        { label:"將計就計，扮被冤枉", tag:"心機", r:4, h:5, p:3, cast:{writer:2} }
      ] },
    { id:8, title:"病床告白",
      text:"醫生話你只剩三個月。劇組喺{p3}等緊你講最後一段。",
      opts:[
        { label:"喊到講唔出聲", tag:"催淚", r:4, h:2, p:2, cast:{director:1} },
        { label:"反過來安慰大家", tag:"溫柔", r:2, h:1, p:5, cast:{assistant:2} },
        { label:"拔喉就走，話要拍完先", tag:"硬淨", r:5, h:4, p:-2, cast:{writer:-1} }
      ] },
    { id:9, title:"婚禮搶人",
      text:"{r2}要結婚，對象唔係你。導演問你：衝唔衝入去？",
      opts:[
        { label:"衝入去搶婚", tag:"狗血", r:6, h:7, p:-4, cast:{rival:-2} },
        { label:"門口祝福，轉身離開", tag:"體面", r:2, h:2, p:4, cast:{writer:2} },
        { label:"送上一份大禮，順便爆料", tag:"復仇", r:5, h:6, p:-3, cast:{rival:-3} }
      ] },
    { id:10, title:"身世揭曉",
      text:"化驗報告出咗：你才是{r1}的親生骨肉。全組停機等你決定。",
      opts:[
        { label:"當眾公開，一場大龍鳳", tag:"公開", r:5, h:5, p:-1, cast:{director:1} },
        { label:"撕掉報告，繼續演", tag:"留白", r:2, h:3, p:3, cast:{writer:3} },
        { label:"拎去威脅{r2}", tag:"黑化", r:4, h:4, p:-4, cast:{rival:-2} }
      ] },
    { id:11, title:"最後反轉",
      text:"一直幫你嗰個人，原來先係幕後黑手。你要在{p1}揭穿佢。",
      opts:[
        { label:"當面揭穿，一場大龍鳳", tag:"高潮", r:6, h:5, p:1, cast:{writer:1} },
        { label:"忍住，留到最後一集", tag:"鋪陳", r:2, h:2, p:4, cast:{director:2} },
        { label:"扮唔知，反設局", tag:"心機", r:4, h:6, p:2, cast:{assistant:2} }
      ] },
    { id:12, title:"大結局",
      text:"最後一集。導演問你：呢個角色，最後想點收？",
      opts:[
        { label:"大團圓，收視穩陣", tag:"團圓", r:4, h:2, p:5, cast:{director:2} },
        { label:"開放式悲劇，讓觀眾記住", tag:"悲劇", r:3, h:7, p:2, cast:{writer:3} },
        { label:"反轉再反轉，拍到最後一秒", tag:"極致", r:7, h:6, p:-3, cast:{rival:-1} }
      ] }
  ];

  var CAST_META = [
    { id:"director",  name:"導演", note:"要完成度" },
    { id:"writer",    name:"編劇", note:"要邏輯" },
    { id:"rival",     name:"對家", note:"搶戲中" },
    { id:"assistant", name:"助理", note:"幫你放風" }
  ];

  // ---------- 場外事件 ----------
  var EVENTS = [
    { id:"leak", w:14, cond:function(){return true;}, text:"路透照外流，未播先熱。", apply:function(s){ s.heat += 4; } },
    { id:"sponsor", w:11, cond:function(){return true;}, text:"贊助商要求加置入，導演照單全收。", apply:function(s){ s.rating += 2; s.rep -= 3; } },
    { id:"push", w:11, cond:function(){return true;}, text:"導演臨時加你一場戲，剪接都幫你留位。", apply:function(s){ s.rating += 3; s.cast.director = clamp(s.cast.director + 2); } },
    { id:"cover", w:9, cond:function(){return true;}, text:"助理幫你爭到一本雜誌封面。", apply:function(s){ s.heat += 3; s.cast.assistant = clamp(s.cast.assistant + 2); } },
    { id:"smear", w:9, cond:function(s){ return s.cast.rival < 48; }, text:"對家發通稿踩你，話你靠關係入組。", apply:function(s){ s.heat -= 3; s.rep -= 2; s.cast.rival = clamp(s.cast.rival - 2); } },
    { id:"twist", w:8, cond:function(){return true;}, text:"編劇連夜改你結局，話原本嗰版太悶。", apply:function(s){ s.heat += 2; s.rep -= 1; s.cast.writer = clamp(s.cast.writer - 2); } }
  ];

  // ---------- 工具 ----------
  function $(sel, root){ return (root || document).querySelector(sel); }
  function clamp(n, lo, hi){ if(lo === undefined) lo = 0; if(hi === undefined) hi = 99; return Math.max(lo, Math.min(hi, Math.round(n))); }
  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"})[c]; }); }
  function fill(text, g){ return text.replace(/\{p1\}/g, g.p1).replace(/\{p2\}/g, g.p2).replace(/\{p3\}/g, g.p3).replace(/\{r1\}/g, g.r1).replace(/\{r2\}/g, g.r2); }
  function save(s){ try{ localStorage.setItem(STORE, JSON.stringify(s)); }catch(e){} }
  function load(){ try{ return JSON.parse(localStorage.getItem(STORE) || "null"); }catch(e){ return null; } }
  function clearSave(){ try{ localStorage.removeItem(STORE); }catch(e){} }
  function best(){ try{ return JSON.parse(localStorage.getItem(BEST) || "null"); }catch(e){ return null; } }
  function saveBest(rec){
    var b = best();
    if(!b || rec.score > b.score){ try{ localStorage.setItem(BEST, JSON.stringify(rec)); }catch(e){} return rec; }
    return b;
  }

  var app = null;
  var state = null;
  var sel = { genre: "rich", role: "lead" };
  var pending = null;

  function metricsHtml(s){
    return '<div class="meter m-rating"><div class="k"><span>收視</span><b>' + s.rating + '</b></div><div class="bar"><i style="width:' + s.rating + '%"></i></div></div>' +
      '<div class="meter m-heat"><div class="k"><span>熱度</span><b>' + s.heat + '</b></div><div class="bar"><i style="width:' + Math.min(100, s.heat) + '%"></i></div></div>' +
      '<div class="meter m-rep"><div class="k"><span>口碑</span><b>' + s.rep + '</b></div><div class="bar"><i style="width:' + s.rep + '%"></i></div></div>';
  }

  function castHtml(s){
    var h = "";
    for(var i = 0; i < CAST_META.length; i++){
      var c = CAST_META[i];
      var v = s.cast[c.id];
      h += '<div class="cast-row' + (v < 30 ? " low" : "") + '"><span class="nm">' + c.name + '<span>' + c.note + '</span></span><b>' + v + '</b><div class="cb"><i style="width:' + v + '%"></i></div></div>';
    }
    return h;
  }

  // ---------- 頁面 ----------
  function renderHome(){
    var saved = load();
    var b = best();
    var resume = saved && !saved.ended && saved.ep <= MAX_EP && saved.ep > 1;
    app.innerHTML =
      '<section class="home"><div class="wrap">' +
        '<div class="poster">' +
          '<div class="poster-kicker">SHORT DRAMA · 12 EPISODES</div>' +
          '<h1>我的短劇<em>人生</em></h1>' +
          '<p class="lede">你被塞進一齣只剩十二集的短劇。冇排練、冇第二次，收視即場出。</p>' +
          '<p class="sub">每集揀一個演法，得罪人還是搏收視，自己決定。十二集後，看你是爆紅、站穩，還是被砍。</p>' +
          (resume ? '<button class="cta" id="resumeBtn">繼續第 ' + saved.ep + ' 集</button> ' : '') +
          '<button class="cta" id="startBtn">' + (resume ? "重新開拍" : "開拍") + '</button>' +
          (b ? '<p class="sub" style="margin-top:18px;">你的最佳紀錄：<b style="color:var(--gold)">' + b.rank + '・' + b.score + ' 分</b>（' + esc(GENRES[b.genre] ? GENRES[b.genre].name : "") + '／' + esc(ROLES[b.role] ? ROLES[b.role].name : "") + '）</p>' : '') +
        '</div>' +
        '<aside class="poster-card">' +
          '<h2>這一季的規矩</h2>' +
          '<ol>' +
            '<li>十二集，每集一個場次，三個演法。</li>' +
            '<li>收視、熱度、口碑，三條數同時計分。</li>' +
            '<li>導演、編劇、對家、助理，各有好感，會影響你之後的路。</li>' +
            '<li>每集之後可能有場外事件：路透、通稿、贊助商。</li>' +
            '<li>第十二集之後，按加權分數頒評級：S／A／B／C。</li>' +
          '</ol>' +
          '<p class="tagline">沒有正確答案，只有你想成為哪種演員。</p>' +
        '</aside>' +
      '</div></section>';
    $("#startBtn").onclick = function(){ state = null; sel = { genre: "rich", role: "lead" }; renderCast(); };
    if(resume){ $("#resumeBtn").onclick = function(){ state = saved; state.phase = "shoot"; renderShoot(); }; }
  }

  function renderCast(){
    var gh = "";
    Object.keys(GENRES).forEach(function(k){
      var g = GENRES[k];
      gh += '<button type="button" class="genre" data-genre="' + k + '" aria-pressed="' + (sel.genre === k) + '"><b>' + g.name + '</b><span>' + g.blurb + '</span></button>';
    });
    var rh = "";
    Object.keys(ROLES).forEach(function(k){
      var r = ROLES[k];
      rh += '<button type="button" class="role" data-role="' + k + '" aria-pressed="' + (sel.role === k) + '"><b>' + r.name + '</b><span>' + r.blurb + '<br>收視 ' + r.rating + '・熱度 ' + r.heat + '・口碑 ' + r.rep + '</span></button>';
    });
    var g = GENRES[sel.genre];
    app.innerHTML =
      '<section class="cast-screen"><div class="wrap">' +
        '<div class="step">STEP 1 / 2</div>' +
        '<h2>揀一齣短劇</h2>' +
        '<div class="genre-grid">' + gh + '</div>' +
        '<div class="step">STEP 2 / 2</div>' +
        '<h2>你演邊個</h2>' +
        '<div class="role-grid">' + rh + '</div>' +
        '<p class="roster-note">今次場景：<b>' + g.p1 + '・' + g.p2 + '・' + g.p3 + '</b>　你會遇到：<b>' + g.r1 + '／' + g.r2 + '</b></p>' +
        '<button class="cta" id="enterBtn">入劇組，開始拍</button> <button class="ghost-btn" id="backHome">返回</button>' +
      '</div></section>';
    Array.prototype.forEach.call(app.querySelectorAll(".genre"), function(btn){
      btn.onclick = function(){ sel.genre = btn.getAttribute("data-genre"); renderCast(); };
    });
    Array.prototype.forEach.call(app.querySelectorAll(".role"), function(btn){
      btn.onclick = function(){ sel.role = btn.getAttribute("data-role"); renderCast(); };
    });
    $("#enterBtn").onclick = startRun;
    $("#backHome").onclick = renderHome;
  }

  function startRun(){
    var r = ROLES[sel.role];
    state = {
      phase: "shoot", genre: sel.genre, role: sel.role, ep: 1,
      rating: r.rating, heat: r.heat, rep: r.rep,
      cast: { director: 50, writer: 50, rival: 45, assistant: 50 },
      log: [], pending: null, ended: false
    };
    save(state);
    renderShoot();
  }

  function renderShoot(){
    var g = GENRES[state.genre];
    var sc = SCENES[state.ep - 1];
    var opts = "";
    var keys = ["A", "B", "C"];
    for(var i = 0; i < sc.opts.length; i++){
      var o = sc.opts[i];
      opts += '<button type="button" class="opt" data-i="' + i + '" data-key="' + keys[i] + '"><span class="lab">' + esc(o.label) +
        '<small>' + esc(o.tag) + '　收視 ' + sign(o.r) + '・熱度 ' + sign(o.h) + '・口碑 ' + sign(o.p) + '</small></span></button>';
    }
    var logs = state.log.slice(0, 4).map(function(l){ return '<li>第' + l.ep + '集・' + esc(l.title) + '：' + esc(l.choice) + '</li>'; }).join("");
    app.innerHTML =
      '<section class="set">' +
        '<div class="setbar"><div class="wrap">' +
          '<span class="brand">我的短劇<em>人生</em></span>' +
          '<span class="epno">第 ' + state.ep + ' / ' + MAX_EP + ' 集</span>' +
          '<div class="meters">' + metricsHtml(state) + '</div>' +
        '</div></div>' +
        '<div class="stage"><div class="wrap">' +
          '<article class="script-card">' +
            '<div class="slug">第 ' + state.ep + ' 集　' + esc(g.name) + '　／　' + esc(sc.title) + '</div>' +
            '<h2>' + esc(sc.title) + '</h2>' +
            '<p class="scene-text">' + esc(fill(sc.text, g)) + '</p>' +
            '<div class="options">' + opts + '</div>' +
            '<div class="logline"><h4>本劇組日誌</h4><ul>' + (logs || '<li>未開機。</li>') + '</ul></div>' +
          '</article>' +
          '<aside class="aside">' +
            '<div class="cast-card"><h3>班底</h3>' + castHtml(state) + '</div>' +
            '<div class="tip-card"><h3>導演提示</h3><p>收視睇<b>話題</b>，熱度睇<b>討論</b>，口碑睇<b>人</b>。三條數都要養。</p></div>' +
          '</aside>' +
        '</div></div>' +
      '</section>';
    Array.prototype.forEach.call(app.querySelectorAll(".opt"), function(btn){
      btn.onclick = function(){ choose(parseInt(btn.getAttribute("data-i"), 10)); };
    });
  }

  function sign(n){ return (n > 0 ? "+" : "") + n; }

  function choose(i){
    var sc = SCENES[state.ep - 1];
    var o = sc.opts[i];
    var before = { rating: state.rating, heat: state.heat, rep: state.rep };
    state.rating = clamp(state.rating + o.r);
    state.heat = clamp(state.heat + o.h);
    state.rep = clamp(state.rep + o.p);
    Object.keys(o.cast || {}).forEach(function(k){ state.cast[k] = clamp(state.cast[k] + o.cast[k], 0, 99); });
    state.log.unshift({ ep: state.ep, title: sc.title, choice: o.label, tag: o.tag, gain: o.r, rating: state.rating });
    var ev = rollEvent();
    if(ev){ ev.apply(state); }
    state.pending = { i: i, ev: ev ? ev.text : null, before: before };
    state.phase = "shoot";
    save(state);
    renderResolve();
  }

  function rollEvent(){
    var pool = EVENTS.filter(function(e){ return e.cond(state); });
    if(Math.random() > 0.5 || !pool.length) return null;
    var total = pool.reduce(function(a, e){ return a + e.w; }, 0);
    var r = Math.random() * total;
    for(var i = 0; i < pool.length; i++){ r -= pool[i].w; if(r <= 0) return pool[i]; }
    return pool[pool.length - 1];
  }

  function renderResolve(){
    var p = state.pending;
    var sc = SCENES[state.ep - 1];
    var o = sc.opts[p.i];
    var dr = state.rating - p.before.rating;
    var dh = state.heat - p.before.heat;
    var dp = state.rep - p.before.rep;
    var reaction = castReaction();
    var last = state.ep >= MAX_EP;
    var modal = document.createElement("div");
    modal.className = "scrim";
    modal.id = "sd-resolve";
    modal.innerHTML =
      '<div class="card">' +
        '<h2>第 ' + state.ep + ' 集收視出爐</h2>' +
        '<p class="lead">你揀咗：' + esc(o.label) + '</p>' +
        '<div class="deltas">' +
          '<span class="delta ' + (dr >= 0 ? "up" : "down") + '">收視 ' + sign(dr) + '</span>' +
          '<span class="delta ' + (dh >= 0 ? "up" : "down") + '">熱度 ' + sign(dh) + '</span>' +
          '<span class="delta ' + (dp >= 0 ? "up" : "down") + '">口碑 ' + sign(dp) + '</span>' +
        '</div>' +
        (p.ev ? '<p class="event-line"><b>場外</b>　' + esc(p.ev) + '</p>' : '') +
        '<p class="event-line"><b>班底反應</b>　' + esc(reaction) + '</p>' +
        '<button class="next" id="nextEp">' + (last ? "看最終評價" : "下一集") + '</button>' +
      '</div>';
    document.body.appendChild(modal);
    $("#nextEp").onclick = function(){
      modal.remove();
      if(last){ state.ep = MAX_EP; state.ended = true; save(state); renderEnding(); }
      else { state.ep++; state.pending = null; save(state); renderShoot(); }
    };
  }

  function castReaction(){
    var d = state.cast;
    var bestKey = "director", bestV = -1, worstKey = "director", worstV = 999;
    Object.keys(d).forEach(function(k){ if(d[k] > bestV){ bestV = d[k]; bestKey = k; } if(d[k] < worstV){ worstV = d[k]; worstKey = k; } });
    var name = function(k){ for(var i=0;i<CAST_META.length;i++){ if(CAST_META[i].id===k) return CAST_META[i].name; } return k; };
    var lines = [];
    if(d.director >= 60) lines.push("導演話你識做戲，下場加你一個特寫。"); else if(d.director <= 35) lines.push("導演皺眉，話你唔跟劇本。");
    if(d.writer >= 60) lines.push("編劇私下話，下一版會寫多場畀你。"); else if(d.writer <= 35) lines.push("編劇改咗你兩句對白。");
    if(d.rival <= 30) lines.push("對家喺化妝間冇同你講嘢。");
    if(d.assistant >= 65) lines.push("助理幫你擋咗兩個訪問。");
    if(!lines.length) lines.push(name(bestKey) + "暫時最撐你（" + bestV + "），" + name(worstKey) + "仲觀察緊（" + worstV + "）。");
    return lines[0];
  }

  function endingFor(score){
    if(score >= 78) return { rank: "S", name: "爆紅", text: "電視台即刻訂第二季，你由海報角落搬去正中間。" };
    if(score >= 63) return { rank: "A", name: "站穩", text: "撐到最後一集，下一季有你個位。" };
    if(score >= 47) return { rank: "B", name: "普通", text: "劇播完，討論區兩頁就沉。你繼續等下一通電話。" };
    return { rank: "C", name: "被砍", text: "第十二集未播完就被抽起，網上只剩幾張截圖。" };
  }

  function renderEnding(){
    var g = GENRES[state.genre];
    var score = Math.round(state.rating * 0.45 + state.heat * 0.30 + state.rep * 0.25);
    var e = endingFor(score);
    var b = saveBest({ score: score, rank: e.rank, genre: state.genre, role: state.role, at: Date.now() });
    var bestScenes = state.log.slice().sort(function(a, b2){ return Math.abs(b2.gain) - Math.abs(a.gain); }).slice(0, 3);
    var list = bestScenes.map(function(l){ return '<li>第' + l.ep + '集・' + esc(l.title) + '：' + esc(l.choice) + '</li>'; }).join("");
    var extra = [];
    if(state.rep < 40) extra.push("收視救得返，但口碑太低，訪問要小心講嘢。");
    if(state.cast.rival <= 30) extra.push("對家喺訪問暗踩你一句，熱搜掛咗半日。");
    if(state.cast.director <= 35) extra.push("導演話下季未必預你。");
    if(state.cast.writer >= 70) extra.push("編劇話下套劇本留咗個位畀你。");
    if(state.cast.assistant >= 70) extra.push("助理幫你開咗個 fan page，追蹤數唔錯。");
    app.innerHTML =
      '<section class="cast-screen"><div class="wrap" style="max-width:760px">' +
        '<div class="step">SEASON FINALE</div>' +
        '<h2 style="margin-bottom:4px">' + esc(g.name) + '　全劇終</h2>' +
        '<p class="roster-note">' + esc(g.ending) + '</p>' +
        '<div class="card" style="max-width:none">' +
          '<div class="rank">' + e.rank + '</div>' +
          '<p class="rank-name">' + e.name + '・' + score + ' 分</p>' +
          '<p class="end-stats">收視 ' + state.rating + '　熱度 ' + state.heat + '　口碑 ' + state.rep + '</p>' +
          '<p class="lead">' + e.text + '</p>' +
          (extra.length ? '<p class="event-line">' + extra.map(esc).join("<br>") + '</p>' : '') +
          '<h3 style="margin:16px 0 6px;font-size:13px;letter-spacing:.12em;color:#8a6a5f">名場面</h3>' +
          '<ul class="best-list">' + (list || '<li>冇乜特別。</li>') + '</ul>' +
          '<p class="share-note">歷史最佳：' + b.rank + '・' + b.score + ' 分。換個劇種、換個角色，再拍一季。</p>' +
          '<button class="next" id="againBtn">再拍一季</button>' +
          '<button class="ghost-btn" id="homeBtn" style="margin-top:10px;width:100%">回首頁</button>' +
        '</div>' +
      '</div></section>';
    $("#againBtn").onclick = function(){ clearSave(); state = null; renderCast(); };
    $("#homeBtn").onclick = function(){ clearSave(); state = null; renderHome(); };
  }

  // ---------- 啟動 ----------
  function init(){
    app = $("#app");
    var saved = load();
    if(saved && !saved.ended && saved.ep && saved.ep <= MAX_EP && saved.phase === "shoot"){
      state = saved;
      renderShoot();
      return;
    }
    state = null;
    renderHome();
  }

  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
