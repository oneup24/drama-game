/* 我的短劇人生（幽默的）— 十二集短劇拍攝遊戲 v2 */
(function(){
  'use strict';

  var STORE = "sd_drama_v3";
  var BEST = "sd_best_v3";
  var MAX_EP = 12;

  // ---------- 劇種 ----------
  var GENRES = {
    rich: {
      name: "豪門恩怨", blurb: "爭產、認親、巴掌。收視高，得罪人容易。",
      p1: "豪門大宅", p2: "集團董事會", p3: "半山婚禮", r1: "私生女", r2: "集團太子",
      titles: ["豪門眼淚", "繼承人", "金枝", "A貨千金", "半山風雨"],
      ending: "豪門的燈一熄，你就由棋子變成執棋的人。", art: "rich"
    },
    school: {
      name: "校園甜寵", blurb: "暗戀、誤會、天台告白。口碑穩，熱度慢熱。",
      p1: "教室後排", p2: "天台", p3: "畢業舞會", r1: "轉學生", r2: "校隊隊長",
      titles: ["十七歲的夏天", "天台告白", "校服與你", "放學別走", "鐘聲之後"],
      ending: "鐘聲一響，操場上還有人記得你那一句台詞。", art: "school"
    },
    medical: {
      name: "醫療狗血", blurb: "急症室、失憶、生離死別。收視起伏最大。",
      p1: "急症室", p2: "手術室外", p3: "病房", r1: "實習醫生", r2: "天才外科醫生",
      titles: ["白色心跳", "急症室戀人", "三分鐘", "脈搏", "無影燈下"],
      ending: "白袍除低之後，你終於記得自己叫咩名。", art: "medical"
    },
    revenge: {
      name: "懸疑復仇", blurb: "線索、反轉、雨夜。熱度靠話題，口碑靠邏輯。",
      p1: "舊宅", p2: "警局", p3: "雨夜巷口", r1: "失蹤者的妹妹", r2: "私家偵探",
      titles: ["雨夜名單", "第七個證人", "無人知曉", "沉默的證人", "舊宅"],
      ending: "真相播出嗰晚，全城一齊失眠。", art: "revenge"
    },
    time: {
      name: "穿越奇情", blurb: "王爺、宮規、現代腦。最容易爆，也最容易爛尾。",
      p1: "古代王府", p2: "宮廷夜宴", p3: "客棧", r1: "現代社畜", r2: "王爺",
      titles: ["王爺請留步", "穿越成炮灰", "今夕何夕", "宮牆外", "回到王朝"],
      ending: "你由一個時代，穿去另一個時代，收視都跟住你。", art: "time"
    }
  };

  var ROLES = {
    lead:    { name: "主角", blurb: "戲份最多，收視起點高，但觀眾要求最高。", rating: 44, heat: 34, rep: 44, acting: 45 },
    villain: { name: "反派", blurb: "熱度起點最高，口碑最難守。罵你的人也是觀眾。", rating: 38, heat: 48, rep: 28, acting: 40 },
    support: { name: "綠葉", blurb: "收視起點低，但口碑最容易養。爆紅靠一句台詞。", rating: 28, heat: 24, rep: 54, acting: 38 }
  };

  // ---------- 抽籤素材 ----------
  var STUDIOS = ["光影", "星河", "紅豆", "七日", "黑貓", "南風", "金魚", "半島", "白鴿", "火柴"];
  var PLATFORMS = [
    { id: "tv", name: "有線電視", heat: 2, rep: 2, note: "觀眾年齡層闊，口碑穩" },
    { id: "ott", name: "串流平台", heat: 5, rep: -1, note: "演算法推你，熱度爆炸" },
    { id: "web", name: "網劇", heat: 3, rep: 0, note: "短平快，三日拍完" },
    { id: "brand", name: "品牌短劇", heat: 1, rep: -2, rating: 3, note: "預算足，但產品要露出" }
  ];
  var BUDGETS = [
    { id: "low", name: "低成本", rating: -3, rep: 0, cash: 1 },
    { id: "mid", name: "中成本", rating: 1, rep: 1, cash: 2 },
    { id: "high", name: "大製作", rating: 4, rep: -1, cash: 4 }
  ];
  var DIRECTORS = [
    { id: "auteur", name: "作者型導演", note: "追求質感，演技不足會扣口碑", actingW: 1.35, repW: 1.2 },
    { id: "commercial", name: "商業型導演", note: "收視至上，狗血加得越盡越好", ratingW: 1.3, repW: 0.8 },
    { id: "rush", name: "趕工型導演", note: "日日改劇本，突發事件特別多", chaos: 1.6, repW: 0.9 }
  ];
  var RIVAL_NAMES = ["何芷晴", "林浩然", "蘇映雪", "陳家豪", "麥子晴", "高俊", "葉詩雅", "郭子軒"];
  var RIVAL_TAGS = ["視后", "流量小生", "舞台劇出身", "選秀冠軍", "富豪第二代", "童星出身"];

  // ---------- 12 集場次 ----------
  var SCENES = [
    { id:1, title:"認錯人", text:"你在{p1}被誤認成{r1}。全場靜晒，等你講第一句。",
      opts:[
        { label:"低頭否認，先保住份工", tag:"隱忍", r:-1, h:1, p:3, st:5, cast:{director:1} },
        { label:"將錯就錯，演到底", tag:"狗血", r:4, h:3, p:-2, st:8, cast:{writer:-1, rival:-1} },
        { label:"即興加一句反問，全場更靜", tag:"名台詞", r:2, h:5, p:1, st:10, cast:{writer:2} }
      ] },
    { id:2, title:"身份秘密", text:"劇本要你在{p2}承認自己是{r2}的骨肉。對手戲演員已經企定。",
      opts:[
        { label:"照本宣科，眼淚準時滴落", tag:"標準", r:3, h:2, p:2, st:8, cast:{director:2} },
        { label:"否認到底，加一場甩門", tag:"衝突", r:4, h:4, p:-3, st:9, cast:{rival:-2} },
        { label:"改一句台詞，把秘密吞返落肚", tag:"留白", r:1, h:3, p:3, st:6, cast:{writer:3} }
      ] },
    { id:3, title:"巴掌名場面", text:"導演要你在{p1}甩{r2}一巴掌。全組等你打完先可以收工。",
      opts:[
        { label:"真打，一次過", tag:"狗血", r:6, h:5, p:-4, st:11, cast:{rival:-4, director:1} },
        { label:"借位，事後補一句道歉", tag:"體面", r:2, h:1, p:4, st:5, cast:{rival:2} },
        { label:"反過來被打，讓觀眾心疼", tag:"反轉", r:3, h:6, p:1, st:9, cast:{writer:1} }
      ] },
    { id:4, title:"三角關係", text:"編劇臨時加一個第三者。你要在{p3}選邊站，仲要即場改對白。",
      opts:[
        { label:"選有錢嗰個", tag:"現實", r:5, h:2, p:-3, st:7, cast:{rival:-1} },
        { label:"選真心嗰個", tag:"純愛", r:1, h:1, p:5, st:7, cast:{writer:2} },
        { label:"兩個都唔選，自己搞事業", tag:"清醒", r:2, h:4, p:2, st:8, cast:{director:1} }
      ] },
    { id:5, title:"街頭意外", text:"劇本寫你在{p2}外遇到車禍。特技組問你：要唔要真撞？",
      opts:[
        { label:"真撞，收視要緊", tag:"搏命", r:7, h:4, p:-5, st:14, cast:{director:-1} },
        { label:"只擦傷，留返條命下一集", tag:"保守", r:3, h:2, p:3, st:6, cast:{writer:2} },
        { label:"改成救人，反轉形象", tag:"洗白", r:4, h:3, p:4, st:9, cast:{assistant:2} }
      ] },
    { id:6, title:"醒來之後", text:"你喺{p3}醒來，所有人話你失憶。你其實記得晒。",
      opts:[
        { label:"真的演失憶，邊個都唔認得", tag:"失憶", r:5, h:3, p:-2, st:8, cast:{rival:-1} },
        { label:"裝失憶，暗中查真相", tag:"懸念", r:3, h:5, p:2, st:7, cast:{writer:2} },
        { label:"拒絕失憶，即刻攤牌", tag:"硬碰", r:2, h:4, p:1, st:6, cast:{director:-1} }
      ] },
    { id:7, title:"被陷害", text:"{r1}把證據塞入你櫃桶，{p2}所有人都在望住你。",
      opts:[
        { label:"認咗佢，先保住劇組", tag:"忍", r:2, h:2, p:2, st:5, cast:{director:1} },
        { label:"當眾反駁，攞出錄音", tag:"反擊", r:5, h:6, p:1, st:9, cast:{rival:-3} },
        { label:"將計就計，扮被冤枉", tag:"心機", r:4, h:5, p:3, st:8, cast:{writer:2} }
      ] },
    { id:8, title:"病床告白", text:"醫生話你只剩三個月。劇組喺{p3}等緊你講最後一段。",
      opts:[
        { label:"喊到講唔出聲", tag:"催淚", r:4, h:2, p:2, st:8, cast:{director:1} },
        { label:"反過來安慰大家", tag:"溫柔", r:2, h:1, p:5, st:6, cast:{assistant:2} },
        { label:"拔喉就走，話要拍完先", tag:"硬淨", r:5, h:4, p:-2, st:10, cast:{writer:-1} }
      ] },
    { id:9, title:"婚禮搶人", text:"{r2}要結婚，對象唔係你。導演問你：衝唔衝入去？",
      opts:[
        { label:"衝入去搶婚", tag:"狗血", r:6, h:7, p:-4, st:10, cast:{rival:-2} },
        { label:"門口祝福，轉身離開", tag:"體面", r:2, h:2, p:4, st:5, cast:{writer:2} },
        { label:"送上一份大禮，順便爆料", tag:"復仇", r:5, h:6, p:-3, st:8, cast:{rival:-3} }
      ] },
    { id:10, title:"身世揭曉", text:"化驗報告出咗：你才是{r1}的親生骨肉。全組停機等你決定。",
      opts:[
        { label:"當眾公開，一場大龍鳳", tag:"公開", r:5, h:5, p:-1, st:9, cast:{director:1} },
        { label:"撕掉報告，繼續演", tag:"留白", r:2, h:3, p:3, st:5, cast:{writer:3} },
        { label:"拎去威脅{r2}", tag:"黑化", r:4, h:4, p:-4, st:7, cast:{rival:-2} }
      ] },
    { id:11, title:"最後反轉", text:"一直幫你嗰個人，原來先係幕後黑手。你要在{p1}揭穿佢。",
      opts:[
        { label:"當面揭穿，一場大龍鳳", tag:"高潮", r:6, h:5, p:1, st:10, cast:{writer:1} },
        { label:"忍住，留到最後一集", tag:"鋪陳", r:2, h:2, p:4, st:5, cast:{director:2} },
        { label:"扮唔知，反設局", tag:"心機", r:4, h:6, p:2, st:8, cast:{assistant:2} }
      ] },
    { id:12, title:"大結局", text:"最後一集。導演問你：呢個角色，最後想點收？",
      opts:[
        { label:"大團圓，收視穩陣", tag:"團圓", r:4, h:2, p:5, st:7, cast:{director:2} },
        { label:"開放式悲劇，讓觀眾記住", tag:"悲劇", r:3, h:7, p:2, st:9, cast:{writer:3} },
        { label:"反轉再反轉，拍到最後一秒", tag:"極致", r:7, h:6, p:-3, st:12, cast:{rival:-1} }
      ] }
  ];

  var CAST_META = [
    { id:"director",  name:"導演", note:"要完成度" },
    { id:"writer",    name:"編劇", note:"要邏輯" },
    { id:"rival",     name:"對家", note:"搶戲中" },
    { id:"assistant", name:"助理", note:"幫你放風" }
  ];

  // ---------- 像素圖 ----------
  function hashStr(s){
    var h = 2166136261;
    for(var i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = (h * 16777619) >>> 0; }
    return h >>> 0;
  }
  function rng(seed){
    var x = seed >>> 0;
    return function(){ x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; };
  }
  var SKINS = ["#f6d3ac", "#e8b58a", "#cf9468", "#a86b45", "#7d4a2e"];
  var HAIRS = ["#241812", "#3f2a1c", "#5b3a22", "#151515", "#8a5a2b", "#c9a35b", "#6b2f2f"];
  var OUTFITS = [["#8c1d3c", "#5c1026"], ["#2f4f6b", "#1b3247"], ["#556b2f", "#33401d"], ["#6b3f6b", "#3f2440"], ["#b8862b", "#7a5718"], ["#3d3d46", "#232329"]];

  function avatarSvg(seed, opts){
    opts = opts || {};
    var r = rng(hashStr(seed));
    var skin = SKINS[Math.floor(r() * SKINS.length)];
    var hair = HAIRS[Math.floor(r() * HAIRS.length)];
    var outfit = OUTFITS[Math.floor(r() * OUTFITS.length)];
    var style = Math.floor(r() * 4);
    var glasses = r() < (opts.glasses ? 0.75 : 0.18);
    var p = [];
    function px(x, y, w, h, c){ p.push('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '"/>'); }
    // 頭
    px(5, 4, 6, 5, skin);
    px(5, 3, 6, 1, hair);
    if(style === 0){ px(5, 2, 6, 1, hair); px(4, 3, 1, 2, hair); px(11, 3, 1, 2, hair); }
    if(style === 1){ px(4, 3, 8, 1, hair); px(4, 4, 1, 4, hair); px(11, 4, 1, 4, hair); }
    if(style === 2){ px(5, 2, 6, 2, hair); px(4, 4, 1, 1, hair); px(11, 4, 1, 1, hair); }
    if(style === 3){ px(5, 3, 6, 1, hair); px(6, 2, 4, 1, hair); }
    // 眼
    px(6, 6, 1, 1, "#241812"); px(9, 6, 1, 1, "#241812");
    if(glasses){ px(6, 6, 1, 1, "#2b2b2b"); px(9, 6, 1, 1, "#2b2b2b"); px(7, 6, 2, 1, "#2b2b2b"); }
    // 嘴
    px(7, 8, 2, 1, "#b0554f");
    // 身
    px(4, 9, 8, 5, outfit[0]);
    px(4, 12, 8, 2, outfit[1]);
    px(6, 9, 4, 1, outfit[1]);
    // 手
    px(3, 10, 1, 3, skin); px(12, 10, 1, 3, skin);
    return '<svg class="sd-avatar" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">' + p.join("") + '</svg>';
  }

  function sceneSvg(art, seed){
    var r = rng(hashStr(art + (seed || "")));
    var p = [];
    function px(x, y, w, h, c){ p.push('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '"/>'); }
    if(art === "rich"){
      px(0, 0, 96, 40, "#2a0c14");
      px(0, 3, 96, 1, "#4a1622");
      for(var i = 0; i < 3; i++){ px(10 + i * 26, 8, 8, 14, "#3a1220"); px(12 + i * 26, 10, 4, 8, "#ffd98a"); }
      px(0, 30, 96, 10, "#3b1119");
      for(var j = 0; j < 12; j++){ px(j * 8, 30, 5, 1, "#7a2436"); }
      px(46, 5, 4, 1, "#f2c14e"); px(45, 6, 6, 1, "#d9a83a"); px(47, 7, 2, 4, "#f2c14e");
    } else if(art === "school"){
      px(0, 0, 96, 26, "#a9d6e5");
      px(0, 26, 96, 14, "#7fa86a");
      px(8, 10, 26, 16, "#e7dcc6");
      for(var a = 0; a < 3; a++){ for(var b = 0; b < 2; b++){ px(11 + a * 8, 13 + b * 6, 5, 4, "#8fb8c9"); } }
      px(56, 14, 30, 12, "#d9c9a8");
      for(var c = 0; c < 4; c++){ px(59 + c * 7, 17, 4, 4, "#8fb8c9"); }
      px(0, 24, 96, 1, "#6b8f57");
      px(40, 18, 2, 8, "#6b4a2e"); px(34, 13, 14, 6, "#5d8a4a");
    } else if(art === "medical"){
      px(0, 0, 96, 40, "#dcebe8");
      px(0, 32, 96, 8, "#b8d0cc");
      px(6, 6, 22, 26, "#f4fbf9"); px(7, 7, 20, 24, "#cfe4e0");
      px(32, 8, 30, 1, "#9fc0bb");
      px(62, 6, 16, 12, "#ffffff"); px(68, 8, 4, 8, "#c0392b"); px(66, 10, 8, 4, "#c0392b");
      px(80, 6, 12, 26, "#eef7f4"); px(81, 7, 10, 24, "#cfe4e0");
      px(46, 20, 8, 12, "#e27b7b");
    } else if(art === "revenge"){
      px(0, 0, 96, 40, "#0e1420");
      px(0, 30, 96, 10, "#151c2a");
      px(8, 6, 20, 24, "#1b2434");
      for(var d = 0; d < 3; d++){ for(var e = 0; e < 4; e++){ px(10 + d * 6, 8 + e * 5, 3, 3, (r() > 0.5 ? "#f2c14e" : "#26324a")); } }
      px(50, 4, 2, 36, "#2b3548"); px(52, 6, 10, 3, "#2b3548"); px(60, 6, 3, 4, "#ffd98a");
      for(var f = 0; f < 26; f++){ px(Math.floor(r() * 96), Math.floor(r() * 30), 1, 3, "rgba(160,190,220,.5)"); }
      px(70, 18, 18, 18, "#131a26"); px(72, 22, 4, 5, "#3a4a63");
    } else {
      px(0, 0, 96, 26, "#141226");
      px(70, 4, 8, 8, "#f2e6c9");
      px(0, 26, 96, 14, "#241a20");
      px(6, 12, 34, 14, "#5a1a22");
      px(4, 10, 38, 2, "#7a2436");
      px(4, 8, 6, 3, "#7a2436"); px(36, 8, 6, 3, "#7a2436");
      px(44, 16, 3, 14, "#8c1d3c");
      px(40, 14, 11, 2, "#f2c14e");
      px(58, 18, 30, 10, "#2e2028");
      for(var g = 0; g < 3; g++){ px(60 + g * 9, 20, 5, 6, "#f2c14e"); }
    }
    return '<svg class="scene-svg" viewBox="0 0 96 40" preserveAspectRatio="none" shape-rendering="crispEdges" aria-hidden="true">' + p.join("") + '</svg>';
  }

  // ---------- 抽劇組 ----------
  function makeProduction(seed){
    var r = rng(seed >>> 0);
    var gids = Object.keys(GENRES);
    var gid = gids[Math.floor(r() * gids.length)];
    var g = GENRES[gid];
    var platform = PLATFORMS[Math.floor(r() * PLATFORMS.length)];
    var budget = BUDGETS[Math.floor(r() * BUDGETS.length)];
    var director = DIRECTORS[Math.floor(r() * DIRECTORS.length)];
    return {
      seed: seed >>> 0,
      code: "SD-" + (100 + (seed % 900)),
      genre: gid,
      title: g.titles[Math.floor(r() * g.titles.length)],
      studio: STUDIOS[Math.floor(r() * STUDIOS.length)] + "製作",
      platform: platform, budget: budget, director: director,
      rival: { name: RIVAL_NAMES[Math.floor(r() * RIVAL_NAMES.length)], tag: RIVAL_TAGS[Math.floor(r() * RIVAL_TAGS.length)] },
      heatBias: Math.round((r() - 0.45) * 6)
    };
  }

  // ---------- 工具 ----------
  function $(sel, root){ return (root || document).querySelector(sel); }
  function clamp(n, lo, hi){ if(lo === undefined) lo = 0; if(hi === undefined) hi = 99; return Math.max(lo, Math.min(hi, Math.round(n))); }
  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"})[c]; }); }
  function fill(text, g){ return text.replace(/\{p1\}/g, g.p1).replace(/\{p2\}/g, g.p2).replace(/\{p3\}/g, g.p3).replace(/\{r1\}/g, g.r1).replace(/\{r2\}/g, g.r2); }
  function clampMetrics(s){ s.rating = clamp(s.rating); s.heat = clamp(s.heat); s.rep = clamp(s.rep); }
  function save(s){ try{ localStorage.setItem(STORE, JSON.stringify(s)); }catch(e){} }
  function load(){ try{ return JSON.parse(localStorage.getItem(STORE) || "null"); }catch(e){ return null; } }
  function clearSave(){ try{ localStorage.removeItem(STORE); }catch(e){} }
  function best(){ try{ return JSON.parse(localStorage.getItem(BEST) || "null"); }catch(e){ return null; } }
  function saveBest(rec){ var b = best(); if(!b || rec.score > b.score){ try{ localStorage.setItem(BEST, JSON.stringify(rec)); }catch(e){} return rec; } return b; }

  var app = null, state = null, selRole = "lead", rollTimer = null;

  function metricsHtml(s){
    return '<div class="meter m-rating"><div class="k"><span>收視</span><b>' + s.rating + '</b></div><div class="bar"><i style="width:' + s.rating + '%"></i></div></div>' +
      '<div class="meter m-heat"><div class="k"><span>熱度</span><b>' + s.heat + '</b></div><div class="bar"><i style="width:' + Math.min(100, s.heat) + '%"></i></div></div>' +
      '<div class="meter m-rep"><div class="k"><span>口碑</span><b>' + s.rep + '</b></div><div class="bar"><i style="width:' + s.rep + '%"></i></div></div>';
  }
  function personalHtml(s){
    return '<div class="meter m-acting"><div class="k"><span>演技</span><b>' + s.acting + '</b></div><div class="bar"><i style="width:' + s.acting + '%"></i></div></div>' +
      '<div class="meter m-stam"><div class="k"><span>體力</span><b>' + s.stamina + '</b></div><div class="bar"><i style="width:' + s.stamina + '%"></i></div></div>';
  }
  function castHtml(s){
    var h = "";
    for(var i = 0; i < CAST_META.length; i++){
      var c = CAST_META[i];
      var v = s.cast[c.id];
      h += '<div class="cast-row' + (v < 30 ? " low" : "") + '"><span class="av">' + avatarSvg(c.id + s.prod.seed, { glasses: c.id === "writer" }) + '</span>' +
        '<span class="nm">' + c.name + '<span>' + c.note + '</span></span><b>' + v + '</b><div class="cb"><i style="width:' + v + '%"></i></div></div>';
    }
    return h;
  }

  function todaySeed(){
    var d = new Date();
    return (d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate()) >>> 0;
  }

  function dailyProds(n){
    var base = hashStr("daily-" + todaySeed());
    var arr = [];
    for(var i = 0; i < n; i++){ arr.push(makeProduction((base + i * 7919 + 13) >>> 0)); }
    return arr;
  }

  // ---------- 首頁 ----------
  function renderHome(){
    var saved = load();
    var b = best();
    var resume = saved && !saved.ended && saved.ep > 1 && saved.ep <= MAX_EP && saved.prod;
    var board = dailyProds(4).map(function(p){
      var g = GENRES[p.genre];
      return '<div class="board-row">' +
        '<span class="board-art">' + sceneSvg(g.art, p.seed) + '</span>' +
        '<span class="board-main"><b>《' + esc(p.title) + '》</b><small>' + esc(p.studio) + ' · ' + esc(p.platform.name) + ' · ' + esc(p.director.name) + '</small></span>' +
        '<span class="board-genre">' + esc(g.name) + '</span>' +
      '</div>';
    }).join("");
    var posters = Object.keys(GENRES).map(function(k){
      var g = GENRES[k];
      return '<figure class="poster-tile art-' + g.art + '"><div class="pt-art">' + sceneSvg(g.art, k) + '</div>' +
        '<figcaption><b>' + esc(g.name) + '</b><span>' + esc(g.blurb) + '</span></figcaption></figure>';
    }).join("");
    var openToday = 24 + (todaySeed() % 53);
    var finished = 380 + (todaySeed() % 140);
    var bestLine = b ? (b.rank + '・' + b.score + ' 分　' + esc(GENRES[b.genre] ? GENRES[b.genre].name : "") + '／' + esc(ROLES[b.role] ? ROLES[b.role].name : "")) : "未有紀錄";
    app.innerHTML =
      '<header class="nav"><div class="wrap"><span class="nav-brand">我的短劇<em>人生</em></span>' +
        '<span class="nav-best">最佳　<b>' + esc(bestLine) + '</b></span><a class="nav-link" href="zh/about/">關於</a></div></header>' +
      '<section class="hero"><div class="wrap">' +
        '<div class="hero-main">' +
          '<div class="poster-kicker">12 EPISODES · ONE TAKE</div>' +
          '<h1>我的短劇<em>人生</em></h1>' +
          '<p class="lede">今日有 ' + openToday + ' 齣短劇開機。你會抽到哪一個劇組、哪一種人生，冇人知。</p>' +
          '<p class="sub">抽劇組、簽合約、十二集拍到最後。收視、熱度、口碑，加上班底關係，決定你是爆紅、站穩，還是被砍。</p>' +
          '<div class="hero-stats">' +
            '<div><b>' + openToday + '</b><span>今日開機（模擬）</span></div>' +
            '<div><b>5</b><span>劇種</span></div>' +
            '<div><b>12</b><span>集</span></div>' +
            '<div><b>' + finished + '</b><span>今日拍完（模擬）</span></div>' +
          '</div>' +
          '<div class="hero-cast" id="heroCast"></div>' +
          '<div class="hero-cta">' +
            (resume ? '<button class="cta" id="resumeBtn">繼續第 ' + saved.ep + ' 集</button>' : '') +
            '<button class="cta" id="startBtn">抽一齣，開拍</button>' +
            '<span class="cta-note">免費・免註冊・每次抽到的劇組都不同</span>' +
          '</div>' +
        '</div>' +
        '<aside class="board-card"><h2>今日開機</h2><div class="board">' + board + '</div><p class="tagline">平台、預算、導演風格、對家卡司，全部隨機。</p></aside>' +
      '</div></section>' +
      '<section class="wall"><div class="wrap"><div class="wall-head"><h2>五個劇種，五種死法</h2><p>每個劇種的地點、角色、對白都不同。</p></div><div class="poster-grid">' + posters + '</div></div></section>' +
      '<section class="steps"><div class="wrap"><div class="stepcol"><b>01</b><h3>抽劇組</h3><p>隨機抽出劇種、平台、預算與導演。抽到爛劇組，也是命。</p></div>' +
        '<div class="stepcol"><b>02</b><h3>簽角色</h3><p>主角、反派、綠葉，起點完全不同。只有一次換劇組的機會。</p></div>' +
        '<div class="stepcol"><b>03</b><h3>拍到最後</h3><p>每集排練＋正式拍攝，場外事件隨時殺出。十二集後見真章。</p></div></div></section>';
    var hc = $("#heroCast");
    if(hc){ hc.innerHTML = "<span class=\"hc-label\">今日試鏡</span>" + ["a","b","c"].map(function(k){ return "<span class=\"hc-a\">" + avatarSvg("hero-" + todaySeed() + "-" + k, { glasses: k === "b" }) + "</span>"; }).join(""); }
    $("#startBtn").onclick = function(){ startRoll(); };
    if(resume){ $("#resumeBtn").onclick = function(){ state = saved; state.phase = "prep"; renderPrep(); }; }
  }

  // ---------- 抽劇組動畫 ----------
  function startRoll(){
    var settle = ((Date.now() ^ (Math.random() * 1e9)) >>> 0);
    var frame = 0;
    app.innerHTML =
      '<section class="roll-screen"><div class="wrap">' +
        '<div class="poster-kicker">CASTING</div>' +
        '<h1 class="roll-title">正在開機</h1>' +
        '<div class="roll-card" id="rollCard"></div>' +
        '<p class="roll-note">平台、預算、導演、對家，全部隨機。</p>' +
      '</div></section>';
    function paint(seed){
      var p = makeProduction(seed);
      var g = GENRES[p.genre];
      $("#rollCard").innerHTML = '<div class="rc-art">' + sceneSvg(g.art, p.seed) + '</div>' +
        '<div class="rc-body"><span class="chip">' + esc(g.name) + '</span><h2>《' + esc(p.title) + '》</h2>' +
        '<p>' + esc(p.studio) + ' · ' + esc(p.platform.name) + ' · ' + esc(p.budget.name) + '</p></div>';
    }
    paint(settle);
    rollTimer = setInterval(function(){
      frame++;
      paint((settle + frame * 2654435761) >>> 0);
      if(frame > 13){
        clearInterval(rollTimer); rollTimer = null;
        state = { phase: "contract", prod: makeProduction(settle), role: "lead", rerolls: 1, ep: 1, ended: false, log: [], pending: null };
        renderContract();
      }
    }, 95);
  }

  // ---------- 合約 ----------
  function roleStats(prod, rid){
    var r = ROLES[rid];
    var pl = prod.platform, b = prod.budget;
    return {
      rating: clamp(r.rating + (b.rating || 0) + (pl.rating || 0)),
      heat: clamp(r.heat + (pl.heat || 0) + prod.heatBias),
      rep: clamp(r.rep + (b.rep || 0) + (pl.rep || 0)),
      acting: clamp(r.acting + (prod.director.id === "auteur" ? 5 : 0))
    };
  }

  function renderContract(){
    var p = state.prod;
    var g = GENRES[p.genre];
    var roles = Object.keys(ROLES).map(function(k){
      var r = ROLES[k], st = roleStats(p, k);
      return '<button type="button" class="role" data-role="' + k + '" aria-pressed="' + (state.role === k) + '">' +
        '<b>' + r.name + '</b><span>' + r.blurb + '</span>' +
        '<em>收視 ' + st.rating + '・熱度 ' + st.heat + '・口碑 ' + st.rep + '・演技 ' + st.acting + '</em></button>';
    }).join("");
    var st = roleStats(p, state.role);
    app.innerHTML =
      '<section class="roll-screen"><div class="wrap">' +
        '<div class="poster-kicker">CONTRACT · ' + esc(p.code) + '</div>' +
        '<div class="contract">' +
          '<div class="contract-art">' + sceneSvg(g.art, p.seed) + '<div class="ca-title"><span class="chip">' + esc(g.name) + '</span><h1>《' + esc(p.title) + '》</h1><p>' + esc(p.studio) + '</p></div></div>' +
          '<div class="contract-body">' +
            '<div class="chips">' +
              '<span class="chip">' + esc(p.platform.name) + '</span>' +
              '<span class="chip">' + esc(p.budget.name) + '</span>' +
              '<span class="chip">' + esc(p.director.name) + '</span>' +
              '<span class="chip chip-rival">對家：' + esc(p.rival.name) + '</span>' +
            '</div>' +
            '<p class="director-note">' + esc(p.director.note) + '。' + esc(p.platform.note) + '。</p>' +
            '<div class="contract-cols">' +
              '<div><h2>你演邊個</h2><div class="role-list">' + roles + '</div></div>' +
              '<aside class="rival-card">' + avatarSvg("rival-" + p.seed, { glasses: true }) +
                '<div><b>' + esc(p.rival.name) + '</b><span>' + esc(p.rival.tag) + '</span><small>未開機已經搶緊你戲份</small></div></aside>' +
            '</div>' +
            '<div class="start-preview">開機數值：收視 <b>' + st.rating + '</b>・熱度 <b>' + st.heat + '</b>・口碑 <b>' + st.rep + '</b>・演技 <b>' + st.acting + '</b></div>' +
            '<div class="contract-actions">' +
              '<button class="ghost-btn" id="rerollBtn"' + (state.rerolls <= 0 ? ' disabled' : '') + '>換一齣（剩 ' + state.rerolls + ' 次）</button>' +
              '<button class="cta" id="signBtn">簽約，入劇組</button>' +
              '<button class="ghost-btn" id="homeBtn">唔拍，返首頁</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div></section>';
    Array.prototype.forEach.call(app.querySelectorAll(".role"), function(btn){
      btn.onclick = function(){ state.role = btn.getAttribute("data-role"); renderContract(); };
    });
    $("#rerollBtn").onclick = function(){
      if(state.rerolls <= 0) return;
      state.rerolls--;
      state.prod = makeProduction(((Date.now() ^ (Math.random() * 1e9)) >>> 0));
      renderContract();
    };
    $("#signBtn").onclick = signContract;
    $("#homeBtn").onclick = function(){ state = null; renderHome(); };
  }

  function signContract(){
    var p = state.prod;
    var st = roleStats(p, state.role);
    state = {
      phase: "prep", prod: p, role: state.role, ep: 1,
      rating: st.rating, heat: st.heat, rep: st.rep, acting: st.acting, stamina: 100,
      cast: { director: 50, writer: 50, rival: 45, assistant: 50 },
      log: [], pending: null, prep: null, ended: false
    };
    save(state);
    renderPrep();
  }

  function sceneBanner(g, seed){
    return '<div class="scene-banner">' + sceneSvg(g.art, seed) +
      '<div class="sb-cast"><span>' + avatarSvg("player-" + seed, {}) + '</span><span>' + avatarSvg("rival-" + seed, { glasses: true }) + '</span><span>' + avatarSvg("assist-" + seed, {}) + '</span></div></div>';
  }

  // ---------- 排練 ----------
  var PREPS = [
    { id: "rehearse", label: "留在現場排練", note: "演技 +3，體力 -10", acting: 3, stamina: -10 },
    { id: "social",   label: "同對家對戲",   note: "演技 +3、對家 +4，體力 -6", acting: 3, stamina: -6, cast: { rival: 4 } },
    { id: "rest",     label: "早收工休息",   note: "體力 +18", stamina: 18 }
  ];

  function renderPrep(){
    var p = state.prod, g = GENRES[p.genre], sc = SCENES[state.ep - 1];
    var opts = PREPS.map(function(o, i){
      var keys = ["A", "B", "C"];
      return '<button type="button" class="opt" data-prep="' + o.id + '" data-key="' + keys[i] + '"><span class="lab">' + o.label + '<small>' + o.note + '</small></span></button>';
    }).join("");
    app.innerHTML =
      '<section class="set">' +
        '<div class="setbar"><div class="wrap">' +
          '<span class="brand">我的短劇<em>人生</em></span>' +
          '<span class="epno">第 ' + state.ep + ' / ' + MAX_EP + ' 集　《' + esc(p.title) + '》</span>' +
          '<div class="meters">' + metricsHtml(state) + personalHtml(state) + '</div>' +
        '</div></div>' +
        '<div class="stage"><div class="wrap">' +
          '<article class="script-card">' +
            sceneBanner(g, p.seed + state.ep) +
            '<div class="slug">第 ' + state.ep + ' 集　' + esc(g.name) + '　／　開機前</div>' +
            '<h2>' + esc(sc.title) + '</h2>' +
            '<p class="scene-text">' + esc(fill(sc.text, g)) + '</p>' +
            '<h3 class="prep-q">開機之前，你點準備？</h3>' +
            '<div class="options">' + opts + '</div>' +
            '<p class="prep-tip">準備會改變演技與體力，直接影響本集可以揀咩演法。</p>' +
          '</article>' +
          '<aside class="aside">' +
            '<div class="cast-card"><h3>班底</h3>' + castHtml(state) + '</div>' +
            '<div class="tip-card"><h3>導演提示</h3><p>' + esc(p.director.note) + '。演技越高，收視回報越大，代價也越細。</p></div>' +
          '</aside>' +
        '</div></div>' +
      '</section>';
    Array.prototype.forEach.call(app.querySelectorAll(".opt"), function(btn){
      btn.onclick = function(){ choosePrep(btn.getAttribute("data-prep")); };
    });
  }

  function choosePrep(id){
    var o = null;
    for(var i = 0; i < PREPS.length; i++){ if(PREPS[i].id === id) o = PREPS[i]; }
    if(!o) return;
    state.acting = clamp(state.acting + (o.acting || 0));
    state.stamina = clamp(state.stamina + (o.stamina || 0), 0, 100);
    if(o.cast){ Object.keys(o.cast).forEach(function(k){ state.cast[k] = clamp(state.cast[k] + o.cast[k], 0, 99); }); }
    state.prep = { id: o.id, label: o.label, note: o.note };
    state.phase = "act";
    save(state);
    renderAct();
  }

  // ---------- 正式拍攝 ----------
  function renderAct(){
    var p = state.prod, g = GENRES[p.genre], sc = SCENES[state.ep - 1];
    var opts = sc.opts.map(function(o, i){
      var keys = ["A", "B", "C"];
      var out = outcomeFor(o);
      var cant = state.stamina < o.st;
      return '<button type="button" class="opt' + (cant ? ' cant' : '') + '" data-act="' + i + '" data-key="' + keys[i] + '"' + '' + '><span class="lab">' + esc(o.label) +
        '<small>' + esc(o.tag) + '　收視 ' + sign(out.r) + '・熱度 ' + sign(out.h) + '・口碑 ' + sign(out.p) + '・體力 -' + o.st + (cant ? '　（體力不足，硬上）' : '') + '</small></span></button>';
    }).join("");
    var prep = state.prep ? '<p class="prep-done">開機前：' + esc(state.prep.label) + '（' + esc(state.prep.note) + '）</p>' : '';
    app.innerHTML =
      '<section class="set">' +
        '<div class="setbar"><div class="wrap">' +
          '<span class="brand">我的短劇<em>人生</em></span>' +
          '<span class="epno">第 ' + state.ep + ' / ' + MAX_EP + ' 集　《' + esc(p.title) + '》</span>' +
          '<div class="meters">' + metricsHtml(state) + personalHtml(state) + '</div>' +
        '</div></div>' +
        '<div class="stage"><div class="wrap">' +
          '<article class="script-card">' +
            sceneBanner(g, p.seed + state.ep * 7) +
            '<div class="slug">第 ' + state.ep + ' 集　' + esc(g.name) + '　／　正式拍攝</div>' +
            '<h2>' + esc(sc.title) + '</h2>' +
            '<p class="scene-text">' + esc(fill(sc.text, g)) + '</p>' +
            prep +
            '<h3 class="prep-q">這一場，你點演？</h3>' +
            '<div class="options">' + opts + '</div>' +
            '<p class="prep-tip">演技會放大收視回報、減少口碑損失；體力不足時表現會打折。</p>' +
          '</article>' +
          '<aside class="aside">' +
            '<div class="cast-card"><h3>班底</h3>' + castHtml(state) + '</div>' +
            '<div class="tip-card"><h3>你的狀態</h3><p>演技 <b>' + state.acting + '</b>・體力 <b>' + state.stamina + '</b><br>' + (state.stamina < 30 ? '體力見底，這集風險很高。' : '還撐得住。') + '</p></div>' +
          '</aside>' +
        '</div></div>' +
      '</section>';
    Array.prototype.forEach.call(app.querySelectorAll(".opt"), function(btn){
      btn.onclick = function(){ chooseAct(parseInt(btn.getAttribute("data-act"), 10)); };
    });
  }

  function outcomeFor(o){
    var pos = Math.min(1.18, 0.72 + state.acting / 220);
    var neg = Math.max(0.85, 1.28 - state.acting / 200);
    if(state.stamina < 30){ pos -= 0.12; neg += 0.12; }
    if(state.stamina < o.st){ pos -= 0.18; neg += 0.18; }
    var d = state.prod.director;
    var ratingW = d.ratingW || 1, repW = d.repW || 1;
    var r = o.r >= 0 ? o.r * pos * ratingW : o.r * neg;
    var h = o.h >= 0 ? o.h * pos : o.h * neg;
    var p = o.p >= 0 ? o.p * pos * repW : o.p * neg;
    if(d.id === "auteur" && state.acting < 45){ p -= 1; }
    return { r: Math.round(r), h: Math.round(h), p: Math.round(p) };
  }

  function chooseAct(i){
    var sc = SCENES[state.ep - 1], o = sc.opts[i];
    if(!o) return;
    var out = outcomeFor(o);
    var before = { rating: state.rating, heat: state.heat, rep: state.rep };
    state.rating = clamp(state.rating + out.r);
    state.heat = clamp(state.heat + out.h);
    state.rep = clamp(state.rep + out.p);
    state.stamina = clamp(state.stamina - o.st, 0, 100);
    Object.keys(o.cast || {}).forEach(function(k){ state.cast[k] = clamp(state.cast[k] + o.cast[k], 0, 99); });
    if(state.stamina <= 0){ state.rep = clamp(state.rep - 2); }
    state.log.unshift({ ep: state.ep, title: sc.title, choice: o.label, tag: o.tag, gain: out.r, rating: state.rating, prep: state.prep ? state.prep.label : "" });
    state.pending = { before: before, i: i };
    var ev = rollEvent();
    save(state);
    if(ev && ev.choices){ renderEvent(ev); }
    else { if(ev && ev.apply) ev.apply(state); clampMetrics(state); save(state); renderResolve(ev ? ev.text : null, null); }
  }

  // ---------- 場外事件 ----------
  var EVENTS = [
    { id: "leak", w: 13, text: "路透照外流，未播先熱。", apply: function(s){ s.heat += 4; } },
    { id: "sponsor", w: 11, text: "贊助商要求加置入，導演照單全收。", choices: [
      { label: "照拍，錢要緊", r: 4, h: 1, p: -4, cast: { director: 1 } },
      { label: "同導演反映", r: 0, h: 1, p: 4, cast: { director: 2, writer: 1 } },
      { label: "暗中減走產品鏡頭", r: 2, h: 2, p: -1, cast: { assistant: 2 } }
    ] },
    { id: "rumor", w: 12, text: "記者追問你同對家的緋聞。", choices: [
      { label: "認愛，衝熱度", r: 2, h: 7, p: -3, cast: { rival: -2 } },
      { label: "否認，保持體面", r: 0, h: -2, p: 4 },
      { label: "幽默帶過", r: 1, h: 3, p: 2 }
    ] },
    { id: "late", w: 10, text: "對家遲到三個鐘，全組等佢一個。", choices: [
      { label: "幫佢講好話", r: 1, h: 1, p: 3, cast: { rival: 6 } },
      { label: "同導演投訴", r: 1, h: 3, p: 1, cast: { rival: -6, director: 2 } },
      { label: "唔出聲，繼續等", r: 0, h: 1, p: 1, cast: { director: 1 } }
    ] },
    { id: "push", w: 10, text: "導演臨時加你一場戲，剪接都幫你留位。", apply: function(s){ s.rating += 3; s.cast.director = clamp(s.cast.director + 2, 0, 99); } },
    { id: "smear", w: 9, cond: function(s){ return s.cast.rival < 45; }, text: "對家發通稿踩你，話你靠關係入組。", apply: function(s){ s.heat -= 3; s.rep -= 2; s.cast.rival = clamp(s.cast.rival - 2, 0, 99); } },
    { id: "cover", w: 8, text: "助理幫你爭到一本雜誌封面。", apply: function(s){ s.heat += 3; s.cast.assistant = clamp(s.cast.assistant + 2, 0, 99); } },
    { id: "rewrite", w: 8, text: "編劇連夜改你結局，話原本嗰版太悶。", apply: function(s){ s.heat += 2; s.rep -= 1; s.cast.writer = clamp(s.cast.writer - 2, 0, 99); } }
  ];

  function rollEvent(){
    var d = state.prod.director;
    var chance = 0.5 * (d.chaos || 1);
    if(Math.random() > chance) return null;
    var pool = EVENTS.filter(function(e){ return !e.cond || e.cond(state); });
    var total = pool.reduce(function(a, e){ return a + e.w; }, 0);
    var r = Math.random() * total;
    for(var i = 0; i < pool.length; i++){ r -= pool[i].w; if(r <= 0) return pool[i]; }
    return pool[pool.length - 1];
  }

  function renderEvent(ev){
    var modal = document.createElement("div");
    modal.className = "scrim";
    modal.id = "sd-event";
    var btns = ev.choices.map(function(c, i){
      return '<button type="button" class="opt ev-opt" data-c="' + i + '" data-key="' + ["A","B","C"][i] + '"><span class="lab">' + esc(c.label) +
        '<small>收視 ' + sign(c.r || 0) + '・熱度 ' + sign(c.h || 0) + '・口碑 ' + sign(c.p || 0) + '</small></span></button>';
    }).join("");
    modal.innerHTML = '<div class="card event-card"><div class="chip">場外事件</div><h2>' + esc(ev.text) + '</h2><div class="options">' + btns + '</div></div>';
    document.body.appendChild(modal);
    Array.prototype.forEach.call(modal.querySelectorAll(".ev-opt"), function(b){
      b.onclick = function(){
        var c = ev.choices[parseInt(b.getAttribute("data-c"), 10)];
        state.rating = clamp(state.rating + (c.r || 0));
        state.heat = clamp(state.heat + (c.h || 0));
        state.rep = clamp(state.rep + (c.p || 0));
        Object.keys(c.cast || {}).forEach(function(k){ state.cast[k] = clamp(state.cast[k] + c.cast[k], 0, 99); });
        save(state);
        modal.remove();
        renderResolve(ev.text, c.label);
      };
    });
  }

  function sign(n){ return (n > 0 ? "+" : "") + n; }

  function castReaction(){
    var d = state.cast;
    var bestKey = "director", bestV = -1, worstKey = "director", worstV = 999;
    Object.keys(d).forEach(function(k){ if(d[k] > bestV){ bestV = d[k]; bestKey = k; } if(d[k] < worstV){ worstV = d[k]; worstKey = k; } });
    function nm(k){ for(var i = 0; i < CAST_META.length; i++){ if(CAST_META[i].id === k) return CAST_META[i].name; } return k; }
    var lines = [];
    if(d.director >= 62) lines.push("導演話你識做戲，下場加你一個特寫。"); else if(d.director <= 35) lines.push("導演皺眉，話你唔跟劇本。");
    if(d.writer >= 62) lines.push("編劇私下話，下一版會寫多場畀你。"); else if(d.writer <= 35) lines.push("編劇改咗你兩句對白。");
    if(d.rival <= 30) lines.push("對家喺化妝間冇同你講嘢。");
    if(d.assistant >= 65) lines.push("助理幫你擋咗兩個訪問。");
    if(!lines.length) lines.push(nm(bestKey) + "暫時最撐你（" + bestV + "），" + nm(worstKey) + "仲觀察緊（" + worstV + "）。");
    return lines[0];
  }

  function renderResolve(eventText, eventChoice){
    var p = state.pending, before = p.before;
    var sc = SCENES[state.ep - 1], o = sc.opts[p.i];
    var dr = state.rating - before.rating, dh = state.heat - before.heat, dp = state.rep - before.rep;
    var last = state.ep >= MAX_EP;
    var modal = document.createElement("div");
    modal.className = "scrim";
    modal.id = "sd-resolve";
    modal.innerHTML =
      '<div class="card"><h2>第 ' + state.ep + ' 集收視出爐</h2>' +
        '<p class="lead">你揀咗：' + esc(o.label) + '</p>' +
        '<div class="deltas">' +
          '<span class="delta ' + (dr >= 0 ? "up" : "down") + '">收視 ' + sign(dr) + '</span>' +
          '<span class="delta ' + (dh >= 0 ? "up" : "down") + '">熱度 ' + sign(dh) + '</span>' +
          '<span class="delta ' + (dp >= 0 ? "up" : "down") + '">口碑 ' + sign(dp) + '</span>' +
          '<span class="delta down">體力 -' + o.st + '</span>' +
        '</div>' +
        (eventText ? '<p class="event-line"><b>場外</b>　' + esc(eventText) + (eventChoice ? '　→　' + esc(eventChoice) : '') + '</p>' : '') +
        '<p class="event-line"><b>班底反應</b>　' + esc(castReaction()) + '</p>' +
        '<button class="next" id="nextEp">' + (last ? "看最終評價" : "下一集") + '</button>' +
      '</div>';
    document.body.appendChild(modal);
    $("#nextEp").onclick = function(){
      modal.remove();
      if(last){ state.ended = true; save(state); renderEnding(); }
      else { state.ep++; state.prep = null; state.pending = null; state.phase = "prep"; save(state); renderPrep(); }
    };
  }

  function endingFor(score, rep){
    var e;
    if(score >= 84) e = { rank: "S", name: "爆紅", text: "電視台即刻訂第二季，你由海報角落搬去正中間。" };
    else if(score >= 68) e = { rank: "A", name: "站穩", text: "撐到最後一集，下一季有你個位。" };
    else if(score >= 50) e = { rank: "B", name: "普通", text: "劇播完，討論區兩頁就沉。你繼續等下一通電話。" };
    else e = { rank: "C", name: "被砍", text: "第十二集未播完就被抽起，網上只剩幾張截圖。" };
    if(rep < 25 && e.rank !== "C"){
      var down = { S: ["A", "站穩", "收視再好，口碑太差，電視台臨門收回第二季。"], A: ["B", "普通", "口碑拖累，最後只換到一個普通結局。"], B: ["C", "被砍", "口碑太差，電視台提早抽起。"] }[e.rank];
      e = { rank: down[0], name: down[1], text: down[2], dragged: true };
    }
    return e;
  }

  function renderEnding(){
    var p = state.prod, g = GENRES[p.genre];
    var score = Math.round(state.rating * 0.40 + state.heat * 0.30 + state.rep * 0.30);
    score = Math.max(0, Math.min(100, score));
    var e = endingFor(score, state.rep);
    var b = saveBest({ score: score, rank: e.rank, genre: p.genre, role: state.role, at: Date.now() });
    var top = state.log.slice().sort(function(a, b2){ return Math.abs(b2.gain) - Math.abs(a.gain); }).slice(0, 3);
    var list = top.map(function(l){ return '<li>第' + l.ep + '集・' + esc(l.title) + '：' + esc(l.choice) + '</li>'; }).join("");
    var extra = [];
    if(state.rep < 40) extra.push("收視救得返，但口碑太低，訪問要小心講嘢。");
    if(state.cast.rival <= 30) extra.push("對家喺訪問暗踩你一句，熱搜掛咗半日。");
    if(state.cast.director <= 35) extra.push("導演話下季未必預你。");
    if(state.cast.writer >= 70) extra.push("編劇話下套劇本留咗個位畀你。");
    if(state.cast.assistant >= 70) extra.push("助理幫你開咗個 fan page，追蹤數唔錯。");
    app.innerHTML =
      '<section class="cast-screen"><div class="wrap" style="max-width:780px">' +
        '<div class="poster-kicker">SEASON FINALE · ' + esc(p.code) + '</div>' +
        '<h2 style="margin-bottom:2px">《' + esc(p.title) + '》　全劇終</h2>' +
        '<p class="roster-note">' + esc(g.name) + ' · ' + esc(p.platform.name) + ' · ' + esc(p.director.name) + ' · ' + esc(ROLES[state.role].name) + '</p>' +
        '<div class="card" style="max-width:none">' +
          '<div class="rank">' + e.rank + '</div>' +
          '<p class="rank-name">' + e.name + '・' + score + ' 分</p>' +
          '<p class="end-stats">收視 ' + state.rating + '　熱度 ' + state.heat + '　口碑 ' + state.rep + '　演技 ' + state.acting + '</p>' +
          '<p class="lead">' + e.text + '</p>' + (e.dragged ? '<p class="share-note">口碑太低，評級被降一級。</p>' : '') +
          (extra.length ? '<p class="event-line">' + extra.map(esc).join("<br>") + '</p>' : '') +
          '<h3 style="margin:16px 0 6px;font-size:13px;letter-spacing:.12em;color:#8a6a5f">名場面</h3>' +
          '<ul class="best-list">' + (list || '<li>冇乜特別。</li>') + '</ul>' +
          '<p class="share-note">歷史最佳：' + b.rank + '・' + b.score + ' 分。換個劇組、換個角色，再拍一季。</p>' +
          '<button class="next" id="againBtn">再抽一齣</button>' +
          '<button class="ghost-btn" id="homeBtn" style="margin-top:10px;width:100%">回首頁</button>' +
        '</div>' +
      '</div></section>';
    $("#againBtn").onclick = function(){ clearSave(); state = null; renderHome(); };
    $("#homeBtn").onclick = function(){ clearSave(); state = null; renderHome(); };
  }

  // ---------- 啟動 ----------
  function init(){
    app = $("#app");
    var saved = load();
    if(saved && !saved.ended && saved.prod && saved.ep >= 1 && saved.ep <= MAX_EP){
      state = saved;
      if(state.phase === "act" && state.prep){ renderAct(); }
      else { state.phase = "prep"; renderPrep(); }
      return;
    }
    state = null;
    renderHome();
  }

  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
