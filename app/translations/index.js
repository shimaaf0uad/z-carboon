const translations = {
  ar: {
    siteName: "انبعاثات كربونية",
    login: "تسجيل الدخول",
    signUp: "سجل الآن",
    //  nav
    nav: {
      features: "المميزات",
      howItWorks: "كيف نعمل",
      pricing: "الأسعار",
      contact: "تواصل معنا"
    },
    hero: {
      title: "قِس انبعاثاتك ، أدرها بذكاء ، خفّضها بسهولة\nمنصتك العالمية لذكاء الاستدامة",
      subtitle1: "المنصة المتكاملة التي تجمع بين حماية البيئة ونمو أعمالك",
      subtitle2: "راقب، حلل، وامتثل للمعايير العالمية بسهولة تامة",
      subtitle3: "ابدأ رحلتك نحو الاستدامة اليوم",
      button1: "ابدأ التقييم المجاني",
      button2: "اطلب عرض توضيحي"
    },
    // featuresGrid
    featuresGrid: {
      title: "ميزات قوية لنتائج مؤثرة",
      subtitle: "صممت المنصة لمساعدتك على التفوق في إدارة الاستدامة",
      list: [
        { id: 4, title: "الآلية ESG تقارير", desc: "بجهد أقل ESG إنشاء تقارير شاملة ومتوافقة مع معايير." },
        { id: 5, title: "رؤى الذكاء الاصطناعي القابلة للتنفيذ", desc: "توصيات مخصصة مدعومة بالذكاء الاصطناعي لفرص خفض الانبعاثات." },
        { id: 6, title: "حاسبة الانبعاثات الذكية", desc: "حساب دقيق لانبعاثات النطاق 1 و 2 و 3، مما يوفر رؤية شاملة لأثرك." },
        { id: 7, title: "معايير الامتثال العالمية", desc: "ضمان التوافق مع أحدث الأطر التنظيمية ومعايير الاستدامة." },
        { id: 8, title: "إدارة الفريق والمهام", desc: "توزيع المهام وتتبع مسؤوليات الاستدامة عبر فريقك بسهولة." },
        { id: 9, title: "تتبع التقدم نحو Net Zero", desc: "مراقبة تقدمك نحو أهداف Net Zero الخاصة بك من خلال لوحات معلومات بديهية." }
      ]
    },
    //  howItWorks
    howItWorks: {
      title: "كيف تعمل المنصة؟",
      subtitle: "خطوات بسيطة نحو إدارة بيئية ذكية ومستدامة لمشروعك",
      list: [
        { id: 1, title: 'تخفيض الأثر البيئي', desc: 'رؤى مدعومة بالذكاء الاصطناعي وتوصيات قابلة للتنفيذ لتقليل البصمة الكربونية.' },
        { id: 2, title: 'إدارة الاستدامة', desc: 'تتبع التقدم، حدد الأهداف، وخطط للمبادرات للتحكم في تأثيرك البيئي بفعالية.' },
        { id: 3, title: 'قياس الانبعاثات', desc: 'نظام قوي لجمع البيانات وتحليلها لحساب انبعاثات النطاق 1 و 2 و 3 بدقة.' }
      ]
    },
// aiInsightsSection
    aiInsightsSection: {
     title: "رؤى مدعومة بالذكاء الاصطناعي لتغيير حقيقي",
     description: "تحويل بياناتك الخام إلى ذكاء استدامة قابل للتنفيذ. يحلل محركنا القوي للذكاء الاصطناعي أنماط الانبعاثات ويقترح استراتيجيات مستهدفة.",
     points: ["تحليل تنبؤي لمخاطر الاستدامة", "توصيات مخصصة لتحسين الكفاءة", "نمذجة السيناريوهات لتخطيط الأهداف"]
},
// esgSection
esgSection: { 
      title: "أصبح سهلاً ESG الامتثال لمعايير",
      description: "أدوات مبسطة لجمع البيانات وبناء التقارير بثقة...",
      points: [ 
        "جاهزة للاستخدام ESG قوالب تقارير",
        "تتبع دقيق للبيانات للتدقيق",
        "تبسيط الامتثال التنظيمي"
      ]
    },
    // testimonials
    testimonials: {
      title: "ماذا يقول عملاؤنا",
      subtitle: "شركات رائدة تثق في Carbon Emissions لتحقيق أهداف الاستدامة",
      list: [
        { id: 1, text: "لقد غيّرت Carbon Emissions طريقة إدارتنا لانبعاثات الكربون لدينا، رؤى الذكاء الاصطناعي لا تقدر بثمن.", name: "ليلى أحمد", role: "مديرة الاستدامة، الشركة الخضراء القابضة", image: "/imag1.png" },
        { id: 2, text: "تجاوزت توقعاتنا سهولة استخدام المنصة وقدرتها على تبسيط تقارير ESG.", name: "محمد سعيد", role: "مدير العمليات، حلول المستقبل", image: "/image2.png" },
        { id: 3, text: "بفضل Carbon Emissions أصبحنا أكثر شفافية وكفاءة في جهودنا البيئية.", name: "فاطمة الزهراء", role: "رئيسة قسم الاستدامة، النخيل للاستثمارات", image: "/image.png" },
        { id: 4, text: "مساعدة لا تقدر بثمن في فهم وتخفيف بصمتنا الكربونية. منصة أساسية لأي شركة.", name: "عمر جاسم", role: "الرئيس التنفيذي، الرواد التقنية", image: "/img4.png" }
      ]
    },
    //  pricing
    pricing: {
      title: "خطط أسعار مرنة لجميع الأحجام",
      subtitle: "اختر الخطة التي تناسب احتياجات الاستدامة لشركتك",
      buttonText: "ابدأ الآن",
      plans: [
        { name: "أساسي", price: "مجاني", features: ["حساب انبعاثات النطاق 1 و 2", "تتبع بسيط للأهداف", "تقارير أساسية", "دعم عبر البريد الإلكتروني"] },
        { name: "احترافي", price: "$99", period: "شهر", featured: true, features: ["جميع ميزات خطة الأساسي", "حساب انبعاثات النطاق 3", "رؤى مدعومة بالذكاء الاصطناعي", "تقارير ESG مخصصة", "دعم مخصص"] },
        { name: "مؤسسي", price: "اتصل بنا", features: ["جميع ميزات خطة الاحترافي", "إدارة فرق متعددة", "تكامل API", "دعم متميز 24/7", "تدريب مخصص"] }
      ]
    },
    //  footer
    footer: {
      ctaTitle: "انتقل باستدامتك إلى المستوى التالي",
      ctaSubtitle: "ابدأ اليوم رحلتك نحو صافي انبعاثات صفري مع انبعاثات الكربون",
      ctaButton: "ابدأ التقييم المجاني",
      siteName: "انبعاثات الكربون",
      description: "إدارة انبعاثات الكربون والاستدامة بدعم من الذكاء الاصطناعي لتحقيق مستقبل أخضر.",
      productTitle: "المنتج",
      companyTitle: "الشركة",
      legalTitle: "قانوني",
      aiInsights: "تحليلات الذكاء الاصطناعي",
      aboutUs: "من نحن",
      contact: "اتصل بنا",
      privacy: "سياسة الخصوصية",
      terms: "شروط الخدمة"
    }
  },
  en: {
    siteName: "Carbon Emissions",
    login: "Login",
    signUp: "Sign Up",
    // nav
    nav: {
      features: "Features",
      howItWorks: "How it Works",
      pricing: "Pricing",
      contact: "Contact Us"
    },
    //  hero
    hero: {
      title: "Measure Your Emissions, Manage Smartly, Reduce Easily",
      subtitle1: "The integrated platform combining environmental protection and business growth",
      subtitle2: "Monitor, analyze, and comply with global standards effortlessly",
      subtitle3: "Start your sustainability journey today",
      button1: "Start Free Assessment",
      button2: "Request Demo"
    },
    //  featuresGrid
    featuresGrid: {
      title: "Powerful Features for Impactful Results",
      subtitle: "The platform is designed to help you excel in sustainability management",
      list: [
        { id: 4, title: "Automated ESG Reports", desc: "Create comprehensive ESG reports with less effort and compliance." },
        { id: 5, title: "Actionable AI Insights", desc: "Personalized recommendations powered by AI for emission reduction opportunities." },
        { id: 6, title: "Smart Emissions Calculator", desc: "Accurate calculation of Scope 1, 2, and 3 emissions for full impact visibility." },
        { id: 7, title: "Global Compliance Standards", desc: "Ensure alignment with the latest regulatory frameworks and sustainability standards." },
        { id: 8, title: "Team & Task Management", desc: "Easily distribute tasks and track sustainability responsibilities across your team." },
        { id: 9, title: "Net Zero Progress Tracking", desc: "Monitor your progress toward Net Zero goals through intuitive dashboards." }
      ]
    },
    // howItWorks
    howItWorks: {
      title: "How It Works",
      subtitle: "Simplifying your journey towards sustainability in three easy steps",
      list: [
        { id: 1, title: "Reduce Impact", desc: "AI-powered insights and actionable recommendations to reduce carbon footprint." },
        { id: 2, title: "Manage Sustainability", desc: "Track progress, set goals, and plan initiatives to effectively control your impact." },
        { id: 3, title: "Measure Emissions", desc: "A robust system for data collection and analysis to accurately calculate emissions." }
      ]
    },
    //  aiInsightsSection
    aiInsightsSection: {
      title: "AI-Powered Insights for Real Change",
       description: "Transform your raw data into actionable sustainability intelligence. Our powerful AI engine analyzes emission patterns and suggests targeted strategies.",
      points: ["Predictive analysis for sustainability risks", "Custom recommendations for efficiency", "Scenario modeling for goal planning"]
},
// esgSection
esgSection: {
      title: "ESG Compliance Made Easy",
      description: "Simplified tools for data collection and confident reporting...",
      points: [
        "Ready-to-use ESG report templates",
        "Accurate data tracking for auditing",
        "Simplified regulatory compliance"
      ]
    },
    //  testimonials
    testimonials: {
      title: "What Our Clients Say",
      subtitle: "Leading companies trust Carbon Emissions to achieve sustainability goals",
      list: [
        { id: 1, text: "Carbon Emissions changed the way we manage our emissions, AI insights are invaluable.", name: "Layla Ahmed", role: "Sustainability Manager, Green Holding", image: "/imag1.png" },
        { id: 2, text: "The platform's ease of use and ability to simplify ESG reporting exceeded our expectations.", name: "Mohamed Said", role: "Operations Manager, Future Solutions", image: "/image2.png" },
        { id: 3, text: "We have become more transparent and efficient in our environmental efforts thanks to Carbon Emissions.", name: "Fatma Al-Zahra", role: "Head of Sustainability, Al-Nakheel Investments", image: "/image.png" },
        { id: 4, text: "Invaluable help in understanding and mitigating our carbon footprint. Essential for any company.", name: "Omar Jassim", role: "CEO, Tech Pioneers", image: "/img4.png" }
      ]
    },
    //  pricing
    pricing: {
      title: "Flexible Pricing Plans",
      subtitle: "Choose the plan that fits your company's sustainability needs",
      buttonText: "Start Now",
      plans: [
        { name: "Basic", price: "Free", features: ["Scope 1 & 2 Calculation", "Simple Goal Tracking", "Basic Reports", "Email Support"] },
        { name: "Professional", price: "$99", period: "mo", featured: true, features: ["All Basic Features", "Scope 3 Calculation", "AI-Powered Insights", "Custom ESG Reporting", "Priority Support"] },
        { name: "Enterprise", price: "Contact Us", features: ["All Pro Features", "Multi-team Management", "API Integration", "24/7 Premium Support", "Custom Training"] }
      ]
    },
    //   footer
    footer: {
      ctaTitle: "Take your sustainability to the next level",
      ctaSubtitle: "Start your journey towards Net Zero with Carbon Emission today",
      ctaButton: "Start Free Assessment",
      siteName: "Carbon Emission",
      description: "AI-powered sustainability and carbon emissions management.",
      productTitle: "Product",
      companyTitle: "Company",
      legalTitle: "Legal",
      aiInsights: "AI Insights",
      aboutUs: "About Us",
      contact: "Contact Us",
      privacy: "Privacy Policy",
      terms: "Terms of Service"
    }
  }
};

export default translations;
