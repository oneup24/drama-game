/* 場面池 —— 每局由呢個池抽 10 個，所以兩局唔會一樣 */
window.SD_SCENES = [
  /* ---------- 童年 3–12 ---------- */
  { id:"talent", band:[3,8], title:"天才測試", where:"祖屋大廳", scene:"hall",
    text:"家族為你安排咗第一個測試：背《孫子兵法》。你背咗《抖音熱門一百首》前三十秒。\n\n太爺坐喺正中，九十二歲，等你開口。{排行句}",
    narr:"九十二歲嘅太爺坐喺正中，等你開口。全屋人都在等你。",
    sys:"任務：令全屋人相信你是天才。獎勵：未知。",
    opts:[
      {label:"當場背真嘅，仲順手改咗兩句", tag:"開掛", res:"太爺聽完，把家傳玉璽交咗畀你。第二日，佢安心走咗。", e:{fame:10, family:2}},
      {label:"扮蠢，流口水", tag:"扮豬", res:"家族放鬆咗對你嘅期待。你得到人生最珍貴嘅嘢：無人管。", e:{fame:-6, money:200}, f:"free"},
      {label:"背到一半停低，問：『點解要爭？』", tag:"中二", res:"全場靜咗。你阿爸第一次覺得自己個仔有啲嘢。", e:{family:6, fame:2}},
      {label:"問可唔可以背英文版", tag:"裝逼", res:"你背到莎士比亞版本。太爺懷疑自己請錯老師。", e:{fame:4, money:200}}
    ]},
  { id:"tissue", band:[5,10], title:"一張紙巾", where:"幼稚園", scene:"school",
    text:"隔籬位女仔遞咗張紙巾畀你。你塊面有鼻涕。\n\n呢個世界，未有人遞過紙巾畀你。",
    narr:"隔籬位女仔遞咗張紙巾畀你。你塊面有鼻涕。",
    sys:"提示：呢個女仔會出現三次。呢次係第一次。",
    opts:[
      {label:"即場簽一張支票畀佢", tag:"霸總", res:"佢望住張支票，再望住你：「你係咪有病？」", e:{money:-300, fame:-2}, f:"tissue"},
      {label:"送一粒鑽石", tag:"狗血", res:"佢吞咗粒鑽石。救護車嚟嗰陣，你第一次覺得心痛。", e:{fame:4, family:-2}, f:"tissue"},
      {label:"記住佢個名，唔出聲", tag:"深情", res:"你記住咗。二十年後你會後悔自己當時冇講嘢。", e:{family:2}, f:"tissue", g:["tissue"], love:1},
      {label:"接過紙巾，再遞返一張畀佢", tag:"溫柔", res:"你哋互相抹鼻。全班同學覺得你哋有病。", e:{family:4, fame:-1}, f:"tissue", g:["tissue"], love:1}
    ]},
  { id:"audition", band:[4,11], title:"第一次上鏡", where:"片場", scene:"corridor",
    text:"你阿爸安排你拍一個廣告。導演話：「企定，笑，唔好講嘢。」\n\n你企咗四個鐘。",
    narr:"你企咗四個鐘，導演仲未嗌 action。",
    sys:"提示：呢條廣告會播足十年。",
    opts:[
      {label:"照做，笑足四個鐘", tag:"乖", res:"廣告播咗十年。全城都記得你嗰個笑容，冇人記得你個名。", e:{fame:8, family:2}},
      {label:"即興加一句對白", tag:"搶戲", res:"導演鬧咗你半個鐘，然後用咗嗰句。", e:{fame:6, chaos:4, money:200}},
      {label:"喊，話要返屋企", tag:"真性情", res:"你阿爸第一次抱你。廣告換咗人拍，但嗰日你記得。", e:{family:8, fame:-4}},
      {label:"問導演：我可唔可以講真話", tag:"早熟", res:"導演呆咗，然後叫編劇改稿。你嘅第一句台詞係自己寫嘅。", e:{fame:4, family:2, sanity:2}, f:"firstline"}
    ]},
  { id:"parentsday", band:[6,12], title:"家長日", where:"學校", scene:"school",
    text:"老師同你阿爸講：「你個仔唔合群。」你阿爸望住你，等你解釋。",
    narr:"老師講完之後，你阿爸冇出聲。",
    sys:"提示：全班家長都在望住。",
    opts:[
      {label:"話老師針對你", tag:"反擊", res:"你阿爸信咗你。老師以後唔再點你名。", e:{family:4, fame:-2, chaos:2}},
      {label:"承認，話自己唔識同人相處", tag:"坦白", res:"你阿爸沉默咗一陣，然後話：「我都係。」", e:{family:8, fame:2}},
      {label:"當場背晒全班同學嘅名", tag:"天才", res:"老師啞咗。家長開始問你阿爸點教。", e:{fame:8, family:-2}},
      {label:"話：我唔需要合群，我需要贏", tag:"霸總", res:"你阿爸笑咗，老師面色好難睇。", e:{fame:6, family:-4, money:100}}
    ]},
  { id:"dog", band:[5,12], title:"一隻狗", where:"屋企後園", scene:"school",
    text:"後園有隻狗跟你返嚟。你阿媽話唔准養。你阿爸話：「你自己決定。」",
    narr:"隻狗坐喺門口，唔走。",
    sys:"提示：呢個決定冇得撤銷。",
    opts:[
      {label:"收留佢，幫佢改名", tag:"溫柔", res:"你叫佢「阿寶」。佢陪你到第十二集。", e:{family:6, sanity:6}, f:"dog", love:1},
      {label:"趕走佢，怕麻煩", tag:"現實", res:"你關門嗰刻，佢望住你。你之後冇再養過任何嘢。", e:{sanity:-4, family:-2}},
      {label:"交畀工人處理", tag:"少爺", res:"第二日你見到佢喺花園，工人偷偷養咗。", e:{money:-100, family:2}},
      {label:"帶佢去公司，話佢係你助理", tag:"荒謬", res:"全公司叫隻狗「助理先生」。會議記錄由佢負責。", e:{fame:6, chaos:6, money:200}, f:"dogboss"}
    ]},
  { id:"birthday", band:[7,13], title:"生日會", where:"飯廳", scene:"dining",
    text:"你生日。全屋佈置好，蛋糕有三層。\n\n到咗夜晚八點，一個同學都冇嚟。",
    narr:"蛋糕上面支蠟燭燒到剩一半。",
    sys:"提示：你阿爸包咗成間餐廳，但冇派帖。",
    opts:[
      {label:"自己吹蠟燭，自己拍手", tag:"硬淨", res:"你拍咗三次手。工人跟住拍。你記住呢個聲。", e:{sanity:4, fame:-2, family:2}},
      {label:"叫司機車你去每個同學屋企", tag:"霸總", res:"你逐個屋企敲門。三個同學上咗車。", e:{money:-500, fame:6, family:-2}},
      {label:"打電話鬧你阿爸", tag:"爆發", res:"你阿爸趕返嚟，帶咗一個蛋糕。你冇食。", e:{family:-8, sanity:-4, chaos:4}},
      {label:"將個蛋糕送畀樓下看更", tag:"溫柔", res:"看更喊咗。你之後每年生日都去佢屋企。", e:{family:4, sanity:6}, f:"watchman"}
    ]},

  /* ---------- 少年 12–20 ---------- */
  { id:"kidnap", band:[10,16], title:"綁架", where:"貨車尾", scene:"truck",
    text:"你被綁喺貨車尾，膠紙封口。綁匪除口罩——係你阿爸個司機。\n\n佢手震。你反而冷靜。",
    narr:"綁匪手震。你反而冷靜。呢一刻冇人幫到你。",
    sys:"任務：活住返去。失敗懲罰：刪檔。",
    opts:[
      {label:"談判：我幫你加人工", tag:"談判", res:"你哋喺貨車尾傾咗兩個鐘合約條款。最後佢放你走，仲幫你開車門。", e:{fame:6, money:200}, f:"driver"},
      {label:"扮窮，話自己只係司機個仔", tag:"扮豬", res:"佢信咗，仲請你食飯。你食完之後報警。", e:{fame:4, family:-2}},
      {label:"反收買：我出雙倍", tag:"霸總", res:"佢收咗錢。三年後佢做咗你私人保鑣，救過你一次。", e:{money:-600, family:4}, f:"guard"},
      {label:"同綁匪講：你老婆打過電話嚟", tag:"攻心", res:"佢手一鬆。你跳車，仲記得幫佢關門。", e:{fame:4, family:2, sanity:-4}}
    ]},
  { id:"coffee", band:[13,19], title:"一杯咖啡", where:"校園走廊", scene:"corridor",
    text:"一個窮學生撞跌你杯咖啡，濺到你件二十萬嘅西裝。全校靜晒，等緊你嗰一巴掌。",
    narr:"全校靜晒，等緊你嗰一巴掌。",
    sys:"提示：全校三千人拎住手機。",
    opts:[
      {label:"潑返佢", tag:"打臉", res:"你潑得比佢更準。全場拍手。你阿爸喺報紙見到，買起咗間學校。", e:{fame:8, family:-4, money:200}},
      {label:"原諒佢，仲幫佢交學費", tag:"洗白", res:"全校話你扮嘢。三個月後佢考咗全年第一，企喺你隔籬。", e:{fame:-4, family:6}, f:"poor"},
      {label:"捉住佢隻手，問佢叫咩名", tag:"狗血", res:"佢報咗個名。你記住咗。", e:{fame:-2, family:2}, f:"poor", love:2},
      {label:"用西裝抹乾佢塊面", tag:"反差", res:"你件二十萬嘅西裝變成抹布。全校傳咗三個月。", e:{family:5, fame:3}}
    ]},
  { id:"viral", band:[13,18], title:"被人拍咗上網", where:"校門口", scene:"corridor",
    text:"有人偷拍你喺校門口鬧司機，片段上咗熱搜。留言一萬條，一半話你囂張，一半話你靚。",
    narr:"你手機響到冇電。",
    sys:"提示：公關建議你三日內唔好出街。",
    opts:[
      {label:"拍片道歉，講足三分鐘", tag:"公關", res:"道歉片點擊高過原片。你學識咗一件事：鏡頭要自己揸。", e:{fame:6, family:2}},
      {label:"一句都唔回應", tag:"沉默", res:"三日後冇人再提。但你個名永遠連住「囂張」兩個字。", e:{fame:-2, sanity:2}},
      {label:"公開個司機嘅錄音", tag:"反殺", res:"風向反轉。司機被炒，你阿爸讚你做得好。", e:{fame:8, chaos:8, family:2}},
      {label:"去留言下面逐個回", tag:"上癮", res:"你回到凌晨四點。有人開始叫你「回覆王」。", e:{fame:4, sanity:-6, chaos:4}, f:"replyall"}
    ]},
  { id:"firstlove", band:[13,18], title:"初戀", where:"天台", scene:"school",
    text:"有人喺天台等你。佢話：「我唔理你係邊個。」\n\n你知佢係邊個。",
    narr:"天台好大風。佢講完之後等你答。",
    sys:"提示：你阿爸嘅司機喺樓下等緊。",
    opts:[
      {label:"答：咁我唔做邊個，我做你隔籬嗰個", tag:"純愛", res:"你哋企到天黑。司機喺樓下等咗兩個鐘，冇催。", e:{family:4, sanity:8}, love:2, f:"truelove"},
      {label:"答：你唔知我係邊個，好危險", tag:"現實", res:"佢笑咗，然後走咗。你冇追。", e:{sanity:-4, fame:2}},
      {label:"唔答，攬住佢", tag:"狗血", res:"第二日全校都知。你阿爸第三日都知。", e:{fame:8, family:-6, chaos:6}},
      {label:"約佢去你屋企，見你阿爸", tag:"硬碰", res:"你阿爸全程冇出聲。佢走嗰陣，你阿爸話：「呢個唔錯。」", e:{family:6, fame:2}, f:"familyapprove"}
    ]},
  { id:"subject", band:[15,19], title:"選科", where:"書房", scene:"study",
    text:"你阿爸擺咗份表格喺檯面：醫科、法律、商科。{排行句}\n\n冇「其他」呢個選項。",
    narr:"表格上面三格，冇第四格。",
    sys:"提示：呢張表會決定你之後十年嘅飯局話題。",
    opts:[
      {label:"填醫科", tag:"聽話", res:"你讀咗三年，然後發現自己暈血。", e:{family:6, money:400, sanity:-6}},
      {label:"填法律", tag:"安全", res:"你讀完，考到牌，冇打過一場官司。", e:{family:4, money:600}},
      {label:"自己加第四格：演藝", tag:"叛逆", res:"你阿爸望咗好耐，然後簽名。佢話：「做得唔好就返嚟。」", e:{family:-6, fame:10, money:-200}, f:"acting"},
      {label:"乜都唔填，離家", tag:"出走", res:"你走咗三個月。返嚟嗰日，表格仲喺檯面。", e:{family:-10, sanity:4, money:-300}, f:"runaway18"}
    ]},
  { id:"club", band:[17,20], title:"夜店", where:"後巷", scene:"alley",
    text:"有人帶你去夜店。閃燈、香檳、三個唔識嘅人叫你「老闆」。\n\n你第一次覺得，唔做自己好舒服。",
    narr:"音樂大到聽唔到自己講嘢。",
    sys:"提示：有人在拍。",
    opts:[
      {label:"飲到斷片", tag:"失控", res:"你第二朝喺車尾醒。司機話你唱咗半個鐘。片段喺群組傳咗。", e:{fame:6, sanity:-8, chaos:10}, f:"wildnight"},
      {label:"簽單走人，請全場", tag:"少爺", res:"帳單六位數。全場叫你好人。你阿爸第二日打嚟問。", e:{money:-800, fame:8, family:-2}},
      {label:"坐喺角落睇人", tag:"觀察", res:"你睇咗三個鐘。你學到啲嘢，關於人點樣假裝開心。", e:{sanity:2, fame:2}, f:"observer"},
      {label:"帶走一個人，唔問名", tag:"危險", res:"你哋喺車入面坐咗兩個鐘，講咗好多真話。之後冇再見。", e:{sanity:6, chaos:4}, love:1}
    ]},

  /* ---------- 成年 20–33 ---------- */
  { id:"dna", band:[15,21], title:"一份報告", where:"書房", scene:"study",
    text:"你阿爸叫你入書房。佢遞咗一份 DNA 報告。\n\n你唔係親生。",
    narr:"你阿爸遞咗份報告過嚟。你唔係親生。",
    sys:"任務：決定你要唔要呢個姓。",
    opts:[
      {label:"驗多次，驗到係為止", tag:"執著", res:"你驗咗七次。第七次嗰份報告，簽名係你阿爸自己。", e:{fame:6, family:-6, money:-200}},
      {label:"認，繼續做少爺", tag:"現實", res:"你阿爸拍你膊頭。你哋兩個都知，呢件事以後唔會再提。", e:{family:8, fame:-2}, f:"keepName"},
      {label:"離家，自己創業", tag:"逆襲", res:"你拎住一張卡走。卡入面有八千億，你阿爸冇停過你。", e:{money:400, family:-8}, f:"selfmade"},
      {label:"問佢：你其實想我係唔係親生", tag:"直球", res:"你阿爸沉默咗一分鐘，然後講：「我想。」", e:{family:10, money:-400}}
    ]},
  { id:"firstmoney", band:[20,24], title:"第一桶金", where:"寫字樓", scene:"office",
    text:"你賺到第一個一億。財務總監問你：「入邊個戶口？」\n\n你未想過呢個問題。",
    narr:"財務總監等緊你答。",
    sys:"提示：呢個決定會跟你到最後。",
    opts:[
      {label:"入自己戶口", tag:"務實", res:"你第一次覺得錢係自己嘅。", e:{money:800, family:-2}},
      {label:"入家族公司", tag:"聽話", res:"你阿爸喺董事會提咗你個名。你阿妹面色好難睇。", e:{family:8, money:-200}, f:"familyfund"},
      {label:"派畀員工", tag:"洗白", res:"全公司叫你老闆。你阿爸話你唔識做生意。", e:{fame:8, money:-400, family:4}},
      {label:"捐晒出去，唔留名", tag:"怪", res:"報紙寫「神秘善長」。你阿媽話：「你係咪傻？」", e:{fame:10, money:-600, sanity:6}, f:"anon"}
    ]},
  { id:"reunion", band:[21,27], req:{items:["tissue"]}, title:"舊同學聚會", where:"會所", scene:"banquet",
    text:"中學同學聚會。當年撞跌你杯咖啡嗰個，而家坐你對面。\n\n佢話：「我其實想同你講對唔住。」\n\n{回想}",
    narr:"全檯靜咗。",
    sys:"提示：呢個人會記住你點答。",
    opts:[
      {label:"話：我唔記得咗", tag:"體面", res:"佢鬆一口氣。你其實記得。", e:{family:4, fame:2}},
      {label:"話：唔使對唔住，你當年救咗我", tag:"反轉", res:"你講咗原因。佢呆咗。全檯人第一次認真聽你講嘢。", e:{family:6, fame:4}, f:"coffeefriend"},
      {label:"要佢當眾道歉三次", tag:"羞辱", res:"佢照做。全檯人之後冇再約你。", e:{fame:4, family:-8, chaos:6}},
      {label:"幫佢介紹份工", tag:"提攜", res:"佢做咗你公司嘅人。三年後佢救咗你一單生意。", e:{money:200, family:4}, f:"hiredold"}
    ]},
  { id:"chairman", band:[18,24], req:{items:["company"]}, title:"主席位", where:"集團總部", scene:"office",
    text:"你坐上主席位。第一個決定：集團要裁三千人。\n\n會議室得你一個。窗外落雨。",
    narr:"會議室得你一個。窗外落雨。",
    sys:"提示：呢個決定會跟你到最後一集。",
    opts:[
      {label:"裁，全部裁", tag:"霸總", res:"股價升 18%。三千個家庭嘅燈，當晚同時熄咗。", e:{money:1000, family:-2, fame:4, chaos:6}, f:"layoff"},
      {label:"全部加薪，錢我出", tag:"洗白", res:"你賣咗兩架私人飛機。股東罵咗你三個鐘，員工叫你老闆。", e:{money:-800, family:8, fame:6}},
      {label:"宣佈集團轉做短劇平台", tag:"中二", res:"全城覺得你癲。半年後，全城都在拍短劇。", e:{money:200, fame:10}, f:"drama"},
      {label:"宣佈總部搬去你屋企樓下", tag:"荒謬", res:"全城記者去到你屋企樓下。你阿媽好開心。", e:{family:6, fame:6, chaos:4}}
    ]},
  { id:"engagement", band:[21,26], req:{tags:["rich"]}, title:"訂婚宴", where:"{城}會所", scene:"banquet",
    text:"你阿爸幫你訂咗婚。對方係另一個家族嘅女，你未見過。\n\n今晚就見。你可以帶另一個人去。",
    narr:"今晚就見。你可以帶另一個人去。",
    sys:"提示：宴會廳有十七部手機在直播。",
    opts:[
      {label:"照訂，門當戶對", tag:"現實", res:"你喺宴會上第一次見到佢。佢同你講嘅第一句：「我唔會愛你。」", e:{money:800, family:4, fame:2}},
      {label:"當場逃婚", tag:"甩門", res:"你由二樓跳落泳池。全城記者追咗你三條街。", e:{fame:6, family:-8, money:-200}, f:"runaway"},
      {label:"帶一個窮朋友出席", tag:"狗血", res:"你阿爸塊面由紅變白。你朋友反而同佢傾得好好。", e:{family:-6, fame:8}, f:"poorPublic"},
      {label:"台上宣佈：我要收購你間公司", tag:"霸總", res:"對方阿爸心臟病發。你阿爸第一次拍手。", e:{fame:10, family:-6, money:400}}
    ]},
  { id:"charity", band:[24,30], req:{tags:["rich"]}, title:"慈善晚宴", where:"酒店宴會廳", scene:"banquet",
    text:"你係晚宴主禮嘉賓。主持人介紹你：「一個由零開始嘅傳奇。」\n\n全場拍手。你阿爸坐第一排。",
    narr:"主持人講完，燈光打喺你身上。",
    sys:"提示：呢晚嘅捐款數字會上報紙。",
    opts:[
      {label:"捐一個你其實冇嘅數", tag:"面子", res:"你認捐咗。第二日報紙寫足一版。你之後要用三個月填返。", e:{fame:10, money:-600, chaos:4}},
      {label:"捐得少，但講真話", tag:"誠實", res:"你講咗自己其實做过啲乜。台下靜咗，然後拍手拍得更大聲。", e:{fame:6, family:4, sanity:4}},
      {label:"拉你阿爸上台", tag:"家族", res:"你阿爸講咗五分鐘，全部人以為你哋好和睦。", e:{family:8, fame:4}},
      {label:"中途離場", tag:"失禮", res:"報紙寫「耍大牌」。你阿爸打咗三次電話。", e:{fame:-6, family:-6, sanity:6}}
    ]},
  { id:"amnesia", band:[21,28], title:"失憶", where:"醫院", scene:"hospital",
    text:"你撞車。醒返之後，醫生話你失憶。\n\n你其實記得晒——記得撞你嗰架車係邊個嘅。",
    narr:"你其實記得晒。問題係，你要唔要扮唔記得？",
    sys:"任務：唔好畀人知你記得。",
    opts:[
      {label:"真失憶，乜都扮唔記得", tag:"逃避", res:"你放低咗好多事。包括你阿妹做過嘅事。", e:{family:-2, fame:-4, sanity:6}, f:"amnesia"},
      {label:"扮失憶，暗中查", tag:"懸疑", res:"查到第三日，你發現撞你嗰架車，登記喺你阿妹名下。", e:{fame:6, sanity:-4}, f:"truth"},
      {label:"即刻攤牌，開記招", tag:"硬碰", res:"你喺病床開咗個記者會：「我知邊個做。」", e:{fame:10, family:-10}},
      {label:"叫醫生幫你寫一份假報告", tag:"心機", res:"報告寫你失憶。你自己睇咗三次，笑咗。", e:{fame:2, chaos:8}, f:"fakeReport"}
    ]},
  { id:"interview", band:[25,31], req:{tags:["rich"]}, title:"專訪", where:"直播室", scene:"office",
    text:"記者問：「你覺得你成功，靠实力定靠屋企？」\n\n鏡頭對住你，直播。\n\n{回想}",
    narr:"鏡頭紅燈亮住。",
    sys:"提示：呢條片會掛熱搜一整日。",
    opts:[
      {label:"答：靠屋企", tag:"誠實", res:"全網呆咗，然後嘈到拆天。你阿爸第一次公開讚你。", e:{fame:10, family:6, chaos:6}},
      {label:"答：靠实力", tag:"官方", res:"好安全，好悶。片段三日後沉底。", e:{fame:2}},
      {label:"答：靠你", tag:"反問", res:"你反問記者。全場笑咗，訪問片段爆紅。", e:{fame:8, sanity:2}, f:"quotable"},
      {label:"離場", tag:"耍大牌", res:"直播中你起身走。主持呆咗十秒。", e:{fame:-4, chaos:8, family:-2}}
    ]},
  { id:"board", band:[26,32], req:{items:["company"]}, title:"董事會", where:"總部頂樓", scene:"office2",
    text:"你阿妹召開緊急董事會，話你精神有問題，要求你交出主席位。\n\n她坐喺長桌對面，位置係你以前坐嘅。",
    narr:"你阿妹坐喺你以前個位，笑住望住你。",
    sys:"警告：宿主信任度下降。建議：唔好再扮失憶。",
    opts:[
      {label:"反擊，公開佢嘅 DNA", tag:"打臉", res:"你投影咗份報告上大螢幕。佢冇否認，佢只係笑。", e:{fame:10, family:-10}, f:"war"},
      {label:"讓位，去環遊世界", tag:"放手", res:"你交出印章，買咗一張單程機票。佢喺你背後講：「多謝。」", e:{family:6, fame:-6, money:-200}},
      {label:"同佢合作，一人一半", tag:"成熟", res:"你哋簽咗份合同。第七條：任何一方唔准死。", e:{family:10, fame:2}, f:"pact"},
      {label:"提議：我哋兩個一齊拆咗間公司", tag:"瘋", res:"你阿妹第一次笑到收唔到聲。", e:{family:4, chaos:10, money:-400}}
    ]},
  { id:"broke", band:[28,33], req:{items:["company"]}, title:"破產", where:"辦公室", scene:"office",
    text:"會計話你知：三日後，你乜都冇。\n\n你辦公室啲傢俬已經有人落訂。",
    narr:"會計走咗之後，間房好靜。",
    sys:"提示：你可以保住一樣嘢。",
    opts:[
      {label:"保住個名", tag:"硬淨", res:"你簽咗個人擔保。全城等你翻身。", e:{fame:8, money:-800, family:2}},
      {label:"保住層樓，賣晒其他", tag:"務實", res:"你搬返細屋。你阿媽第一次嚟探你。", e:{family:8, money:-400, fame:-4}},
      {label:"保住員工嘅糧", tag:"傻", res:"你賣咗錶、車、同最後一架鋼琴。員工一個都冇走。", e:{money:-900, family:6, fame:6}, f:"paidstaff"},
      {label:"走佬", tag:"逃生", res:"你買咗張機票，冇同任何人講。", e:{fame:-8, family:-10, money:200, sanity:-6}, f:"flee"}
    ]},
  { id:"wish", band:[27,33], req:{any:["system"]}, title:"系統", where:"你自己間房", scene:"room",
    text:"你耳邊把聲，第一次講完整句：\n\n「任務：放棄你所有財產，換一個願望。限時三十秒。」",
    narr:"你把聲講完之後，間房靜到聽到雪櫃聲。",
    sys:"係我。我一直都在。",
    opts:[
      {label:"放棄，換一個願望", tag:"開掛", res:"你戶口清零。你把聲講：「願望已記錄。」你唔知自己許咗乜。", e:{money:-3000, fame:6}, f:"wish"},
      {label:"談判：我要兩個願望", tag:"談判", res:"沉默咗七秒。然後：「……批准。你呢個人類，有啲嘢。」", e:{money:-400, fame:4}, f:"wish2"},
      {label:"無視佢，繼續做人", tag:"拒絕", res:"你把聲冇再出現。你突然覺得間屋好靜。", e:{fame:-2, family:2, sanity:8}, f:"ignore"},
      {label:"問系統：你係邊個", tag:"中二", res:"沉默咗三十秒。然後：「我係你上一世嘅客人。」", e:{fame:2, sanity:-6}, f:"who"}
    ]},
  { id:"firstfriend", band:[4,11], title:"第一個朋友", where:"校門口", scene:"school",
    text:"有個同學每日都等你放學。今日佢講：「我聽日唔嚟喇。」\n\n佢書包已經執好。",
    narr:"佢講完之後，望住地下。",
    sys:"提示：佢唔會再返嚟。",
    opts:[
      {label:"問佢要去邊", tag:"關心", res:"佢話要移民。你記住咗個城市名，記咗好多年。", e:{family:4, sanity:2}, love:1},
      {label:"送佢一份禮物", tag:"體面", res:"你送咗支筆。佢之後每年寄一張明信片。", e:{family:6, money:-100}, f:"penpal"},
      {label:"唔問，轉身走", tag:"冷淡", res:"你行到一半回頭，佢已經唔喺度。", e:{sanity:-4, fame:2}},
      {label:"跟佢返屋企，睇佢執行李", tag:"怪", res:"佢阿媽請你食飯。你哋三個坐喺客廳，冇人講嘢。", e:{family:2, chaos:4, sanity:4}}
    ]},
  { id:"goldfish", band:[6,13], title:"金魚", where:"客廳", scene:"hall",
    text:"你養嘅金魚死咗。工人話換一條一樣樣嘅，冇人會知。\n\n你睇得出唔同。",
    narr:"新嗰條游得慢啲。",
    sys:"提示：呢件事冇人會追究。",
    opts:[
      {label:"講真話，話佢死咗", tag:"誠實", res:"全屋靜咗。你阿爸第一次同你講「對唔住」。", e:{family:8, fame:-2}},
      {label:"扮唔知", tag:"將就", res:"你照樣餵佢。你之後對好多嘢都係咁。", e:{sanity:-2, family:2}},
      {label:"買一百條返嚟", tag:"誇張", res:"成個客廳變魚缸。你阿媽頭痛咗一個禮拜。", e:{money:-300, chaos:6, fame:2}},
      {label:"幫佢葬喺後園", tag:"溫柔", res:"你挖咗個洞，插咗支雪條棍。你之後每年都去望。", e:{sanity:6, family:2}, f:"grave"}
    ]},
  { id:"tuition", band:[11,17], title:"補習老師", where:"書房", scene:"study",
    text:"你阿爸請咗個補習老師。佢睇完你份卷，第一句：\n\n「你根本唔需要補習。」",
    narr:"佢將份卷放低，等你講嘢。",
    sys:"提示：佢收得好貴，你阿爸唔會炒佢。",
    opts:[
      {label:"叫佢教你其他嘢", tag:"求學", res:"佢教你點睇人講嘢。你之後靠呢樣嘢贏咗好多場。", e:{fame:6, sanity:4}, f:"mentor"},
      {label:"叫佢收聲，照樣補", tag:"聽話", res:"你補咗兩年。成績冇變，你阿爸好滿意。", e:{family:4, money:-200}},
      {label:"同佢做朋友", tag:"交心", res:"佢帶你去過一次佢屋企。你第一次見到冇工人嘅屋。", e:{sanity:8, family:2, fame:-2}},
      {label:"錄佢講嘅嘢，交畀你阿爸", tag:"心機", res:"你阿爸炒咗佢。你留住段錄音，冇再聽。", e:{family:4, sanity:-6, chaos:4}}
    ]},
  { id:"sportsday", band:[12,18], title:"校運會", where:"運動場", scene:"school",
    text:"校運會，你被推去跑最後一棒。全校望住你，你阿爸坐喺看台第一排。",
    narr:"槍聲未響。你隻手濕晒。",
    sys:"提示：你阿爸帶咗相機。",
    opts:[
      {label:"跑到嘔", tag:"拼", res:"你第二名。嘔完之後，你阿爸第一次拍你膊頭。", e:{fame:6, family:6, sanity:-4}},
      {label:"故意輸", tag:"反骨", res:"你交棒慢咗半步。全班靜咗。你阿爸收咗相機。", e:{fame:-6, family:-6, sanity:4}},
      {label:"中途棄權", tag:"逃", res:"你行出跑道。老師追住你，你冇停。", e:{fame:-4, family:-2, sanity:6}},
      {label:"贏，但唔慶祝", tag:"冷", res:"你贏咗。全場等緊你笑，你冇。報紙登咗張相。", e:{fame:8, family:2, sanity:-2}}
    ]},

  /* ---------- 人設專屬：每個身世必定遇到一次 ---------- */
  { id:"sig_ceo", band:[18,24], sig:"ceo", title:"第一個簽名", where:"總部", scene:"office",
    text:"你第一份要簽嘅文件，係炒一個跟咗你阿爸三十年嘅人。\n\n佢喺門口等你簽完。",
    narr:"你支筆停咗喺簽名欄上面。",
    sys:"提示：呢個簽名會決定邊個記得你。",
    opts:[
      {label:"簽", tag:"霸總", res:"你簽完，冇解釋。佢收好張紙，鞠咗一躬，然後走。", e:{money:600, family:-6, fame:4}, f:"fired_old"},
      {label:"唔簽，留住佢", tag:"念舊", res:"你阿爸打嚟鬧咗你一個鐘。嗰個人之後幫你擋咗一次。", e:{family:6, money:-300}, f:"kept_old"},
      {label:"簽完，再畀佢一倍", tag:"體面", res:"你簽完，再簽咗張支票。全公司都知你係呢種人。", e:{money:-500, family:4, fame:8}, f:"paid_old"}
    ]},
  { id:"sig_tea", band:[13,19], sig:"tea", title:"交換秘密", where:"天台", scene:"school",
    text:"有個女仔同你交換秘密。你講咗一個假嘅，佢講咗一個真嘅。\n\n佢講完之後，望住你等。",
    narr:"風好大，佢把聲好細。",
    sys:"提示：你而家講真嘅，已經太遲。",
    opts:[
      {label:"講多一個真嘅，補返", tag:"心軟", res:"你講咗一個真嘅。佢信咗。你之後一直記住呢件事。", e:{family:6, sanity:-2}, love:1, f:"tea_true"},
      {label:"繼續扮，笑住聽", tag:"綠茶", res:"你笑住聽完。佢之後講咗好多嘢，你記住晒。", e:{fame:6, family:2, sanity:-4}, f:"tea_listen"},
      {label:"反問佢：你信我嗎", tag:"反殺", res:"佢呆咗。你第一次見到有人喺你面前唔知點答。", e:{fame:4, chaos:6}, f:"tea_flip"}
    ]},
  { id:"sig_lotus", band:[13,19], sig:"lotus", title:"第一次被利用", where:"教員室", scene:"corridor",
    text:"有人求你幫佢簽一份文件，話只係「家長同意書」。\n\n你未睇清楚就簽咗。",
    narr:"簽完之後，佢笑得好甜。",
    sys:"提示：你簽嘅係一份轉校申請。",
    opts:[
      {label:"追返嚟，問清楚", tag:"醒", res:"你追到校門口。佢話：「你咁好人，唔會介意。」", e:{fame:2, sanity:4}, f:"lotus_awake"},
      {label:"算，當幫人", tag:"白蓮", res:"你冇追究。三個月後，件事爆咗，你被叫去見校長。", e:{fame:-6, sanity:-6, chaos:4}, f:"lotus_burned"},
      {label:"同老師講清楚", tag:"自保", res:"你講咗全部。老師信你。你第一次覺得自保唔等於壞人。", e:{fame:4, family:2, sanity:6}, f:"lotus_report"}
    ]},
  { id:"sig_spite", band:[16,23], sig:"spite", title:"退婚書", where:"祖屋", scene:"hall",
    text:"婚約解除。對方家族派人送返所有禮物，仲附一張清單。\n\n清單第一項：你嗰年送嘅戒指。",
    narr:"送禮嘅人企喺門口，等你簽收。",
    sys:"提示：呢張清單會傳到全城。",
    opts:[
      {label:"簽收，多謝", tag:"體面", res:"你簽完，請佢飲咗杯茶。呢件事之後，有人開始尊重你。", e:{fame:6, family:4, sanity:4}, f:"spite_dignity"},
      {label:"撕爛張清單", tag:"爆發", res:"你撕咗。佢執返碎片，一片一片咁放入袋。", e:{fame:-4, family:-2, chaos:8}, f:"spite_rage"},
      {label:"照價賠返雙倍", tag:"反殺", res:"你賠咗雙倍，附一張自己寫嘅清單。全城傳咗一個月。", e:{money:-800, fame:10, family:-6}, f:"spite_double"}
    ]},
  { id:"sig_healer", band:[20,27], sig:"healer", title:"第一個病人", where:"診所", scene:"hospital",
    text:"第一個病人冇錢。你照樣醫好佢。\n\n佢走嗰時，偷咗你個聽診器。",
    narr:"你把聽診器掛返牆上，第二次都係咁。",
    sys:"提示：呢個人會再出現。",
    opts:[
      {label:"算，再買一個", tag:"仁心", res:"你買咗第四個。診所牆上貼咗張紙：『唔夠錢都可以入嚟。』", e:{money:-200, fame:8, sanity:6}, f:"healer_kind"},
      {label:"追出去攞返", tag:"原則", res:"你追咗三條街。佢還返，然後跪低喊。你收咗佢做助手。", e:{fame:4, family:4}, f:"healer_staff"},
      {label:"報警", tag:"規矩", res:"警察嚟咗，筆錄寫咗兩個鐘。你之後冇再免費醫人。", e:{money:100, fame:-4, sanity:-4}, f:"healer_cold"}
    ]},
  { id:"sig_prince", band:[14,21], sig:"prince", title:"下跪", where:"大廳", scene:"hall",
    text:"有人叫你跪。\n\n你記得，以前係人哋跪你。",
    narr:"全廳人都望住你隻膝頭。",
    sys:"提示：你身上冇一件嘢證明你以前係邊個。",
    opts:[
      {label:"跪", tag:"忍", res:"你跪咗。起身嗰陣，你記住咗呢個廳嘅每一個方位。", e:{family:2, fame:-6, sanity:4}, f:"prince_knelt"},
      {label:"唔跪，講你嘅身份", tag:"硬碰", res:"你講咗。全場笑。有人話你癲，有人開始留意你。", e:{fame:4, chaos:8, sanity:-6}, f:"prince_claim"},
      {label:"跪，但講一句只有王族明嘅話", tag:"暗號", res:"角落有個老人家聽到，手震咗一下。", e:{fame:6, family:2, sanity:-2}, f:"prince_code"}
    ]},
  { id:"sig_livein", band:[20,27], sig:"livein", title:"洗碗", where:"廚房", scene:"dining",
    text:"全家食完飯，碗由你洗。\n\n你洗到第三年，佢哋連多謝都唔講。",
    narr:"水聲好大，客廳嘅笑聲更大。",
    sys:"提示：你仲有手。",
    opts:[
      {label:"繼續洗，儲錢", tag:"忍", res:"你儲咗三年，開咗第一間舖。招牌用你自己個名。", e:{money:400, family:2, sanity:-4}, f:"livein_saved"},
      {label:"洗到一半停手，走出廳", tag:"翻枱", res:"全廳靜咗。你岳父第一次叫你坐低。", e:{family:-4, fame:4, chaos:6}, f:"livein_stand"},
      {label:"請個工人，自己出錢", tag:"聰明", res:"你請咗工人。全家人第一次覺得你有用。", e:{money:-300, family:6}, f:"livein_hire"}
    ]},
  { id:"sig_dragon", band:[13,19], sig:"dragon", title:"第一次還手", where:"球場", scene:"school",
    text:"有人打你。你打返佢。\n\n佢喊咗，全校話你唔應該。",
    narr:"訓導主任企喺你面前，等你解釋。",
    sys:"提示：你冇做錯，但你會被罰。",
    opts:[
      {label:"認，唔解釋", tag:"硬淨", res:"你被記咗大過。之後冇人再敢打你。", e:{fame:6, family:-2, sanity:2}, f:"dragon_big"},
      {label:"解釋返全部經過", tag:"講理", res:"你講咗十五分鐘。主任聽完，罰咗佢，唔係罰你。", e:{fame:4, sanity:6}, f:"dragon_clear"},
      {label:"再打多次", tag:"失控", res:"你打多咗一下。全場嘩然。你阿爸被叫嚟學校。", e:{fame:8, family:-8, chaos:10}, f:"dragon_rage"}
    ]},
  { id:"sig_fakeheir", band:[14,21], sig:"fakeheir", title:"又到驗 DNA", where:"醫院", scene:"hospital",
    text:"又到驗 DNA 嗰日。\n\n你阿媽握實你隻手，握到痛。",
    narr:"護士叫咗你個名三次。",
    sys:"提示：呢次結果會公開。",
    opts:[
      {label:"照驗", tag:"認命", res:"你抽咗血。你阿媽喺走廊坐咗兩個鐘。", e:{family:6, fame:-2, sanity:-4}, f:"fake_verify"},
      {label:"換樣本", tag:"心機", res:"你換咗。結果出嚟嗰日，你阿媽哭得好開心。你冇講。", e:{family:8, sanity:-8, chaos:6}, f:"fake_swap"},
      {label:"公開拒絕驗", tag:"反抗", res:"你開咗個記招。全城第一次討論「身份係唔係要驗」。", e:{fame:10, family:-6}, f:"fake_refuse"}
    ]},
  { id:"sig_trueheir", band:[16,23], sig:"trueheir", title:"返到嚟", where:"大宅門口", scene:"hall",
    text:"你返到家族大宅。門口個看更問你係邊個。\n\n你講咗自己個名。佢查咗五分鐘名單。",
    narr:"大門開咗一半。",
    sys:"提示：裡面所有人都知你係邊個。",
    opts:[
      {label:"等佢查完，唔出聲", tag:"忍", res:"你等咗五分鐘。入到去，全廳人停低筷子。", e:{family:2, fame:4, sanity:4}, f:"true_wait"},
      {label:"自己推門入去", tag:"硬", res:"你推開門。你阿媽企起身，跌咗隻筷子。", e:{family:-4, fame:8, chaos:6}, f:"true_push"},
      {label:"轉身走，唔入去", tag:"走", res:"你走咗。看更追出嚟，話「小姐你唔好走」。", e:{family:-8, fame:2, sanity:6}, f:"true_leave"}
    ]},
  { id:"sig_alt", band:[18,26], sig:"alt", title:"實習生", where:"自己公司", scene:"office",
    text:"你以實習生身份入自己間公司。\n\n你上司，係你請嘅人。",
    narr:"佢叫你斟咖啡。",
    sys:"提示：你個名喺股東名冊第一頁。",
    opts:[
      {label:"斟", tag:"藏", res:"你斟咗。佢同你講咗好多真話，關於公司。", e:{fame:-2, money:200, sanity:4}, f:"alt_serve"},
      {label:"唔斟，講你係邊個", tag:"攤牌", res:"全層靜咗。佢面色由紅變白，再由白變灰。", e:{fame:10, family:-4, chaos:8}, f:"alt_reveal"},
      {label:"斟，但寫低佢講嘅每一句", tag:"心機", res:"你寫咗三頁。三個月後你炒咗佢。", e:{money:400, fame:4, sanity:-4}, f:"alt_notes"}
    ]},
  { id:"sig_idol", band:[16,23], sig:"idol", title:"合約第七條", where:"宿舍", scene:"room",
    text:"合約第七條：不准拍拖。\n\n你簽嗰陣二十三歲。",
    narr:"經理人遞支筆過嚟，冇解釋第七條。",
    sys:"提示：呢一條會跟你十年。",
    opts:[
      {label:"簽", tag:"出道", res:"你簽咗。第一年你紅咗，第二年你開始數日子。", e:{fame:12, money:400, sanity:-8}, f:"idol_signed"},
      {label:"要求刪走第七條", tag:"談判", res:"經理人笑咗，然後攞走份約。你等咗兩年。", e:{fame:-6, sanity:6, money:-200}, f:"idol_refuse"},
      {label:"簽，但偷偷留一份副本", tag:"心機", res:"你把副本收喺一個冇人知嘅地方。", e:{fame:8, money:200, chaos:4}, f:"idol_copy"}
    ]},
  { id:"sig_lawyer", band:[18,26], sig:"lawyer", title:"第一個客人", where:"律師樓", scene:"office",
    text:"第一個客人問你：「你信我嗎？」\n\n你答：「我信證據。」",
    narr:"佢望住你，然後笑咗。",
    sys:"提示：佢其實有罪。",
    opts:[
      {label:"照接，打贏先算", tag:"冷", res:"你打贏咗。佢走出法院嗰刻，你唔敢望佢。", e:{money:600, fame:6, sanity:-6}, f:"lawyer_won"},
      {label:"接，但同佢講清楚", tag:"原則", res:"你講咗三條規矩。佢簽咗。你之後接咗佢三個案。", e:{money:300, family:2, sanity:4}, f:"lawyer_rules"},
      {label:"唔接，轉介同行", tag:"底線", res:"你轉介咗。同行贏咗，之後多謝你。", e:{money:-100, fame:2, sanity:6}, f:"lawyer_passed"}
    ]},
  { id:"sig_fengshui", band:[16,24], sig:"fengshui", title:"死位", where:"客戶屋企", scene:"hall",
    text:"你睇到客戶間屋有死位。\n\n佢問你：「有冇得救？」",
    narr:"你手上嘅羅盤針，指住佢睡房。",
    sys:"提示：呢個位，救唔到。",
    opts:[
      {label:"照直講", tag:"直", res:"你講完，佢面色變咗。三個月後佢真係出事。", e:{fame:8, money:400, sanity:-4}, f:"feng_truth"},
      {label:"講可以救，收錢", tag:"生意", res:"你收咗錢，做咗場法事。佢好安心。", e:{money:800, fame:2, sanity:-6}, f:"feng_sell"},
      {label:"唔收錢，教佢點搬", tag:"仁", res:"你教佢搬床。佢之後介紹咗三十個客人畀你。", e:{money:200, fame:8, family:4}, f:"feng_free"}
    ]},
  { id:"sig_anchor", band:[18,26], sig:"anchor", title:"直播失稿", where:"直播室", scene:"office",
    text:"直播途中，稿件被抽走。\n\n你要自己講三分鐘。",
    narr:"耳機入面有人叫你「隨便講」。",
    sys:"提示：全城都在睇。",
    opts:[
      {label:"照稿嘅方向自己講", tag:"穩", res:"你講咗三分鐘，冇人發現。你之後每次直播都自己寫稿。", e:{fame:6, sanity:4}, f:"anchor_safe"},
      {label:"講真話，講你唔知", tag:"真", res:"你講咗「我唔知」。片段爆紅，你被調去主持新節目。", e:{fame:10, chaos:6}, f:"anchor_honest"},
      {label:"停咗三十秒，等稿返嚟", tag:"死場", res:"三十秒冇聲。第二日報紙寫「直播事故」。", e:{fame:-8, sanity:-4}, f:"anchor_dead"}
    ]},
  { id:"sig_bodyguard", band:[18,27], sig:"bodyguard", title:"擋", where:"後巷", scene:"alley",
    text:"有人向你老闆開槍。\n\n你擋咗。",
    narr:"你听到嘅第一聲，係自己嘅心跳。",
    sys:"提示：呢粒子彈會跟你一世。",
    opts:[
      {label:"擋完，繼續做", tag:"專業", res:"你留咗喺醫院三日。你老闆冇嚟，派人送咗個花籃。", e:{family:-4, money:600, fame:6}, f:"guard_serve"},
      {label:"擋完，辭職", tag:"醒", res:"你收咗錢，走咗。三年後你開咗間保安公司。", e:{money:400, family:4, sanity:6}, f:"guard_quit"},
      {label:"擋完，要佢加人工", tag:"現實", res:"佢加咗三倍。你之後擋咗第二次。", e:{money:1000, fame:4, sanity:-6}, f:"guard_raise"}
    ]},
  { id:"sig_student", band:[12,19], sig:"student", title:"考第一", where:"學校", scene:"school",
    text:"你考第一。\n\n你阿爸問：「為什麼唔係滿分？」",
    narr:"成績表放喺檯面，兩個人都冇動。",
    sys:"提示：呢個問題你答唔到。",
    opts:[
      {label:"考返滿分畀佢睇", tag:"證明", res:"你考到滿分。佢望咗一眼，講：「下次都係咁。」", e:{fame:8, family:2, sanity:-8}, f:"student_perfect"},
      {label:"問佢：你當年考幾多", tag:"反問", res:"佢沉默咗好耐，然後離開房間。你之後冇再畀成績表佢睇。", e:{family:-6, sanity:6, fame:2}, f:"student_ask"},
      {label:"話：我唔係為你考", tag:"切割", res:"你講完，佢拍咗一下檯。你冇縮。", e:{family:-8, sanity:8, fame:4}, f:"student_cut"}
    ]},
  { id:"sig_sister", band:[18,27], sig:"sister", title:"細佬", where:"屋企", scene:"dining",
    text:"你細佬要錢讀第三個學位。\n\n你戶口只剩兩個月租。",
    narr:"佢坐喺對面，唔敢望你。",
    sys:"提示：你供咗佢十年。",
    opts:[
      {label:"照畀", tag:"扶弟", res:"你畀咗。佢讀完之後，去咗外國，一年打三次電話。", e:{money:-800, family:8, sanity:-6}, f:"sister_pay"},
      {label:"唔畀，講你嘅情況", tag:"界線", res:"你講完，佢呆咗。佢第一次問你：「你家陣夠唔夠？」", e:{money:200, family:2, sanity:6}, f:"sister_line"},
      {label:"借，要佢簽借據", tag:"規矩", res:"佢簽咗，然後笑住講：「你真係我阿姐。」", e:{money:-400, family:6, fame:2}, f:"sister_loan"}
    ]},
  { id:"sig_taoist", band:[16,25], sig:"taoist", title:"第一次見鬼", where:"舊樓", scene:"alley",
    text:"你第一次見到嗰樣嘢。\n\n佢問你：「你睇到我？」",
    narr:"樓梯燈一閃一閃。",
    sys:"提示：你答錯，佢會跟你返屋企。",
    opts:[
      {label:"答：睇到", tag:"坦白", res:"佢笑咗，然後講咗個地址。你去到，搵到一單失蹤案。", e:{fame:8, money:200, sanity:-6}, f:"tao_seen"},
      {label:"扮睇唔到", tag:"避", res:"你行過佢身邊。佢喺你耳邊講咗一句，你聽唔清。", e:{sanity:-4, chaos:4}, f:"tao_ignore"},
      {label:"問佢想點", tag:"談判", res:"佢講咗一個名。你查咗三個月。", e:{sanity:-2, fame:6, money:400}, f:"tao_deal"}
    ]},
  { id:"sig_revenge", band:[16,25], sig:"revenge", title:"名單", where:"房間", scene:"study",
    text:"你寫低咗一份名單。\n\n第一個名，係你識咗十年嘅人。",
    narr:"你隻手停喺第二個名上面。",
    sys:"提示：呢張紙會決定你之後十年。",
    opts:[
      {label:"撕咗佢", tag:"放過", res:"你撕咗。三年後你喺街上見到第一個名，你點頭，佢點頭。", e:{sanity:8, family:4, fame:-2}, f:"rev_burn"},
      {label:"寫埋第二個名", tag:"決心", res:"你寫到第七個名。你之後每一步都係照住呢張紙行。", e:{fame:8, chaos:8, sanity:-6}, f:"rev_list"},
      {label:"寄一份畀每個人", tag:"宣戰", res:"你寄咗。第二日，全城都知你要還。", e:{fame:12, family:-6, chaos:10}, f:"rev_war"}
    ]}
,

  /* ---------- 同一個地點，兩條入場路 ---------- */
  { id:"shop_card", band:[18,32], req:{items:["black_card"]}, title:"名店", where:"珠寶店", scene:"shop",
    text:"你著普通衫入珠寶店。店員由上而下望你一次：「呢邊嘅嘢，你可能睇唔啱。」\n\n你袋入面有一張黑卡。",
    narr:"店員已經轉身，準備招呼下一個客人。",
    sys:"提示：你手上有張卡，佢未見過。",
    opts:[
      {label:"拍卡，買起全店", tag:"霸總", res:"你刷卡買晒成間舖。店員企喺門口，唔知應唔應該笑。", e:{money:-1200, fame:12, chaos:6}, f:"card_bought", g:["store"]},
      {label:"買最平嗰件，然後多謝佢", tag:"體面", res:"你買咗一隻最平嘅戒指，戴到而家。店員之後每次見到你都鞠躬。", e:{money:-100, fame:6, sanity:4}, f:"card_gentle", g:["ring"]},
      {label:"乜都唔買，記住佢個名", tag:"忍", res:"你記住咗。三年後，佢嚟你公司見工。", e:{fame:2, sanity:2}, f:"card_memory"}
    ]},
  { id:"shop_cold", band:[16,30], req:{tags:["poor"], notItems:["black_card"]}, title:"名店・被趕", where:"珠寶店", scene:"shop",
    text:"你企喺櫥窗前面。店員行出嚟：「唔好意思，呢度唔係展覽館。」\n\n你袋入面乜都冇。",
    narr:"玻璃反光，照到你個樣。",
    sys:"提示：呢一刻你會記住好多年。",
    opts:[
      {label:"道歉，行出去", tag:"低頭", res:"你行出去，企喺對面街望咗十分鐘。", e:{sanity:-6, fame:-2}, f:"shop_shame"},
      {label:"話：我將來會買起你間舖", tag:"立誓", res:"店員笑咗。你記住呢個笑聲。", e:{sanity:-2, fame:4, chaos:2}, f:"shop_vow"},
      {label:"企喺門口，等佢趕你第二次", tag:"倔", res:"佢報警。警察嚟到，問你想點。你話：「睇嘢。」", e:{fame:6, chaos:6, sanity:-4}, f:"shop_stand"}
    ]},
  { id:"board_war", band:[24,32], req:{items:["company","black_card"]}, title:"兩個鎖匙", where:"董事會", scene:"office2",
    text:"董事會要你交權。你冇講嘢，先放咗兩樣嘢上檯：\n\n公司印章，同埋一張黑卡。",
    narr:"全場冇人敢伸手。",
    sys:"提示：有錢唔夠，要兩樣一齊。",
    opts:[
      {label:"兩樣都唔收，叫佢哋投票", tag:"膽", res:"票數 6 比 5。你贏一票。", e:{fame:10, money:-200, chaos:4}, f:"board_win"},
      {label:"用黑卡買走反對派嘅股份", tag:"錢", res:"你買咗三個人。第四個自己走咗。", e:{money:-1000, fame:8, family:-4}, f:"board_buy"},
      {label:"兩樣都放低，行出去", tag:"走", res:"你走出會議室。冇人追。你喺樓梯坐咗一個鐘。", e:{fame:-8, sanity:6, family:2}, f:"board_walk"}
    ]}
,

  /* ---------- 跟進場面：你之前揀過，所以佢返嚟 ---------- */
  { id:"after_fired", band:[21,31], req:{flags:["fired_old"]}, title:"佢返嚟", where:"對面街", scene:"office",
    text:"三年前你簽名炒咗嗰個人，而家坐喺你對面。\n\n佢開咗一間公司，做你嘅對手。佢帶咗一份文件。",
    narr:"佢把文件推過檯面，冇講嘢。",
    sys:"提示：呢份文件係你當年簽嗰份。",
    opts:[
      {label:"問佢：你想點", tag:"直球", res:"佢話：「我想你簽多次。」你睇完，發現係合作書。", e:{money:400, fame:4, sanity:2}, f:"fired_together"},
      {label:"買起佢間公司", tag:"霸總", res:"你出價。佢笑咗，簽咗。第二日佢冇再返工。", e:{money:-800, fame:8, family:-4}, f:"fired_bought"},
      {label:"向佢道歉", tag:"認", res:"你講咗。佢呆咗好耐，然後話：「我等咗三年。」", e:{sanity:8, family:4, fame:-2}, f:"fired_sorry"}
    ]},
  { id:"after_tea", band:[22,31], req:{flags:["tea_true"]}, title:"佢仲記得", where:"咖啡店", scene:"banquet",
    text:"你喺咖啡店見到嗰個天台上面嘅人。\n\n佢望住你，講：「你當年講嗰個秘密，我冇同人講過。」",
    narr:"佢面前有兩杯咖啡。",
    sys:"提示：你當年講嘅係真話。",
    opts:[
      {label:"坐低，講多次", tag:"真", res:"你講咗。佢聽完，話：「我知。」", e:{family:8, sanity:6}, love:2, f:"tea_again"},
      {label:"問佢：你信我嗎", tag:"反問", res:"佢答：「我信你講嘅嘢，唔信你個人。」", e:{sanity:-2, fame:2}, f:"tea_doubt"},
      {label:"走，唔認得佢", tag:"逃", res:"你行出去。佢冇叫住你。", e:{sanity:-6, family:-4}, f:"tea_fled"}
    ]},
  { id:"after_sister", band:[23,31], req:{flags:["sister_line"]}, title:"佢第一次問你", where:"屋企", scene:"dining",
    text:"細佬難得返嚟食飯。佢放低筷子，問：\n\n「你當年話唔夠錢，係唔係其實好嬲？」",
    narr:"全檯都停咗。",
    sys:"提示：你答咩，佢都會記住。",
    opts:[
      {label:"答：嬲，但你係我細佬", tag:"真", res:"佢喊咗。你阿媽第一次冇講「你係家姐」。", e:{family:10, sanity:4}, f:"sister_truth"},
      {label:"答：唔嬲，我應該", tag:"撐", res:"佢鬆一口氣。你之後繼續供佢。", e:{family:6, money:-400, sanity:-4}, f:"sister_again"},
      {label:"答：我而家都係唔夠", tag:"界線", res:"佢低頭食飯。第二日佢搵咗份工。", e:{family:2, money:200, sanity:6}, f:"sister_work"}
    ]},
  { id:"after_rev", band:[23,31], req:{flags:["rev_burn"]}, title:"第一個名", where:"街上", scene:"alley",
    text:"你喺街上遇到名單上面第一個名。\n\n佢瘦咗好多，手上攞住外賣袋。",
    narr:"佢認得你，停低咗。",
    sys:"提示：你撕咗嗰張紙，但你仲記得。",
    opts:[
      {label:"點頭，行過", tag:"放過", res:"你哋擦身而過。你回頭望，佢都喺度望。", e:{sanity:8, fame:2}, f:"rev_pass"},
      {label:"請佢食飯", tag:"怪", res:"你哋食咗兩個鐘。佢講咗當年點解要出賣你。", e:{sanity:6, family:4, money:-100}, f:"rev_dinner"},
      {label:"問佢要唔要返嚟做", tag:"用", res:"佢答：「你唔怕我再一次？」你答：「我怕。」", e:{money:200, fame:4, chaos:4}, f:"rev_hire"}
    ]},
  { id:"after_tao", band:[22,31], req:{flags:["tao_seen"]}, title:"佢再出現", where:"舊樓", scene:"alley",
    text:"你返到嗰楝舊樓。樓梯燈已經換咗，但佢仲喺度。\n\n佢講：「你上次冇幫我。」",
    narr:"樓梯好靜，連風聲都冇。",
    sys:"提示：呢次你要決定幫唔幫。",
    opts:[
      {label:"幫佢", tag:"擔", res:"你應承咗。之後三年你每個月都上嚟一次。", e:{sanity:-4, fame:8, money:-200}, f:"tao_help"},
      {label:"問佢想要咩", tag:"談判", res:"佢講咗一個名。你查完之後，發現係你自己。", e:{sanity:-8, chaos:8, fame:2}, f:"tao_self"},
      {label:"封咗個樓梯口", tag:"絕", res:"你叫工人封咗。第二日封條被人撕開。", e:{sanity:4, chaos:6}, f:"tao_seal"}
    ]},
  { id:"after_swap", band:[24,31], req:{flags:["fake_swap"]}, title:"報告被翻出", where:"家族會議", scene:"hall",
    text:"有人翻出當年嗰份 DNA 報告。\n\n紙邊有換過嘅痕跡。",
    narr:"全廳人望住你阿媽。",
    sys:"提示：你當年換咗樣本。",
    opts:[
      {label:"認，話係自己換", tag:"認", res:"你講完，你阿媽跌低咗杯。你阿爸冇出聲。", e:{family:-10, fame:-4, sanity:6}, f:"swap_confess"},
      {label:"話係化驗所出錯", tag:"推", res:"你推得乾淨。化驗所被查咗半年。", e:{family:4, chaos:8, money:-300}, f:"swap_blame"},
      {label:"離開家族，唔再解釋", tag:"走", res:"你行出去。冇人追。你之後用自己個姓。", e:{family:-8, fame:6, money:-200}, f:"swap_leave"}
    ]}
,

  /* ---------- 其餘 14 個身世嘅跟進 ---------- */
  { id:"after_lotus", band:[23,31], req:{flags:["lotus_burned"]}, title:"佢再搵你", where:"公司", scene:"corridor",
    text:"當年叫你簽文件嗰個人，而家嚟你公司搵你。\n\n佢話：「我而家好需要你幫我一次。」",
    narr:"佢手上又攞住一份文件。",
    sys:"提示：你上次簽完之後，被叫去見校長。",
    opts:[
      {label:"幫", tag:"白蓮", res:"你簽咗。你之後每年都要幫佢一次。", e:{fame:-4, sanity:-6, family:2}, f:"lotus_again"},
      {label:"要佢先講當年", tag:"面對", res:"佢講咗。你聽完，冇簽，但請佢食飯。", e:{sanity:8, fame:2}, f:"lotus_face"},
      {label:"拒絕", tag:"界線", res:"你話唔得。佢走嗰時，你覺得鬆咗一口氣。", e:{sanity:4, fame:-2}, f:"lotus_no"}
    ]},
  { id:"after_spite", band:[21,31], req:{flags:["spite_double"]}, title:"對方個女", where:"會所", scene:"banquet",
    text:"你當年賠雙倍嗰家人，佢個女而家坐喺你對面。\n\n佢講：「我爸爸話，你係唯一一個輸得有體面嘅人。」",
    narr:"佢冇帶律師。",
    sys:"提示：呢句話係讚定係嘲，你自己判斷。",
    opts:[
      {label:"同佢合作", tag:"放下", res:"你哋合資咗一個項目。婚約嘅事，兩邊都冇再提。", e:{money:600, fame:4, family:2}, f:"spite_deal"},
      {label:"問佢當年點解要退婚", tag:"直球", res:"佢答：「因為我以為你會追。」你冇講嘢。", e:{sanity:-4, family:2}, love:1, f:"spite_why"},
      {label:"請佢走", tag:"硬", res:"你叫人送佢出去。你之後喺街上見過佢一次。", e:{fame:2, sanity:2, family:-2}, f:"spite_out"}
    ]},
  { id:"after_healer", band:[24,31], req:{flags:["healer_kind"]}, title:"第一個病人", where:"診所", scene:"hospital",
    text:"當年偷你聽診器嗰個人，而家坐輪椅返嚟。\n\n佢話：「我而家有能力付錢。」",
    narr:"佢口袋入面有一疊現金。",
    sys:"提示：你當年寫咗「唔夠錢都可以入嚟」。",
    opts:[
      {label:"照醫，唔收錢", tag:"仁", res:"你醫好佢。佢喺診所門口企咗半日，然後走。", e:{fame:8, money:-300, sanity:6}, f:"healer_free2"},
      {label:"收錢，收足", tag:"規矩", res:"你收咗。佢反而笑：「咁就好。」", e:{money:400, fame:2}, f:"healer_paid2"},
      {label:"問佢當年點解要偷", tag:"好奇", res:"佢話：「因為我想知你會不會追。」", e:{sanity:4, fame:2}, f:"healer_why"}
    ]},
  { id:"after_prince", band:[21,31], req:{flags:["prince_code"]}, title:"角落個老人家", where:"舊宅", scene:"hall",
    text:"當年聽明你暗號嗰個老人家，派人嚟接你。\n\n佢留低一句：「王爺，時候到。」",
    narr:"車停喺門口，引擎冇熄。",
    sys:"提示：你等咗好多年。",
    opts:[
      {label:"跟佢去", tag:"回去", res:"你上咗車。目的地係一間你未見過嘅祠堂。", e:{fame:6, family:4, sanity:2}, f:"prince_go"},
      {label:"叫佢入嚟講清楚", tag:"審慎", res:"佢講咗一個名。你聽完，手震。", e:{fame:4, sanity:-4, family:2}, f:"prince_name"},
      {label:"唔去", tag:"留低", res:"你叫佢走。你之後照樣上班。", e:{sanity:6, fame:-2}, f:"prince_stay"}
    ]},
  { id:"after_livein", band:[24,31], req:{flags:["livein_stand"]}, title:"岳父叫你", where:"飯廳", scene:"dining",
    text:"當年你洗到一半走出廳，佢第一次叫你坐低。\n\n今日佢遞份股權書畀你。",
    narr:"全家人都在，冇人食飯。",
    sys:"提示：呢份文件有條件。",
    opts:[
      {label:"簽", tag:"上桌", res:"你簽咗。你岳母第一次叫你個名，唔係「喂」。", e:{money:800, family:6, fame:2}, f:"livein_sign"},
      {label:"問條件", tag:"談判", res:"條件係：以後屋企事你決定。你應承咗。", e:{family:8, money:400}, f:"livein_terms"},
      {label:"拒絕，自己開舖", tag:"骨氣", res:"你走咗。三年後你間舖開到第三間。", e:{money:300, family:-4, sanity:6}, f:"livein_own"}
    ]},
  { id:"after_dragon", band:[21,31], req:{flags:["dragon_rage"]}, title:"佢帶咗人返嚟", where:"球場", scene:"alley",
    text:"你當年打多咗一下嗰個人，帶咗四個人返嚟。\n\n佢話：「我學你。」",
    narr:"球場冇其他人。",
    sys:"提示：呢次係你自己教出嚟嘅。",
    opts:[
      {label:"再打", tag:"失控", res:"你打贏咗。你之後喺新聞見到其中兩個人。", e:{fame:6, chaos:12, sanity:-6}, f:"dragon_more"},
      {label:"企定，講對唔住", tag:"認", res:"你講咗。佢哋四個都呆咗。", e:{sanity:8, fame:-2, family:2}, f:"dragon_sorry"},
      {label:"走", tag:"避", res:"你走咗。佢哋追咗兩條街，冇追到。", e:{sanity:2, fame:-4}, f:"dragon_run"}
    ]},
  { id:"after_true", band:[21,31], req:{flags:["true_leave"]}, title:"你阿媽搵到你", where:"車站", scene:"hall",
    text:"你當年轉身走，冇入大宅。\n\n十年後你阿媽喺車站認得你。",
    narr:"佢手上攞住一張舊相。",
    sys:"提示：相入面嗰個人係你。",
    opts:[
      {label:"認", tag:"回去", res:"你攬住佢。佢塊面濕晒。", e:{family:10, fame:2, sanity:4}, f:"true_heal"},
      {label:"唔認", tag:"走", res:"你話認錯人。你上咗車，望住佢越嚟越細。", e:{family:-8, sanity:-6}, f:"true_deny"},
      {label:"問佢當年點解唔認你", tag:"直球", res:"佢答：「因為我怕你唔係。」", e:{family:4, sanity:2}, f:"true_why"}
    ]},
  { id:"after_alt", band:[22,31], req:{flags:["alt_reveal"]}, title:"被你攤牌嗰個人", where:"寫字樓", scene:"office",
    text:"你當年喺全層面前攤牌。佢而家係你最大客戶。\n\n佢話：「我唔介意，我介意你當日講咩。」",
    narr:"佢祕書企喺門口，冇入嚟。",
    sys:"提示：佢想聽你講多次。",
    opts:[
      {label:"道歉", tag:"低", res:"你道咗歉。佢加咗一倍訂單。", e:{money:800, fame:-2, sanity:2}, f:"alt_sorry"},
      {label:"照原句講多次", tag:"硬", res:"你講咗。佢笑到拍檯，簽咗三年合約。", e:{money:600, fame:6, chaos:4}, f:"alt_repeat"},
      {label:"加價", tag:"生意", res:"你加咗三成。佢照簽。", e:{money:1000, fame:2}, f:"alt_price"}
    ]},
  { id:"after_idol", band:[21,31], req:{flags:["idol_signed"]}, title:"合約到期", where:"宿舍", scene:"room",
    text:"第七條到期。經理人遞新約，條款一樣。\n\n佢話：「你而家可以唔簽。」",
    narr:"筆放喺檯面，冇人推。",
    sys:"提示：你簽嗰年二十三歲。",
    opts:[
      {label:"簽", tag:"繼續", res:"你簽咗。你想講嘅嗰句話，又收返落肚。", e:{fame:8, money:600, sanity:-8}, f:"idol_sign2"},
      {label:"唔簽", tag:"自由", res:"你冇簽。三個月後冇人再找你開工。", e:{fame:-6, money:-200, sanity:8}, f:"idol_free"},
      {label:"自己開公司", tag:"翻身", res:"你用積蓄開咗一間。第一個簽嘅藝人，係你自己。", e:{money:-600, fame:10, sanity:-2}, f:"idol_own"}
    ]},
  { id:"after_lawyer", band:[22,31], req:{flags:["lawyer_won"]}, title:"佢出咗嚟", where:"法院外", scene:"office",
    text:"你當年打贏官司放咗嗰個人。佢出嚟第一件事係搵你。\n\n佢話：「多謝。我而家想告返你。」",
    narr:"佢企喺樓梯口，唔怕鏡頭。",
    sys:"提示：你當年唔敢望佢。",
    opts:[
      {label:"聽佢講完", tag:"聽", res:"佢講咗一個鐘。你聽完，發現佢講嘅係真。", e:{sanity:-6, fame:4, money:-200}, f:"lawyer_hear"},
      {label:"拒絕，叫佢入稟", tag:"冷", res:"你叫佢入稟。官司打咗兩年，你贏咗。", e:{money:400, fame:6, sanity:-8}, f:"lawyer_suit"},
      {label:"反告返佢", tag:"狠", res:"你反告。佢破產。你之後冇再接刑事案。", e:{money:600, fame:-4, chaos:8}, f:"lawyer_counter"}
    ]},
  { id:"after_feng", band:[22,31], req:{flags:["feng_sell"]}, title:"嗰家人出事", where:"客戶屋企", scene:"hall",
    text:"你當年收錢做法事嗰家人，真係出事。\n\n佢個仔搵上門，攞住你當年張單。",
    narr:"張單上面有你簽名。",
    sys:"提示：你當年話「救得到」。",
    opts:[
      {label:"認，退錢", tag:"認", res:"你退咗雙倍，仲幫佢做咗場法事。", e:{money:-800, fame:4, sanity:4}, f:"feng_refund"},
      {label:"話係佢自己嘅問題", tag:"推", res:"你推得乾淨。佢喺網上寫咗篇文。", e:{fame:-8, chaos:6, money:200}, f:"feng_blame"},
      {label:"免費幫佢三年", tag:"贖", res:"你應承咗。三年後佢介紹咗三十個客畀你。", e:{money:-300, fame:8, family:4}, f:"feng_redeem"}
    ]},
  { id:"after_anchor", band:[22,31], req:{flags:["anchor_honest"]}, title:"你講咗唔知", where:"直播室", scene:"office",
    text:"你當年直播講「我唔知」。\n\n今日同一條片被翻出嚟，網上話你係唯一講真話嘅人。",
    narr:"製作人叫你趁熱做一個專訪。",
    sys:"提示：你可以再講一次。",
    opts:[
      {label:"借勢做專訪", tag:"順勢", res:"專訪爆紅。你之後主持一個講真話嘅節目。", e:{fame:12, money:400, chaos:4}, f:"anchor_show"},
      {label:"低調，唔回應", tag:"淡", res:"你冇回應。熱度三日後散。", e:{fame:-2, sanity:6}, f:"anchor_quiet"},
      {label:"再講一次真話", tag:"真", res:"你喺直播講咗一件冇人講過嘅事。電視台下咗架。", e:{fame:6, chaos:10, sanity:4}, f:"anchor_risk"}
    ]},
  { id:"after_guard", band:[22,31], req:{flags:["guard_quit"]}, title:"舊老闆電話", where:"街", scene:"alley",
    text:"你辭職三年。今日佢打嚟，冇講原因。\n\n只講咗一個地址。",
    narr:"你把電話握住，冇應承。",
    sys:"提示：嗰個地址係你當年擋槍嘅地方。",
    opts:[
      {label:"去", tag:"回去", res:"你去到，發現佢一個人坐喺度，冇保鑣。", e:{fame:4, money:600, family:2}, f:"guard_back"},
      {label:"唔去", tag:"斷", res:"你冇去。第二日報紙有你老闆個名。", e:{sanity:-4, fame:-2}, f:"guard_no"},
      {label:"報警，叫佢自己去", tag:"界線", res:"警察去咗。你之後冇再收過佢電話。", e:{sanity:6, fame:2}, f:"guard_police"}
    ]},
  { id:"after_student", band:[21,31], req:{flags:["student_cut"]}, title:"你阿爸住院", where:"醫院", scene:"hospital",
    text:"你當年話「我唔係為你考」。\n\n今日醫院打嚟，話你阿爸想見你。",
    narr:"病房門口有張椅，冇人坐。",
    sys:"提示：你手上有份未簽嘅文件。",
    opts:[
      {label:"去見佢", tag:"回去", res:"你坐咗兩個鐘。佢講咗一句：「你考得幾好。」", e:{family:10, sanity:6}, f:"student_meet"},
      {label:"唔去", tag:"斷", res:"你冇去。三日後你收到佢份遺囑。", e:{family:-10, money:600, sanity:-6}, f:"student_skip"},
      {label:"叫阿妹去", tag:"推", res:"阿妹去咗。佢之後唔再同你講嘢。", e:{family:-6, sanity:2}, f:"student_push"}
    ]}

];

/* ---------- 出身：按開局，四種講法 ---------- */
window.SD_OPEN = {
  plain: [
    { text:"{前世塊}護士叫你「{稱}」。你阿爸{爸}企喺床邊，你阿媽{媽}仲未拔喉。旁邊個保溫箱，{妹}喺入面望住你。",
      opts:[
        {label:"用成年人嘅眼神望返你阿爸", tag:"怪胎", res:"你阿爸退後半步，然後笑到喊：「呢個仔，識嘢。」", e:{fame:8, family:4}},
        {label:"放聲大喊，扮一個正常嬰兒", tag:"正常", res:"全醫院鬆一口氣。三個月後，你已經用眼神同你阿爸傾完第一筆生意。", e:{fame:-3, money:400}},
        {label:"舉高手，指住保溫箱", tag:"狗血", res:"{妹}喺保溫箱度對你笑。護士打咗個冷顫。", e:{fame:6, family:-4}, f:"sister"},
        {label:"喊住叫佢一聲「爸爸」", tag:"煽情", res:"你阿爸當場崩潰。你阿媽話：「佢連自己個仔都認唔出。」", e:{family:8, fame:-2}}
      ]},
    { text:"{前世塊}你係剖腹出世。護士抱你出嚟嗰刻，你阿爸仲喺會議。\n\n你阿媽望住你，講咗句：「唔似佢。」",
      opts:[
        {label:"大哭，證明自己似", tag:"爭寵", res:"你喊到全層樓都聽到。你阿爸趕到醫院嗰陣，你已經喊到冇聲。", e:{family:6, fame:2}},
        {label:"望住你阿媽，笑", tag:"早熟", res:"你阿媽呆咗，然後攬到你透唔到氣。", e:{family:10, fame:-2}},
        {label:"閉氣，扮唔喺度", tag:"逃", res:"護士拍咗你三下。你張開眼，全房人哭晒。", e:{sanity:-4, fame:4}},
        {label:"捉住護士隻手指", tag:"溫柔", res:"護士之後申請調去你屋企做私家護士。", e:{family:4, money:-100}}
      ]}
  ],
  rebirth: [
    { text:"{前世塊}護士叫你「{稱}」。你阿爸{爸}企喺床邊，你阿媽{媽}仲未拔喉。旁邊個保溫箱，{妹}喺入面望住你。\n\n你記得自己上一次係點死。呢次你唔會再犯。",
      opts:[
        {label:"用成年人嘅眼神望返你阿爸", tag:"穿越", res:"你阿爸退後半步，然後笑到喊：「呢個仔，識嘢。」", e:{fame:8, family:4}},
        {label:"裝作乜都唔記得", tag:"藏", res:"你扮咗三個月嬰兒。你阿媽話你「好乖」。", e:{family:6, sanity:4}},
        {label:"舉高手，指住保溫箱", tag:"狗血", res:"{妹}喺保溫箱度對你笑。你記得，上一世就係佢。", e:{fame:6, family:-6}, f:"sister"},
        {label:"即刻搵你阿爸對質", tag:"直球", res:"你講咗一句只有你阿爸明嘅話。佢面色變咗。", e:{fame:4, family:-4, sanity:-6}, f:"confront"}
      ]}
  ],
  cross: [
    { text:"{前世塊}你張開眼，燈太光。護士叫你「{稱}」。\n\n呢個世界有電、有玻璃、有衫掛喺窗外面。你聽唔明一半嘅字。",
      opts:[
        {label:"照住學，逐個字問", tag:"求學", res:"你三個月識講。護士話你係天才，你只係想知「電梯」係咩。", e:{fame:8, sanity:2}},
        {label:"扮啞，先觀察", tag:"藏", res:"你觀察咗一年。你知邊個人講嘢算數。", e:{family:2, sanity:6}, f:"mute"},
        {label:"講你屋企嘅事", tag:"露餡", res:"你講咗個唔存在嘅地方。你阿爸請咗三個師傅嚟。", e:{fame:4, family:-4, chaos:8}},
        {label:"指住保溫箱，問呢個係咩", tag:"好奇", res:"護士解釋咗半個鐘。你聽到「妹妹」兩個字，然後停咗。", e:{family:4, fame:2}}
      ]}
  ],
  system: [
    { text:"{前世塊}「宿主，開機。」你把聲講完，護士先至抱你出嚟。\n\n你阿爸{爸}企喺床邊，你阿媽{媽}仲未拔喉。",
      opts:[
        {label:"問系統：任務係咩", tag:"配合", res:"「主線任務：活到第十二集。」你覺得好簡單。", e:{fame:4, sanity:-4}, f:"quest"},
        {label:"叫系統收聲", tag:"反抗", res:"把聲靜咗三個月。你第一次覺得安靜得可怕。", e:{sanity:6, fame:-2}, f:"muteai"},
        {label:"要求換一個願望", tag:"談判", res:"「權限不足。」你記住呢四個字。", e:{fame:2, chaos:4}, f:"denied"},
        {label:"望住保溫箱，問系統佢係唔係敵人", tag:"中二", res:"系統答：「係玩家。」", e:{fame:6, family:-4, chaos:6}, f:"sister"}
      ]}
  ]
};

/* ---------- 大結局 ---------- */
window.SD_FINAL = {
  text:"最後一集。編劇、系統、你阿妹、你阿爸，同埋那些你辜負過嘅人，全部企喺同一個場景。\n\n你要揀一個結尾。",
  narr:"所有人企喺同一個場景。冇人走開。",
  sys:"提示：呢個選擇唔可以撤銷。",
  opts:[
    {label:"宣佈呢個世界由今日起歸我", tag:"王朝", res:"", e:{fame:10}},
    {label:"放低一切，同一個人走", tag:"真愛", res:"", e:{family:10, money:-1000}},
    {label:"接受系統嘅願望，消失喺呢個世界", tag:"飛升", res:"", e:{}, f:"ascend"},
    {label:"乜都唔做，等世界自己收尾", tag:"留白", res:"", e:{sanity:10}}
  ]
};
