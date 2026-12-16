// ============================================
// 我的短劇人生（幽默的）— 事件模組
// 獨立於原遊戲引擎，透過 DOM 觀察年齡變化觸發事件
// ============================================
(function(){
  'use strict';

  // ---------- 事件資料庫（從 shortdrama_events.csv 轉換而來）----------
  var EVENTS = [
  {"event_id":"EVT_001","event_name":"高級店被趕出","theme":"身份反轉","sub_theme":"隱藏繼承人","trigger_age_min":18,"trigger_age_max":35,"trigger_attr":{"money":0,"fame":0},"trigger_flag":"","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":0,"description":"你穿普通衣服進入頂級珠寶店，店員一臉鄙夷：「這裡沒有你買得起的東西。」其實你口袋裡有一張黑金卡。","option_a_text":"當場刷黑卡買下全店珠寶","option_a_attr_changes":{"money":-500,"fame":80,"dignity":30},"option_a_flag":"revealed_wealth","option_a_char_impact":{"loyal_assistant":10},"option_b_text":"裝作沒錢，默默走出店門繼續觀察","option_b_attr_changes":{"hidden_identity":1,"stress":10},"option_b_flag":"keeping_low_profile","option_b_char_impact":{},"option_c_text":"大聲揭露繼承人身份，讓店員跪地道歉","option_c_attr_changes":{"fame":50,"stress":40,"chaos":30},"option_c_flag":"public_scandal","option_c_char_impact":{"toxic_bestie":-10,"rude_colleague":-20},"unlock_event_id":"EVT_002","prerequisite_event_id":"","collection_hint":"？？？ - 年輕時在名店可能遇到身份反轉"},
  {"event_id":"EVT_002","event_name":"店員態度180度大轉彎","theme":"身份反轉","sub_theme":"隱藏繼承人","trigger_age_min":18,"trigger_age_max":35,"trigger_attr":{},"trigger_flag":"revealed_wealth","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":0,"description":"剛才還趕你出去的店員，現在彎腰鞠躬：「歡迎貴賓光臨，需要辦理VIP卡嗎？」","option_a_text":"接受殷勤，買下整間店","option_a_attr_changes":{"money":-1000,"fame":60,"dignity":20},"option_a_flag":"store_owner","option_a_char_impact":{"loyal_assistant":15},"option_b_text":"冷淡回應，轉身離開","option_b_attr_changes":{"hidden_identity":1},"option_b_flag":"","option_b_char_impact":{},"option_c_text":"拍照發社群，標註「不尊重顧客的下場」","option_c_attr_changes":{"fame":100,"chaos":40,"stress":20},"option_c_flag":"viral_scandal","option_c_char_impact":{"toxic_bestie":-5,"gossipy_neighbor":10},"unlock_event_id":"","prerequisite_event_id":"EVT_001","collection_hint":"？？？ - 揭露身份後的反應"},
  {"event_id":"EVT_003","event_name":"家族DNA鑑定風雲","theme":"身份反轉","sub_theme":"真千金/假千金","trigger_age_min":20,"trigger_age_max":30,"trigger_attr":{"fame":20},"trigger_flag":"","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":0,"description":"豪門家族要做DNA鑑定，傳聞你是多年前被調包的真千金。整個家族陷入混亂。","option_a_text":"主動配合鑑定，揭露真相","option_a_attr_changes":{"fame":50,"family":-30,"stress":40},"option_a_flag":"dna_confirmed","option_a_char_impact":{"cunning_butler":20,"toxic_bestie":-50},"option_b_text":"拒絕鑑定，假裝什麼都不知道","option_b_attr_changes":{"family":10,"stress":20},"option_b_flag":"dna_refused","option_b_char_impact":{"toxic_bestie":10},"option_c_text":"偷偷交換DNA樣本，操縱結果","option_c_attr_changes":{"fame":-20,"chaos":60,"money":100},"option_c_flag":"dna_faked","option_c_char_impact":{"cunning_butler":-30},"unlock_event_id":"EVT_004","prerequisite_event_id":"","collection_hint":"？？？ - 20歲左右可能捲入豪門身份之爭"},
  {"event_id":"EVT_004","event_name":"真千金身份公開","theme":"身份反轉","sub_theme":"真千金/假千金","trigger_age_min":20,"trigger_age_max":30,"trigger_attr":{},"trigger_flag":"dna_confirmed","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":0,"description":"DNA結果出爐，你是被調包20年的真千金。假千金當場崩潰，家族會議決定遺產歸屬。","option_a_text":"要求分回所有遺產，趕走假千金","option_a_attr_changes":{"money":5000,"family":-80,"revenge":60},"option_a_flag":"took_all_inheritance","option_a_char_impact":{"cunning_butler":10,"toxic_bestie":-80},"option_b_text":"寬大處理，給假千金一點體面","option_b_attr_changes":{"money":1000,"family":20,"fame":30},"option_b_flag":"merciful_heir","option_b_char_impact":{"cunning_butler":5,"toxic_bestie":-20},"option_c_text":"放棄遺產，只想要父母認可","option_c_attr_changes":{"money":0,"family":50,"fame":20},"option_c_flag":"only_want_love","option_c_char_impact":{"cunning_butler":30,"toxic_bestie":-10},"unlock_event_id":"","prerequisite_event_id":"EVT_003","collection_hint":"？？？ - 身份確認後的抉擇"},
  {"event_id":"EVT_080","event_name":"被保安趕出豪門宴會","theme":"身份反轉","sub_theme":"隱藏繼承人","trigger_age_min":20,"trigger_age_max":40,"trigger_attr":{"fame":5},"trigger_flag":"","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":0,"description":"你闖入豪門宴會想找回遺產，被保安以「不符合入場資格」強行趕出。你口袋裡有家族唯一黑金邀請函。","option_a_text":"掏出邀請函，當場揭露身份","option_a_attr_changes":{"fame":80,"money":1000,"family":30},"option_a_flag":"revealed_heir","option_a_char_impact":{"cunning_butler":30,"toxic_bestie":-40},"option_b_text":"裝作沒事，從後門溜進去","option_b_attr_changes":{"chaos":20,"stress":20,"hidden_identity":1},"option_b_flag":"sneaked_in","option_b_char_impact":{"spirit_neighbor":10},"option_c_text":"買通保安，讓他們幫你鬧事","option_c_attr_changes":{"chaos":50,"money":-200,"fame":-20},"option_c_flag":"bribed_guards","option_c_char_impact":{"cunning_butler":-20},"unlock_event_id":"EVT_002","prerequisite_event_id":"","collection_hint":"？？？ - 豪門宴會可能有隱藏身份發威"},
  {"event_id":"EVT_010","event_name":"契約結婚到期","theme":"感情糾葛","sub_theme":"契約結婚","trigger_age_min":22,"trigger_age_max":28,"trigger_attr":{"fame":15},"trigger_flag":"","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":0,"description":"你與霸道總裁的契約結婚今日到期。合約寫明：到期若不續約，違約金一億，且必須公開宣布離婚。他遞給你一支筆。","option_a_text":"撕毀合約，承認真心","option_a_attr_changes":{"fame":40,"relationship":80,"money":-100},"option_a_flag":"true_love_contract","option_a_char_impact":{"loyal_assistant":10},"option_b_text":"簽字離婚，拿違約金走人","option_b_attr_changes":{"money":100,"relationship":-60,"dignity":20},"option_b_flag":"divorced_with_money","option_b_char_impact":{"ex_new_partner":20},"option_c_text":"偷偷修改合約條款，讓他無法拒絕續約","option_c_attr_changes":{"fame":-20,"chaos":40,"relationship":30},"option_c_flag":"manipulated_contract","option_c_char_impact":{"cunning_butler":15},"unlock_event_id":"EVT_011","prerequisite_event_id":"","collection_hint":"？？？ - 20多歲可能遇到契約結婚到期"},
  {"event_id":"EVT_011","event_name":"前任新歡登場","theme":"感情糾葛","sub_theme":"前任複仇","trigger_age_min":22,"trigger_age_max":30,"trigger_attr":{"fame":30},"trigger_flag":"divorced_with_money","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":0,"description":"你在高級餐廳慶祝單身，前任帶著新歡出現，新歡看起來更成功、更有錢，並故意炫耀。","option_a_text":"當場公開揭露前任醜聞","option_a_attr_changes":{"fame":-20,"revenge":50,"chaos":50},"option_a_flag":"exposed_ex_scandal","option_a_char_impact":{"toxic_bestie":-10,"ex_new_partner":-50},"option_b_text":"微笑祝福，展示你的新身份","option_b_attr_changes":{"fame":60,"revenge":30,"dignity":40},"option_b_flag":"graceful_victory","option_b_char_impact":{"ex_new_partner":-30},"option_c_text":"裝作沒看見，直接離開","option_c_attr_changes":{"fame":0,"stress":30,"revenge":-10},"option_c_flag":"avoided_confrontation","option_c_char_impact":{"spirit_neighbor":10},"unlock_event_id":"","prerequisite_event_id":"EVT_010","collection_hint":"？？？ - 離婚後可能遇到前任"},
  {"event_id":"EVT_012","event_name":"惡毒閨蜜背叛","theme":"感情糾葛","sub_theme":"惡毒閨蜜","trigger_age_min":18,"trigger_age_max":35,"trigger_attr":{"relationship":30},"trigger_flag":"","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":0,"description":"你發現閨蜜私下搶奪你的機會——從工作案子到戀愛對象，甚至偷了你的設計稿。","option_a_text":"當面對質，斷絕來往","option_a_attr_changes":{"fame":20,"chaos":30,"relationship":-50},"option_a_flag":"broke_up_with_bestie","option_a_char_impact":{"toxic_bestie":-100},"option_b_text":"假裝不知道，反過來反算計她","option_b_attr_changes":{"revenge":60,"money":100,"chaos":40},"option_b_flag":"counter_attacked_bestie","option_b_char_impact":{"toxic_bestie":-80,"cunning_butler":10},"option_c_text":"原諒她，但要求她公開道歉","option_c_attr_changes":{"fame":10,"relationship":-10,"stress":20},"option_c_flag":"forgave_bestie","option_c_char_impact":{"toxic_bestie":-30},"unlock_event_id":"EVT_013","prerequisite_event_id":"","collection_hint":"？？？ - 信任的人可能會背叛你"},
  {"event_id":"EVT_013","event_name":"閨蜜跪求原諒","theme":"感情糾葛","sub_theme":"惡毒閨蜜","trigger_age_min":18,"trigger_age_max":35,"trigger_attr":{},"trigger_flag":"counter_attacked_bestie","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":0,"description":"你反擊成功後，閨蜜失去一切，跪在你門口哀求原諒，願意做你的僕人。","option_a_text":"收留她，當作長期奴僕","option_a_attr_changes":{"chaos":20,"fame":-10,"money":20},"option_a_flag":"enslaved_bestie","option_a_char_impact":{"toxic_bestie":-90},"option_b_text":"拒絕，報警處理她的詐騙","option_b_attr_changes":{"fame":30,"dignity":30,"chaos":-20},"option_b_flag":"jailed_bestie","option_b_char_impact":{"toxic_bestie":-100},"option_c_text":"假裝原諒，實際繼續利用她","option_c_attr_changes":{"chaos":40,"money":50,"fame":-20},"option_c_flag":"used_bestie","option_c_char_impact":{"toxic_bestie":-50},"unlock_event_id":"","prerequisite_event_id":"EVT_012","collection_hint":"？？？ - 背叛者求饒時的抉擇"},
  {"event_id":"EVT_014","event_name":"契約戀人真心發作","theme":"感情糾葛","sub_theme":"契約戀愛","trigger_age_min":20,"trigger_age_max":30,"trigger_attr":{"fame":20,"relationship":25},"trigger_flag":"","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":0,"description":"你與契約戀人合約將到期，但對方在最後一晚對你說：「我不想當戀人，我想當你的正宮。」","option_a_text":"接受求愛，撕毀合約","option_a_attr_changes":{"relationship":60,"fame":10,"chaos":20},"option_a_flag":"contract_to_true_love","option_a_char_impact":{"ex_new_partner":-30},"option_b_text":"堅持合約，分手後作陌路人","option_b_attr_changes":{"relationship":-70,"fame":30,"dignity":20},"option_b_flag":"contract_ended","option_b_char_impact":{"ex_new_partner":20},"option_c_text":"延長合約，但要求增加條款","option_c_attr_changes":{"chaos":10,"money":50,"relationship":10},"option_c_flag":"contract_extended","option_c_char_impact":{},"unlock_event_id":"","prerequisite_event_id":"","collection_hint":"？？？ - 契約關係可能變成真感情"},
  {"event_id":"EVT_020","event_name":"重生開啟：回到18歲","theme":"時間類","sub_theme":"重生","trigger_age_min":18,"trigger_age_max":18,"trigger_attr":{},"trigger_flag":"reincarnator","is_reincarnation_only":1,"is_transmigration_only":0,"is_system_only":0,"description":"你睜開眼，回到了18歲。記憶完整保留，你知道未來誰會背叛、哪隻股票會漲。但旁人看着你像怪胎。","option_a_text":"依照前世記憶，提前避開所有災難","option_a_attr_changes":{"knowledge":60,"sanity":-30,"stress":-20},"option_a_flag":"followed_fate","option_a_char_impact":{"cunning_butler":10},"option_b_text":"刻意改變軌跡，試過前世沒做過的事","option_b_attr_changes":{"chaos":70,"knowledge":20,"sanity":-10},"option_b_flag":"changed_fate","option_b_char_impact":{"toxic_bestie":-20},"option_c_text":"裝作沒有重生，重新過一次平凡人生","option_c_attr_changes":{"sanity":10,"knowledge":0,"stress":10},"option_c_flag":"pretended_normal","option_c_char_impact":{},"unlock_event_id":"EVT_021","prerequisite_event_id":"","collection_hint":"？？？ - 18歲開局可能是重生者"},
  {"event_id":"EVT_021","event_name":"別人懷疑你精神不正常","theme":"時間類","sub_theme":"重生","trigger_age_min":18,"trigger_age_max":25,"trigger_attr":{"sanity":40},"trigger_flag":"followed_fate","is_reincarnation_only":1,"is_transmigration_only":0,"is_system_only":0,"description":"你預知未來並提前警告別人，結果別人覺得你胡言亂語，建議你去看「毒舌醫生」。","option_a_text":"堅持預知是真實的","option_a_attr_changes":{"sanity":-20,"fame":-10,"knowledge":10},"option_a_flag":"claimed_psychic","option_a_char_impact":{"sharp_tongue_doctor":-20},"option_b_text":"假裝道歉，私下繼續利用預知優勢","option_b_attr_changes":{"sanity":10,"chaos":20,"money":50},"option_b_flag":"secretly_used_knowledge","option_b_char_impact":{"sharp_tongue_doctor":10},"option_c_text":"乾脆去見醫生，偷偷觀察醫生弱點","option_c_attr_changes":{"sanity":0,"knowledge":30,"stress":20},"option_c_flag":"visited_doctor","option_c_char_impact":{"sharp_tongue_doctor":30},"unlock_event_id":"","prerequisite_event_id":"EVT_020","collection_hint":"？？？ - 預知未來的代價"},
  {"event_id":"EVT_022","event_name":"前世仇人再次登場","theme":"時間類","sub_theme":"重生","trigger_age_min":20,"trigger_age_max":35,"trigger_attr":{"revenge":30},"trigger_flag":"followed_fate","is_reincarnation_only":1,"is_transmigration_only":0,"is_system_only":0,"description":"你在街上遇見前世害你家破人亡的仇人，他現在一無所有，乞求你原諒。你知道他未來會再次背叛。","option_a_text":"原諒他，斷絕來往","option_a_attr_changes":{"revenge":-50,"sanity":20,"fame":10},"option_a_flag":"forgave_enemy","option_a_char_impact":{"cunning_butler":10},"option_b_text":"報復，讓他再次跌落谷底","option_b_attr_changes":{"revenge":80,"chaos":40,"fame":-20},"option_b_flag":"revenged_enemy","option_b_char_impact":{"toxic_bestie":-20},"option_c_text":"假裝不認識他，繼續過你的生活","option_c_attr_changes":{"sanity":10,"chaos":-10,"fame":0},"option_c_flag":"ignored_enemy","option_c_char_impact":{},"unlock_event_id":"","prerequisite_event_id":"EVT_020","collection_hint":"？？？ - 重生者可能再次遇到前世仇人"},
  {"event_id":"EVT_030","event_name":"穿越開啟：現代靈魂入古代","theme":"時間類","sub_theme":"穿越","trigger_age_min":16,"trigger_age_max":22,"trigger_attr":{},"trigger_flag":"transmigrator","is_reincarnation_only":0,"is_transmigration_only":1,"is_system_only":0,"description":"你穿進爛俗古裝短劇，成了註定第三集被寫掉的炮灰嫡女。周圍人說古語，你想刷手機卻沒信號。","option_a_text":"用現代常識教訓欺負你的人","option_a_attr_changes":{"chaos":60,"knowledge":20,"sanity":-10},"option_a_flag":"modern_common_sense","option_a_char_impact":{"rude_colleague":-30},"option_b_text":"嚴格按照原著劇本行事，求自保","option_b_attr_changes":{"chaos":-20,"knowledge":10,"stress":-10},"option_b_flag":"followed_original_plot","option_b_char_impact":{"cunning_butler":10},"option_c_text":"嘗試發明近代器物，驚艷全場","option_c_attr_changes":{"chaos":40,"knowledge":50,"money":100},"option_c_flag":"invented_things","option_c_char_impact":{"loyal_assistant":20},"unlock_event_id":"EVT_031","prerequisite_event_id":"","collection_hint":"？？？ - 16歲左右可能穿越到古代"},
  {"event_id":"EVT_031","event_name":"古代人對現代行為的反應","theme":"時間類","sub_theme":"穿越","trigger_age_min":16,"trigger_age_max":25,"trigger_attr":{},"trigger_flag":"modern_common_sense","is_reincarnation_only":0,"is_transmigration_only":1,"is_system_only":0,"description":"你在古代宴會上用刀叉吃飯，說「這道菜擺盤太差勁」，所有人看著你像外星人。","option_a_text":"解釋這是「異國禮儀」","option_a_attr_changes":{"fame":10,"chaos":20,"sanity":-10},"option_a_flag":"lied_about_foreign_etiquette","option_a_char_impact":{"gossipy_neighbor":15},"option_b_text":"承認自己來自未來，被當成瘋子","option_b_attr_changes":{"fame":-30,"chaos":50,"sanity":-30},"option_b_flag":"admitted_time_travel","option_b_char_impact":{"fortune_teller":20},"option_c_text":"乾脆裝傻，改用筷子","option_c_attr_changes":{"fame":0,"chaos":-10,"stress":10},"option_c_flag":"adapted_to_ancient","option_c_char_impact":{},"unlock_event_id":"","prerequisite_event_id":"EVT_030","collection_hint":"？？？ - 現代常識在古代的烏龍"},
  {"event_id":"EVT_032","event_name":"書中人物覺醒自我意識","theme":"時間類","sub_theme":"穿越","trigger_age_min":20,"trigger_age_max":30,"trigger_attr":{"knowledge":40},"trigger_flag":"followed_original_plot","is_reincarnation_only":0,"is_transmigration_only":1,"is_system_only":0,"description":"原著中的反派角色突然對你說：「我知道你不是這個世界的人，你在操縱我們。」他要求你解釋。","option_a_text":"承認來自外部世界，講述真相","option_a_attr_changes":{"chaos":50,"knowledge":30,"sanity":-10},"option_a_flag":"confessed_transmigration","option_a_char_impact":{"cunning_butler":20},"option_b_text":"裝傻，說他說話不清不楚","option_b_attr_changes":{"chaos":-20,"sanity":10,"stress":20},"option_b_flag":"denied_awareness","option_b_char_impact":{},"option_c_text":"威脅他，說如果不聽話就寫掉他","option_c_attr_changes":{"revenge":40,"chaos":60,"fame":-20},"option_c_flag":"threatened_character","option_c_char_impact":{"rude_colleague":-50},"unlock_event_id":"","prerequisite_event_id":"EVT_030","collection_hint":"？？？ - 書中角色可能發現你是穿越者"},
  {"event_id":"EVT_040","event_name":"時空迴圈：同一天重複","theme":"時間類","sub_theme":"時空迴圈","trigger_age_min":20,"trigger_age_max":40,"trigger_attr":{},"trigger_flag":"","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":0,"description":"鬧鐘又響了，今天是第37次經歷同一天。你知道誰會摔跤，誰會遞錯文件。","option_a_text":"利用預知惡作劇，讓討厭的人出糗","option_a_attr_changes":{"chaos":50,"fame":20,"sanity":-20},"option_a_flag":"loop_prankster","option_a_char_impact":{"rude_colleague":-40},"option_b_text":"嘗試不同選項，試圖找出打破迴圈的關鍵","option_b_attr_changes":{"knowledge":60,"stress":40,"sanity":-10},"option_b_flag":"loop_solver","option_b_char_impact":{"cunning_butler":10},"option_c_text":"乾脆放棄，當這一天是假期過","option_c_attr_changes":{"chaos":-10,"stress":-30,"knowledge":0},"option_c_flag":"loop_slacker","option_c_char_impact":{"spirit_neighbor":10},"unlock_event_id":"EVT_041","prerequisite_event_id":"","collection_hint":"？？？ - 某一天可能會無限循環"},
  {"event_id":"EVT_041","event_name":"迴圈中的存在焦慮","theme":"時間類","sub_theme":"時空迴圈","trigger_age_min":20,"trigger_age_max":40,"trigger_attr":{"sanity":50},"trigger_flag":"loop_solver","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":0,"description":"你開始懷疑自己是否還是「你」，還是只是這一天的無數個複製品。旁人發現你越來越古怪。","option_a_text":"向神秘算命老闆求助","option_a_attr_changes":{"sanity":10,"money":-50,"knowledge":20},"option_a_flag":"consulted_fortune_teller","option_a_char_impact":{"fortune_teller":30},"option_b_text":"忍耐，繼續嘗試破解迴圈","option_b_attr_changes":{"sanity":-20,"knowledge":30,"stress":50},"option_b_flag":"kept_trying","option_b_char_impact":{},"option_c_text":"告訴親近的人，看他們反應","option_c_attr_changes":{"sanity":-10,"relationship":20,"chaos":30},"option_c_flag":"told_someone","option_c_char_impact":{"loyal_assistant":10,"cute_child":10},"unlock_event_id":"","prerequisite_event_id":"EVT_040","collection_hint":"？？？ - 循環太久會產生存在危機"},
  {"event_id":"EVT_042","event_name":"迴圈中戀愛對象也記得","theme":"時間類","sub_theme":"時空迴圈","trigger_age_min":20,"trigger_age_max":40,"trigger_attr":{"relationship":40},"trigger_flag":"loop_solver","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":0,"description":"你發現你的戀愛對象也記得每一次重複的一天，他說：「我已經愛了你三百次了。」","option_a_text":"承認感情，一起尋找出口","option_a_attr_changes":{"relationship":80,"sanity":30,"chaos":20},"option_a_flag":"loop_true_love","option_a_char_impact":{"cunning_butler":-10},"option_b_text":"假裝不記得，繼續演戲","option_b_attr_changes":{"relationship":-30,"sanity":-10,"chaos":10},"option_b_flag":"loop_pretend","option_b_char_impact":{},"option_c_text":"利用他記得的事實，獲取優勢","option_c_attr_changes":{"chaos":50,"money":100,"relationship":-50},"option_c_flag":"loop_manipulate","option_c_char_impact":{"toxic_bestie":-40},"unlock_event_id":"","prerequisite_event_id":"EVT_040","collection_hint":"？？？ - 戀愛對象可能也記得迴圈"},
  {"event_id":"EVT_050","event_name":"方案被同事盜取","theme":"職場逆襲","sub_theme":"職場打臉","trigger_age_min":22,"trigger_age_max":35,"trigger_attr":{"fame":10},"trigger_flag":"","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":0,"description":"你熬夜做的提案，在會議上被刁難同事當成自己的作品提出來，經理正準備讚賞他。","option_a_text":"當場指出這是你的作品，拿出證據","option_a_attr_changes":{"fame":30,"relationship":-20,"stress":30},"option_a_flag":"exposed_plagiarism","option_a_char_impact":{"rude_colleague":-50,"loyal_assistant":10},"option_b_text":"忍氣吞聲，私下找經理解釋","option_b_attr_changes":{"fame":0,"stress":50,"dignity":-10},"option_b_flag":"suffered_in_silence","option_b_char_impact":{"rude_colleague":20},"option_c_text":"反過來偷他的下一個方案","option_c_attr_changes":{"chaos":40,"fame":-10,"money":20},"option_c_flag":"stole_back_scheme","option_c_char_impact":{"rude_colleague":-30},"unlock_event_id":"EVT_051","prerequisite_event_id":"","collection_hint":"？？？ - 職場上可能被盜取成果"},
  {"event_id":"EVT_051","event_name":"總裁賞識你","theme":"職場逆襲","sub_theme":"職場打臉","trigger_age_min":22,"trigger_age_max":35,"trigger_attr":{"fame":30},"trigger_flag":"exposed_plagiarism","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":0,"description":"霸道總裁在會議後單獨找你，說他早就知道方案是你做的，想要提拔你做私人助理，條件是「不能告訴任何人」。","option_a_text":"接受提拔，成為影子助理","option_a_attr_changes":{"money":200,"fame":10,"stress":40},"option_a_flag":"shadow_assistant","option_a_char_impact":{"loyal_assistant":30},"option_b_text":"婉拒，想要光明正大的晉升","option_b_attr_changes":{"fame":40,"stress":-10,"relationship":10},"option_b_flag":"open_promotion","option_b_char_impact":{"cunning_butler":10},"option_c_text":"接受，但要求額外獎金","option_c_attr_changes":{"money":500,"fame":5,"chaos":20},"option_c_flag":"bribed_boss","option_c_char_impact":{"cunning_butler":-10},"unlock_event_id":"","prerequisite_event_id":"EVT_050","collection_hint":"？？？ - 揭露抄襲後可能受到賞識"},
  {"event_id":"EVT_052","event_name":"辦公室戀愛曝光","theme":"職場逆襲","sub_theme":"職場戀愛","trigger_age_min":22,"trigger_age_max":35,"trigger_attr":{"relationship":30},"trigger_flag":"","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":0,"description":"你與上司的辦公室戀愛被刁難同事拍下照片，發到公司群組。公司規定辦公室戀愛要申報，違者可能調職。","option_a_text":"公開承認，接受調職風險","option_a_attr_changes":{"relationship":40,"fame":30,"stress":40},"option_a_flag":"public_office_romance","option_a_char_impact":{"loyal_assistant":10},"option_b_text":"否認一切，堅持是誤會","option_b_attr_changes":{"relationship":-20,"dignity":-10,"stress":20},"option_b_flag":"denied_romance","option_b_char_impact":{"rude_colleague":20},"option_c_text":"威脅同事，刪除照片並收買他","option_c_attr_changes":{"chaos":40,"money":-300,"fame":-20},"option_c_flag":"blackmailed_colleague","option_c_char_impact":{"rude_colleague":-50},"unlock_event_id":"","prerequisite_event_id":"","collection_hint":"？？？ - 職場戀愛可能不慎曝光"},
  {"event_id":"EVT_053","event_name":"毒舌醫生診斷","theme":"超自然烏龍","sub_theme":"職場烏龍","trigger_age_min":30,"trigger_age_max":50,"trigger_attr":{"stress":60},"trigger_flag":"","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":0,"description":"你去看毒舌醫生，他一臉厭惡地說：「妳這病沒救了，錢付齊了才治。」","option_a_text":"付錢治療，不跟他計較","option_a_attr_changes":{"money":-100,"health":50,"sanity":-10},"option_a_flag":"paid_quack_doctor","option_a_char_impact":{"sharp_tongue_doctor":20},"option_b_text":"當場反駁，要求換醫生","option_b_attr_changes":{"sanity":20,"chaos":30,"stress":20},"option_b_flag":"argued_with_doctor","option_b_char_impact":{"sharp_tongue_doctor":-50},"option_c_text":"假裝沒聽見，轉身離開","option_c_attr_changes":{"health":-20,"stress":10,"sanity":0},"option_c_flag":"avoided_doctor","option_c_char_impact":{"sharp_tongue_doctor":-10},"unlock_event_id":"","prerequisite_event_id":"","collection_hint":"？？？ - 高壓下可能遇到毒舌醫生"},
  {"event_id":"EVT_060","event_name":"萌娃直球揭穿秘密","theme":"家庭育兒","sub_theme":"單親育兒","trigger_age_min":25,"trigger_age_max":40,"trigger_attr":{"relationship":20},"trigger_flag":"","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":0,"description":"你帶5歲孩子參加家族聚餐，孩子突然大聲說：「媽媽，那位叔叔和你在酒店待了整個晚上！」全場沈默。","option_a_text":"讓孩子繼續說，看誰先崩潰","option_a_attr_changes":{"chaos":70,"fame":-20,"humor":80},"option_a_flag":"let_child_speak","option_a_char_impact":{"cute_child":30,"gossipy_neighbor":40},"option_b_text":"趕緊帶孩子離開，假裝沒聽見","option_b_attr_changes":{"chaos":-20,"stress":40,"relationship":-10},"option_b_flag":"took_child_away","option_b_char_impact":{"cute_child":-10},"option_c_text":"當場解釋這是「工作會面」","option_c_attr_changes":{"fame":-10,"chaos":20,"stress":20},"option_c_flag":"lied_about_meeting","option_c_char_impact":{"toxic_bestie":-10},"unlock_event_id":"","prerequisite_event_id":"","collection_hint":"？？？ - 帶孩子參加聚餐可能發生直球事件"},
  {"event_id":"EVT_061","event_name":"婆媳大戰","theme":"家庭育兒","sub_theme":"婆媳衝突","trigger_age_min":25,"trigger_age_max":40,"trigger_attr":{"family":10},"trigger_flag":"","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":0,"description":"婆婆在家庭聚餐上當眾說你「不適合當母親」，並拿出舊照片證明你年輕時很叛逆。","option_a_text":"當場拿出婆婆年輕時的更醜照片反擊","option_a_attr_changes":{"chaos":60,"family":-50,"fame":30},"option_a_flag":"exposed_mil_scandal","option_a_char_impact":{"cunning_butler":5,"superstitious_elder":-30},"option_b_text":"忍下來，私下跟丈夫訴苦","option_b_attr_changes":{"stress":60,"family":-10,"dignity":-20},"option_b_flag":"vented_to_husband","option_b_char_impact":{"superstitious_elder":-20},"option_c_text":"請老狐狸管家出面調解","option_c_attr_changes":{"family":20,"stress":-10,"money":-100},"option_c_flag":"mediated_by_butler","option_c_char_impact":{"cunning_butler":40},"unlock_event_id":"","prerequisite_event_id":"","collection_hint":"？？？ - 家庭聚餐可能爆發婆媳戰"},
  {"event_id":"EVT_062","event_name":"孩子的隱藏天賦","theme":"家庭育兒","sub_theme":"萌娃天賦","trigger_age_min":5,"trigger_age_max":15,"trigger_attr":{"cute_child":1},"trigger_flag":"","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":0,"description":"你的孩子在學校表演會上突然展現出驚人的才藝，全場驚呼。老師建議你送孩子去專業培訓。","option_a_text":"支持孩子發展才藝，投入資源","option_a_attr_changes":{"money":-300,"cute_child":50,"fame":40},"option_a_flag":"supported_child_talent","option_a_char_impact":{"cute_child":40},"option_b_text":"讓孩子保持童年，不做特別安排","option_b_attr_changes":{"sanity":20,"stress":-10,"cute_child":10},"option_b_flag":"natural_childhood","option_b_char_impact":{"cute_child":20},"option_c_text":"利用孩子的天賦賺錢，開直播","option_c_attr_changes":{"money":500,"fame":60,"chaos":40},"option_c_flag":"exploited_child_talent","option_c_char_impact":{"cute_child":-30,"gossipy_neighbor":20},"unlock_event_id":"","prerequisite_event_id":"","collection_hint":"？？？ - 孩子可能有隱藏天賦"},
  {"event_id":"EVT_070","event_name":"系統附身：強制發任務","theme":"超自然烏龍","sub_theme":"系統附身","trigger_age_min":16,"trigger_age_max":30,"trigger_attr":{},"trigger_flag":"system_holder","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":1,"description":"你的大腦裡跳出系統界面：【每日任務：讓總裁愛上你，獎勵：一億，失敗：抹殺尊嚴】。你無法關閉它。","option_a_text":"認真完成系統任務","option_a_attr_changes":{"money":100,"dignity":-30,"chaos":20},"option_a_flag":"obeyed_system","option_a_char_impact":{"loyal_assistant":-10},"option_b_text":"故意失敗，看系統會怎麼懲罰","option_b_attr_changes":{"dignity":20,"chaos":50,"sanity":-20},"option_b_flag":"defied_system","option_b_char_impact":{"spirit_neighbor":20},"option_c_text":"嘗試與系統談判，修改任務內容","option_c_attr_changes":{"knowledge":30,"chaos":30,"stress":20},"option_c_flag":"negotiated_system","option_c_char_impact":{"fortune_teller":10},"unlock_event_id":"EVT_071","prerequisite_event_id":"","collection_hint":"？？？ - 大腦裡可能住著系統"},
  {"event_id":"EVT_071","event_name":"系統任務：誤會墮胎","theme":"超自然烏龍","sub_theme":"系統附身","trigger_age_min":16,"trigger_age_max":30,"trigger_attr":{},"trigger_flag":"obeyed_system","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":1,"description":"系統要求你「在醫院被人看到抱著墮胎藥」，以此製造誤會。你走進醫院，剛好遇到前任。","option_a_text":"配合系統，讓前任看到","option_a_attr_changes":{"money":200,"fame":-30,"chaos":60},"option_a_flag":"faked_abortion_scandal","option_a_char_impact":{"ex_new_partner":-40,"toxic_bestie":10},"option_b_text":"解釋給前任聽，拒絕配合系統","option_b_attr_changes":{"fame":10,"relationship":20,"dignity":30},"option_b_flag":"told_truth_to_ex","option_b_char_impact":{"ex_new_partner":20},"option_c_text":"假裝配合，實際換成保健品","option_c_attr_changes":{"chaos":20,"money":50,"dignity":10},"option_c_flag":"cheated_system","option_c_char_impact":{},"unlock_event_id":"","prerequisite_event_id":"EVT_070","collection_hint":"？？？ - 系統任務可能製造誤會"},
  {"event_id":"EVT_072","event_name":"誤會烏龍：被認為求婚","theme":"超自然烏龍","sub_theme":"誤會烏龍","trigger_age_min":20,"trigger_age_max":35,"trigger_attr":{"fame":20},"trigger_flag":"","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":0,"description":"你幫同事拿戒指盒，剛好經理推開門，以為你在向他求婚。辦公室立刻沸騰，群組瘋傳。","option_a_text":"承認求婚，趁機晉升","option_a_attr_changes":{"chaos":80,"fame":50,"relationship":20},"option_a_flag":"fake_proposal_boss","option_a_char_impact":{"cunning_butler":10,"rude_colleague":-30},"option_b_text":"立即解釋誤會，當場澄清","option_b_attr_changes":{"chaos":-30,"fame":-10,"stress":30},"option_b_flag":"clarified_misunderstanding","option_b_char_impact":{"loyal_assistant":10},"option_c_text":"裝作沒事，讓誤會發酵看戲","option_c_attr_changes":{"chaos":60,"fame":30,"stress":40},"option_c_flag":"enjoyed_chaos","option_c_char_impact":{"gossipy_neighbor":30},"unlock_event_id":"","prerequisite_event_id":"","collection_hint":"？？？ - 拿戒指盒可能被誤會求婚"},
  {"event_id":"EVT_073","event_name":"神秘算命老闆的預言","theme":"超自然烏龍","sub_theme":"玄學烏龍","trigger_age_min":18,"trigger_age_max":40,"trigger_attr":{"fame":10},"trigger_flag":"","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":0,"description":"巷口的算命老闆攔住你：「你近期有桃花劫，小心紅色。」你剛好穿著紅色衣服。","option_a_text":"相信預言，避開所有紅色東西","option_a_attr_changes":{"chaos":-10,"sanity":-10,"money":-20},"option_a_flag":"believed_fortune","option_a_char_impact":{"fortune_teller":30},"option_b_text":"當作笑話，無視老闆","option_b_attr_changes":{"chaos":20,"sanity":10,"fame":-5},"option_b_flag":"ignored_fortune","option_b_char_impact":{"fortune_teller":-10},"option_c_text":"付錢請老幫忙化解厄運","option_c_attr_changes":{"money":-100,"sanity":20,"fame":10},"option_c_flag":"paid_fortune_cure","option_c_char_impact":{"fortune_teller":50},"unlock_event_id":"","prerequisite_event_id":"","collection_hint":"？？？ - 可能遇到神秘算命老闆"},
  {"event_id":"EVT_090","event_name":"忠實助理的秘密","theme":"配角專屬","sub_theme":"助理線","trigger_age_min":25,"trigger_age_max":40,"trigger_attr":{"loyal_assistant":50},"trigger_flag":"shadow_assistant","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":0,"description":"你的影子助理遞給你一份文件：「老闆，我調查到了關於您身世的真相。」他說要為您效忠到底。","option_a_text":"讓他繼續調查，不管代價","option_a_attr_changes":{"knowledge":40,"chaos":30,"relationship":20},"option_a_flag":"assistant_investigates","option_a_char_impact":{"loyal_assistant":40},"option_b_text":"停止調查，有些真相不該知道","option_b_attr_changes":{"sanity":10,"chaos":-20,"loyal_assistant":30},"option_b_flag":"stop_investigation","option_b_char_impact":{"loyal_assistant":50},"option_c_text":"自己查清楚，不要讓助理冒險","option_c_attr_changes":{"knowledge":20,"stress":20,"relationship":10},"option_c_flag":"self_investigate","option_c_char_impact":{"loyal_assistant":20},"unlock_event_id":"","prerequisite_event_id":"EVT_051","collection_hint":"？？？ - 助理可能知道你的身世秘密"},
  {"event_id":"EVT_091","event_name":"老狐狸管家的條件","theme":"配角專屬","sub_theme":"管家線","trigger_age_min":30,"trigger_age_max":50,"trigger_attr":{"cunning_butler":30},"trigger_flag":"","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":0,"description":"管家私下找你：「老爹的遺囑有另一份副本，我可以交給您，但需要一個交換條件。」","option_a_text":"接受條件，拿到遺囑副本","option_a_attr_changes":{"money":-500,"family":50,"knowledge":40},"option_a_flag":"got_secret_will","option_a_char_impact":{"cunning_butler":50},"option_b_text":"拒絕，不要與管家做交易","option_b_attr_changes":{"sanity":20,"chaos":-10,"cunning_butler":-30},"option_b_flag":"rejected_butler","option_b_char_impact":{"cunning_butler":-40},"option_c_text":"假裝同意，實際報警","option_c_attr_changes":{"chaos":40,"fame":30,"family":-40},"option_c_flag":"reported_butler","option_c_char_impact":{"cunning_butler":-80},"unlock_event_id":"","prerequisite_event_id":"","collection_hint":"？？？ - 管家可能掌握家族黑暗秘密"},
  {"event_id":"EVT_092","event_name":"毒舌醫生的診斷書","theme":"配角專屬","sub_theme":"醫生線","trigger_age_min":40,"trigger_age_max":60,"trigger_attr":{"sharp_tongue_doctor":20},"trigger_flag":"","is_reincarnation_only":0,"is_transmigration_only":0,"is_system_only":0,"description":"毒舌醫生遞給你一張診斷書：「妳沒得不治之症，只是活得太累了。建議辭職，去種花。」","option_a_text":"聽勸，辭職去種花","option_a_attr_changes":{"stress":-50,"sanity":30,"money":-200},"option_a_flag":"quit_job_for_flowers","option_a_char_impact":{"sharp_tongue_doctor":40},"option_b_text":"不服，換醫生再診一次","option_b_attr_changes":{"chaos":30,"sanity":-10,"stress":20},"option_b_flag":"changed_doctor","option_b_char_impact":{"sharp_tongue_doctor":-30},"option_c_text":"付雙倍請醫生為你私人診療","option_c_attr_changes":{"money":-500,"sanity":10,"stress":-20},"option_c_flag":"hired_private_doctor","option_c_char_impact":{"sharp_tongue_doctor":20},"unlock_event_id":"","prerequisite_event_id":"EVT_053","collection_hint":"？？？ - 毒舌醫生可能給出意外建議"}
  ];

  // ---------- 收集表初始狀態（全部隱藏）----------
  var COLLECTION_INIT = [];
  for(var i=0;i<EVENTS.length;i++){
    COLLECTION_INIT.push({
      event_id: EVENTS[i].event_id,
      collection_name: "？",
      collection_theme: "？",
      collection_hint: EVENTS[i].collection_hint,
      discovered: 0,
      reveal_name: EVENTS[i].event_name,
      reveal_theme: EVENTS[i].theme
    });
  }

  // ---------- 遊戲狀態（短劇專屬）----------
  var STORAGE_KEY = "shortdrama_state_v1";

  // ---------- 導演層初始狀態 -----------
  // ---------- 共用樣式（置中、層級）----------
  function ensureSdStyles(){
    if(document.getElementById("sd-style")) return;
    var st = document.createElement("style");
    st.id = "sd-style";
    st.textContent = "#shortdrama-modal,#sd-origin-modal,#sd-scene-modal,#sd-report-modal,#sd-tutorial-modal{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(10,4,4,.62);z-index:9500;overflow:auto;}" +
      "#shortdrama-modal .sd-card,#sd-origin-modal .sd-card,#sd-scene-modal .sd-card,#sd-report-modal .sd-card,#sd-tutorial-modal .sd-card{max-height:86vh;overflow:auto;}";
    document.head.appendChild(st);
  }

  function directorDefaults(){
    return {
      episode: 0,
      lastAge: -1,
      rating: 50,
      heat: 0,
      crew: 50,
      bestRating: 50,
      trope: "",
      tropeName: "",
      history: [],
      preview: null,
      rewindUsed: false,
      cdNormal: 0,
      cdTrans: 0,
      ideas: 3,
      ideasMax: 5,
      lastAction: "",
      actionStreak: 0,
      mission: null,
      missionsDone: 0,
      reportShown: false,
      milestone: {}
    };
  }

  var DEFAULT_STATE = {
    origin: "normal",
    age: 0,
    attrs: {
      money: 0, fame: 0, dignity: 0, stress: 0, health: 0,
      relationship: 0, revenge: 0, knowledge: 0, sanity: 100,
      chaos: 0, humor: 0, hidden_identity: 0, family: 0,
      loyal_assistant: 0, toxic_bestie: 0, rude_colleague: 0,
      gossipy_neighbor: 0, cunning_butler: 0, sharp_tongue_doctor: 0,
      fortune_teller: 0, ex_new_partner: 0, spirit_neighbor: 0,
      cute_child: 0, superstitious_elder: 0
    },
    flags: {},
    completed_events: [],
    collection: JSON.parse(JSON.stringify(COLLECTION_INIT)),
    director: null
  };

  function loadState(){
    try{
      var raw = localStorage.getItem(STORAGE_KEY);
      if(raw){
        var s = JSON.parse(raw);
        var state = {};
        for(var k in DEFAULT_STATE){ state[k] = DEFAULT_STATE[k]; }
        for(var k in s){ state[k] = s[k]; }
        state.attrs = {};
        for(var k in DEFAULT_STATE.attrs){ state.attrs[k] = DEFAULT_STATE.attrs[k]; }
        if(s.attrs){ for(var k in s.attrs){ state.attrs[k] = s.attrs[k]; } }
        state.flags = {};
        for(var k in DEFAULT_STATE.flags){ state.flags[k] = DEFAULT_STATE.flags[k]; }
        if(s.flags){ for(var k in s.flags){ state.flags[k] = s.flags[k]; } }
        state.collection = state.collection || JSON.parse(JSON.stringify(COLLECTION_INIT));
        if(state.origin === "system_holder") state.origin = "system";
        var dd = directorDefaults();
        state.director = state.director || {};
        for(var dk in dd){ if(state.director[dk] === undefined) state.director[dk] = dd[dk]; }
        return state;
      }
    }catch(e){}
    var st = {};
    for(var k in DEFAULT_STATE){ st[k] = DEFAULT_STATE[k]; }
    st.attrs = {};
    for(var k in DEFAULT_STATE.attrs){ st.attrs[k] = DEFAULT_STATE.attrs[k]; }
    st.flags = {};
    st.collection = JSON.parse(JSON.stringify(COLLECTION_INIT));
    st.director = directorDefaults();
    return st;
  }

  function saveState(state){
    try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }catch(e){}
  }

  // ---------- 工具函數 -----------
  var $ = function(sel){ return document.querySelector(sel); };

  function attrSatisfied(cond, attrs){
    if(!cond) return true;
    var keys = Object.keys(cond);
    if(keys.length===0) return true;
    for(var i=0;i<keys.length;i++){
      var k = keys[i];
      var v = cond[k];
      var need = typeof v === "number" ? v : 1;
      if((attrs[k]||0) < need) return false;
    }
    return true;
  }

  function applyChanges(changes, target){
    if(!changes) return;
    var keys = Object.keys(changes);
    for(var i=0;i<keys.length;i++){
      var k = keys[i];
      var v = changes[k];
      if(typeof v === "number"){
        target[k] = (target[k]||0) + v;
      } else {
        target[k] = v;
      }
    }
  }

  // ---------- 事件 UI -----------
  var currentEvent = null;

  function createEventModal(){
    ensureSdStyles();
    if($("#shortdrama-modal")) return;
    var modal = document.createElement("div");
    modal.id = "shortdrama-modal";
    modal.className = "scrim";
    modal.style.display = "flex";
    var html = '<div class="sd-card" style="background:#1a0a0a;color:#fff;padding:24px;border-radius:16px;max-width:420px;width:90%;max-height:85vh;overflow-y:auto;box-shadow:0 8px 32px rgba(0,0,0,.8);position:relative;">';
    html += '<button id="sd-close" style="position:absolute;top:8px;right:12px;background:#4a0a0a;border:1px solid #8C1D3C;color:#fff;padding:4px 10px;border-radius:4px;cursor:pointer;">×</button>';
    html += '<h2 id="sd-title" style="margin-top:0;font-size:20px;color:#ffd700;"></h2>';
    html += '<p id="sd-desc" style="line-height:1.6;margin:12px 0;"></p>';
    html += '<div id="sd-options" style="display:flex;flex-direction:column;gap:8px;"></div>';
    html += '<div id="sd-hint" style="margin-top:12px;font-size:12px;color:#888;"></div>';
    html += '</div>';
    modal.innerHTML = html;
    document.body.appendChild(modal);
    $("#sd-close").onclick = closeModal;
    modal.onclick = function(e){ if(e.target===modal) closeModal(); };
  }

  function openEvent(event){
    var sc = $("#sd-scene-modal");
    if(sc){ sc.remove(); sceneOpen = false; } // 一次只開一個視窗
    currentEvent = event;
    createEventModal();
    $("#sd-title").textContent = event.event_name;
    $("#sd-desc").textContent = event.description;
    var opts = $("#sd-options");
    opts.innerHTML = "";
    for(var i=0;i<3;i++){
      var key = ["a","b","c"][i];
      var txt = event["option_"+key+"_text"];
      if(!txt) continue;
      var btn = document.createElement("button");
      btn.textContent = txt;
      btn.style.cssText = "width:100%;padding:10px 14px;background:#8C1D3C;color:#fff;border:none;border-radius:8px;cursor:pointer;font-size:14px;text-align:left;";
      (function(k){
        btn.onmouseover = function(){ btn.style.background = "#a83050"; };
        btn.onmouseout = function(){ btn.style.background = "#8C1D3C"; };
        btn.onclick = function(){ handleOption(k); };
      })(key);
      opts.appendChild(btn);
    }
    $("#sd-hint").textContent = "";
    modal.style.display = "flex";
  }

  function closeModal(){
    var m = $("#shortdrama-modal");
    if(m){ m.remove(); }
    currentEvent = null;
  }

  function handleOption(key){
    if(!currentEvent) return;
    var ev = currentEvent;
    var state = loadState();

    var attrChanges = ev["option_"+key+"_attr_changes"];
    if(attrChanges) applyChanges(attrChanges, state.attrs);

    var flag = ev["option_"+key+"_flag"];
    if(flag) state.flags[flag] = true;

    var charImpact = ev["option_"+key+"_char_impact"];
    if(charImpact) applyChanges(charImpact, state.attrs);

    if(state.completed_events.indexOf(ev.event_id) < 0){
      state.completed_events.push(ev.event_id);
    }

    var colItem = null;
    for(var i=0;i<state.collection.length;i++){
      if(state.collection[i].event_id === ev.event_id){
        colItem = state.collection[i];
        break;
      }
    }
    if(colItem && !colItem.discovered){
      colItem.discovered = 1;
      colItem.collection_name = ev.event_name;
      colItem.collection_theme = ev.theme;
    }

    saveState(state);
    closeModal();
    showToast("事件已記錄，劇情推進");
  }

  function showToast(msg){
    var t = $("#sd-toast");
    if(!t){
      t = document.createElement("div");
      t.id = "sd-toast";
      t.style.cssText = "position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#1a0a0a;color:#ffd700;padding:8px 16px;border-radius:20px;border:1px solid #8C1D3C;z-index:10000;font-size:13px;box-shadow:0 4px 12px rgba(0,0,0,.6);";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.opacity = "1";
    setTimeout(function(){ t.style.opacity = "0"; }, 2000);
  }

  // ---------- 觸發檢查 -----------
  function checkTrigger(ev, state){
    var age = state.age || 0;
    if(age < ev.trigger_age_min || age > ev.trigger_age_max) return false;
    if(!attrSatisfied(ev.trigger_attr, state.attrs)) return false;
    if(ev.trigger_flag && !state.flags[ev.trigger_flag]) return false;
    if(ev.is_reincarnation_only && state.origin !== "reincarnator") return false;
    if(ev.is_transmigration_only && state.origin !== "transmigrator") return false;
    if(ev.is_system_only && state.origin !== "system" && state.origin !== "system_holder") return false;
    if(ev.prerequisite_event_id && state.completed_events.indexOf(ev.prerequisite_event_id) < 0) return false;
    if(state.completed_events.indexOf(ev.event_id) >= 0) return false;
    return true;
  }

  function checkAllEvents(){
    var state = loadState();
    for(var i=0;i<EVENTS.length;i++){
      if(checkTrigger(EVENTS[i], state)){
        openEvent(EVENTS[i]);
        return;
      }
    }
  }

  // ---------- 開局選擇（外掛類型）----------
  function showOriginPicker(){
    ensureSdStyles();
    if($("#sd-origin-modal")) return; // 已經開著就不要重複開
    var state = loadState();
    if(state.origin !== "normal") return;

    var modal = document.createElement("div");
    modal.id = "sd-origin-modal";
    modal.className = "scrim";
    modal.style.display = "flex";
    var html = '<div class="sd-card" style="background:#1a0a0a;color:#fff;padding:24px;border-radius:16px;max-width:420px;width:90%;text-align:center;">';
    html += '<h2 style="margin-top:0;color:#ffd700;">選擇你的開局人設</h2>';
    html += '<p style="color:#ccc;margin-bottom:6px;">人設會改變你在短劇裡能做的事，不是只有劇情彩蛋。</p>';
    html += '<p style="color:#a98;font-size:12px;margin:0 0 16px;">選了才會開拍。每個人設都有不同的收視玩法。</p>';
    html += '<div style="display:flex;flex-direction:column;gap:10px;">';
    html += '<button id="sd-origin-normal" style="padding:12px;background:#8C1D3C;color:#fff;border:none;border-radius:8px;cursor:pointer;font-size:15px;">普通人<br><small style="color:#f0c9cf;">穩定收視＋即興演出</small></button>';
    html += '<button id="sd-origin-reincarnator" style="padding:12px;background:#8C1D3C;color:#fff;border:none;border-radius:8px;cursor:pointer;font-size:15px;">重生者<br><small style="color:#f0c9cf;">每齣可重拍一次，救回收視</small></button>';
    html += '<button id="sd-origin-transmigrator" style="padding:12px;background:#8C1D3C;color:#fff;border:none;border-radius:8px;cursor:pointer;font-size:15px;">穿越者<br><small style="color:#f0c9cf;">先爆雷看下一集，換熱度</small></button>';
    html += '<button id="sd-origin-system" style="padding:12px;background:#8C1D3C;color:#fff;border:none;border-radius:8px;cursor:pointer;font-size:15px;">系統持有者<br><small style="color:#f0c9cf;">定期任務，達標加收視</small></button>';
    html += '</div>';
    html += '<div id="sd-origin-desc" style="margin-top:12px;font-size:12px;color:#888;"></div>';
    html += '</div>';
    modal.innerHTML = html;
    document.body.appendChild(modal);

    var desc = $("#sd-origin-desc");
    var descMap = {
      normal: "每集穩定加收視，還能用「即興演出」救場。",
      reincarnator: "每一齣可以「重拍這一集」一次，把演壞的集數救回來。",
      transmigrator: "可以用「先爆雷」提前看到下一集橋段，換取熱度。",
      system: "系統會定期發任務，達標就加收視與熱度，逾期會被扣分。"
    };
    var btns = [
      ["normal","普通人（無外掛）"],
      ["reincarnator","重生者（記得前世一切）"],
      ["transmigrator","穿越者（現代靈魂入異世界）"],
      ["system","系統持有者（大腦裡有外掛系統）"]
    ];
    for(var i=0;i<btns.length;i++){
      (function(k,label){
        var btn = $("#sd-origin-"+k);
        btn.onmouseenter = function(){ desc.textContent = descMap[k]; };
        btn.onclick = function(){
          state.origin = k;
          var originFlag = { reincarnator: "reincarnator", transmigrator: "transmigrator", system: "system_holder" }[k];
          if(originFlag) state.flags[originFlag] = true;
          var dd = state.director || (state.director = directorDefaults());
          dd.milestone = dd.milestone || {};
          saveState(state);
          modal.remove();
          renderHud(state);
          setTimeout(function(){ maybeTutorial(state); }, 350);
        };
      })(btns[i][0], btns[i][1]);
    }
    // 一定要選：點背景不會關閉，避免玩家默默落回原版玩法
  }

  // ---------- 短劇導演層：收視、熱度、每集橋段、人設能力 -----------
  var TROPES = [
    { id: "chaebol",  name: "豪門認親",     tag: "身份" },
    { id: "amnesia",  name: "失憶",         tag: "反轉" },
    { id: "fakeheir", name: "假千金",       tag: "身份" },
    { id: "contract", name: "契約婚姻",     tag: "感情" },
    { id: "ceo",      name: "霸道總裁",     tag: "感情" },
    { id: "firstlove",name: "白月光回歸",   tag: "感情" },
    { id: "greentea", name: "綠茶陷害",     tag: "衝突" },
    { id: "slap",     name: "巴掌名場面",   tag: "衝突" },
    { id: "birth",    name: "身世之謎",     tag: "身份" },
    { id: "illness",  name: "絕症",         tag: "虐心" },
    { id: "twins",    name: "雙胞胎梗",     tag: "反轉" },
    { id: "timeslip", name: "時空穿越",     tag: "奇幻" },
    { id: "system",   name: "系統覺醒",     tag: "奇幻" },
    { id: "revenge",  name: "復仇回歸",     tag: "衝突" },
    { id: "country",  name: "鄉村愛情",     tag: "甜寵" },
    { id: "workplace",name: "職場逆襲",     tag: "逆襲" },
    { id: "sweet",    name: "甜寵日常",     tag: "甜寵" },
    { id: "triangle", name: "狗血三角戀",   tag: "感情" },
    { id: "car",      name: "車禍失憶",     tag: "虐心" },
    { id: "finale",   name: "大結局反轉",   tag: "反轉" }
  ];

  var ORIGIN_RULES = {
    normal:       { label: "普通人",     power: "即興演出",     ratingBonus: 1, heatBonus: 0 },
    reincarnator: { label: "重生者",     power: "重拍這一集",   ratingBonus: 0, heatBonus: 1 },
    transmigrator:{ label: "穿越者",     power: "先爆雷",       ratingBonus: 0, heatBonus: 2 },
    system:       { label: "系統持有者", power: "領取系統任務", ratingBonus: 0, heatBonus: 1 }
  };

  function clampNum(v, lo, hi){ return v < lo ? lo : (v > hi ? hi : v); }

  function originRules(state){
    return ORIGIN_RULES[state.origin] || ORIGIN_RULES.normal;
  }

  function pickTrope(prevId){
    var pick = TROPES[Math.floor(Math.random() * TROPES.length)];
    for(var i = 0; i < 6 && pick.id === prevId; i++){
      pick = TROPES[Math.floor(Math.random() * TROPES.length)];
    }
    return pick;
  }

  function tropeById(id){
    for(var i = 0; i < TROPES.length; i++){ if(TROPES[i].id === id) return TROPES[i]; }
    return null;
  }

  // 每集推進：只有在年齡真的改變時呼叫
  function directorAdvance(state, age, silent){
    var d = state.director || (state.director = directorDefaults());

    // 新的一齣：年齡回到開頭
    if(age <= 1 && d.lastAge > 5){
      var fresh = directorDefaults();
      for(var fk in fresh){ d[fk] = fresh[fk]; }
      showToast("新的一齣短劇開拍");
    }
    if(age === d.lastAge){ return d; }
    if(age <= 0){ d.episode = 0; return d; } // 第 0 集先不派橋段

    var prev = d.trope;
    var prevTrope = tropeById(prev);
    var t = d.preview || pickTrope(prev);
    d.preview = null;

    var gain = 0;
    if(prev === t.id){
      gain -= 7; // 同一招連用，觀眾看膩
    } else if(prevTrope && prevTrope.tag === t.tag){
      gain -= 1; // 同類型，換了花樣也只能撐一下
    } else {
      gain += 3; // 換類型，觀眾新鮮
    }
    gain -= 2; // 每集自然流失，不經營就會掉收視
    var rules = originRules(state);
    gain += rules.ratingBonus; // 普通人 +1，靠穩定演出

    d.rating = clampNum(d.rating + gain, 5, 99);
    d.heat = clampNum(d.heat + (prev === t.id ? 0 : 2 + rules.heatBonus), 0, 999);
    d.crew = clampNum(d.crew + (prev === t.id ? -3 : 1), 0, 100);
    d.bestRating = Math.max(d.bestRating, d.rating);

    d.trope = t.id;
    d.tropeName = t.name;
    d.episode = age;
    d.lastAge = age;

    d.history.unshift({ age: age, trope: t.name, gain: gain, rating: d.rating });
    if(d.history.length > 10){ d.history.length = 10; }

    if(d.cdNormal > 0){ d.cdNormal--; }
    if(d.cdTrans > 0){ d.cdTrans--; }

    // 靈感每集回復，上限 5
    d.ideas = Math.min(d.ideasMax || 5, (d.ideas || 0) + 1);

    // 口碑高低會直接影響這一集的收視
    if(d.crew >= 75){
      d.rating = clampNum(d.rating + 1, 5, 99);
    } else if(d.crew <= 25 && Math.random() < 0.18){
      d.rating = clampNum(d.rating - 3, 5, 99);
      showToast("劇組口碑太低，有人私下改你的戲：收視 -3");
    }

    // 系統任務：每 6 集派一次
    if(state.origin === "system" && !d.mission && age > 0 && age % 6 === 0){
      d.mission = { target: Math.min(99, d.rating + 8), reward: 10, due: age + 4, born: age };
      showToast("系統發布新任務：第 " + d.mission.due + " 集前把收視拉到 " + d.mission.target + "%");
    }
    if(d.mission && d.rating >= d.mission.target){
      d.rating = clampNum(d.rating + 5, 5, 99);
      d.heat += d.mission.reward;
      d.missionsDone++;
      showToast("任務完成！收視 +5、熱度 +" + d.mission.reward);
      d.mission = null;
    } else if(d.mission && age > d.mission.due){
      d.rating = clampNum(d.rating - 4, 5, 99);
      d.crew = clampNum(d.crew - 5, 0, 100);
      showToast("任務逾期，劇組扣分");
      d.mission = null;
    }

    // 里程碑提示（每齣只提示一次）
    if(d.rating >= 80 && !d.milestone["r80"]){ d.milestone["r80"] = 1; showToast("收視破 80%！電視台來談續集"); }
    if(d.heat >= 50 && !d.milestone["h50"]){ d.milestone["h50"] = 1; showToast("熱度 50，衝上熱搜"); }
    if(d.crew <= 20 && !d.milestone["c20"]){ d.milestone["c20"] = 1; showToast("劇組好感太低，開始有人想把你寫掉"); }

    if(!silent){
      saveState(state);
      renderHud(state);
    }
    return d;
  }

  // ---------- 導演 HUD -----------
  var hudCollapsed = false;

  // ---------- 評級與最佳紀錄 -----------
  function directorScore(d){
    return Math.round(d.rating * 0.5 + Math.min(d.heat, 100) * 0.3 + d.crew * 0.2);
  }

  function gradeForScore(sc){
    if(sc >= 85) return "S";
    if(sc >= 70) return "A";
    if(sc >= 55) return "B";
    return "C";
  }

  function nextGradeHint(sc){
    if(sc >= 85) return "已達 S";
    if(sc >= 70) return "差 " + (85 - sc) + " 分上 S";
    if(sc >= 55) return "差 " + (70 - sc) + " 分上 A";
    return "差 " + (55 - sc) + " 分上 B";
  }

  var BEST_KEY = "shortdrama_best_v1";

  function bestRun(){
    try{ return JSON.parse(localStorage.getItem(BEST_KEY) || "null"); }catch(e){ return null; }
  }

  function saveBest(score){
    var cur = bestRun();
    if(!cur || score > cur.score){
      var rec = { score: score, grade: gradeForScore(score), at: Date.now() };
      try{ localStorage.setItem(BEST_KEY, JSON.stringify(rec)); }catch(e){}
      return rec;
    }
    return cur;
  }

  // ---------- 導演調度動作 -----------
  var ACTIONS = [
    { id: "melodrama", label: "加狗血", cost: 2, rating: 7, heat: 3, crew: -5 },
    { id: "quality",   label: "修質感", cost: 1, rating: 2, heat: 1, crew: 6 },
    { id: "trend",     label: "買熱搜", cost: 2, rating: 1, heat: 9, crew: -2 }
  ];

  function barHtml(barId, numId, label, val, max, color){
    var pct = Math.max(0, Math.min(100, Math.round(val / max * 100)));
    return '<div style="margin-top:3px;white-space:nowrap;"><span style="display:inline-block;width:30px;color:#c9a;">' + label + '</span>' +
      '<span style="display:inline-block;width:96px;height:6px;background:#3a1515;border-radius:3px;vertical-align:middle;overflow:hidden;">' +
      '<span id="' + barId + '" style="display:block;height:100%;width:' + pct + '%;background:' + color + ';"></span></span>' +
      '<b id="' + numId + '" style="margin-left:6px;">' + val + '</b></div>';
  }

  function ensureHud(){
    var hud = $("#sd-hud");
    if(hud) return hud;
    hud = document.createElement("div");
    hud.id = "sd-hud";
    hud.style.cssText = "position:fixed;left:14px;bottom:14px;z-index:8000;width:236px;background:rgba(26,10,10,.95);color:#fff;border:1px solid #8C1D3C;border-radius:12px;padding:9px 11px;font-size:12px;line-height:1.45;box-shadow:0 6px 20px rgba(0,0,0,.45);";
    var acts = "";
    for(var i = 0; i < ACTIONS.length; i++){
      acts += '<button type="button" class="sd-act" data-act="' + ACTIONS[i].id + '" style="flex:1;padding:5px 2px;background:#8C1D3C;color:#fff;border:none;border-radius:7px;cursor:pointer;font-size:11px;">' +
        ACTIONS[i].label + '<span style="display:block;color:#f0c9cf;font-size:9px;">' + ACTIONS[i].cost + ' 靈感</span></button>';
    }
    hud.innerHTML =
      '<div id="sd-hud-head" style="display:flex;justify-content:space-between;align-items:center;gap:6px;cursor:pointer;">' +
        '<b style="color:#ffd700;font-size:13px;">第 <span id="sd-ep">0</span> 集</b>' +
        '<span style="font-size:12px;">預估 <b id="sd-grade" style="color:#ffd700;">C</b></span>' +
        '<span id="sd-hud-toggle" style="color:#b98;font-size:11px;">收起</span>' +
      '</div>' +
      '<div id="sd-hud-body" style="margin-top:5px;">' +
        '<div id="sd-trope" style="color:#ffd700;font-weight:700;">本集：—</div>' +
        barHtml("sd-bar-rating", "sd-rating", "收視", 50, 100, "#4ade80") +
        barHtml("sd-bar-heat", "sd-heat", "熱度", 0, 100, "#f59e0b") +
        barHtml("sd-bar-crew", "sd-crew", "口碑", 50, 100, "#f472b6") +
        '<div id="sd-ideas" style="margin-top:4px;color:#c9a;">靈感 ●●●○○</div>' +
        '<div style="display:flex;gap:5px;margin-top:5px;">' + acts + '</div>' +
        '<div style="display:flex;gap:5px;margin-top:5px;">' +
          '<button type="button" id="sd-power" style="flex:1;padding:5px 2px;background:#5a2a6e;color:#fff;border:none;border-radius:7px;cursor:pointer;font-size:11px;">能力</button>' +
          '<button type="button" id="sd-reroll" style="flex:1;padding:5px 2px;background:#3d2a2a;color:#ffd9b0;border:1px solid #8C1D3C;border-radius:7px;cursor:pointer;font-size:11px;">換橋段<span style="display:block;color:#c9a;font-size:9px;">1 靈感</span></button>' +
        '</div>' +
        '<div id="sd-cd" style="margin-top:4px;color:#a98;font-size:10px;"></div>' +
        '<div id="sd-best" style="margin-top:2px;color:#a98;font-size:10px;"></div>' +
      '</div>';
    document.body.appendChild(hud);
    if(window.innerWidth <= 520){
      hud.style.width = "170px";
      hud.style.fontSize = "11px";
      hud.style.padding = "7px 9px";
      hud.style.bottom = "72px";
      hudCollapsed = true;
      $("#sd-hud-body").style.display = "none";
      $("#sd-hud-toggle").textContent = "展開";
    }
    $("#sd-hud-head").onclick = function(){
      hudCollapsed = !hudCollapsed;
      $("#sd-hud-body").style.display = hudCollapsed ? "none" : "block";
      $("#sd-hud-toggle").textContent = hudCollapsed ? "展開" : "收起";
    };
    $("#sd-power").onclick = useOriginPower;
    $("#sd-reroll").onclick = rerollTrope;
    var ab = hud.querySelectorAll(".sd-act");
    for(var j = 0; j < ab.length; j++){
      ab[j].onclick = (function(id){
        return function(){ useDirectorAction(id); };
      })(ab[j].getAttribute("data-act"));
    }
    return hud;
  }

  function renderHud(state){
    var lv = $("#lifeview");
    var hud = ensureHud();
    if(lv && lv.hidden){ hud.style.display = "none"; return; }
    if($("#sd-origin-modal") || $("#sd-tutorial-modal")){ hud.style.display = "none"; return; }
    hud.style.display = "block";
    var d = state.director || directorDefaults();
    var rules = originRules(state);
    var sc = directorScore(d);
    var grade = gradeForScore(sc);
    $("#sd-ep").textContent = d.episode;
    $("#sd-grade").textContent = grade;
    $("#sd-trope").textContent = "本集：" + (d.tropeName || "—");
    $("#sd-rating").textContent = d.rating;
    $("#sd-heat").textContent = d.heat;
    $("#sd-crew").textContent = d.crew;
    $("#sd-bar-rating").style.width = Math.min(100, d.rating) + "%";
    $("#sd-bar-heat").style.width = Math.min(100, d.heat) + "%";
    $("#sd-bar-crew").style.width = d.crew + "%";
    var maxI = d.ideasMax || 5, have = d.ideas || 0;
    $("#sd-ideas").textContent = "靈感 " + new Array(have + 1).join("●") + new Array(Math.max(0, maxI - have) + 1).join("○") + "  " + nextGradeHint(sc);
    var ab = hud.querySelectorAll(".sd-act");
    for(var i = 0; i < ab.length; i++){
      var id = ab[i].getAttribute("data-act");
      var a = null;
      for(var k = 0; k < ACTIONS.length; k++){ if(ACTIONS[k].id === id) a = ACTIONS[k]; }
      var off = !a || have < a.cost;
      ab[i].disabled = off;
      ab[i].style.opacity = off ? "0.45" : "1";
    }
    $("#sd-reroll").disabled = have < 1;
    $("#sd-reroll").style.opacity = have < 1 ? "0.45" : "1";
    var btn = $("#sd-power");
    btn.textContent = rules.power;
    var cd = [];
    if(state.origin === "normal" && d.cdNormal > 0){ cd.push("能力冷卻 " + d.cdNormal + " 集"); }
    if(state.origin === "transmigrator" && d.cdTrans > 0){ cd.push("能力冷卻 " + d.cdTrans + " 集"); }
    if(state.origin === "reincarnator" && d.rewindUsed){ cd.push("重拍已用"); }
    if(d.mission){ cd.push("任務：第 " + d.mission.due + " 集前收視 " + d.mission.target + "%"); }
    $("#sd-cd").textContent = cd.join(" · ");
    btn.disabled = (state.origin === "normal" && d.cdNormal > 0) ||
                   (state.origin === "transmigrator" && d.cdTrans > 0) ||
                   (state.origin === "reincarnator" && d.rewindUsed);
    btn.style.opacity = btn.disabled ? "0.45" : "1";
    var best = bestRun();
    $("#sd-best").textContent = "最佳紀錄 " + (best ? best.grade + "（" + best.score + " 分）" : "尚無") + " · 目標 S";
    if(hudCollapsed){
      $("#sd-hud-head").title = "收視 " + d.rating + " · 熱度 " + d.heat + " · 口碑 " + d.crew;
    }
  }

  function useDirectorAction(id){
    var state = loadState();
    var d = state.director || (state.director = directorDefaults());
    var a = null;
    for(var i = 0; i < ACTIONS.length; i++){ if(ACTIONS[i].id === id) a = ACTIONS[i]; }
    if(!a) return;
    if((d.ideas || 0) < a.cost){ showToast("靈感不足：需要 " + a.cost + " 點"); return; }
    d.ideas = (d.ideas || 0) - a.cost;
    var mult = (d.lastAction === a.id) ? 0.5 : 1;
    var rt = Math.round(a.rating * mult);
    var ht = Math.round(a.heat * mult);
    var cr = Math.round(a.crew * mult);
    d.rating = clampNum(d.rating + rt, 5, 99);
    d.heat = clampNum(d.heat + ht, 0, 999);
    d.crew = clampNum(d.crew + cr, 0, 100);
    d.bestRating = Math.max(d.bestRating, d.rating);
    d.actionStreak = (d.lastAction === a.id) ? (d.actionStreak || 1) + 1 : 1;
    d.lastAction = a.id;
    showToast(a.label + "：收視 " + (rt >= 0 ? "+" : "") + rt + "、熱度 " + (ht >= 0 ? "+" : "") + ht + "、口碑 " + (cr >= 0 ? "+" : "") + cr + (mult < 1 ? "（連用減半）" : ""));
    saveState(state);
    renderHud(state);
  }

  function rerollTrope(){
    var state = loadState();
    var d = state.director || (state.director = directorDefaults());
    if((d.ideas || 0) < 1){ showToast("靈感不足：換橋段要 1 點"); return; }
    d.ideas--;
    d.preview = null;
    var t = pickTrope(d.trope);
    d.trope = t.id;
    d.tropeName = t.name;
    d.heat = clampNum(d.heat + 1, 0, 999);
    showToast("換橋段：「" + t.name + "」，熱度 +1");
    saveState(state);
    renderHud(state);
  }

  function useOriginPower(){
    var state = loadState();
    var d = state.director || (state.director = directorDefaults());
    if(state.origin === "normal"){
      if(d.cdNormal > 0){ showToast("還要等 " + d.cdNormal + " 集"); return; }
      d.cdNormal = 3;
      d.rating = clampNum(d.rating + 4, 5, 99);
      d.heat += 2;
      showToast("即興演出：收視 +4、熱度 +2");
    } else if(state.origin === "reincarnator"){
      if(d.rewindUsed){ showToast("這一齣已經重拍過了"); return; }
      d.rewindUsed = true;
      d.preview = null;
      d.trope = "";
      directorAdvance(state, d.lastAge, true);
      d.rating = clampNum(d.rating + 6, 5, 99);
      showToast("重拍這一集：收視 +6");
    } else if(state.origin === "transmigrator"){
      if(d.cdTrans > 0){ showToast("還要等 " + d.cdTrans + " 集"); return; }
      d.cdTrans = 4;
      d.heat += 8;
      d.rating = clampNum(d.rating + 2, 5, 99);
      var next = pickTrope(d.trope);
      d.preview = next;
      showToast("先爆雷：下一集是「" + next.name + "」，熱度 +8");
    } else if(state.origin === "system"){
      if(!d.mission){
        d.mission = { target: Math.min(99, d.rating + 8), reward: 10, due: d.episode + 4, born: d.episode };
        showToast("系統任務：第 " + d.mission.due + " 集前收視達 " + d.mission.target + "%");
      } else if(d.rating >= d.mission.target){
        d.rating = clampNum(d.rating + 5, 5, 99);
        d.heat += d.mission.reward;
        d.missionsDone++;
        showToast("回報成功：收視 +5、熱度 +" + d.mission.reward);
        d.mission = null;
      } else {
        showToast("還沒達標：目前 " + d.rating + "%，目標 " + d.mission.target + "%");
        return;
      }
    }
    saveState(state);
    renderHud(state);
  }

  // ---------- 導演臨時加戲 -----------
  var SCENES = [
    { id: "crash", title: "導演臨時加戲：街頭車禍",
      text: "編劇說這集收視太平，想加一場車禍。你要怎麼演？",
      options: [
        { label: "真的撞下去，收視要緊", rating: 8, heat: 4, crew: -6 },
        { label: "只擦傷，點到為止", rating: 3, heat: 1, crew: 2 },
        { label: "不撞，改成雨中告白", rating: -2, heat: 3, crew: 5 }
      ] },
    { id: "press", title: "導演臨時加戲：認親記者會",
      text: "記者全到了。你要當眾認親，還是再拖一集？",
      options: [
        { label: "當眾認親，場面越大越好", rating: 7, heat: 5, crew: -3 },
        { label: "私下驗 DNA，先留懸念", rating: 3, heat: 2, crew: 3 },
        { label: "否認到底，讓觀眾猜", rating: -1, heat: 6, crew: -1 }
      ] },
    { id: "wedding", title: "導演臨時加戲：婚禮搶人",
      text: "婚禮拍到一半，導演問你要不要衝進去搶婚。",
      options: [
        { label: "衝進去搶，狗血到底", rating: 9, heat: 6, crew: -5 },
        { label: "在門口祝福，轉身離開", rating: 4, heat: 3, crew: 2 },
        { label: "取消婚禮，改拍事業線", rating: 1, heat: 4, crew: 4 }
      ] },
    { id: "ward", title: "導演臨時加戲：病床失憶",
      text: "這集需要一個失憶橋段。要真的失憶，還是裝的？",
      options: [
        { label: "真的失憶，虐一波", rating: 8, heat: 4, crew: -4 },
        { label: "裝失憶，後面再反轉", rating: 5, heat: 5, crew: 1 },
        { label: "不失憶，改成病床告白", rating: 2, heat: 2, crew: 5 }
      ] }
  ];

  var sceneOpen = false;

  function maybeShowScene(state){
    ensureSdStyles();
    var d = state.director;
    if(!d || !d.episode || d.episode % 4 !== 0) return;
    if(sceneOpen || $("#sd-scene-modal") || $("#sd-report-modal") || $("#sd-origin-modal") || $("#shortdrama-modal")) return;
    var baseModal = $("#modal");
    if(baseModal && !baseModal.hidden) return; // 先讓原本的抉擇做完
    var scene = SCENES[Math.floor(Math.random() * SCENES.length)];
    var modal = document.createElement("div");
    modal.id = "sd-scene-modal";
    modal.className = "scrim";
    modal.style.display = "flex";
    var opts = "";
    for(var i = 0; i < scene.options.length; i++){
      var o = scene.options[i];
      opts += '<button type="button" class="sd-scene-opt" data-i="' + i + '" style="width:100%;padding:10px 12px;margin-bottom:8px;background:#8C1D3C;color:#fff;border:none;border-radius:8px;cursor:pointer;font-size:14px;text-align:left;">' + o.label + '</button>';
    }
    modal.innerHTML =
      '<div class="sd-card" style="background:#1a0a0a;color:#fff;padding:22px;border-radius:16px;max-width:420px;width:90%;box-shadow:0 8px 32px rgba(0,0,0,.8);position:relative;">' +
        '<button id="sd-scene-skip" style="position:absolute;top:8px;right:12px;background:#4a0a0a;border:1px solid #8C1D3C;color:#fff;padding:2px 9px;border-radius:4px;cursor:pointer;">×</button>' +
        '<h2 style="margin:0 0 8px;color:#ffd700;font-size:18px;">' + scene.title + '</h2>' +
        '<p style="margin:0 0 14px;line-height:1.6;color:#ddd;">' + scene.text + '</p>' + opts +
      '</div>';
    document.body.appendChild(modal);
    sceneOpen = true;
    var btns = modal.querySelectorAll(".sd-scene-opt");
    for(var j = 0; j < btns.length; j++){
      btns[j].onclick = (function(idx){
        return function(){
          var o = scene.options[idx];
          var st = loadState();
          var dd = st.director;
          dd.rating = clampNum(dd.rating + o.rating, 5, 99);
          dd.heat = clampNum(dd.heat + o.heat, 0, 999);
          dd.crew = clampNum(dd.crew + o.crew, 0, 100);
          dd.bestRating = Math.max(dd.bestRating, dd.rating);
          dd.history.unshift({ age: dd.episode, trope: scene.title.replace("導演臨時加戲：", "") + "・" + o.label, gain: o.rating, rating: dd.rating });
          if(dd.history.length > 10){ dd.history.length = 10; }
          saveState(st);
          renderHud(st);
          showToast("收視 " + (o.rating >= 0 ? "+" : "") + o.rating + "・熱度 " + (o.heat >= 0 ? "+" : "") + o.heat + "・劇組 " + (o.crew >= 0 ? "+" : "") + o.crew);
          sceneOpen = false;
          modal.remove();
        };
      })(j);
    }
    $("#sd-scene-skip").onclick = function(){
      var st = loadState();
      st.director.rating = clampNum(st.director.rating - 2, 5, 99);
      st.director.crew = clampNum(st.director.crew - 1, 0, 100);
      saveState(st); renderHud(st);
      showToast("你沒有回應導演：收視 -2、劇組 -1");
      sceneOpen = false;
      modal.remove();
    };
  }

  // ---------- 人生大事 → 短劇反應 -----------
  var LIFE_BEATS = [
    { id: "marry",   re: /結婚|婚禮|公證/,          heat: 5, rating: 1, crew: 1 },
    { id: "split",   re: /離婚|分手|外遇/,          heat: 6, rating: 1, crew: -1 },
    { id: "baby",    re: /孩子出生|生了|懷孕|女兒出生|兒子出生/, rating: 2, heat: 1, crew: 2 },
    { id: "promo",   re: /升職|升遷|加薪|錄取|創業|開店/, rating: 3, heat: 1, crew: 2 },
    { id: "broke",   re: /失業|破產|負債|倒閉|被裁員/, heat: 4, rating: -1, crew: -2 },
    { id: "sick",    re: /住院|手術|生病|罹癌|治療/, heat: 3, rating: -1, crew: 0 },
    { id: "move",    re: /搬家|移居|移民|搬到/,      heat: 2, rating: 0, crew: 0 },
    { id: "windfall",re: /中獎|繼承|遺產|彩券/,      heat: 3, rating: 1, crew: 0 }
  ];

  var lifeBeatSeen = false;
  var lifeBeatCd = {};

  function applyLifeBeat(text){
    if(!text) return;
    var lv = $("#lifeview");
    if(lv && lv.hidden) return;
    var state = loadState();
    var d = state.director;
    if(!d) return;
    for(var i = 0; i < LIFE_BEATS.length; i++){
      var b = LIFE_BEATS[i];
      if(!b.re.test(text)) continue;
      var last = lifeBeatCd[b.id];
      if(last != null && d.episode - last < 2) continue;
      lifeBeatCd[b.id] = d.episode;
      d.rating = clampNum(d.rating + (b.rating || 0), 5, 99);
      d.heat = clampNum(d.heat + (b.heat || 0), 0, 999);
      d.crew = clampNum(d.crew + (b.crew || 0), 0, 100);
      d.bestRating = Math.max(d.bestRating, d.rating);
      d.history.unshift({ age: d.episode, trope: "人生大事：" + text.replace(/\s+/g, " ").slice(0, 18), gain: b.rating || 0, rating: d.rating });
      if(d.history.length > 10){ d.history.length = 10; }
      saveState(state);
      renderHud(state);
      return;
    }
  }

  function startFeedWatcher(){
    var feed = $("#feed");
    if(!feed || feed.getAttribute("data-sd-watch")) return;
    feed.setAttribute("data-sd-watch", "1");
    var obs = new MutationObserver(function(muts){
      if(!lifeBeatSeen) return; // 跳過載入舊紀錄那一批
      for(var m = 0; m < muts.length; m++){
        var added = muts[m].addedNodes;
        for(var n = 0; n < added.length; n++){
          var el = added[n];
          if(!el || el.nodeType !== 1) continue;
          var tx = el.innerText || el.textContent || "";
          if(!tx) continue;
          applyLifeBeat(tx);
        }
      }
    });
    obs.observe(feed, { childList: true });
    setTimeout(function(){ lifeBeatSeen = true; }, 2500);
  }

  // ---------- 完結收視報告 -----------
  function directorGrade(d){
    var score = directorScore(d);
    return { grade: gradeForScore(score), score: score };
  }

  function maybeShowReport(){
    ensureSdStyles();
    var dead = $("#dead");
    if(!dead || dead.hidden) return;
    var state = loadState();
    var d = state.director;
    if(!d || d.reportShown || !d.episode) return;
    d.reportShown = true;
    saveState(state);

    var g = directorGrade(d);
    var best = saveBest(g.score);
    var top = d.history.slice(0, 3).map(function(h){ return "第" + h.age + "集・" + h.trope; }).join("<br>");
    var rules = originRules(state);
    var modal = document.createElement("div");
    modal.id = "sd-report-modal";
    modal.className = "scrim";
    modal.style.display = "flex";
    modal.innerHTML =
      '<div class="sd-card" style="background:#1a0a0a;color:#fff;padding:24px;border-radius:16px;max-width:420px;width:90%;box-shadow:0 8px 32px rgba(0,0,0,.8);">' +
        '<h2 style="margin:0 0 4px;color:#ffd700;">完結收視報告</h2>' +
        '<p style="color:#ccc;margin:6px 0 14px;">第 ' + d.episode + ' 集完結 · ' + rules.label + '路線</p>' +
        '<div style="font-size:52px;font-weight:800;color:#F2C14E;line-height:1;">' + g.grade + '</div>' +
        '<p style="margin:10px 0 6px;">最高收視 <b>' + d.bestRating + '%</b> · 熱度 <b>' + d.heat + '</b> · 口碑 <b>' + d.crew + '</b></p>' +
        '<p style="margin:0 0 10px;color:#a98;font-size:12px;">評分 ' + g.score + ' · 歷史最佳 ' + best.grade + '（' + best.score + ' 分）</p>' +
        '<p style="color:#aaa;font-size:12px;margin:0 0 6px;">名場面</p>' +
        '<p style="font-size:13px;line-height:1.7;margin:0 0 16px;">' + (top || "—") + '</p>' +
        '<button type="button" id="sd-report-close" style="width:100%;padding:10px;background:#8C1D3C;color:#fff;border:none;border-radius:8px;cursor:pointer;">收下這份報告</button>' +
      '</div>';
    document.body.appendChild(modal);
    $("#sd-report-close").onclick = function(){ modal.remove(); };
  }

  // ---------- 第一次玩的教學 -----------
  var TUT_KEY = "shortdrama_tutorial_v1";

  function maybeTutorial(state){
    ensureSdStyles();
    try{ if(localStorage.getItem(TUT_KEY)) return; }catch(e){}
    if(!state || state.origin === "normal" && !state.director) return;
    if($("#sd-tutorial-modal")) return;
    var modal = document.createElement("div");
    modal.id = "sd-tutorial-modal";
    modal.className = "scrim";
    modal.style.display = "flex";
    modal.innerHTML =
      '<div class="sd-card" style="background:#1a0a0a;color:#fff;padding:22px;border-radius:16px;max-width:430px;width:90%;box-shadow:0 8px 32px rgba(0,0,0,.8);">' +
        '<h2 style="margin:0 0 10px;color:#ffd700;font-size:19px;">怎麼玩這齣短劇</h2>' +
        '<p style="margin:0 0 10px;line-height:1.7;color:#ddd;">目標只有一個：把這齣短劇的評級衝到 <b style="color:#F2C14E;">S</b>。評分＝收視 50%＋熱度 30%＋口碑 20%。</p>' +
        '<ul style="margin:0 0 12px;padding-left:18px;line-height:1.8;color:#ddd;font-size:13px;">' +
          '<li>每集自動換一個橋段；一直用同類型會跌收視，換類型會加。</li>' +
          '<li>每集回 1 點<b>靈感</b>（上限 5），可拿去加狗血、修質感、買熱搜。</li>' +
          '<li>同一個調度連用兩次，效果減半。</li>' +
          '<li>每 4 集導演會臨時加戲，三選一，影響最大。</li>' +
          '<li>口碑掉到 25 以下，劇組會偷偷改你的戲；75 以上每集自動加收視。</li>' +
          '<li>人設能力每齣不同，左下角可以直接按。</li>' +
        '</ul>' +
        '<button type="button" id="sd-tut-close" style="width:100%;padding:10px;background:#8C1D3C;color:#fff;border:none;border-radius:8px;cursor:pointer;">開拍</button>' +
      '</div>';
    document.body.appendChild(modal);
    $("#sd-tut-close").onclick = function(){
      try{ localStorage.setItem(TUT_KEY, "1"); }catch(e){}
      modal.remove();
    };
  }

  function startDirectorWatchers(){
    ensureHud();
    setInterval(maybeShowReport, 1500);
  }

  // ---------- 年齡監聽 -----------
  var lastAgeText = "";

  function startAgeWatcher(){
    var ageEl = $("#ageNum");
    if(!ageEl) return;
    var observer = new MutationObserver(function(){
      var text = ageEl.textContent || "";
      var num = parseInt(text, 10);
      var lastNum = parseInt(lastAgeText, 10);
      if(!isNaN(num) && num !== lastNum){
        lastAgeText = text;
        var state = loadState();
        state.age = num;
        directorAdvance(state, num, true);
        saveState(state);
        renderHud(state);
        maybeShowScene(state);
        setTimeout(checkAllEvents, 300);
      }
    });
    observer.observe(ageEl, { childList: true, subtree: true, characterData: true });
  }

  // ---------- 初始化 -----------
  function init(){
    ensureSdStyles();
    var checkLifeview = setInterval(function(){
      var lv = $("#lifeview");
      if(lv && !lv.hidden){
        clearInterval(checkLifeview);
        showOriginPicker();
        startAgeWatcher();
        startDirectorWatchers();
        startFeedWatcher();
        var boot = loadState();
        directorAdvance(boot, boot.age || 0, true);
        saveState(boot);
        renderHud(boot);
        if(boot.origin !== "normal"){ setTimeout(function(){ maybeTutorial(boot); }, 600); }
      }
    }, 500);

    var beginBtn = $("#beginBtn");
    if(beginBtn){
      var origClick = beginBtn.onclick;
      beginBtn.onclick = function(e){
        if(origClick) origClick.call(this, e);
        setTimeout(function(){
          var state = loadState();
          if(state.origin === "normal") showOriginPicker();
          startAgeWatcher();
          startDirectorWatchers();
          startFeedWatcher();
          renderHud(loadState());
        }, 100);
      };
    }
  }

  if(document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();
