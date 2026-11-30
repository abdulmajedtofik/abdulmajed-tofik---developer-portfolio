// Editable project portfolio data.
// Status values: 'completed' | 'in_progress' | 'prototype'
// Categories: 'web' | 'mobile' | 'fullstack' | 'uiux'
// Supply real liveUrl and repoUrl strings when deployments and repositories are public.

export const projectsData = [
  {
    id: 'smartschool',
    slug: 'smartschool-management-system',
    categories: ['fullstack', 'web'],
    primaryCategory: 'fullstack',
    status: 'in_progress',
    year: '2026',
    image: '/src/assets/images/project_smartschool_1795888633795.jpg',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL'],
    liveUrl: '',
    repoUrl: '',
    title: {
      en: 'SmartSchool Management System',
      am: 'ስማርት ስኩል (SmartSchool) የትምህርት ቤት አስተዳደር ስርዓት',
    },
    summary: {
      en: 'Role-based academic administration platform for managing student enrollment, attendance records, class timetables, and grade reporting.',
      am: 'የተማሪዎችን ምዝገባ፣ የመገኘት መዝገብ፣ የክፍል ሰሌዳ እና የውጤት ሪፖርቶችን ለማስተዳደር የተዘጋጀ በሚና ላይ የተመሰረተ የትምህርት ቤት ስርዓት።',
    },
    details: {
      en: 'Designed to streamline daily workflows for school administrators, teachers, and students. Includes structured relational database modeling in MySQL, RESTful API endpoints in Express.js, and a responsive React interface with clear data tables and schedule views.',
      am: 'ለትምህርት ቤት አስተዳዳሪዎች፣ መምህራን እና ተማሪዎች የዕለት ተዕለት ስራን ለማቀላጠፍ የተነደፈ ነው። በ MySQL የተዋቀረ የመረጃ ቋት፣ በ Express.js የተገነባ REST API እና ምላሽ ሰጪ የ React በይነገጽ ያካትታል።',
    },
    caseStudy: {
      role: {
        en: 'Full-Stack Developer & Database Architect',
        am: 'ሙሉ-ስታክ አበልጻጊ እና የዳታቤዝ ንድፍ አውጪ',
      },
      problem: {
        en: 'Manual paper registers and disconnected spreadsheets make student enrollment tracking, daily attendance, class scheduling, and grade reporting slow and error-prone for school staff.',
        am: 'በወረቀት እና በተበታተኑ ፋይሎች የሚሰራ የትምህርት ቤት መዝገብ የተማሪ ምዝገባን፣ የየዕለት መገኘትን፣ የክፍል ሰሌዳን እና የውጤት አያያዝን አዝጋሚና ለስህተት የተጋለጠ ያደርገዋል።',
      },
      solution: {
        en: 'Architected a normalized MySQL relational database paired with an Express.js REST API and a modular React dashboard separating role-based views for administrators, teachers, and students.',
        am: 'የተደራጀ የ MySQL ዳታቤዝን ከ Express.js REST API እና ለአስተዳዳሪዎች፣ ለመምህራን እና ለተማሪዎች በሚና የተከፋፈለ የ React ዳሽቦርድ ጋር በማጣመር የተዋቀረ ስርዓት ተገንብቷል።',
      },
      outcome: {
        en: 'Core relational schema, validated API routes, and responsive timetable/grade interface modules are built and actively expanding toward full deployment.',
        am: 'ዋናው የዳታቤዝ መዋቅር፣ የተረጋገጡ የ API መንገዶች እና የክፍል ሰሌዳ/ውጤት መመልከቻ ገጾች ተገንብተው ለሙሉ ስራ በመስፋፋት ላይ ናቸው።',
      },
    },
    highlights: {
      en: [
        'Relational MySQL schema covering students, classes, subjects, and attendance',
        'Structured REST API architecture with input validation',
        'Clean administrative dashboard for timetable and grade tracking',
      ],
      am: [
        'ተማሪዎችን፣ ክፍሎችን፣ ትምህርቶችን እና መገኘትን የሚያቅፍ የ MySQL ዳታቤዝ ንድፍ',
        'በግብዓት ማረጋገጫ የተደገፈ የተዋቀረ REST API አርክቴክቸር',
        'ለክፍል ሰሌዳ እና ውጤት መከታተያ የተዘጋጀ ግልጽ የአስተዳደር ዳሽቦርድ',
      ],
    },
  },
  {
    id: 'advanced-portfolio',
    slug: 'advanced-developer-portfolio',
    categories: ['web', 'uiux'],
    primaryCategory: 'web',
    status: 'completed',
    year: '2026',
    image: '/src/assets/images/project_portfolio_1795888634637.jpg',
    technologies: ['React.js', 'HTML5', 'CSS3', 'JavaScript', 'EmailJS'],
    liveUrl: '',
    repoUrl: '',
    title: {
      en: 'Advanced Developer Portfolio',
      am: 'ዘመናዊ የሶፍትዌር አበልጻጊ ፖርትፎሊዮ',
    },
    summary: {
      en: 'Bilingual (English and Amharic) personal engineering showcase built with modular React components, custom CSS3 theming, and EmailJS delivery.',
      am: 'በሁለት ቋንቋዎች (እንግሊዝኛ እና አማርኛ) የተገነባ፣ የጨለማ እና የብርሃን ገጽታ መቀያየሪያ እና የ EmailJS መልዕክት መላኪያ ያለው የግል ፖርትፎሊዮ ድረ-ገጽ።',
    },
    details: {
      en: 'Engineered from scratch without CSS frameworks to demonstrate strong fundamentals in semantic HTML5, CSS3 custom properties, accessible navigation, bilingual state management, and real email integration.',
      am: 'የ CSS ፍሬምወርኮችን ሳይጠቀም በንጹህ HTML5፣ CSS3 ተለዋዋጮች፣ ተደራሽ አሰሳ፣ በሁለት ቋንቋ የይዘት አስተዳደር እና በእውነተኛ የኢሜይል አገልግሎት መሰረታዊ የፍሮንትኤንድ ክህሎቶችን ለማሳየት የተገነባ ነው።',
    },
    caseStudy: {
      role: {
        en: 'Solo Designer & Frontend/Full-Stack Engineer',
        am: 'ብቸኛ ንድፍ አውጪ እና የድረ-ገጽ ገንቢ',
      },
      problem: {
        en: 'International recruiters and local Ethiopian collaborators need a fast, credible engineering portfolio that presents verified work clearly in both English and Amharic without generic template clutter.',
        am: 'ዓለም አቀፍ ቀጣሪዎችና የሀገር ውስጥ ደንበኞች የተረጋገጡ ስራዎችን በእንግሊዝኛ እና በአማርኛ በግልጽ የሚያቀርብ ፈጣን እና አስተማማኝ የግል ፖርትፎሊዮ ያስፈልጋቸዋል።',
      },
      solution: {
        en: 'Built a zero-framework CSS3 design system with dark emerald and light themes, persistent English/Amharic context, interactive project filtering and case study modals, structured CV preview, and validated EmailJS contact delivery.',
        am: 'ያለ CSS ፍሬምወርክ በንጹህ CSS3 የተገነባ የጨለማ እና የብርሃን ገጽታ፣ የእንግሊዝኛና የአማርኛ ቋንቋ መቀያየሪያ፣ የፕሮጀክት ማጣሪያና ዝርዝር መመልከቻ፣ የ CV ቅድመ-እይታ እና የ EmailJS መገኛ ቅጽ ተዘጋጅቷል።',
      },
      outcome: {
        en: 'Completed and actively live as my primary engineering portfolio with keyboard accessibility, reduced-motion support, SEO metadata, and confirmed EmailJS inbox delivery.',
        am: 'ሙሉ በሙሉ ተጠናቆ በኪቦርድ ተደራሽነት፣ የ SEO መረጃ እና በተረጋገጠ የ EmailJS መልዕክት መላኪያ እንደ ዋና የግል ፖርትፎሊዮ በስራ ላይ ውሏል።',
      },
    },
    highlights: {
      en: [
        'Full English and Amharic translation context with persistent preference',
        'Dark and light theme system powered by semantic CSS variables',
        'Dynamic project filtering, case study modal, CV preview, and EmailJS delivery',
      ],
      am: [
        'ምርጫን የሚያስቀምጥ ሙሉ የእንግሊዝኛ እና የአማርኛ ትርጉም ስርዓት',
        'በ CSS ተለዋዋጮች የሚሰራ የጨለማ እና የብርሃን ገጽታ ስርዓት',
        'ተለዋዋጭ የፕሮጀክት ማጣሪያ፣ የጉዳይ ጥናት መመልከቻ፣ የ CV ቅድመ-እይታ እና EmailJS',
      ],
    },
  },
  {
    id: 'edulearn',
    slug: 'edulearn-education-website',
    categories: ['uiux', 'web'],
    primaryCategory: 'uiux',
    status: 'prototype',
    year: '2025',
    image: '/src/assets/images/project_edulearn_1795888634961.jpg',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
    liveUrl: '',
    repoUrl: '',
    title: {
      en: 'EduLearn Education Website',
      am: 'ኢዱለርን (EduLearn) የትምህርት ድረ-ገጽ',
    },
    summary: {
      en: 'Structured online learning web interface designed for clear course discovery, module navigation, and distraction-free study progress tracking.',
      am: 'ግልጽ የኮርስ ፍለጋ፣ የትምህርት ክፍል አሰሳ እና ትኩረትን የማይከፋፍል የጥናት ሂደት መከታተያ እንዲኖረው ተደርጎ የተነደፈ የመስመር ላይ የትምህርት ድረ-ገጽ ፕሮቶታይፕ።',
    },
    details: {
      en: 'A UI/UX and frontend architecture prototype exploring readable course hierarchies, accessible typography, responsive curriculum cards, and streamlined student onboarding flows.',
      am: 'ተነባቢ የኮርስ አደረጃጀት፣ ተደራሽ የጽሑፍ አጻጻፍ፣ ምላሽ ሰጪ የትምህርት ካርዶች እና ቀላል የተማሪ መግቢያ ሂደቶችን የሚያሳይ የ UI/UX እና የፍሮንትኤንድ ፕሮቶታይፕ ነው።',
    },
    caseStudy: {
      role: {
        en: 'UI/UX Designer & Frontend Prototyper',
        am: 'የ UI/UX ንድፍ አውጪ እና የፍሮንትኤንድ ገንቢ',
      },
      problem: {
        en: 'Many academic portals overwhelm students with cluttered sidebars and dense navigation, making it difficult to locate syllabi, lessons, and study checkpoints quickly.',
        am: 'ብዙ የትምህርት መድረኮች በተጨናነቁ ምናሌዎች ምክንያት ተማሪዎች የትምህርት ክፍሎችንና የጥናት መርሐግብሮችን በቀላሉ እንዳያገኙ ያደርጋሉ።',
      },
      solution: {
        en: 'Designed a calm, distraction-free React interface using clear typographic hierarchy, responsive curriculum cards, and structured lesson module navigation.',
        am: 'ግልጽ የጽሑፍ ቅደም ተከተል፣ ምላሽ ሰጪ የኮርስ ካርዶች እና የተደራጀ የትምህርት ክፍል አሰሳ ያለው ቀላል የ React በይነገጽ ተነድፏል።',
      },
      outcome: {
        en: 'Delivered an interactive frontend prototype establishing reusable layout patterns and accessible reading contrast across desktop and mobile viewports.',
        am: 'በዴስክቶፕ እና በሞባይል ስክሪኖች ላይ ተደራሽ የንባብ ገጽታ የሚሰጥ በይነተገናኝ የፍሮንትኤንድ ፕሮቶታይፕ ተዘጋጅቷል።',
      },
    },
    highlights: {
      en: [
        'Modular course catalog layout with responsive grid breakpoints',
        'Clear visual hierarchy prioritizing syllabus readability',
        'Accessible contrast ratios across light and dark reading surfaces',
      ],
      am: [
        'ምላሽ ሰጪ ግሪድ ያለው የተደራጀ የኮርስ ዝርዝር አቀማመጥ',
        'የትምህርት ይዘትን ተነባቢነት የሚያስቀድም ግልጽ የእይታ ቅደም ተከተል',
        'ተደራሽ የቀለም ንጽጽር ያለው ለንባብ ምቹ በይነገጽ',
      ],
    },
  },
  {
    id: 'smart-learn-ethiopia',
    slug: 'smart-learn-ethiopia',
    categories: ['mobile', 'fullstack'],
    primaryCategory: 'mobile',
    status: 'in_progress',
    year: '2026',
    image: '/src/assets/images/project_smartlearn_ethiopia_1795888635291.jpg',
    technologies: ['React.js', 'Firebase', 'Node.js', 'CSS3'],
    liveUrl: '',
    repoUrl: '',
    title: {
      en: 'Smart Learn Ethiopia',
      am: 'ስማርት ለርን ኢትዮጵያ (Smart Learn Ethiopia)',
    },
    summary: {
      en: 'Mobile-first bilingual learning companion focused on accessible digital study resources, practice quizzes, and low-bandwidth usability for Ethiopian students.',
      am: 'ለኢትዮጵያውያን ተማሪዎች በተንቀሳቃሽ ስልክ ላይ የተመሰረተ፣ በአነስተኛ ኢንተርኔት የሚሰራ እና በሁለት ቋንቋ የጥናት ግብዓቶችንና ልምምዶችን የሚያቀርብ መተግበሪያ።',
    },
    details: {
      en: 'Built around mobile ergonomics and local educational needs, combining lightweight UI components, Amharic and English subject modules, and Firebase-backed progress synchronization.',
      am: 'በሞባይል አጠቃቀም ምቾት እና በሀገር ውስጥ የትምህርት ፍላጎት ላይ ተመስርቶ የተገነባ ሲሆን፣ የአማርኛና የእንግሊዝኛ የትምህርት ክፍሎችን ከ Firebase የመረጃ ማመሳሰል ጋር ያጣምራል።',
    },
    caseStudy: {
      role: {
        en: 'Mobile-First Frontend & Firebase Integration Developer',
        am: 'የሞባይል-ፈርስት ፍሮንትኤንድ እና የ Firebase አበልጻጊ',
      },
      problem: {
        en: 'Students accessing digital study guides on entry-level smartphones and limited mobile data often face heavy page loads and lack localized Amharic/English subject support.',
        am: 'ተማሪዎች በስልካቸው የጥናት ግብዓቶችን ሲጠቀሙ ከፍተኛ የዳታ ፍጆታ እና የአማርኛ/እንግሊዝኛ ትምህርታዊ ድጋፍ እጥረት ያጋጥማቸዋል።',
      },
      solution: {
        en: 'Engineered lightweight, touch-friendly React components paired with Node.js APIs and Firebase synchronization so study modules and quizzes load quickly on mobile connections.',
        am: 'በዝቅተኛ ኢንተርኔት በፍጥነት የሚከፈቱ ቀላል የ React ክፍሎችን ከ Node.js እና Firebase ጋር በማገናኘት በሁለት ቋንቋ የሚሰራ የጥናት መተግበሪያ ተገንብቷል።',
      },
      outcome: {
        en: 'Core mobile-first UI modules and bilingual study structure are implemented; practice quiz sync and additional subject modules are in active development.',
        am: 'ዋናዎቹ የሞባይል በይነገጽ እና ባለሁለት-ቋንቋ የጥናት ክፍሎች ተገንብተው ተጨማሪ የልምምድ ጥያቄዎች በልማት ላይ ናቸው።',
      },
    },
    highlights: {
      en: [
        'Mobile-first interface tailored for touch navigation and small screens',
        'Bilingual learning support in English and Amharic',
        'Lightweight architecture designed for low-bandwidth environments',
      ],
      am: [
        'ለንክኪ አሰሳ እና ለትናንሽ ስክሪኖች ተስማሚ የሆነ የሞባይል በይነገጽ',
        'በእንግሊዝኛ እና በአማርኛ የሁለት ቋንቋ የትምህርት ድጋፍ',
        'ለዝቅተኛ የኢንተርኔት ፍጥነት ተስማሚ የሆነ ቀላል አርክቴክቸር',
      ],
    },
  },
];
