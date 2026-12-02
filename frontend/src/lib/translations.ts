export type Language = 'so' | 'en';

export interface Translations {
  [key: string]: {
    so: string;
    en: string;
  };
}

export const translations: Translations = {
  // Navigation & General
  'nav.home': { so: 'Hoyga', en: 'Home' },
  'nav.campaign': { so: 'Ololaha', en: 'Campaign' },
  'nav.matrimony': { so: 'Calafdoon Guurka', en: 'Matrimony' },
  'nav.admin': { so: 'Maamulka', en: 'Admin' },
  'nav.app': { so: 'Degso App-ka', en: 'Download App' },
  'nav.facebook': { so: 'Bogga Facebook', en: 'Facebook Page' },
  'nav.language': { so: 'Luuqadda', en: 'Language' },
  'nav.switchLang': { so: 'English', en: 'Soomaali' },

  // Common UI
  'common.loading': { so: 'Fadlan sug...', en: 'Please wait...' },
  'common.submit': { so: 'Gudbi', en: 'Submit' },
  'common.cancel': { so: 'Ka Noqo', en: 'Cancel' },
  'common.confirm': { so: 'Xaqiiji', en: 'Confirm' },
  'common.save': { so: 'Keydi', en: 'Save' },
  'common.copied': { so: 'Waa la koobiyeeyay!', en: 'Copied to clipboard!' },
  'common.copy': { so: 'Koobiyeey', en: 'Copy' },
  'common.close': { so: 'Xir', en: 'Close' },
  'common.share': { so: 'La wadaag', en: 'Share' },
  'common.status': { so: 'Xaaladda', en: 'Status' },
  'common.completed': { so: 'Dhammaystiran', en: 'Completed' },
  'common.pending': { so: 'Dhiman', en: 'Pending' },
  'common.success': { so: 'Guul', en: 'Success' },
  'common.error': { so: 'Khalad ayaa dhacay', en: 'An error occurred' },
  'common.allRightsReserved': { so: 'Dhammaan xuquuqdu way dhowran tahay', en: 'All rights reserved' },
  'common.terms': { so: 'Shuruudaha & Xeerarka', en: 'Terms & Conditions' },
  'common.privacy': { so: 'Siyaasadda Xogta', en: 'Privacy Policy' },

  // Hero & Announcement Banner (page.tsx)
  'hero.bannerTag': { so: 'FURSAD GAAR AH OO KU EG WAQTI GAABAN', en: 'LIMITED TIME SPECIAL OFFER' },
  'hero.title': { so: 'Ka Qaybgal Ololaha Calafdoon & Ku Guuleyso', en: 'Join Calafdoon Campaign & Win' },
  'hero.subtitle': { so: 'Dhamaystir hawlaha fudud ee hoose si aad isla markiiba ugu hesho lacagta EVC Plus lambarkaaga!', en: 'Complete simple tasks below to instantly receive your EVC Plus prize on your phone!' },
  'hero.verifiedBadge': { so: 'Toos EVC Plus Loogu Shubayo', en: 'Direct EVC Plus Payout' },

  // Timer
  'timer.title': { so: 'Waqtiga Ka Haray Ololaha', en: 'Campaign Countdown Timer' },
  'timer.subtitle': { so: 'Ololuhu wuxuu ku eg yahay waqtiga hoos ku xusan. Ka faa\'iidayso ka hor inta uusan dhicin!', en: 'The campaign will end at the specified time. Don\'t miss out before it expires!' },
  'timer.days': { so: 'Maalmood', en: 'Days' },
  'timer.hours': { so: 'Saacadood', en: 'Hours' },
  'timer.minutes': { so: 'Daqiiqo', en: 'Minutes' },
  'timer.seconds': { so: 'Ilbiriqsi', en: 'Seconds' },
  'timer.ended': { so: 'Waqtigii Ololaha wuu Dhamaaday!', en: 'Campaign Timer Has Ended!' },

  // Funnel Steps
  'step1.badge': { so: 'Tallaabada 1aad ee 4', en: 'Step 1 of 4' },
  'step1.title': { so: 'Daawo Muuqaalka Hordhaca ah', en: 'Watch The Introductory Video' },
  'step1.desc': { so: 'Fadlan daawo muuqaalka gaaban si aad u fahamto habka aad ugu guuleysan karto $', en: 'Please watch this short video to understand how you can win $' },
  'step1.btn': { so: 'Daawo Hadda & Sii Soco', en: 'Watch Now & Continue' },

  'step2.badge': { so: 'Tallaabada 2aad ee 4', en: 'Step 2 of 4' },
  'step2.title': { so: 'Gali Lambarkaaga Taleefanka (EVC Plus)', en: 'Enter Your Phone Number (EVC Plus)' },
  'step2.desc': { so: 'Gali lambarkaaga Hormuud EVC Plus si abaalmarinta toos looguugu soo diro marka aad shuruudaha buuxiso.', en: 'Enter your Hormuud EVC Plus number so the reward is directly sent to you once requirements are met.' },
  'step2.placeholder': { so: 'Tusaale: 61xxxxxxx ama 061xxxxxxx', en: 'Example: 61xxxxxxx or 061xxxxxxx' },
  'step2.btn': { so: 'Xaqiiji & Gudbi Lambarka', en: 'Verify & Submit Number' },
  'step2.invalidPhone': { so: 'Fadlan gali lambar Soomaali sax ah (Hormuud/EVC Plus)', en: 'Please enter a valid Somali phone number (Hormuud/EVC Plus)' },

  'step3.badge': { so: 'Tallaabada 3aad ee 4', en: 'Step 3 of 4' },
  'step3.title': { so: 'Xaqiijinta Xogtaada & Server-ka', en: 'Verifying Information & Syncing' },
  'step3.desc': { so: 'Fadlan dhowr ilbiriqsi sug inta uu nidaamku hubinayo lambarkaaga...', en: 'Please wait a few seconds while our system verifies your phone number...' },

  'step4.badge': { so: 'Tallaabada 4aad ee 4 (Ugu Dambaysa)', en: 'Step 4 of 4 (Final Step)' },
  'step4.title': { so: 'Dhamaystir Hawlaha si aad u Qaadato', en: 'Complete Tasks to Claim' },
  'step4.desc': { so: 'Si aad u hesho lacagtaada $ iyo jaaniskan weyn, fadlan buuxi 4-ta hawlood ee hoose:', en: 'To claim your $ reward and your special chance, please complete the 4 steps below:' },

  // Tasks
  'task1.title': { so: '1. Degso App-ka Calafdoon', en: '1. Download Calafdoon App' },
  'task1.desc': { so: 'Ku soo degso Google Play Store oo fur si nidaamku kuugu diiwaangeliyo.', en: 'Download from Google Play Store and open so the system registers your device.' },
  'task1.btn': { so: 'Degso Play Store', en: 'Download on Play Store' },

  'task2.title': { so: '2. La Wadaag Asxaabtaada', en: '2. Share with Friends' },
  'task2.desc': { so: 'La wadaag xiriiriyahaaga ugu yaraan qof si ay u soo booqdaan bogga.', en: 'Share your referral link with at least people so they visit the page.' },
  'task2.progress': { so: 'Qof ee aad keentay', en: 'People referred' },
  'task2.shareWhatsapp': { so: 'Wadaag WhatsApp', en: 'Share on WhatsApp' },
  'task2.shareTelegram': { so: 'Wadaag Telegram', en: 'Share on Telegram' },
  'task2.copyLink': { so: 'Koobiyeey Link-gaaga', en: 'Copy Your Referral Link' },

  'task3.title': { so: '3. Ku Xirnow Bogga Facebook', en: '3. Follow Our Facebook Page' },
  'task3.desc': { so: 'Like iyo Follow saar bogga Calafdoon si aad ula socoto shaacinta natiijada iyo wararka cusub.', en: 'Like and follow the Calafdoon Facebook page to follow winner announcements and updates.' },
  'task3.btn': { so: 'Fur Bogga Facebook', en: 'Open Facebook Page' },

  // Task 4: Lucky Number
  'task4.title': { so: '4. Dooro Lambarkaaga Nasiibka (1 - 100)', en: '4. Choose Your Lucky Number (1 - 100)' },
  'task4.desc': { so: 'Waxaad haysataa 1 JAANIS oo kaliya oo aad ku doorato lambarkaaga nasiibka. Marka aad doorato dib looma beddeli karo!', en: 'You have ONLY 1 CHANCE to pick your lucky number. Once picked, it is locked and cannot be changed!' },
  'task4.pickBtn': { so: '🎯 Dooro Lambarkaaga (1 Jaanis)', en: '🎯 Pick Your Number (1 Chance)' },
  'task4.lockedBtn': { so: '🔒 Waa Xiran Yahay (1 Jaanis Waad Isticmaashay)', en: '🔒 Locked (1 Chance Used)' },
  'task4.winnerAnnouncementNote': { so: '🏆 Qofka guuleysta waxaa toos loogu dhawaaqi doonaa marka uu saacadda ololuhu dhamaado.', en: '🏆 The winner will be announced automatically when the campaign countdown ends.' },
  'task4.yourNumber': { so: 'Lambarkaaga Nasiibka:', en: 'Your Lucky Number:' },

  // Lucky Number Modal
  'luckyModal.title': { so: 'Dooro Lambarkaaga Nasiibka (1 - 1,000)', en: 'Choose Your Lucky Number (1 - 1,000)' },
  'luckyModal.note': { so: '⚠️ Digniin: Waxaad haysataa 1 JAANIS oo kaliya! Marka aad xaqiijiso lambarkan dib dambe uma beddeli kartid.', en: '⚠️ Notice: You have ONLY 1 CHANCE! Once confirmed, this number is permanently locked.' },
  'luckyModal.inputLabel': { so: 'Gali Lambar (1 ilaa 1,000):', en: 'Enter Number (1 to 1,000):' },
  'luckyModal.randomBtn': { so: '🎲 Nambar Nasiib ah (Random)', en: '🎲 Pick Random Number' },
  'luckyModal.popular': { so: 'Lambarrada Caanka ah:', en: 'Popular Picks:' },
  'luckyModal.confirmBtn': { so: '🔒 Xaqiiji & Xir Lambarkan', en: '🔒 Confirm & Lock This Number' },
  'luckyModal.invalidMsg': { so: 'Fadlan dooro lambar u dhexeeya 1 ilaa 1,000', en: 'Please choose a valid number between 1 and 1,000' },

  // Claim Button
  'claim.button': { so: 'QAADO', en: 'CLAIM' },
  'claim.evcReward': { so: 'EVC PLUS HADDA', en: 'EVC PLUS NOW' },
  'claim.tasksRemaining': { so: 'Fadlan dhamaystir dhammaan hawlaha kore si badhanku kuugu furmo', en: 'Please complete all tasks above to unlock the claim button' },
  'claim.congratsTitle': { so: 'Hambalyo! Dalabkaagu Wuu Guuleystay', en: 'Congratulations! Your Request Was Successful' },
  'claim.congratsDesc': { so: 'Lacagtaada $ EVC Plus waxaa loo dirayaa lambarkaaga ', en: 'Your $ EVC Plus reward is being sent to your phone number ' },

  // Comments Section
  'comments.title': { so: 'Faallooyinka & Aragtida Dadweynaha', en: 'Community Comments & Feedback' },
  'comments.subtitle': { so: 'Eeg dadka ka faa\'iidaystay ololahan iyo fikradahooda', en: 'See feedback from community members who joined this campaign' },
  'comments.addComment': { so: 'Ku dar faalladaada', en: 'Add your comment' },
  'comments.namePlaceholder': { so: 'Magacaaga oo buuxa...', en: 'Your full name...' },
  'comments.textPlaceholder': { so: 'Maxaad ka leedahay adeegga Calafdoon ama ololahan?...', en: 'Share your thoughts on Calafdoon or this campaign...' },
  'comments.postBtn': { so: 'Dir Faallada', en: 'Post Comment' },
  'comments.likes': { so: 'Jecayl', en: 'Likes' },

  // FAQs Section
  'faq.title': { so: 'Su\'aalaha Badanaa La Isweydiiyo (FAQ)', en: 'Frequently Asked Questions (FAQ)' },
  'faq.q1': { so: 'Sideen ku helayaa lacagta EVC Plus?', en: 'How do I receive the EVC Plus payment?' },
  'faq.a1': { so: 'Marka aad dhamaystirto dhammaan hawlaha (soo dejinta app-ka, wadaagista asxaabta, follow-ga Facebook iyo doorashada lambarkaaga nasiibka), lacagta waxaa toos loogu shubayaa lambarkii Hormuud ee aad gelisay.', en: 'Once you complete all required tasks (downloading the app, sharing with friends, following the Facebook page, and picking your lucky number), the reward is sent directly to your registered Hormuud phone number.' },
  'faq.q2': { so: 'Intee jeer ayaan dooran karaa Lambarka Nasiibka?', en: 'How many times can I pick a Lucky Number?' },
  'faq.a2': { so: 'Qof kasta wuxuu haystaa 1 JAANIS oo kaliya. Marka aad doorato lambarkaaga, nidaamku wuu xirayaa oo dib looma beddeli karo si qof walba caddaalad ugu helo.', en: 'Each participant has ONLY 1 CHANCE. Once selected, your lucky number is locked and cannot be changed to ensure fairness for all.' },
  'faq.q3': { so: 'Goormaa lagu dhawaaqayaa guuleystaha Nambarka Nasiibka?', en: 'When will the Lucky Draw winner be announced?' },
  'faq.a3': { so: 'Guuleystaha waxaa lagu dhawaaqi doonaa isla marka uu dhamaado waqtiga saacadda ololaha (Countdown Timer).', en: 'The lucky draw winner will be announced right after the campaign countdown timer reaches zero.' },
  'faq.q4': { so: 'Ma run baa in app-ka Calafdoon uu yahay mid Halal ah?', en: 'Is Calafdoon App truly 100% Halal?' },
  'faq.a4': { so: 'Haa, Calafdoon waa madal si buuxda ugu hoggaansan shareecada Islaamka, xiriirka mas\'uulka (Wali) iyo xijaabinta xogta shakhsiga ah.', en: 'Yes, Calafdoon is fully compliant with Islamic principles, including Wali guardian consent and strict profile privacy.' },

  // Admin Portal (admin/page.tsx)
  'admin.title': { so: 'Xarunta Maamulka Calafdoon', en: 'Calafdoon Admin Portal' },
  'admin.loginTitle': { so: 'Gelida Xarunta Maamulka', en: 'Admin Portal Login' },
  'admin.loginDesc': { so: 'Fadlan geli PIN-ka maamulka si aad u furto dashboard-ka.', en: 'Please enter the admin PIN to access the dashboard.' },
  'admin.pinPlaceholder': { so: 'Gali PIN-ka Maamulka...', en: 'Enter Admin PIN...' },
  'admin.loginBtn': { so: 'Gal Maamulka', en: 'Sign In to Dashboard' },
  'admin.wrongPin': { so: 'PIN-ku waa khalad!', en: 'Incorrect Admin PIN!' },
  'admin.logout': { so: 'Ka Bax', en: 'Sign Out' },
  'admin.tabCampaign': { so: '⚙️ Xarunta Ololaha & Timer-ka', en: '⚙️ Unified Campaign Hub' },
  'admin.tabUsers': { so: '👥 Isticmaalayaasha & Referral', en: '👥 Users & Referrals' },
  'admin.tabClicks': { so: '📊 Dhaqdhaqaaqa Gujisyada', en: '📊 Click Tracking' },
  'admin.tabReports': { so: '📈 Warbixinta Guud', en: '📈 Reports & Analytics' },
  'admin.saveSettings': { so: 'Keydi Xogta Ololaha', en: 'Save Campaign Settings' },
  'admin.settingsSaved': { so: 'Xogta si guul leh ayaa loo keydiyay!', en: 'Settings saved successfully!' },
  'admin.autoCalc': { so: '🔄 Toos u Xisaabi (Auto Calc)', en: '🔄 Auto Calculate (Hours & Mins)' },
  'admin.winningNumberSection': { so: 'Shaacinta Guuleystaha Nambarka Nasiibka', en: 'Lucky Draw Winner Announcement' },
  'admin.selectRandomWinner': { so: '🎲 Xulo Nambar Random', en: '🎲 Pick Random Number' },
  'admin.announceWinnerBtn': { so: '🏆 KU DHAWAAQ GUULEYSTAHA', en: '🏆 ANNOUNCE WINNER' },
  'admin.resetWinner': { so: 'Dib u celi Natiijada', en: 'Reset Lottery' },
  'admin.totalUsers': { so: 'Wadarta Dadka', en: 'Total Users' },
  'admin.totalClicks': { so: 'Wadarta Gujisyada', en: 'Total Clicks' },
  'admin.completedUsers': { so: 'Kuwa Dhamaystiray', en: 'Completed Users' },
  'admin.rewardAmount': { so: 'Cadadka Abaalmarinta ($)', en: 'Reward Amount ($)' },
  'admin.targetCount': { so: 'Tirada Bartilmaameedka', en: 'Target Count' },

  // Matrimony Page (matrimony/page.tsx)
  'matrimony.title': { so: 'Calafdoon — Madal Halal ah oo loogu talagalay Guurka Soomaalida', en: 'Calafdoon — Halal Matrimony Platform for Somalis' },
  'matrimony.heroHeadline': { so: 'Hel Qofkii Nolosha kula Wadaagi Lahaa Hanaan Xalaal ah', en: 'Find Your Life Partner Through Halal Islamic Principles' },
  'matrimony.heroDesc': { so: 'Calafdoon waxay isku xirtaa gabdhaha iyo wiilasha Soomaaliyeed ee diyaar u ah guurka, adigoo dooran kara da\'da, magaalada, diinta, dhaqanka iyo xogta mas\'uulka (Wali).', en: 'Calafdoon connects Somali sisters and brothers seeking marriage, with filters for age, location, religious commitment, values, and guardian (Wali) contact.' },
  'matrimony.createProfile': { so: 'Abuur Profile Cusub', en: 'Create New Profile' },
  'matrimony.allCandidates': { so: 'Musharixiinta Guurka', en: 'Matrimony Candidates' },
  'matrimony.verifiedBadge': { so: '100% Halal & La Xaqiijiyay', en: '100% Halal & Verified' },
  'matrimony.waliBadge': { so: 'Xiriirka Mas\'uulka (Wali)', en: 'Guardian (Wali) System' },

  // Campaign Wizard Page (campaign/page.tsx)
  'campWizard.title': { so: 'Ololaha Gaarka ah ee Calafdoon', en: 'Calafdoon Special Promotional Campaign' },
  'campWizard.introDesc': { so: 'Kusoo dhowow ololaha fursadda gaarka ah! Ka jawaab dhowr su\'aalood oo fudud si aad u hesho fursadaada.', en: 'Welcome to our special promotion! Answer a few quick questions to qualify.' },
  'campWizard.startBtn': { so: 'Bilow Hadda', en: 'Start Now' },
  'campWizard.cityQuestion': { so: 'Magaaladee ayaad ku nooshahay hadda?', en: 'Which city are you currently located in?' },
  'campWizard.ageQuestion': { so: 'Waa maxay kooxda da\'daada?', en: 'What is your age group?' },
  'campWizard.next': { so: 'Sii Soco', en: 'Continue' },
  'campWizard.finish': { so: 'Dhammee', en: 'Complete' },
};
