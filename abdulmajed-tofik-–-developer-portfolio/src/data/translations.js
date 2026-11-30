export const translations = {
  en: {
    brand: {
      name: 'Abdulmajed Tofik',
      roleLine: 'Software Engineering Student | Web Developer · Full-Stack Web Development',
    },
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      services: 'Services',
      projects: 'Projects',
      experience: 'Experience',
      contact: 'Contact',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
      langSwitchLabel: 'አማ',
      langSwitchAria: 'Switch language to Amharic',
      themeLabel: 'Appearance',
      languageLabel: 'Language',
      skipToContent: 'Skip to main content',
    },
    hero: {
      greeting: "Hello, I'm Abdulmajed Tofik.",
      staticRole: 'Software Engineering Student | Web Developer',
      typingTitles: [
        'Full-Stack Web Development',
        'React & Node.js Applications',
        'Laravel & MySQL Backends',
        'Responsive Bilingual Interfaces',
      ],
      headline: 'I design and engineer dependable full-stack web applications.',
      intro:
        'Software Engineering undergraduate at Wachemo University focused on Full-Stack Web Development—combining clean React interfaces with structured Node.js, Laravel, and MySQL systems.',
      ctaProjects: 'View My Projects',
      ctaCv: 'Download My CV',
      ctaContact: 'Contact Me',
      availabilityLabel: 'Availability',
      availabilityUnconfigured: 'Configurable status (not yet published)',
      availabilityStates: {
        available: 'Open to internships, junior roles, and freelance projects',
        freelance: 'Available for select freelance web & mobile builds',
        busy: 'Currently focused on academic & active project milestones',
      },
      portraitCaption: 'Wachemo University · Software Engineering',
      facts: [
        { label: 'Academic Track', value: 'B.Sc. Software Engineering' },
        { label: 'Core Focus', value: 'Full-Stack Web Development' },
        { label: 'Primary Stack', value: 'React · Node.js · Laravel · MySQL' },
        { label: 'Languages', value: 'English & Amharic' },
      ],
    },
    about: {
      kicker: 'About Me',
      heading: 'Engineering reliable software with clarity and purpose.',
      lead:
        'I am Abdulmajed Tofik, a Software Engineering undergraduate at Wachemo University dedicated to building practical web and mobile applications.',
      paragraphs: [
        'My work centers on combining structured backend logic with thoughtful, responsive user interfaces. Whether designing relational schemas in MySQL or crafting accessible components in React, I prioritize clean code, maintainability, and real-world usefulness.',
        'My goal is to grow into an international-standard software engineer—collaborating with engineering teams, startups, and freelance clients to deliver dependable digital products that serve real users.',
      ],
      cards: [
        {
          title: 'Education Focus',
          text: 'Studying Software Engineering at Wachemo University with strong emphasis on systems design, databases, and application architecture.',
        },
        {
          title: 'Engineering Interests',
          text: 'Full-stack web platforms, mobile-first educational tools, RESTful API design, and bilingual digital accessibility.',
        },
        {
          title: 'Professional Values',
          text: 'Honest communication, readable codebases, continuous learning, and shipping work grounded in solid fundamentals.',
        },
      ],
    },
    skills: {
      kicker: 'Technical Capabilities',
      heading: 'Skills & Technology Stack',
      subtitle:
        'Core languages, frameworks, databases, and developer tools used across my academic and personal software projects.',
      categories: {
        frontend: 'Frontend Development',
        backend: 'Backend Development',
        database: 'Database Management',
        tools: 'Development Tools',
      },
      levels: {
        core: 'Core Focus',
        proficient: 'Proficient',
        working: 'Working Knowledge',
      },
      notes: {
        html5: 'Semantic document structure, accessibility landmarks, and forms.',
        css3: 'Custom properties, Flexbox, CSS Grid, and responsive media queries.',
        javascript: 'Modern ES6+ syntax, DOM APIs, and asynchronous workflows.',
        react: 'Reusable component architecture, hooks, and context state.',
        php: 'Server-side scripting and dynamic form processing.',
        laravel: 'MVC routing, Blade templates, and structured backend logic.',
        nodejs: 'JavaScript runtime for REST APIs and tooling.',
        expressjs: 'Lightweight middleware and structured API endpoints.',
        mysql: 'Relational schema design, joins, and query optimization.',
        firebase: 'Authentication, Firestore document sync, and app hosting.',
        git: 'Branching workflows, commit hygiene, and version tracking.',
        github: 'Repository collaboration, pull requests, and issue tracking.',
        vscode: 'Primary IDE with debugging, linting, and extensions.',
        postman: 'API endpoint testing, request collections, and payload checks.',
      },
    },
    services: {
      kicker: 'Services',
      heading: 'How I Can Help Your Team or Project',
      subtitle:
        'Structured development services tailored for businesses, startups, educational initiatives, and growing digital products.',
      cta: 'Discuss This Service',
      items: [
        {
          id: 'website-dev',
          icon: 'Globe',
          title: 'Website Development',
          description:
            'Fast, responsive, and accessible websites built with semantic HTML5, modern CSS3, and clean JavaScript.',
        },
        {
          id: 'fullstack-dev',
          icon: 'Layers',
          title: 'Full Stack Web Development',
          description:
            'End-to-end web applications pairing React interfaces with Node.js, Express, PHP, or Laravel backends.',
        },
        {
          id: 'mobile-dev',
          icon: 'Smartphone',
          title: 'Mobile Application Development',
          description:
            'Mobile-first applications and responsive cross-device interfaces designed for smooth everyday usability.',
        },
        {
          id: 'database-design',
          icon: 'Database',
          title: 'Database Design',
          description:
            'Normalized relational schemas in MySQL and real-time cloud data structures with Firebase.',
        },
        {
          id: 'uiux-impl',
          icon: 'PenTool',
          title: 'UI/UX Implementation',
          description:
            'Translating interface concepts into pixel-accurate, theme-aware, bilingual frontend experiences.',
        },
        {
          id: 'maintenance',
          icon: 'ShieldCheck',
          title: 'Website Maintenance',
          description:
            'Layout fixes, performance cleanup, responsiveness improvements, and ongoing content or feature updates.',
        },
      ],
    },
    projects: {
      kicker: 'Selected Works & Case Studies',
      heading: 'Projects Portfolio',
      subtitle:
        'Academic, personal, and prototype software builds presented with problem, solution, role, technologies, and outcome. Live demos and repositories are attached only where published.',
      filters: {
        all: 'All Projects',
        web: 'Web Development',
        mobile: 'Mobile Applications',
        fullstack: 'Full Stack Projects',
        uiux: 'UI/UX Design',
      },
      statuses: {
        completed: 'Completed',
        in_progress: 'In Progress',
        prototype: 'Prototype',
      },
      buttons: {
        liveDemo: 'Live Demo',
        githubRepo: 'GitHub Repo',
        visitGithubProfile: 'GitHub Profile',
        viewDetails: 'Case Study',
        inspectWork: 'Read Case Study',
        close: 'Close',
      },
      linkPendingNotice:
        'Link not yet configured. Add a real URL in src/data/projects.js when published.',
      modal: {
        overview: 'Project Overview',
        problem: 'Problem',
        solution: 'Solution',
        role: 'My Role',
        outcome: 'Outcome',
        highlights: 'Key Technical Highlights',
        stack: 'Technologies Used',
        statusLabel: 'Current Status',
        linksNote:
          'Deployment and repository URLs are configurable in src/data/projects.js.',
      },
      emptyFilter: 'No projects match this category filter yet.',
    },
    experience: {
      kicker: 'Background & Resume',
      heading: 'Education & Project Experience',
      subtitle:
        'Academic foundation at Wachemo University paired with hands-on software engineering projects.',
      educationTitle: 'Education',
      experienceTitle: 'Project-Based Experience',
      courseworkLabel: 'Relevant Coursework',
      futureNote:
        'Structured to support additional internships, freelance engagements, and roles via src/data/experience.js.',
    },
    cv: {
      kicker: 'Curriculum Vitae',
      heading: 'Resume & Credentials Summary',
      descriptionReady:
        'Download the latest PDF copy of my CV or preview the structured summary directly in your browser.',
      descriptionPending:
        'No static PDF file has been uploaded to public/documents/ yet. You can preview the verified CV summary below or print/save it as a PDF while configuring your upload.',
      downloadBtn: 'Download CV (PDF)',
      previewBtn: 'Preview CV',
      printBtn: 'Print / Save as PDF',
      statusReady: 'PDF Ready',
      statusPending: 'PDF Upload Pending',
      modalTitle: 'Curriculum Vitae Preview',
      modalClose: 'Close preview',
      sections: {
        summary: 'Profile Summary',
        education: 'Education',
        skills: 'Technical Skills',
        projects: 'Selected Projects',
        contact: 'Contact',
      },
    },
    contact: {
      kicker: 'Get in Touch',
      heading: 'Let’s Build Something Dependable',
      subtitle:
        'Reach out for junior software roles, internships, freelance web or mobile projects, or technical collaboration.',
      directInfoTitle: 'Direct Contact & Profiles',
      emailLabel: 'Email Address',
      locationLabel: 'Location',
      socialsLabel: 'Social & Developer Links',
      socialPending: 'URL pending configuration',
      integrationWarningTitle: 'Email Service Configuration Needed',
      integrationWarningBody:
        'Configure EmailJS (VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY) or a valid server RESEND_API_KEY / FORMSPREE_ENDPOINT for automatic inbox delivery. You can still send right away using "Send via Email App" or "Email Directly".',
      copyEmail: 'Copy email',
      copiedEmail: 'Copied',
      emailDirectBtn: 'Email Directly',
      whatsappDirectBtn: 'Chat on WhatsApp',
      form: {
        fullName: 'Full Name',
        fullNamePlaceholder: 'Enter your full name',
        email: 'Email Address',
        emailPlaceholder: 'you@example.com',
        subject: 'Subject',
        subjectPlaceholder: 'Project inquiry, job opportunity, or collaboration',
        message: 'Message',
        messagePlaceholder: 'Share project details, timeline, or how I can help...',
        messageMinHint: 'Minimum 15 characters',
        charsLabel: 'characters',
        submit: 'Send Message',
        submitting: 'Sending...',
        openEmailClient: 'Send via Email App',
        reset: 'Clear Form',
      },
      validation: {
        nameRequired: 'Please enter your full name (at least 2 characters).',
        emailRequired: 'Please enter your email address.',
        emailInvalid: 'Please enter a valid email address.',
        subjectRequired: 'Please enter a subject (at least 3 characters).',
        messageRequired: 'Please write a message (at least 15 characters).',
      },
      feedback: {
        sentSuccess:
          'Your message has been delivered to Abdulmajed Tofik. Thank you for reaching out.',
        sendError:
          'Unable to send the message automatically right now. Please try again or click "Send via Email App" below.',
        invalidServerKeyError:
          'The server email API key is invalid or unverified. Please configure EmailJS or update RESEND_API_KEY, or click "Send via Email App" below to send immediately.',
        endpointUnavailableError:
          'Automatic email delivery is not available on this endpoint yet. Configure EmailJS environment variables or click "Send via Email App" below to send directly.',
        duplicateNotice:
          'This exact message was just sent. Edit your message to send another inquiry, or use "Send via Email App".',
        notConfiguredNotice:
          'Your message is validated and ready, but automated email delivery (EmailJS or server email key) is not configured yet. Click "Send via Email App" below to send directly to abdulmajedtofik@gmail.com.',
      },
    },
    footer: {
      tagline: 'Software Engineering Student · Web & Mobile Developer',
      quickNav: 'Navigation',
      connect: 'Connect',
      backToTop: 'Back to top',
      copyright: 'All rights reserved.',
    },
  },

  am: {
    brand: {
      name: 'አብዱልመጂድ ቶፊቅ',
      roleLine: 'የሶፍትዌር ምህንድስና ተማሪ | የድረ-ገጽ አበልጻጊ · ሙሉ-ስታክ የድረ-ገጽ ልማት',
    },
    nav: {
      home: 'መነሻ',
      about: 'ስለ እኔ',
      skills: 'ክህሎቶች',
      services: 'አገልግሎቶች',
      projects: 'ፕሮጀክቶች',
      experience: 'ልምድ እና ትምህርት',
      contact: 'ያግኙኝ',
      menuOpen: 'የአሰሳ ዝርዝሩን ክፈት',
      menuClose: 'የአሰሳ ዝርዝሩን ዝጋ',
      themeToLight: 'ወደ ብርሃን ገጽታ ቀይር',
      themeToDark: 'ወደ ጨለማ ገጽታ ቀይር',
      langSwitchLabel: 'EN',
      langSwitchAria: 'ቋንቋውን ወደ እንግሊዝኛ ቀይር',
      themeLabel: 'ገጽታ',
      languageLabel: 'ቋንቋ',
      skipToContent: 'ወደ ዋናው ይዘት እለፍ',
    },
    hero: {
      greeting: 'ሰላም፣ እኔ አብዱልመጂድ ቶፊቅ ነኝ።',
      staticRole: 'የሶፍትዌር ምህንድስና ተማሪ | የድረ-ገጽ አበልጻጊ',
      typingTitles: [
        'ሙሉ-ስታክ የድረ-ገጽ ልማት',
        'React እና Node.js መተግበሪያዎች',
        'Laravel እና MySQL ጀርባ ስርዓቶች',
        'ምላሽ ሰጪ ባለሁለት-ቋንቋ በይነገጾች',
      ],
      headline: 'አስተማማኝ እና ዘመናዊ ሙሉ-ስታክ የድረ-ገጽ መተግበሪያዎችን እገነባለሁ።',
      intro:
        'በዋቸሞ ዩኒቨርሲቲ የሶፍትዌር ምህንድስና ተማሪ ስሆን በሙሉ-ስታክ የድረ-ገጽ ልማት ላይ አተኩራለሁ—ንጹህ የ React በይነገጾችን ከተደራጀ Node.js፣ Laravel እና MySQL ስርዓቶች ጋር በማጣመር።',
      ctaProjects: 'ፕሮጀክቶቼን ይመልከቱ',
      ctaCv: 'CV አውርድ',
      ctaContact: 'ያግኙኝ',
      availabilityLabel: 'የስራ ዝግጁነት',
      availabilityUnconfigured: 'ሊዋቀር የሚችል ሁኔታ (ገና አልተገለጸም)',
      availabilityStates: {
        available: 'ለልምምድ፣ ለጀማሪ የስራ እድሎች እና ለፍሪላንስ ፕሮጀክቶች ዝግጁ',
        freelance: 'ለተመረጡ የድረ-ገጽ እና የሞባይል ፍሪላንስ ስራዎች ዝግጁ',
        busy: 'በአሁኑ ጊዜ በትምህርት እና በንቁ ፕሮጀክቶች ላይ ትኩረት አድርጌያለሁ',
      },
      portraitCaption: 'ዋቸሞ ዩኒቨርሲቲ · የሶፍትዌር ምህንድስና',
      facts: [
        { label: 'የትምህርት ዘርፍ', value: 'የሶፍትዌር ምህንድስና ዲግሪ' },
        { label: 'ዋና ትኩረት', value: 'ሙሉ-ስታክ የድረ-ገጽ ልማት' },
        { label: 'ዋና ቴክኖሎጂዎች', value: 'React · Node.js · Laravel · MySQL' },
        { label: 'ቋንቋዎች', value: 'እንግሊዝኛ እና አማርኛ' },
      ],
    },
    about: {
      kicker: 'ስለ እኔ',
      heading: 'ግልጽነትና ዓላማ ያለው አስተማማኝ ሶፍትዌር መገንባት።',
      lead:
        'እኔ አብዱልመጂድ ቶፊቅ ነኝ፤ በዋቸሞ ዩኒቨርሲቲ የሶፍትዌር ምህንድስና ተማሪ እና ተግባራዊ የድረ-ገጽና የሞባይል መተግበሪያዎችን በመገንባት ላይ የምሰራ ነኝ።',
      paragraphs: [
        'ስራዬ የተዋቀረ የጀርባ ሎጂክን ከታሰበበት እና ምላሽ ሰጪ ከሆነ የተጠቃሚ በይነገጽ ጋር በማጣመር ላይ ያተኩራል። በ MySQL የዳታቤዝ ንድፍ ከመስራት ጀምሮ በ React ተደራሽ አካላትን እስከመገንባት ድረስ ለንጹህ ኮድ እና ለእውነተኛ ጠቀሜታ ቅድሚያ እሰጣለሁ።',
        'ዓላማዬ በዓለም አቀፍ ደረጃ ብቁ የሆነ የሶፍትዌር መሐንዲስ መሆን ሲሆን፣ ከምህንድስና ቡድኖች፣ ከስታርትአፖች እና ከደንበኞች ጋር በመተባበር አስተማማኝ ዲጂታል ምርቶችን ማቅረብ ነው።',
      ],
      cards: [
        {
          title: 'የትምህርት ትኩረት',
          text: 'በዋቸሞ ዩኒቨርሲቲ የሶፍትዌር ምህንድስናን በመማር ላይ ስሆን በስርዓት ንድፍ፣ በዳታቤዝ እና በመተግበሪያ አርክቴክቸር ላይ ትኩረት አደርጋለሁ።',
        },
        {
          title: 'የምህንድስና ፍላጎቶች',
          text: 'ሙሉ-ስታክ የድረ-ገጽ መድረኮች፣ በሞባይል ላይ ያተኮሩ የትምህርት መሳሪያዎች፣ RESTful API ንድፍ እና ባለሁለት-ቋንቋ ዲጂታል ተደራሽነት።',
        },
        {
          title: 'ሙያዊ እሴቶች',
          text: 'ታማኝ ተግባቦት፣ በቀላሉ የሚነበብ ኮድ፣ ቀጣይነት ያለው ትምህርት እና በጠንካራ መሰረት ላይ የተመሰረተ ስራ ማቅረብ።',
        },
      ],
    },
    skills: {
      kicker: 'ቴክኒካዊ ብቃቶች',
      heading: 'ክህሎቶች እና ቴክኖሎጂዎች',
      subtitle:
        'በትምህርት እና በግል የሶፍትዌር ፕሮጀክቶቼ ላይ የምጠቀምባቸው ዋና ዋና ቋንቋዎች፣ ፍሬምወርኮች፣ ዳታቤዞች እና መሳሪያዎች።',
      categories: {
        frontend: 'የፍሮንትኤንድ ልማት',
        backend: 'የባክኤንድ ልማት',
        database: 'የዳታቤዝ አስተዳደር',
        tools: 'የልማት መሳሪያዎች',
      },
      levels: {
        core: 'ዋና ትኩረት',
        proficient: 'ብቁ',
        working: 'የስራ እውቀት',
      },
      notes: {
        html5: 'ትክክለኛ የሰነድ መዋቅር፣ ተደራሽነት እና ቅጾች።',
        css3: 'የ CSS ተለዋዋጮች፣ Flexbox፣ Grid እና ምላሽ ሰጪ ንድፎች።',
        javascript: 'ዘመናዊ ES6+፣ DOM APIs እና አሲንክሮነስ ሂደቶች።',
        react: 'ዳግም ጥቅም ላይ የሚውሉ ኮምፖነንቶች፣ Hooks እና Context።',
        php: 'የሰርቨር-ሳይድ ስክሪፕቲንግ እና የቅጽ ማስተናገድ።',
        laravel: 'የ MVC አወቃቀር፣ Blade እና የተደራጀ የጀርባ ሎጂክ።',
        nodejs: 'ለ REST APIs እና መሳሪያዎች የሚሆን የ JavaScript አካባቢ።',
        expressjs: 'ቀላል middleware እና የተዋቀሩ የ API መንገዶች።',
        mysql: 'የተዋቀረ የዳታቤዝ ንድፍ፣ ግንኙነቶች እና መጠይቆች።',
        firebase: 'የተጠቃሚ ማረጋገጫ፣ Firestore እና የመተግበሪያ ማስተናገጃ።',
        git: 'የብራንች አሰራር እና የኮድ ለውጥ መከታተያ።',
        github: 'የኮድ ማከማቻ ትብብር እና ፕሮጀክት አስተዳደር።',
        vscode: 'ዋና የኮድ መጻፊያ እና ማረሚያ አካባቢ።',
        postman: 'የ API መሞከሪያ እና የጥያቄ ማረጋገጫ።',
      },
    },
    services: {
      kicker: 'አገልግሎቶች',
      heading: 'ለቡድንዎ ወይም ለፕሮጀክትዎ እንዴት ልረዳ እችላለሁ',
      subtitle:
        'ለንግድ ድርጅቶች፣ ለስታርትአፖች፣ ለትምህርት ተቋማት እና ለአዳዲስ ዲጂታል ምርቶች የተዘጋጁ የሶፍትዌር ልማት አገልግሎቶች።',
      cta: 'ስለዚህ አገልግሎት ይወያዩ',
      items: [
        {
          id: 'website-dev',
          icon: 'Globe',
          title: 'የድረ-ገጽ ልማት',
          description:
            'በንጹህ HTML5፣ CSS3 እና JavaScript የተገነቡ ፈጣን፣ ምላሽ ሰጪ እና ተደራሽ ድረ-ገጾች።',
        },
        {
          id: 'fullstack-dev',
          icon: 'Layers',
          title: 'ሙሉ-ስታክ የድረ-ገጽ ልማት',
          description:
            'የ React በይነገጾችን ከ Node.js፣ Express፣ PHP ወይም Laravel ጀርባ ጋር የሚያጣምሩ የተሟሉ መተግበሪያዎች።',
        },
        {
          id: 'mobile-dev',
          icon: 'Smartphone',
          title: 'የሞባይል መተግበሪያ ልማት',
          description:
            'ለዕለታዊ አጠቃቀም ምቹ እና በተንቀሳቃሽ ስልኮች ላይ በቀላሉ የሚሰሩ መተግበሪያዎች።',
        },
        {
          id: 'database-design',
          icon: 'Database',
          title: 'የዳታቤዝ ንድፍ',
          description:
            'በ MySQL የተደራጀ የመረጃ ቋት እና በ Firebase የእውነተኛ ጊዜ የክላውድ መረጃ አወቃቀር።',
        },
        {
          id: 'uiux-impl',
          icon: 'PenTool',
          title: 'የ UI/UX ትግበራ',
          description:
            'የንድፍ ሀሳቦችን ወደ ትክክለኛ፣ ጨለማና ብርሃን ገጽታ ያላቸው እና በሁለት ቋንቋ የሚሰሩ በይነገጾች መቀየር።',
        },
        {
          id: 'maintenance',
          icon: 'ShieldCheck',
          title: 'የድረ-ገጽ ጥገና እና ማሻሻያ',
          description:
            'የአቀማመጥ እርማት፣ የፍጥነት ማሻሻያ፣ የሞባይል ምላሽ ሰጪነት ማስተካከያ እና ተከታታይ ዝመናዎች።',
        },
      ],
    },
    projects: {
      kicker: 'የተመረጡ ስራዎች እና የጉዳይ ጥናቶች',
      heading: 'የፕሮጀክቶች ፖርትፎሊዮ',
      subtitle:
        'ችግሩን፣ መፍትሔውን፣ ሚናዬን፣ ቴክኖሎጂዎችን እና ውጤቱን የሚያሳዩ የትምህርት፣ የግል እና የፕሮቶታይፕ ስራዎች። የቀጥታ ማሳያ እና የ GitHub አድራሻዎች ትክክለኛ ሊንኮች ሲታተሙ ይያያዛሉ።',
      filters: {
        all: 'ሁሉም ፕሮጀክቶች',
        web: 'የድረ-ገጽ ልማት',
        mobile: 'የሞባይል መተግበሪያዎች',
        fullstack: 'ሙሉ-ስታክ ፕሮጀክቶች',
        uiux: 'UI/UX ንድፍ',
      },
      statuses: {
        completed: 'ተጠናቋል',
        in_progress: 'በሂደት ላይ',
        prototype: 'ፕሮቶታይፕ',
      },
      buttons: {
        liveDemo: 'የቀጥታ ማሳያ',
        githubRepo: 'GitHub ኮድ',
        visitGithubProfile: 'የ GitHub መገለጫ',
        viewDetails: 'የጉዳይ ጥናት',
        inspectWork: 'የጉዳይ ጥናት ይመልከቱ',
        close: 'ዝጋ',
      },
      linkPendingNotice:
        'ሊንኩ ገና አልተዋቀረም። ሲዘጋጅ በ src/data/projects.js ውስጥ ትክክለኛ አድራሻ ያስገቡ።',
      modal: {
        overview: 'የፕሮጀክቱ አጠቃላይ እይታ',
        problem: 'ችግሩ',
        solution: 'መፍትሔው',
        role: 'የእኔ ሚና',
        outcome: 'ውጤቱ',
        highlights: 'ዋና ዋና ቴክኒካዊ ገጽታዎች',
        stack: 'ጥቅም ላይ የዋሉ ቴክኖሎጂዎች',
        statusLabel: 'የአሁኑ ሁኔታ',
        linksNote:
          'የማሳያ እና የኮድ ማከማቻ አድራሻዎች በ src/data/projects.js ውስጥ ይዋቀራሉ።',
      },
      emptyFilter: 'በዚህ ምድብ ውስጥ የተገኘ ፕሮጀክት የለም።',
    },
    experience: {
      kicker: 'ዳራ እና CV',
      heading: 'ትምህርት እና የፕሮጀክት ልምድ',
      subtitle:
        'በዋቸሞ ዩኒቨርሲቲ ያለው የትምህርት መሰረት ከተግባራዊ የሶፍትዌር ምህንድስና ፕሮጀክቶች ጋር።',
      educationTitle: 'ትምህርት',
      experienceTitle: 'በፕሮጀክት ላይ የተመሰረተ ልምድ',
      courseworkLabel: 'ተዛማጅ የትምህርት ኮርሶች',
      futureNote:
        'ተጨማሪ የልምምድ፣ የፍሪላንስ እና የስራ ልምዶችን በ src/data/experience.js ውስጥ በቀላሉ መጨመር ይቻላል።',
    },
    cv: {
      kicker: 'የግል መግለጫ (CV)',
      heading: 'የትምህርትና ክህሎት ማጠቃለያ',
      descriptionReady:
        'የቅርብ ጊዜውን የ CV PDF ቅጂ ያውርዱ ወይም የተዋቀረውን ማጠቃለያ በአሳሽዎ ውስጥ በቀጥታ ይመልከቱ።',
      descriptionPending:
        'በ public/documents/ ውስጥ የ PDF ፋይል ገና አልተጫነም። ከታች ያለውን የተረጋገጠ የ CV ማጠቃለያ መመልከት ወይም እንደ PDF ማተም/ማስቀመጥ ይችላሉ።',
      downloadBtn: 'CV አውርድ (PDF)',
      previewBtn: 'CV ቅድመ-እይታ',
      printBtn: 'አትም / እንደ PDF አስቀምጥ',
      statusReady: 'PDF ዝግጁ ነው',
      statusPending: 'PDF ገና አልተጫነም',
      modalTitle: 'የ CV ቅድመ-እይታ',
      modalClose: 'ቅድመ-እይታውን ዝጋ',
      sections: {
        summary: 'አጭር መግለጫ',
        education: 'ትምህርት',
        skills: 'ቴክኒካዊ ክህሎቶች',
        projects: 'የተመረጡ ፕሮጀክቶች',
        contact: 'መገኛ አድራሻ',
      },
    },
    contact: {
      kicker: 'ያግኙኝ',
      heading: 'አስተማማኝ ሶፍትዌር በጋራ እንገንባ',
      subtitle:
        'ለጀማሪ የሶፍትዌር ስራዎች፣ ለልምምድ፣ ለፍሪላንስ የድረ-ገጽ ወይም የሞባይል ፕሮጀክቶች ወይም ለቴክኒካዊ ትብብር ያግኙኝ።',
      directInfoTitle: 'ቀጥታ መገኛ እና አድራሻዎች',
      emailLabel: 'ኢሜይል',
      locationLabel: 'አድራሻ',
      socialsLabel: 'ማህበራዊ እና የገንቢ አድራሻዎች',
      socialPending: 'አድራሻው ገና አልተዋቀረም',
      integrationWarningTitle: 'የኢሜይል አገልግሎት ማዋቀር ያስፈልጋል',
      integrationWarningBody:
        'ቀጥታ የኢሜይል መልዕክት መላኪያን ለማንቃት EmailJS (VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY) ወይም ትክክለኛ የሰርቨር RESEND_API_KEY / FORMSPREE_ENDPOINT ያዋቅሩ። ከዚያ በፊት ከታች ያለውን "በኢሜይል መተግበሪያ ላክ" ወይም "በቀጥታ ኢሜይል ላክ" ቁልፍ መጠቀም ይችላሉ።',
      copyEmail: 'ኢሜይሉን ቅዳ',
      copiedEmail: 'ተቀድቷል',
      emailDirectBtn: 'በቀጥታ ኢሜይል ላክ',
      whatsappDirectBtn: 'በ WhatsApp ያግኙኝ',
      form: {
        fullName: 'ሙሉ ስም',
        fullNamePlaceholder: 'ሙሉ ስምዎን ያስገቡ',
        email: 'ኢሜይል አድራሻ',
        emailPlaceholder: 'you@example.com',
        subject: 'ርዕስ',
        subjectPlaceholder: 'የፕሮጀክት ጥያቄ፣ የስራ እድል ወይም ትብብር',
        message: 'መልዕክት',
        messagePlaceholder: 'የፕሮጀክቱን ዝርዝር ወይም እንዴት ልረዳ እንደምችል ይጻፉ...',
        messageMinHint: 'ቢያንስ 15 ፊደላት',
        charsLabel: 'ፊደላት',
        submit: 'መልዕክት ላክ',
        submitting: 'በመላክ ላይ...',
        openEmailClient: 'በኢሜይል መተግበሪያ ላክ',
        reset: 'ቅጹን አጽዳ',
      },
      validation: {
        nameRequired: 'እባክዎ ሙሉ ስምዎን ያስገቡ (ቢያንስ 2 ፊደላት)።',
        emailRequired: 'እባክዎ የኢሜይል አድራሻዎን ያስገቡ።',
        emailInvalid: 'እባክዎ ትክክለኛ የኢሜይል አድራሻ ያስገቡ።',
        subjectRequired: 'እባክዎ ርዕስ ያስገቡ (ቢያንስ 3 ፊደላት)።',
        messageRequired: 'እባክዎ መልዕክትዎን ይጻፉ (ቢያንስ 15 ፊደላት)።',
      },
      feedback: {
        sentSuccess: 'መልዕክትዎ በተሳካ ሁኔታ ተልኳል። ስላገኙኝ አመሰግናለሁ።',
        sendError:
          'መልዕክቱን አሁን በራስ-ሰር መላክ አልተቻለም። እባክዎ እንደገና ይሞክሩ ወይም ከታች ያለውን "በኢሜይል መተግበሪያ ላክ" ቁልፍ ይጠቀሙ።',
        invalidServerKeyError:
          'የሰርቨሩ የኢሜይል API ቁልፍ ትክክል አይደለም። እባክዎ EmailJS ያዋቅሩ ወይም RESEND_API_KEY ያዘምኑ፤ ወይም ከታች ባለው "በኢሜይል መተግበሪያ ላክ" ቁልፍ ወዲያውኑ ይላኩ።',
        endpointUnavailableError:
          'አውቶማቲክ የኢሜይል መላኪያ በዚህ አድራሻ ገና አልተገናኘም። EmailJS ያዋቅሩ ወይም ከታች ባለው "በኢሜይል መተግበሪያ ላክ" ቁልፍ በቀጥታ ይላኩ።',
        duplicateNotice:
          'ይህ ተመሳሳይ መልዕክት አሁን ተልኳል። ሌላ መልዕክት ለመላክ ጽሑፉን ያሻሽሉ ወይም "በኢሜይል መተግበሪያ ላክ" ይጠቀሙ።',
        notConfiguredNotice:
          'መልዕክትዎ በትክክል ተረጋግጧል፤ ነገር ግን አውቶማቲክ የኢሜይል መላኪያ (EmailJS ወይም የሰርቨር ቁልፍ) ገና አልተዋቀረም። ከታች ያለውን "በኢሜይል መተግበሪያ ላክ" ቁልፍ በመጫን ወደ abdulmajedtofik@gmail.com በቀጥታ ይላኩ።',
      },
    },
    footer: {
      tagline: 'የሶፍትዌር ምህንድስና ተማሪ · የድረ-ገጽ እና የሞባይል መተግበሪያ አበልጻጊ',
      quickNav: 'ፈጣን አሰሳ',
      connect: 'ይገናኙ',
      backToTop: 'ወደ ላይ ተመለስ',
      copyright: 'መብቱ በህግ የተጠበቀ ነው።',
    },
  },
};
