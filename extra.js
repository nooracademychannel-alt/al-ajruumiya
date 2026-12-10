/* Extra flashcards and practice questions for every level, in four languages.
   Card:     [front, example, en, ar, fr, so]
   Question: [answerIndex, options, en_q, en_why, ar_q, ar_why, fr_q, fr_why, so_q, so_why, translatedOptions?]
   Options in Arabic stay the same in every language; English options carry {ar,fr,so} translations. */
const EXTRA=[
/* 1 الكلام */
{C:[
["دخول الألف واللام","الرجل، الكتاب","Taking al- (ال) is a sign of the noun.","دخول «ال» من علامات الاسم.","Recevoir l’article al- (ال) est un signe du nom.","Qaadashada al- (ال) waa calaamad magac."],
["حروف الخفض","في البيتِ","Coming after a khafḍ particle is a sign of the noun.","دخول حرف الخفض من علامات الاسم.","Être précédé d’une particule de khafḍ est un signe du nom.","In xaraf khafdi ka horreeyo waa calaamad magac."],
["اللفظ","زيدٌ قائمٌ","A sound made of letters: the first condition of kalām.","الصوت المشتمل على بعض الحروف، وهو أول شروط الكلام.","Un son composé de lettres : première condition du kalām.","Cod xarfo ka kooban: shuruudda koowaad ee kalaam."],
["المركّب","العلمُ نورٌ","Made of two words or more: a condition of kalām.","ما تركّب من كلمتين فأكثر، وهو شرط في الكلام.","Composé de deux mots ou plus : condition du kalām.","Ka kooban laba eray ama ka badan: shuruud kalaam."]],
Q:[
[0,["رجلٌ","في","لمْ","سوفَ"],"Which word accepts tanwīn?","Tanwīn is a sign of the noun.","أيّ الكلمات يقبل التنوين؟","التنوين من علامات الاسم.","Quel mot accepte le tanwīn ?","Le tanwīn est un signe du nom.","Ereygee aqbala tanwīn?","Tanwiin waa calaamad magac."],
[1,["تاء التأنيث","حرف قسم","تاء الفاعل","حرف عطف"],"In «تاللهِ», the تاء is…","One of the three particles of oath; the noun after it is makhfūḍ.","التاء في «تاللهِ»…","من حروف القسم الثلاثة، والاسم بعدها مخفوض.","Dans «تاللهِ», le تاء est…","L’une des trois particules de serment ; le nom qui suit est au khafḍ.","«تاللهِ» تاء-da waa…","Mid ka mid ah saddexda xaraf ee dhaarta; magaca ka dambeeya waa makhfuud."],
[2,["قلمٌ","على","يكتبُ","الرجلُ"],"Which word is a verb?","It accepts السين and سوف: سيكتبُ.","أيّ الكلمات فعل؟","يقبل السين وسوف: سيكتبُ.","Quel mot est un verbe ?","Il accepte السين et سوف : سيكتبُ.","Eraygee fal ah?","Wuxuu aqbalaa السين iyo سوف: سيكتبُ."],
[1,["لفظًا","مركّبًا","عربيًّا","مسموعًا"],"«زيدٌ» alone is not kalām because it is not…","Kalām must be made of two words or more.","«زيدٌ» وحدها ليست كلامًا لأنها ليست…","الكلام لا بدّ أن يكون مركّبًا من كلمتين فأكثر.","«زيدٌ» seul n’est pas du kalām car il n’est pas…","Le kalām doit compter au moins deux mots.","«زيدٌ» keligeed kalaam maaha sababtoo ah maaha…","Kalaam waa inuu ka koobnaadaa laba eray ama ka badan."],
[2,["اسم","فعل","حرف","كلام"],"«في» is a…","Its meaning appears only with another word.","«في»…","لا يظهر معناه إلا مع غيره.","«في» est…","Son sens n’apparaît qu’avec un autre mot.","«في» waa…","Macnihiisu wuxuu soo baxaa marka uu eray kale la jiro."]]},
/* 2 الإعراب */
{C:[
["المعرب","زيدٌ / زيدًا / زيدٍ","A word whose ending changes with the governing factor.","ما يتغيّر آخره بتغيّر العوامل.","Mot dont la fin change selon le régissant.","Eray dhammaadkiisu isbeddelo marka caamilku isbeddelo."],
["المبني","هذا، مَنْ","A word whose ending never changes.","ما يلزم آخره حالة واحدة.","Mot dont la fin ne change jamais.","Eray dhammaadkiisu aanu weligii isbeddelin."],
["العلامات الأصلية","يكتبُ، لن يكتبَ، لم يكتبْ","Ḍamma for rafʿ, fatḥa for naṣb, kasra for khafḍ, sukūn for jazm.","الضمة للرفع، والفتحة للنصب، والكسرة للخفض، والسكون للجزم.","Ḍamma pour le rafʿ, fatḥa pour le naṣb, kasra pour le khafḍ, sukūn pour le jazm.","Ḍamma rafʿ, fatḥa naṣb, kasra khafḍ, sukūn jazm."],
["الاسم المقصور","الفتى، العصا","A noun ending in a fixed alif: all its iʿrāb is implied.","اسم آخره ألف لازمة، وإعرابه كله مقدّر.","Nom terminé par un alif fixe : toute sa iʿrāb est sous-entendue.","Magac ku dhammaada alif go'an: dhammaan icraabkiisu waa la qiyaasaa."]],
Q:[
[3,["مرفوع","منصوب","مخفوض","مجزوم"],"«لم يكتبْ»: يكتب is…","It comes after the jāzim لم.","«لم يكتبْ»: يكتب…","لأنه بعد الجازم «لم».","«لم يكتبْ» : يكتب est…","Il suit le jāzim لم.","«لم يكتبْ»: يكتب waa…","Wuxuu ka dambeeyaa jaasimka لم."],
[1,["مرفوع","منصوب","مخفوض","مجزوم"],"«لن يكتبَ»: يكتب is…","It comes after the nāṣib لن.","«لن يكتبَ»: يكتب…","لأنه بعد الناصب «لن».","«لن يكتبَ» : يكتب est…","Il suit le nāṣib لن.","«لن يكتبَ»: يكتب waa…","Wuxuu ka dambeeyaa naasibka لن."],
[1,["لفظًا","تقديرًا","بالألف","بالياء"],"«رأيتُ الفتى»: the naṣb of الفتى is…","The fatḥa cannot appear on the alif.","«رأيتُ الفتى»: نصب الفتى…","لأن الفتحة لا تظهر على الألف.","«رأيتُ الفتى» : le naṣb de الفتى est…","La fatḥa ne peut pas apparaître sur l’alif.","«رأيتُ الفتى»: nasabka الفتى waa…","Fatḥa kama muuqan karto alif-ka."],
[0,["الرفع والنصب","الخفض والجزم","الرفع والخفض","النصب والجزم"],"Which kinds of iʿrāb are shared by nouns and verbs?","Rafʿ and naṣb enter both nouns and verbs.","ما نوعا الإعراب المشتركان بين الأسماء والأفعال؟","الرفع والنصب يدخلان الأسماء والأفعال.","Quels cas sont communs aux noms et aux verbes ?","Le rafʿ et le naṣb entrent dans les deux.","Noocyadee icraab ah ayay wadaagaan magacyada iyo falalka?","Rafac iyo nasab labaduba way galaan."],
[0,["جاءَ","التنوين","الضمة","زيد نفسه"],"In «جاءَ زيدٌ», the governing factor (ʿāmil) that raised زيد is…","The verb governs its fāʿil.","في «جاءَ زيدٌ» العامل الذي رفع «زيد» هو…","الفعل يعمل الرفع في فاعله.","Dans «جاءَ زيدٌ», le régissant qui met زيد au rafʿ est…","Le verbe régit son agent.","«جاءَ زيدٌ»: caamilka rafac siiyay زيد waa…","Falku wuxuu shaqeeyaa faacilkiisa."]]},
/* 3 الرفع والنصب */
{C:[
["الضمة","جاء زيدٌ","Main sign of rafʿ: singular noun, broken plural, sound feminine plural, present verb.","الأصل في الرفع: في الاسم المفرد وجمع التكسير وجمع المؤنث السالم والفعل المضارع.","Signe principal du rafʿ : nom singulier, pluriel brisé, pluriel féminin régulier, verbe inaccompli.","Calaamadda asalka ah ee rafac: magac keli, jamac jaban, jamac dheddig, fal joogto."],
["الواو في الرفع","جاء أبوك","Rafʿ of the sound masculine plural and the five nouns.","علامة رفع جمع المذكر السالم والأسماء الخمسة.","Rafʿ du pluriel masculin régulier et des cinq noms.","Rafac jamaca lab ee caafimaadka qaba iyo shanta magac."],
["الألف في الرفع","جاء الزيدانِ","Rafʿ of the dual only.","علامة رفع المثنى خاصة.","Rafʿ du duel uniquement.","Rafac labaka (muthannaa) keliya."],
["الفتحة","رأيت زيدًا","Main sign of naṣb: singular noun, broken plural, present verb.","الأصل في النصب: في الاسم المفرد وجمع التكسير والفعل المضارع.","Signe principal du naṣb : nom singulier, pluriel brisé, verbe inaccompli.","Calaamadda asalka ah ee nasab: magac keli, jamac jaban, fal joogto."]],
Q:[
[0,["الضمة","الواو","الألف","النون"],"«المؤمناتُ قانتاتٌ»: the sign of rafʿ is…","The sound feminine plural takes ḍamma.","«المؤمناتُ قانتاتٌ»: علامة الرفع…","جمع المؤنث السالم يرفع بالضمة.","«المؤمناتُ قانتاتٌ» : le signe du rafʿ est…","Le pluriel féminin régulier prend la ḍamma.","«المؤمناتُ قانتاتٌ»: calaamadda rafac waa…","Jamaca dheddigga wuxuu qaataa godab."],
[2,["الضمة","الألف","ثبوت النون","الواو"],"«يذهبانِ»: the sign of rafʿ is…","It is one of the five verbs.","«يذهبانِ»: علامة الرفع…","لأنه من الأفعال الخمسة.","«يذهبانِ» : le signe du rafʿ est…","C’est l’un des cinq verbes.","«يذهبانِ»: calaamadda rafac waa…","Waa mid ka mid ah shanta fal."],
[0,["الفتحة","الياء","الكسرة","الألف"],"«رأيتُ الرجالَ»: the sign of naṣb is…","A broken plural takes fatḥa.","«رأيتُ الرجالَ»: علامة النصب…","جمع التكسير ينصب بالفتحة.","«رأيتُ الرجالَ» : le signe du naṣb est…","Le pluriel brisé prend la fatḥa.","«رأيتُ الرجالَ»: calaamadda nasab waa…","Jamaca jaban wuxuu qaataa kordhab."],
[1,["الفتحة","الياء","الكسرة","الألف"],"«إنّ المسلمِينَ صادقونَ»: المسلمين is manṣūb by…","It is a sound masculine plural.","«إنّ المسلمِينَ صادقونَ»: نُصب المسلمين بـ…","لأنه جمع مذكر سالم.","«إنّ المسلمِينَ صادقونَ» : المسلمين est au naṣb par…","C’est un pluriel masculin régulier.","«إنّ المسلمِينَ صادقونَ»: المسلمين waxaa nasab ku ah…","Waa jamac lab oo caafimaad qaba."],
[1,["الضمة","الواو","الألف","النون"],"«جاءَ ذو مالٍ»: ذو is marfūʿ by…","It is one of the five nouns.","«جاءَ ذو مالٍ»: رُفع ذو بـ…","لأنه من الأسماء الخمسة.","«جاءَ ذو مالٍ» : ذو est au rafʿ par…","C’est l’un des cinq noms.","«جاءَ ذو مالٍ»: ذو waxaa rafac ku ah…","Waa mid ka mid ah shanta magac."]]},
/* 4 الخفض والجزم */
{C:[
["الكسرة","مررت بالرجالِ","Main sign of khafḍ: singular noun, broken plural, sound feminine plural (when fully declinable).","الأصل في الخفض: في الاسم المفرد المنصرف وجمع التكسير المنصرف وجمع المؤنث السالم.","Signe principal du khafḍ : nom singulier, pluriel brisé, pluriel féminin régulier (s’ils sont déclinables).","Calaamadda asalka ah ee khafdi: magac keli, jamac jaban, jamac dheddig (haddii ay munsarif yihiin)."],
["الياء في الخفض","مررت بالمسلمِينَ","Khafḍ of the five nouns, the dual and the sound masculine plural.","علامة خفض الأسماء الخمسة والمثنى وجمع المذكر السالم.","Khafḍ des cinq noms, du duel et du pluriel masculin régulier.","Khafdi shanta magac, labaka iyo jamaca lab."],
["السكون","لم يكتبْ","Main sign of jazm: present verb whose last letter is sound.","الأصل في الجزم: في الفعل المضارع الصحيح الآخر.","Signe principal du jazm : verbe inaccompli à finale saine.","Calaamadda asalka ah ee jasm: fal joogto ah oo xarafkiisa ugu dambeeya caafimaad qabo."],
["حذف النون في الجزم","لم تذهبي","The sign of jazm in the five verbs.","علامة جزم الأفعال الخمسة.","Signe du jazm dans les cinq verbes.","Calaamadda jasm ee shanta fal."]],
Q:[
[1,["الكسرة","الياء","الفتحة","الألف"],"«مررتُ بالزيدَيْنِ»: khafḍ is shown by…","It is a dual.","«مررتُ بالزيدَيْنِ»: علامة الخفض…","لأنه مثنى.","«مررتُ بالزيدَيْنِ» : le khafḍ est marqué par…","C’est un duel.","«مررتُ بالزيدَيْنِ»: khafdi waxaa muujiya…","Waa laba (muthannaa)."],
[1,["السكون","حذف حرف العلة","حذف النون","الفتحة"],"«لم يخشَ»: jazm is shown by…","يخشى ends in alif, and the alif drops.","«لم يخشَ»: علامة الجزم…","لأن «يخشى» معتل الآخر بالألف فحُذفت.","«لم يخشَ» : le jazm est marqué par…","يخشى finit par un alif, qui tombe.","«لم يخشَ»: jasm waxaa muujiya…","يخشى wuxuu ku dhammaadaa alif, alif-kuna wuu dhacaa."],
[1,["السكون","حذف حرف العلة","حذف النون","الفتحة"],"«لم يرمِ»: jazm is shown by…","يرمي loses its final yā’.","«لم يرمِ»: علامة الجزم…","لأن «يرمي» حُذفت ياؤه.","«لم يرمِ» : le jazm est marqué par…","يرمي perd son yā’ final.","«لم يرمِ»: jasm waxaa muujiya…","يرمي waxaa ka dhaca yaada ugu dambeysa."],
[0,["جمع التكسير","المثنى","الأسماء الخمسة","الأفعال الخمسة"],"Which is declined with vowels (ḥarakāt)?","The broken plural uses vowels; the others use letters.","أيّها يُعرب بالحركات؟","جمع التكسير يعرب بالحركات، والبقية بالحروف.","Lequel se décline par les voyelles ?","Le pluriel brisé utilise les voyelles ; les autres, des lettres.","Midkee lagu icraab-geeyaa shakalka?","Jamaca jaban wuxuu isticmaalaa shakal; kuwa kale xarfo."],
[1,["الكسرة","الفتحة","الياء","السكون"],"«نظرتُ إلى مساجدَ كثيرةٍ»: مساجد is makhfūḍ by…","A diptote takes fatḥa in place of kasra.","«نظرتُ إلى مساجدَ كثيرةٍ»: خُفض مساجد بـ…","لأنه ممنوع من الصرف، فيخفض بالفتحة نيابة عن الكسرة.","«نظرتُ إلى مساجدَ كثيرةٍ» : مساجد est au khafḍ par…","Un diptote prend la fatḥa à la place de la kasra.","«نظرتُ إلى مساجدَ كثيرةٍ»: مساجد waxaa khafdi ku ah…","Magaca aan munsarifka ahayn wuxuu qaataa kordhab halkii hoosaab."]]},
/* 5 الأفعال */
{C:[
["أنْ","أريد أن أتعلّمَ","A nāṣib placed before the present verb.","حرف ناصب يدخل على الفعل المضارع.","Un nāṣib placé devant le verbe inaccompli.","Naasib ka hor yimaada falka joogtada ah."],
["لام الأمر","لِيُنفقْ","A jāzim: the lām of command.","لام الطلب، تجزم فعلًا واحدًا.","Un jāzim : le lām de l’ordre.","Jaasim: laamka amarka."],
["لمّا","لمّا يذهبْ","A jāzim: negation that lasts until now.","حرف جزم ونفي يمتد إلى الحال.","Un jāzim : négation qui dure jusqu’à maintenant.","Jāzim: diidmo socota ilaa hadda."],
["إنْ الشرطية","إن تجتهدْ تنجحْ","Particle of condition: it puts two verbs in jazm.","أداة شرط تجزم فعلين.","Particule de condition : elle met deux verbes au jazm.","Xaraf shardi ah: wuxuu jasm-geeyaa laba fal."]],
Q:[
[0,["مرفوع","منصوب","مجزوم","مبني"],"«يذهبُ» with nothing before it is…","A present verb free of nawāṣib and jawāzim is marfūʿ.","«يذهبُ» إذا لم يسبقه شيء…","المضارع المجرد من الناصب والجازم مرفوع.","«يذهبُ» sans rien devant est…","Le verbe inaccompli sans nāṣib ni jāzim est au rafʿ.","«يذهبُ» haddii aanay wax ka horreyn waa…","Fal joogto ah oo aan naasib iyo jaasim lahayn waa marfuuc."],
[1,["مرفوع","منصوب","مجزوم","مخفوض"],"«أريدُ أنْ أتعلّمَ»: أتعلّم is…","It comes after أن.","«أريدُ أنْ أتعلّمَ»: أتعلّم…","لأنه بعد «أن» الناصبة.","«أريدُ أنْ أتعلّمَ» : أتعلّم est…","Il suit أن.","«أريدُ أنْ أتعلّمَ»: أتعلّم waa…","Wuxuu ka dambeeyaa أن."],
[1,["لام كي","لام الأمر","لام الجحود","لام القسم"],"«لِيُنفقْ ذو سعةٍ»: the lām is…","It gives a command and puts the verb in jazm.","«لِيُنفقْ ذو سعةٍ»: اللام…","لأنها للطلب وجزمت الفعل.","«لِيُنفقْ ذو سعةٍ» : le lām est…","Il exprime un ordre et met le verbe au jazm.","«لِيُنفقْ ذو سعةٍ»: laamku waa…","Wuxuu bixiyaa amar, falkana jasm buu geeyaa."],
[1,["كيْ","لمّا","حتّى","إذنْ"],"Which is a jāzim?","The others are nawāṣib.","أيّها جازم؟","البقية من النواصب.","Lequel est un jāzim ?","Les autres sont des nawāṣib.","Midkee jaasim ah?","Kuwa kale waa nawaasib."],
[2,["فعل ماض","فعل مضارع","فعل أمر","اسم"],"«اكتبْ» is…","It is a command.","«اكتبْ»…","لأنه يدل على الطلب.","«اكتبْ» est…","C’est un ordre.","«اكتبْ» waa…","Waa amar."]]},
/* 6 المرفوعات 1 */
{C:[
["الفاعل المضمر","ضربتُ، ضربنا، ضربوا","Twelve attached pronouns can be the fāʿil.","اثنا عشر ضميرًا متصلًا تقع فاعلًا.","Douze pronoms suffixes peuvent être l’agent.","Laba iyo toban magac-u-yaal ku xidhan ayaa faacil noqon kara."],
["الفاعل الظاهر","قام الرجلُ","An explicit noun as the doer.","اسم ظاهر يقع فاعلًا.","Un nom explicite comme agent.","Magac muuqda oo ah faacil."],
["نائب الفاعل المضمر","ضُرِبْتُ","A pronoun standing in for the doer.","ضمير يقع نائبًا عن الفاعل.","Un pronom à la place de l’agent.","Magac-u-yaal beddela faacilka."],
["المبتدأ المضمر","أنا قائمٌ","Separate pronouns as mubtada’: أنا، نحن، هو…","الضمائر المنفصلة تقع مبتدأ: أنا، نحن، هو…","Pronoms isolés comme mubtada’ : أنا، نحن، هو…","Magac-u-yaal gooni ah oo mubtada ah: أنا، نحن، هو…"]],
Q:[
[1,["قام","التاء","ضمير مستتر","لا فاعل له"],"«قمتُ»: the fāʿil is…","It is an attached pronoun.","«قمتُ»: الفاعل…","التاء ضمير متصل.","«قمتُ» : l’agent est…","C’est un pronom suffixe.","«قمتُ»: faacilku waa…","Waa magac-u-yaal ku xidhan."],
[1,["فاعل","مبتدأ","خبر","نائب فاعل"],"«أنا قائمٌ»: أنا is…","A separate pronoun as mubtada’.","«أنا قائمٌ»: أنا…","ضمير منفصل في محل رفع مبتدأ.","«أنا قائمٌ» : أنا est…","Pronom isolé en fonction de mubtada’.","«أنا قائمٌ»: أنا waa…","Magac-u-yaal gooni ah oo mubtada ah."],
[1,["مبني للمعلوم","مبني للمجهول","فعل أمر","فعل ماض"],"«يُضرَبُ زيدٌ»: يُضرب is…","Ḍamma on the first letter and fatḥa before the last.","«يُضرَبُ زيدٌ»: يُضرب…","ضُمّ أوله وفُتح ما قبل آخره.","«يُضرَبُ زيدٌ» : يُضرب est…","Ḍamma sur la première lettre, fatḥa avant la dernière.","«يُضرَبُ زيدٌ»: يُضرب waa…","Godab xarafka koowaad, kordhab ka hor kan ugu dambeeya."],
[1,["مفرد","جملة اسمية","جملة فعلية","ظرف"],"«زيدٌ أبوه قائمٌ»: the khabar of زيد is…","It is a mubtada’ with its khabar.","«زيدٌ أبوه قائمٌ»: خبر زيد…","مبتدأ وخبره.","«زيدٌ أبوه قائمٌ» : le khabar de زيد est…","C’est un mubtada’ avec son khabar.","«زيدٌ أبوه قائمٌ»: khabarka زيد waa…","Waa mubtada iyo khabarkiisa."],
[2,["مفرد","جار ومجرور","ظرف","جملة فعلية"],"«زيدٌ عندَك»: the khabar is…","عند is a ẓarf.","«زيدٌ عندَك»: الخبر…","«عند» ظرف.","«زيدٌ عندَك» : le khabar est…","عند est un ẓarf.","«زيدٌ عندَك»: khabarku waa…","عند waa dharf."]]},
/* 7 كان وإن وظن */
{C:[
["أصبح / أمسى","أصبح الجوُّ باردًا","Sisters of kāna: morning / evening.","من أخوات كان: للصباح والمساء.","Sœurs de kāna : le matin / le soir.","Walaalaha kāna: subax / fiid."],
["ليس","ليس زيدٌ قائمًا","Sister of kāna for negation.","من أخوات كان، للنفي.","Sœur de kāna pour la négation.","Walaasha kaana ee diidmada."],
["صار","صار الماءُ ثلجًا","Sister of kāna for change.","من أخوات كان، للتحوّل.","Sœur de kāna pour le changement.","Walaasha kaana ee isbeddelka."],
["أنّ","علمتُ أنّ زيدًا قائمٌ","Sister of inna for emphasis.","من أخوات إنّ، للتوكيد.","Sœur de inna pour l’insistance.","Walaasha inna ee xoojinta."]],
Q:[
[0,["اسم أصبح مرفوع","خبر أصبح","فاعل","مبتدأ"],"«أصبحَ الجوُّ باردًا»: الجوّ is…","Kāna and its sisters raise the ism.","«أصبحَ الجوُّ باردًا»: الجوّ…","كان وأخواتها ترفع الاسم.","«أصبحَ الجوُّ باردًا» : الجوّ est…","Kāna et ses sœurs mettent l’ism au rafʿ.","«أصبحَ الجوُّ باردًا»: الجوّ waa…","Kaana iyo walaalaheed ismka rafac bay geeyaan."],
[1,["حال","خبر ليس منصوب","مفعول به","تمييز"],"«ليسَ زيدٌ قائمًا»: قائمًا is…","ليس is a sister of kāna.","«ليسَ زيدٌ قائمًا»: قائمًا…","ليس من أخوات كان.","«ليسَ زيدٌ قائمًا» : قائمًا est…","ليس est une sœur de kāna.","«ليسَ زيدٌ قائمًا»: قائمًا waa…","ليس waa walaasha kaana."],
[0,["التوكيد","التشبيه","التمني","الترجي"],"إنَّ is for…","It strengthens the sentence.","«إنّ» تفيد…","تقوية الكلام وتأكيده.","إنَّ sert à…","Elle renforce la phrase.","إنَّ waxay u timaadaa…","Waxay xoojisaa weedha."],
[1,["اسم لكنّ","خبر لكنّ مرفوع","نعت","مبتدأ"],"«لكنَّ عمرًا جبانٌ»: جبانٌ is…","Inna and its sisters raise the khabar.","«لكنَّ عمرًا جبانٌ»: جبانٌ…","إنّ وأخواتها ترفع الخبر.","«لكنَّ عمرًا جبانٌ» : جبانٌ est…","Inna et ses sœurs mettent le khabar au rafʿ.","«لكنَّ عمرًا جبانٌ»: جبانٌ waa…","Inna iyo walaalaheed khabarka rafac bay geeyaan."],
[0,["حسبتُ","أمسى","ليتَ","ما زال"],"Which is a sister of ẓanantu?","Its sisters include حسبت، خلت، زعمت، رأيت، علمت.","أيّها من أخوات ظننت؟","من أخواتها: حسبت، خلت، زعمت، رأيت، علمت.","Laquelle est une sœur de ẓanantu ?","Ses sœurs : حسبت، خلت، زعمت، رأيت، علمت.","Midkee walaasha dhanantu ah?","Walaalaheed: حسبت، خلت، زعمت، رأيت، علمت."]]},
/* 8 التوابع */
{C:[
["المضمر","أنا، أنت","The pronoun: the most definite maʿrifa.","الضمير، وهو أعرف المعارف.","Le pronom : le plus défini des maʿrifa.","Magac-u-yaalka: macrifada ugu cad."],
["العلم","مكة، زيد","A proper name.","الاسم الذي يعيّن مسمّاه.","Un nom propre.","Magac gaar ah."],
["كلّ / أجمع","جاء القومُ كلُّهم أجمعون","Words of tawkīd for inclusion.","ألفاظ توكيد تفيد الشمول.","Mots de tawkīd pour l’inclusion.","Erayada tawkiid ee ka wada qaybgalka."],
["بدل الغلط","رأيت زيدًا الفرسَ","Replacing a slip of the tongue.","يُذكر لإصلاح الخطأ في الكلام.","Corrige un lapsus.","Wuxuu saxaa hadal si qalad ah afka uga baxay."]],
Q:[
[1,["نعت","معطوف مرفوع","بدل","توكيد"],"«جاءَ زيدٌ وعمرٌو»: عمرو is…","It follows زيد through the wāw.","«جاءَ زيدٌ وعمرٌو»: عمرو…","معطوف على زيد بالواو.","«جاءَ زيدٌ وعمرٌو» : عمرو est…","Il suit زيد par le wāw.","«جاءَ زيدٌ وعمرٌو»: عمرو waa…","Wuxuu raacaa زيد isagoo waaw ku xidhan."],
[3,["بدل الكل","بدل البعض","بدل الاشتمال","بدل الغلط"],"«رأيتُ زيدًا الفرسَ» is…","The speaker meant the horse and said زيد by mistake.","«رأيتُ زيدًا الفرسَ»…","أراد الفرس فسبق لسانه إلى زيد.","«رأيتُ زيدًا الفرسَ» est…","Le locuteur voulait dire le cheval et a dit زيد par erreur.","«رأيتُ زيدًا الفرسَ» waa…","Wuxuu ula jeeday faraska, زيد-na si qalad ah ayuu u yidhi."],
[0,["بدل الشيء من الشيء","بدل البعض","نعت","عطف"],"«قامَ زيدٌ أخوك»: أخوك is…","Your brother is Zayd himself.","«قامَ زيدٌ أخوك»: أخوك…","الأخ هو زيد نفسه.","«قامَ زيدٌ أخوك» : أخوك est…","Ton frère est Zayd lui-même.","«قامَ زيدٌ أخوك»: أخوك waa…","Walaalkaa waa Zayd laftiisa."],
[1,["معرفة","نكرة","علم","ضمير"],"«رجلٌ» is…","It is common to its kind and accepts ال.","«رجلٌ»…","شائع في جنسه ويقبل «ال».","«رجلٌ» est…","Il est commun à son espèce et accepte ال.","«رجلٌ» waa…","Wuu guud yahay, ال-na wuu aqbalaa."],
[1,["نعت","توكيد","بدل","فاعل"],"«جاءَ القومُ كلُّهم»: كلّهم is…","كلّ is a word of tawkīd.","«جاءَ القومُ كلُّهم»: كلّهم…","«كلّ» من ألفاظ التوكيد.","«جاءَ القومُ كلُّهم» : كلّهم est…","كلّ est un mot de tawkīd.","«جاءَ القومُ كلُّهم»: كلّهم waa…","كلّ waa eray tawkiid."]]},
/* 9 المنصوبات 1 */
{C:[
["مصدر لفظي","قتلتُه قتلًا","Matches its verb in letters.","يوافق لفظ فعله.","Identique à son verbe par les lettres.","Wuxuu la mid yahay falkiisa xagga xarfaha."],
["ظرف المكان","جلستُ أمامَ الشيخ","Noun of place in naṣb, meaning «في».","اسم المكان المنصوب بتقدير «في».","Nom de lieu au naṣb, au sens de «في».","Magac meel oo nasab ah, macnaha «في»."],
["المفعول به الظاهر","ضربتُ زيدًا","An explicit noun as the object.","اسم ظاهر يقع مفعولًا به.","Un nom explicite comme objet.","Magac muuqda oo ah mafcuul bihi."],
["شرطا التمييز","تصبّب زيدٌ عرقًا","Always nakira, and after the sentence is complete.","لا يكون إلا نكرة، ولا يكون إلا بعد تمام الكلام.","Toujours indéfini, et après une phrase complète.","Had iyo jeer waa nakira, wuxuuna yimaadaa weedha ka dib."]],
Q:[
[0,["مصدر لفظي","مصدر معنوي","حال","مفعول به"],"«قتلتُهُ قتلًا»: قتلًا is…","It has the same letters as its verb.","«قتلتُهُ قتلًا»: قتلًا…","وافق فعله في لفظه.","«قتلتُهُ قتلًا» : قتلًا est…","Il a les mêmes lettres que son verbe.","«قتلتُهُ قتلًا»: قتلًا waa…","Wuxuu leeyahay xarfaha falkiisa."],
[0,["ظرف زمان","ظرف مكان","مفعول به","حال"],"«صمتُ يومَ الخميسِ»: يوم is…","A noun of time meaning «في».","«صمتُ يومَ الخميسِ»: يوم…","اسم زمان بتقدير «في».","«صمتُ يومَ الخميسِ» : يوم est…","Nom de temps au sens de «في».","«صمتُ يومَ الخميسِ»: يوم waa…","Magac waqti oo macnaha «في» leh."],
[1,["حال","تمييز","مفعول به","مفعول لأجله"],"«تصبَّبَ زيدٌ عرقًا»: عرقًا is…","It explains what was pouring.","«تصبَّبَ زيدٌ عرقًا»: عرقًا…","فسّر ما انبهم من الذوات.","«تصبَّبَ زيدٌ عرقًا» : عرقًا est…","Il précise ce qui coulait.","«تصبَّبَ زيدٌ عرقًا»: عرقًا waa…","Wuxuu caddeeyaa waxa qulqulayay."],
[1,["فاعل","مفعول به ضمير متصل","مبتدأ","مضاف إليه"],"«ضربتُكَ»: the كاف is…","An attached object pronoun.","«ضربتُكَ»: الكاف…","ضمير متصل في محل نصب مفعول به.","«ضربتُكَ» : le كاف est…","Pronom objet suffixe.","«ضربتُكَ»: كاف-ku waa…","Magac-u-yaal mafcuul ah oo ku xidhan."],
[1,["تمييز","حال","نعت","مفعول به"],"«ركبتُ الفرسَ مسرجًا»: مسرجًا is…","It describes the state of the horse.","«ركبتُ الفرسَ مسرجًا»: مسرجًا…","بيّن هيئة الفرس.","«ركبتُ الفرسَ مسرجًا» : مسرجًا est…","Il décrit l’état du cheval.","«ركبتُ الفرسَ مسرجًا»: مسرجًا waa…","Wuxuu sharxayaa xaaladda faraska."]]},
/* 10 المنصوبات 2 */
{C:[
["المستثنى بغير وسوى","قام القوم غيرَ زيدٍ","Always makhfūḍ by iḍāfa.","مخفوض دائمًا بالإضافة.","Toujours au khafḍ par annexion.","Had iyo jeer waa makhfuud idaafa ahaan."],
["خلا، عدا، حاشا","قام القوم خلا زيدًا / زيدٍ","The excepted noun may be in naṣb or khafḍ.","يجوز في المستثنى بعدها النصب والخفض.","Le nom excepté peut être au naṣb ou au khafḍ.","Magaca la reebay wuxuu noqon karaa nasab ama khafdi."],
["المنفي التام","ما قام القوم إلا زيدٌ / زيدًا","After إلّا: badal or naṣb.","يجوز فيه البدل والنصب على الاستثناء.","Après إلّا : badal ou naṣb.","إلّا ka dib: badal ama nasab."],
["النكرة غير المقصودة","يا رجلًا خذ بيدي","A vocative that is manṣūb: an indefinite not meant specifically.","منادى منصوب: نكرة لا يُقصد بها معيّن.","Vocatif au naṣb : indéfini non visé précisément.","Munaadaa nasab ah: nakira aan qof gaar ah loola jeedin."]],
Q:[
[1,["منصوبًا فقط","بدلًا أو منصوبًا","مخفوضًا","مجزومًا"],"«ما قامَ القومُ إلّا زيدٌ»: زيد may be…","Complete and negative: badal or naṣb.","«ما قامَ القومُ إلّا زيدٌ»: يجوز في زيد…","تام منفي: يجوز البدل والنصب.","«ما قامَ القومُ إلّا زيدٌ» : زيد peut être…","Complète et négative : badal ou naṣb.","«ما قامَ القومُ إلّا زيدٌ»: زيد wuxuu noqon karaa…","Dhammaystiran oo diidmo ah: badal ama nasab."],
[0,["Yes, both naṣb and khafḍ are allowed","No, only naṣb","No, only rafʿ","Only after إلّا"],"«قامَ القومُ عدا زيدٍ»: is khafḍ allowed here?","After خلا، عدا، حاشا both are allowed.","«قامَ القومُ عدا زيدٍ»: هل يجوز الخفض هنا؟","بعد خلا وعدا وحاشا يجوز النصب والخفض.","«قامَ القومُ عدا زيدٍ» : le khafḍ est-il permis ici ?","Après خلا، عدا، حاشا, les deux sont permis.","«قامَ القومُ عدا زيدٍ»: khafdi ma la oggol yahay halkan?","خلا، عدا، حاشا ka dib labaduba waa la oggol yahay.",
 {ar:["نعم، يجوز النصب والخفض","لا، النصب فقط","لا، الرفع فقط","بعد إلّا فقط"],fr:["Oui, naṣb et khafḍ sont permis","Non, seulement le naṣb","Non, seulement le rafʿ","Seulement après إلّا"],so:["Haa, nasab iyo khafdi labaduba waa la oggol yahay","Maya, nasab keliya","Maya, rafac keliya","إلّا ka dib keliya"]}],
[1,["نكرة مقصودة","نكرة غير مقصودة","مضاف","علم"],"«يا رجلًا خُذْ بيدي»: رجلًا is…","The speaker calls any man, not a specific one.","«يا رجلًا خُذْ بيدي»: رجلًا…","المتكلم لا يقصد رجلًا بعينه.","«يا رجلًا خُذْ بيدي» : رجلًا est…","Le locuteur appelle n’importe quel homme.","«يا رجلًا خُذْ بيدي»: رجلًا waa…","Qofka hadlaya nin kasta ayuu u yeedhayaa, mid gaar ah maaha."],
[1,["مبني على الضم","شبيه بالمضاف منصوب","مرفوع","مجرور"],"«يا طالعًا جبلًا»: طالعًا is…","It is connected to a word that completes it.","«يا طالعًا جبلًا»: طالعًا…","اتصل به ما يتمّم معناه، فهو شبيه بالمضاف.","«يا طالعًا جبلًا» : طالعًا est…","Il est lié à un mot qui le complète.","«يا طالعًا جبلًا»: طالعًا waa…","Wuxuu ku xidhan yahay eray dhammaystira."],
[0,["It is annexed (muḍāf), so it is manṣūb","It is a proper name","It is a khabar","It is a ḥāl"],"«لا طالبَ علمٍ مذمومٌ»: why is طالب manṣūb, not mabnī?","The noun of lā is manṣūb when it is muḍāf.","«لا طالبَ علمٍ مذمومٌ»: لماذا نُصب «طالب» ولم يُبنَ؟","اسم لا يُنصب إذا كان مضافًا.","«لا طالبَ علمٍ مذمومٌ» : pourquoi طالب est-il au naṣb et non mabnī ?","Le nom de lā est au naṣb quand il est annexé.","«لا طالبَ علمٍ مذمومٌ»: maxay طالب u tahay nasab oo aanay mabnii u ahayn?","Magaca laa waa nasab marka uu mudaaf yahay.",
 {ar:["لأنه مضاف فيُنصب","لأنه علم","لأنه خبر","لأنه حال"],fr:["Il est annexé (muḍāf), donc au naṣb","C’est un nom propre","C’est un khabar","C’est un ḥāl"],so:["Waa mudaaf, sidaa darteed waa nasab","Waa magac gaar ah","Waa khabar","Waa xaal"]}]]},
/* 11 المخفوضات */
{C:[
["مِن / إلى","سرت من البصرة إلى الكوفة","Particles of khafḍ for the starting point and the end point.","حرفا خفض لابتداء الغاية وانتهائها.","Particules de khafḍ pour le point de départ et le point d’arrivée.","Xarfaha khafdi ee bilowga iyo dhammaadka."],
["الكاف","زيدٌ كالأسدِ","Particle of khafḍ for likeness.","حرف خفض للتشبيه.","Particule de khafḍ pour la comparaison.","Xaraf khafdi ee isu ekaanshaha."],
["المضاف / المضاف إليه","كتابُ الطالبِ","The first noun takes its role in the sentence; the second is always makhfūḍ.","المضاف يُعرب بحسب موقعه، والمضاف إليه مخفوض دائمًا.","Le premier nom suit sa fonction ; le second est toujours au khafḍ.","Magaca koowaad wuxuu raacaa doorkiisa; kan labaad had iyo jeer waa makhfuud."],
["ما يقدّر بفي","مكرُ الليلِ","Iḍāfa of time or place, added by later scholars.","إضافة على معنى «في»، زادها بعض الشرّاح.","Annexion de temps ou de lieu, ajoutée par des commentateurs.","Idaafa waqti ama meel, ay ku dareen culimadii dambe."]],
Q:[
[1,["الإضافة","الكاف","التبعية","اللام"],"«زيدٌ كالأسدِ»: الأسد is makhfūḍ by…","The particle of likeness.","«زيدٌ كالأسدِ»: خُفض الأسد بـ…","بحرف الخفض الكاف.","«زيدٌ كالأسدِ» : الأسد est au khafḍ par…","La particule de comparaison.","«زيدٌ كالأسدِ»: الأسد waxaa khafdi ku ah…","Xarafka isu ekaanshaha."],
[1,["مضاف","مضاف إليه مخفوض","نعت","بدل"],"«كتابُ الطالبِ»: الطالب is…","The second noun of the iḍāfa.","«كتابُ الطالبِ»: الطالب…","الاسم الثاني في الإضافة.","«كتابُ الطالبِ» : الطالب est…","Le second nom de l’annexion.","«كتابُ الطالبِ»: الطالب waa…","Magaca labaad ee idaafada."],
[1,["اللام","مِن","في","الباء"],"«ثوبُ خزٍّ» is iḍāfa with the meaning of…","A garment made of silk.","«ثوبُ خزٍّ» إضافة على معنى…","ثوب من خزّ.","«ثوبُ خزٍّ» est une annexion au sens de…","Un vêtement fait de soie.","«ثوبُ خزٍّ» waa idaafa macnaha…","Dhar xariir laga sameeyay."],
[2,["حرف الخفض","الإضافة","التبعية (العطف)","واو ربّ"],"«مررتُ بزيدٍ وعمرٍو»: عمرو is makhfūḍ by…","It follows زيد through ʿaṭf.","«مررتُ بزيدٍ وعمرٍو»: خُفض عمرو بـ…","لأنه معطوف على زيد المخفوض.","«مررتُ بزيدٍ وعمرٍو» : عمرو est au khafḍ par…","Il suit زيد par ʿaṭf.","«مررتُ بزيدٍ وعمرٍو»: عمرو waxaa khafdi ku ah…","Wuxuu raacaa زيد cadfi ahaan."],
[1,["One","Two","Three","None"],"«سرتُ من البصرةِ إلى الكوفةِ»: how many particles of khafḍ?","من and إلى.","«سرتُ من البصرةِ إلى الكوفةِ»: كم حرف خفض؟","«من» و«إلى».","«سرتُ من البصرةِ إلى الكوفةِ» : combien de particules de khafḍ ?","من et إلى.","«سرتُ من البصرةِ إلى الكوفةِ»: immisa xaraf khafdi ah?","من iyo إلى.",
 {ar:["واحد","اثنان","ثلاثة","لا شيء"],fr:["Une","Deux","Trois","Aucune"],so:["Hal","Laba","Saddex","Midna"]}]]}
];
/* Append to the base content and to each translation, keeping positions aligned.
   d (optional) = difficulty for every item added: 1 basic, 2 medium, 3 advanced. */
function APPEND(i,C,Q,dc,dq){const B=LEVELS[i];if(!B)return;
  ['ar','fr','so'].forEach(l=>{const T=TR[l]&&TR[l][i];if(T){T.C=(T.C||[]).slice(0,B.cards.length);T.Q=(T.Q||[]).slice(0,B.quiz.length);
    while(T.C.length<B.cards.length)T.C.push(null);while(T.Q.length<B.quiz.length)T.Q.push(null)}});
  C.forEach((c,k)=>{const card=[c[0],c[2],c[1]];if(dc)card[3]=dc[k];B.cards.push(card);
    [['ar',3],['fr',4],['so',5]].forEach(([l,n])=>{const T=TR[l]&&TR[l][i];if(T)T.C.push(c[n])})});
  Q.forEach((q,k)=>{const qq=[q[2],q[1],q[0],q[3]];if(dq)qq[4]=dq[k];B.quiz.push(qq);const o=q[10]||{};
    [['ar',4],['fr',6],['so',8]].forEach(([l,n])=>{const T=TR[l]&&TR[l][i];if(T)T.Q.push([q[n],o[l]||null,q[n+1]])})});
}
EXTRA.forEach((x,i)=>APPEND(i,x.C,x.Q));
