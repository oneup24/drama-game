/* 場面池 —— 每局由呢個池抽 10 個，所以兩局唔會一樣 */
window.SD_SCENES = [
  /* ---------- 童年 3–12 ---------- */
  { id:"talent", band:[3,8], title:"天才測試", where:"祖屋大廳", scene:"hall",
    text:"家族為你安排咗第一個測試：背《孫子兵法》。你背咗《抖音熱門一百首》前三十秒。\n\n太爺坐喺正中，九十二歲，等你開口。",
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
      {label:"記住佢個名，唔出聲", tag:"深情", res:"你記住咗。二十年後你會後悔自己當時冇講嘢。", e:{family:2}, f:"tissue", love:1},
      {label:"接過紙巾，再遞返一張畀佢", tag:"溫柔", res:"你哋互相抹鼻。全班同學覺得你哋有病。", e:{family:4, fame:-1}, f:"tissue", love:1}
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
    text:"你阿爸擺咗份表格喺檯面：醫科、法律、商科。\n\n冇「其他」呢個選項。",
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
  { id:"reunion", band:[21,27], title:"舊同學聚會", where:"會所", scene:"banquet",
    text:"中學同學聚會。當年撞跌你杯咖啡嗰個，而家坐你對面。\n\n佢話：「我其實想同你講對唔住。」",
    narr:"全檯靜咗。",
    sys:"提示：呢個人會記住你點答。",
    opts:[
      {label:"話：我唔記得咗", tag:"體面", res:"佢鬆一口氣。你其實記得。", e:{family:4, fame:2}},
      {label:"話：唔使對唔住，你當年救咗我", tag:"反轉", res:"你講咗原因。佢呆咗。全檯人第一次認真聽你講嘢。", e:{family:6, fame:4}, f:"coffeefriend"},
      {label:"要佢當眾道歉三次", tag:"羞辱", res:"佢照做。全檯人之後冇再約你。", e:{fame:4, family:-8, chaos:6}},
      {label:"幫佢介紹份工", tag:"提攜", res:"佢做咗你公司嘅人。三年後佢救咗你一單生意。", e:{money:200, family:4}, f:"hiredold"}
    ]},
  { id:"chairman", band:[18,24], title:"主席位", where:"集團總部", scene:"office",
    text:"你坐上主席位。第一個決定：集團要裁三千人。\n\n會議室得你一個。窗外落雨。",
    narr:"會議室得你一個。窗外落雨。",
    sys:"提示：呢個決定會跟你到最後一集。",
    opts:[
      {label:"裁，全部裁", tag:"霸總", res:"股價升 18%。三千個家庭嘅燈，當晚同時熄咗。", e:{money:1000, family:-2, fame:4, chaos:6}, f:"layoff"},
      {label:"全部加薪，錢我出", tag:"洗白", res:"你賣咗兩架私人飛機。股東罵咗你三個鐘，員工叫你老闆。", e:{money:-800, family:8, fame:6}},
      {label:"宣佈集團轉做短劇平台", tag:"中二", res:"全城覺得你癲。半年後，全城都在拍短劇。", e:{money:200, fame:10}, f:"drama"},
      {label:"宣佈總部搬去你屋企樓下", tag:"荒謬", res:"全城記者去到你屋企樓下。你阿媽好開心。", e:{family:6, fame:6, chaos:4}}
    ]},
  { id:"engagement", band:[21,26], title:"訂婚宴", where:"{城}會所", scene:"banquet",
    text:"你阿爸幫你訂咗婚。對方係另一個家族嘅女，你未見過。\n\n今晚就見。你可以帶另一個人去。",
    narr:"今晚就見。你可以帶另一個人去。",
    sys:"提示：宴會廳有十七部手機在直播。",
    opts:[
      {label:"照訂，門當戶對", tag:"現實", res:"你喺宴會上第一次見到佢。佢同你講嘅第一句：「我唔會愛你。」", e:{money:800, family:4, fame:2}},
      {label:"當場逃婚", tag:"甩門", res:"你由二樓跳落泳池。全城記者追咗你三條街。", e:{fame:6, family:-8, money:-200}, f:"runaway"},
      {label:"帶一個窮朋友出席", tag:"狗血", res:"你阿爸塊面由紅變白。你朋友反而同佢傾得好好。", e:{family:-6, fame:8}, f:"poorPublic"},
      {label:"台上宣佈：我要收購你間公司", tag:"霸總", res:"對方阿爸心臟病發。你阿爸第一次拍手。", e:{fame:10, family:-6, money:400}}
    ]},
  { id:"charity", band:[24,30], title:"慈善晚宴", where:"酒店宴會廳", scene:"banquet",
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
  { id:"interview", band:[25,31], title:"專訪", where:"直播室", scene:"office",
    text:"記者問：「你覺得你成功，靠实力定靠屋企？」\n\n鏡頭對住你，直播。",
    narr:"鏡頭紅燈亮住。",
    sys:"提示：呢條片會掛熱搜一整日。",
    opts:[
      {label:"答：靠屋企", tag:"誠實", res:"全網呆咗，然後嘈到拆天。你阿爸第一次公開讚你。", e:{fame:10, family:6, chaos:6}},
      {label:"答：靠实力", tag:"官方", res:"好安全，好悶。片段三日後沉底。", e:{fame:2}},
      {label:"答：靠你", tag:"反問", res:"你反問記者。全場笑咗，訪問片段爆紅。", e:{fame:8, sanity:2}, f:"quotable"},
      {label:"離場", tag:"耍大牌", res:"直播中你起身走。主持呆咗十秒。", e:{fame:-4, chaos:8, family:-2}}
    ]},
  { id:"board", band:[26,32], title:"董事會", where:"總部頂樓", scene:"office2",
    text:"你阿妹召開緊急董事會，話你精神有問題，要求你交出主席位。\n\n她坐喺長桌對面，位置係你以前坐嘅。",
    narr:"你阿妹坐喺你以前個位，笑住望住你。",
    sys:"警告：宿主信任度下降。建議：唔好再扮失憶。",
    opts:[
      {label:"反擊，公開佢嘅 DNA", tag:"打臉", res:"你投影咗份報告上大螢幕。佢冇否認，佢只係笑。", e:{fame:10, family:-10}, f:"war"},
      {label:"讓位，去環遊世界", tag:"放手", res:"你交出印章，買咗一張單程機票。佢喺你背後講：「多謝。」", e:{family:6, fame:-6, money:-200}},
      {label:"同佢合作，一人一半", tag:"成熟", res:"你哋簽咗份合同。第七條：任何一方唔准死。", e:{family:10, fame:2}, f:"pact"},
      {label:"提議：我哋兩個一齊拆咗間公司", tag:"瘋", res:"你阿妹第一次笑到收唔到聲。", e:{family:4, chaos:10, money:-400}}
    ]},
  { id:"broke", band:[28,33], title:"破產", where:"辦公室", scene:"office",
    text:"會計話你知：三日後，你乜都冇。\n\n你辦公室啲傢俬已經有人落訂。",
    narr:"會計走咗之後，間房好靜。",
    sys:"提示：你可以保住一樣嘢。",
    opts:[
      {label:"保住個名", tag:"硬淨", res:"你簽咗個人擔保。全城等你翻身。", e:{fame:8, money:-800, family:2}},
      {label:"保住層樓，賣晒其他", tag:"務實", res:"你搬返細屋。你阿媽第一次嚟探你。", e:{family:8, money:-400, fame:-4}},
      {label:"保住員工嘅糧", tag:"傻", res:"你賣咗錶、車、同最後一架鋼琴。員工一個都冇走。", e:{money:-900, family:6, fame:6}, f:"paidstaff"},
      {label:"走佬", tag:"逃生", res:"你買咗張機票，冇同任何人講。", e:{fame:-8, family:-10, money:200, sanity:-6}, f:"flee"}
    ]},
  { id:"wish", band:[27,33], title:"系統", where:"你自己間房", scene:"room",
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
