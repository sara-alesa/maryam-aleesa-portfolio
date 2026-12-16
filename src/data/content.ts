export type Lang = 'en' | 'ar'

export const content = {
  en: {
    nav: {
      about: 'About',
      results: 'Results',
      work: 'Work',
      experience: 'Experience',
      skills: 'Skills',
      contact: 'Contact',
    },
    hero: {
      brand: 'Maryam Al-Eesa',
      role: 'Digital & Performance Marketing Manager',
      tagline:
        'Turning creative strategy and paid media into measurable growth across Meta, Google, TikTok, and beyond.',
      ctaPrimary: 'View my work',
      ctaSecondary: 'Get in touch',
      available: 'Open to opportunities',
    },
    about: {
      eyebrow: 'A little about me',
      title: 'Performance-led marketing with creative precision',
      p1: "I'm Maryam Al-Eesa, a Digital & Performance Marketing Manager with 5.5+ years building full-funnel strategies, lead generation systems, and multi-channel ad campaigns.",
      p2: 'I have collaborated with brands across education, professional training, consulting, e-commerce, and tourism — as a Social Media Manager and Ads Specialist — planning and executing data-driven campaigns on Meta, Google, TikTok, LinkedIn, Snapchat, and X.',
      p3: "I'm passionate about innovative, performance-oriented marketing that blends creativity with analytics to raise engagement and drive real business growth. Fluent Turkish (C2), native Arabic, and business English (B2).",
    },
    stats: [
      { value: '19x', label: 'Peak ROAS achieved' },
      { value: '5.5+', label: 'Years of experience' },
      { value: '462K+', label: 'Campaign reach' },
      { value: '30%+', label: 'CAC / CPL reduction' },
    ],
    work: {
      eyebrow: 'Selected work',
      title: 'Campaigns & creative systems',
      subtitle: 'Samples from tourism, e-commerce, and digital product brands.',
      items: [
        {
          client: 'Parbarossa Tourism',
          role: 'Digital Marketing Specialist',
          summary:
            'From scriptwriting and Canva design to shooting style and production oversight — full content and paid campaigns for Turkish & GCC markets. +45% lead flow, −25% cost.',
          tags: ['Meta Ads', 'TikTok', 'Snapchat', 'Content'],
          links: [
            { label: 'Instagram', href: 'https://www.instagram.com/parparosa_tourism' },
            { label: 'TikTok', href: 'https://www.tiktok.com/@parparosa_tourism' },
          ],
        },
        {
          client: 'Stokes Maze',
          role: 'Social Media & AI Video',
          summary:
            'Avatar-based video production with HeyGen — cutting filming overhead while keeping brand storytelling consistent and scalable.',
          tags: ['HeyGen', 'Video', 'Social'],
          links: [],
        },
        {
          client: 'Instahandy',
          role: 'Social Media & Project Manager',
          summary:
            'Website delivery with Figma & Jira at 100% on-time rate, plus email, WhatsApp, and social campaigns that lifted engagement and conversion by +35%.',
          tags: ['Figma', 'Jira', 'Email', 'WhatsApp'],
          links: [],
        },
        {
          client: 'Boots KSA & more',
          role: 'Media Buying Specialist',
          summary:
            'Google & Meta campaigns for major brands including Boots KSA, Wahat Al Oud, and Al-Daw Al-Wahhaj — ROAS 3.5x–5x and CAC reduced by 30%+.',
          tags: ['Google Ads', 'Meta Ads', 'ROAS'],
          links: [
            { label: 'Boots TikTok', href: 'https://www.tiktok.com/@bootsksa_store' },
            { label: 'Boots Instagram', href: 'https://www.instagram.com/bootsksa_store' },
          ],
        },
      ],
    },
    experience: {
      eyebrow: 'Career',
      title: 'Experience',
      items: [
        {
          company: 'Bisher & Partners | Horizon Studio | Hoquqi',
          location: 'Saudi Arabia',
          role: 'Growth Marketing & B2B Team Lead',
          period: '09/2026 – Present',
          points: [
            'Lead and coach media buyers and design trainees on advanced campaign structures, KPIs, and visual systems.',
            'Drive B2B partnerships, pitch decks, and executive performance reports to guide budgets and maximize return.',
          ],
        },
        {
          company: 'Bisher & Partners | Horizon Studio | Hoquqi',
          location: 'Saudi Arabia',
          role: 'Performance Marketing & Strategic Content Specialist',
          period: '03/2026 – 09/2026',
          points: [
            'Multi-channel paid media across Meta, Google, LinkedIn, TikTok & X — 462K+ reach, ROAS up to 19x, CPL at 27.52 SAR.',
            'Built 6,000+ contact database via Apollo.io, HubSpot CRM & n8n; managed SEO blogs, video packs, and podcasts with Semrush & YouTube SEO.',
          ],
        },
        {
          company: 'Digital Marketing Agency',
          location: 'Riyadh, KSA',
          role: 'Digital Marketing & Media Buying Specialist',
          period: '03/2025 – 03/2026',
          points: [
            'Planned and ran Google & Meta ads for major brands — ROAS 3.5x–5x and CAC reduced by over 30%.',
          ],
        },
        {
          company: 'Parbarossa Tourism',
          location: 'Istanbul, Turkey',
          role: 'Digital Marketing Specialist',
          period: '12/2024 – 09/2025',
          points: [
            'Paid campaigns on Meta, TikTok & Snapchat for Turkey and GCC; visual & seasonal content plans drove +45% leads and −25% cost.',
          ],
        },
        {
          company: 'Instahandy & Stokes Maze',
          location: 'Texas, USA',
          role: 'Social Media Specialist & Project Manager',
          period: '06/2024 – 12/2024',
          points: [
            'Led web projects with Figma & Jira (100% on-time) and conversion campaigns that raised engagement by +35%.',
          ],
        },
        {
          company: 'Damas Travel',
          location: 'Damietta, Egypt',
          role: 'Social Media Marketing Specialist',
          period: '07/2022 – 06/2024',
          points: [
            'Campaigns, content ops with design/sales teams, and GA reporting — +50% traffic and engagement.',
          ],
        },
        {
          company: 'OCTO TECH',
          location: 'Idlib, Syria',
          role: 'Digital Marketing & Tech Trainee',
          period: '2023 – 2024',
          points: [
            'Digital content for training programs and UX initiatives bridging tech and marketing teams.',
          ],
        },
        {
          company: 'Freelance',
          location: 'Turkey & Middle East (Remote)',
          role: 'Digital Marketing Specialist',
          period: '01/2021 – 07/2022',
          points: [
            'Paid campaigns and content plans for startups and e-commerce — ROAS up to 3x, organic reach +60%.',
          ],
        },
      ],
    },
    skills: {
      eyebrow: 'Capabilities',
      title: 'Skills & tools',
      groups: [
        {
          title: 'Marketing & Lead Gen',
          items: [
            'Go-to-market plans',
            'Student & B2B lead gen',
            'Partnerships',
            'Pitch decks',
            'Executive reporting',
          ],
        },
        {
          title: 'Paid Media & SEO',
          items: [
            'Meta Ads',
            'Google Ads',
            'LinkedIn Ads',
            'TikTok Ads',
            'Snapchat / X Ads',
            'SEO & YouTube SEO',
            'Google Analytics',
          ],
        },
        {
          title: 'Creative & AI Production',
          items: [
            'Canva / Figma',
            'HeyGen avatars',
            'Blender & AI video',
            'Claude / Cursor workflows',
            'Email & WhatsApp marketing',
          ],
        },
        {
          title: 'CRM, Ops & Leadership',
          items: [
            'HubSpot CRM',
            'Apollo.io',
            'Semrush',
            'n8n automation',
            'Jira',
            'Team coaching',
          ],
        },
      ],
    },
    education: {
      eyebrow: 'Background',
      title: 'Education & certifications',
      degrees: [
        {
          title: 'MSc Industrial Engineering',
          place: 'Harran Üniversitesi, Turkey',
          period: '2024 – Present',
          note: 'Thesis: Decision-support model for selecting digital marketing strategies in B2B.',
        },
        {
          title: 'BSc Industrial Engineering',
          place: 'Harran Üniversitesi, Turkey',
          period: '2020 – 2024',
          note: 'Published paper: “Use of Artificial Intelligence in Digital Marketing” — ARCENG Journal (June 2026).',
        },
      ],
      certs: [
        'Business English: Marketing & Sales',
        'Content Marketing Strategy',
        'Meta Social Media Management',
        'Meta Ads & Campaign Optimization',
        'Google Digital Marketing & E-commerce',
        'AI Content Creation',
      ],
      languages: [
        { name: 'Turkish', level: 'C2 — Full professional fluency' },
        { name: 'Arabic', level: 'Native' },
        { name: 'English', level: 'B2 — Business advanced' },
      ],
    },
    contact: {
      eyebrow: 'Let’s talk',
      title: 'Ready to grow something ambitious?',
      subtitle:
        'Whether you need performance campaigns, content systems, or a marketing lead who can train a team — I’d love to hear from you.',
      email: 'maryam.aleesa2000@gmail.com',
      phone: '+90 552 525 8820',
      linkedin: 'linkedin.com/in/mariam-aleesa',
      linkedinUrl: 'https://www.linkedin.com/in/mariam-aleesa',
      canva: 'Full Canva portfolio',
      canvaUrl:
        'https://www.canva.com/design/DAGYQ-_yjO4/N9WnnIgxjkM6iTUJzDN4kA/view',
      plan: 'Monthly content plan sample',
      planUrl:
        'https://1drv.ms/x/c/79f9756976567402/ETZ85A72EvVEmhJCq5n3tHMBXscQIa482hnxdWDJvJob3Q?e=ajYi8Q',
    },
    footer: '© 2026 Maryam Al-Eesa. All rights reserved.',
  },
  ar: {
    nav: {
      about: 'نبذة',
      results: 'النتائج',
      work: 'الأعمال',
      experience: 'الخبرة',
      skills: 'المهارات',
      contact: 'تواصل',
    },
    hero: {
      brand: 'مريم العيسى',
      role: 'مديرة تسويق رقمي وتسويق أداء',
      tagline:
        'أحوّل الاستراتيجية الإبداعية والإعلانات المدفوعة إلى نمو قابل للقياس عبر ميتا وجوجل وتيك توك وغيرها.',
      ctaPrimary: 'شاهدي أعمالي',
      ctaSecondary: 'تواصلي معي',
      available: 'متاحة لفرص جديدة',
    },
    about: {
      eyebrow: 'نبذة عني',
      title: 'تسويق قائم على الأداء بدقة إبداعية',
      p1: 'أنا مريم العيسى، مديرة تسويق رقمي وتسويق أداء بخبرة تتجاوز 5.5 سنوات في بناء الخطط التسويقية الشاملة وأنظمة استقطاب العملاء والحملات متعددة القنوات.',
      p2: 'عملت مع علامات في قطاعات التعليم والتدريب المهني والخدمات الاستشارية والتجارة الإلكترونية والسياحة كأخصائية سوشيال ميديا وإعلانات — تخطيط وتنفيذ حملات قائمة على البيانات على ميتا وجوجل وتيك توك ولينكدإن وسناب شات وX.',
      p3: 'شغوفة بحلول تسويقية مبتكرة تجمع الإبداع بالتحليلات لرفع التفاعل وتحقيق نمو حقيقي. أتقن التركية بطلاقة (C2) والعربية لغة أم والإنجليزية للأعمال (B2).',
    },
    stats: [
      { value: '19x', label: 'أعلى عائد إعلاني (ROAS)' },
      { value: '5.5+', label: 'سنوات خبرة' },
      { value: '462K+', label: 'وصول الحملات' },
      { value: '30%+', label: 'خفض تكلفة الاستحواذ' },
    ],
    work: {
      eyebrow: 'أعمال مختارة',
      title: 'حملات وأنظمة محتوى',
      subtitle: 'نماذج من السياحة والتجارة الإلكترونية والمنتجات الرقمية.',
      items: [
        {
          client: 'بارباروسا للسياحة',
          role: 'أخصائية تسويق رقمي',
          summary:
            'من كتابة السيناريو وتصميم كانفا إلى أسلوب التصوير والإشراف الكامل — محتوى وحملات مدفوعة لأسواق تركيا والخليج. +45% عملاء محتملين و−25% تكلفة.',
          tags: ['Meta Ads', 'TikTok', 'Snapchat', 'محتوى'],
          links: [
            { label: 'إنستغرام', href: 'https://www.instagram.com/parparosa_tourism' },
            { label: 'تيك توك', href: 'https://www.tiktok.com/@parparosa_tourism' },
          ],
        },
        {
          client: 'Stokes Maze',
          role: 'سوشيال ميديا وفيديو بالذكاء الاصطناعي',
          summary:
            'إنتاج فيديوهات عبر شخصيات HeyGen — تقليل تكاليف التصوير مع الحفاظ على سرد العلامة التجارية وقابلية التوسع.',
          tags: ['HeyGen', 'فيديو', 'سوشيال'],
          links: [],
        },
        {
          client: 'Instahandy',
          role: 'سوشيال ميديا ومديرة مشاريع',
          summary:
            'تسليم مواقع بـ Figma وJira بنسبة التزام 100%، مع حملات بريد وواتساب وسوشيال رفعت التفاعل والتحويل +35%.',
          tags: ['Figma', 'Jira', 'بريد', 'واتساب'],
          links: [],
        },
        {
          client: 'بوتس السعودية وغيرها',
          role: 'أخصائية شراء إعلاني',
          summary:
            'حملات جوجل وميتا لعلامات كبرى منها بوتس السعودية وواحة العود والضوء الوهّاج — ROAS بين 3.5x و5x وخفض CAC بأكثر من 30%.',
          tags: ['Google Ads', 'Meta Ads', 'ROAS'],
          links: [
            { label: 'تيك توك بوتس', href: 'https://www.tiktok.com/@bootsksa_store' },
            { label: 'إنستغرام بوتس', href: 'https://www.instagram.com/bootsksa_store' },
          ],
        },
      ],
    },
    experience: {
      eyebrow: 'المسار المهني',
      title: 'الخبرة العملية',
      items: [
        {
          company: 'بشر وشركاؤه | هورايزن ستوديو | حقوقي',
          location: 'السعودية',
          role: 'قائدة تسويق الأداء وتطوير الأعمال',
          period: '09/2026 – حتى الآن',
          points: [
            'قيادة وتدريب أخصائيي الشراء الإعلاني ومتدربي التصميم على هيكلة الحملات ومؤشرات الأداء والهوية البصرية.',
            'استقطاب العملاء والشراكات وإعداد العروض وتقارير الأداء للإدارة العليا لتعظيم العائد.',
          ],
        },
        {
          company: 'بشر وشركاؤه | هورايزن ستوديو | حقوقي',
          location: 'السعودية',
          role: 'أخصائية تسويق الأداء والمحتوى الاستراتيجي',
          period: '03/2026 – 09/2026',
          points: [
            'حملات متعددة القنوات عبر Meta وGoogle وLinkedIn وTikTok وX — وصول +462 ألف، ROAS حتى 19x، وCPL عند 27.52 ريال.',
            'بناء قاعدة +6000 جهة عبر Apollo وHubSpot وأتمتة n8n، مع مدونات SEO وحزم فيديو وبودكاست.',
          ],
        },
        {
          company: 'وكالة تسويق رقمي',
          location: 'الرياض، السعودية',
          role: 'أخصائية تسويق رقمي وشراء إعلاني',
          period: '03/2025 – 03/2026',
          points: [
            'حملات جوجل وميتا لعلامات كبرى — ROAS بين 3.5x و5x وخفض CAC بأكثر من 30%.',
          ],
        },
        {
          company: 'بارباروسا للسياحة',
          location: 'إسطنبول، تركيا',
          role: 'أخصائية تسويق رقمي',
          period: '12/2024 – 09/2025',
          points: [
            'حملات مدفوعة على ميتا وتيك توك وسناب لتركيا والخليج؛ خطط محتوى مرئي وموسمي رفعت العملاء +45% وخفضت التكلفة 25%.',
          ],
        },
        {
          company: 'Instahandy و Stokes Maze',
          location: 'تكساس، أمريكا',
          role: 'أخصائية سوشيال ومديرة مشاريع رقمية',
          period: '06/2024 – 12/2024',
          points: [
            'قيادة مشاريع مواقع بـ Figma وJira (التزام 100%) وحملات تحويل رفعت التفاعل +35%.',
          ],
        },
        {
          company: 'داماس ترافل',
          location: 'دمياط، مصر',
          role: 'أخصائية سوشيال ميديا',
          period: '07/2022 – 06/2024',
          points: [
            'حملات ومحتوى مع فرق التصميم والمبيعات وتقارير Google Analytics — +50% زيارات وتفاعل.',
          ],
        },
        {
          company: 'أوكتو تك',
          location: 'إدلب، سوريا',
          role: 'متدربة تسويق رقمي وتطوير تقني',
          period: '2023 – 2024',
          points: [
            'محتوى رقمي للبرامج التدريبية ومبادرات تجربة العميل بين الفرق التقنية والتسويقية.',
          ],
        },
        {
          company: 'عمل حر',
          location: 'تركيا والشرق الأوسط (عن بُعد)',
          role: 'أخصائية تسويق رقمي',
          period: '01/2021 – 07/2022',
          points: [
            'حملات ممولة وخطط محتوى لمشاريع ومتاجر — ROAS حتى 3x ونمو وصول عضوي +60%.',
          ],
        },
      ],
    },
    skills: {
      eyebrow: 'القدرات',
      title: 'المهارات والأدوات',
      groups: [
        {
          title: 'التسويق واستقطاب العملاء',
          items: [
            'خطط تسويقية شاملة',
            'استقطاب طلاب وعملاء B2B',
            'شراكات مؤسسية',
            'عروض تقديمية',
            'تقارير للإدارة',
          ],
        },
        {
          title: 'الإعلانات والسيو',
          items: [
            'Meta Ads',
            'Google Ads',
            'LinkedIn Ads',
            'TikTok Ads',
            'Snapchat / X Ads',
            'SEO و YouTube SEO',
            'Google Analytics',
          ],
        },
        {
          title: 'الإبداع والإنتاج بالذكاء الاصطناعي',
          items: [
            'Canva / Figma',
            'شخصيات HeyGen',
            'فيديو Blender وAI',
            'سير عمل Claude / Cursor',
            'تسويق بريد وواتساب',
          ],
        },
        {
          title: 'CRM والقيادة والأتمتة',
          items: [
            'HubSpot CRM',
            'Apollo.io',
            'Semrush',
            'أتمتة n8n',
            'Jira',
            'تدريب الفرق',
          ],
        },
      ],
    },
    education: {
      eyebrow: 'الخلفية',
      title: 'التعليم والشهادات',
      degrees: [
        {
          title: 'ماجستير هندسة صناعية',
          place: 'جامعة حران، تركيا',
          period: '2024 – حتى الآن',
          note: 'أطروحة: نموذج دعم قرار لاختيار استراتيجيات التسويق الرقمي في B2B.',
        },
        {
          title: 'بكالوريوس هندسة صناعية',
          place: 'جامعة حران، تركيا',
          period: '2020 – 2024',
          note: 'ورقة منشورة: «Use of Artificial Intelligence in Digital Marketing» — مجلة ARCENG (يونيو 2026).',
        },
      ],
      certs: [
        'الإنجليزية للأعمال: التسويق والمبيعات',
        'استراتيجية التسويق بالمحتوى',
        'إدارة السوشيال ميديا (Meta)',
        'الإعلان وتحسين الحملات (Meta)',
        'التسويق الرقمي والتجارة الإلكترونية (Google)',
        'إنشاء المحتوى بالذكاء الاصطناعي',
      ],
      languages: [
        { name: 'التركية', level: 'C2 — طلاقة احترافية' },
        { name: 'العربية', level: 'اللغة الأم' },
        { name: 'الإنجليزية', level: 'B2 — متقدم للأعمال' },
      ],
    },
    contact: {
      eyebrow: 'لنتحدث',
      title: 'جاهزة لنمو طموح؟',
      subtitle:
        'سواء احتجتِ حملات أداء أو أنظمة محتوى أو قيادة تسويقية لتدريب فريق — يسعدني التواصل.',
      email: 'maryam.aleesa2000@gmail.com',
      phone: '+90 552 525 8820',
      linkedin: 'linkedin.com/in/mariam-aleesa',
      linkedinUrl: 'https://www.linkedin.com/in/mariam-aleesa',
      canva: 'معرض الأعمال على كانفا',
      canvaUrl:
        'https://www.canva.com/design/DAGYQ-_yjO4/N9WnnIgxjkM6iTUJzDN4kA/view',
      plan: 'نموذج خطة محتوى شهرية',
      planUrl:
        'https://1drv.ms/x/c/79f9756976567402/ETZ85A72EvVEmhJCq5n3tHMBXscQIa482hnxdWDJvJob3Q?e=ajYi8Q',
    },
    footer: '© 2026 مريم العيسى. جميع الحقوق محفوظة.',
  },
} as const
