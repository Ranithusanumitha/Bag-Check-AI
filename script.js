// ==================== BILINGUAL DICTIONARY (EN / SI) ====================
const I18N = {
  EN: {
    auth_tab_signin: 'Sign In',
    auth_tab_register: 'Register (Grade 6–11)',
    auth_email_lbl: 'Student Email',
    auth_pw_lbl: 'Password',
    auth_name_lbl: 'Student Full Name',
    auth_index_lbl: 'Student Index No',
    auth_grade_lbl: 'Grade (6 – 11)',
    auth_class_lbl: 'Class (A – H)',
    btn_login_portal: 'LOGIN TO PORTAL',
    btn_create_portal: 'CREATE GRADE ACCOUNT',
    btn_google_cont: 'Continue with Google',
    side_menu_lbl: 'STUDENT WORKSPACE',
    btn_student_profile: '👤 Student Profile',
    btn_logout: '🚪 Logout',
    tab_scanner: '📷 Scanner & Pack',
    tab_timetable: '📅 Timetable',
    tab_calendar: '🗓️ Smart Calendar',
    tab_qr: '🏷️ QR & Print Sheet',
    tab_lostfound: '🔍 Lost & Found',
    tab_insights: '🧠 AI & Reports',
    tab_parent: '👨‍👩‍👧 Parent View',
    tab_reminders: '⏰ Reminders & OCR',
    tab_testing: '🧪 Demo & Privacy',
    nav_em_btn: '🚨 Emergency Pack',
    btn_resume_school: '✅ Resume Normal School Day',
    em_banner_title: '🚨 EMERGENCY QUICK-PACK MODE ACTIVE',
    em_banner_sub: 'Only essential emergency items (Student Record Book, Pens/Pencils, Water Bottle & custom essentials) are required right now.',
    btn_exit_em: '✕ Exit Emergency Mode',
    opt_tomorrow: 'Target: Tomorrow (Night Pack)',
    opt_today: 'Target: Today (Morning Check)',
    btn_fresh: '🔄 Fresh Demo',
    btn_dismiss: 'Dismiss',
    btn_mark_packed: '✅ Mark Packed',
    btn_open_cal: '🗓️ Open Calendar →',
    scanner_title: '📷 Live QR Code Scanner',
    btn_start_cam: 'Start Camera',
    btn_stop_cam: 'Stop',
    cam_ready_title: 'Webcam QR Scanner Ready',
    cam_ready_desc: "Hold a ~3.5cm QR sticker from the book's back cover corner in front of the camera, or use Quick Demo buttons below.",
    quick_demo_lbl: '⚡ Quick Demo Scan (Exhibition Backup):',
    btn_reset_scans: 'Reset Scans',
    lbl_manual_code: 'Manual QR Code / Untagged Book Name',
    btn_scan_match: 'Scan / Match',
    ai_assist_title: '🤖 AI Bag Assistant (Ask about your packed/missing items)',
    btn_ask: 'Ask',
    pill_tmr: '🌙 Tomorrow (Night)',
    pill_today: '☀️ Today (Morning)',
    pill_em: '🚨 Emergency',
    weight_warn: '⚖️ Note: Bag weight is getting heavy — consider removing non-scheduled books.',
    em_mgr_title: '🚨 Emergency Essentials Manager (Add new or Edit existing — Delete locked)',
    btn_add_em: '+ Add Item',
    extra_warn_title: '💡 Extra / Unneeded Item Detected (Extra Bag Weight Warning):',
    btn_final_check: '✅ Run Final Bag Check',
    tt_title: '📅 Custom Class Timetable Builder (Add / Edit / Delete)',
    tt_sub: 'Add or update subjects for your grade & class. Choose Writing Book / Exercise Book, Textbook (TB), or Workbook (WB).',
    btn_reset_tt: 'Reset Sample Preset',
    lbl_day: 'School Day',
    lbl_subj: 'Subject Name',
    lbl_btype: 'Book Type',
    lbl_bsize: 'Book Size / Weight',
    btn_add_subj: '+ Add Subject',
    cal_title: '🗓️ Smart School Calendar',
    sel_date_lbl: 'Selected Date:',
    hol_ctrl_title: '🏖️ Holiday / Student Absent Sync (Auto-Updates Scanner & Pack)',
    btn_sync_day: 'Sync Day Status',
    auto_shown_lbl: '📋 Auto-Shown Memos, Holidays & Events on Selected Date',
    add_memo_hdr: '🔔 Add Teacher Notice / Special Item Memo',
    lbl_memo_item: 'Memo / Item to Bring',
    lbl_item_size: 'Item Size',
    btn_save_memo: 'Save Memo',
    add_exam_hdr: '🚨 Add Exam / Practical Schedule',
    btn_add_event: 'Add Event',
    all_upcoming_lbl: '📌 ALL SAVED MEMOS, HOLIDAYS & UPCOMING EVENTS:',
    qr_single_title: '🏷️ Single QR Sticker Generator',
    qr_lib_title: '📚 Registered QR Tags Library',
    qr_sheet_title: '🖨️ Printable Full QR Sticker Sheet (All Books, Memos & Emergency Items)',
    qr_sheet_sub: 'Print all your ~3.5cm × 3.5cm book & equipment stickers on one sheet for quick cutting and exhibition demos.',
    btn_print_single: '🖨️ Print Single Sticker (~3.5cm)',
    btn_print_all: '🖨️ Print All Stickers Sheet',
    lf_title: '🔍 Smart Lost & Found Network (Grades 6–11 · Classes A–H)',
    lf_sub: 'Report lost books or post found items across Grades 6–11. Personal phone numbers are never exposed — ownership is verified safely via Student Index No & Class/Office handover.',
    btn_i_lost: '🚨 I Lost Something',
    btn_i_found: '🤝 I Found Something',
    ins_streak_lbl: 'Packing Streak (Consecutive Ready Days)',
    ins_streak_sub: 'Consistent night-before preparation',
    ins_checks_lbl: 'Final Bag Checks Run',
    ins_checks_sub: 'Evaluated when Final Check is pressed',
    ins_weight_lbl: 'Unneeded Weight Avoided',
    ins_weight_sub: 'Extra items flagged before packing',
    ins_missed_lbl: 'Most Forgotten Item (Real Misses)',
    ins_missed_sub: 'Learned from Final Bag Check misses',
    pred_title: '🔮 Interactive AI Smart Predictor — Next Class Miss Risk',
    chart_miss_title: '📊 Most Forgotten Items (Visual Miss Frequency)',
    chart_weight_title: '⚖️ Daily Bag Weight Chart (Monday – Friday)',
    hist_table_title: '📋 Final Bag Check History Log (Live Audit Table)',
    th_datetime: 'Date & Time',
    th_target: 'Target Day',
    th_packed: 'Packed',
    th_missed: 'Missed Items',
    th_status: 'Status',
    ins_feed_title: '🧠 Explainable AI Pattern Analysis & Smart Data Backup',
    parent_title: '👨‍👩‍👧 Parent Portal & Readiness Summary',
    parent_sub: "Interactive parent dashboard: verify child's bag readiness, send a parent note/reminder, and manage access permissions.",
    rem_title: '⏰ Smart Reminders & Daily Check Schedule',
    btn_test_rem: '🔔 Test Live Reminder + Voice & Bell',
    ocr_title: '📖 Untagged Book Recognition (Title OCR + User Confirmation)',
    ocr_sub: 'For books without a QR sticker: enter or capture printed cover text. You must confirm the detected title before it is added.',
    btn_ocr_detect: '🔍 Detect Book',
    booth_title: '🎪 Exhibition Booth Live Demo & Test Scenarios',
    priv_title: '🛡️ System Limitations, Safety & Data Privacy Controls',
    prof_title: '👤 Student Profile & Account Security',
    btn_got_it: 'Got It'
  },
  SI: {
    auth_tab_signin: 'ඇතුළු වන්න (Sign In)',
    auth_tab_register: 'ලියාපදිංචි වන්න (6–11 ශ්‍රේණි)',
    auth_email_lbl: 'ශිෂ්‍ය ඊමේල් ලිපිනය',
    auth_pw_lbl: 'මුරපදය (Password)',
    auth_name_lbl: 'ශිෂ්‍යයාගේ සම්පූර්ණ නම',
    auth_index_lbl: 'ශිෂ්‍ය ඇතුළත් වීමේ අංකය (Index No)',
    auth_grade_lbl: 'ශ්‍රේණිය (6 – 11)',
    auth_class_lbl: 'පන්තිය (A – H)',
    btn_login_portal: 'පද්ධතියට ඇතුළු වන්න',
    btn_create_portal: 'නව ගිණුම සාදන්න',
    btn_google_cont: 'Google ගිණුමෙන් ඉදිරියට යන්න',
    side_menu_lbl: 'ශිෂ්‍ය මෙනුව',
    btn_student_profile: '👤 ශිෂ්‍ය ගිණුම (Student Profile)',
    btn_logout: '🚪 ඉවත් වන්න (Logout)',
    tab_scanner: '📷 ස්කෑන් & බෑගය',
    tab_timetable: '📅 කාලසටහන',
    tab_calendar: '🗓️ ස්මාර්ට් කැලැන්ඩරය',
    tab_qr: '🏷️ QR & මුද්‍රණ පිටුව',
    tab_lostfound: '🔍 නැතිවූ / හමුවූ ජාලය',
    tab_insights: '🧠 AI වාර්තා',
    tab_parent: '👨‍👩‍👧 දෙමව්පිය පුවරුව',
    tab_reminders: '⏰ මතක් කිරීම් & OCR',
    tab_testing: '🧪 ප්‍රදර්ශන & පෞද්ගලිකත්වය',
    nav_em_btn: '🚨 හදිසි බෑගය (Emergency)',
    btn_resume_school: '✅ සාමාන්‍ය පාසල් දිනයක් කරන්න',
    em_banner_title: '🚨 හදිසි අත්‍යවශ්‍ය බෑග් මාදිලිය (EMERGENCY MODE) ක්‍රියාත්මකයි!',
    em_banner_sub: 'හදිසි දිනකදී අනිවාර්යයෙන්ම ගෙන යා යුතු දේවල් (Student Record Book, පෑන්/පැන්සල්, වතුර බෝතලය) පමණක් පහතින් පෙන්වයි.',
    btn_exit_em: '✕ හදිසි මාදිලියෙන් ඉවත් වන්න',
    opt_tomorrow: 'ඉලක්කය: හෙටට (රාත්‍රී සූදානම)',
    opt_today: 'ඉලක්කය: අදට (උදෑසන පරීක්ෂාව)',
    btn_fresh: '🔄 අලුත් Demo',
    btn_dismiss: 'ඉවත් කරන්න',
    btn_mark_packed: '✅ බෑගයට දැම්මා',
    btn_open_cal: '🗓️ කැලැන්ඩරයට →',
    scanner_title: '📷 සජීවී QR කේත ස්කෑනරය',
    btn_start_cam: 'කැමරාව අරඹන්න',
    btn_stop_cam: 'නවතන්න',
    cam_ready_title: 'QR ස්කෑනරය සූදානම්',
    cam_ready_desc: 'පොතේ පිටුපස කෙළවරේ ඇති ~3.5cm QR ස්ටිකරය කැමරාවට අල්ලන්න, නැතහොත් පහත Quick Demo බොත්තම් භාවිතා කරන්න.',
    quick_demo_lbl: '⚡ ඉක්මන් Demo ස්කෑන් (ප්‍රදර්ශන සහාය):',
    btn_reset_scans: 'ස්කෑන් මකන්න',
    lbl_manual_code: 'QR කේතය හෝ පොතේ නම ඇතුළත් කරන්න',
    btn_scan_match: 'ස්කෑන් කරන්න',
    ai_assist_title: '🤖 AI බෑග් සහායක (අවශ්‍ය හෝ අමතක වූ පොත් විමසන්න)',
    btn_ask: 'අසන්න',
    pill_tmr: '🌙 හෙටට (රාත්‍රී)',
    pill_today: '☀️ අදට (උදෑසන)',
    pill_em: '🚨 හදිසි (Emergency)',
    weight_warn: '⚖️ සටහන: බෑගයේ බර වැඩි වෙමින් පවතී — අනවශ්‍ය පොත් ඉවත් කිරීමට සලකා බලන්න.',
    em_mgr_title: '🚨 හදිසි අත්‍යවශ්‍ය භාණ්ඩ (අලුතින් එක් කිරීම සහ සංස්කරණය පමණි — මැකීම අගුළු දමා ඇත)',
    btn_add_em: '+ එක් කරන්න',
    extra_warn_title: '💡 අමතර / අනවශ්‍ය භාණ්ඩයක් හඳුනාගත්තා (බෑග් බර වැඩි වීමේ අවවාදය):',
    btn_final_check: '✅ අවසන් බෑග් පරීක්ෂාව (Final Check)',
    tt_title: '📅 පන්තියේ කාලසටහන සැකසීම (එක් කිරීම / සංස්කරණය / මැකීම)',
    tt_sub: 'ඔබේ ශ්‍රේණියේ සහ පන්තියේ විෂයයන් එක් කරන්න. Writing Book / Exercise Book, Textbook (TB), හෝ Workbook (WB) තෝරන්න.',
    btn_reset_tt: 'නියැදි කාලසටහන',
    lbl_day: 'දිනය',
    lbl_subj: 'විෂයයේ නම',
    lbl_btype: 'පොත් වර්ගය',
    lbl_bsize: 'පොතේ ප්‍රමාණය / බර',
    btn_add_subj: '+ විෂය එක් කරන්න',
    cal_title: '🗓️ ස්මාර්ට් පාසල් කැලැන්ඩරය',
    sel_date_lbl: 'තෝරාගත් දිනය:',
    hol_ctrl_title: '🏖️ නිවාඩු / නොපැමිණීම් Sync (Scanner & Pack සමඟ සජීවීව සම්බන්ධයි)',
    btn_sync_day: 'දිනය Sync කරන්න',
    auto_shown_lbl: '📋 තෝරාගත් දිනයට අදාළ මෙමෝ, නිවාඩු සහ විභාග',
    add_memo_hdr: '🔔 ගුරු නිවේදන / විශේෂ උපකරණ මෙමෝවක් එක් කරන්න',
    lbl_memo_item: 'ගෙන ආ යුතු දෙය / මෙමෝව',
    lbl_item_size: 'ප්‍රමාණය',
    btn_save_memo: 'මෙමෝව සුරකින්න',
    add_exam_hdr: '🚨 විභාග / ප්‍රායෝගික පරීක්ෂණ දිනයක් එක් කරන්න',
    btn_add_event: 'දිනය එක් කරන්න',
    all_upcoming_lbl: '📌 සුරකින ලද සියලුම මෙමෝ, නිවාඩු සහ ඉදිරි දිනයන්:',
    qr_single_title: '🏷️ තනි QR ස්ටිකරයක් සාදන්න',
    qr_lib_title: '📚 ලියාපදිංචි QR කේත එකතුව',
    qr_sheet_title: '🖨️ සියලුම QR ස්ටිකර් එකපාර මුද්‍රණය කරන්න (Full Sticker Sheet)',
    qr_sheet_sub: 'පොත්, මෙමෝ සහ හදිසි භාණ්ඩ සඳහා ~3.5cm QR ස්ටිකර් සියල්ල එකම පිටුවක මුද්‍රණය කර කපා අලවා ගන්න.',
    btn_print_single: '🖨️ තනි ස්ටිකරය මුද්‍රණය (~3.5cm)',
    btn_print_all: '🖨️ සියලුම ස්ටිකර් පිටුව මුද්‍රණය',
    lf_title: '🔍 පාසල් නැතිවූ සහ හමුවූ භාණ්ඩ ජාලය (6–11 ශ්‍රේණි · A–H පන්ති)',
    lf_sub: 'නැතිවූ හෝ හමුවූ පොත්පත් වාර්තා කරන්න. පුද්ගලික දුරකථන අංක ප්‍රසිද්ධ නොකර Index No සහ පන්තිය/කාර්යාලය හරහා ආරක්ෂිතව භාරදෙන්න.',
    btn_i_lost: '🚨 මට දෙයක් නැති වුණා',
    btn_i_found: '🤝 මට දෙයක් හමු වුණා',
    ins_streak_lbl: 'අඛණ්ඩ සූදානම් දින ගණන (Packing Streak)',
    ins_streak_sub: 'කලින් දින රාත්‍රියේ බෑගය සූදානම් කිරීමේ පුරුද්ද',
    ins_checks_lbl: 'අවසන් බෑග් පරීක්ෂා ගණන',
    ins_checks_sub: 'Final Bag Check එබූ වාර ගණන',
    ins_weight_lbl: 'අඩු කරගත් අනවශ්‍ය බර',
    ins_weight_sub: 'අමතර පොත් ඉවත් කිරීමෙන් ඉතිරි වූ බර',
    ins_missed_lbl: 'වැඩිපුරම අමතක වූ භාණ්ඩය (සැබෑ අතපසුවීම්)',
    ins_missed_sub: 'Final Check වලදී මඟහැරුණු දත්ත මත හඳුනාගත් රටාව',
    pred_title: '🔮 සජීවී AI පුරෝකථනය — ඊළඟ පන්තියේදී අමතක වීමේ අවදානම',
    chart_miss_title: '📊 වැඩිපුරම අමතක වුණු භාණ්ඩ (Visual Bar Chart)',
    chart_weight_title: '⚖️ සතියේ දින අනුව බෑගයේ බර (සඳුදා – සිකුරාදා)',
    hist_table_title: '📋 අවසන් බෑග් පරීක්ෂා වාර්තා ලැයිස්තුව (Live History Log)',
    th_datetime: 'දිනය සහ වේලාව',
    th_target: 'ඉලක්ක දිනය',
    th_packed: 'දැමූ ගණන',
    th_missed: 'අමතක වූ භාණ්ඩ',
    th_status: 'තත්ත්වය',
    ins_feed_title: '🧠 AI රටා විශ්ලේෂණය සහ සැබෑ අතපසුවීම් වාර්තාව',
    parent_title: '👨‍👩‍👧 දෙමව්පිය සූදානම් සාරාංශය (Parent Overview)',
    parent_sub: 'දරුවාගේ බෑග් සූදානම, ඉදිරි ගුරු නිවේදන, ඇස්තමේන්තුගත බර සහ අමතක වූ භාණ්ඩ සාරාංශය.',
    rem_title: '⏰ ස්මාර්ට් මතක් කිරීම් සහ දෛනික පරීක්ෂා කාලසටහන',
    btn_test_rem: '🔔 සජීවී මතක් කිරීම + හඬ සහ සීනුව පරීක්ෂා කරන්න',
    ocr_title: '📖 QR නැති පොත් හඳුනාගැනීම (Title OCR + තහවුරු කිරීම)',
    ocr_sub: 'QR ස්ටිකරයක් නැති පොතක මුද්‍රිත නම ඇතුළත් කරන්න. එක් කිරීමට පෙර ඔබ එය තහවුරු කළ යුතුය.',
    btn_ocr_detect: '🔍 පොත හඳුනාගන්න',
    booth_title: '🎪 ප්‍රදර්ශන කුටියේ සජීවී නිරූපණය සහ පරීක්ෂණ අවස්ථා',
    priv_title: '🛡️ පද්ධතියේ සීමාවන්, ආරක්ෂාව සහ දත්ත පෞද්ගලිකත්ව පාලනය',
    prof_title: '👤 ශිෂ්‍ය ගිණුම සහ ආරක්ෂක සැකසුම් (Student Profile)',
    btn_got_it: 'තේරුණා'
  }
};

function applyTranslations() {
  const dict = I18N[state.lang] || I18N.EN;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
}

// ==================== STATE & DEFAULT DATA ====================
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const SCHOOL_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const DAY_SINHALA = {
  Monday: 'සඳුදා', Tuesday: 'අඟහරුවාදා', Wednesday: 'බදාදා', Thursday: 'බ්‍රහස්පතින්දා', Friday: 'සිකුරාදා',
  Sunday: 'ඉරිදා', Saturday: 'සෙනසුරාදා'
};
const ADMIN_UNLOCK_KEY = 'bagcheck_ai_v3_admin_unlocked';
const STORAGE_KEY = 'bagcheck_ai_v3_master_state';
const LOGO_STORAGE_KEY = 'bagcheck_ai_v3_custom_logo';

function formatBookTypeLabel(type) {
  if (type === 'EXBOOK') return '📓 Writing Book / Exercise Book';
  if (type === 'TB') return '📘 Textbook (TB)';
  if (type === 'WB') return '📙 Workbook (WB)';
  if (type === 'SPECIAL') return '📐 Special Equipment';
  return '📓 Writing Book / Exercise Book';
}

const DEFAULT_STATE = {
  currentUser: null,
  users: [],
  grade: '10',
  classSection: 'F',
  lang: 'EN',
  packMode: 'TOMORROW',
  dayOverride: 'AUTO',
  emergencyMode: false,
  offlineSim: false,
  carryOverDismissed: false,
  dateStatuses: {},
  notifications: [],
  timetable: {
    Monday: [
      { id: 'm1', code: 'MAT-EXBOOK', subject: 'Mathematics', type: 'EXBOOK', weight: 350 },
      { id: 'm2', code: 'MAT-TB', subject: 'Mathematics', type: 'TB', weight: 420 },
      { id: 'm3', code: 'SCI-EXBOOK', subject: 'Science', type: 'EXBOOK', weight: 350 },
      { id: 'm4', code: 'SIN-TB', subject: 'Sinhala', type: 'TB', weight: 380 }
    ],
    Tuesday: [
      { id: 't1', code: 'ENG-TB', subject: 'English', type: 'TB', weight: 340 },
      { id: 't2', code: 'ENG-WB', subject: 'English', type: 'WB', weight: 290 },
      { id: 't3', code: 'HIS-EXBOOK', subject: 'History', type: 'EXBOOK', weight: 350 },
      { id: 't4', code: 'ICT-TB', subject: 'ICT', type: 'TB', weight: 360 }
    ],
    Wednesday: [
      { id: 'w1', code: 'MAT-TB', subject: 'Mathematics', type: 'TB', weight: 420 },
      { id: 'w2', code: 'SCI-EXBOOK', subject: 'Science', type: 'EXBOOK', weight: 350 },
      { id: 'w3', code: 'COM-EXBOOK', subject: 'Commerce', type: 'EXBOOK', weight: 350 }
    ],
    Thursday: [
      { id: 'th1', code: 'ICT-TB', subject: 'ICT', type: 'TB', weight: 360 },
      { id: 'th2', code: 'ICT-WB', subject: 'ICT', type: 'WB', weight: 280 },
      { id: 'th3', code: 'ENG-TB', subject: 'English', type: 'TB', weight: 340 },
      { id: 'th4', code: 'ART-EXBOOK', subject: 'Art', type: 'EXBOOK', weight: 300 }
    ],
    Friday: [
      { id: 'f1', code: 'SIN-TB', subject: 'Sinhala', type: 'TB', weight: 380 },
      { id: 'f2', code: 'HIS-EXBOOK', subject: 'History', type: 'EXBOOK', weight: 350 },
      { id: 'f3', code: 'SCI-EXBOOK', subject: 'Science', type: 'EXBOOK', weight: 350 }
    ]
  },
  emergencyItems: [
    { id: 'em1', code: 'EM-REC', label: 'Student Record Book', weight: 150 },
    { id: 'em2', code: 'EM-PEN', label: 'Pens, Pencils & Eraser', weight: 100 },
    { id: 'em3', code: 'EM-WTR', label: 'Water Bottle', weight: 400 }
  ],
  memos: [],
  exams: [],
  lostFoundPosts: [],
  scannedCodes: [],
  extraScanned: [],
  parentAllowed: true,
  parentVerified: false,
  voiceEnabled: true,
  conflictConfirmed: false,
  reminders: { nightTime: '20:00', morningTime: '06:30', examDaysBefore: 2, lastFiredMinute: '' },
  stats: {
    streakDays: 0,
    checksCompleted: 0,
    weightSavedGrams: 0,
    scanAttempts: 0,
    scanSuccesses: 0,
    lastResponseMs: 12,
    missedCounts: {},
    checkHistory: []
  }
};

function getIsoDate(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
}

function seedFreshState(preserveUser = true) {
  const prevUser = preserveUser && state ? state.currentUser : null;
  const prevUsers = preserveUser && state ? state.users : [];
  const s = structuredClone(DEFAULT_STATE);
  s.currentUser = prevUser;
  s.users = prevUsers;
  if (prevUser) {
    s.grade = prevUser.grade;
    s.classSection = prevUser.classSection;
  }
  const tmr = getIsoDate(1);
  const nextWk = getIsoDate(4);
  s.memos.push({
    id: 'memo1',
    date: tmr,
    code: 'MEMO-GRAPH',
    title: 'Graph Book & Geometry Box (ප්‍රස්ථාර පොත සහ කවකටු පෙට්ටිය)',
    weight: 250
  });
  s.exams.push({
    id: 'ex1',
    date: nextWk,
    kind: 'Practical',
    time: '08:30',
    subject: 'Science Practical — Acids, Bases & Indicators',
    items: ['Lab Coat', 'Observation Book', 'Ruler']
  });
  s.lostFoundPosts = [
    {
      id: 'lf1',
      type: 'LOST',
      title: 'Grade 8 Mathematics Workbook',
      grade: '8',
      classSection: 'C',
      location: 'Main Library Reading Table 4',
      notes: 'Blue cover with QR tag MAT-WB',
      reportedBy: 'Index #23104 (Grade 8-C)',
      date: getIsoDate(0),
      status: 'OPEN'
    },
    {
      id: 'lf2',
      type: 'FOUND',
      title: 'Scientific Calculator',
      grade: '11',
      classSection: 'A',
      location: 'Exam Hall B Desk 12',
      notes: 'Handed to Section Office for safe ownership verification',
      reportedBy: 'Index #21988 (Grade 11-A)',
      date: getIsoDate(0),
      status: 'OPEN'
    }
  ];
  s.notifications = [
    {
      id: 'n1',
      title: '📌 Teacher Memo Reminder',
      body: `Bring Graph Book & Geometry Box on ${tmr}.`,
      targetPage: 'calendar',
      time: 'Just now',
      read: false
    }
  ];
  return s;
}

let state = null;
try {
  state = JSON.parse(localStorage.getItem(STORAGE_KEY));
} catch (e) {}
if (!state) {
  state = seedFreshState(false);
  saveState();
}
if (!state.dateStatuses) state.dateStatuses = {};
if (!Array.isArray(state.notifications)) state.notifications = [];
if (!Array.isArray(state.stats.checkHistory)) state.stats.checkHistory = [];
if (!Array.isArray(state.lostFoundPosts)) state.lostFoundPosts = seedFreshState(false).lostFoundPosts;
if (!Array.isArray(state.emergencyItems) || state.emergencyItems.length === 0) {
  state.emergencyItems = structuredClone(DEFAULT_STATE.emergencyItems);
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// ==================== CUSTOM APP LOGO UPLOADER (AUTH + SIDEBAR) ====================
function triggerAppLogoUpload() {
  document.getElementById('app-logo-file-input').click();
}

function handleAppLogoUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(evt) {
    const dataUrl = evt.target.result;
    localStorage.setItem(LOGO_STORAGE_KEY, dataUrl);
    applyCustomAppLogo();
  };
  reader.readAsDataURL(file);
}

const PERMANENT_DEFAULT_LOGO = "data:image/png;base64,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";

function applyCustomAppLogo() {
  const savedLogo = localStorage.getItem(LOGO_STORAGE_KEY) || PERMANENT_DEFAULT_LOGO;
  ['auth-brand-logo', 'sidebar-brand-logo'].forEach(id => {
    const box = document.getElementById(id);
    if (!box) return;
    box.innerHTML = `<img src="${savedLogo}" alt="BagCheck AI Logo" /><span class="brand-logo-edit-hint">📷</span>`;
  });
}

// ==================== LIVE NOTIFICATION BELL & FOUND MATCH ENGINE ====================
function pushNotification(title, body, targetPage = 'lostfound') {
  state.notifications.unshift({
    id: 'notif-' + Date.now() + Math.random().toString(36).slice(2, 5),
    title,
    body,
    targetPage,
    time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    read: false
  });
  if (state.notifications.length > 20) state.notifications.pop();
  saveState();
  renderNotificationsBell();
}

function renderNotificationsBell() {
  const badge = document.getElementById('notif-badge-count');
  const listEl = document.getElementById('notif-list-body');
  if (!badge || !listEl) return;

  const unreadCount = (state.notifications || []).filter(n => !n.read).length;
  if (unreadCount > 0) {
    badge.textContent = unreadCount;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }

  if (state.notifications.length === 0) {
    listEl.innerHTML = `<div style="padding:16px; text-align:center; font-size:12px; color:var(--text-muted);">No notifications yet.</div>`;
    return;
  }

  listEl.innerHTML = state.notifications.map(n => `
    <div class="notif-item ${n.read ? '' : 'unread'}" onclick="openNotificationItem('${n.id}')">
      <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:2px;">
        <strong style="color:#fff;">${n.title}</strong>
        <span style="font-size:10px; color:var(--text-dim);">${n.time}</span>
      </div>
      <div style="color:#cbd5e1; line-height:1.4;">${n.body}</div>
    </div>
  `).join('');
}

function positionNotifDropdown() {
  const panel = document.getElementById('notif-dropdown-panel');
  const btn = document.getElementById('notif-bell-btn');
  if (!panel || !btn) return;
  const rect = btn.getBoundingClientRect();
  const vw = window.innerWidth;
  if (vw <= 640) {
    panel.style.position = 'fixed';
    panel.style.top = (rect.bottom + 8) + 'px';
    panel.style.left = '12px';
    panel.style.right = '12px';
    panel.style.width = 'auto';
    panel.style.maxWidth = 'calc(100vw - 24px)';
  } else {
    panel.style.position = 'absolute';
    panel.style.top = '44px';
    panel.style.right = '0';
    panel.style.left = 'auto';
    panel.style.width = '340px';
    panel.style.maxWidth = '90vw';
  }
}

function toggleNotifDropdown(e) {
  e.stopPropagation();
  const panel = document.getElementById('notif-dropdown-panel');
  const opening = panel.classList.contains('hidden');
  panel.classList.toggle('hidden');
  if (opening) {
    positionNotifDropdown();
  }
}

window.addEventListener('resize', () => {
  const panel = document.getElementById('notif-dropdown-panel');
  if (panel && !panel.classList.contains('hidden')) {
    positionNotifDropdown();
  }
});

document.addEventListener('click', (e) => {
  const panel = document.getElementById('notif-dropdown-panel');
  if (panel && !panel.classList.contains('hidden') && !e.target.closest('.bell-wrap')) {
    panel.classList.add('hidden');
  }
});

function openNotificationItem(id) {
  const n = (state.notifications || []).find(x => x.id === id);
  if (n) {
    n.read = true;
    saveState();
    renderNotificationsBell();
    document.getElementById('notif-dropdown-panel').classList.add('hidden');
    if (n.targetPage) {
      const btn = document.querySelector(`[data-page=${n.targetPage}]`);
      switchPage(n.targetPage, btn);
    }
  }
}

function markAllNotifsRead() {
  (state.notifications || []).forEach(n => n.read = true);
  saveState();
  renderNotificationsBell();
}

// ==================== LIVE CLOCK, GREETING & SCHEDULED REMINDER MONITOR ====================
function updateHeroGreetingAndClock() {
  const now = new Date();
  const dayShort = now.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();
  const monthShort = now.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
  const dayNum = now.getDate();
  const yearNum = now.getFullYear();
  const timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });

  const pillEl = document.getElementById('live-datetime-pill');
  if (pillEl) {
    pillEl.innerHTML = `<span>📅 ${dayShort}, ${monthShort} ${dayNum}, ${yearNum}</span><span style="color:var(--text-dim);">|</span><span>🕒 ${timeStr}</span>`;
  }

  const hr = now.getHours();
  let greeting = 'GOOD EVENING';
  if (hr >= 5 && hr < 12) greeting = 'GOOD MORNING';
  else if (hr >= 12 && hr < 17) greeting = 'GOOD AFTERNOON';
  else greeting = 'GOOD EVENING';

  const kickerEl = document.getElementById('dynamic-greeting-kicker');
  if (kickerEl) kickerEl.textContent = greeting;

  if (state.currentUser) {
    const nameEl = document.getElementById('dynamic-student-name');
    if (nameEl) nameEl.textContent = state.currentUser.name.toUpperCase();

    const subEl = document.getElementById('dynamic-greeting-sub');
    const idxPart = state.currentUser.indexNo ? ` • Index #${state.currentUser.indexNo}` : '';
    if (subEl) {
      subEl.textContent = state.lang === 'SI'
        ? `${state.grade}-${state.classSection} පන්තිය${idxPart} — අද දවසේ බෑග් සූදානම.`
        : `Here's what's happening in Grade ${state.grade}-${state.classSection}${idxPart} today.`;
    }
  }

  // Real-Time Scheduled Reminder Monitor (Checks Night / Morning time every 15s)
  if (state.currentUser && state.reminders) {
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const curHHMM = `${hh}:${mm}`;
    const todayKey = `${getIsoDate(0)}_${curHHMM}`;
    if (state.reminders.lastFiredMinute !== todayKey &&
        (curHHMM === state.reminders.nightTime || curHHMM === state.reminders.morningTime)) {
      state.reminders.lastFiredMinute = todayKey;
      saveState();
      triggerSampleNotification();
    }
  }
}

setInterval(updateHeroGreetingAndClock, 15000);

// ==================== AUTH & HIDDEN ADMIN DEMO UNLOCK ====================
// Always starts on Login screen on fresh page load unless explicitly logged in during session
let sessionAuthenticated = false;


function togglePasswordVisibility(inputId, btnId) {
  const inp = document.getElementById(inputId);
  const btn = document.getElementById(btnId);
  if (!inp) return;
  const makeVisible = inp.type === 'password';
  inp.type = makeVisible ? 'text' : 'password';
  if (btn) btn.textContent = makeVisible ? '🙈' : '👁️';
  const previewId = inputId === 'login-password' ? 'login-pw-live-preview' : 'reg-pw-live-preview';
  updatePwPreview(inputId, previewId, true);
}

function updatePwPreview(inputId, previewId, forceShow = false) {
  const inp = document.getElementById(inputId);
  const badge = document.getElementById(previewId);
  if (!inp || !badge) return;
  const val = inp.value || '';
  if (!val && !forceShow) {
    badge.textContent = '';
    badge.classList.remove('active');
    return;
  }
  badge.classList.add('active');
  if (!val) {
    badge.textContent = inp.type === 'text' ? 'Password visible (empty)' : 'Password hidden';
  } else {
    badge.textContent = inp.type === 'text' ? `Shown: ${val}` : `Typed: ${val}`;
  }
}

function checkAdminSecret() {
  const email = (document.getElementById('login-email').value || '').trim().toLowerCase();
  const pw = (document.getElementById('login-password').value || '').trim();
  const box = document.getElementById('quick-demo-container');
  if (email === 'admin@gmail.com' || (email === 'admin@gmail.com' && pw === 'admin12345')) {
    localStorage.setItem(ADMIN_UNLOCK_KEY, 'true');
    if (box) box.classList.remove('hidden');
  }
}

function refreshDemoButtonVisibility() {
  const unlocked = localStorage.getItem(ADMIN_UNLOCK_KEY) === 'true';
  const box = document.getElementById('quick-demo-container');
  if (box) box.classList.toggle('hidden', !unlocked);
}

function switchAuthTab(tab) {
  const isSignIn = tab === 'signin';
  document.getElementById('tab-signin').classList.toggle('active', isSignIn);
  document.getElementById('tab-register').classList.toggle('active', !isSignIn);
  document.getElementById('signin-form').classList.toggle('hidden', !isSignIn);
  document.getElementById('register-form').classList.toggle('hidden', isSignIn);
  document.getElementById('auth-error-box').classList.add('hidden');
}

function showAuthError(msg) {
  const box = document.getElementById('auth-error-box');
  box.textContent = msg;
  box.classList.remove('hidden');
}

function handleSignIn(e) {
  if (e && e.preventDefault) e.preventDefault();
  const email = (document.getElementById('login-email').value || '').trim().toLowerCase();
  const pw = (document.getElementById('login-password').value || '').trim();

  if (email === 'admin@gmail.com' && (pw === 'admin12345' || pw.length > 0)) {
    localStorage.setItem(ADMIN_UNLOCK_KEY, 'true');
    launchQuickDemo();
    return;
  }

  const found = (state.users || []).find(u => u.email.toLowerCase() === email && u.password === pw);
  if (!found) {
    showAuthError('Account not found or incorrect password. New students can click "Register (Grade 6–11)" or use admin@gmail.com / admin12345.');
    return;
  }

  state.currentUser = found;
  state.grade = found.grade;
  state.classSection = found.classSection;
  sessionAuthenticated = true;
  saveState();
  enterApp();
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('reg-name').value.trim();
  const indexNo = document.getElementById('reg-index').value.trim();
  const grade = document.getElementById('reg-grade').value;
  const classSection = document.getElementById('reg-class').value;
  const email = document.getElementById('reg-email').value.trim().toLowerCase();
  const password = document.getElementById('reg-password').value;

  if (email === 'admin@gmail.com') {
    showAuthError('This email address is reserved.');
    return;
  }
  if ((state.users || []).some(u => u.email.toLowerCase() === email)) {
    showAuthError('An account with this email already exists. Please Sign In.');
    return;
  }

  const newUser = { name, indexNo, email, password, grade, classSection, photoDataUrl: '', isAdminDemo: false };
  state.users.push(newUser);
  state.currentUser = newUser;
  state.grade = grade;
  state.classSection = classSection;
  sessionAuthenticated = true;
  saveState();
  enterApp();
}

function openGoogleQuickModal() {
  document.getElementById('google-modal').classList.add('open');
}

function closeGoogleModal() {
  document.getElementById('google-modal').classList.remove('open');
}

function submitGoogleSignIn(e) {
  e.preventDefault();
  const name = document.getElementById('g-name').value.trim();
  const indexNo = document.getElementById('g-index').value.trim();
  const email = document.getElementById('g-email').value.trim().toLowerCase();
  const grade = document.getElementById('g-grade').value;
  const classSection = document.getElementById('g-class').value;

  let user = (state.users || []).find(u => u.email.toLowerCase() === email);
  if (!user) {
    user = { name, indexNo, email, password: '', grade, classSection, photoDataUrl: '', isAdminDemo: false };
    state.users.push(user);
  } else {
    user.name = name;
    user.indexNo = indexNo;
    user.grade = grade;
    user.classSection = classSection;
  }
  state.currentUser = user;
  state.grade = grade;
  state.classSection = classSection;
  sessionAuthenticated = true;
  closeGoogleModal();
  saveState();
  enterApp();
}

function launchQuickDemo() {
  localStorage.setItem(ADMIN_UNLOCK_KEY, 'true');
  state.currentUser = {
    name: 'Exhibition Presenter',
    indexNo: '24001',
    email: 'admin@gmail.com',
    password: 'admin12345',
    grade: state.grade || '10',
    classSection: state.classSection || 'F',
    photoDataUrl: '',
    isAdminDemo: true
  };
  sessionAuthenticated = true;
  saveState();
  enterApp();
}

function logoutUser() {
  state.currentUser = null;
  sessionAuthenticated = false;
  saveState();
  const authEl = document.getElementById('auth-screen');
  const shellEl = document.getElementById('app-shell');
  if (shellEl) {
    shellEl.classList.add('hidden');
    shellEl.style.display = 'none';
  }
  if (authEl) {
    authEl.classList.remove('hidden');
    authEl.style.display = 'flex';
  }
  refreshDemoButtonVisibility();
}

function enterApp() {
  const authEl = document.getElementById('auth-screen');
  const shellEl = document.getElementById('app-shell');
  if (authEl) {
    authEl.classList.add('hidden');
    authEl.style.display = 'none';
  }
  if (shellEl) {
    shellEl.classList.remove('hidden');
    shellEl.style.display = 'flex';
  }

  const isDemo = Boolean(state.currentUser && state.currentUser.isAdminDemo);
  document.getElementById('demo-mode-pill').classList.toggle('hidden', !isDemo);
  document.getElementById('exhibition-demo-bar').classList.toggle('hidden', !isDemo);
  document.getElementById('sidebar-grade-label').textContent = `Grade ${state.grade}-${state.classSection} · Edition 3.0`;

  applyCustomAppLogo();
  updateHeroGreetingAndClock();
  updateLangButtons();
  updateVoiceBtn();
  renderNotificationsBell();
  renderScannerPage();
}

function toggleMobileSidebar() {
  document.getElementById('left-sidebar').classList.toggle('open');
}

function resetFullDemo() {
  if (!confirm('Reset all scans, reports, and demo items to a clean Exhibition Demo state?')) return;
  state = seedFreshState(true);
  saveState();
  renderNotificationsBell();
  renderScannerPage();
  renderTimetable();
  renderCalendar();
  renderQRLibrary();
  renderLostFound();
  renderInsights();
  renderParentView();
  renderRemindersPage();
  renderTestingPage();
  renderStudentProfile();
}

function runDemoScenario(type) {
  const note = document.getElementById('demo-walkthrough-note');
  if (type === 'missCheck') {
    switchPage('scanner', document.querySelector('[data-page=scanner]'));
    const target = getEffectiveTarget();
    delete state.dateStatuses[target.isoDate];
    state.scannedCodes = ['MAT-EXBOOK', 'MAT-TB'];
    saveState();
    renderScannerPage();
    runFinalBagCheck();
    note.textContent = 'Step 1 Active: Left out Science & Sinhala books — AI caught misses, updated Miss Risk %, and logged to History Table.';
  } else if (type === 'lostAndFoundMatch') {
    const newFound = {
      id: 'lf' + Date.now(),
      type: 'FOUND',
      title: `Grade ${state.grade} Science Textbook (SCI-TB)`,
      grade: state.grade,
      classSection: state.classSection,
      location: `Science Lab Desk 2 (Grade ${state.grade}-${state.classSection})`,
      notes: 'Handed to Section Office — ready for owner verification',
      reportedBy: `Index #24512 (Grade ${state.grade}-${state.classSection})`,
      date: getIsoDate(0),
      status: 'OPEN'
    };
    state.lostFoundPosts.unshift(newFound);
    pushNotification(
      `🤝 Found Item Match (Grade ${state.grade}-${state.classSection})`,
      `${newFound.title} found at ${newFound.location}. Click to verify ownership.`,
      'lostfound'
    );
    saveState();
    switchPage('lostfound', document.querySelector('[data-page=lostfound]'));
    note.textContent = 'Step 2 Active: Found item posted for your Grade/Class — Notice the 🔔 Bell Icon updated automatically!';
  } else if (type === 'holidaySync') {
    const target = getEffectiveTarget();
    state.dateStatuses[target.isoDate] = 'HOLIDAY';
    saveState();
    switchPage('scanner', document.querySelector('[data-page=scanner]'));
    note.textContent = `Step 3 Active: Marked ${target.isoDate} as School Holiday — Scanner & Pack automatically synced and paused routine book alerts.`;
  } else if (type === 'timetableSwap') {
    const target = getEffectiveTarget();
    delete state.dateStatuses[target.isoDate];
    const list = state.timetable[target.dayName] || [];
    if (list.length > 0) {
      list[0] = { id: 'swap' + Date.now(), code: 'ICT-TB', subject: 'ICT (Substituted)', type: 'TB', weight: 360 };
    }
    saveState();
    switchPage('scanner', document.querySelector('[data-page=scanner]'));
    note.textContent = `Step 4 Active: Substituted first period on ${target.dayName} with ICT — Checklist & Bag Weight updated live.`;
  } else if (type === 'reset') {
    state = seedFreshState(true);
    saveState();
    renderNotificationsBell();
    switchPage('scanner', document.querySelector('[data-page=scanner]'));
    note.textContent = 'Demo reset to clean baseline.';
  }
}

// ==================== NAVIGATION ====================
let currentCalDate = new Date();
let selectedCalIso = getIsoDate(1);
let html5QrScanner = null;

function switchPage(pageId, btnEl) {
  document.getElementById('left-sidebar').classList.remove('open');
  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-tab, [data-page]').forEach(b => b.classList.remove('active'));
  document.getElementById('page-' + pageId).classList.add('active');
  if (btnEl) btnEl.classList.add('active');

  if (pageId === 'scanner') renderScannerPage();
  if (pageId === 'timetable') renderTimetable();
  if (pageId === 'calendar') renderCalendar();
  if (pageId === 'qrgen') renderQRLibrary();
  if (pageId === 'lostfound') renderLostFound();
  if (pageId === 'insights') renderInsights();
  if (pageId === 'parent') renderParentView();
  if (pageId === 'reminders') renderRemindersPage();
  if (pageId === 'testing') renderTestingPage();
  if (pageId === 'profile') renderStudentProfile();
}

function toggleOfflineSim() {
  state.offlineSim = !state.offlineSim;
  saveState();
  updateNetPill();
}

function updateNetPill() {
  const pill = document.getElementById('net-status-pill');
  if (state.offlineSim) {
    pill.textContent = state.lang === 'SI' ? '⚠ Offline මාදිලිය' : '⚠ Offline Mode (Local Storage)';
    pill.className = 'status-pill offline';
  } else {
    pill.textContent = state.lang === 'SI' ? '● සූදානම් (Online)' : '● Online Ready';
    pill.className = 'status-pill';
  }
}

function getEffectiveTarget() {
  const now = new Date();
  if (state.dayOverride !== 'AUTO' && state.dayOverride !== 'TODAY') {
    const targetIdx = DAYS.indexOf(state.dayOverride);
    const diff = (targetIdx - now.getDay() + 7) % 7;
    const d = new Date();
    d.setDate(now.getDate() + diff);
    return {
      dayName: state.dayOverride,
      isoDate: d.toISOString().split('T')[0],
      label: `Demo: ${state.dayOverride} (${DAY_SINHALA[state.dayOverride]})`
    };
  }

  const isToday = (state.dayOverride === 'TODAY' || state.packMode === 'TODAY');
  const offset = isToday ? 0 : 1;
  const d = new Date();
  d.setDate(now.getDate() + offset);
  let dayName = DAYS[d.getDay()];
  if (dayName === 'Saturday' || dayName === 'Sunday') {
    dayName = 'Monday';
  }
  return {
    dayName,
    isoDate: d.toISOString().split('T')[0],
    label: isToday
      ? `Today (Morning Check) — ${dayName} (${DAY_SINHALA[dayName]})`
      : `Tomorrow (Night Pack) — ${dayName} (${DAY_SINHALA[dayName]})`
  };
}

function setPackTarget(mode) {
  state.emergencyMode = false;
  state.packMode = mode;
  state.dayOverride = mode === 'TODAY' ? 'TODAY' : 'AUTO';
  document.getElementById('demo-day-override').value = state.dayOverride;
  document.getElementById('pill-tomorrow').classList.toggle('active', mode === 'TOMORROW');
  document.getElementById('pill-today').classList.toggle('active', mode === 'TODAY');
  document.getElementById('pill-emergency').classList.remove('active');
  saveState();
  renderScannerPage();
}

function toggleEmergencyMode() {
  state.emergencyMode = !state.emergencyMode;
  document.getElementById('pill-emergency').classList.toggle('active', state.emergencyMode);
  saveState();
  renderScannerPage();
}

function handleTargetDayChange() {
  state.emergencyMode = false;
  document.getElementById('pill-emergency').classList.remove('active');
  state.dayOverride = document.getElementById('demo-day-override').value;
  if (state.dayOverride === 'TODAY') state.packMode = 'TODAY';
  if (state.dayOverride === 'AUTO') state.packMode = 'TOMORROW';
  document.getElementById('pill-tomorrow').classList.toggle('active', state.packMode === 'TOMORROW');
  document.getElementById('pill-today').classList.toggle('active', state.packMode === 'TODAY');
  saveState();
  renderScannerPage();
}

function setLanguage(langCode) {
  state.lang = langCode;
  saveState();
  updateLangButtons();
  applyTranslations();
  updateHeroGreetingAndClock();
  if (state.currentUser) {
    renderScannerPage();
    renderTimetable();
    renderCalendar();
    renderQRLibrary();
    renderLostFound();
    renderInsights();
    renderParentView();
    renderStudentProfile();
  }
}

function updateLangButtons() {
  ['btn-lang', 'auth-btn'].forEach(prefix => {
    const siBtn = document.getElementById(`${prefix}-si`);
    const enBtn = document.getElementById(`${prefix}-en`);
    if (!siBtn || !enBtn) return;
    if (state.lang === 'SI') {
      siBtn.style.background = 'var(--primary-blue)';
      siBtn.style.color = '#fff';
      enBtn.style.background = 'transparent';
      enBtn.style.color = 'var(--text-muted)';
    } else {
      enBtn.style.background = 'var(--primary-blue)';
      enBtn.style.color = '#fff';
      siBtn.style.background = 'transparent';
      siBtn.style.color = 'var(--text-muted)';
    }
  });
}

function activateEmergencyFromNav() {
  switchPage('scanner', document.querySelector('[data-page=scanner]'));
  state.emergencyMode = true;
  document.getElementById('pill-emergency').classList.add('active');
  saveState();
  renderScannerPage();
}

function dismissCarryOver() {
  state.carryOverDismissed = true;
  saveState();
  renderScannerPage();
}

function clearTargetHolidayStatus() {
  const target = getEffectiveTarget();
  delete state.dateStatuses[target.isoDate];
  saveState();
  renderScannerPage();
  renderCalendar();
}

// ==================== PAGE 1: SCANNER & CHECKLIST ====================
function buildRequiredItems(target) {
  const dateStatus = (state.dateStatuses && state.dateStatuses[target.isoDate]) || 'ACTIVE';

  if (dateStatus === 'HOLIDAY' || dateStatus === 'ABSENT') {
    return {
      dateStatus,
      ttItems: [],
      memoItems: [],
      examItems: [],
      examList: [],
      essentialItems: [],
      all: []
    };
  }

  if (state.emergencyMode) {
    const emList = (state.emergencyItems || []).map((em, idx) => ({
      code: em.code || `EM-${idx + 1}`,
      id: em.id,
      label: em.label,
      category: 'EMERGENCY',
      type: 'ESSENTIAL',
      weight: em.weight || 150,
      dateNote: `🚨 Emergency Day (${target.isoDate}) — Pack into bag`
    }));
    return { dateStatus: 'ACTIVE', ttItems: [], memoItems: [], examItems: [], examList: [], all: emList };
  }

  const ttItems = (state.timetable[target.dayName] || []).map(item => ({
    code: item.code,
    label: `${item.subject} — ${formatBookTypeLabel(item.type)}`,
    category: 'TIMETABLE',
    type: item.type,
    weight: item.weight || 350,
    dateNote: `Scheduled for ${target.dayName} (${target.isoDate})`
  }));

  const memoItems = state.memos
    .filter(m => m.date === target.isoDate)
    .map(m => ({
      code: m.code,
      label: m.title,
      category: 'MEMO',
      type: 'MEMO',
      weight: m.weight || 250,
      dateNote: `📌 Teacher Memo Carry Date: ${m.date}`
    }));

  const examList = state.exams.filter(e => e.date === target.isoDate);
  const examItems = [];
  examList.forEach(ex => {
    (ex.items || []).forEach((it, idx) => {
      examItems.push({
        code: `EXAM-${ex.id}-${idx}`,
        label: `${it} (${ex.kind}: ${ex.subject})`,
        category: 'EXAM',
        type: 'EXAM',
        weight: 180,
        dateNote: `🚨 ${ex.kind} Date: ${ex.date} at ${ex.time}`
      });
    });
  });

  const alwaysEssentialItems = (state.emergencyItems || []).map((em, idx) => ({
    code: em.code || `EM-${idx + 1}`,
    id: em.id,
    label: em.label,
    category: 'EMERGENCY_ESSENTIAL',
    type: 'ESSENTIAL',
    weight: em.weight || 150,
    dateNote: `🚨 Essential / Emergency Check (${target.isoDate}) — Required in bag`
  }));

  return {
    dateStatus: 'ACTIVE',
    ttItems,
    memoItems,
    examItems,
    examList,
    essentialItems: alwaysEssentialItems,
    all: [...alwaysEssentialItems, ...memoItems, ...examItems, ...ttItems]
  };
}

function renderScannerPage() {
  applyTranslations();
  updateNetPill();
  const target = getEffectiveTarget();
  const req = buildRequiredItems(target);
  const isSi = state.lang === 'SI';

  const openLfCount = (state.lostFoundPosts || []).filter(p => p.status === 'OPEN').length;
  const heroLf = document.getElementById('hero-lf-count');
  if (heroLf) heroLf.textContent = `${openLfCount} Active Lost/Found Alerts`;

  const holBanner = document.getElementById('holiday-sync-banner');
  const dayStatusPill = document.getElementById('day-status-pill');
  const heroStatusChip = document.getElementById('hero-day-status-chip');

  if (req.dateStatus === 'HOLIDAY') {
    holBanner.style.display = 'flex';
    document.getElementById('holiday-sync-icon').textContent = '🏖️';
    document.getElementById('holiday-sync-title').textContent = isSi
      ? `🏖️ අද පාසල් නිවාඩු දිනයකි (${target.isoDate})`
      : `🏖️ SCHOOL HOLIDAY SYNCED (${target.isoDate})`;
    document.getElementById('holiday-sync-desc').textContent = isSi
      ? `අද පාසල් නිවාඩු දිනයක් බැවින් සාමාන්‍ය පාසල් පොත් බෑගයට දැමීම අවශ්‍ය නොවේ.`
      : `Today (${target.dayName}, ${target.isoDate}) is marked as a School Holiday. Routine subject packing alerts are paused.`;
    dayStatusPill.className = 'tag-pill memo';
    dayStatusPill.textContent = isSi ? '🏖️ අද පාසල් නිවාඩු' : '🏖️ School Holiday';
    if (heroStatusChip) heroStatusChip.textContent = isSi ? '🏖️ අද පාසල් නිවාඩු' : '🏖️ School Holiday';
  } else if (req.dateStatus === 'ABSENT') {
    holBanner.style.display = 'flex';
    document.getElementById('holiday-sync-icon').textContent = '🏠';
    document.getElementById('holiday-sync-title').textContent = isSi
      ? `🏠 අද සිසුවා පාසල් නොපැමිණේ / ABSENT (${target.isoDate})`
      : `🏠 STUDENT ABSENT SYNCED (${target.isoDate})`;
    document.getElementById('holiday-sync-desc').textContent = isSi
      ? `අද සිසුවා පාසල් නොපැමිණෙන බැවින් අනවශ්‍ය බෑග් මතක් කිරීම් නවතා ඇත.`
      : `Student is marked Absent for ${target.dayName} (${target.isoDate}). Routine packing alerts are paused.`;
    dayStatusPill.className = 'tag-pill exam';
    dayStatusPill.textContent = isSi ? '🏠 Absent (නොපැමිණේ)' : '🏠 Student Absent';
    if (heroStatusChip) heroStatusChip.textContent = isSi ? '🏠 Absent (නොපැමිණේ)' : '🏠 Student Absent';
  } else {
    holBanner.style.display = 'none';
    dayStatusPill.className = 'tag-pill emerald';
    dayStatusPill.textContent = isSi ? '✅ සක්‍රීය පාසල් දිනයක්' : '✅ Active School Day';
    if (heroStatusChip) heroStatusChip.textContent = isSi ? '✅ සක්‍රීය පාසල් දිනයක්' : '✅ Active School Day';
  }

  const todayIso = getIsoDate(0);
  const pastMemos = state.memos.filter(m => m.date < todayIso && !state.scannedCodes.includes(m.code));
  const coBanner = document.getElementById('carryover-banner');
  if (!state.carryOverDismissed && pastMemos.length > 0) {
    coBanner.style.display = 'flex';
    document.getElementById('carryover-text').textContent =
      `⚠️ Past Memo Check: Did you miss "${pastMemos[0].title}" scheduled for ${pastMemos[0].date}?`;
  } else {
    coBanner.style.display = 'none';
  }

  document.getElementById('class-badge').textContent = `Grade ${state.grade}-${state.classSection}`;
  if (state.emergencyMode) {
    document.getElementById('checklist-heading').textContent =
      isSi ? '🚨 හදිසි අත්‍යවශ්‍ය බෑග් ලැයිස්තුව' : '🚨 Emergency Quick Pack (Essentials Only)';
  } else if (isSi) {
    document.getElementById('checklist-heading').textContent =
      state.packMode === 'TOMORROW' ? 'හෙට දවසට බෑග් එක ලෑස්ති කිරීම' : 'අද දවසේ ගෙනියන්න ඕන පොත් ටික';
  } else {
    document.getElementById('checklist-heading').textContent =
      state.packMode === 'TOMORROW' ? 'Packing for Tomorrow' : 'Today’s Bag Check';
  }
  document.getElementById('target-date-sub').textContent = `${target.label} • ${target.isoDate}`;

  const banner = document.getElementById('pinned-alert-banner');
  const unresolvedMemos = req.memoItems.filter(m => !state.scannedCodes.includes(m.code));
  if (!state.emergencyMode && req.dateStatus === 'ACTIVE' && (unresolvedMemos.length > 0 || req.examList.length > 0)) {
    banner.style.display = 'flex';
    const parts = [];
    if (unresolvedMemos.length > 0) parts.push(`📌 ${unresolvedMemos.map(m => m.label).join(', ')}`);
    if (req.examList.length > 0) parts.push(`🚨 ${req.examList[0].kind} (${req.examList[0].time}): ${req.examList[0].subject}`);
    document.getElementById('pinned-banner-text').textContent = parts.join('  |  ');
    document.getElementById('pinned-banner-date').textContent = `📅 Carry Date: ${target.isoDate} (${target.dayName} / ${DAY_SINHALA[target.dayName]})`;
    document.getElementById('pinned-mark-btn').style.display = unresolvedMemos.length > 0 ? 'inline-flex' : 'none';
  } else {
    banner.style.display = 'none';
  }

  const examBox = document.getElementById('exam-mode-box');
  if (!state.emergencyMode && req.dateStatus === 'ACTIVE' && req.examList.length > 0) {
    examBox.style.display = 'block';
    examBox.querySelector('#exam-mode-details').textContent =
      req.examList.map(e => `${e.kind} — ${e.subject} (${e.time})`).join('; ');
    const conflictEl = document.getElementById('exam-conflict-note');
    const confBtn = document.getElementById('confirm-conflict-btn');
    if (req.ttItems.length > 0) {
      conflictEl.textContent = state.conflictConfirmed
        ? '✔ Confirmed: Both Exam/Practical items and regular timetable books are included.'
        : `⚠️ Schedule Overlap: Regular ${target.dayName} subjects (${req.ttItems.length}) are also scheduled. Confirm if carrying both.`;
      confBtn.style.display = state.conflictConfirmed ? 'none' : 'inline-flex';
    } else {
      conflictEl.textContent = '';
      confBtn.style.display = 'none';
    }
  } else {
    examBox.style.display = 'none';
  }

  const container = document.getElementById('checklist-container');
  container.innerHTML = '';

  if (req.dateStatus === 'HOLIDAY' || req.dateStatus === 'ABSENT') {
    container.innerHTML = `
      <div style="padding:22px; text-align:center; background:rgba(245,158,11,0.10); border:1px dashed rgba(245,158,11,0.45); border-radius:12px;">
        <div style="font-size:28px; margin-bottom:6px;">${req.dateStatus === 'HOLIDAY' ? '🏖️' : '🏠'}</div>
        <div style="font-weight:800; font-size:14px; color:#fcd34d;">
          ${isSi
            ? (req.dateStatus === 'HOLIDAY' ? 'අද පාසල් නිවාඩු දිනයකි!' : 'අද සිසුවා පාසල් නොපැමිණේ (Absent)!')
            : (req.dateStatus === 'HOLIDAY' ? 'School Holiday — No Books Required!' : 'Student Absent — Packing Paused!')}
        </div>
        <div style="font-size:12px; color:var(--text-muted); margin-top:4px;">
          ${isSi ? 'Smart Calendar හරහා සමමුහුර්ත කර ඇත.' : 'Synced automatically from Smart Calendar.'}
        </div>
      </div>
    `;
  } else if (req.all.length === 0) {
    container.innerHTML = `<div style="padding:20px; text-align:center; color:var(--text-muted);">No items scheduled for ${target.dayName}. Add subjects in Timetable or memos in Smart Calendar!</div>`;
  } else {
    req.all.forEach(item => {
      const isPacked = state.scannedCodes.includes(item.code);
      const isLostInNetwork = (state.lostFoundPosts || []).some(
        p => p.type === 'LOST' && p.status === 'OPEN' && p.title.toUpperCase().includes(item.code.toUpperCase())
      );
      const row = document.createElement('div');
      const isEmCat = (item.category === 'EMERGENCY' || item.category === 'EMERGENCY_ESSENTIAL');
      row.className = `check-item ${isPacked ? 'packed' : ''} ${isLostInNetwork ? 'lost-item-warn' : ''} ${item.category === 'MEMO' ? 'memo-item' : ''} ${item.category === 'EXAM' ? 'exam-item' : ''} ${isEmCat ? 'emergency-item' : ''}`;

      let tagHtml = `<span class="tag-pill ${item.type === 'WB' ? 'wb' : (item.type === 'EXBOOK' ? 'exbook' : '')}">${item.type}</span>`;
      if (item.category === 'MEMO') tagHtml = `<span class="tag-pill memo">TEACHER MEMO</span>`;
      if (item.category === 'EXAM') tagHtml = `<span class="tag-pill exam">EXAM / PRAC</span>`;
      if (isEmCat) tagHtml = `<span class="tag-pill exam">ESSENTIAL</span>`;
      if (isLostInNetwork) tagHtml = `<span class="tag-pill exam">LOST IN NETWORK</span>`;

      row.innerHTML = `
        <div class="check-left">
          <div class="status-icon">${isPacked ? '✓' : (isLostInNetwork ? '!' : '•')}</div>
          <div>
            <div style="font-size:13px; font-weight:700; word-break:break-word;">${item.label}</div>
            <div style="font-size:11px; color:var(--text-muted);">
              <span style="font-family:monospace;">Code: ${item.code}</span> • Approx. size: ~${item.weight}g
            </div>
            <div style="font-size:11px; color:${isLostInNetwork ? '#fca5a5' : (item.category === 'MEMO' ? '#fcd34d' : (isEmCat ? '#fda4af' : '#93c5fd'))}; font-weight:600; margin-top:2px;">
              ${isLostInNetwork ? '🔍 Reported Missing in School Lost & Found Network' : item.dateNote}
            </div>
          </div>
        </div>
        <div style="display:flex; align-items:center; gap:8px;">
          ${tagHtml}
          <button class="btn btn-sm btn-ghost" onclick="toggleManualCheck('${item.code}')">${isPacked ? 'Undo' : 'Mark'}</button>
        </div>
      `;
      container.appendChild(row);
    });
  }

  const emTopBanner = document.getElementById('emergency-active-banner');
  const navEmBtn = document.getElementById('nav-emergency-btn');
  if (state.emergencyMode) {
    emTopBanner.style.display = 'flex';
    navEmBtn.style.background = 'linear-gradient(135deg, #dc2626, #991b1b)';
    navEmBtn.style.color = '#fff';
  } else {
    emTopBanner.style.display = 'none';
    navEmBtn.style.background = 'rgba(220,38,38,0.16)';
    navEmBtn.style.color = '#fca5a5';
  }

  const emEditorBox = document.getElementById('emergency-editor-box');
  if (state.emergencyMode) {
    emEditorBox.style.display = 'block';
    const emListEl = document.getElementById('emergency-edit-list');
    emListEl.innerHTML = '';
    (state.emergencyItems || []).forEach(em => {
      const r = document.createElement('div');
      r.className = 'tt-item';
      r.style.marginBottom = '0';
      r.innerHTML = `
        <span style="font-size:12px; font-weight:600;">• ${em.label} <span style="font-size:10.5px; color:var(--text-dim); font-family:monospace;">(${em.code})</span></span>
        <button class="btn btn-sm btn-ghost" onclick="editEmergencyItem('${em.id}')">✎ Edit</button>
      `;
      emListEl.appendChild(r);
    });
  } else {
    emEditorBox.style.display = 'none';
  }

  const packedCount = req.all.filter(i => state.scannedCodes.includes(i.code)).length;
  const totalCount = req.all.length;
  const pct = totalCount === 0 ? (req.dateStatus !== 'ACTIVE' ? 100 : 0) : Math.round((packedCount / totalCount) * 100);
  const fillEl = document.getElementById('progress-fill');
  fillEl.style.width = pct + '%';

  const totalGrams = req.all
    .filter(i => state.scannedCodes.includes(i.code))
    .reduce((sum, i) => sum + (i.weight || 0), 0);
  const kg = totalGrams / 1000;
  fillEl.classList.toggle('heavy', kg >= 2.2);

  document.getElementById('progress-label').textContent = `${packedCount} / ${totalCount} Required Items Packed (${pct}%)`;
  document.getElementById('weight-label').textContent = `Est. Packed Weight: ${kg.toFixed(2)} kg`;
  document.getElementById('weight-warning-note').style.display = kg >= 2.2 ? 'block' : 'none';

  const extraBox = document.getElementById('extra-items-box');
  if (state.extraScanned.length > 0) {
    extraBox.style.display = 'block';
    document.getElementById('extra-items-list').innerHTML = state.extraScanned
      .map(c => `• <b>${c}</b> is NOT needed on ${target.dayName} (${target.isoDate}) — packing extra items adds unnecessary bag weight!`)
      .join('<br>');
  } else {
    extraBox.style.display = 'none';
  }

  const chipsWrap = document.getElementById('quick-scan-chips');
  chipsWrap.innerHTML = '';
  const demoCodes = [...req.all.map(i => ({ code: i.code })), { code: 'EXTRA-BOOK' }];
  demoCodes.forEach(dc => {
    const b = document.createElement('button');
    b.className = 'chip-btn';
    b.textContent = `Scan: ${dc.code}`;
    b.onclick = () => processScannedCode(dc.code);
    chipsWrap.appendChild(b);
  });
}

function processScannedCode(rawCode) {
  const t0 = performance.now();
  const cleaned = (rawCode || '').trim();
  if (!cleaned) return;
  const code = cleaned.toUpperCase();
  state.stats.scanAttempts = (state.stats.scanAttempts || 0) + 1;

  const target = getEffectiveTarget();
  const req = buildRequiredItems(target);
  let matched = req.all.find(i => i.code.toUpperCase() === code);
  if (!matched && cleaned.length >= 3) {
    matched = req.all.find(i => i.label.toLowerCase().includes(cleaned.toLowerCase()));
  }

  const fb = document.getElementById('scan-feedback-box');
  const fbText = document.getElementById('scan-feedback-text');

  if (matched) {
    state.stats.scanSuccesses = (state.stats.scanSuccesses || 0) + 1;
    if (state.scannedCodes.includes(matched.code)) {
      fb.className = 'scan-feedback warning';
      fbText.textContent = `⚠️ Duplicate Scan: "${matched.label}" is already marked as packed!`;
    } else {
      state.scannedCodes.push(matched.code);
      fb.className = 'scan-feedback success';
      let msg = `✔ Verified & Packed: ${matched.label} (${matched.dateNote})`;
      if (matched.type === 'TB') {
        const prefix = matched.code.split('-')[0];
        const wbPair = req.all.find(i => i.code.startsWith(prefix) && i.type === 'WB' && !state.scannedCodes.includes(i.code));
        if (wbPair) msg += ` — 💡 Pair Tip: Check if ${wbPair.label} is also needed!`;
      }
      fbText.textContent = msg;
    }
  } else {
    if (!state.extraScanned.includes(code)) {
      state.extraScanned.push(code);
      state.stats.weightSavedGrams += 350;
    }
    fb.className = 'scan-feedback warning';
    fbText.textContent = `💡 Unneeded Item (${code}): Not required for ${target.dayName} (${target.isoDate}). Leaving it out avoids extra bag weight!`;
  }

  state.stats.lastResponseMs = Math.max(4, Math.round(performance.now() - t0));
  saveState();
  renderScannerPage();
}

function askBagAssistant() {
  const q = (document.getElementById('ai-ask-input').value || '').toLowerCase();
  const target = getEffectiveTarget();
  const req = buildRequiredItems(target);
  const ansEl = document.getElementById('ai-ask-answer');

  if (req.dateStatus !== 'ACTIVE') {
    ansEl.innerHTML = `<b>${target.isoDate}</b> is marked as <b>${req.dateStatus}</b> in Smart Calendar — no school books are required.`;
    return;
  }

  const missing = req.all.filter(i => !state.scannedCodes.includes(i.code));
  const memos = req.memoItems;

  let reply = `For <b>${target.dayName} (${target.isoDate})</b>: ${req.all.length - missing.length}/${req.all.length} items packed. `;
  if (memos.length > 0) reply += `Teacher Memo: <b>${memos.map(m => m.title).join(', ')}</b>. `;
  if (missing.length > 0) {
    reply += `Still missing: <b>${missing.map(m => m.label).join(', ')}</b>.`;
  } else {
    reply += `Everything required is packed!`;
  }
  if (q.includes('weight') || q.includes('heavy') || q.includes('බර')) {
    reply += ` (Book weights are estimated from standard book sizes — e.g. ~200g–500g — to help spot extra books.)`;
  }
  ansEl.innerHTML = reply;
}

function addEmergencyItem() {
  const inp = document.getElementById('new-em-label-input');
  const label = (inp.value || '').trim();
  if (!label) return alert('Enter an emergency essential item!');
  const code = 'EM-' + label.replace(/[^a-zA-Z0-9]/g, '').slice(0, 5).toUpperCase() + Math.floor(Math.random()*90+10);
  state.emergencyItems.push({ id: 'em' + Date.now(), code, label, weight: 150 });
  inp.value = '';
  saveState();
  renderScannerPage();
}

function editEmergencyItem(id) {
  const item = (state.emergencyItems || []).find(e => e.id === id);
  if (!item) return;
  const updated = prompt('Edit emergency item name:', item.label);
  if (updated && updated.trim()) {
    item.label = updated.trim();
    saveState();
    renderScannerPage();
  }
}

function toggleManualCheck(code) {
  if (state.scannedCodes.includes(code)) {
    state.scannedCodes = state.scannedCodes.filter(c => c !== code);
  } else {
    state.scannedCodes.push(code);
  }
  saveState();
  renderScannerPage();
}

function manualCodeSubmit() {
  const inp = document.getElementById('manual-code-input');
  processScannedCode(inp.value);
  inp.value = '';
}

function resetCurrentScans() {
  state.scannedCodes = [];
  state.extraScanned = [];
  document.getElementById('scan-feedback-box').className = 'scan-feedback';
  document.getElementById('scan-feedback-text').textContent = 'Scans reset. Ready for fresh check.';
  saveState();
  renderScannerPage();
}

// ==================== VOICE & FINAL BAG CHECK + HISTORY LOG ====================
let cachedVoices = [];
if ('speechSynthesis' in window) {
  cachedVoices = window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoices = window.speechSynthesis.getVoices();
  };
}

function toggleVoiceFeedback() {
  state.voiceEnabled = state.voiceEnabled === false ? true : false;
  saveState();
  updateVoiceBtn();
  if (state.voiceEnabled) {
    speakText(
      state.lang === 'SI' ? 'හඬ සහායකය සක්‍රීයයි.' : 'Voice assistant enabled.',
      state.lang === 'SI' ? 'Handa sahaayakaya sakreeyai.' : 'Voice assistant enabled.'
    );
  }
}

function updateVoiceBtn() {
  const btn = document.getElementById('voice-toggle-btn');
  if (!btn) return;
  const on = state.voiceEnabled !== false;
  btn.textContent = on
    ? (state.lang === 'SI' ? '🔊 හඬ: ON' : '🔊 Voice: ON')
    : (state.lang === 'SI' ? '🔇 හඬ: OFF' : '🔇 Voice: OFF');
}

function playToneChime(success = true) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(success ? 660 : 330, ctx.currentTime);
    if (success) osc.frequency.setValueAtTime(880, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.28);
  } catch (e) {}
}

function speakText(sinhalaOrEnText, phoneticFallbackText = '') {
  if (state.voiceEnabled === false) return;
  const isSi = state.lang === 'SI';
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      const voices = cachedVoices.length ? cachedVoices : window.speechSynthesis.getVoices();
      const siVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('si'));
      const pleasantEnVoice =
        voices.find(v => /female|samantha|google uk english female|google us english|zira|aria/i.test(v.name)) ||
        voices.find(v => v.lang && v.lang.toLowerCase().startsWith('en'));

      const utter = new SpeechSynthesisUtterance();
      if (isSi && siVoice) {
        utter.text = sinhalaOrEnText;
        utter.voice = siVoice;
        utter.lang = siVoice.lang || 'si-LK';
        utter.rate = 0.94;
        window.speechSynthesis.speak(utter);
        return;
      }
      if (!isSi) {
        utter.text = sinhalaOrEnText;
        if (pleasantEnVoice) utter.voice = pleasantEnVoice;
        utter.lang = 'en-US';
        utter.rate = 0.96;
        window.speechSynthesis.speak(utter);
        return;
      }

      const playPhoneticFallback = () => {
        const fbUtter = new SpeechSynthesisUtterance(phoneticFallbackText || sinhalaOrEnText);
        if (pleasantEnVoice) fbUtter.voice = pleasantEnVoice;
        fbUtter.lang = 'en-IN';
        fbUtter.rate = 0.92;
        window.speechSynthesis.speak(fbUtter);
      };

      try {
        const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=si&q=${encodeURIComponent(sinhalaOrEnText.slice(0, 180))}`;
        const audio = new Audio(ttsUrl);
        audio.onerror = playPhoneticFallback;
        const p = audio.play();
        if (p && typeof p.catch === 'function') p.catch(playPhoneticFallback);
      } catch (err) {
        playPhoneticFallback();
      }
    } catch (e) {}
  }
}

const DAY_PHONETIC = {
  Monday: 'Sandudaa', Tuesday: 'Angaharuwaadaa', Wednesday: 'Badaadaa',
  Thursday: 'Brahaspathindaa', Friday: 'Sikuraadaa', Saturday: 'Senasuraadaa', Sunday: 'Iridaa'
};

function speakBagSummary() {
  const target = getEffectiveTarget();
  const req = buildRequiredItems(target);
  const missing = req.all.filter(i => !state.scannedCodes.includes(i.code));
  if (state.lang === 'SI') {
    if (missing.length === 0) {
      speakText(
        `සුභ පැතුම්! ${DAY_SINHALA[target.dayName]} දිනයට අවශ්‍ය සියලුම භාණ්ඩ ${req.all.length} බෑගයට දමා අවසන්.`,
        `Subha pathum! ${DAY_PHONETIC[target.dayName]} dinayata awashya siyaluma bhaanda ${req.all.length} baagayata damaa awasan.`
      );
    } else {
      const names = missing.map(m => m.label.split('—')[0].trim()).join(', ');
      speakText(
        `අවධානයයි! ${DAY_SINHALA[target.dayName]} දිනයට තවම භාණ්ඩ ${missing.length}ක් අමතක වී ඇත. ඒවා නම්: ${names}.`,
        `Awadhaanayai! ${DAY_PHONETIC[target.dayName]} dinayata thawama bhaanda ${missing.length}k amathaka wee atha: ${names}.`
      );
    }
  } else {
    if (missing.length === 0) {
      speakText(`Great job! All ${req.all.length} required items for ${target.dayName} are packed and ready.`);
    } else {
      const names = missing.map(m => m.label.split('—')[0].trim()).join(', ');
      speakText(`Attention! You still have ${missing.length} missing items for ${target.dayName}: ${names}. Please pack them now.`);
    }
  }
}

function runFinalBagCheck() {
  const target = getEffectiveTarget();
  const req = buildRequiredItems(target);
  const isSi = state.lang === 'SI';
  const titleEl = document.getElementById('modal-title');
  const bodyEl = document.getElementById('modal-body');

  if (req.dateStatus === 'HOLIDAY' || req.dateStatus === 'ABSENT') {
    playToneChime(true);
    titleEl.innerHTML = req.dateStatus === 'HOLIDAY'
      ? (isSi ? '🏖️ අද පාසල් නිවාඩු දිනයකි' : '🏖️ School Holiday Synced')
      : (isSi ? '🏠 සිසුවා පාසල් නොපැමිණේ (Absent)' : '🏠 Student Absent Synced');
    bodyEl.innerHTML = `
      <div style="background:rgba(245,158,11,0.16); border:1px solid rgba(245,158,11,0.45); padding:12px; border-radius:10px; color:#fcd34d;">
        ${isSi
          ? `${target.isoDate} දිනය Smart Calendar හි <b>${req.dateStatus}</b> ලෙස සටහන් කර ඇති බැවින් අද පොත් බෑගය සූදානම් කිරීම අවශ්‍ය නොවේ.`
          : `<b>${target.isoDate}</b> is synced as <b>${req.dateStatus}</b> in Smart Calendar — no school bag items are required.`}
      </div>
    `;
    document.getElementById('final-check-modal').classList.add('open');
    return;
  }

  const missing = req.all.filter(i => !state.scannedCodes.includes(i.code));
  const missingCritical = missing.filter(i => i.category === 'MEMO' || i.category === 'EXAM' || i.category === 'EMERGENCY' || i.category === 'EMERGENCY_ESSENTIAL');

  state.stats.checksCompleted += 1;
  if (missing.length === 0) {
    state.stats.streakDays = (state.stats.streakDays || 0) + 1;
  } else {
    missing.forEach(m => {
      state.stats.missedCounts[m.label] = (state.stats.missedCounts[m.label] || 0) + 1;
    });
  }

  const now = new Date();
  const stamp = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ', ' +
                now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  state.stats.checkHistory.unshift({
    datetime: stamp,
    dayName: target.dayName,
    packedCount: req.all.length - missing.length,
    totalCount: req.all.length,
    missedLabels: missing.map(m => m.label.split('—')[0].trim()),
    passed: missing.length === 0
  });
  if (state.stats.checkHistory.length > 25) state.stats.checkHistory.pop();

  saveState();
  updateAiAssistantLiveSummary(target, req, missing);
  renderInsights();

  if (missing.length === 0) {
    playToneChime(true);
    const voiceMsg = isSi
      ? `සුභ පැතුම්! ${DAY_SINHALA[target.dayName]} දිනයට අවශ්‍ය සියලුම පොත් සහ උපකරණ බෑගයට දමා අවසන්. ඔබ පාසලට යාමට සූදානම්!`
      : `Great job! All ${req.all.length} required items for ${target.dayName} are packed and verified.`;
    const phoneticReady = `Subha pathum! ${DAY_PHONETIC[target.dayName]} dinayata awashya siyaluma poth saha upakarana baagayata damaa awasan. Oba paasalata yaamata soodaanam!`;
    speakText(voiceMsg, phoneticReady);

    titleEl.innerHTML = isSi ? '🎉 බෑගය සම්පූර්ණයෙන්ම සූදානම්!' : '🎉 Bag Ready for School!';
    bodyEl.innerHTML = `
      <div style="background:rgba(16,185,129,0.14); border:1px solid rgba(16,185,129,0.4); padding:10px 12px; border-radius:10px; margin-bottom:10px; color:#6ee7b7; font-weight:600;">
        🔊 ${voiceMsg}
      </div>
      <p style="color:var(--text-muted);">${isSi ? 'අඛණ්ඩ සූදානම් දින ගණන (Streak):' : 'Current Packing Streak:'} <b>${state.stats.streakDays} ${isSi ? 'දින' : 'Days'}</b></p>
    `;
  } else {
    playToneChime(false);
    const missingNames = missing.map(m => m.label.split('—')[0].trim()).join(', ');
    const voiceMsg = isSi
      ? `අවධානයයි! තවම භාණ්ඩ ${missing.length}ක් බෑගයට දමා නැත. ${missingNames}. කරුණාකර දැන්ම බෑගයට දමා ගන්න!`
      : `Attention! ${missing.length} items are still missing from your bag: ${missingNames}. Please pack them now!`;
    const phoneticMiss = `Awadhaanayai! Thawama bhaanda ${missing.length}k baagayata damaa natha. ${missingNames}. Karunaakara danma baagayata damaa ganna!`;
    speakText(voiceMsg, phoneticMiss);

    titleEl.innerHTML = isSi ? '⚠️ අමතක වූ භාණ්ඩ හමුවිය!' : '⚠️ Missing Items Found!';
    let html = `
      <div style="background:rgba(37,99,235,0.16); border:1px solid rgba(59,130,246,0.45); padding:9px 12px; border-radius:10px; margin-bottom:10px; color:#bfdbfe; font-size:12.5px;">
        🔊 <b>${isSi ? 'හඬ පණිවිඩය:' : 'Voice Alert:'}</b> ${voiceMsg}
      </div>
    `;
    if (missingCritical.length > 0) {
      html += `<div style="background:rgba(239,68,68,0.18); border:1px solid #ef4444; padding:10px; border-radius:10px; margin-bottom:10px; color:#fca5a5;">
        <b>🚨 ${isSi ? 'අත්‍යවශ්‍ය / විශේෂ භාණ්ඩ තවම දමා නැත:' : 'PRIORITY / EMERGENCY ITEMS NOT PACKED YET:'}</b><br>
        ${missingCritical.map(m => `• <b>${m.label}</b> (${m.dateNote})`).join('<br>')}
      </div>`;
    }
    html += `<p style="margin-bottom:6px;">${isSi ? `බෑගයේ අඩු භාණ්ඩ (${missing.length}):` : `Items still missing from your bag (${missing.length}):`}</p><ul style="padding-left:18px; color:#fcd34d;">`;
    missing.forEach(m => {
      html += `<li><b>${m.label}</b> <span style="font-size:11px; color:var(--text-muted);">(${m.dateNote})</span></li>`;
    });
    html += `</ul>`;
    bodyEl.innerHTML = html;
  }

  document.getElementById('final-check-modal').classList.add('open');
}

function markPinnedMemoPacked() {
  const target = getEffectiveTarget();
  const req = buildRequiredItems(target);
  const unresolved = req.memoItems.filter(m => !state.scannedCodes.includes(m.code));
  unresolved.forEach(m => {
    if (!state.scannedCodes.includes(m.code)) state.scannedCodes.push(m.code);
  });
  const fb = document.getElementById('scan-feedback-box');
  const fbText = document.getElementById('scan-feedback-text');
  fb.className = 'scan-feedback success';
  fbText.textContent = `✅ Marked Packed for ${target.isoDate}: ${unresolved.map(m => m.label).join(', ')}`;
  saveState();
  renderScannerPage();
}

function closeModal() {
  document.getElementById('final-check-modal').classList.remove('open');
}

async function startScanner() {
  const fb = document.getElementById('scan-feedback-box');
  const fbText = document.getElementById('scan-feedback-text');
  document.getElementById('scanner-placeholder').style.display = 'none';
  document.getElementById('start-cam-btn').style.display = 'none';
  document.getElementById('stop-cam-btn').style.display = 'inline-flex';

  // Ensure any previous scanner instance is cleanly stopped first
  if (html5QrScanner) {
    try { await html5QrScanner.stop(); } catch (e) {}
    try { await html5QrScanner.clear(); } catch (e) {}
    html5QrScanner = null;
  }

  const isLocalFile = window.location.protocol === 'file:';
  fb.className = 'scan-feedback';
  fbText.textContent = '📷 Requesting camera permission...';

  try {
    if (typeof Html5Qrcode === 'undefined') {
      throw new Error('QR library not loaded');
    }

    html5QrScanner = new Html5Qrcode('qr-reader');
    const cameras = await Html5Qrcode.getCameras().catch(() => []);
    const cameraTarget = (cameras && cameras.length > 0)
      ? (cameras.find(c => /back|rear|environment/i.test(c.label)) || cameras[0]).id
      : { facingMode: 'environment' };

    await html5QrScanner.start(
      cameraTarget,
      { fps: 12, qrbox: { width: 210, height: 210 } },
      (decodedText) => processScannedCode(decodedText),
      () => {}
    );

    fb.className = 'scan-feedback success';
    fbText.textContent = '📷 Camera active! Hold a QR sticker in front of the scanner box.';
  } catch (err) {
    fb.className = 'scan-feedback warning';
    fbText.textContent = isLocalFile
      ? 'Live camera needs localhost (Live Server) or HTTPS. Tap any Quick Demo Scan button or enter a QR code below — all bag & AI features work live!'
      : 'Camera permission not granted or no camera found. Use Quick Demo Scan or Manual QR code input below!';
    stopScanner();
  }
}

function stopScanner() {
  if (html5QrScanner) {
    const inst = html5QrScanner;
    html5QrScanner = null;
    inst.stop().then(() => inst.clear().catch(() => {})).catch(() => {});
  }
  document.getElementById('scanner-placeholder').style.display = 'block';
  document.getElementById('start-cam-btn').style.display = 'inline-flex';
  document.getElementById('stop-cam-btn').style.display = 'none';
}

// ==================== PAGE 2: CLASS TIMETABLE ====================
function renderTimetable() {
  const grid = document.getElementById('timetable-grid');
  grid.innerHTML = '';

  SCHOOL_DAYS.forEach(day => {
    const items = state.timetable[day] || [];
    const card = document.createElement('div');
    card.className = 'day-card';
    card.innerHTML = `
      <div class="day-card-header">
        <span>${day} <span style="font-size:11px; color:var(--text-muted);">(${DAY_SINHALA[day]})</span></span>
        <span class="tag-pill">${items.length}</span>
      </div>
      <div id="tt-list-${day}"></div>
    `;
    grid.appendChild(card);

    const listEl = card.querySelector(`#tt-list-${day}`);
    items.forEach(item => {
      const row = document.createElement('div');
      row.className = 'tt-item';
      row.innerHTML = `
        <div>
          <div style="font-weight:600;">${item.subject}</div>
          <div style="margin-top:3px;"><span class="tag-pill ${item.type === 'WB' ? 'wb' : (item.type === 'EXBOOK' ? 'exbook' : '')}">${formatBookTypeLabel(item.type)}</span></div>
          <div style="font-size:10.5px; color:var(--text-dim); font-family:monospace; margin-top:2px;">${item.code} • ~${item.weight}g</div>
        </div>
        <div class="tt-actions">
          <button class="icon-btn" title="Edit Subject" onclick="editTimetableEntry('${day}', '${item.id}')">✎</button>
          <button class="icon-btn del" title="Delete Subject" onclick="deleteTimetableEntry('${day}', '${item.id}')">×</button>
        </div>
      `;
      listEl.appendChild(row);
    });
  });
}

function makeCode(subject, type) {
  const prefix = subject.replace(/[^a-zA-Z0-9]/g, '').slice(0, 3).toUpperCase() || 'SUB';
  return `${prefix}-${type}`;
}

function addTimetableEntry() {
  const day = document.getElementById('tt-day-select').value;
  const subject = document.getElementById('tt-subject-input').value.trim();
  const typeChoice = document.getElementById('tt-type-select').value;
  const weight = parseInt(document.getElementById('tt-weight-select').value, 10) || 350;

  if (!subject) return alert('Please enter a subject name!');

  if (typeChoice === 'TB+WB') {
    state.timetable[day].push({ id: 'id' + Date.now() + 'a', code: makeCode(subject, 'TB'), subject, type: 'TB', weight });
    state.timetable[day].push({ id: 'id' + Date.now() + 'b', code: makeCode(subject, 'WB'), subject, type: 'WB', weight: 280 });
  } else {
    state.timetable[day].push({ id: 'id' + Date.now(), code: makeCode(subject, typeChoice), subject, type: typeChoice, weight });
  }

  document.getElementById('tt-subject-input').value = '';
  saveState();
  renderTimetable();
  renderScannerPage();
}

function editTimetableEntry(day, id) {
  const item = state.timetable[day].find(i => i.id === id);
  if (!item) return;
  const newSubject = prompt('Edit Subject Name:', item.subject);
  if (newSubject && newSubject.trim()) {
    item.subject = newSubject.trim();
    item.code = makeCode(item.subject, item.type);
    saveState();
    renderTimetable();
    renderScannerPage();
  }
}

function deleteTimetableEntry(day, id) {
  state.timetable[day] = state.timetable[day].filter(i => i.id !== id);
  saveState();
  renderTimetable();
  renderScannerPage();
}

function loadSampleTimetable() {
  state.timetable = structuredClone(DEFAULT_STATE.timetable);
  saveState();
  renderTimetable();
  renderScannerPage();
}

// ==================== PAGE 3: SMART CALENDAR + HOLIDAY/ABSENT SYNC + GOOGLE CALENDAR ====================
function renderCalendar() {
  const year = currentCalDate.getFullYear();
  const month = currentCalDate.getMonth();
  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  document.getElementById('cal-month-label').textContent = `${monthNames[month]} ${year}`;

  const wdEl = document.getElementById('cal-weekdays');
  wdEl.innerHTML = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(w => `<div class="cal-weekday">${w}</div>`).join('');

  const daysGrid = document.getElementById('cal-days-grid');
  daysGrid.innerHTML = '';

  const jsFirstDay = new Date(year, month, 1).getDay();
  const firstDay = (jsFirstDay + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  for (let i = 0; i < firstDay; i++) {
    daysGrid.innerHTML += `<div class="cal-day empty"></div>`;
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const hasMemo = state.memos.some(m => m.date === iso);
    const hasExam = state.exams.some(e => e.date === iso);
    const daySt = (state.dateStatuses && state.dateStatuses[iso]) || 'ACTIVE';
    const isHol = daySt === 'HOLIDAY' || daySt === 'ABSENT';

    const cell = document.createElement('div');
    cell.className = `cal-day ${iso === selectedCalIso ? 'selected' : ''} ${isHol ? 'holiday-day' : ''}`;
    cell.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span style="font-size:12.5px; font-weight:700;">${d}</span>
        ${isHol ? `<span style="font-size:10px;">${daySt === 'HOLIDAY' ? '🏖️' : '🏠'}</span>` : ''}
      </div>
      <div class="cal-dots">
        ${hasMemo ? '<span class="dot-memo" title="Teacher Memo"></span>' : ''}
        ${hasExam ? '<span class="dot-exam" title="Exam / Practical"></span>' : ''}
        ${isHol ? `<span class="dot-hol" title="${daySt}"></span>` : ''}
      </div>
    `;
    cell.onclick = () => {
      selectedCalIso = iso;
      renderCalendar();
    };
    daysGrid.appendChild(cell);
  }

  const curStatus = (state.dateStatuses && state.dateStatuses[selectedCalIso]) || 'ACTIVE';
  document.getElementById('cal-day-status-select').value = curStatus;

  renderSelectedDateDetails();
  renderAllUpcomingEvents();
}

function saveCalendarDayStatus() {
  const val = document.getElementById('cal-day-status-select').value;
  if (val === 'ACTIVE') {
    delete state.dateStatuses[selectedCalIso];
  } else {
    state.dateStatuses[selectedCalIso] = val;
  }
  saveState();
  renderCalendar();
  renderScannerPage();

  const toast = document.getElementById('cal-sync-toast');
  if (toast) {
    toast.classList.remove('hidden');
    toast.textContent = `✅ Synced ${selectedCalIso} as ${val}!`;
    setTimeout(() => toast.classList.add('hidden'), 3200);
  }
}

function openSelectedDateInGoogleCalendar() {
  const cleanDate = selectedCalIso.replace(/-/g, '');
  const dObj = new Date(selectedCalIso + 'T00:00:00');
  dObj.setDate(dObj.getDate() + 1);
  const nextDate = dObj.toISOString().split('T')[0].replace(/-/g, '');

  const dayStatus = (state.dateStatuses && state.dateStatuses[selectedCalIso]) || 'ACTIVE';
  const dayMemos = state.memos.filter(m => m.date === selectedCalIso);
  const dayExams = state.exams.filter(e => e.date === selectedCalIso);

  let title = `BagCheck AI (${state.grade}-${state.classSection})`;
  let details = `School Bag Readiness & Schedule for ${selectedCalIso}`;
  if (dayStatus === 'HOLIDAY') {
    title = `School Holiday — BagCheck AI`;
    details = `Marked as School Holiday in BagCheck AI.`;
  } else if (dayStatus === 'ABSENT') {
    title = `Student Absent — BagCheck AI`;
    details = `Marked as Student Absent in BagCheck AI.`;
  } else if (dayExams.length > 0) {
    title = `${dayExams[0].kind}: ${dayExams[0].subject}`;
    details = `Required items: ${(dayExams[0].items || []).join(', ')}`;
  } else if (dayMemos.length > 0) {
    title = `Teacher Memo: ${dayMemos[0].title}`;
  }

  const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${cleanDate}/${nextDate}&details=${encodeURIComponent(details)}`;
  window.open(gcalUrl, '_blank');
}

function changeMonth(delta) {
  currentCalDate.setMonth(currentCalDate.getMonth() + delta);
  // Automatically move selectedCalIso to the 1st of the newly viewed month so Holiday Sync applies to the visible month!
  const y = currentCalDate.getFullYear();
  const m = String(currentCalDate.getMonth() + 1).padStart(2, '0');
  selectedCalIso = `${y}-${m}-01`;
  renderCalendar();
}

function renderSelectedDateDetails() {
  document.getElementById('selected-date-display').textContent = selectedCalIso;
  const wrap = document.getElementById('selected-date-events');
  const dayMemos = state.memos.filter(m => m.date === selectedCalIso);
  const dayExams = state.exams.filter(e => e.date === selectedCalIso);
  const daySt = (state.dateStatuses && state.dateStatuses[selectedCalIso]) || 'ACTIVE';

  if (daySt === 'ACTIVE' && dayMemos.length === 0 && dayExams.length === 0) {
    wrap.innerHTML = `<div style="font-size:12.5px; color:var(--text-dim);">Normal school day on <b>${selectedCalIso}</b>. Add a Holiday/Absent status, Teacher Memo, or Exam below!</div>`;
    return;
  }

  wrap.innerHTML = '';
  if (daySt !== 'ACTIVE') {
    wrap.innerHTML += `
      <div class="tt-item" style="border-left:3px solid #38bdf8; background:rgba(56,189,248,0.12);">
        <div>
          <div style="font-weight:700; color:#7dd3fc;">${daySt === 'HOLIDAY' ? '🏖️ School Holiday Synced' : '🏠 Student Absent Synced'} (${selectedCalIso})</div>
          <div style="font-size:11px; color:var(--text-muted);">Scanner &amp; Pack automatically pauses routine school book alerts for this date.</div>
        </div>
      </div>
    `;
  }

  dayMemos.forEach(m => {
    wrap.innerHTML += `
      <div class="tt-item" style="border-left:3px solid var(--accent-amber); background:rgba(245,158,11,0.1);">
        <div>
          <div style="font-weight:700; color:#fcd34d;">🔔 Memo (${m.date}): ${m.title}</div>
          <div style="font-size:11px; color:var(--text-muted);">Code: ${m.code} • ~${m.weight}g</div>
        </div>
        <button class="icon-btn del" onclick="deleteMemo('${m.id}')">×</button>
      </div>
    `;
  });

  dayExams.forEach(e => {
    wrap.innerHTML += `
      <div class="tt-item" style="border-left:3px solid var(--accent-red-glow); background:rgba(239,68,68,0.1);">
        <div>
          <div style="font-weight:700; color:#fca5a5;">🚨 ${e.kind} (${e.date} at ${e.time}): ${e.subject}</div>
          <div style="font-size:11px; color:var(--text-muted);">Items: ${(e.items || []).join(', ')}</div>
        </div>
        <button class="icon-btn del" onclick="deleteExam('${e.id}')">×</button>
      </div>
    `;
  });
}

function renderAllUpcomingEvents() {
  const box = document.getElementById('all-upcoming-events');
  const holEntries = Object.entries(state.dateStatuses || {});
  if (holEntries.length === 0 && state.memos.length === 0 && state.exams.length === 0) {
    box.innerHTML = `<div style="font-size:12px; color:var(--text-dim);">No upcoming memos, holidays, or exams recorded.</div>`;
    return;
  }
  box.innerHTML = '';
  holEntries.forEach(([dt, st]) => {
    box.innerHTML += `
      <div class="tt-item" style="cursor:pointer;" onclick="selectedCalIso='${dt}'; currentCalDate=new Date('${dt}T00:00:00'); renderCalendar();">
        <span style="font-size:12px;">${st === 'HOLIDAY' ? '🏖️' : '🏠'} <b>${dt}</b> — ${st}</span>
        <span class="tag-pill">${st}</span>
      </div>
    `;
  });
  state.memos.forEach(m => {
    box.innerHTML += `
      <div class="tt-item" style="cursor:pointer;" onclick="selectedCalIso='${m.date}'; currentCalDate=new Date('${m.date}T00:00:00'); renderCalendar();">
        <span style="font-size:12px;">🔔 <b>${m.date}</b> — ${m.title}</span>
        <span class="tag-pill memo">MEMO</span>
      </div>
    `;
  });
  state.exams.forEach(e => {
    box.innerHTML += `
      <div class="tt-item" style="cursor:pointer;" onclick="selectedCalIso='${e.date}'; currentCalDate=new Date('${e.date}T00:00:00'); renderCalendar();">
        <span style="font-size:12px;">🚨 <b>${e.date}</b> (${e.time}) — ${e.kind}: ${e.subject}</span>
        <span class="tag-pill exam">${e.kind.toUpperCase()}</span>
      </div>
    `;
  });
}

function addCalendarMemo() {
  const title = document.getElementById('memo-title-input').value.trim();
  const weight = parseInt(document.getElementById('memo-weight-select').value, 10) || 250;
  if (!title) return alert('Enter a memo description!');
  const code = 'MEMO-' + title.replace(/[^a-zA-Z0-9]/g, '').slice(0, 5).toUpperCase() + Math.floor(Math.random()*90+10);
  state.memos.push({ id: 'm' + Date.now(), date: selectedCalIso, code, title, weight });
  document.getElementById('memo-title-input').value = '';
  pushNotification('📌 New Teacher Memo Added', `${title} (${selectedCalIso})`, 'calendar');
  saveState();
  renderCalendar();
  renderScannerPage();
}

function addCalendarExam() {
  const kind = document.getElementById('exam-kind-select').value;
  const time = document.getElementById('exam-time-input').value || '08:30';
  const subject = document.getElementById('exam-subject-input').value.trim();
  const itemsRaw = document.getElementById('exam-items-input').value.trim();
  if (!subject) return alert('Enter Exam or Practical subject!');
  const items = itemsRaw ? itemsRaw.split(',').map(s => s.trim()).filter(Boolean) : ['Pens & Pencils', 'Ruler'];
  state.exams.push({ id: 'ex' + Date.now(), date: selectedCalIso, kind, time, subject, items });
  document.getElementById('exam-subject-input').value = '';
  document.getElementById('exam-items-input').value = '';
  pushNotification(`🚨 ${kind} Scheduled`, `${subject} on ${selectedCalIso} at ${time}`, 'calendar');
  saveState();
  renderCalendar();
  renderScannerPage();
}

function deleteMemo(id) {
  state.memos = state.memos.filter(m => m.id !== id);
  saveState();
  renderCalendar();
  renderScannerPage();
}

function deleteExam(id) {
  state.exams = state.exams.filter(e => e.id !== id);
  saveState();
  renderCalendar();
  renderScannerPage();
}

// ==================== PAGE 4: QR GENERATOR & PRINT SHEET ====================
function drawQRSticker(code, label) {
  const box = document.getElementById('qrcode-box');
  box.innerHTML = '';
  new QRCode(box, {
    text: code,
    width: 140,
    height: 140,
    colorDark: '#0f172a',
    colorLight: '#ffffff',
    correctLevel: QRCode.CorrectLevel.H
  });
  document.getElementById('qr-sticker-label').textContent = label.toUpperCase();
  document.getElementById('qr-sticker-code').textContent = code;
}

function generateCustomQR() {
  const name = document.getElementById('qr-item-name').value.trim() || 'Mathematics';
  const type = document.getElementById('qr-item-type').value;
  const code = makeCode(name, type);
  drawQRSticker(code, `${name} (${formatBookTypeLabel(type)})`);
}

function renderQRLibrary() {
  drawQRSticker('MAT-EXBOOK', 'MATHEMATICS (WRITING BOOK)');
  const list = document.getElementById('saved-qr-list');
  const sheet = document.getElementById('printable-full-sheet');
  const uniqueMap = new Map();
  Object.values(state.timetable).flat().forEach(i => uniqueMap.set(i.code, `${i.subject} (${i.type})`));
  state.memos.forEach(m => uniqueMap.set(m.code, m.title));
  (state.emergencyItems || []).forEach(em => uniqueMap.set(em.code, em.label));

  list.innerHTML = '';
  sheet.innerHTML = '';

  uniqueMap.forEach((label, code) => {
    const card = document.createElement('div');
    card.className = 'mini-qr-card';
    card.style.cursor = 'pointer';
    card.innerHTML = `
      <div style="font-size:12px; font-weight:700; margin-bottom:4px;">${label}</div>
      <div style="font-size:11px; font-family:monospace; color:#60a5fa;">${code}</div>
      <div style="font-size:10px; color:var(--text-dim); margin-top:6px;">Click to Load Sticker</div>
    `;
    card.onclick = () => drawQRSticker(code, label);
    list.appendChild(card);

    const st = document.createElement('div');
    st.className = 'sheet-sticker';
    st.innerHTML = `
      <div style="font-size:8.5px; font-weight:800; color:#2563eb;">BAGCHECK AI</div>
      <div class="qr-slot"></div>
      <div style="font-size:10.5px; font-weight:800; line-height:1.2;">${label}</div>
      <div style="font-size:9.5px; font-family:monospace; color:#475569;">${code}</div>
    `;
    sheet.appendChild(st);
    new QRCode(st.querySelector('.qr-slot'), {
      text: code,
      width: 96,
      height: 96,
      colorDark: '#0f172a',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.M
    });
  });
}

function printTarget(elId) {
  document.querySelectorAll('.print-active').forEach(el => el.classList.remove('print-active'));
  const target = document.getElementById(elId);
  if (target) {
    target.classList.add('print-active');
    window.print();
    setTimeout(() => target.classList.remove('print-active'), 500);
  }
}

// ==================== PAGE 5: SMART LOST & FOUND NETWORK + AUTO FOUND NOTIFICATION ====================
function openLostFoundModal(type) {
  document.getElementById('lf-report-type').value = type;
  document.getElementById('lf-modal-title').textContent =
    type === 'LOST' ? '🚨 I Lost Something — School Network Alert' : '🤝 I Found Something — Notify Owner';
  document.getElementById('lf-report-grade').value = state.grade;
  document.getElementById('lf-report-class').value = state.classSection;
  document.getElementById('lf-modal').classList.add('open');
}

function closeLostFoundModal() {
  document.getElementById('lf-modal').classList.remove('open');
}

function submitLostFoundReport(e) {
  e.preventDefault();
  const type = document.getElementById('lf-report-type').value;
  const title = document.getElementById('lf-item-title').value.trim();
  const grade = document.getElementById('lf-report-grade').value;
  const classSection = document.getElementById('lf-report-class').value;
  const location = document.getElementById('lf-location').value.trim();
  const notes = document.getElementById('lf-notes').value.trim();
  const u = state.currentUser;
  const idxLabel = u.indexNo ? `Index #${u.indexNo}` : u.name;

  const newPost = {
    id: 'lf' + Date.now(),
    type,
    title,
    grade,
    classSection,
    location,
    notes: notes || 'Safe verification via Student Index No & Class/Office handover',
    reportedBy: `${idxLabel} (Grade ${state.grade}-${state.classSection})`,
    date: getIsoDate(0),
    status: 'OPEN'
  };

  state.lostFoundPosts.unshift(newPost);

  // Auto-push notification to 🔔 Bell if a FOUND item matches the logged-in student's Grade/Class or an open LOST item!
  if (type === 'FOUND' && (grade === state.grade || (state.lostFoundPosts || []).some(p => p.type === 'LOST' && p.status === 'OPEN' && p.grade === grade))) {
    pushNotification(
      `🤝 Found Item Alert (Grade ${grade}-${classSection})`,
      `"${title}" was found at ${location}. Tap to verify ownership.`,
      'lostfound'
    );
  }

  e.target.reset();
  closeLostFoundModal();
  saveState();
  renderLostFound();
  renderScannerPage();
}

function renderLostFound() {
  const statusF = document.getElementById('lf-status-filter').value;
  const gradeF = document.getElementById('lf-grade-filter').value;
  const classF = document.getElementById('lf-class-filter').value;

  const filtered = (state.lostFoundPosts || []).filter(p => {
    if (statusF === 'CLOSED' && p.status !== 'CLOSED') return false;
    if ((statusF === 'LOST' || statusF === 'FOUND') && (p.type !== statusF || p.status === 'CLOSED')) return false;
    if (gradeF !== 'ALL' && p.grade !== gradeF) return false;
    if (classF !== 'ALL' && p.classSection !== classF) return false;
    return true;
  });

  const grid = document.getElementById('lost-found-grid');
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="card" style="grid-column:1/-1; color:var(--text-muted); font-size:13px;">No Lost or Found items match this Grade/Class filter.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(post => {
    const isClosed = post.status === 'CLOSED';
    const badge = isClosed
      ? `<span class="tag-pill emerald">✅ Closed / Returned</span>`
      : (post.type === 'LOST'
        ? `<span class="tag-pill exam">🚨 LOST ITEM</span>`
        : `<span class="tag-pill">🤝 FOUND ITEM</span>`);

    return `
      <div class="card" style="${isClosed ? 'opacity:0.72;' : ''}">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
          ${badge}
          <span class="tag-pill wb">Grade ${post.grade}-${post.classSection}</span>
        </div>
        <div style="font-size:15px; font-weight:800; margin-bottom:4px;">${post.title}</div>
        <div style="font-size:12px; color:#93c5fd; margin-bottom:6px;">📍 ${post.location}</div>
        <div style="font-size:12px; color:#cbd5e1; background:rgba(6,9,19,0.65); padding:8px 10px; border-radius:8px; margin-bottom:8px;">
          ${post.notes}
        </div>
        <div style="font-size:11px; color:var(--text-muted); margin-bottom:10px;">
          Reported by: ${post.reportedBy} • ${post.date}
        </div>
        ${!isClosed ? `
          <button class="btn btn-sm btn-primary" style="width:100%;" onclick="verifyAndClosePost('${post.id}')">
            ${post.type === 'LOST' ? '✓ Mark Found & Verify Ownership' : '✓ Verify Owner & Close Report'}
          </button>
        ` : ''}
      </div>
    `;
  }).join('');
}

function verifyAndClosePost(postId) {
  const post = (state.lostFoundPosts || []).find(p => p.id === postId);
  if (!post) return;
  post.status = 'CLOSED';
  pushNotification('✅ Lost & Found Resolved', `"${post.title}" (Grade ${post.grade}-${post.classSection}) verified and closed.`, 'lostfound');
  saveState();
  renderLostFound();
  renderScannerPage();
  alert(`Ownership verified safely via Student Index No & Class/Office protocol! "${post.title}" is now marked CLOSED.`);
}

// ==================== PAGE 6: AI & REPORTS ====================
function renderInsights() {
  const isSi = state.lang === 'SI';
  document.getElementById('stat-streak').textContent = `${state.stats.streakDays || 0} ${isSi ? 'දින 🔥' : 'Days 🔥'}`;
  document.getElementById('stat-checks').textContent = state.stats.checksCompleted;
  document.getElementById('stat-weight-saved').textContent = (state.stats.weightSavedGrams / 1000).toFixed(2) + ' kg';

  const entries = Object.entries(state.stats.missedCounts || {}).sort((a, b) => b[1] - a[1]);
  document.getElementById('stat-top-missed').textContent = entries.length > 0
    ? `${entries[0][0].split('—')[0].trim()} (${entries[0][1]}x)`
    : (isSi ? 'තවම වාර්තා වී නැත' : 'None recorded yet');

  const predPill = document.getElementById('pred-risk-pill');
  const predBody = document.getElementById('pred-body-text');
  const predPackBtn = document.getElementById('pred-quick-pack-btn');
  const target = getEffectiveTarget();
  const req = buildRequiredItems(target);

  if (entries.length > 0) {
    const topFullLabel = entries[0][0];
    const topItem = topFullLabel.split('—')[0].trim();
    const missFreq = entries[0][1];
    const riskScore = Math.min(95, 45 + missFreq * 18);
    predPill.textContent = isSi ? `${riskScore}% අමතක වීමේ අවදානම` : `${riskScore}% Miss Risk`;

    const matchedReq = req.all.find(i => i.label === topFullLabel || i.label.includes(topItem));
    currentPredictedCode = matchedReq ? matchedReq.code : null;
    if (predPackBtn) {
      const alreadyPacked = currentPredictedCode && state.scannedCodes.includes(currentPredictedCode);
      predPackBtn.style.display = currentPredictedCode && !alreadyPacked ? 'inline-flex' : 'none';
      predPackBtn.textContent = isSi ? `⚡ ${topItem} දැන්ම බෑගයට දමන්න` : `⚡ Pack ${topItem} Now`;
    }

    predBody.innerHTML = isSi
      ? `<b>AI විශ්ලේෂණ හේතුව:</b> ඔබේ <b>Final Bag Checks</b> දත්ත අනුව, <b>${DAY_SINHALA[target.dayName]}</b> පන්තියේදී ඔබට අමතක වීමට වැඩිම ඉඩක් ඇත්තේ <b>${topItem}</b> (${riskScore}% Miss Risk — පෙර වාර ${missFreq}ක් මඟහැරී ඇත). කරුණාකර එය මුලින්ම Scan කරන්න.`
      : `<b>Why AI Flagged This:</b> From your real <b>Final Bag Check</b> history, your highest risk item for <b>${target.dayName}</b> is <b>${topItem}</b> (<b>${riskScore}% Miss Risk</b> — missed ${missFreq} time(s)). Scan this item first before packing heavy textbooks.`;
  } else {
    const memoHint = req.memoItems.length > 0 ? req.memoItems[0].label : (req.ttItems[0] ? req.ttItems[0].label.split('—')[0].trim() : 'Graph Book');
    const firstUnpacked = req.all.find(i => !state.scannedCodes.includes(i.code));
    currentPredictedCode = firstUnpacked ? firstUnpacked.code : null;
    if (predPackBtn) {
      predPackBtn.style.display = firstUnpacked ? 'inline-flex' : 'none';
      predPackBtn.textContent = isSi ? '⚡ මීළඟ අවශ්‍ය භාණ්ඩය දමන්න' : '⚡ Pack Next Required Item';
    }
    predPill.textContent = isSi ? 'අඩු අවදානම (15%)' : 'Low Risk Baseline (15%)';
    predBody.innerHTML = isSi
      ? `තවම අමතක වීම් වාර්තා වී නැත! <b>${DAY_SINHALA[target.dayName]}</b> දිනයට විශේෂ අවධානය යොමු කළ යුතු භාණ්ඩය: <b>${memoHint}</b>. භාණ්ඩයක් අමතක කර <b>Run Final Bag Check</b> එබූ විගස AI Risk Score (%) සජීවීව යාවත්කාලීන වේ.`
      : `No real misses logged yet! For <b>${target.dayName}</b>, keep special attention on <b>${memoHint}</b>. Run <b>Final Bag Check</b> with an unpacked item to see the live AI Risk Score (%) adapt automatically.`;
  }

  const missChartEl = document.getElementById('chart-most-forgotten');
  if (entries.length === 0) {
    missChartEl.innerHTML = `<div style="font-size:12.5px; color:var(--text-muted); padding:14px 0;">
      ${isSi ? 'තවම අමතක වූ භාණ්ඩ වාර්තා වී නැත. Run Final Bag Check පරීක්ෂාවක් කර බලන්න.' : 'No missed items recorded yet. Run a Final Bag Check with an un-scanned book to populate this interactive chart.'}
    </div>`;
  } else {
    const maxCount = entries[0][1];
    missChartEl.innerHTML = entries.slice(0, 5).map(([label, count]) => {
      const shortName = label.split('—')[0].trim();
      const pct = Math.round((count / maxCount) * 100);
      const safeArg = shortName.replace(/'/g, "\'");
      return `
        <div class="vbar-row" style="cursor:pointer;" onclick="packItemByShortName('${safeArg}')" title="Click to pack ${shortName}">
          <div class="vbar-header">
            <span>${shortName} <span style="font-size:10.5px; color:#93c5fd;">(Click to pack →)</span></span>
            <span style="color:#fca5a5;">${count}x ${isSi ? 'අමතක විය' : 'missed'}</span>
          </div>
          <div class="vbar-track">
            <div class="vbar-fill-miss" style="width:${pct}%;"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  const weightChartEl = document.getElementById('chart-daily-weight');
  const dayWeights = SCHOOL_DAYS.map(d => {
    const ttList = state.timetable[d] || [];
    const totalG = ttList.reduce((sum, item) => sum + (item.weight || 350), 0) + 650;
    return { day: d, kg: +(totalG / 1000).toFixed(2) };
  });
  const maxKg = Math.max(...dayWeights.map(x => x.kg), 3.0);

  weightChartEl.innerHTML = dayWeights.map(dw => {
    const pct = Math.min(100, Math.round((dw.kg / maxKg) * 100));
    const dayLabel = isSi ? `${dw.day} (${DAY_SINHALA[dw.day]})` : dw.day;
    return `
      <div class="vbar-row" style="cursor:pointer;" onclick="inspectDayWeightBar('${dw.day}')" title="Click to inspect ${dw.day} bag">
        <div class="vbar-header">
          <span>${dayLabel}</span>
          <span style="color:#93c5fd;">${dw.kg.toFixed(2)} kg</span>
        </div>
        <div class="vbar-track">
          <div class="vbar-fill-weight" style="width:${pct}%;"></div>
        </div>
      </div>
    `;
  }).join('');

  const scaleRes = document.getElementById('scale-compare-result');
  if (scaleRes) {
    const estPackedKg = +(req.all.filter(i => state.scannedCodes.includes(i.code)).reduce((s, i) => s + (i.weight || 0), 0) / 1000).toFixed(2);
    if (state.measuredScaleKg) {
      const diff = (state.measuredScaleKg - estPackedKg).toFixed(2);
      scaleRes.innerHTML = isSi
        ? `ඇස්තමේන්තු: <b>${estPackedKg} kg</b> vs සැබෑ බර: <b>${state.measuredScaleKg.toFixed(2)} kg</b> (වෙනස: ${diff} kg)`
        : `Est: <b>${estPackedKg} kg</b> vs Scale: <b>${state.measuredScaleKg.toFixed(2)} kg</b> (Diff: ${diff} kg)`;
      scaleRes.style.color = '#6ee7b7';
    } else {
      scaleRes.textContent = isSi
        ? `දැනට ඇස්තමේන්තුගත බර: ${estPackedKg} kg`
        : `Current packed estimate: ${estPackedKg} kg`;
    }
  }

  const tbody = document.getElementById('live-history-tbody');
  const filterVal = (document.getElementById('history-status-filter') || {}).value || 'ALL';
  const allHist = state.stats.checkHistory || [];
  const hist = allHist.map((row, origIdx) => ({ ...row, origIdx })).filter(row => {
    if (filterVal === 'READY') return row.passed;
    if (filterVal === 'MISSING') return !row.passed;
    return true;
  });

  if (hist.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="color:var(--text-muted); text-align:center; padding:16px;">
      ${isSi ? 'තවම Final Bag Check වාර්තා නොමැත. Scanner පිටුවෙන් පරීක්ෂාවක් කරන්න.' : 'No Final Bag Checks match this filter yet. Press "Run Final Bag Check" in Scanner & Pack to log live results.'}
    </td></tr>`;
  } else {
    tbody.innerHTML = hist.map(row => {
      const dayTxt = isSi ? `${row.dayName} (${DAY_SINHALA[row.dayName]})` : row.dayName;
      const missedTxt = row.missedLabels.length === 0
        ? (isSi ? 'කිසිවක් නැත' : 'None')
        : row.missedLabels.join(', ');
      const statusBadge = row.passed
        ? `<span class="tag-pill emerald">${isSi ? '✅ සම්පූර්ණයි' : '✅ Ready'}</span>`
        : `<span class="tag-pill exam">${isSi ? '⚠️ අඩුයි' : '⚠️ Missing'}</span>`;
      return `
        <tr style="cursor:pointer;" onclick="inspectHistoryRow(${row.origIdx})" title="Click row to view full check details">
          <td style="font-family:monospace;">${row.datetime}</td>
          <td style="font-weight:700;">${dayTxt}</td>
          <td>${row.packedCount} / ${row.totalCount}</td>
          <td style="color:${row.passed ? '#6ee7b7' : '#fca5a5'};">${missedTxt}</td>
          <td>${statusBadge}</td>
        </tr>
      `;
    }).join('');
  }

  const feed = document.getElementById('ai-insights-feed');
  const patternText = entries.length > 0
    ? (isSi
        ? `ඔබේ අවසන් බෑග් පරීක්ෂා (Final Bag Checks) අනුව <b>${entries[0][0]}</b> වාර ${entries[0][1]}ක් අමතක වී ඇත.`
        : `From your actual Final Bag Checks, <b>${entries[0][0]}</b> was missed ${entries[0][1]} time(s).`)
    : (isSi
        ? `තවම සැබෑ අතපසුවීම් වාර්තා වී නැත! ඔබ භාණ්ඩයක් ස්කෑන් නොකර <b>Final Bag Check</b> එබූ විට එය AI රටා විශ්ලේෂණයට ස්වයංක්‍රීයව එක් වේ.`
        : `No real misses recorded yet! When you run <b>Final Bag Check</b> with any un-scanned item, AI records it here to build your personal habit profile.`);

  feed.innerHTML = `
    <div class="tt-item" style="border-left:4px solid var(--accent-amber); padding:14px;">
      <div>
        <div style="font-weight:700; font-size:13.5px;">${isSi ? '🔁 සැබෑ අතපසුවීම් රටා හඳුනාගැනීම' : '🔁 Real Miss Pattern Tracker'}</div>
        <div style="font-size:12.5px; color:var(--text-muted); margin-top:3px;">${patternText}</div>
      </div>
    </div>
    <div class="tt-item" style="border-left:4px solid var(--primary-blue-glow); padding:14px;">
      <div>
        <div style="font-weight:700; font-size:13.5px;">${isSi ? '⚖️ අමතර පොත් සහ බර කළමනාකරණය' : '⚖️ Extra Book &amp; Weight Awareness'}</div>
        <div style="font-size:12.5px; color:var(--text-muted); margin-top:3px;">
          ${isSi
            ? `කාලසටහනට අදාළ නොවන පොත් ඉවත් කිරීමෙන් ආසන්න වශයෙන් <b>${(state.stats.weightSavedGrams / 1000).toFixed(2)} kg</b> ක අනවශ්‍ය බරක් අඩු කරගෙන ඇත.`
            : `Avoiding non-scheduled items saved an estimated <b>${(state.stats.weightSavedGrams / 1000).toFixed(2)} kg</b> of extra load.`}
        </div>
      </div>
    </div>
  `;
}

let currentPredictedCode = null;

function quickAskAI(topic) {
  const inp = document.getElementById('ai-ask-input');
  if (topic === 'missing') inp.value = 'What items are missing from my bag?';
  if (topic === 'weight') inp.value = 'What is my current bag weight?';
  if (topic === 'memos') inp.value = 'Do I have any teacher memos?';
  askBagAssistant();
}

function updateAiAssistantLiveSummary(target, req, missing) {
  const ansEl = document.getElementById('ai-ask-answer');
  if (!ansEl) return;
  const isSi = state.lang === 'SI';
  const totalGrams = req.all
    .filter(i => state.scannedCodes.includes(i.code))
    .reduce((sum, i) => sum + (i.weight || 0), 0);
  const kg = (totalGrams / 1000).toFixed(2);

  if (req.dateStatus !== 'ACTIVE') {
    ansEl.innerHTML = isSi
      ? `🏖️ <b>${target.isoDate}</b> (${req.dateStatus}): අද පාසල් පොත් අවශ්‍ය නොවේ.`
      : `🏖️ <b>${target.isoDate}</b> (${req.dateStatus}): No school books required today.`;
    return;
  }

  if (missing.length === 0) {
    ansEl.innerHTML = isSi
      ? `✅ <b>AI පරීක්ෂාව සම්පූර්ණයි (${target.dayName}):</b> අවශ්‍ය භාණ්ඩ <b>${req.all.length}/${req.all.length}</b> බෑගයේ ඇත • ඇස්තමේන්තුගත බර: <b>${kg} kg</b>.`
      : `✅ <b>AI Check Verified (${target.dayName}):</b> All <b>${req.all.length}/${req.all.length}</b> required items packed • Est. Weight: <b>${kg} kg</b>.`;
  } else {
    const names = missing.map(m => m.label.split('—')[0].trim()).join(', ');
    ansEl.innerHTML = isSi
      ? `⚠️ <b>AI අනතුරු ඇඟවීම (${target.dayName}):</b> භාණ්ඩ <b>${missing.length}ක්</b> අඩුයි (<b>${names}</b>) • දැනට බර: <b>${kg} kg</b>.`
      : `⚠️ <b>AI Audit Alert (${target.dayName}):</b> <b>${missing.length}</b> missing item(s): <b>${names}</b> • Current Weight: <b>${kg} kg</b>.`;
  }
}

function packPredictedRiskItem() {
  if (!currentPredictedCode) {
    switchPage('scanner', document.querySelector('[data-page=scanner]'));
    return;
  }
  if (!state.scannedCodes.includes(currentPredictedCode)) {
    state.scannedCodes.push(currentPredictedCode);
    saveState();
  }
  switchPage('scanner', document.querySelector('[data-page=scanner]'));
  const fb = document.getElementById('scan-feedback-box');
  const fbText = document.getElementById('scan-feedback-text');
  if (fb && fbText) {
    fb.className = 'scan-feedback success';
    fbText.textContent = `⚡ Priority Risk Item (${currentPredictedCode}) packed into your bag!`;
  }
}

function focusScaleWeightInput() {
  const el = document.getElementById('measured-scale-input');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.focus();
  }
}

function scrollToChartSection() {
  const el = document.getElementById('insights-charts-anchor');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function saveMeasuredScaleWeight() {
  const val = parseFloat(document.getElementById('measured-scale-input').value);
  if (!val || val <= 0) return;
  state.measuredScaleKg = val;
  saveState();
  renderInsights();
}

function inspectDayWeightBar(dayName) {
  state.dayOverride = dayName;
  document.getElementById('demo-day-override').value = dayName;
  saveState();
  switchPage('scanner', document.querySelector('[data-page=scanner]'));
}

function packItemByShortName(shortName) {
  const target = getEffectiveTarget();
  const req = buildRequiredItems(target);
  const match = req.all.find(i => i.label.toLowerCase().includes(shortName.toLowerCase()));
  if (match && !state.scannedCodes.includes(match.code)) {
    state.scannedCodes.push(match.code);
    saveState();
  }
  switchPage('scanner', document.querySelector('[data-page=scanner]'));
}

function inspectHistoryRow(idx) {
  const row = (state.stats.checkHistory || [])[idx];
  if (!row) return;
  const titleEl = document.getElementById('modal-title');
  const bodyEl = document.getElementById('modal-body');
  titleEl.textContent = `📋 Audit Record — ${row.dayName} (${row.datetime})`;
  bodyEl.innerHTML = `
    <div style="margin-bottom:10px;">
      <b>Packed Status:</b> ${row.packedCount} / ${row.totalCount} items<br>
      <b>Result:</b> ${row.passed ? '<span style="color:#6ee7b7;">✅ Ready for School</span>' : '<span style="color:#fca5a5;">⚠️ Items Missed</span>'}
    </div>
    <div>
      <b>Missed Items Recorded:</b>
      <div style="margin-top:6px; padding:10px; border-radius:8px; background:rgba(255,255,255,0.05);">
        ${row.missedLabels.length === 0 ? 'None — all required books & memos were packed.' : row.missedLabels.map(x => `• ${x}`).join('<br>')}
      </div>
    </div>
  `;
  document.getElementById('final-check-modal').classList.add('open');
}

function exportHistoryCSV() {
  const hist = state.stats.checkHistory || [];
  const rows = [['Date & Time', 'Target Day', 'Packed', 'Total', 'Missed Items', 'Status']];
  hist.forEach(r => {
    rows.push([
      `"${r.datetime}"`,
      r.dayName,
      r.packedCount,
      r.totalCount,
      `"${r.missedLabels.join('; ') || 'None'}"`,
      r.passed ? 'Ready' : 'Missing'
    ]);
  });
  const csv = rows.map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `BagCheck_AI_History_Grade${state.grade}${state.classSection}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

function importBackupJson(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(evt) {
    try {
      const parsed = JSON.parse(evt.target.result);
      state = { ...state, ...parsed, currentUser: state.currentUser };
      saveState();
      renderScannerPage();
      renderInsights();
      alert('Backup JSON restored successfully!');
    } catch (err) {
      alert('Invalid backup JSON file.');
    }
  };
  reader.readAsText(file);
}

// ==================== PAGE 7: PARENT VIEW ====================
function toggleParentPermission() {
  state.parentAllowed = state.parentAllowed === false ? true : false;
  saveState();
  renderParentView();
}

function sendParentNoteToChecklist() {
  const inp = document.getElementById('parent-note-input');
  const note = (inp.value || '').trim();
  const isSi = state.lang === 'SI';
  if (!note) return alert(isSi ? 'කරුණාකර පණිවිඩයක් ඇතුළත් කරන්න!' : 'Please enter a parent note/item!');
  const target = getEffectiveTarget();
  const code = 'PAR-' + note.replace(/[^a-zA-Z0-9]/g, '').slice(0, 4).toUpperCase() + Math.floor(Math.random()*90+10);
  state.memos.push({
    id: 'pm' + Date.now(),
    date: target.isoDate,
    code,
    title: `👨‍👩‍👧 Parent Note: ${note}`,
    weight: 150
  });
  inp.value = '';
  pushNotification('👨‍👩‍👧 Parent Reminder Added', `${note} (${target.isoDate})`, 'scanner');
  saveState();
  renderParentView();
  renderScannerPage();
  const msgEl = document.getElementById('parent-status-msg');
  if (msgEl) msgEl.textContent = isSi
    ? `✅ "${note}" (${target.isoDate}) බෑග් ලැයිස්තුවට එක් කරන ලදී!`
    : `✅ Added "${note}" to ${target.isoDate} bag checklist!`;
}

function parentApproveBag() {
  const isSi = state.lang === 'SI';
  state.parentVerified = true;
  saveState();
  renderParentView();
  const msgEl = document.getElementById('parent-status-msg');
  if (msgEl) msgEl.textContent = isSi
    ? '✅ දෙමව්පිය අනුමැතිය (Parent Verified) සටහන් කරන ලදී!'
    : '✅ Bag readiness verified & signed off by Parent!';
}

function clearAnalyticsStats() {
  const isSi = state.lang === 'SI';
  if (!confirm(isSi ? 'සියලුම වාර්තා දත්ත 0 සිට නැවත ආරම්භ කරන්නද?' : 'Reset all analytics counters and history logs to 0?')) return;
  state.stats = {
    streakDays: 0,
    checksCompleted: 0,
    weightSavedGrams: 0,
    scanAttempts: 0,
    scanSuccesses: 0,
    lastResponseMs: 12,
    missedCounts: {},
    checkHistory: []
  };
  saveState();
  renderInsights();
}

function confirmScheduleMerge() {
  state.conflictConfirmed = true;
  saveState();
  renderScannerPage();
}

function renderParentView() {
  const isSi = state.lang === 'SI';
  const allowed = state.parentAllowed !== false;
  const toggleBtn = document.getElementById('parent-access-toggle');
  if (toggleBtn) {
    toggleBtn.textContent = allowed
      ? (isSi ? '🔓 දෙමව්පිය අවසරය: සක්‍රීයයි' : '🔓 Parent Access: Allowed')
      : (isSi ? '🔒 දෙමව්පිය අවසරය: අගුළු දමා ඇත' : '🔒 Parent Access: Restricted');
  }
  document.getElementById('parent-class-pill').textContent = `Grade ${state.grade}-${state.classSection}`;

  if (!allowed) {
    document.getElementById('parent-summary-body').innerHTML = `
      <div class="stat-card" style="grid-column:1/-1; border-color:rgba(239,68,68,0.45);">
        <div style="font-weight:700; color:#fca5a5; margin-bottom:4px;">🔒 ${isSi ? 'දෙමව්පිය ප්‍රවේශය සීමා කර ඇත' : 'Parent Access Restricted by Student/Privacy Settings'}</div>
        <div style="font-size:12.5px; color:var(--text-muted);">${isSi ? 'දත්ත බැලීමට ඉහත අවසර බොත්තම සක්‍රීය කරන්න.' : 'Enable Parent Access above to view authorized readiness summaries.'}</div>
      </div>
    `;
    return;
  }

  const target = getEffectiveTarget();
  const req = buildRequiredItems(target);
  const packed = req.all.filter(i => state.scannedCodes.includes(i.code));
  const missing = req.all.filter(i => !state.scannedCodes.includes(i.code));
  const weightKg = (packed.reduce((s, i) => s + (i.weight || 0), 0) / 1000).toFixed(2);

  document.getElementById('parent-summary-body').innerHTML = `
    <div class="stat-card">
      <div style="font-size:12px; color:var(--text-muted);">${isSi ? `ඉලක්ක දිනයේ සූදානම (${target.isoDate})` : `Target Day Readiness (${target.isoDate})`}</div>
      <div class="stat-val">${packed.length} / ${req.all.length}</div>
      <div style="font-size:12px; color:#93c5fd;">${req.dateStatus !== 'ACTIVE' ? req.dateStatus : (missing.length === 0 ? (isSi ? 'අවශ්‍ය සියලුම භාණ්ඩ බෑගයේ ඇත' : 'All listed items packed') : `${isSi ? 'තවම නොදැමූ:' : 'Pending:'} ${missing.map(m => m.label).join(', ')}`)}</div>
    </div>
    <div class="stat-card">
      <div style="font-size:12px; color:var(--text-muted);">${isSi ? 'ඇස්තමේන්තුගත බෑග් බර' : 'Estimated Packed Weight'}</div>
      <div class="stat-val">${weightKg} kg</div>
      <div style="font-size:12px; color:var(--text-muted);">${isSi ? 'පොත් ප්‍රමාණය අනුව ගණනය කර ඇත' : 'Estimated from book/item presets'}</div>
    </div>
    <div class="stat-card">
      <div style="font-size:12px; color:var(--text-muted);">${isSi ? 'ඉදිරි නිවේදන (Memos)' : 'Upcoming Memos & Parent Notes'}</div>
      <div class="stat-val">${state.memos.length}</div>
      <div style="font-size:12px; color:#fcd34d;">${state.memos.map(m => `${m.date}: ${m.title}`).join(' • ') || (isSi ? 'නිවේදන නැත' : 'None scheduled')}</div>
    </div>
    <div class="stat-card">
      <div style="font-size:12px; color:var(--text-muted);">${isSi ? 'දෙමව්පිය අනුමැතිය' : 'Parent Sign-Off Status'}</div>
      <div class="stat-val" style="font-size:20px;">${state.parentVerified ? (isSi ? '✅ අනුමතයි' : '✅ Verified') : (isSi ? '⏳ අපේක්ෂිතයි' : '⏳ Pending')}</div>
      <div style="font-size:12px; color:#6ee7b7;">${isSi ? 'පහත බොත්තමෙන් අනුමත කළ හැක' : 'Use Sign-Off button below'}</div>
    </div>
  `;
  const actPanel = document.getElementById('parent-actions-panel');
  if (actPanel) actPanel.style.display = allowed ? 'block' : 'none';
}

// ==================== PAGE 8: SMART REMINDERS & BOOK TITLE OCR ====================
let pendingOcrItem = null;

function renderRemindersPage() {
  const rem = state.reminders || { nightTime: '20:00', morningTime: '06:30', examDaysBefore: 2 };
  document.getElementById('rem-night-time').value = rem.nightTime;
  document.getElementById('rem-morning-time').value = rem.morningTime;
  document.getElementById('rem-exam-days').value = String(rem.examDaysBefore);
}

function saveReminderPrefs() {
  state.reminders = {
    nightTime: document.getElementById('rem-night-time').value || '20:00',
    morningTime: document.getElementById('rem-morning-time').value || '06:30',
    examDaysBefore: parseInt(document.getElementById('rem-exam-days').value, 10) || 2,
    lastFiredMinute: ''
  };
  saveState();
}

function triggerSampleNotification() {
  const target = getEffectiveTarget();
  const req = buildRequiredItems(target);
  const missing = req.all.filter(i => !state.scannedCodes.includes(i.code));
  const rem = state.reminders || { nightTime: '20:00', morningTime: '06:30', examDaysBefore: 2 };
  const box = document.getElementById('rem-live-banner');
  const msg = `For ${target.dayName} (${target.isoDate}), ${missing.length} item(s) still need packing${req.memoItems.length ? ` (including Teacher Memo: ${req.memoItems[0].title})` : ''}.`;

  if (box) {
    box.style.display = 'block';
    box.innerHTML = `🔔 <b>Active Alert (${rem.nightTime} Night / ${rem.morningTime} Morning):</b> ${msg}`;
  }

  playToneChime(false);
  pushNotification('⏰ Smart Bag Check Reminder', msg, 'scanner');
  speakBagSummary();
}

function runBookOcrMatch() {
  const isSi = state.lang === 'SI';
  const raw = (document.getElementById('ocr-cover-input').value || '').trim();
  if (!raw) return alert(isSi ? 'පොතේ මුද්‍රිත නම ඇතුළත් කරන්න!' : 'Enter printed cover text from the book!');
  const target = getEffectiveTarget();
  const req = buildRequiredItems(target);
  const matched = req.all.find(i => i.label.toLowerCase().includes(raw.toLowerCase()) || raw.toLowerCase().includes(i.label.split('—')[0].trim().toLowerCase()));
  const card = document.getElementById('ocr-confirm-card');
  const details = document.getElementById('ocr-detected-details');

  if (matched) {
    pendingOcrItem = matched;
    card.style.display = 'block';
    details.innerHTML = isSi
      ? `හඳුනාගත් ගැළපීම: <b>${matched.label}</b> (කේතය: <code>${matched.code}</code>) — <b>${DAY_SINHALA[target.dayName]}</b> සඳහා. බෑගයට දැමූ බව තහවුරු කරන්නද?`
      : `Detected Match: <b>${matched.label}</b> (Code: <code>${matched.code}</code>) for <b>${target.dayName}</b>. Confirm to mark packed?`;
  } else {
    pendingOcrItem = null;
    card.style.display = 'block';
    details.innerHTML = isSi
      ? `හඳුනාගත් පෙළ <b>"${raw}"</b> <b>${DAY_SINHALA[target.dayName]}</b> කාලසටහනේ අවශ්‍ය පොතකට නොගැළපේ (අමතර/අනවශ්‍ය පොතක් විය හැක).`
      : `Recognized text <b>"${raw}"</b> does not match any required book on <b>${target.dayName}</b>'s schedule (Extra/Unneeded book).`;
  }
}

function confirmOcrAdd() {
  if (pendingOcrItem) {
    processScannedCode(pendingOcrItem.code);
    pendingOcrItem = null;
  }
  document.getElementById('ocr-confirm-card').style.display = 'none';
  document.getElementById('ocr-cover-input').value = '';
  switchPage('scanner', document.querySelector('[data-page=scanner]'));
}

function cancelOcr() {
  pendingOcrItem = null;
  document.getElementById('ocr-confirm-card').style.display = 'none';
}

// ==================== PAGE 9: DEMO & PRIVACY ====================
function renderTestingPage() {
  const isSi = state.lang === 'SI';
  document.getElementById('metric-scan-attempts').textContent = state.stats.scanAttempts || 0;
  document.getElementById('metric-scan-success').textContent = isSi
    ? `සාර්ථක ගැළපීම්: ${state.stats.scanSuccesses || 0}`
    : `Successful matches: ${state.stats.scanSuccesses || 0}`;
  document.getElementById('metric-resp-time').textContent = `~${state.stats.lastResponseMs || 12} ms`;
}

function exportBackupJson() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `BagCheck_AI_Grade${state.grade}${state.classSection}_Backup.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function deleteAllUserData() {
  if (!confirm('Permanently delete all stored timetable, memos, and scan history from this browser?')) return;
  localStorage.removeItem(STORAGE_KEY);
  state = seedFreshState(true);
  saveState();
  renderScannerPage();
  renderTestingPage();
  alert('All user data deleted and reset to default.');
}

// ==================== PAGE 10: STUDENT PROFILE ====================
function renderStudentProfile() {
  const u = state.currentUser;
  if (!u) return;

  document.getElementById('prof-badge-grade').textContent = `Grade ${state.grade}-${state.classSection}`;
  document.getElementById('prof-display-name').textContent = u.name;
  document.getElementById('prof-display-index').textContent = `Student Index No: ${u.indexNo || 'Not Set'}`;
  document.getElementById('prof-display-email').textContent = u.email;

  document.getElementById('prof-name-input').value = u.name;
  document.getElementById('prof-index-input').value = u.indexNo || '';
  document.getElementById('prof-email-input').value = u.email;

  const pwInput = document.getElementById('prof-current-pw-view');
  pwInput.value = u.password || '(Google Sign-In Account)';
  pwInput.type = 'password';
  document.getElementById('toggle-pw-eye-btn').textContent = '👁️ Show';

  document.getElementById('prof-grade-select').value = state.grade;
  document.getElementById('prof-class-select').value = state.classSection;
  document.getElementById('prof-stat-section').textContent = `${state.grade}-${state.classSection}`;
  document.getElementById('prof-stat-streak').textContent = `${state.stats.streakDays || 0} Days`;

  const avatarBox = document.getElementById('profile-avatar-box');
  if (u.photoDataUrl) {
    avatarBox.innerHTML = `<img src="${u.photoDataUrl}" alt="Student Photo" />`;
  } else {
    const initials = (u.name || 'ST').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    avatarBox.innerHTML = `<span>${initials}</span>`;
  }
}

function handleProfilePhotoUpload(e) {
  const file = e.target.files[0];
  if (!file || !state.currentUser) return;
  const reader = new FileReader();
  reader.onload = function(evt) {
    state.currentUser.photoDataUrl = evt.target.result;
    const idx = (state.users || []).findIndex(u => u.email === state.currentUser.email);
    if (idx !== -1) state.users[idx].photoDataUrl = evt.target.result;
    saveState();
    renderStudentProfile();
  };
  reader.readAsDataURL(file);
}

function saveStudentProfileDetails(e) {
  e.preventDefault();
  if (!state.currentUser) return;
  const newName = document.getElementById('prof-name-input').value.trim();
  const newIndex = document.getElementById('prof-index-input').value.trim();
  const newEmail = document.getElementById('prof-email-input').value.trim().toLowerCase();

  const oldEmail = state.currentUser.email;
  state.currentUser.name = newName;
  state.currentUser.indexNo = newIndex;
  state.currentUser.email = newEmail;

  const idx = (state.users || []).findIndex(u => u.email === oldEmail);
  if (idx !== -1) {
    state.users[idx] = { ...state.users[idx], name: newName, indexNo: newIndex, email: newEmail };
  }

  saveState();
  updateHeroGreetingAndClock();
  renderStudentProfile();
  const msg = document.getElementById('prof-save-msg');
  msg.textContent = '✅ Profile updated!';
  setTimeout(() => msg.textContent = '', 3000);
}

function toggleProfilePasswordView() {
  const inp = document.getElementById('prof-current-pw-view');
  const btn = document.getElementById('toggle-pw-eye-btn');
  if (inp.type === 'password') {
    inp.type = 'text';
    btn.textContent = '🙈 Hide';
  } else {
    inp.type = 'password';
    btn.textContent = '👁️ Show';
  }
}

function updateStudentPassword() {
  const newPw = document.getElementById('prof-new-pw-input').value.trim();
  if (newPw.length < 4) {
    alert('Password must be at least 4 characters.');
    return;
  }
  state.currentUser.password = newPw;
  const idx = (state.users || []).findIndex(u => u.email === state.currentUser.email);
  if (idx !== -1) state.users[idx].password = newPw;
  document.getElementById('prof-new-pw-input').value = '';
  saveState();
  renderStudentProfile();
  const msg = document.getElementById('prof-pw-msg');
  msg.textContent = '✅ Password updated successfully!';
  setTimeout(() => msg.textContent = '', 3000);
}

function applyProfileGradeClassSwitch() {
  state.grade = document.getElementById('prof-grade-select').value;
  state.classSection = document.getElementById('prof-class-select').value;
  if (state.currentUser) {
    state.currentUser.grade = state.grade;
    state.currentUser.classSection = state.classSection;
    const idx = (state.users || []).findIndex(u => u.email === state.currentUser.email);
    if (idx !== -1) {
      state.users[idx].grade = state.grade;
      state.users[idx].classSection = state.classSection;
    }
  }
  document.getElementById('sidebar-grade-label').textContent = `Grade ${state.grade}-${state.classSection} · Edition 3.0`;
  saveState();
  updateHeroGreetingAndClock();
  renderStudentProfile();
  renderScannerPage();
  renderParentView();
  renderLostFound();
  const msg = document.getElementById('prof-grade-msg');
  msg.textContent = `✅ Switched active section to Grade ${state.grade}-${state.classSection}!`;
  setTimeout(() => msg.textContent = '', 3000);
}

// ==================== BOOT (ALWAYS STARTS ON LOGIN SCREEN ON FRESH LOAD) ====================
applyCustomAppLogo();
updateLangButtons();
applyTranslations();
refreshDemoButtonVisibility();
updateHeroGreetingAndClock();


// Sync .has-value class on all floating-label inputs (supports autofill & dynamic values)
function syncFloatingLabels() {
  document.querySelectorAll('.float-input').forEach(inp => {
    inp.classList.toggle('has-value', Boolean(inp.value && inp.value.length > 0));
  });
}
document.addEventListener('input', (e) => {
  if (e.target && e.target.classList && e.target.classList.contains('float-input')) {
    e.target.classList.toggle('has-value', Boolean(e.target.value && e.target.value.length > 0));
  }
});
setTimeout(syncFloatingLabels, 120);
setTimeout(syncFloatingLabels, 600);
