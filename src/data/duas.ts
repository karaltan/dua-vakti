import { DuaTheme, QuranDua } from '../types';
import { EXTRA_QURAN_DUAS } from './extraDuas';

export const DUA_THEMES: DuaTheme[] = [
  'Huzur',
  'Bağışlanma',
  'Aile',
  'İlim',
  'Sabır',
  'Korunma',
  'Hidayet',
  'Şükür',
  'Şifa',
];

/**
 * Kur'an-ı Kerim'de geçen duaların tamamı (islamveihsan.com/kuranda-gecen-dualar.html
 * listesindeki tüm sure duaları, Nazar Duası, Yolculuk Duaları ve Şifa Ayetleri dahil).
 */
const CORE_QURAN_DUAS: QuranDua[] = [
  {
    id: 'fatiha-1-7',
    surah: 'Fâtiha Suresi',
    ayah: '1-7. Ayetler',
    theme: 'Hidayet',
    arabic:
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
    transliteration:
      'Bismillâhirrahmânirrahîm. Elhamdü lillâhi rabbi’l-âlemîn. Errahmânirrahîm. Mâliki yevmi’d-dîn. İyyâke na’büdü ve iyyâke neste’în. İhdina’s-sırâta’l-müstakîm. Sırâtallezîne en’amte aleyhim ğayri’l-mağdûbi aleyhim ve le’d-dâllîn.',
    translation:
      'Rahmân ve rahîm olan Allah’ın adıyla. Hamd, âlemlerin Rabbi Allah’a mahsustur. O, rahmândır ve rahîmdir. Ceza gününün mâlikidir. (Rabbimiz!) Ancak sana kulluk ederiz ve yalnız senden medet umarız. Bize doğru yolu göster. Kendilerine lütuf ve ikramda bulunduğun kimselerin yolunu; gazaba uğramışların ve sapmışların yolunu değil!',
    shortSummary: 'Doğru yola hidayet ve yalnız Allah’tan yardım dileme duası.',
  },
  {
    id: 'bakara-67',
    surah: 'Bakara Suresi',
    ayah: '67. Ayet',
    theme: 'Korunma',
    arabic: 'أَعُوذُ بِاللَّهِ أَنْ أَكُونَ مِنَ الْجَاهِلِينَ',
    transliteration: 'Eûzü billâhi en ekûne mine’l-câhilîn.',
    translation: 'Cahillerden olmaktan Allah’a sığınırım.',
    shortSummary: 'Cehaletten ve ölçüsüzlükten Allah’a sığınma duası.',
  },
  {
    id: 'bakara-127',
    surah: 'Bakara Suresi',
    ayah: '127. Ayet',
    theme: 'Şükür',
    arabic: 'رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ',
    transliteration: 'Rabbenâ tekabbel minnâ inneke ente’s-semîu’l-alîm.',
    translation:
      'Ey Rabbimiz! Bizden kabul buyur! Şüphesiz sen hakkıyla işitensin, hakkıyla bilensin.',
    shortSummary: 'Yapılan hayır ve ibadetlerin kabulü için dua.',
  },
  {
    id: 'bakara-128',
    surah: 'Bakara Suresi',
    ayah: '128. Ayet',
    theme: 'Aile',
    arabic:
      'رَبَّنَا وَاجْعَلْنَا مُسْلِمَيْنِ لَكَ وَمِن ذُرِّيَّتِنَا أُمَّةً مُّسْلِمَةً لَّكَ وَأَرِنَا مَنَاسِكَنَا وَتُبْ عَلَيْنَا ۖ إِنَّكَ أَنتَ التَّوَّابُ الرَّحِيمُ',
    transliteration:
      'Rabbenâ vec’alnâ müslimeyni leke ve min zürriyyetinâ ümmeten müslimeten leke ve erinâ menâsikenâ ve tüb aleynâ inneke ente’t-tevvâbü’r-rahîm.',
    translation:
      'Ey Rabbimiz! Bizi sana boyun eğenlerden kıl, neslimizden de sana itaat eden bir ümmet çıkar, bize ibadet usullerimizi göster, tevbemizi kabul et; zira tevbeleri çokça kabul eden, çok merhametli olan ancak sensin.',
    shortSummary: 'Teslimiyet, hayırlı nesil ve tövbenin kabulü duası.',
  },
  {
    id: 'bakara-201',
    surah: 'Bakara Suresi',
    ayah: '201. Ayet',
    theme: 'Huzur',
    arabic:
      'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    transliteration:
      'Rabbenâ âtinâ fi’d-dünyâ haseneten ve fi’l-âhireti haseneten ve kınâ azâbe’n-nâr.',
    translation:
      'Ey Rabbimiz! Bize dünyada da iyilik ver, ahirette de iyilik ver. Bizi cehennem azabından koru!',
    shortSummary: 'Dünya ve ahiret iyiliği, cehennem azabından korunma duası.',
  },
  {
    id: 'bakara-250',
    surah: 'Bakara Suresi',
    ayah: '250. Ayet',
    theme: 'Sabır',
    arabic:
      'رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا وَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ',
    transliteration:
      'Rabbenâ efriğ aleynâ sabren ve sebbit akdâmenâ vensurnâ ale’l-kavmi’l-kâfirîn.',
    translation:
      'Ey Rabbimiz! Üzerimize sabır yağdır, ayaklarımızı sağlam bastır ve şu kâfir kavme karşı bize yardım et.',
    shortSummary: 'Zorluk karşısında sabır, sebat ve yardım dileme duası.',
  },
  {
    id: 'bakara-286',
    surah: 'Bakara Suresi',
    ayah: '286. Ayet',
    theme: 'Bağışlanma',
    arabic:
      'رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنتَ مَوْلَانَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ',
    transliteration:
      'Rabbenâ lâ tüâhiznâ in nesînâ ev ahta’nâ, rabbenâ ve lâ tahmil aleynâ isran kemâ hameltehû alellezîne min kablinâ, rabbenâ ve lâ tühammilnâ mâ lâ tâkate lenâ bihî, va’fü annâ vağfir lenâ verhamnâ, ente mevlânâ fensurnâ ale’l-kavmi’l-kâfirîn.',
    translation:
      'Rabbimiz! Unutursak veya hataya düşersek bizi sorumlu tutma. Ey Rabbimiz! Bizden öncekilere yüklediğin gibi bize de ağır bir yük yükleme. Ey Rabbimiz! Bize gücümüzün yetmediği işler de yükleme! Bizi affet! Bizi bağışla! Bize acı! Sen bizim mevlâmızsın. Kâfirler topluluğuna karşı bize yardım et!',
    shortSummary: 'Af, bağışlanma, merhamet ve ağır yüklerden korunma duası.',
  },
  {
    id: 'al-i-imran-8',
    surah: 'Âl-i İmrân Suresi',
    ayah: '8. Ayet',
    theme: 'Hidayet',
    arabic:
      'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً ۚ إِنَّكَ أَنتَ الْوَهَّابُ',
    transliteration:
      'Rabbenâ lâ tüziğ kulûbenâ ba’de iz hedeytenâ ve heb lenâ min ledünke rahmeten, inneke ente’l-vehhâb.',
    translation:
      'Rabbimiz! Bizi hidayete erdirdikten sonra kalplerimizi eğriltme. Bize katından bir rahmet bahşet. Şüphesiz sen çok bahşedensin.',
    shortSummary: 'Kalbin hidayet üzere sabit kalması ve rahmet dileme duası.',
  },
  {
    id: 'al-i-imran-38',
    surah: 'Âl-i İmrân Suresi',
    ayah: '38. Ayet',
    theme: 'Aile',
    arabic: 'رَبِّ هَبْ لِي مِن لَّدُنكَ ذُرِّيَّةً طَيِّبَةً ۖ إِنَّكَ سَمِيعُ الدُّعَاءِ',
    transliteration:
      'Rabbi heb lî min ledünke zürriyyeten tayyibeten, inneke semîu’d-duâ.',
    translation:
      'Rabbim! Bana katından temiz bir nesil bahşet. Şüphesiz sen duayı hakkıyla işitensin.',
    shortSummary: 'Hz. Zekeriyya’nın temiz ve hayırlı nesil duası.',
  },
  {
    id: 'araf-23',
    surah: 'A’râf Suresi',
    ayah: '23. Ayet',
    theme: 'Bağışlanma',
    arabic:
      'رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ',
    transliteration:
      'Rabbenâ zalemnâ enfüsenâ ve in lem tağfir lenâ ve terhamnâ lenekûnenne mine’l-hâsirîn.',
    translation:
      'Ey Rabbimiz! Biz kendimize zulmettik, eğer bizi bağışlamaz ve bize acımazsan mutlaka ziyân edenlerden oluruz.',
    shortSummary: 'Hz. Âdem ve Hz. Havva’nın samimi tövbe duası.',
  },
  {
    id: 'araf-47',
    surah: 'A’râf Suresi',
    ayah: '47. Ayet',
    theme: 'Korunma',
    arabic: 'رَبَّنَا لَا تَجْعَلْنَا مَعَ الْقَوْمِ الظَّالِمِينَ',
    transliteration: 'Rabbenâ lâ tec’alnâ mea’l-kavmi’z-zâlimîn.',
    translation: 'Ey Rabbimiz! Bizi zalimler topluluğu ile beraber bulundurma!',
    shortSummary: 'Zalimlerle beraber olmaktan korunma duası.',
  },
  {
    id: 'araf-126',
    surah: 'A’râf Suresi',
    ayah: '126. Ayet',
    theme: 'Sabır',
    arabic: 'رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَتَوَفَّنَا مُسْلِمِينَ',
    transliteration: 'Rabbenâ efriğ aleynâ sabren ve teveffenâ müslimîn.',
    translation:
      'Ey Rabbimiz! Üzerimize sabır yağdır ve müslüman olarak bizim canımızı al.',
    shortSummary: 'Sabır ve imanla teslimiyet duası.',
  },
  {
    id: 'araf-155',
    surah: 'A’râf Suresi',
    ayah: '155. Ayet',
    theme: 'Bağışlanma',
    arabic: 'أَنتَ وَلِيُّنَا فَاغْفِرْ لَنَا وَارْحَمْنَا ۖ وَأَنتَ خَيْرُ الْغَافِرِينَ',
    transliteration:
      'Ente veliyyünâ fağfir lenâ verhamnâ ve ente hayru’l-ğâfirîn.',
    translation:
      'Sen bizim sahibimizsin, bizi bağışla ve bize acı! Sen bağışlayanların en iyisisin!',
    shortSummary: 'Allah’ın dostluğuna sığınma ve bağışlanma duası.',
  },
  {
    id: 'araf-156',
    surah: 'A’râf Suresi',
    ayah: '156. Ayet',
    theme: 'Huzur',
    arabic: 'وَاكْتُبْ لَنَا فِي هَٰذِهِ الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ إِنَّا هُدْنَا إِلَيْكَ',
    transliteration:
      'Vektüb lenâ fî hâzihi’d-dünyâ haseneten ve fi’l-âhireti innâ hüdnâ ileyk.',
    translation:
      'Bize bu dünyada da iyilik yaz, ahirette de. Şüphesiz biz sana döndük.',
    shortSummary: 'Dünya ve ahirette iyilik yazılması için dua.',
  },
  {
    id: 'yunus-85',
    surah: 'Yûnus Suresi',
    ayah: '85. Ayet',
    theme: 'Korunma',
    arabic: 'عَلَى اللَّهِ تَوَكَّلْنَا رَبَّنَا لَا تَجْعَلْنَا فِتْنَةً لِّلْقَوْمِ الظَّالِمِينَ',
    transliteration:
      'Alallâhi tevekkelnâ, rabbenâ lâ tec’alnâ fitneten li’l-kavmi’z-zâlimîn.',
    translation:
      'Biz yalnız Allah’a tevekkül ettik. Ey Rabbimiz, bizi zalimler topluluğunun baskı ve şiddetine maruz bırakma!',
    shortSummary: 'Tevekkül ve zalimlerin baskısından korunma duası.',
  },
  {
    id: 'hud-41',
    surah: 'Hûd Suresi',
    ayah: '41. Ayet',
    theme: 'Korunma',
    arabic: 'بِسْمِ اللَّهِ مَجْرَاهَا وَمُرْسَاهَا ۚ إِنَّ رَبِّي لَغَفُورٌ رَّحِيمٌ',
    transliteration:
      'Bismillâhi mecrâhâ ve mürsâhâ, inne rabbî le ğafûrun rahîm.',
    translation:
      'O’nun yürümesi ve durması Allah’ın adıyladır. Rabbim bağışlar ve merhamet eder.',
    shortSummary: 'Gemiye ve yolculuğa çıkarken okunacak selamet duası.',
  },
  {
    id: 'hud-47',
    surah: 'Hûd Suresi',
    ayah: '47. Ayet',
    theme: 'İlim',
    arabic:
      'رَبِّ إِنِّي أَعُوذُ بِكَ أَنْ أَسْأَلَكَ مَا لَيْسَ لِي بِهِ عِلْمٌ ۖ وَإِلَّا تَغْفِرْ لِي وَتَرْحَمْنِي أَكُن مِّنَ الْخَاسِرِينَ',
    transliteration:
      'Rabbi innî eûzü bike en es’eleke mâ leyse lî bihî ilmün, ve illâ tağfir lî ve terhamnî ekün mine’l-hâsirîn.',
    translation:
      'Rabbim! Şüphesiz ben senden hakkında bilgim olmayan şeyi istemekten sana sığınırım. Eğer beni bağışlamaz ve bana acımazsan, şüphesiz ziyana uğrayanlardan olurum.',
    shortSummary: 'Bilinçli isteme, tevazu ve ilahi merhamet duası.',
  },
  {
    id: 'hud-88',
    surah: 'Hûd Suresi',
    ayah: '88. Ayet',
    theme: 'Huzur',
    arabic: 'وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ ۚ عَلَيْهِ تَوَكَّلْتُ وَإِلَيْهِ أُنِيبُ',
    transliteration:
      'Ve mâ tevfîkî illâ billâh, aleyhi tevekkeltü ve ileyhi ünîb.',
    translation:
      'Başarım ancak Allah’ın yardımı iledir. Ben yalnızca O’na dayandım ve ancak O’na döneceğim.',
    shortSummary: 'İşlerde başarı, tevekkül ve Allah’a yöneliş duası.',
  },
  {
    id: 'yusuf-101',
    surah: 'Yûsuf Suresi',
    ayah: '101. Ayet',
    theme: 'Hidayet',
    arabic: 'تَوَفَّنِي مُسْلِمًا وَأَلْحِقْنِي بِالصَّالِحِينَ',
    transliteration: 'Teveffenî müslimen ve elhıknî bi’s-sâlihîn.',
    translation:
      '(Ey Rabbim!) Beni müslüman olarak vefât ettir ve beni sâlihler arasına kat!',
    shortSummary: 'Hz. Yusuf’un imanla son nefes ve salihlerle beraberlik duası.',
  },
  {
    id: 'ibrahim-40',
    surah: 'İbrâhîm Suresi',
    ayah: '40. Ayet',
    theme: 'Aile',
    arabic: 'رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ',
    transliteration:
      'Rabbic’alnî mukîme’s-salâti ve min zürriyyetî rabbenâ ve tekabbel duâi.',
    translation:
      'Ey Rabbim! Beni ve soyumdan gelecekleri namazı devamlı kılanlardan eyle; ey Rabbimiz! Duamı kabul et!',
    shortSummary: 'Namazda devamlılık, hayırlı soy ve duanın kabulü duası.',
  },
  {
    id: 'ibrahim-41',
    surah: 'İbrâhîm Suresi',
    ayah: '41. Ayet',
    theme: 'Bağışlanma',
    arabic: 'رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ',
    transliteration:
      'Rabbenağfir lî ve li-vâlideyye ve li’l-mü’minîne yevme yekûmü’l-hisâb.',
    translation:
      'Ey Rabbimiz! (Amellerin) hesap olunacağı gün beni, ana-babamı ve müminleri bağışla!',
    shortSummary: 'Kendimiz, anne-babamız ve bütün müminler için bağışlanma duası.',
  },
  {
    id: 'isra-24',
    surah: 'İsrâ Suresi',
    ayah: '24. Ayet',
    theme: 'Aile',
    arabic: 'رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    transliteration: 'Rabbirhamhümâ kemâ rabbeyânî sağîrâ.',
    translation:
      'Rabbim! Küçüklüğümde onlar beni nasıl yetiştirmişlerse, şimdi de sen onlara (öyle) rahmet et!',
    shortSummary: 'Anne ve baba için şükran ve merhamet duası.',
  },
  {
    id: 'isra-80',
    surah: 'İsrâ Suresi',
    ayah: '80. Ayet',
    theme: 'Huzur',
    arabic:
      'رَّبِّ أَدْخِلْنِي مُدْخَلَ صِدْقٍ وَأَخْرِجْنِي مُخْرَجَ صِدْقٍ وَاجْعَل لِّي مِن لَّدُنكَ سُلْطَانًا نَّصِيرًا',
    transliteration:
      'Rabbi edhılnî müdhale sıdkın ve ahricnî muhrace sıdkın vec’al lî min ledünke sultânen nasîrâ.',
    translation:
      'Rabbim! Gireceğim yere dürüstlükle girmemi sağla; çıkacağım yerden de dürüstlükle çıkmamı sağla. Bana tarafından, hakkıyla yardım edici bir kuvvet ver.',
    shortSummary: 'Her yeni başlangıç ve iş için doğruluk ve destek duası.',
  },
  {
    id: 'kehf-10',
    surah: 'Kehf Suresi',
    ayah: '10. Ayet',
    theme: 'Hidayet',
    arabic: 'رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا',
    transliteration:
      'Rabbenâ âtinâ min ledünke rahmeten ve heyyi’ lenâ min emrinâ raşedâ.',
    translation:
      'Ey Rabbimiz! Bize katından bir rahmet ver ve içinde bulunduğumuz şu durumda bize kurtuluş ve doğruluğa ulaşmayı kolaylaştır.',
    shortSummary: 'İşlerde doğru yol, kurtuluş ve ilahi rahmet duası.',
  },
  {
    id: 'kehf-24',
    surah: 'Kehf Suresi',
    ayah: '24. Ayet',
    theme: 'Hidayet',
    arabic: 'عَسَىٰ أَن يَهْدِيَنِ رَبِّي لِأَقْرَبَ مِنْ هَٰذَا رَشَدًا',
    transliteration: 'Asâ en yehdiyeni rabbî li-akrabe min hâzâ raşedâ.',
    translation: 'Umarım Rabbim beni, bundan daha doğru olana ulaştırır.',
    shortSummary: 'En doğruya ve hayırlı olana yönlendirilme duası.',
  },
  {
    id: 'taha-25-28',
    surah: 'Tâhâ Suresi',
    ayah: '25-28. Ayetler',
    theme: 'Huzur',
    arabic:
      'رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي ۝ يَفْقَهُوا قَوْلِي',
    transliteration:
      'Rabbişrah lî sadrî. Ve yessir lî emrî. Vahlül ukdeten min lisânî. Yefkahû kavlî.',
    translation:
      'Rabbim! Gönlüme ferahlık ver. İşimi bana kolaylaştır. Dilimdeki tutukluğu çöz. Ki sözümü anlasınlar.',
    shortSummary: 'Gönül ferahlığı, işlerde kolaylık ve güzel ifade duası.',
  },
  {
    id: 'taha-114',
    surah: 'Tâhâ Suresi',
    ayah: '114. Ayet',
    theme: 'İlim',
    arabic: 'رَّبِّ زِدْنِي عِلْمًا',
    transliteration: 'Rabbi zidnî ilmâ.',
    translation: 'Rabbim, ilmimi artır.',
    shortSummary: 'Faydalı ilmin ve anlayışın artması için dua.',
  },
  {
    id: 'enbiya-83',
    surah: 'Enbiyâ Suresi',
    ayah: '83. Ayet',
    theme: 'Sabır',
    arabic: 'أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ',
    transliteration: 'Ennî messeniye’d-durru ve ente erhamü’r-râhimîn.',
    translation:
      'Başıma bu dert geldi. Sen, merhametlilerin en merhametlisisin.',
    shortSummary: 'Hz. Eyyûb’un dert ve hastalık anında merhamet duası.',
  },
  {
    id: 'enbiya-87',
    surah: 'Enbiyâ Suresi',
    ayah: '87. Ayet',
    theme: 'Bağışlanma',
    arabic: 'لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ',
    transliteration: 'Lâ ilâhe illâ ente sübhâneke innî küntü mine’z-zâlimîn.',
    translation:
      'Senden başka hiçbir ilah yoktur. Seni tüm eksikliklerden tenzih ederim. Gerçekten ben kendine zulmedenlerden oldum.',
    shortSummary: 'Hz. Yunus’un sıkıntı anında okuduğu tesbih ve tövbe duası.',
  },
  {
    id: 'enbiya-89',
    surah: 'Enbiyâ Suresi',
    ayah: '89. Ayet',
    theme: 'Aile',
    arabic: 'رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنتَ خَيْرُ الْوَارِثِينَ',
    transliteration: 'Rabbi lâ tezernî ferden ve ente hayru’l-vârisîn.',
    translation:
      'Rabbim! Beni tek başıma bırakma. Sen varislerin en hayırlısısın.',
    shortSummary: 'Yalnız kalmama ve hayırlı mirasçılar dileme duası.',
  },
  {
    id: 'muminun-26',
    surah: 'Mü’minûn Suresi',
    ayah: '26. Ayet',
    theme: 'Sabır',
    arabic: 'رَبِّ انصُرْنِي بِمَا كَذَّبُونِ',
    transliteration: 'Rabbinsurnî bimâ kezzebûn.',
    translation: 'Rabbim! Beni yalanlamalarına karşı bana yardım et!',
    shortSummary: 'Haksızlığa ve yalanlanmaya karşı ilahi yardım duası.',
  },
  {
    id: 'muminun-29',
    surah: 'Mü’minûn Suresi',
    ayah: '29. Ayet',
    theme: 'Huzur',
    arabic: 'رَّبِّ أَنزِلْنِي مُنزَلًا مُّبَارَكًا وَأَنتَ خَيْرُ الْمُنزِلِينَ',
    transliteration: 'Rabbi enzilnî münzelen mübâraken ve ente hayru’l-münzilîn.',
    translation:
      'Ey Rabbim! Beni bereketli bir yere kondur. Sen konuk edenlerin en hayırlısısın.',
    shortSummary: 'Yolculukta, yeni evde veya işte bereket dileme duası.',
  },
  {
    id: 'muminun-97-98',
    surah: 'Mü’minûn Suresi',
    ayah: '97-98. Ayetler',
    theme: 'Korunma',
    arabic:
      'رَّبِّ أَعُوذُ بِكَ مِنْ هَمَزَاتِ الشَّيَاطِينِ ۝ وَأَعُوذُ بِكَ رَبِّ أَن يَحْضُرُونِ',
    transliteration:
      'Rabbi eûzü bike min hemezâti’ş-şeyâtîn. Ve eûzü bike rabbi en yahdurûn.',
    translation:
      'Ey Rabbim! Şeytanların vesveselerinden sana sığınırım. Ey Rabbim! Onların benim yanımda bulunmalarından da sana sığınırım.',
    shortSummary: 'Vesveselerden ve manevi kötülüklerden korunma duası.',
  },
  {
    id: 'muminun-109',
    surah: 'Mü’minûn Suresi',
    ayah: '109. Ayet',
    theme: 'Bağışlanma',
    arabic: 'رَبَّنَا آمَنَّا فَاغْفِرْ لَنَا وَارْحَمْنَا وَأَنتَ خَيْرُ الرَّاحِمِينَ',
    transliteration:
      'Rabbenâ âmennâ fağfir lenâ verhamnâ ve ente hayru’r-râhimîn.',
    translation:
      'Ey Rabbimiz! Biz inandık, bizi bağışla, bize merhamet et, sen merhamet edenlerin en hayırlısısın.',
    shortSummary: 'Bağışlanma ve sonsuz rahmete sığınma duası.',
  },
  {
    id: 'furkan-65',
    surah: 'Furkân Suresi',
    ayah: '65. Ayet',
    theme: 'Korunma',
    arabic: 'رَبَّنَا اصْرِفْ عَنَّا عَذَابَ جَهَنَّمَ ۖ إِنَّ عَذَابَهَا كَانَ غَرَامًا',
    transliteration:
      'Rabbenasrif annâ azâbe cehenneme inne azâbehâ kâne ğarâmâ.',
    translation:
      'Ey Rabbimiz! Bizden cehennem azabını uzaklaştır, gerçekten onun azabı sürekli bir helaktir!',
    shortSummary: 'Cehennem azabından korunma ve uzak tutulma duası.',
  },
  {
    id: 'furkan-74',
    surah: 'Furkân Suresi',
    ayah: '74. Ayet',
    theme: 'Aile',
    arabic:
      'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا',
    transliteration:
      'Rabbenâ heb lenâ min ezvâcinâ ve zürriyyâtinâ kurrate a’yünin vec’alnâ li’l-müttekîne imâmâ.',
    translation:
      'Rabbimiz! Bize gözümüzü aydınlatacak eşler ve zürriyetler bağışla ve bizi takvâ sahiplerine önder kıl!',
    shortSummary: 'Huzurlu aile, göz aydınlığı nesil ve örnek yaşam duası.',
  },
  {
    id: 'suara-83-85',
    surah: 'Şuarâ Suresi',
    ayah: '83-85. Ayetler',
    theme: 'İlim',
    arabic:
      'رَبِّ هَبْ لِي حُكْمًا وَأَلْحِقْنِي بِالصَّالِحِينَ ۝ وَاجْعَل لِّي لِسَانَ صِدْقٍ فِي الْآخِرِينَ ۝ وَاجْعَلْنِي مِن وَرَثَةِ جَنَّةِ النَّعِيمِ',
    transliteration:
      'Rabbi heb lî hükmen ve elhıknî bi’s-sâlihîn. Vec’al lî lisâne sıdkın fi’l-âhirîn. Vec’alnî min vereseti cenneti’n-naîm.',
    translation:
      'Ey Rabbim! Bana bir hikmet bahşet ve beni salih kimseler arasına kat. Sonra gelecekler arasında beni doğrulukla anılanlardan kıl. Beni Naîm cennetinin varislerinden eyle.',
    shortSummary: 'Hikmet, hayırlı anılış ve salihlerle beraberlik duası.',
  },
  {
    id: 'neml-19',
    surah: 'Neml Suresi',
    ayah: '19. Ayet',
    theme: 'Şükür',
    arabic:
      'رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَدْخِلْنِي بِرَحْمَتِكَ فِي عِبَادِكَ الصَّالِحِينَ',
    transliteration:
      'Rabbi evzi’nî en eşküra ni’metekelletî en’amte aleyye ve alâ vâlideyye ve en a’mele sâlihan terdâhü ve edhılnî bi-rahmetike fî ibâdike’s-sâlihîn.',
    translation:
      'Ey Rabbim! Beni; bana ve ana-babama verdiğin nimetlere şükretmeye ve razı olacağın salih ameller işlemeye sevk et ve beni rahmetinle salih kullarının arasına kat!',
    shortSummary: 'Nimetlere şükür ve salih amel dileme duası.',
  },
  {
    id: 'kasas-16',
    surah: 'Kasas Suresi',
    ayah: '16. Ayet',
    theme: 'Bağışlanma',
    arabic: 'رَبِّ إِنِّي ظَلَمْتُ نَفْسِي فَاغْفِرْ لِي',
    transliteration: 'Rabbi innî zalemtü nefsî fağfir lî.',
    translation: 'Rabbim! Doğrusu kendime zulmettim. Beni bağışla.',
    shortSummary: 'Kısa, öz ve samimi bağışlanma duası.',
  },
  {
    id: 'kasas-21',
    surah: 'Kasas Suresi',
    ayah: '21. Ayet',
    theme: 'Korunma',
    arabic: 'رَبِّ نَجِّنِي مِنَ الْقَوْمِ الظَّالِمِينَ',
    transliteration: 'Rabbi neccinî mine’l-kavmi’z-zâlimîn.',
    translation: 'Rabbim! Beni zalimler güruhundan kurtar.',
    shortSummary: 'Haksızlıktan ve zalim topluluktan kurtuluş duası.',
  },
  {
    id: 'kasas-24',
    surah: 'Kasas Suresi',
    ayah: '24. Ayet',
    theme: 'Şükür',
    arabic: 'رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ',
    transliteration: 'Rabbi innî limâ enzelte ileyye min hayrin fakîr.',
    translation: 'Rabbim! Bana göndereceğin her hayra muhtacım.',
    shortSummary: 'Hz. Musa’nın tevazu ile hayır ve rızık isteme duası.',
  },
  {
    id: 'saffat-100',
    surah: 'Sâffât Suresi',
    ayah: '100. Ayet',
    theme: 'Aile',
    arabic: 'رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ',
    transliteration: 'Rabbi heb lî mine’s-sâlihîn.',
    translation: 'Ey Rabbim! Bana sâlihlerden (hayırlı bir evlat) ihsan et!',
    shortSummary: 'Hz. İbrahim’in salih evlat dileme duası.',
  },
  {
    id: 'mumin-7-8',
    surah: 'Mü’min Suresi',
    ayah: '7-8. Ayetler',
    theme: 'Bağışlanma',
    arabic:
      'رَبَّنَا وَسِعْتَ كُلَّ شَيْءٍ رَّحْمَةً وَعِلْمًا فَاغْفِرْ لِلَّذِينَ تَابُوا وَاتَّبَعُوا سَبِيلَكَ وَقِهِمْ عَذَابَ الْجَحِيمِ ۝ رَبَّنَا وَأَدْخِلْهُمْ جَنَّاتِ عَدْنٍ الَّتِي وَعَدتَّهُمْ وَمَن صَلَحَ مِنْ آبَائِهِمْ وَأَزْوَاجِهِمْ وَذُرِّيَّاتِهِمْ ۚ إِنَّكَ أَنتَ الْعَزِيزُ الْحَكِيمُ',
    transliteration:
      'Rabbenâ vesi’te külle şey’in rahmeten ve ilmen fağfir lillezîne tâbû vettebeû sebîleke ve kıhim azâbe’l-cahîm. Rabbenâ ve edhılhüm cennâti adninilletî vaadtehüm ve men salaha min âbâihim ve ezvâcihim ve zürriyyâtihim inneke ente’l-azîzü’l-hakîm.',
    translation:
      'Ey Rabbimiz! Senin rahmet ve ilmin her şeyi kuşatmıştır. O halde tevbe eden ve senin yoluna gidenleri bağışla, onları cehennem azabından koru! Rabbimiz! Onları da, onların atalarından, zevcelerinden, nesillerinden iyi olanları da kendilerine vâdettiğin Adn cennetlerine koy. Şüphesiz azîz ve hakîm olan sensin!',
    shortSummary: 'Tövbe edenler ve salih aile fertleri için cennet duası.',
  },
  {
    id: 'zuhruf-13-14',
    surah: 'Zuhruf Suresi',
    ayah: '13-14. Ayetler',
    theme: 'Şükür',
    arabic:
      'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ ۝ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ',
    transliteration:
      'Sübhânellezî sahhara lenâ hâzâ ve mâ künnâ lehû mukrinîn. Ve innâ ilâ rabbinâ le münkalibûn.',
    translation:
      'Bunu hizmetimize veren Allah’ın şanı yücedir. Bunlara bizim gücümüz yetmezdi. Şüphesiz biz Rabbimize döneceğiz.',
    shortSummary: 'Bir araca veya binite binince okunacak yolculuk duası.',
  },
  {
    id: 'ahkaf-15',
    surah: 'Ahkâf Suresi',
    ayah: '15. Ayet',
    theme: 'Şükür',
    arabic:
      'رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَصْلِحْ لِي فِي ذُرِّيَّتِي ۖ إِنِّي تُبْتُ إِلَيْكَ وَإِنِّي مِنَ الْمُسْلِمِينَ',
    transliteration:
      'Rabbi evzi’nî en eşküra ni’metekelletî en’amte aleyye ve alâ vâlideyye ve en a’mele sâlihan terdâhü ve aslıh lî fî zürriyyetî, innî tübtü ileyke ve innî mine’l-müslimîn.',
    translation:
      'Rabbim! Bana ve ana-babama verdiğin nimete şükretmemi ve razı olacağın yararlı iş yapmamı temin et. Benim için de zürriyetim için de iyiliği devam ettir. Ben sana döndüm. Ve elbette ki ben müslümanlardanım.',
    shortSummary: 'Şükür, zürriyette iyiliğin devamı ve tövbe duası.',
  },
  {
    id: 'hasr-10',
    surah: 'Haşr Suresi',
    ayah: '10. Ayet',
    theme: 'Huzur',
    arabic:
      'رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ وَلَا تَجْعَلْ فِي قُلُوبِنَا غِلًّا لِّلَّذِينَ آمَنُوا رَبَّنَا إِنَّكَ رَءُوفٌ رَّحِيمٌ',
    transliteration:
      'Rabbenağfir lenâ ve li-ihvâninellezîne sebekûnâ bi’l-îmâni ve lâ tec’al fî kulûbinâ ğillen lillezîne âmenû rabbenâ inneke raûfün rahîm.',
    translation:
      'Rabbimiz! Bizi ve bizden önce gelip geçmiş imanlı kardeşlerimizi bağışla; kalplerimizde iman edenlere karşı hiçbir kin bırakma! Rabbimiz! Şüphesiz ki sen çok şefkatli, çok merhametlisin!',
    shortSummary: 'Kalp temizliği, kardeşlik ve kin beslememe duası.',
  },
  {
    id: 'mumtehine-4-5',
    surah: 'Mümtehine Suresi',
    ayah: '4-5. Ayetler',
    theme: 'Korunma',
    arabic:
      'رَّبَّنَا عَلَيْكَ تَوَكَّلْنَا وَإِلَيْكَ أَنَبْنَا وَإِلَيْكَ الْمَصِيرُ ۝ رَبَّنَا لَا تَجْعَلْنَا فِتْنَةً لِّلَّذِينَ كَفَرُوا وَاغْفِرْ لَنَا رَبَّنَا ۖ إِنَّكَ أَنتَ الْعَزِيزُ الْحَكِيمُ',
    transliteration:
      'Rabbenâ aleyke tevekkelnâ ve ileyke enebnâ ve ileyke’l-masîr. Rabbenâ lâ tec’alnâ fitneten lillezîne keferû, vağfir lenâ rabbenâ, inneke ente’l-azîzü’l-hakîm.',
    translation:
      'Rabbimiz! Ancak sana dayandık, sana yöneldik. Dönüş de ancak sanadır. Rabbimiz! Bizi inkâr edenler için deneme konusu kılma, bizi bağışla! Ey Rabbimiz! Yegâne galip ve hikmet sahibi ancak sensin.',
    shortSummary: 'Tevekkül, yöneliş ve ilahi koruma duası.',
  },
  {
    id: 'tahrim-8',
    surah: 'Tahrîm Suresi',
    ayah: '8. Ayet',
    theme: 'Hidayet',
    arabic:
      'رَبَّنَا أَتْمِمْ لَنَا نُورَنَا وَاغْفِرْ لَنَا ۖ إِنَّكَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration:
      'Rabbenâ etmim lenâ nûranâ vağfir lenâ, inneke alâ külli şey’in kadîr.',
    translation:
      'Ey Rabbimiz! Nûrumuzu bizim için tamamla, bizi bağışla; çünkü sen her şeye kadirsin.',
    shortSummary: 'İman nurunun tamamlanması ve bağışlanma duası.',
  },
  {
    id: 'kalem-51-52',
    surah: 'Kalem Suresi',
    ayah: '51-52. Ayetler',
    theme: 'Korunma',
    arabic:
      'وَإِن يَكَادُ الَّذِينَ كَفَرُوا لَيُزْلِقُونَكَ بِأَبْصَارِهِمْ لَمَّا سَمِعُوا الذِّكْرَ وَيَقُولُونَ إِنَّهُ لَمَجْنُونٌ ۝ وَمَا هُوَ إِلَّا ذِكْرٌ لِّلْعَالَمِينَ',
    transliteration:
      'Ve in yekâdüllezîne keferû le yüzlikûneke bi-ebsârihim lemmâ semiû’z-zikra ve yekûlûne innehû le mecnûn. Ve mâ hüve illâ zikrun li’l-âlemîn.',
    translation:
      'O inkâr edenler Zikr’i (Kur’an’ı) işittikleri zaman, neredeyse seni gözleriyle devirivereceklerdi. Hâlâ da «Hiç şüphe yok o bir delidir» derler. Oysa o (Kur’an), âlemler için ancak bir öğüttür.',
    shortSummary: 'Kem gözlerden ve nazardan korunma duası (Nazar Duası).',
  },
  {
    id: 'nuh-28',
    surah: 'Nûh Suresi',
    ayah: '28. Ayet',
    theme: 'Aile',
    arabic:
      'رَّبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِمَن دَخَلَ بَيْتِيَ مُؤْمِنًا وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ وَلَا تَزِدِ الظَّالِمِينَ إِلَّا تَبَارًا',
    transliteration:
      'Rabbiğfir lî ve li-vâlideyye ve li-men dehale beytiye mü’minen ve li’l-mü’minîne ve’l-mü’minâti ve lâ tezidi’z-zâlimîne illâ tebârâ.',
    translation:
      'Rabbim! Beni, ana-babamı, iman etmiş olarak evime girenleri, iman eden erkekleri ve iman eden kadınları bağışla, zalimlerin de ancak helâkini artır.',
    shortSummary: 'Anne-baba, ev halkı ve tüm müminler için bağışlanma duası.',
  },
  {
    id: 'tevbe-14',
    surah: 'Tevbe Suresi',
    ayah: '14. Ayet',
    theme: 'Şifa',
    arabic: 'وَيَشْفِ صُدُورَ قَوْمٍ مُّؤْمِنِينَ',
    transliteration: 'Ve yeşfi sudûra kavmin mü’minîn.',
    translation:
      'Allah, mümin bir topluluğun kalplerine şifa versin, gönüllerini ferahlatsın!',
    shortSummary: 'Şifa ayetleri · Gönüllere ferahlık ve kalbe şifa duası.',
  },
  {
    id: 'yunus-57',
    surah: 'Yûnus Suresi',
    ayah: '57. Ayet',
    theme: 'Şifa',
    arabic: 'وَشِفَاءٌ لِّمَا فِي الصُّدُورِ',
    transliteration: 'Ve şifâün limâ fi’s-sudûr.',
    translation: 'Gönüllerdeki dertlere şifâdır.',
    shortSummary: 'Şifa ayetleri · Kalp ve gönül sıkıntılarına şifa ayeti.',
  },
  {
    id: 'nahl-69',
    surah: 'Nahl Suresi',
    ayah: '69. Ayet',
    theme: 'Şifa',
    arabic: 'يَخْرُجُ مِن بُطُونِهَا شَرَابٌ مُّخْتَلِفٌ أَلْوَانُهُ فِيهِ شِفَاءٌ لِّلنَّاسِ',
    transliteration:
      'Yahrucü min bütûnihâ şarâbün muhtelifün elvânühû fîhi şifâün li’n-nâs.',
    translation:
      'Onların (arıların) karınlarından renkleri çeşitli bir şerbet (bal) çıkar ki, onda insanlar için şifâ vardır.',
    shortSummary: 'Şifa ayetleri · İnsanlar için şifa kaynağı ayeti.',
  },
  {
    id: 'isra-82',
    surah: 'İsrâ Suresi',
    ayah: '82. Ayet',
    theme: 'Şifa',
    arabic: 'وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِّلْمُؤْمِنِينَ',
    transliteration:
      'Ve nünezzilü mine’l-kur’âni mâ hüve şifâün ve rahmetün li’l-mü’minîn.',
    translation:
      'Biz, Kur’ân’dan öyle bir şey indiriyoruz ki o, müminler için şifâ ve rahmettir.',
    shortSummary: 'Şifa ayetleri · Kur’an’ın müminler için şifa ve rahmet oluşu.',
  },
  {
    id: 'suara-80',
    surah: 'Şuarâ Suresi',
    ayah: '80. Ayet',
    theme: 'Şifa',
    arabic: 'وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ',
    transliteration: 'Ve izâ maridtü fe hüve yeşfîn.',
    translation: 'Hastalandığım zaman bana şifâ veren O’dur.',
    shortSummary: 'Şifa ayetleri · Hastalıkta şifayı yalnız Allah’tan bilme duası.',
  },
  {
    id: 'fussilet-44',
    surah: 'Fussilet Suresi',
    ayah: '44. Ayet',
    theme: 'Şifa',
    arabic: 'قُلْ هُوَ لِلَّذِينَ آمَنُوا هُدًى وَشِفَاءٌ',
    transliteration: 'Kul hüve lillezîne âmenû hüden ve şifâ’.',
    translation:
      'De ki: O (Kur’ân), inananlar için doğru yolu gösteren bir kılavuzdur ve şifâdır.',
    shortSummary: 'Şifa ayetleri · İnananlar için hidayet ve şifa ayeti.',
  },
  {
    id: 'al-i-imran-16',
    surah: 'Âl-i İmrân Suresi',
    ayah: '16. Ayet',
    theme: 'Bağışlanma',
    arabic: 'رَبَّنَا إِنَّنَا آمَنَّا فَاغْفِرْ لَنَا ذُنُوبَنَا وَقِنَا عَذَابَ النَّارِ',
    transliteration:
      'Rabbenâ innenâ âmennâ fağfir lenâ zünûbenâ ve kınâ azâbe’n-nâr.',
    translation:
      'Rabbimiz! Şüphesiz biz iman ettik; günahlarımızı bağışla ve bizi ateş azabından koru.',
    shortSummary: 'İman ikrarı ve günahlardan bağışlanma duası.',
  },
  {
    id: 'al-i-imran-147',
    surah: 'Âl-i İmrân Suresi',
    ayah: '147. Ayet',
    theme: 'Sabır',
    arabic:
      'رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا فِي أَمْرِنَا وَثَبِّتْ أَقْدَامَنَا وَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ',
    transliteration:
      'Rabbenağfir lenâ zünûbenâ ve isrâfenâ fî emrinâ ve sebbit akdâmenâ vensurnâ ale’l-kavmi’l-kâfirîn.',
    translation:
      'Rabbimiz! Günahlarımızı ve işlerimizdeki aşırılıklarımızı bağışla, ayaklarımızı sağlam bastır ve bize yardım et.',
    shortSummary: 'İşlerde ölçülü olma, bağışlanma ve sebat duası.',
  },
  {
    id: 'al-i-imran-193',
    surah: 'Âl-i İmrân Suresi',
    ayah: '193. Ayet',
    theme: 'Bağışlanma',
    arabic:
      'رَبَّنَا فَاغْفِرْ لَنَا ذُنُوبَنَا وَكَفِّرْ عَنَّا سَيِّئَاتِنَا وَتَوَفَّنَا مَعَ الْأَبْرَارِ',
    transliteration:
      'Rabbenâ fağfir lenâ zünûbenâ ve keffir annâ seyyiâtinâ ve teveffenâ mea’l-ebrâr.',
    translation:
      'Rabbimiz! Günahlarımızı bağışla, kötülüklerimizi ört ve canımızı iyilerle beraber al.',
    shortSummary: 'Kötülüklerin örtülmesi ve güzel son duası.',
  },
];

export const QURAN_DUAS: QuranDua[] = [...CORE_QURAN_DUAS, ...EXTRA_QURAN_DUAS];

export function getDuaById(id: string): QuranDua | undefined {
  return QURAN_DUAS.find((dua) => dua.id === id);
}

export function getRandomDua(excludeIds: string[] = []): QuranDua {
  const pool = QURAN_DUAS.filter((d) => !excludeIds.includes(d.id));
  const candidates = pool.length > 0 ? pool : QURAN_DUAS;
  const idx = Math.floor(Math.random() * candidates.length);
  return candidates[idx];
}
