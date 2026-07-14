"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Language = "en" | "es";

const storageKey = "jerrys-portfolio-language";

const copy = {
  en: {
    toggle: {
      label: "ES",
      aria: "Switch site language to Spanish, Ecuador",
    },
    nav: {
      home: "JR",
      about: "About Me",
      experience: "Experience",
      projects: "Projects",
      gallery: "Gallery",
      contact: "Contact",
      fun: "Fun",
      open: "Open navigation menu",
      close: "Close navigation menu",
    },
    hero: {
      eyebrow: "01 / Portfolio",
      prefix: "I'm a",
      role: "Full stack developer",
      description:
        "focused on polished interfaces, solid APIs, and product-ready web apps.",
      cta: "Get in touch",
      imageAlt: "Portrait of Jerry Robayo",
    },
    homeFooter: {
      left: "Based in the United States",
      right: "You can support my work by buying me a coffee :)",
    },
    footers: {
      about: ["Based in New York, NY", "Brooklyn College CS Senior"],
      contact: ["Contact Jerry Robayo", "Open to 2026 new-grad roles"],
      experience: [
        "Experience by Jerry Robayo",
        "Software engineer, Computer Science new grad",
      ],
      fun: ["Daily break by Jerry Robayo", "Powered by Wordle API"],
      gallery: ["Visual notes by Jerry Robayo", "Stories + rotating gallery"],
      projects: ["Selected work by Jerry Robayo", "Full-stack web projects"],
    },
    about: {
      eyebrow: "02 / Dossier",
      title: ["About", "Me."],
      intro:
        "I am a senior Computer Science student at Brooklyn College focused on building full stack web applications that are clean, reliable, and ready for real users.",
      now: "Now",
      nowText:
        "I’m looking for a job in software engineering or full stack development where I can build reliable products, contribute across the stack, and keep growing with a strong engineering team.",
      bodyOne:
        "I’ve worked across the stack in both internship and production environments. At Sports Excitement, I built frontend features with Next.js and Tailwind while also handling API integration, authentication flows, and state management using tools like Axios, Zustand, and Zod. I’ve also spent time maintaining and improving existing systems by debugging issues, adding features, and making sure things work as expected in real environments. What I enjoy most is working at the point where frontend and backend meet, where UI decisions directly affect data flow, performance, and user experience. That is where the real engineering tradeoffs happen.",
      bodyTwo:
        "Outside of work, I like building projects that push me technically. Recently, I built a real time translation app that combines speech to text, language models, and voice synthesis into a single pipeline.",
      profile: [
        ["Role", "Computer Science new grad"],
        ["Based", "New York, NY"],
        ["Seeking", "2026 new-grad software role"],
      ],
      graduation: "Graduation",
      graduationDate: "May 28, 2026 at 9:00 AM",
      graduated: "Graduated",
      countdown: ["Days", "Hours", "Min", "Sec"],
      links: "Links",
      resume: "Download Resume",
      skills: "Skills",
      skillGroups: [
        {
          label: "Languages",
          items: ["JavaScript", "TypeScript", "C++", "SQL", "HTML", "CSS"],
        },
        {
          label: "Frontend",
          items: ["React", "Next.js", "Tailwind CSS", "shadcn/ui"],
        },
        {
          label: "Backend",
          items: ["Node.js", "Express", "REST APIs"],
        },
        {
          label: "Tools & Tech",
          items: [
            "Git",
            "GitHub",
            "GitLab",
            "Axios",
            "JWT Auth",
            "Zustand",
            "Zod",
            "Prisma ORM",
            "PostgreSQL",
          ],
        },
        {
          label: "Other",
          items: [
            "Responsive Design",
            "API Integration",
            "Debugging",
            "Agile Collaboration",
          ],
        },
      ],
    },
    projects: {
      eyebrow: "04 / Selected Work",
      title: ["Projects", "Built."],
      intro:
        "A working archive of some of my projects. I’ll keep replacing these with deeper project pages as the portfolio fills out.",
      github: "GitHub",
      demo: "Live Demo",
      items: [
        {
          status: "Live build",
          description:
            "This portfolio site, built with Next.js App Router, TypeScript, and Tailwind CSS. It uses a cafe-racer visual system, focused project pages, a gallery, a contact page, and a small daily Wordle break game.",
        },
        {
          status: "Hackathon build",
          description:
            "A mobile-first speech-to-speech translation app built in a 48-hour hackathon, enabling real-time cross-lingual communication with sub-2s latency. The app combines a full-stack translation pipeline using OpenAI Whisper/GPT-4o, ElevenLabs voice synthesis, Prisma, PostgreSQL, and fluid Framer Motion interactions.",
        },
        {
          status: "Client frontend",
          description:
            "A sleek, high-performance veterinary SPA built for my dad's veterinary business. The project focuses on a polished frontend experience with React 19, TypeScript, Tailwind CSS, GSAP, a custom Bento gallery, Framer Motion animations, lazy-loaded media, and intersection observers for smooth performance across devices.",
        },
      ],
    },
    experience: {
      eyebrow: "03 / Timeline",
      title: ["Experience", "Log."],
      intro:
        "A compact view of the work, coursework, and product practice behind my full-stack development path.",
      active: "Active",
      past: "Past",
      expand: "Expand experience",
      collapse: "Collapse experience",
      items: {
        brooklyn: {
          title: "BS Computer Science",
          subtitle: "Brooklyn College · GPA 3.5/4.0 · Dean's List",
          description:
            "Expected May 2026. Coursework includes Web Applications, Multimedia Computing, Computer Architecture, Data Structures and Algorithms, Object Oriented Programming, Discrete Mathematics, and Introduction to C++.",
          expected: "Expected May 2026",
        },
        sports: {
          title: "Full Stack Developer",
          subtitle: "Sports Excitement · Sports social platform",
          bullets: [
            "Built and shipped features using Next.js and TypeScript, creating responsive UI components with Tailwind CSS and shadcn/ui",
            "Designed and integrated REST APIs with Prisma ORM and PostgreSQL, handling data modeling and backend communication",
            "Implemented secure JWT authentication flows and improved state management using Zustand for scalable frontend architecture",
          ],
        },
        unadat: {
          title: "Software Engineer Intern",
          subtitle: "Unadat · Chores management system",
          bullets: [
            "Collaborated with development team to maintain and enhance the existing chores management system using HTML, CSS, JavaScript, PHP, and SQL, ensuring consistent functionality and resolving system issues to maintain optimal user experience.",
            "Implemented feature improvements to the chores tracking system through frontend and backend development, enhancing task assignment workflows and improving system reliability for end users.",
            "Contributed to system optimization by debugging code and adding new functionality to the chores platform, strengthening application performance and extending feature capabilities through full-stack development practices.",
          ],
        },
        deo: {
          title: "Web Developer Intern",
          subtitle: "Deo Mwano Consultancy · Calendar application",
          bullets: [
            "Contributed on developing and launch of a calendar application using HTML, CSS, JavaScript, and Ruby on Rails.",
            "Collaborated with a team of developers, utilizing Git and GitHub for version control, resulting in a 30% reduction in deployment time and improved code quality through rigorous code reviews and unit testing.",
            "Conducted thorough debugging and troubleshooting, resolving 95% of reported issues within 48 hours and improving overall system reliability by 50%.",
          ],
        },
      },
    },
    gallery: {
      eyebrow: "05 / Visual Log",
      title: ["Gallery", "Shots."],
      intro: "A visual shelf for portraits, my wife, New York, my cats, and more!.",
      recent: "Recent Stories",
      portraits: "Portraits",
      cats: "My Cats",
    },
    contact: {
      eyebrow: "06 / Contact",
      title: "Get In Touch",
      description:
        "Have a role, project, collaboration, or question? Send a message and it will land directly in my inbox.",
      labels: {
        email: "Email",
        based: "Based",
        focus: "Focus",
      },
      focus: "Full Stack Developer roles",
      form: {
        name: "Name",
        email: "Email",
        message: "Message",
        send: "Send Message",
        sending: "Sending",
        required: "Please fill out your name, email, and message.",
        loading: "Sending...",
        sent: "Message sent. I will get back to you soon.",
        failed: "Could not send your message.",
        network: "Network error. Please try again.",
      },
    },
    fun: {
      eyebrow: "07 / Recruiter Reset",
      title: ["Need a", "Break?"],
      intro:
        "Scrolling through resumes gets repetitive. Take a minute and try the daily Wordle.",
      note:
        "The guess check runs through a server route, and the answer is only revealed after the last attempt.",
      disclaimer: "Wordle uses English-only words.",
      wordle: {
        initial: "Guess today's five-letter word in six tries.",
        checking: "Checking...",
        daily: "Daily Wordle",
        play: "Play Break",
        attempts: "attempts",
        next: "Next word",
        input: "Five-letter guess",
        placeholder: "WORD",
        guess: "Guess",
        keyboard: "Guessed letters keyboard",
        notEnough: "Not enough letters",
        fiveLetters: "Enter exactly five letters.",
        invalid: "Invalid guess",
        error: "Wordle error",
        couldNotCheck: "Could not check that guess.",
        solved: "Solved",
        solvedMessage: "Nice. You solved today's word.",
        gameOver: "Game over",
        outOfGuesses: "Out of guesses. Today's word was",
        revealFailed: "Out of guesses. Could not reveal today's word right now.",
        checked: "Guess checked",
        left: "guesses left.",
        serviceUnavailable: "Service unavailable",
        serviceMessage: "The Wordle service is not responding right now.",
      },
    },
  },
  es: {
    toggle: {
      label: "EN",
      aria: "Cambiar el idioma del sitio a ingles",
    },
    nav: {
      home: "JR",
      about: "Sobre Mi",
      experience: "Experiencia",
      projects: "Proyectos",
      gallery: "Galeria",
      contact: "Contacto",
      fun: "Break",
      open: "Abrir menu de navegacion",
      close: "Cerrar menu de navegacion",
    },
    hero: {
      eyebrow: "01 / Portafolio",
      prefix: "Soy",
      role: "Desarrollador full stack",
      description:
        "enfocado en interfaces pulidas, APIs solidas y aplicaciones web listas para usuarios reales.",
      cta: "Hablemos",
      imageAlt: "Retrato de Jerry Robayo",
    },
    homeFooter: {
      left: "Ecuatoriano en Estados Unidos",
      right: "Puedes apoyar mi trabajo invitandome un cafe :)",
    },
    footers: {
      about: ["Ecuatoriano en New York, NY", "Senior de CS en Brooklyn College"],
      contact: ["Contacta a Jerry Robayo", "Abierto a roles new-grad 2026"],
      experience: [
        "Experiencia de Jerry Robayo",
        "Ingeniero de software, new grad en Ciencias de la Computacion",
      ],
      fun: ["Break diario de Jerry Robayo", "Impulsado por Wordle API"],
      gallery: ["Notas visuales de Jerry Robayo", "Historias + galeria rotativa"],
      projects: ["Trabajo seleccionado de Jerry Robayo", "Proyectos web full-stack"],
    },
    about: {
      eyebrow: "02 / Dossier",
      title: ["Sobre", "Mi."],
      intro:
        "Soy estudiante senior de Ciencias de la Computacion en Brooklyn College, enfocado en crear aplicaciones web full stack limpias, confiables y listas para usuarios reales.",
      now: "Ahora",
      nowText:
        "Estoy buscando trabajo en ingenieria de software o desarrollo full stack, donde pueda construir productos confiables, contribuir en frontend y backend, y seguir creciendo con un equipo de ingenieria solido.",
      bodyOne:
        "He trabajado en frontend y backend en entornos de pasantia y produccion. En Sports Excitement, cree funcionalidades frontend con Next.js y Tailwind, y tambien trabaje con integracion de APIs, flujos de autenticacion y manejo de estado usando herramientas como Axios, Zustand y Zod. Tambien he mantenido y mejorado sistemas existentes depurando problemas, agregando funcionalidades y asegurando que todo funcione correctamente en entornos reales. Lo que mas disfruto es trabajar donde se encuentran frontend y backend, donde las decisiones de UI afectan directamente el flujo de datos, el rendimiento y la experiencia del usuario. Ahi aparecen los verdaderos tradeoffs de ingenieria.",
      bodyTwo:
        "Fuera del trabajo, me gusta crear proyectos que me empujen tecnicamente. Recientemente cree una app de traduccion en tiempo real que combina speech to text, modelos de lenguaje y sintesis de voz en una sola pipeline.",
      profile: [
        ["Rol", "New grad en Ciencias de la Computacion"],
        ["Base", "New York, NY"],
        ["Buscando", "Rol new-grad de software 2026"],
      ],
      graduation: "Graduacion",
      graduationDate: "28 de mayo de 2026, 9:00 AM",
      graduated: "Graduado",
      countdown: ["Dias", "Horas", "Min", "Seg"],
      links: "Enlaces",
      resume: "Descargar Resume",
      skills: "Skills",
      skillGroups: [
        {
          label: "Lenguajes",
          items: ["JavaScript", "TypeScript", "C++", "SQL", "HTML", "CSS"],
        },
        {
          label: "Frontend",
          items: ["React", "Next.js", "Tailwind CSS", "shadcn/ui"],
        },
        {
          label: "Backend",
          items: ["Node.js", "Express", "APIs REST"],
        },
        {
          label: "Herramientas y Tech",
          items: [
            "Git",
            "GitHub",
            "GitLab",
            "Axios",
            "Auth JWT",
            "Zustand",
            "Zod",
            "Prisma ORM",
            "PostgreSQL",
          ],
        },
        {
          label: "Otros",
          items: [
            "Diseno responsive",
            "Integracion de APIs",
            "Debugging",
            "Colaboracion Agile",
          ],
        },
      ],
    },
    projects: {
      eyebrow: "04 / Trabajo Seleccionado",
      title: ["Proyectos", "Creados."],
      intro:
        "Un archivo vivo de algunos de mis proyectos. Seguire reemplazandolos con paginas de proyecto mas profundas mientras completo el portafolio.",
      github: "GitHub",
      demo: "Demo",
      items: [
        {
          status: "Build en vivo",
          description:
            "Este portafolio, construido con Next.js App Router, TypeScript y Tailwind CSS. Usa un sistema visual cafe-racer, paginas de proyecto enfocadas, una galeria, una pagina de contacto y un pequeno juego diario tipo Wordle.",
        },
        {
          status: "Build de hackathon",
          description:
            "Una app mobile-first de traduccion speech-to-speech creada en un hackathon de 48 horas, que permite comunicacion multilingue en tiempo real con latencia menor a 2 segundos. Combina una pipeline full-stack con OpenAI Whisper/GPT-4o, ElevenLabs, Prisma, PostgreSQL e interacciones fluidas con Framer Motion.",
        },
        {
          status: "Frontend para cliente",
          description:
            "Una SPA veterinaria pulida y de alto rendimiento creada para el negocio veterinario de mi papa. El proyecto se enfoca en una experiencia frontend cuidada con React 19, TypeScript, Tailwind CSS, GSAP, una galeria Bento personalizada, animaciones con Framer Motion, media lazy-loaded e intersection observers para buen rendimiento en todos los dispositivos.",
        },
      ],
    },
    experience: {
      eyebrow: "03 / Timeline",
      title: ["Experiencia", "Log."],
      intro:
        "Una vista compacta del trabajo, cursos y practica de producto detras de mi camino como desarrollador full-stack.",
      active: "Activo",
      past: "Pasado",
      expand: "Expandir experiencia",
      collapse: "Contraer experiencia",
      items: {
        brooklyn: {
          title: "BS Ciencias de la Computacion",
          subtitle: "Brooklyn College · GPA 3.5/4.0 · Dean's List",
          description:
            "Esperado mayo 2026. Cursos incluyen Web Applications, Multimedia Computing, Computer Architecture, Data Structures and Algorithms, Object Oriented Programming, Discrete Mathematics e Introduction to C++.",
          expected: "Esperado mayo 2026",
        },
        sports: {
          title: "Desarrollador Full Stack",
          subtitle: "Sports Excitement · Plataforma social deportiva",
          bullets: [
            "Cree y lance funcionalidades con Next.js y TypeScript, construyendo componentes UI responsive con Tailwind CSS y shadcn/ui",
            "Disene e integre APIs REST con Prisma ORM y PostgreSQL, trabajando en modelado de datos y comunicacion backend",
            "Implemente flujos seguros de autenticacion JWT y mejore el manejo de estado con Zustand para una arquitectura frontend escalable",
          ],
        },
        unadat: {
          title: "Pasantia de Software Engineer",
          subtitle: "Unadat · Sistema de gestion de tareas",
          bullets: [
            "Colabore con el equipo de desarrollo para mantener y mejorar el sistema de gestion de tareas usando HTML, CSS, JavaScript, PHP y SQL, asegurando funcionalidad consistente y resolviendo problemas del sistema.",
            "Implemente mejoras al sistema de seguimiento de tareas desde frontend y backend, optimizando flujos de asignacion y confiabilidad para usuarios finales.",
            "Contribui a la optimizacion del sistema depurando codigo y agregando nueva funcionalidad, fortaleciendo el rendimiento y extendiendo capacidades mediante practicas full-stack.",
          ],
        },
        deo: {
          title: "Pasantia de Web Developer",
          subtitle: "Deo Mwano Consultancy · Aplicacion de calendario",
          bullets: [
            "Contribui al desarrollo y lanzamiento de una aplicacion de calendario usando HTML, CSS, JavaScript y Ruby on Rails.",
            "Colabore con un equipo de desarrolladores usando Git y GitHub para control de versiones, reduciendo el tiempo de despliegue en 30% y mejorando la calidad del codigo con code reviews y pruebas unitarias.",
            "Realice debugging y troubleshooting, resolviendo 95% de los issues reportados en 48 horas y mejorando la confiabilidad general del sistema en 50%.",
          ],
        },
      },
    },
    gallery: {
      eyebrow: "05 / Log Visual",
      title: ["Galeria", "Fotos."],
      intro: "Un espacio visual para retratos, mi esposa, New York, mis gatos y mas!.",
      recent: "Historias Recientes",
      portraits: "Retratos",
      cats: "Mis Gatos",
    },
    contact: {
      eyebrow: "06 / Contacto",
      title: "Hablemos",
      description:
        "Tienes un rol, proyecto, colaboracion o pregunta? Envia un mensaje y llegara directo a mi inbox.",
      labels: {
        email: "Email",
        based: "Base",
        focus: "Enfoque",
      },
      focus: "Roles Full Stack Developer",
      form: {
        name: "Nombre",
        email: "Email",
        message: "Mensaje",
        send: "Enviar Mensaje",
        sending: "Enviando",
        required: "Completa tu nombre, email y mensaje.",
        loading: "Enviando...",
        sent: "Mensaje enviado. Te respondere pronto.",
        failed: "No se pudo enviar tu mensaje.",
        network: "Error de red. Intenta otra vez.",
      },
    },
    fun: {
      eyebrow: "07 / Reset Recruiter",
      title: ["Necesitas un", "Break?"],
      intro:
        "Revisar resumes se vuelve repetitivo. Toma un minuto y prueba el Wordle diario.",
      note:
        "La validacion del intento corre por una ruta del servidor, y la respuesta solo se revela despues del ultimo intento.",
      disclaimer: "El Wordle usa palabras solo en ingles.",
      wordle: {
        initial: "Adivina la palabra de cinco letras de hoy en seis intentos.",
        checking: "Revisando...",
        daily: "Wordle Diario",
        play: "Break de Juego",
        attempts: "intentos",
        next: "Siguiente palabra",
        input: "Intento de cinco letras",
        placeholder: "WORD",
        guess: "Intentar",
        keyboard: "Teclado de letras intentadas",
        notEnough: "Faltan letras",
        fiveLetters: "Ingresa exactamente cinco letras.",
        invalid: "Intento invalido",
        error: "Error de Wordle",
        couldNotCheck: "No se pudo revisar ese intento.",
        solved: "Resuelto",
        solvedMessage: "Bien. Resolviste la palabra de hoy.",
        gameOver: "Juego terminado",
        outOfGuesses: "Sin intentos. La palabra de hoy era",
        revealFailed: "Sin intentos. No se pudo revelar la palabra ahora.",
        checked: "Intento revisado",
        left: "intentos restantes.",
        serviceUnavailable: "Servicio no disponible",
        serviceMessage: "El servicio de Wordle no responde ahora.",
      },
    },
  },
} as const;

type Copy = (typeof copy)[Language];

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
  t: Copy;
} | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem(storageKey);

    if (savedLanguage === "en" || savedLanguage === "es") {
      window.queueMicrotask(() => setLanguageState(savedLanguage));
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === "es" ? "es-EC" : "en";
    window.localStorage.setItem(storageKey, language);
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage: setLanguageState,
      t: copy[language],
    }),
    [language],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}
