"use strict";

const DEFAULT_CONFIG = {
  tenantId: "c7928542-1e64-4821-a662-1e0653fc9009",
  teamId: "694b6c91-4463-45a3-a3ee-6bd45e0a9d35",
  channelId: "19:ea8b710c786042b2a79630a78952f8a9@thread.tacv2",
  clientId: "",
  channelUrl: "https://teams.cloud.microsoft/l/channel/19%3Aea8b710c786042b2a79630a78952f8a9%40thread.tacv2/3.%20%D8%B1%D9%82%D9%85%D9%86%D8%A9%20%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85%20%D9%88%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%85?groupId=694b6c91-4463-45a3-a3ee-6bd45e0a9d35&tenantId=c7928542-1e64-4821-a662-1e0653fc9009&allowXTenantAccess=False"
};

const categories = [
  { id: "workshops", name: "الورش التدريبية", icon: "🎓", color: "#0796d2", description: "اللقاءات وورش التطوير المهني" },
  { id: "tools", name: "الأدوات الرقمية", icon: "▣", color: "#2aa65a", description: "منصات وتطبيقات تدعم التعلّم" },
  { id: "stars", name: "نجوم تمكين", icon: "★", color: "#f29a1f", description: "الاحتفاء بالممارسات المتميزة" },
  { id: "experiences", name: "تجارب ملهمة", icon: "💡", color: "#e44c55", description: "خبرات صفية وتطبيقات واقعية" },
  { id: "strategies", name: "استراتيجيات التعليم والتعلم", icon: "◈", color: "#8e52bd", description: "طرائق تدريس وتقييم فعّالة" },
  { id: "news", name: "أخبارنا", icon: "◉", color: "#d4aa18", description: "الأخبار والدعوات والمستجدات" }
];

const initialPosts = [
  {
    id: "1796881166345",
    title: "📢 معًا نصنع مستقبل منصة تمكين 💡",
    summary: "الزميلات والزملاء الأعزاء، انطلاقًا من إيماننا بأهمية مشاركتكم في تطوير التعليم والتعلم الرقمي، يسعدنا دعوتكم للمشاركة في استبيان «معًا نصنع مستقبل منصة تمكين». نسعى من خلال هذا الاستبيان إلى التعرف على احتياجاتكم التدريبية وتطلعاتكم…",
    author: "Reem Oweneh",
    date: "2026-12-10T05:39:26.000Z",
    category: "news",
    replyCount: 10,
    url: buildMessageUrl("1796881166345")
  },
  {
    id: "1796468033637",
    title: "نجوم تمكين",
    summary: "🌟 لحظة فخر وتقدير لمبدعي التعليم الرقمي! 🌟 يسعدنا في منصة تمكين الرقمية أن نتوجه بجزيل الشكر والامتنان لكل معلم ومعلمة أبدعوا في توظيف منصة نيربود (Nearpod) داخل حصصهم الدراسية، وحوّلوا التعلم إلى تجربة تفاعلية ملهمة وممتعة لطلابهم! 🎓✨…",
    author: "Nisreen Issa",
    date: "2026-12-05T10:53:53.000Z",
    category: "stars",
    replyCount: 7,
    url: buildMessageUrl("1796468033637")
  },
  {
    id: "1795855583010",
    title: "💙«من التعلّم إلى التطبيق... إبداعكم يصنع الفرق!» 🏅",
    summary: "🌟(2) إبداعكم يستحق الاحتفاء! كل التقدير للزميلات والزملاء الذين أنجزوا المهمة التطبيقية الأولى لمنصة Nearpod، وحوّلوا ما تعلموه في اللقاء إلى تجربة تعليمية من تصميمهم وإبداعهم.",
    author: "Taleed Anati",
    date: "2026-11-28T08:46:23.010Z",
    category: "stars",
    replyCount: 7,
    url: buildMessageUrl("1795855583010")
  },
  {
    id: "1795855365665",
    title: "💙«من التعلّم إلى التطبيق... إبداعكم يصنع الفرق!» 🏅",
    summary: "🌟(1) إبداعكم يستحق الاحتفاء! كل التقدير للزميلات والزملاء الذين أنجزوا المهمة التطبيقية الأولى لمنصة Nearpod، وحوّلوا ما تعلموه في اللقاء إلى تجربة تعليمية من تصميمهم وإبداعهم.",
    author: "Taleed Anati",
    date: "2026-11-28T08:42:45.665Z",
    category: "stars",
    replyCount: 6,
    url: buildMessageUrl("1795855365665")
  },
  {
    id: "1795639808230",
    title: "💡 والآن... بانتظار إبداعاتكم!",
    summary: "المهمة التطبيقية الثانية للحصول على شهادة مشاركة من منصة تمكين: صمّموا درساً من أحد موضوعات موادكم الدراسية باستخدام أنشطة تطبيق Nearpod، وجهّزوا الدرس لمشاركته. آخر موعد لتقديم المهمة: الخميس 3/12/2026.",
    author: "Taleed Anati",
    date: "2026-11-25T20:50:08.230Z",
    category: "tools",
    replyCount: 39,
    url: buildMessageUrl("1795639808230")
  },
  {
    id: "1795448767241",
    title: "هل أنتم مستعدون لاكتشاف طرق جديدة تجعل دروس اللغة العربية أكثر تفاعلاً وإبداعاً؟",
    summary: "بعد انطلاقتنا المميزة الأولى مع Nearpod، وبناء على رغباتكم, نعود إليكم في لقاء تفاعلي ثانٍ، وهذه المرة لنكتشف معاً كيف يمكن توظيف المنصة في تعليم اللغة العربية، وتحويل الأفكار والأنشطة الصفية إلى تجارب تعليمية ممتعة تشرك الطلبة وتحفّز…",
    author: "Taleed Anati",
    date: "2026-11-23T15:46:07.000Z",
    category: "workshops",
    replyCount: 5,
    url: buildMessageUrl("1795448767241")
  },
  {
    id: "1794577680683",
    title: "والآن حان دور التطبيق!",
    summary: "في مجتمع تمكين، نؤمن أن التعلم الحقيقي يبدأ عندما نحول المعرفة إلى ممارسة. ضمن لقاءات مجتمع تمكين – قناة التعليم والتعلّم الرقمي، خضنا تجربة تفاعلية للتعرّف إلى منصة Nearpod واستكشاف أدواتها وتطبيقاتها في تصميم دروس أكثر تفاعلاً…",
    author: "Taleed Anati",
    date: "2026-11-13T13:48:00.000Z",
    category: "tools",
    replyCount: 53,
    url: buildMessageUrl("1794577680683")
  },
  {
    id: "1794240746389",
    title: "مستعدون لنحوّل حصصنا إلى تجارب تعلم أكثر تفاعلاً وإبداعاً؟",
    summary: "هل تخيلتم يوماً أن تصبح الحصة الصفية مساحة يشارك فيها جميع الطلبة، ويستكشفون ويتفاعلون ويتعلمون بحماس؟ 🤩 حان الوقت لاكتشاف أفكار جديدة وتجربة أدوات رقمية يمكن أن تُحدث فرقاً حقيقياً في ممارساتنا التعليمية! 💡 موعدنا مع منصة Nearpod!…",
    author: "Taleed Anati",
    date: "2026-11-09T16:12:26.000Z",
    category: "workshops",
    replyCount: 5,
    url: buildMessageUrl("1794240746389")
  },
  {
    id: "1793689201382",
    title: "💡 كيف وظّفت الأدوات الرقمية لمراعاة الفروق الفردية وتحقيق التمايز في التعليم؟",
    summary: "🌟 تعلم مختلف... وفرص تعلم للجميع! 💡 كيف وظّفت الأدوات الرقمية لمراعاة الفروق الفردية وتحقيق التمايز في التعليم؟ يختلف الطلبة في قدراتهم واستعداداتهم واهتماماتهم وسرعة تعلمهم؛ فمنهم من يحتاج إلى دعم إضافي وأنشطة علاجية، ومنهم من يمتلك…",
    author: "Salman Hussein",
    date: "2026-11-03T07:00:01.000Z",
    category: "strategies",
    replyCount: 45,
    url: buildMessageUrl("1793689201382")
  },
  {
    id: "1793093423901",
    title: "Microsoft Forms في التقويم الرقمي",
    summary: "تمكين - التعليم والتعلُّم الرقمي 3. رقمنة التعليم والتعلم 6. ☀️ تحدي تمكين صيف 2026 هل ترغب في إعداد اختبارات رقمية تفاعلية، ومتابعة نتائجها بطريقة سهلة؟ انضموا إلينا في لقاء تدريبي نتعرّف فيه إلى استخدام Microsoft Forms في التقويم…",
    author: "Mohd Amara",
    date: "2026-10-27T09:30:23.000Z",
    category: "workshops",
    replyCount: 0,
    url: buildMessageUrl("1793093423901")
  },
  {
    id: "1792918798543",
    title: "بصمة لا تنسى",
    summary: "\"بصمة لا تُنسى: كيف نُحول التحديات التقنية إلى فرص للإلهام في صفوفنا الرقمية؟ زملائي وزميلَاتِي رواد التعليم الرقمي، صناع المستقبل وبناة العقول.. 🌟 في عالم يتسارع فيه إيقاع التكنولوجيا، لا يقتصر دورنا كمعلمين على نقل المعرفة فحسب، بل…",
    author: "Nisreen Issa",
    date: "2026-10-25T08:59:58.000Z",
    category: "experiences",
    replyCount: 21,
    url: buildMessageUrl("1792918798543")
  },
  {
    id: "1792314752256",
    title: "🌟 خبرتك الرقمية تستحق أن تخرج للضوء",
    summary: "🌟 معلمنا المبدع، خبرتك الرقمية تستحق أن تخرج للضوء! ​يسرنا إطلاق «بنك الحقائب الرقمية»؛ المنصة الجامعة لتجاربكم الملهمة وإبداعاتكم التعليمية، بهدف ترسيخ ثقافة تبادل الخبرات وبناء مكتبة معرفية يستفيد منها الجميع. ​📚 ماذا يمكنك أن تشارك…",
    author: "Nisreen Issa",
    date: "2026-10-18T09:12:32.000Z",
    category: "tools",
    replyCount: 31,
    url: buildMessageUrl("1792314752256")
  },
  {
    id: "1792134003827",
    title: "🌟 نجوم تمكين 🌟",
    summary: "\"✨مستقبلٌ أكثر تمكيناً.. يبدأ بكم\" ✨ نفخر بمعلمينا الأفاضل ونعتز بعطائهم المتميز وشغفهم الدائم في تحدي تمكين - صيف 2026. بفضل سعيكم المستمر نحو المعرفة، الممارسة، والتطوير، استطعتم بناء مجتمع تعلّم ملهم يترك أثراً دائماً في نفوس…",
    author: "Taleed Anati",
    date: "2026-10-16T07:00:03.000Z",
    category: "stars",
    replyCount: 14,
    url: buildMessageUrl("1792134003827")
  },
  {
    id: "1792044002584",
    title: "نجوم تمكين",
    summary: "صناع الاثر في \"تمكين\".. أثرٌ يبقى وأملٌ يتجدّد! 🌱✨ لم تكن رحلتكم مجرد محطة عابرة، بل كانت سيمفونية من العطاء، والشغف، والتميز! 🌟 ببالغ الفخر والاعتزاز، نُهدي أرق عبارات الشكر والتقدير لفرسان وفراشات التغيير الى معلمينا ومعلماتنا…",
    author: "Ibtihal Abu Heikal",
    date: "2026-10-15T06:00:02.000Z",
    category: "stars",
    replyCount: 4,
    url: buildMessageUrl("1792044002584")
  },
  {
    id: "1791996945728",
    title: "✨ نجوم تمكين الذين صنعوا الأثر وألهموا التميّز",
    summary: "3. رقمنة التعليم والتعلم تمكين - التعليم والتعلُّم الرقمي6. ☀️ تحدي تمكين صيف 2026 ✨ بكل فخر واعتزاز، نحتفي بنجوم تمكين الذين صنعوا الأثر وألهموا التميّز ✨ في تحدي الصيف، لم تكن المشاركة مجرد حضور؛ بل كانت بصمةً ملهمة، وعطاءً مميزًا…",
    author: "Mohd Amara",
    date: "2026-10-14T16:55:45.000Z",
    category: "stars",
    replyCount: 10,
    url: buildMessageUrl("1791996945728")
  },
  {
    id: "1791975506559",
    title: "✨ نجوم تمكين في تحدي الصيف",
    summary: "✨ بكل فخر واعتزاز، نحتفي بنجوم تمكين الذين صنعوا الأثر وألهموا التميّز ✨ في تحدي الصيف، لم تكن المشاركة مجرد حضور؛ بل كانت بصمةً ملهمة، وعطاءً مميزًا، وإنجازًا يستحق التقدير. نبارك لمعلمينا ومعلماتنا المبدعين: 🌟 أحمد عواد — ذكور قباطية…",
    author: "Mohd Amara",
    date: "2026-10-14T10:58:26.000Z",
    category: "stars",
    replyCount: 0,
    url: buildMessageUrl("1791975506559")
  },
  {
    id: "1791873002281",
    title: "✨ الاحتفاء بنجوم تمكين الذين صنعوا الأثر",
    summary: "✨ بكل فخر، نحتفي بنجوم \"تمكين\" الذين صنعوا الأثر وألهموا التميّز. ✨ في تحدي الصيف، لم تكن المشاركة مجرد حضور، بل بصمةً ملهمة وإنجازًا يُحتذى به. 🌟 نعتز بتكريم معلمينا ومعلماتنا المبدعين: 🔹 تهاني حاج أحمد - بنات الجلزون الأساسية 🔹 دعاء…",
    author: "Salman Hussein",
    date: "2026-10-13T06:30:02.000Z",
    category: "stars",
    replyCount: 25,
    url: buildMessageUrl("1791873002281")
  },
  {
    id: "1791784536647",
    title: "نجوم تمكين",
    summary: "✨ نجوم \"تمكين\" يُضيئون سماء الإبداع والعطاء! ✨ في رحلة تحدي الصيف، لم تكن المشاركة مجرد وجود، بل كانت أثرًا ممتدًا وشغفًا لا ينضب! 🌟 نقف اليوم بكل فخر لنقدّم بطاقات شكر وتقدير لمعلمينا ومعلماتنا المبدعين الذين تركوا بصمة استثنائية…",
    author: "Nisreen Issa",
    date: "2026-10-12T05:55:36.000Z",
    category: "stars",
    replyCount: 28,
    url: buildMessageUrl("1791784536647")
  },
  {
    id: "1791731303841",
    title: "🌟 غدًا تنطلق سلسلة نجوم تحدي صيف تمكين 2026",
    summary: "🌟🎬 غدًا… تتلألأ سماء تمكين بنجوم الإبداع! ✨ خلف كل إبداع حكاية… وخلف كل إنجاز شخصية تستحق أن نسلّط عليها الضوء! 🌠 انتظرونا غدًا مع انطلاق سلسلة «نجوم تحدي صيف تمكين 2026» ⭐ سلسلة نفتح من خلالها نوافذ على تجارب ملهمة، ونقترب من مبدع",
    author: "Reem Oweneh",
    date: "2026-10-11T15:08:23.000Z",
    category: "stars",
    replyCount: 7,
    url: buildMessageUrl("1791731303841")
  },
  {
    id: "1791216588889",
    title: "هنا لا نعلن أسماء فقط بل نحتفي برحلة من الجهد والالتزام والتميز",
    summary: "🏆✨ هنا لا نعلن أسماء فقط… بل نحتفي برحلة من الجهد والالتزام والتميّز! ✨🏆 ثماني محطات… تحديات، تجارب، تعلّم، تطبيق ومشاركات صنعت أثرًا. ومن محطة إلى أخرى، واصلتم الرحلة بإصرار وحماس، حتى وصلنا اليوم إلى محطة التتويج في تحدي صيف تمكين…",
    author: "Myyada Abd Al Qader",
    date: "2026-10-05T16:09:48.000Z",
    category: "stars",
    replyCount: 25,
    url: buildMessageUrl("1791216588889")
  },
  {
    id: "1790489873227",
    title: "💻 من الدعم إلى التمكّن: الاستعداد للموقف التقني المفاجئ",
    summary: "💻 من الدعم إلى التمكّن… هل أصبح المعلم البديل مستعدًا للموقف التقني المفاجئ؟ 💡 في المنشور السابق ناقشنا كيف نختصر الطريق على المعلم البديل في بداية تجربته مع الرقمنة، وكيف يمكن لزميل داعم أو تدريب قصير أو خطة بسيطة أن تساعده على…",
    author: "Nisreen Issa",
    date: "2026-09-27T06:17:53.000Z",
    category: "experiences",
    replyCount: 47,
    url: buildMessageUrl("1790489873227")
  },
  {
    id: "1789875345423",
    title: "المهمة التطبيقية الختامية لتدريب OneDrive",
    summary: "3. رقمنة التعليم والتعلم تمكين - التعليم والتعلُّم الرقمي 5. اللقاءات وورشات العمل بعد فتح رابط مجلد OneDrive Training الذي سيقدمه المدرب، يُطلب من كل متدرب تنفيذ ما يأتي: 1. إنشاء مجلد فرعي داخل مجلد OneDrive Training، وتسميته باسمه…",
    author: "Mohd Amara",
    date: "2026-09-20T03:35:45.000Z",
    category: "tools",
    replyCount: 4,
    url: buildMessageUrl("1789875345423")
  },
  {
    id: "1789740946126",
    title: "المهمة التطبيقية الختامية لتدريب OneDrive",
    summary: "المهمة التطبيقية الختامية لتدريب OneDrive 3. رقمنة التعليم والتعلم 5. اللقاءات وورشات العمل تمكين - التعليم والتعلُّم الرقمي بعد فتح رابط مجلد OneDrive Training الذي سيقدمه المدرب، يُطلب من كل متدرب تنفيذ ما يأتي: 1. إنشاء مجلد فرعي…",
    author: "Mohd Amara",
    date: "2026-09-18T14:15:46.000Z",
    category: "tools",
    replyCount: 0,
    url: buildMessageUrl("1789740946126")
  },
  {
    id: "1789739439874",
    title: "One Drive ... من البداية إلى الاستخدام الذكي",
    summary: "تمكين - التعليم والتعلُّم الرقمي 5. اللقاءات وورشات العمل 3. رقمنة التعليم والتعلم تم تنفيذ لقاء تدريبي يوم الأربعاء 16/9/2026 حول برنامج Microsoft OneDrive، بهدف تمكين المشاركين من إدارة ملفاتهم وحفظها ومشاركتها بصورة آمنة ومنظمة…",
    author: "Mohd Amara",
    date: "2026-09-18T13:50:39.000Z",
    category: "workshops",
    replyCount: 2,
    url: buildMessageUrl("1789739439874")
  },
  {
    id: "1789493557828",
    title: "☁️ OneDrive من البداية إلى الاستخدام الذكي",
    summary: "3. رقمنة التعليم والتعلم هل تريد إدارة ملفاتك بطريقة أسهل وأكثر أمانًا؟ يسرّنا دعوتكم إلى لقاء تفاعلي بعنوان: ☁️ OneDrive من البداية إلى الاستخدام الذكي في لقاء عملي مدته ساعة واحدة، سنتعرّف إلى أهم المهارات التي تساعدك على:",
    author: "Mohd Amara",
    date: "2026-09-15T17:32:37.000Z",
    category: "workshops",
    replyCount: 2,
    url: buildMessageUrl("1789493557828")
  },
  {
    id: "1789213808849",
    title: "🎙️ الحلقة الثانية من راديو تمكين",
    summary: "موجة جديدة… أصوات جديدة… وأثر يستحق أن يُسمع راديو تمكين موجة جديدة… أصوات جديدة… وأثر يستحق أن يُسمع 🎙️✨ العدّ التنازلي بدأ.. الحلقة الثانية من راديو تمكين تنطلق من جديد… 🎧 📅 السبت ٩/١٢ ⏰ كونوا على الموعد السادسة مساءا موجة",
    author: "Nisreen Issa",
    date: "2026-09-12T11:50:08.000Z",
    category: "news",
    replyCount: 2,
    url: buildMessageUrl("1789213808849")
  },
  {
    id: "1788843869855",
    title: "🎒✨ بداية عام دراسي جديد… وبداية حكايات جديدة في صفوفنا!",
    summary: "اليوم الأول في المدرسة ليس مجرد حصص وكتب… بل هو الانطباع الأول، والابتسامة الأولى، واللحظة التي نبدأ فيها ببناء علاقة جميلة مع طلبتنا. 💙 في تمكين نحب أن نبدأ العام من تجاربكم أنتم 🌷 💬 شاركونا: كيف استقبلتم طلبتكم في أول يوم دراسي؟ هل…",
    author: "Reem Oweneh",
    date: "2026-09-08T05:04:29.000Z",
    category: "experiences",
    replyCount: 22,
    url: buildMessageUrl("1788843869855")
  },
  {
    id: "1788248942691",
    title: "💡 نصيحة رقمية | Google Lens 🔍✨",
    summary: "كم مرة احتجتم إلى تعديل ورقة عمل 📝 دون إعادة كتابتها من البداية؟ أو أردتم نسخ رقم هاتف من بطاقة عمل 📇📞 والتواصل مع صاحبه بسرعة؟ أو احتجتم إلى استخراج نص من صورة أو ملف PDF 📄🖼️ لاستخدامه أو تعديله؟ ✨ في نصيحتنا الرقمية لهذا الأسبوع…",
    author: "Reem Oweneh",
    date: "2026-09-01T07:49:02.000Z",
    category: "tools",
    replyCount: 37,
    url: buildMessageUrl("1788248942691")
  },
  {
    id: "1787724242515",
    title: "شكر وتقدير",
    summary: "🌷 شكر وتقدير للمشاركين والمشاركات كل الشكر والتقدير لكل من شاركنا إبداعه، وأثرى مساحة التعلم بمهمة أو فكرة أو تعليق بنّاء. 🌟 مشاركتكم لم تكن مجرد تنفيذ لمهمة، بل كانت دليلًا على روح التعاون، وتبادل الخبرات، والتعلّم من بعضنا البعض. 💙…",
    author: "Ibtihal Abu Heikal",
    date: "2026-08-26T06:04:02.000Z",
    category: "stars",
    replyCount: 27,
    url: buildMessageUrl("1787724242515")
  },
  {
    id: "1787032800914",
    title: "التحدي الاول في سلسلة تعلمها في دقائق",
    summary: "🌟 أبطال تمكين… مستعدون لأول تحدٍّ؟🚀 أهلًا وسهلًا بكم يا أبطال تمكين 💙 نبدأ اليوم أولى خطواتنا في سلسلة: 🖥️ Microsoft Whiteboard | تعلّم في دقائق 🎥 فيديو قصير… تجربة بسيطة… وفكرة قد تغيّر طريقة تفاعلكم مع طلابكم في هذا الفيديو سنتعرف",
    author: "Ibtihal Abu Heikal",
    date: "2026-08-18T06:00:00.000Z",
    category: "tools",
    replyCount: 58,
    url: buildMessageUrl("1787032800914")
  },
  {
    id: "1786945474604",
    title: "انتظرونا قريباً في سلسلة تعلمها في دقائق",
    summary: "زميلاتي وزملائي الأفاضل، معلّمينا المبدعين أبطال تمكين الرائعين 👋 نعلم جميعاً أن أسرار المعلم الناجح لا تقف عند حدود المادة العلمية، بل تبدأ من طريقة عرضها وتفاعل الطلبة معها. وفي عصر التعليم الرقمي، أصبحت الأدوات الذكية هي جسرنا نحو…",
    author: "Ibtihal Abu Heikal",
    date: "2026-08-17T05:44:34.000Z",
    category: "tools",
    replyCount: 9,
    url: buildMessageUrl("1786945474604")
  },
  {
    id: "1786419530415",
    title: "☀️ انطلاق الأسبوع الثاني من تحدّي تمكين الصيفي 2026 ☀️",
    summary: "بعد تفاعل مميز في الأسبوع الأول، نواصل معكم رحلة تحدّي تمكين الصيفي ونصل اليوم إلى المحطة الثانية 🎯✨ هذا الأسبوع نلتقي مع تحدّيين جديدين في: 🟦 قناة التعلّم النشط 🟦 قناة التربية على حقوق الإنسان والمواطنة العالمية 📅 الفترة: 10–16 آب",
    author: "Reem Oweneh",
    date: "2026-08-11T03:38:50.000Z",
    category: "news",
    replyCount: 2,
    url: buildMessageUrl("1786419530415")
  },
  {
    id: "1785779471849",
    title: "🎉🔥 جاهزون للانطلاق في تحدّي تمكين صيف 2026؟",
    summary: "أرفقنا لكم فيديو توضيحيًا يشرح خطوات المشاركة بكل سهولة: انضموا أولًا إلى فريق الممارسات الصفية بتمكين، ثم انتقلوا إلى قناة تحدّي تمكين صيف 2026، وافتحوا التحدّي الأول لهذا الأسبوع، واقرؤوا المطلوب بعناية، ثم شاركوا بإجاباتكم أو…",
    author: "Reem Oweneh",
    date: "2026-08-03T17:51:11.000Z",
    category: "news",
    replyCount: 1,
    url: buildMessageUrl("1785779471849")
  },
  {
    id: "1785735334951",
    title: "📹 فيديو توضيحي لتحدّي تمكين الصيفي 🌟",
    summary: "شاهدوا الفيديو المرفق للتعرّف إلى: ✅ فكرة التحدّي ✅ آلية المشاركة وخطواتها ✅ معايير التقييم ✅ التقدير والجوائز استعدّوا للمشاركة، وأطلقوا إبداعاتكم، وابدؤوا رحلتكم نحو جواز سفر تمكين! 🚀🏆",
    author: "Reem Oweneh",
    date: "2026-08-03T05:35:34.000Z",
    category: "news",
    replyCount: 2,
    url: buildMessageUrl("1785735334951")
  },
  {
    id: "1785649497270",
    title: "صيفك… فرصة للتعلّم والتأثير ☀️📚",
    summary: "يسرّنا دعوتكم للمشاركة في تحدّي تمكين الصيفي 2026، وهي رحلة تفاعلية ممتدة تجمع المعلّمين والمعلّمات في تجربة مهنية غنية بالتعلّم، والتطبيق، وتبادل الخبرات عبر مجموعة من القنوات الاختصاصية في مجتمع تمكين. 📌 فكرة التحدّي: على مدار 4…",
    author: "Reem Oweneh",
    date: "2026-08-02T05:44:57.000Z",
    category: "news",
    replyCount: 19,
    url: buildMessageUrl("1785649497270")
  },
  {
    id: "1785017480895",
    title: "🎒✨ بنك الحقائب الرقمية: كنزك التعليمي بين يديك!",
    summary: "​🎒✨ بنك الحقائب الرقمية: كنزك التعليمي بين يديك! 💻📚 ​ مرحباً بكم يا أبطال التعلم الرقمي ! ​هل تساءلتم يوماً كيف يمكن لتطوير مهارة جديدة أو التحضير لدرس أن يتطلب دقائق معدودة بدلاً من أيام من البحث؟ ⏳ ​💡 بنك الحقائب الرقمية هو مكتبتك…",
    author: "Nisreen Issa",
    date: "2026-07-25T22:11:20.000Z",
    category: "tools",
    replyCount: 33,
    url: buildMessageUrl("1785017480895")
  },
  {
    id: "1784440801484",
    title: "🚨 جاهزون لأول تحدٍّ في مجتمع التعلّم؟",
    summary: "هل سبق أن أنهيتم شرح درس وشعرتم أنه كان من الممكن أن يكون أكثر تفاعلًا وتشويقًا؟ هذه فرصتكم لإعادة تصميمه باستخدام تطبيقات Microsoft 365! 💡 🔧 Fix My Lesson حوّل هذا الدرس إلى تجربة رقمية 🎯 تحدّي هذا الأسبوع تخيّل أنك دخلت أحد الص",
    author: "Taleed Anati",
    date: "2026-07-19T06:00:01.000Z",
    category: "strategies",
    replyCount: 31,
    url: buildMessageUrl("1784440801484")
  },
  {
    id: "1783837332263",
    title: "الرقمنة في مدارس وكالة الغوث... طموح جيل أم تحدٍ واقع???",
    summary: "📌 الرقمنة في مدارس الأونروا.. طموح جيل أم تحدي واقع؟ 💻🎒📝 نعيش اليوم ثورة رقمية متسارعة، وتتجه مدارس وكالة الغوث (UNRWA) في الضفة الغربية بخطى ثابتة نحو دمج التكنولوجيا والرقمية في التعليم؛ لتعزيز مهارات القرن الحادي والعشرين لدى طلبتنا…",
    author: "Nisreen Issa",
    date: "2026-07-12T06:22:12.000Z",
    category: "strategies",
    replyCount: 68,
    url: buildMessageUrl("1783837332263")
  },
  {
    id: "1783332808017",
    title: "تسجيل اللقاء",
    summary: "السلام عليكم ورحمة الله وبركاته، الزملاء والزميلات الأعزاء في مجتمعات 'تمكين' المهنية. نتقدم إليكم بخالص الشكر والتقدير لحضوركم المتميز وتفاعلكم الراقي في لقائنا الأخير، والذي شهدنا فيه حواراً مثرياً حول \"التحول الرقمي\" في بيئتنا…",
    author: "Ibtihal Abu Heikal",
    date: "2026-07-06T10:13:28.000Z",
    category: "workshops",
    replyCount: 1,
    url: buildMessageUrl("1783332808017")
  },
  {
    id: "1782628804196",
    title: "🎥 سلسلة \"دقيقة تميّز\" دقيقة واحدة منك… قد تختصر وقتًا وجهدًا ...اكتشف أسرار النجاح والتميز في دقائق!",
    summary: "ندعوكم للمشاركة بشرح أو بفيديو قصير لا يتجاوز 60 ثانية، تشرحون فيه بطريقة واضحة ومباشرة إحدى المهارات الرقمية التالية: 📄 تحويل ملف Word إلى PDF بضغطة واحدة 📊 إنشاء استطلاع رأي داخل Microsoft Teams 🔲 إنشاء رمز QR مجانًا ✍️ توقيع…",
    author: "Nisreen Issa",
    date: "2026-06-28T06:40:04.000Z",
    category: "tools",
    replyCount: 57,
    url: buildMessageUrl("1782628804196")
  },
  {
    id: "1782042674860",
    title: "تطبيقات مبتكرة لتوظيف PhET في تدريس العلوم والرياضيات",
    summary: "دعوكم منصة تمكين – التعليم والتعلم الرقمي للمشاركة في لقاء تدريبي مميز بعنوان: 🔹 تطبيقات مبتكرة لتوظيف PhET في تدريس العلوم والرياضيات 🔹 استكمالاً للقاء السابق مع أفكار جديدة قابلة للتطبيق داخل الصفوف الدراسية. 👩‍🏫 تقدم اللقاء…",
    author: "Mohammad Ghanem",
    date: "2026-06-21T11:51:14.000Z",
    category: "workshops",
    replyCount: 9,
    url: buildMessageUrl("1782042674860")
  }
];

const state = {
  posts: loadCachedPosts() || initialPosts,
  selectedCategory: null,
  query: "",
  sort: "newest",
  view: "grid",
  config: loadConfig()
};

const els = {};
let toastTimer;

document.addEventListener("DOMContentLoaded", async () => {
  Object.assign(els, {
    categoryGrid: document.getElementById("categoryGrid"), postsGrid: document.getElementById("postsGrid"),
    searchInput: document.getElementById("searchInput"), sortSelect: document.getElementById("sortSelect"),
    gridViewBtn: document.getElementById("gridViewBtn"), listViewBtn: document.getElementById("listViewBtn"),
    resetBtn: document.getElementById("resetBtn"), activeFilter: document.getElementById("activeFilter"),
    emptyState: document.getElementById("emptyState"), resultsLabel: document.getElementById("resultsLabel"),
    postsCount: document.getElementById("postsCount"), categoriesCount: document.getElementById("categoriesCount"),
    authorsCount: document.getElementById("authorsCount"), lastUpdated: document.getElementById("lastUpdated"),
    channelLink: document.getElementById("channelLink"), syncBtn: document.getElementById("syncBtn"),
    settingsBtn: document.getElementById("settingsBtn"), settingsDialog: document.getElementById("settingsDialog"),
    settingsForm: document.getElementById("settingsForm"), clientIdInput: document.getElementById("clientIdInput"),
    tenantIdInput: document.getElementById("tenantIdInput"), teamIdInput: document.getElementById("teamIdInput"),
    channelIdInput: document.getElementById("channelIdInput"), toast: document.getElementById("toast")
  });

  els.channelLink.href = state.config.channelUrl || DEFAULT_CONFIG.channelUrl;
  wireEvents();
  render();

  if (new URLSearchParams(location.search).get("configure") === "1") {
    await activateTeamsConfiguration();
  } else if (state.config.clientId) {
    trySilentSync();
  }
});

function wireEvents() {
  els.searchInput.addEventListener("input", e => { state.query = e.target.value.trim(); renderPosts(); });
  els.sortSelect.addEventListener("change", e => { state.sort = e.target.value; renderPosts(); });
  els.gridViewBtn.addEventListener("click", () => setView("grid"));
  els.listViewBtn.addEventListener("click", () => setView("list"));
  els.resetBtn.addEventListener("click", resetFilters);
  els.syncBtn.addEventListener("click", () => syncFromGraph(true));
  els.settingsBtn.addEventListener("click", openSettings);
  els.settingsForm.addEventListener("submit", saveSettings);
}

function render() {
  renderStats();
  renderCategories();
  renderPosts();
  const stamp = localStorage.getItem("tamkeenLastSync") || "2026-12-12T08:59:42Z";
  els.lastUpdated.textContent = `آخر تحديث: ${formatDateTime(stamp)}`;
}

function renderStats() {
  const active = new Set(state.posts.map(p => p.category)).size;
  const authors = new Set(state.posts.map(p => p.author).filter(Boolean)).size;
  els.postsCount.textContent = toArabicDigits(state.posts.length);
  els.categoriesCount.textContent = toArabicDigits(active);
  els.authorsCount.textContent = toArabicDigits(authors);
}

function renderCategories() {
  els.categoryGrid.replaceChildren();
  categories.forEach(category => {
    const count = state.posts.filter(p => p.category === category.id).length;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `category-card${state.selectedCategory === category.id ? " selected" : ""}`;
    button.style.setProperty("--accent", category.color);
    button.setAttribute("aria-pressed", String(state.selectedCategory === category.id));
    button.innerHTML = `
      <span class="category-top"><span class="category-icon" aria-hidden="true">${category.icon}</span><span class="category-count">${toArabicDigits(count)}</span></span>
      <h3>${escapeHtml(category.name)}</h3><p>${escapeHtml(category.description)}</p>`;
    button.addEventListener("click", () => {
      state.selectedCategory = state.selectedCategory === category.id ? null : category.id;
      renderCategories(); renderPosts();
      document.getElementById("postsSection").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    els.categoryGrid.append(button);
  });
}

function renderPosts() {
  const category = getCategory(state.selectedCategory);
  const q = normalize(state.query);
  let filtered = state.posts.filter(post => {
    const inCategory = !state.selectedCategory || post.category === state.selectedCategory;
    const haystack = normalize([post.title, post.summary, post.author, getCategory(post.category)?.name].join(" "));
    return inCategory && (!q || haystack.includes(q));
  });
  filtered.sort((a, b) => state.sort === "oldest" ? new Date(a.date) - new Date(b.date) : new Date(b.date) - new Date(a.date));

  els.postsGrid.replaceChildren();
  els.postsGrid.classList.toggle("list-view", state.view === "list");
  filtered.forEach(post => els.postsGrid.append(createPostCard(post)));
  els.emptyState.hidden = filtered.length !== 0;
  els.resultsLabel.textContent = `${toArabicDigits(filtered.length)} من ${toArabicDigits(state.posts.length)} منشور`;

  if (category) {
    els.activeFilter.hidden = false;
    els.activeFilter.innerHTML = `<span>التصفية: ${escapeHtml(category.name)}</span><button type="button" aria-label="إزالة التصفية">×</button>`;
    els.activeFilter.querySelector("button").addEventListener("click", () => { state.selectedCategory = null; renderCategories(); renderPosts(); });
  } else {
    els.activeFilter.hidden = true;
    els.activeFilter.replaceChildren();
  }
}

function createPostCard(post) {
  const category = getCategory(post.category) || categories[5];
  const article = document.createElement("article");
  article.className = "post-card";
  const initials = (post.author || "ت").split(/\s+/).slice(0, 2).map(x => x[0] || "").join("");
  article.innerHTML = `
    <div class="post-meta"><span class="category-pill" style="--accent:${category.color}">${escapeHtml(category.name)}</span><time class="post-date" datetime="${escapeHtml(post.date)}">${formatDate(post.date)}</time></div>
    <h3>${escapeHtml(post.title || "منشور بدون عنوان")}</h3>
    <p>${escapeHtml(post.summary || "افتح المنشور لقراءة التفاصيل كاملة داخل Microsoft Teams.")}</p>
    <div class="post-footer"><span class="author"><span class="avatar" aria-hidden="true">${escapeHtml(initials)}</span>${escapeHtml(post.author || "تمكين")}</span><a class="open-link" href="${escapeHtml(post.url || state.config.channelUrl)}" target="_blank" rel="noopener">فتح المنشور الأصلي ↗</a></div>`;
  return article;
}

function setView(view) {
  state.view = view;
  els.gridViewBtn.classList.toggle("active", view === "grid");
  els.listViewBtn.classList.toggle("active", view === "list");
  els.gridViewBtn.setAttribute("aria-pressed", String(view === "grid"));
  els.listViewBtn.setAttribute("aria-pressed", String(view === "list"));
  renderPosts();
}

function resetFilters() {
  state.selectedCategory = null; state.query = ""; state.sort = "newest";
  els.searchInput.value = ""; els.sortSelect.value = "newest";
  renderCategories(); renderPosts();
}

function openSettings() {
  els.clientIdInput.value = state.config.clientId || "";
  els.tenantIdInput.value = state.config.tenantId;
  els.teamIdInput.value = state.config.teamId;
  els.channelIdInput.value = state.config.channelId;
  els.settingsDialog.showModal();
}

function saveSettings(event) {
  event.preventDefault();
  const config = {
    ...state.config,
    clientId: els.clientIdInput.value.trim(),
    tenantId: els.tenantIdInput.value.trim() || DEFAULT_CONFIG.tenantId,
    teamId: els.teamIdInput.value.trim() || DEFAULT_CONFIG.teamId,
    channelId: els.channelIdInput.value.trim() || DEFAULT_CONFIG.channelId
  };
  state.config = config;
  localStorage.setItem("tamkeenGraphConfig", JSON.stringify(config));
  els.settingsDialog.close();
  showToast(config.clientId ? "تم حفظ إعداد الربط. اضغط «تحديث الفهرس» لتسجيل الدخول والمزامنة." : "تم حفظ الإعدادات. أضف Client ID لتفعيل المزامنة المباشرة.");
}

async function syncFromGraph(interactive) {
  if (!state.config.clientId) {
    openSettings();
    showToast("يلزم إدخال Client ID معتمد من مسؤول تقنية المعلومات أولاً.");
    return;
  }
  els.syncBtn.disabled = true;
  els.syncBtn.textContent = "جارٍ التحديث…";
  try {
    await loadScript("https://cdn.jsdelivr.net/npm/@azure/msal-browser@4.26.2/lib/msal-browser.min.js", "msal-script");
    const app = new msal.PublicClientApplication({
      auth: { clientId: state.config.clientId, authority: `https://login.microsoftonline.com/${state.config.tenantId}`, redirectUri: location.origin + location.pathname },
      cache: { cacheLocation: "localStorage", storeAuthStateInCookie: true }
    });
    await app.initialize();
    let account = app.getAllAccounts()[0];
    const request = { scopes: ["User.Read", "ChannelMessage.Read.All"], account };
    if (!account && !interactive) return;
    if (!account) {
      const login = await app.loginPopup({ scopes: request.scopes, prompt: "select_account" });
      account = login.account; request.account = account;
    }
    let token;
    try { token = (await app.acquireTokenSilent(request)).accessToken; }
    catch (error) {
      if (!interactive) return;
      token = (await app.acquireTokenPopup(request)).accessToken;
    }
    const messages = await fetchAllChannelMessages(token);
    if (!messages.length) throw new Error("لم تُرجع القناة منشورات.");
    state.posts = messages.map(mapGraphMessage).filter(p => p.id);
    localStorage.setItem("tamkeenPostsCache", JSON.stringify(state.posts));
    localStorage.setItem("tamkeenLastSync", new Date().toISOString());
    render();
    showToast(`تم تحديث الفهرس: ${toArabicDigits(state.posts.length)} منشور أصلي.`);
  } catch (error) {
    console.error(error);
    showToast(`تعذر التحديث: ${error.message || "تحقق من الصلاحيات وإعداد التطبيق."}`);
  } finally {
    els.syncBtn.disabled = false;
    els.syncBtn.textContent = "تحديث الفهرس";
  }
}

async function trySilentSync() { try { await syncFromGraph(false); } catch (_) {} }

async function fetchAllChannelMessages(token) {
  let url = `https://graph.microsoft.com/v1.0/teams/${encodeURIComponent(state.config.teamId)}/channels/${encodeURIComponent(state.config.channelId)}/messages?$top=50`;
  const all = [];
  while (url) {
    const response = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
    if (!response.ok) {
      const detail = await response.json().catch(() => ({}));
      throw new Error(detail?.error?.message || `Graph HTTP ${response.status}`);
    }
    const data = await response.json();
    all.push(...(data.value || []).filter(m => !m.replyToId));
    url = data["@odata.nextLink"] || "";
  }
  return dedupe(all, item => item.id);
}

function mapGraphMessage(message) {
  const subject = stripHtml(message.subject || "").trim();
  const body = stripHtml(message.body?.content || "").trim();
  const title = subject || body.split(/[.!؟\n]/)[0].slice(0, 110) || "منشور من قناة تمكين";
  const summary = body.length > 260 ? `${body.slice(0, 257)}…` : body;
  return {
    id: message.id,
    title,
    summary,
    author: message.from?.user?.displayName || message.from?.application?.displayName || "تمكين",
    date: message.createdDateTime || new Date().toISOString(),
    category: classify(`${title} ${body}`),
    url: message.webUrl || buildMessageUrl(message.id)
  };
}

function classify(text) {
  const t = normalize(text);
  const rules = [
    ["stars", ["نجوم تمكين", "تكريم", "تقدير", "شهاده", "فخر", "مبدعي"]],
    ["workshops", ["ورشه", "ورشة", "لقاء", "تدريب", "جلسه", "جلسة", "دعوه لحضور"]],
    ["news", ["اخبار", "إعلان", "اعلان", "دعوه", "استبيان", "مستجد", "موعد", "نصنع مستقبل"]],
    ["tools", ["اداه", "أداة", "منصه", "منصة", "تطبيق", "nearpod", "forms", "teams", "kahoot", "canva"]],
    ["experiences", ["تجربه", "تجربة", "ملهم", "ممارسه", "ممارسة", "مبادره", "مبادرة", "قصه نجاح", "قصة نجاح"]],
    ["strategies", ["استراتيجيه", "استراتيجية", "تعلم", "تدريس", "تقييم", "صف", "درس"]]
  ];
  return rules.find(([, words]) => words.some(w => t.includes(normalize(w))))?.[0] || "news";
}

function buildMessageUrl(messageId) {
  const channel = encodeURIComponent(DEFAULT_CONFIG.channelId);
  const params = new URLSearchParams({ groupId: DEFAULT_CONFIG.teamId, tenantId: DEFAULT_CONFIG.tenantId, parentMessageId: messageId });
  return `https://teams.cloud.microsoft/l/message/${channel}/${messageId}?${params}`;
}
function loadConfig() { try { return { ...DEFAULT_CONFIG, ...(JSON.parse(localStorage.getItem("tamkeenGraphConfig")) || {}) }; } catch (_) { return { ...DEFAULT_CONFIG }; } }
function loadCachedPosts() { try { const p = JSON.parse(localStorage.getItem("tamkeenPostsCache")); return Array.isArray(p) && p.length >= initialPosts.length ? p : null; } catch (_) { return null; } }
function getCategory(id) { return categories.find(c => c.id === id); }
function stripHtml(value) { const doc = new DOMParser().parseFromString(value, "text/html"); return (doc.body.textContent || "").replace(/\s+/g, " "); }
function normalize(value) { return String(value || "").toLowerCase().normalize("NFD").replace(/[\u064B-\u065F\u0670]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي"); }
function escapeHtml(value) { return String(value ?? "").replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char])); }
function formatDate(value) { try { return new Intl.DateTimeFormat("ar-EG", { day: "numeric", month: "long", year: "numeric" }).format(new Date(value)); } catch (_) { return value; } }
function formatDateTime(value) { try { return new Intl.DateTimeFormat("ar-EG", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" }).format(new Date(value)); } catch (_) { return value; } }
function toArabicDigits(value) { return String(value).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]); }
function dedupe(items, keyFn) { const seen = new Set(); return items.filter(item => { const key = keyFn(item); if (seen.has(key)) return false; seen.add(key); return true; }); }
function loadScript(src, id) { return new Promise((resolve, reject) => { if (document.getElementById(id)) return resolve(); const s = document.createElement("script"); s.id = id; s.src = src; s.onload = resolve; s.onerror = reject; document.head.append(s); }); }
function showToast(message) { clearTimeout(toastTimer); els.toast.textContent = message; els.toast.classList.add("show"); toastTimer = setTimeout(() => els.toast.classList.remove("show"), 5500); }

async function activateTeamsConfiguration() {
  document.body.classList.add("configuration-mode");
  try {
    await loadScript("https://res.cdn.office.net/teams-js/2.37.0/js/MicrosoftTeams.min.js", "teams-sdk");
    await microsoftTeams.app.initialize();
    microsoftTeams.pages.config.registerOnSaveHandler(async saveEvent => {
      const base = `${location.origin}${location.pathname}`;
      await microsoftTeams.pages.config.setConfig({ suggestedDisplayName: "فهرس التعليم الرقمي", entityId: "tamkeen-digital-index", contentUrl: base, websiteUrl: base });
      saveEvent.notifySuccess();
    });
    microsoftTeams.pages.config.setValidityState(true);
    showToast("الواجهة جاهزة للإضافة كتَبويب. اضغط «حفظ» في Teams.");
  } catch (error) { console.error(error); showToast("تعذر تهيئة إعداد تبويب Teams."); }
}
