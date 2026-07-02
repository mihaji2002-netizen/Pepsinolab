/* ========================================================
   PEPSINO LAB — پرونده محرمانه زیست دوازدهم
   Exam-Centric Architecture (All 25 Questions + Chapters)
   ======================================================== */

// --- CHAPTER DATA (For deep dive details) ---
const CHAPTERS = {
  1: { id:1, title:'مولکول‌های اطلاعاتی', color:'#4d90fe',
       traps:['تفاوت عمل رنابسپاراز در پروکاریوت‌ها و یوکاریوت‌ها (تعداد نقاط آغاز متفاوت است).','گریفیت فقط انتقال صفت را کشف کرد، عامل انتقال (دنا) را ایوری مشخص کرد.','در ساختار دنا، گوانین و سیتوزین ۳ پیوند هیدروژنی دارند (باز شدنشان سخت‌تر است).'],
       tips:['همیشه به یاد داشته باش: ریبوز در رنا اکسیژن بیشتری نسبت به دئوکسی‌ریبوز در دنا دارد.','در همانندسازی، آنزیم هلیکاز پیوند هیدروژنی را می‌شکند، اما دنابسپاراز پیوند فسفودی‌استر می‌سازد.']
     },
  2: { id:2, title:'جریان اطلاعات در یاخته', color:'#e0503f',
       traps:['محصولات ژن‌های فعال همیشه پروتئین (آمینواسیددار) نیستند (مثل رنای ناقل و رناتنی).','کدون‌های پایان رمز هیچ آمینواسیدی نیستند و پادکدون هم ندارند.','پیرایش رنا در یوکاریوت‌ها درون هسته انجام می‌شود، نه سیتوپلاسم.'],
       tips:['جهش خاموش تأثیری روی پروتئین ندارد، اما توالی دنا را تغییر می‌دهد!','در اپران لک باکتری‌ها، الکتوز نقش القاکننده دارد.']
     },
  3: { id:3, title:'انتقال اطلاعات در نسل‌ها', color:'#e5b34a',
       traps:['صفات وابسته به جنس روی فامتن X قرار دارند نه Y.','هم‌توانی (هر دو الل کامل بروز می‌کنند مثل خون AB) و بارزیت ناقص (حد واسط بروز می‌کند مثل گل صورتی) متفاوت‌اند.','پدر هموفیل بیماری را به پسر منتقل نمی‌کند (پسر X را از مادر می‌گیرد).'],
       tips:['برای حل مسائل ژنتیک وابسته به جنس، گامت‌های نر را XY و ماده را XX بنویس و الل‌ها را روی X سوار کن.']
     },
  4: { id:4, title:'تغییر در اطلاعات وراثتی', color:'#37c98a',
       traps:['جهش جابه‌جایی بین فامتن‌های غیرهمتا رخ می‌دهد، در حالی که کراسینگ‌اور بین فامینک‌های غیرخواهری فامتن‌های همتاست.','انتخاب طبیعی جمعیت را تغییر می‌دهد نه فرد را!','در گونه‌زایی دگرمیهنی حتماً سد فیزیکی لازم است، در هم‌میهنی نه.'],
       tips:['رانش ژنی در جمعیت‌های کوچک اثر بسیار مخرب‌تری دارد.','گیاهان چندلادی (پلی‌پلوئید) نمونه‌ی بارز گونه‌زایی هم‌میهنی هستند.']
     },
  5: { id:5, title:'از ماده به انرژی', color:'#4d90fe',
       traps:['قندکافت (گلیکولیز) در سیتوپلاسم رخ می‌دهد و نیازی به اکسیژن ندارد.','روش ساخته‌شدن ATP در قندکافت «در سطح پیش‌ماده» است، در زنجیره انتقال الکترون «اکسایشی» است.'],
       tips:['تخمیر الکلی CO2 تولید می‌کند (ورآمدن خمیر)، اما تخمیر لاکتیکی تولید نمی‌کند.','در چرخه کربس به ازای هر گلوکز، چرخه ۲ بار می‌چرخد.']
     },
  6: { id:6, title:'از انرژی به ماده', color:'#37c98a',
       traps:['تیلاکوئیدهای کلروپلاست ساختارهای غشایی و کیسه‌مانند و متصل به هم هستند.','گیاهان CAM در شب CO2 را تثبیت می‌کنند اما چرخه کالوین آن‌ها در روز انجام می‌شود.','الکترون خارج شده از فتوسیستم ۲ توسط تجزیه نوری آب جبران می‌شود.'],
       tips:['آنزیم روبیسکو هم کربوکسیلاز است و هم اکسیژناز (در تنفس نوری).','تثبیت کربن در C4 جدایی مکانی دارد و در CAM جدایی زمانی.']
     },
  7: { id:7, title:'فناوری‌های نوین زیستی', color:'#e0503f',
       traps:['بنزوپیرن مستقیماً سرطان‌زاست، اما سدیم نیتریت خودش سرطان‌زا نیست (به ترکیب سرطان‌زا تبدیل می‌شود).','آنزیم لیگاز پیوند فسفودی‌استر را تشکیل می‌دهد (نمی‌شکند!).'],
       tips:['واکسن‌های نوترکیب با انتقال ژن پروتئین سطحی ویروس تولید می‌شوند، نه با خود ویروس زنده.','برای برش دنا و ناقل، باید از یک نوع آنزیم محدودکننده استفاده شود.']
     },
  8: { id:8, title:'رفتار جانوران', color:'#e5b34a',
       traps:['موفقیت زادآوری داشتن بیشترین تعداد زاده‌ها نیست، بلکه بقای آن‌ها تا رسیدن به تولیدمثل است.','شرطی شدن کلاسیک=پاولف(سگ و زنگ)، شرطی شدن فعال=اسکینر(موش و اهرم).'],
       tips:['در دیدگاه انتخاب طبیعی، رفتارها بر اساس سود و هزینه ارزیابی می‌شوند.','نقش‌پذیری (مثل جوجه غازها) فقط در دوره حساس ابتدای زندگی رخ می‌دهد.']
     }
};

// --- EXAM QUESTIONS DATA (All 25 Qs from official exam) ---
const EXAM_DATA = [
  // 1. True/False
  { q_id:1, type:'درستی یا نادرستی', pts:0.5, ch:1,
    q: 'جاندارانی که فامتن (کروموزوم) آنها به غشای یاخته متصل است، دارای نوکلئیک اسید خطی هستند.',
    a: 'نادرست — باکتری‌ها دارای نوکلئیک اسید حلقوی هستند. (فصل ۱)' },
  { q_id:2, type:'درستی یا نادرستی', pts:0.5, ch:2,
    q: 'در تمام محصولاتی که توسط ژن‌های فعال ساخته می‌شوند، آمینواسید وجود دارد.',
    a: 'نادرست — رنای ناقل و رنای رناتنی فاقد آمینواسید هستند. (فصل ۲)' },
  { q_id:3, type:'درستی یا نادرستی', pts:0.5, ch:3,
    q: 'صفات وابسته به جنس به صفاتی می‌گویند که جایگاه ژنی آنها بر روی فامتن X قرار دارد.',
    a: 'درست — (فصل ۳)' },
  { q_id:4, type:'درستی یا نادرستی', pts:0.5, ch:7,
    q: 'بنزوپیرن همانند سدیم نیتریت موجود در کالباس، به ترکیباتی تبدیل می‌شود که قابلیت سرطان‌زایی دارند.',
    a: 'نادرست — بنزوپیرن خودش مستقیماً سرطان‌زاست. (فصل ۷)' },
  { q_id:5, type:'درستی یا نادرستی', pts:0.5, ch:5,
    q: 'روش ساخته شدن ATP در قندکافت (گلیکولیز) همانند روش ساخته شدن ATP به کمک کرآتین فسفات است.',
    a: 'درست — هر دو ساخته شدن در سطح پیش‌ماده هستند. (فصل ۵)' },
  { q_id:6, type:'درستی یا نادرستی', pts:0.5, ch:6,
    q: 'تیلاکوئیدهای درون سبز‌دیسه (کلروپلاست)، ساختارهایی غشایی و کیسه‌مانند و متصل به هم هستند.',
    a: 'درست — (فصل ۶)' },
  { q_id:7, type:'درستی یا نادرستی', pts:0.5, ch:6,
    q: 'جانداران فتوسنتز کننده در فتوبیوراکتورها می‌توانند انواعی از مواد را بسازند که می‌توان از آنها در تولید سوخت زیستی استفاده کرد.',
    a: 'درست — (فصل ۶)' },
  { q_id:8, type:'درستی یا نادرستی', pts:0.5, ch:8,
    q: 'داشتن بیشترین تعداد زاده‌ها، معیاری برای موفقیت زادآوری در جانوران است.',
    a: 'نادرست — زاده‌های سالم و زیستا معیار است، نه فقط تعداد. (فصل ۸)' },

  // 2. Fill in the blanks
  { q_id:9, type:'جای خالی', pts:0.25, ch:7,
    q: 'امروزه انواعی از مایه پنیرها وجود دارد که از ................. و ریزجانداران (میکروارگانیسم‌ها) به دست می‌آیند.',
    a: 'گیاهان (فصل ۷)' },
  { q_id:10, type:'جای خالی', pts:0.25, ch:2,
    q: 'به نواحی که در مولکول دنا وجود دارد ولی ............... آن در رنای پیک سیتوپلاسمی حذف شده میانه (اینترون) می‌گویند.',
    a: 'رونوشت (فصل ۲)' },
  { q_id:11, type:'جای خالی', pts:0.25, ch:3,
    q: 'در صفت رنگ گل میمونی، در تمام انواع آمیزش‌هایی که بین دو گل میمونی با ژن‌نمود متفاوت می‌توان در نظر گرفت، امکان مشاهده زاده‌ای با رخ‌نمود ........... وجود دارد.',
    a: 'صورتی (فصل ۳)' },
  { q_id:12, type:'جای خالی', pts:0.25, ch:4,
    q: 'نوعی عامل برهم زنندۀ تعادل ژنی جمعیت که در گونه‌زایی دگرمیهنی متوقف می‌شود، ...................... است.',
    a: 'شارش ژن (فصل ۴)' },
  { q_id:13, type:'جای خالی', pts:0.25, ch:5,
    q: 'در نوعی تخمیر که باعث ورآمدن خمیر نان می‌شود، گیرندۀ الکترون‌های NADH مولکول ................ است.',
    a: 'اتانال (فصل ۵)' },
  { q_id:14, type:'جای خالی', pts:0.25, ch:6,
    q: 'حداکثر جذب سبزینه a در مرکز واکنش فتوسیستمی که کمبود الکترون خود را از فتوسیستم دیگر جبران می‌کند، در طول موج ............ نانومتر است.',
    a: '۷۰۰ (P700 - فتوسیستم ۱) (فصل ۶)' },
  { q_id:15, type:'جای خالی', pts:0.25, ch:7,
    q: 'تولید کاتالیزورهای زیستی در دوره زیست فناوری ..................... ممکن شد.',
    a: 'کلاسیک (فصل ۷)' },
  { q_id:16, type:'جای خالی', pts:0.25, ch:8,
    q: 'در اجتماع مورچه‌های برگ‌بُر، مورچه‌های کوچک‌تر، کار .................... را انجام می‌دهند.',
    a: 'دفاع (فصل ۸)' },

  // 3. Multiple Choice (Parentheses)
  { q_id:17, type:'انتخاب از پرانتز', pts:0.25, ch:1,
    q: 'آنزیم دنابسپاراز (DNAپلیمراز) همانند آنزیم لیگاز توانایی (شکستن - تشکیل) پیوند فسفودی‌استر را دارد.',
    a: 'تشکیل (فصل ۱)' },
  { q_id:18, type:'انتخاب از پرانتز', pts:0.25, ch:2,
    q: 'هیستون‌ها توسط رناتن (روی شبکه آندوپلاسمی - آزاد در سیتوپلاسم) ساخته می‌شوند.',
    a: 'آزاد در سیتوپلاسم (چون پروتئین هسته‌ای‌اند) (فصل ۲)' },
  { q_id:19, type:'انتخاب از پرانتز', pts:0.25, ch:3,
    q: 'در یک صفت مستقل از جنس، در صورتی که بین دو دگره رابطه (بارز و نهفتگی - هم‌توانی) برقرار باشد، تعداد رخ‌نمودها کمتر از ژن‌نمودها است.',
    a: 'بارز و نهفتگی (۲ رخ‌نمود در مقابل ۳ ژن‌نمود) (فصل ۳)' },
  { q_id:20, type:'انتخاب از پرانتز', pts:0.25, ch:4,
    q: 'در بیماری کم خونی ناشی از گویچه‌های قرمز داسی شکل، در رشتۀ الگوی دنای هموگلوبین (جهش‌یافته - طبیعی)، تمام نوکلئوتیدهای رمز مربوط به ششمین آمینواسید، دارای باز آلی پیریمیدین هستند.',
    a: 'طبیعی (فصل ۴)' },
  { q_id:21, type:'انتخاب از پرانتز', pts:0.25, ch:5,
    q: 'در فرایند قندکافت، مولکولی که اکسید می‌شود (قند فسفاته - اسید دو فسفاته) است.',
    a: 'قند فسفاته (فصل ۵)' },
  { q_id:22, type:'انتخاب از پرانتز', pts:0.25, ch:6,
    q: 'منبع تأمین الکترون در باکتری‌هایی که از آنها برای تصفیه فاضلاب استفاده می‌شود، (H2O - H2S) است.',
    a: 'H2S (باکتری‌های گوگردی) (فصل ۶)' },
  { q_id:23, type:'انتخاب از پرانتز', pts:0.25, ch:7,
    q: 'در مهندسی ژنتیک، در مرحله جداسازی یاخته‌های تراژنی، تنوع باکتری‌های محیط کشت فاقد پادزیست (بیشتر - کمتر) از محیط کشت دارای پادزیست است.',
    a: 'بیشتر (فصل ۷)' },
  { q_id:24, type:'انتخاب از پرانتز', pts:0.25, ch:8,
    q: 'در رفتارشناسی با دیدگاه انتخاب طبیعی (چرایی - چگونگی) رفتارها مورد بررسی قرار می‌گیرد.',
    a: 'چرایی (فصل ۸)' },

  // Descriptive
  { q_id:25, type:'تشریحی - چارگاف', pts:0.5, ch:1,
    q: 'در آزمایش مزلسون و استال از ایزوتوپ کدام عنصر استفاده شد (شماره روی دنا)؟ آیا قند موجود در این رشته نوکلئوتیدی با قند ساختار ATP یکسان است؟',
    a: 'الف) نیتروژن (شماره ۲) / ب) خیر، در دنا دئوکسی‌ریبوز و در ATP ریبوز است. (فصل ۱)' },
  { q_id:26, type:'تشریحی - رونویسی', pts:0.75, ch:1,
    q: 'در تصویر مولکول‌های اطلاعاتی، آنزیم تخریب کننده ماده آلی چه نام دارد؟ چه نوع دنا یا دناهای سیتوپلاسمی در مخمرها (قارچ‌ها) وجود دارد؟',
    a: 'الف) دنا (DNA) / ب) دنای میتوکندری و دیسک (پلازمید). (فصل ۱)' },
  { q_id:27, type:'تشریحی - آنزیم', pts:0.5, ch:1,
    q: 'در ساختار پروتئین‌ها، گروهی که ویژگی‌های منحصر به فرد آمینواسید به آن بستگی دارد در کدام ساختار مؤثرتر است؟ چرا بخش غیرآلی نمی‌تواند کوآنزیم باشد؟',
    a: 'الف) ساختار سوم / ب) چون کوآنزیم‌ها مواد آلی هستند، مواد معدنی مثل یون‌های فلزی کوآنزیم نیستند. (فصل ۱)' },
  { q_id:28, type:'تشریحی', pts:0.5, ch:2,
    q: 'در مرحله طویل شدن رونویسی، رشته الگو با کدام رشته یا رشته‌ها پیوند هیدروژنی تشکیل می‌دهد؟',
    a: 'رشته رمزگذار (رشته مکمل خودش) و رشته‌ی تازه ساخت رنا. (فصل ۲)' },
  { q_id:29, type:'تشریحی - ترجمه', pts:1.0, ch:2,
    q: 'رنای ناقل دارای متیونین هرگز وارد کدام جایگاه رناتن نمی‌شود؟ علت تا خوردن رنای ناقل روی خودش چیست؟ قند مصرفی ترجیحی باکتری اشرشیاکالی چیست؟',
    a: 'الف) جایگاه E / ب) وجود نوکلئوتیدهای مکمل که پیوند هیدروژنی می‌دهند / ج) گلوکز. (فصل ۲)' },
  { q_id:30, type:'تشریحی - ژنتیک خون', pts:0.75, ch:3,
    q: 'زنی فاقد پروتئین D و دارای یک نوع کربوهیدرات (A یا B) با مردی فاقد هردو کربوهیدرات و دارای D ازدواج کرده. فرزند B- شده. ژن‌نمود Rh والدین؟ رخ‌نمود ABO مادر؟',
    a: 'الف) پدر Dd و مادر dd / ب) گروه خونی مادر B است. (فصل ۳)' },
  { q_id:31, type:'تشریحی - صفات پیوسته', pts:0.5, ch:3,
    q: 'ذرت‌هایی با دو جایگاه ژنی خالص بارز، به کدام رخ‌نمود آستانه طیف نزدیک‌ترند؟ برای فراوان‌ترین رخ‌نمود یک ژن‌نمود بنویسید.',
    a: 'الف) آستانه قرمز (چون ۴ الل بارز دارند) / ب) سه الل بارز مثل AaBbCc. (فصل ۳)' },
  { q_id:32, type:'تشریحی - بیماری‌ها', pts:0.5, ch:4,
    q: 'چرا تغذیه نوزاد مبتلا به PKU با شیر مادر باعث آسیب مغزی می‌شود؟',
    a: 'تجمع فنیل‌آلانین موجود در شیر مادر در بدن نوزاد، به ایجاد ترکیبات خطرناک منجر می‌شود. (فصل ۴)' },
  { q_id:33, type:'تشریحی - کراسینگ‌اور', pts:0.5, ch:4,
    q: 'در پدیده‌ی چلیپایی شدن، گامت‌های نوترکیب دارای چه دگره‌هایی خواهند بود؟',
    a: 'دگره‌های ABd و abD (تبادل قطعات بین کروماتیدهای غیرخواهری). (فصل ۴)' },
  { q_id:34, type:'تشریحی - تنفس یاخته‌ای', pts:0.75, ch:5,
    q: 'در کدام مرحله تنفس هوازی بیشترین CO2 آزاد می‌شود؟ در کدام مرحله ترکیب سه‌کربنی دیده نمی‌شود؟ کدام حامل الکترون در تمام مراحل ایجاد می‌شود؟',
    a: 'الف) چرخه کربس / ب) چرخه کربس / ج) NADH. (فصل ۵)' },
  { q_id:35, type:'تشریحی - انتقال الکترون', pts:0.75, ch:5,
    q: 'کدام در غشای درونی میتوکندری و کدام در تیلاکوئید است: الف) اکسایش مولکول‌های حامل الکترون، ب) تجزیه مولکول آب، ج) تعداد پمپ‌های پروتون بیشتر.',
    a: 'الف) میتوکندری / ب) تیلاکوئید / ج) میتوکندری. (فصل ۵ و ۶)' },
  { q_id:36, type:'تشریحی - فتوسنتز', pts:0.75, ch:6,
    q: 'در گیاهان CAM برای تثبیت کربن تقسیم‌بندی مکانی صورت گرفته یا زمانی؟ کربن‌دی‌اکسید آزاد شده در تنفس نوری از مولکول دوکربنی است یا سه‌کربنی؟',
    a: 'الف) زمانی (شب و روز) / ب) دوکربنی. (فصل ۶)' },
  { q_id:37, type:'تشریحی - فناوری', pts:0.5, ch:7,
    q: 'ایراد اینترفرون تولید شده با مهندسی ژنتیک چیست؟ مزیت اینترفرون تولید شده با مهندسی پروتئین چیست؟',
    a: 'الف) داشتن پیوندهای نادرست بین آمینواسیدها (فعالیت کمتر) / ب) پایداری بیشتر. (فصل ۷)' },
  { q_id:38, type:'تشریحی - رفتارشناسی', pts:0.75, ch:8,
    q: 'در ستون‌ها، ارتباط منطقی را بیابید: الف) بالا کشیدن گوشت با نخ توسط کلاغ -> ؟ ، ب) نخوردن پروانه مونارک توسط پرنده مسموم شده -> ؟',
    a: 'الف با 1 (حل مسئله مانند فشار دادن اهرم اسکینر) ، ب با 2 (شرطی شدن فعال/آزمون و خطا). (فصل ۸)' },
  { q_id:39, type:'تشریحی - زادآوری', pts:1.0, ch:8,
    q: 'هدف از انتخاب جیرجیرک ماده بزرگ‌تر توسط نر چیست؟ خوردن خاک رس توسط طوطی‌ها چه هدفی دارد؟',
    a: 'الف) ماده‌ی بزرگ‌تر تخمک بیشتری دارد و زاده‌ی بیشتری تولید می‌کند / ب) خنثی کردن مواد سمی غذاهای گیاهی گوارش. (فصل ۸)' }
];

// --- COMMON MISTAKES (all strictly from the Grade-12 Biology textbook) ---
const MISTAKES = [
  { ch:1, wrong:'دنابسپاراز (DNAپلیمراز) پیوند هیدروژنی را می‌شکند.', right:'هلیکاز پیوند هیدروژنی را می‌شکند؛ دنابسپاراز پیوند فسفودی‌استر می‌سازد.' },
  { ch:1, wrong:'قند موجود در دنا با قند ATP یکسان است.', right:'قند دنا دئوکسی‌ریبوز است، اما قند ATP و رنا ریبوز است.' },
  { ch:2, wrong:'محصول همه‌ی ژن‌های فعال، پروتئین (آمینواسیددار) است.', right:'ژن‌های سازنده‌ی رنای ناقل و رناتنی، محصولی بدون آمینواسید تولید می‌کنند.' },
  { ch:2, wrong:'هیستون‌ها روی شبکه‌ی آندوپلاسمی ساخته می‌شوند.', right:'هیستون‌ها روی رناتن‌های آزاد در سیتوپلاسم ساخته می‌شوند.' },
  { ch:2, wrong:'کدون‌های پایان برای یک آمینواسید رمز دارند.', right:'کدون‌های پایان رمز هیچ آمینواسیدی نیستند و پادکدون هم ندارند.' },
  { ch:3, wrong:'بارزیت ناقص و هم‌توانی یک چیزند.', right:'در بارزیت ناقص حد واسط بروز می‌کند (گل صورتی)، در هم‌توانی هر دو الل کامل بروز می‌کنند (خون AB).' },
  { ch:3, wrong:'پدر می‌تواند صفت وابسته به X را به پسرش منتقل کند.', right:'پسر فامتن X را فقط از مادر می‌گیرد؛ پس صفت وابسته به X از پدر به پسر نمی‌رسد.' },
  { ch:4, wrong:'جابه‌جایی و کراسینگ‌اور یکی هستند.', right:'جابه‌جایی بین فامتن‌های غیرهمتا، اما کراسینگ‌اور بین فامینک‌های غیرخواهری فامتن‌های همتاست.' },
  { ch:4, wrong:'انتخاب طبیعی روی «فرد» اثر می‌گذارد و او را تغییر می‌دهد.', right:'انتخاب طبیعی فراوانی الل‌ها را در «جمعیت» تغییر می‌دهد، نه خود فرد را.' },
  { ch:5, wrong:'قندکافت (گلیکولیز) در راکیزه (میتوکندری) انجام می‌شود.', right:'قندکافت در سیتوپلاسم (سیتوسل) انجام می‌شود و به اکسیژن نیاز ندارد.' },
  { ch:5, wrong:'بیشترین کربن‌دی‌اکسید در قندکافت آزاد می‌شود.', right:'در قندکافت اصلاً CO₂ آزاد نمی‌شود؛ بیشترین CO₂ در چرخه‌ی کربس آزاد می‌شود.' },
  { ch:5, wrong:'تخمیر لاکتیکی هم مثل الکلی کربن‌دی‌اکسید تولید می‌کند.', right:'فقط تخمیر الکلی CO₂ تولید می‌کند (ورآمدن خمیر)؛ تخمیر لاکتیکی نه.' },
  { ch:6, wrong:'چرخه‌ی کالوین روی غشای تیلاکوئید انجام می‌شود.', right:'چرخه‌ی کالوین در بستره (استروما) انجام می‌شود؛ تجزیه‌ی آب در تیلاکوئید است.' },
  { ch:6, wrong:'روبیسکو فقط نقش کربوکسیلاز (تثبیت کربن) دارد.', right:'روبیسکو در تنفس نوری نقش اکسیژناز هم دارد.' },
  { ch:6, wrong:'گیاهان C4 و CAM هر دو جدایی مکانی دارند.', right:'در C4 جدایی مکانی است، اما در CAM جدایی زمانی (شب و روز) است.' },
  { ch:7, wrong:'سدیم نیتریت مثل بنزوپیرن مستقیماً سرطان‌زاست.', right:'سدیم نیتریت در بدن به ترکیب سرطان‌زا تبدیل می‌شود، اما بنزوپیرن مستقیماً سرطان‌زاست.' },
  { ch:7, wrong:'آنزیم لیگاز پیوند فسفودی‌استر را می‌شکند.', right:'لیگاز پیوند فسفودی‌استر را تشکیل می‌دهد (دو قطعه را به هم می‌چسباند).' },
  { ch:8, wrong:'نترسیدن کلاغ‌ها از مترسک، نوعی شرطی‌شدن است.', right:'این «خوگیری (عادی‌شدن)» است، نه شرطی‌شدن.' },
  { ch:8, wrong:'معیار موفقیت زادآوری، داشتن بیشترین تعداد زاده است.', right:'معیار، زنده‌ماندن زاده‌ها تا رسیدن به سن تولیدمثل است.' }
];

// --- POINTS DECODER (بارم‌شکن) ---
const DECODER = [
  { pts:'۰/۲۵', n:'۱', ex:'یک جای خالی یا یک گزینه‌ی صحیح؛ مثل نوشتن «صورتی» — فقط ۱ کلیدواژه.' },
  { pts:'۰/۵', n:'۲', ex:'سوال چارگاف: «نیتروژن» + «خیر» = ۲ کلیدواژه‌ی دقیق.' },
  { pts:'۰/۷۵', n:'۳', ex:'سوال تنفس یاخته‌ای: «کربس» + «کربس» + «NADH» = ۳ کلیدواژه.' },
  { pts:'۱', n:'۴', ex:'سوال ترجمه: «جایگاه E» + «نوکلئوتید مکمل» + «گلوکز» و... هر بخش ۰/۲۵.' },
  { pts:'۲', n:'۸', ex:'سوال درست/نادرست ۸ موردی؛ هر عبارت دقیقاً ۰/۲۵ نمره دارد.' }
];

// SVG Icons
const I_EYE = `<svg class="w-5 h-5 inline mr-1 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>`;
const I_SKULL = `<svg class="w-5 h-5 inline mr-1 opacity-80 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>`;
const I_STAR = `<svg class="w-5 h-5 inline mr-1 opacity-80 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>`;
const I_Q = `<svg class="w-5 h-5 inline mr-1 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/></svg>`;

const el = (tag, attrs={}, children=[]) => {
  const e = document.createElement(tag);
  for(let k in attrs){
    if(k==='cls') e.className = attrs[k];
    else if(k==='html') e.innerHTML = attrs[k];
    else if(k==='onclick') e.onclick = attrs[k];
    else e.setAttribute(k, attrs[k]);
  }
  children.forEach(c => typeof c==='string'?e.appendChild(document.createTextNode(c)):e.appendChild(c));
  return e;
};

// FX Logic
const toggleTheme = () => {
  const isLight = document.documentElement.classList.toggle('light');
  const svgMoon = `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"></path></svg>`;
  const svgSun = `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
  document.getElementById('theme-knob').innerHTML = isLight ? svgSun : svgMoon;
};

const initFX = () => {
  const bg = el('div', {id:'bg-fx'}, [el('div', {cls:'blob a'}), el('div', {cls:'blob b'}), el('div', {cls:'blob c'})]);
  document.body.appendChild(bg);
  const switcher = el('div', {cls:'theme-toggle', onclick:toggleTheme}, [
    el('div', {cls:'knob', id:'theme-knob', html:`<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"></path></svg>`})
  ]);
  document.body.appendChild(switcher);

  if (window.matchMedia("(pointer: fine)").matches) {
    const layer = el('div', {cls:'cursor-layer'});
    const core = el('div', {id:'cursor-core'});
    const ring = el('div', {id:'cursor-ring'});
    layer.appendChild(core); layer.appendChild(ring);
    document.body.appendChild(layer);
    let mouseX = window.innerWidth/2, mouseY = window.innerHeight/2;
    let ringX = mouseX, ringY = mouseY;
    let dots = [];
    window.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });
    const animate = () => {
      ringX += (mouseX - ringX) * 0.2; ringY += (mouseY - ringY) * 0.2;
      core.style.left = mouseX+'px'; core.style.top = mouseY+'px';
      ring.style.left = ringX+'px'; ring.style.top = ringY+'px';
      
      const hovered = document.elementFromPoint(mouseX, mouseY);
      const isClick = hovered && (hovered.tagName==='BUTTON' || hovered.closest('.glass-card') || hovered.closest('.chip') || hovered.closest('.theme-toggle'));
      core.style.width = isClick ? '6px' : '12px'; core.style.height = isClick ? '6px' : '12px';
      ring.style.width = isClick ? '50px' : '38px'; ring.style.height = isClick ? '50px' : '38px';
      ring.style.background = isClick ? 'rgba(255,255,255,0.05)' : 'transparent';

      if(Math.random() > 0.3) {
        const d = document.createElement('div'); d.className = 'trail-dot';
        d.style.left = mouseX + (Math.random()*10-5) + 'px'; d.style.top = mouseY + (Math.random()*10-5) + 'px';
        const s = Math.random()*3 + 1; d.style.width = s+'px'; d.style.height = s+'px';
        d.style.background = document.documentElement.classList.contains('light') ? 'var(--accent)' : '#fff';
        d.style.opacity = '0.6'; layer.appendChild(d); dots.push({el:d, age:0});
      }
      for(let i=dots.length-1; i>=0; i--){
        dots[i].age += 0.05;
        dots[i].el.style.opacity = Math.max(0, 0.6 - dots[i].age);
        dots[i].el.style.transform = `translate(-50%, -50%) scale(${1 - dots[i].age})`;
        if(dots[i].age >= 0.6){ dots[i].el.remove(); dots.splice(i, 1); }
      }
      requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }
};

// UI State
let activeFilter = 0; // 0 = all

const renderBoard = () => {
  const app = document.getElementById('app');
  app.innerHTML = '';
  
  // Header
  const header = el('header', {cls:'hero-bg p-8 md:p-16 border-b border-[var(--glass-border)] fade-up flex flex-col items-center justify-center text-center relative z-10'});
  header.innerHTML = `
    <div class="text-[var(--accent)] font-bold tracking-[0.2em] mb-3 font-['Special_Elite'] flex items-center gap-3 drop-shadow-lg">
      <svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m4 0h14"/></svg>
      PEPSINO LAB
    </div>
    <div class="border-y border-red-500/50 py-2 px-10 mb-5 bg-red-500/10 backdrop-blur-md rounded-lg shadow-[0_0_20px_rgba(224,80,63,0.2)]">
      <h1 class="text-3xl md:text-5xl font-black text-red-500 tracking-wider">TOP SECRET</h1>
    </div>
    <h2 class="text-2xl md:text-4xl font-bold mb-2 drop-shadow-md">تحلیل جامع سوالات خرداد ۱۴۰۴</h2>
    <p class="text-[var(--text-muted)] text-lg md:text-xl font-medium">ارائه ویژه بررسی خط‌به‌خط آزمون نهایی زیست‌شناسی</p>
  `;
  app.appendChild(header);

  const main = el('main', {cls:'p-6 md:p-12 max-w-7xl mx-auto relative z-10'});

  // Featured tools: Common Mistakes + Points Decoder
  const feat = el('div', {cls:'grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 fade-up'});
  const mCard = el('div', {cls:'feature-card', onclick:openMistakesModal});
  mCard.innerHTML = `
    <div class="fc-img" style="background-image:url('mistakes.jpeg')"></div>
    <div class="fc-veil" style="background:linear-gradient(0deg, rgba(90,8,8,.94), rgba(10,5,5,.30) 72%)"></div>
    <div class="fc-content">
      <div class="stamp stamp-red text-[10px] mb-2">DANGER FILE</div>
      <h3 class="text-2xl md:text-3xl font-black text-white drop-shadow-lg">۱۸ اشتباه مرگبار امتحان نهایی</h3>
      <p class="text-gray-200 mt-1 font-medium">پرتکرارترین دام‌ها — همه دقیقاً از کتاب زیست دوازدهم.</p>
    </div>`;
  const sCard = el('div', {cls:'feature-card', onclick:openScoringModal});
  sCard.innerHTML = `
    <div class="fc-img" style="background-image:url('scoring.jpeg')"></div>
    <div class="fc-veil" style="background:linear-gradient(0deg, rgba(90,62,8,.94), rgba(10,8,3,.30) 72%)"></div>
    <div class="fc-content">
      <div class="stamp stamp-gold text-[10px] mb-2">SCORE HACK</div>
      <h3 class="text-2xl md:text-3xl font-black text-white drop-shadow-lg">بارم‌شکن: از کجا بفهمم درست نوشتم؟</h3>
      <p class="text-gray-200 mt-1 font-medium">راز نمره‌گذاری پاسخنامه‌ی رسمی + چک‌لیست جواب کامل.</p>
    </div>`;
  feat.appendChild(mCard); feat.appendChild(sCard);
  main.appendChild(feat);
  
  // Filter Bar
  const filters = el('div', {cls:'flex items-center gap-3 overflow-x-auto filter-wrap pb-4 mb-8 fade-up'});
  filters.appendChild( el('button', {
    cls:`chip flex-shrink-0 ${activeFilter === 0 ? 'active bg-[var(--accent)]' : ''}`,
    html: `همه‌ی سوالات (۳۹ مورد)`,
    onclick: () => { activeFilter = 0; renderBoard(); }
  }));
  Object.values(CHAPTERS).forEach(ch => {
    filters.appendChild( el('button', {
      cls:`chip flex-shrink-0 flex items-center gap-2 ${activeFilter === ch.id ? 'active' : ''}`,
      html: `<span class="ch-dot" style="color:${ch.color}; ${activeFilter === ch.id ? 'color:#fff' : ''}"></span> ${ch.sub}: ${ch.title}`,
      style: activeFilter === ch.id ? `background:${ch.color}` : '',
      onclick: () => { activeFilter = ch.id; renderBoard(); }
    }));
  });
  main.appendChild(filters);

  // Question Grid
  const grid = el('div', {cls:'grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6'});
  
  let qList = EXAM_DATA;
  if(activeFilter > 0) qList = qList.filter(q => q.ch === activeFilter);
  
  qList.forEach((q, idx) => {
    const ch = CHAPTERS[q.ch];
    const card = el('div', {cls:'glass glass-card p-6 fade-up flex flex-col', onclick:() => openQModal(q, ch)});
    card.style.animationDelay = (Math.min(idx*0.04, 0.4)) + 's';
    
    card.innerHTML = `
      <div class="flex justify-between items-start mb-4">
        <div class="flex items-center gap-2">
          <div class="q-num text-4xl">Q${q.q_id}</div>
          <div class="pts text-[var(--accent)]">${q.pts} نمره</div>
        </div>
        <div class="ch-badge" style="color:${ch.color}; border-color:${ch.color}40; background:${ch.color}15">
          <span class="ch-dot"></span>فصل ${q.ch}
        </div>
      </div>
      <div class="text-sm font-bold text-[var(--text-muted)] mb-3 uppercase tracking-widest font-['Special_Elite']">${q.type}</div>
      <div class="text-lg font-bold leading-relaxed mb-6 flex-grow">${q.q}</div>
      <div class="mt-auto border-t border-[var(--glass-border)] pt-4 flex items-center justify-between opacity-60 text-sm font-bold">
        <span>مشاهده پاسخ و تحلیل</span>
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
      </div>
    `;
    grid.appendChild(card);
  });

  main.appendChild(grid);
  app.appendChild(main);
};

// Modal Logic
const openQModal = (q, ch) => {
  const overlay = el('div', {cls:'modal-backdrop', id:'q-modal', onclick:(e)=>{
    if(e.target.id === 'q-modal') closeQModal();
  }});

  const card = el('div', {cls:'glass modal-card relative p-6 md:p-10 flex flex-col gap-6'});
  
  // Close Button
  card.appendChild(el('button', {
    cls:'absolute top-4 left-4 p-2 text-[var(--text-muted)] hover:text-red-500 transition',
    html:`<svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>`,
    onclick:closeQModal
  }));

  // Top info
  card.innerHTML += `
    <div class="flex flex-wrap items-center gap-4 border-b border-[var(--glass-border)] pb-4 pr-6">
      <div class="q-num text-5xl opacity-80">Q${q.q_id}</div>
      <div class="pts text-xl text-[var(--accent)]">${q.pts} نمره</div>
      <div class="ch-badge text-base px-4 py-1 ml-auto" style="color:${ch.color}; border-color:${ch.color}40; background:${ch.color}15">
        <span class="ch-dot"></span>${ch.sub}: ${ch.title}
      </div>
    </div>
  `;

  // Question & Answer
  const qaWrap = el('div', {cls:'grid grid-cols-1 md:grid-cols-2 gap-6'});
  
  qaWrap.innerHTML = `
    <div class="p-6 bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-2xl shadow-inner">
      <div class="text-sm font-bold text-[var(--text-muted)] mb-4 flex items-center gap-2">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        سوال آزمون (${q.type})
      </div>
      <div class="text-xl md:text-2xl font-bold leading-relaxed">${q.q}</div>
    </div>
    
    <div class="p-6 bg-blue-500/10 border border-blue-500/30 rounded-2xl relative overflow-hidden">
      <div class="absolute top-0 right-0 w-2 h-full bg-blue-500"></div>
      <div class="text-sm font-bold text-blue-500 mb-4 flex items-center gap-2">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        پاسخنامه رسمی و تحلیل
      </div>
      <div class="text-lg font-bold leading-relaxed">${q.a}</div>
    </div>
  `;
  card.appendChild(qaWrap);

  // Deep dive button to open chapter details
  const deepBtn = el('button', {
    cls:'mt-4 w-full bg-[var(--glass-bg-strong)] hover:bg-[var(--glass-hi)] hover:text-black border border-[var(--glass-border)] text-center py-4 rounded-xl font-bold text-lg transition flex items-center justify-center gap-3 cursor-none',
    html:`ورود به پرونده تخصصی فصل ${q.ch} (تله‌ها و نکات) <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`,
    onclick: () => {
      closeQModal();
      setTimeout(() => openChapterModal(ch), 250);
    }
  });
  card.appendChild(deepBtn);

  overlay.appendChild(card);
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';
};

const openChapterModal = (ch) => {
  const overlay = el('div', {cls:'modal-backdrop', id:'ch-modal', onclick:(e)=>{
    if(e.target.id === 'ch-modal') closeChModal();
  }});

  const card = el('div', {cls:'glass modal-card relative p-6 md:p-10'});
  
  card.appendChild(el('button', {
    cls:'absolute top-4 left-4 p-2 text-[var(--text-muted)] hover:text-red-500 transition',
    html:`<svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>`,
    onclick:closeChModal
  }));

  card.innerHTML += `
    <div class="flex items-center gap-4 mb-3 pr-4">
      <span class="text-sm font-bold text-[var(--text-muted)] px-3 py-1 bg-[var(--glass-bg)] rounded-full border border-[var(--glass-border)]">${ch.sub}</span>
      <span class="stamp stamp-red text-[10px]">DEEP DIVE</span>
    </div>
    <h2 class="text-3xl md:text-4xl font-black mb-6" style="color:${ch.color}">${ch.title}</h2>
  `;

  const tabs = el('div', {cls:'flex gap-2 mb-6 border-b border-[var(--glass-border)] pb-3'});
  const content = el('div', {id:'ch-content', cls:'min-h-[200px] transition-opacity duration-300'});

  const sections = [
    {id:'traps', label:'تله‌های طراح', icon:I_SKULL, data:ch.traps, color:'red'},
    {id:'tips', label:'استراتژی طلایی', icon:I_STAR, data:ch.tips, color:'yellow'}
  ];

  sections.forEach((sec, i) => {
    tabs.appendChild(el('button', {
      cls:`tab-btn px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2 ${i===0 ? 'active' : ''}`,
      html:`${sec.icon} ${sec.label}`,
      onclick: (e) => {
        content.style.opacity = '0';
        tabs.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
        setTimeout(() => {
          renderChContent(sec, content);
          content.style.opacity = '1';
        }, 150);
      }
    }));
  });

  card.appendChild(tabs);
  card.appendChild(content);
  overlay.appendChild(card);
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';
  
  renderChContent(sections[0], content);
};

const renderChContent = (sec, container) => {
  container.innerHTML = '';
  const ul = el('ul', {cls:'space-y-4'});
  sec.data.forEach(item => {
    const li = el('li', {cls:`flex items-start p-4 bg-${sec.color}-500/10 border border-${sec.color}-500/30 rounded-xl backdrop-blur-sm`});
    li.innerHTML = `
      <div class="text-${sec.color}-500 mt-0.5 ml-3 drop-shadow-md">${sec.icon}</div>
      <div class="leading-relaxed font-medium text-lg">${item}</div>
    `;
    ul.appendChild(li);
  });
  container.appendChild(ul);
};

const closeQModal = () => {
  const m = document.getElementById('q-modal');
  if(m) { m.style.animation = 'fade 0.2s ease reverse forwards'; m.querySelector('.modal-card').style.animation = 'pop 0.2s ease reverse forwards'; setTimeout(() => {m.remove(); document.body.style.overflow='';}, 190); }
};
const closeChModal = () => {
  const m = document.getElementById('ch-modal');
  if(m) { m.style.animation = 'fade 0.2s ease reverse forwards'; m.querySelector('.modal-card').style.animation = 'pop 0.2s ease reverse forwards'; setTimeout(() => {m.remove(); document.body.style.overflow='';}, 190); }
};

// ---- Common Mistakes Modal ----
const openMistakesModal = () => {
  const overlay = el('div', {cls:'modal-backdrop', id:'m-modal', onclick:(e)=>{ if(e.target.id==='m-modal') closeById('m-modal'); }});
  const card = el('div', {cls:'glass modal-card relative p-6 md:p-10'});
  card.appendChild(el('button', {
    cls:'absolute top-4 left-4 p-2 text-[var(--text-muted)] hover:text-red-500 transition',
    html:`<svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>`,
    onclick:()=>closeById('m-modal')
  }));
  card.innerHTML += `
    <div class="flex items-center gap-4 mb-3 pr-6">
      <span class="stamp stamp-red text-[10px]">DANGER FILE</span>
      <span class="text-sm font-bold text-[var(--text-muted)]">۱۸ مورد — منبع: کتاب زیست‌شناسی دوازدهم</span>
    </div>
    <h2 class="text-3xl md:text-4xl font-black mb-2 text-red-500">اشتباهات رایج امتحان نهایی</h2>
    <p class="text-[var(--text-muted)] mb-6">هر کارت: چیزی که بچه‌ها اشتباه می‌نویسند ❌ در مقابل جواب درست ✅</p>
  `;
  const list = el('div', {cls:'grid grid-cols-1 md:grid-cols-2 gap-4'});
  MISTAKES.forEach((m, i) => {
    const ch = CHAPTERS[m.ch];
    const item = el('div', {cls:'glass p-5 rounded-2xl fade-up'});
    item.style.animationDelay = Math.min(i*0.03, 0.4)+'s';
    item.innerHTML = `
      <div class="ch-badge mb-3" style="color:${ch.color}; border-color:${ch.color}40; background:${ch.color}15"><span class="ch-dot"></span>${ch.sub}: ${ch.title}</div>
      <div class="flex items-start gap-2 mb-3 text-red-500">
        <svg class="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        <span class="font-medium leading-relaxed line-through opacity-90">${m.wrong}</span>
      </div>
      <div class="flex items-start gap-2 text-green-500 border-t border-[var(--glass-border)] pt-3">
        <svg class="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
        <span class="font-bold leading-relaxed">${m.right}</span>
      </div>
    `;
    list.appendChild(item);
  });
  card.appendChild(list);
  overlay.appendChild(card);
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';
};

// ---- Points Decoder Modal (بارم‌شکن) ----
const openScoringModal = () => {
  const overlay = el('div', {cls:'modal-backdrop', id:'s-modal', onclick:(e)=>{ if(e.target.id==='s-modal') closeById('s-modal'); }});
  const card = el('div', {cls:'glass modal-card relative p-6 md:p-10'});
  card.appendChild(el('button', {
    cls:'absolute top-4 left-4 p-2 text-[var(--text-muted)] hover:text-red-500 transition',
    html:`<svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>`,
    onclick:()=>closeById('s-modal')
  }));
  card.innerHTML += `
    <div class="flex items-center gap-4 mb-3 pr-6"><span class="stamp stamp-gold text-[10px]">SCORE HACK</span></div>
    <h2 class="text-3xl md:text-4xl font-black mb-4" style="color:var(--gold)">بارم‌شکن</h2>
    <div class="p-5 rounded-2xl mb-8 bg-yellow-500/10 border border-yellow-500/30">
      <div class="text-lg md:text-xl font-black mb-1">🔑 کلید طلایی</div>
      <div class="leading-relaxed font-medium">در پاسخنامه‌ی رسمی، هر «نکته / کلیدواژه‌ی کتابی» دقیقاً <b style="color:var(--gold)">۰/۲۵ نمره</b> دارد. پس تعداد نکاتی که باید بنویسی = <b>بارم سوال ÷ ۰٫۲۵</b></div>
    </div>
    <div class="text-lg font-bold mb-4">🎛️ ماشین‌حساب بارم — روی بارم سوال بزن:</div>
  `;
  const btnRow = el('div', {cls:'flex flex-wrap gap-3 mb-5'});
  const result = el('div', {cls:'p-6 rounded-2xl glass min-h-[110px] flex flex-col justify-center transition-opacity duration-200'});
  const showResult = (d) => {
    result.innerHTML = `
      <div class="text-2xl font-black mb-2">برای این سوال باید <span style="color:var(--gold)">${d.n} نکته/کلیدواژه‌ی دقیق</span> بنویسی.</div>
      <div class="text-[var(--text-muted)] font-medium leading-relaxed">مثال: ${d.ex}</div>
    `;
  };
  DECODER.forEach((d, i) => {
    btnRow.appendChild(el('button', {
      cls:`pd-btn px-5 py-3 rounded-xl font-black text-lg ${i===1?'active':''}`,
      html:`${d.pts} نمره`,
      onclick:(e)=>{ btnRow.querySelectorAll('button').forEach(b=>b.classList.remove('active')); e.currentTarget.classList.add('active'); result.style.opacity='0'; setTimeout(()=>{showResult(d); result.style.opacity='1';},150); }
    }));
  });
  card.appendChild(btnRow);
  card.appendChild(result);
  showResult(DECODER[1]);

  // Checklist
  const checklist = el('div', {cls:'mt-8'});
  const items = [
    'اول بارم سوال را ببین (مثلاً ۰/۷۵).',
    'بارم را بر ۰٫۲۵ تقسیم کن تا تعداد نکات لازم به‌دست آید (۰٫۷۵ ÷ ۰٫۲۵ = ۳ نکته).',
    'مطمئن شو دقیقاً همان تعداد «کلیدواژه‌ی کتابی» را نوشته‌ای؛ نه کمتر.',
    'اگر پاسخنامه نوشته «به ذکر … نمره تعلق نمی‌گیرد»، حتماً عین واژه‌ی کتاب را بنویس، نه مترادف.',
    'اگر نوشته «ذکر یک مورد کافی است»، فقط یک مورد بنویس؛ نوشتن اضافه نمره‌ی بیشتر نمی‌آورد.'
  ];
  checklist.innerHTML = `<div class="text-lg font-bold mb-4">✅ چک‌لیست «جوابم کامل است؟»</div>`;
  const ul = el('div', {cls:'space-y-3'});
  items.forEach((t, i) => {
    ul.appendChild(el('div', {cls:'flex items-start gap-3 p-4 glass rounded-xl', html:`<div class="flex-shrink-0 w-7 h-7 rounded-full bg-[var(--gold)] text-black font-black flex items-center justify-center">${i+1}</div><div class="font-medium leading-relaxed text-lg">${t}</div>`}));
  });
  checklist.appendChild(ul);
  card.appendChild(checklist);

  overlay.appendChild(card);
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';
};

const closeById = (id) => {
  const m = document.getElementById(id);
  if(m){ m.style.animation='fade 0.2s ease reverse forwards'; const c=m.querySelector('.modal-card'); if(c) c.style.animation='pop 0.2s ease reverse forwards'; setTimeout(()=>{m.remove(); document.body.style.overflow='';},190); }
};

document.addEventListener('DOMContentLoaded', () => { initFX(); renderBoard(); });