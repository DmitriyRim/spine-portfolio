import type { MediaCategory } from "../data/media";

export type Language = "ru" | "en";

export interface Translation {
  meta: {
    description: string;
    home: string;
    about: string;
    notFound: string;
  };
  brand: {
    name: string;
    role: string;
  };
  nav: {
    portfolio: string;
    about: string;
  };
  a11y: {
    skip: string;
    videoError: string;
    retry: string;
  };
  header: {
    emailLabel: string;
    linkedinLabel: string;
    languageLabel: string;
    navigationLabel: string;
  };
  home: {
    hero: {
      eyebrow: string;
      titleLine1: string;
      titleLine2: string;
      description: string;
      primaryAction: string;
      secondaryAction: string;
    };
    projects: {
      eyebrow: string;
      title: string;
      note: string;
    };
    showroom: {
      eyebrow: string;
      title: string;
      description: string;
      filtersLabel: string;
      filters: {
        all: string;
        idle: string;
        move: string;
        combat: string;
        fx: string;
      };
      artAlt: string;
      caption: string;
    };
    selectedWorks: {
      eyebrow: string;
      title: string;
      description: string;
      viewAll: string;
      videoUnsupported: string;
      play: string;
      close: string;
      previous: string;
      next: string;
      categories: Record<MediaCategory, string>;
    };
    animationShowroom: {
      eyebrow: string;
      title: string;
      description: string;
      filtersLabel: string;
      filters: { all: string } & Record<MediaCategory, string>;
      playLabel: string;
      previousLabel: string;
      nextLabel: string;
      videoUnsupported: string;
    };
    cta: {
      eyebrow: string;
      title: string;
      description: string;
      button: string;
    };
  };
  about: {
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
      description: string;
      action: string;
    };
    skills: {
      eyebrow: string;
      title: string;
      categories: {
        id: "animation" | "graphics" | "engines" | "production" | "ai";
        title: string;
        items: string[];
        note?: string;
      }[];
    };
    competencies: {
      eyebrow: string;
      title: string;
      items: Record<
        | "team"
        | "workload"
        | "mentoring"
        | "production"
        | "pipeline"
        | "communication"
        | "coordination"
        | "quality",
        string
      >;
      languagesTitle: string;
      languages: {
        name: string;
        level: string;
      }[];
    };
    tools: {
      eyebrow: string;
      title: string;
    };
    experience: {
      eyebrow: string;
      title: string;

      company: string;
      companyPeriod: string;
      companyNote: string;

      positions: {
        id: string;
        title: string;
        period: string;
        responsibilities: string[];
        workload?: string;
      }[];

      resultsTitle: string;
      results: string[];

      projectsTitle: string;
      projects: string[];
    };
    recommendation: {
      eyebrow: string;
      title: string;
      company: string;
      location: string;
      period: string;
      quote: string;
      paragraphs: string[];
      resultsTitle: string;
      results: string[];
      closing: string;
      highlights: {
        value: string;
        label: string;
      }[];
      signatureName: string;
      signatureRole: string;
      action: string;
      fileNote: string;
    };
    process: {
      eyebrow: string;
      title: string;
    };
    contact: {
      eyebrow: string;
      title: string;
      description: string;
    };
  };
  footer: {
    copyright: string;
    tagline: string;
    back: string;
    navigationTitle: string;
    contactTitle: string;
  };
  notFound: {
    eyebrow: string;
    title: string;
    description: string;
    action: string;
  };
}

export const translations: Record<Language, Translation> = {
  ru: {
    meta: {
      description:
        "Портфолио Наталии Крайновой — игровая анимация в Spine 2D, анимация интерфейсов и визуальные эффекты.",
      home: "Наталия Крайнова — Spine 2D Animator",
      about: "Обо мне — Наталия Крайнова",
      notFound: "Страница не найдена — Наталия Крайнова",
    },
    brand: {
      name: "Наталия Крайнова",
      role: "Spine 2D Animator",
    },
    nav: {
      portfolio: "Портфолио",
      about: "Обо мне",
    },
    a11y: {
      skip: "Перейти к содержимому",
      videoError: "Не удалось загрузить видео.",
      retry: "Повторить",
    },
    header: {
      emailLabel: "Написать на email",
      linkedinLabel: "LinkedIn",
      languageLabel: "Язык интерфейса",
      navigationLabel: "Основная навигация",
    },
    home: {
      hero: {
        eyebrow: "SENIOR 2D SPINE ANIMATOR / ANIMATION TEAM LEAD",
        titleLine1: "Наталия",
        titleLine2: "Крайнова",
        description:
          "Оживляю персонажей и игровые миры через выразительную, плавную и технически аккуратную анимацию.",
        primaryAction: "Смотреть работы",
        secondaryAction: "Обо мне",
      },
      projects: {
        eyebrow: "Избранные проекты",
        title: "Избранные работы",
        note: "Больше проектов →",
      },
      showroom: {
        eyebrow: "Библиотека движения",
        title: "Витрина анимации",
        description:
          "Короткие циклы и механики, которые показывают диапазон навыков.",
        filtersLabel: "Категории анимации",
        filters: {
          all: "Все",
          idle: "Idle",
          move: "Move",
          combat: "Combat",
          fx: "FX",
        },
        artAlt: "Оригинальная концепт-полоска персонажа лиса в разных позах",
        caption: "Ключевые позы и фазы движения персонажа.",
      },
      selectedWorks: {
        eyebrow: "МОЁ ПОРТФОЛИО",
        title: "Избранные работы",
        description: "Подборка моих любимых проектов",
        viewAll: "Все проекты",
        videoUnsupported: "Ваш браузер не поддерживает видео.",
        play: "Воспроизвести",
        close: "Закрыть видео",
        previous: "Предыдущее видео",
        next: "Следующее видео",
        categories: {
          environment: "Окружение",
          objects: "Объекты",
          gameplay: "Игровые механики",
          events: "События",
          character: "Персонаж",
          ui: "UI и эффекты",
          icons: "Иконки",
          meta: "Мета",
        },
      },
      animationShowroom: {
        eyebrow: "ГАЛЕРЕЯ ДВИЖЕНИЯ",
        title: "Витрина анимации",
        description: "Посмотрите мои анимационные работы в действии",
        filtersLabel: "Фильтр анимаций по категории",
        filters: {
          all: "Все",
          environment: "Окружение",
          objects: "Объекты",
          gameplay: "Игровые механики",
          events: "События",
          character: "Персонаж",
          ui: "Интерфейс",
          icons: "Иконки",
          meta: "Мета",
        },
        playLabel: "Воспроизвести анимацию",
        previousLabel: "Предыдущая анимация",
        nextLabel: "Следующая анимация",
        videoUnsupported: "Ваш браузер не поддерживает воспроизведение видео.",
      },
      cta: {
        title: "Создадим что-то живое?",
        description: "Открыт(а) к интересным проектам и сотрудничеству.",
        button: "Связаться",
        eyebrow: "СОТРУДНИЧЕСТВО И НОВЫЕ ПРОЕКТЫ",
      },
    },
    about: {
      hero: {
        eyebrow: "Немного обо мне",
        title: "Наталия Крайнова",
        subtitle: "SENIOR 2D SPINE ANIMATOR / ANIMATION TEAM LEAD",
        description:
          "Senior 2D Spine Animator с коммерческим опытом с 2022 года. Опыт управления командой GUI-аниматоров, организации производственных процессов и разработки анимационных пайплайнов. Руководство командой из 5 специалистов, координация производства на 3 проектах одновременно.\nПрактический опыт создания анимаций, технической подготовки и контроля качества игровых ассетов. Прямое взаимодействие с программистами и смежными отделами.",
        action: "Обсудить проект",
      },
      skills: {
        eyebrow: "Техническая экспертиза",
        title: "Технические навыки",

        categories: [
          {
            id: "animation",
            title: "Анимация",
            items: [
              "Spine",
              "2D Animation",
              "GUI Animation",
              "Character Animation",
              "VFX",
            ],
          },
          {
            id: "graphics",
            title: "Графика и Motion Design",
            items: ["Adobe Photoshop", "Adobe After Effects"],
          },
          {
            id: "engines",
            title: "Игровые движки",
            items: ["Cocos"],
            note: "Технические особенности и ограничения движка.",
          },
          {
            id: "production",
            title: "Управление производством",
            items: [
              "Jira",
              "Pipeline Development",
              "Task Management",
              "Production Planning",
              "Quality Control",
            ],
          },
          {
            id: "ai",
            title: "AI-инструменты",
            items: [
              "ChatGPT",
              "OpenAI Codex",
              "Google Gemini",
              "Nano Banana",
              "И другие",
            ],
          },
        ],
      },
      competencies: {
        eyebrow: "Управление и коммуникация",
        title: "Управленческие компетенции",

        items: {
          team: "Руководство командой",
          workload: "Управление рабочей нагрузкой",
          mentoring: "Наставничество",
          production: "Управление производством",
          pipeline: "Разработка производственных пайплайнов",
          communication: "Межфункциональная коммуникация",
          coordination: "Техническая координация",
          quality: "Контроль качества",
        },

        languagesTitle: "Языки",

        languages: [
          {
            name: "Русский",
            level: "Родной",
          },
        ],
      },

      tools: {
        eyebrow: "Софт",
        title: "Инструменты",
      },
      experience: {
        eyebrow: "Карьерный путь",
        title: "Опыт",

        company: "Green Pixel Studio / Moon Active",
        companyPeriod: "2022 — настоящее время",
        companyNote:
          "Разработка в составе Green Pixel Studio, последующий переход команды под руководство Moon Active.",

        positions: [
          {
            id: "gui-team-lead",
            title: "GUI Animation Team Lead",
            period: "Декабрь 2025 — настоящее время",

            responsibilities: [
              "Руководство командой из 5 аниматоров.",
              "Распределение задач и управление рабочей нагрузкой.",
              "Планирование производства и оценка сроков выполнения.",
              "Разработка и оптимизация производственных пайплайнов.",
              "Контроль качества анимации, проведение ревью.",
              "Наставничество и развитие сотрудников.",
              "Управление рабочими областями и производственными процессами.",
              "Координация работы со смежными отделами.",
              "Участие в проектных митингах и развитии проектов.",
              "Прямое взаимодействие с программистами.",
              "Согласование технической реализации анимаций.",
              "Отслеживание и выявление багов до передачи проекта.",
            ],

            workload: "До 3 параллельных проектов",
          },

          {
            id: "spine-animator",
            title: "2D Spine Animator",
            period: "2022 — декабрь 2025",

            responsibilities: [
              "Анимация персонажей и игровых объектов.",
              "Создание VFX-анимаций.",
              "Разработка нарративных анимаций.",
              "Анимация игровых механик.",
              "Оптимизация Spine-анимаций.",
              "Техническая подготовка анимационных ассетов.",
              "Работа с техническими особенностями и ограничениями игрового движка Cocos.",
            ],
          },
        ],

        resultsTitle: "Ключевые результаты",

        results: [
          "Сокращение количества итераций при проверке и согласовании анимаций.",
          "Увеличение производственной нагрузки команды.",
          "Выполнение производственных дедлайнов с опережением графика.",
          "Повышение точности прогнозирования сроков производства.",
          "Оптимизация организации производственных процессов.",
        ],

        projectsTitle: "Проекты",

        projects: ["Merge Hotel Empire", "Merge Adventure"],
      },
      recommendation: {
        eyebrow: "Рекомендация",
        title: "Рекомендательное письмо",
        company: "GreenPixel Ltd",
        location: "Пафос, Кипр",
        period: "Июнь 2022 — декабрь 2026",
        quote:
          "Наталия зарекомендовала себя как высококвалифицированный, ответственный и разносторонний специалист в области игровой анимации, обладающий сильными профессиональными, управленческими и организационными навыками.",
        paragraphs: [
          "Наталия успешно совмещает непосредственную работу над анимацией с функциями Lead Animator, Animator Manager и Production Coordinator. В её зону ответственности входит управление командой из пяти аниматоров, распределение задач, контроль сроков и качества выполнения, проведение ревью, профессиональное развитие специалистов и обеспечение единого уровня качества визуальных материалов.",
          "Помимо работы с командой, Наталия принимает активное участие в организации производственного процесса: координирует взаимодействие между дизайном, артом, анимацией и разработкой, систематизирует работу в Jira, контролирует подготовку проектов к публикации и обеспечивает порядок хранения производственных материалов.",
          "Особенно хочется отметить её инициативность и способность находить эффективные решения. Наталия активно внедряет современные технологии и AI-инструменты в производственные процессы, включая Adobe Firefly, Stable Diffusion и Midjourney.",
          "Наталию отличает вдумчивый подход к задачам. Она не ограничивается выполнением поставленных требований, а стремится глубоко разобраться в сути задачи, найти оптимальное решение и добиться качественного результата. Умеет работать в высоком темпе, сохранять внимание к деталям и эффективно организовывать работу как собственную, так и всей команды.",
        ],
        resultsTitle: "Результатами её работы стали:",
        results: [
          "Сокращение объёма ручной работы примерно на 30%.",
          "Сокращение количества итераций на этапе препродакшна примерно на 70%.",
          "Существенное ускорение подготовки ассетов и VFX.",
          "Ускорение производственного цикла примерно на 30–50%.",
          "Повышение стабильности качества и предсказуемости сроков производства.",
          "Оптимизация нагрузки на команду и снижение операционных рисков.",
        ],
        closing:
          "С уверенностью рекомендую Наталию на позиции Lead 2D Animator / Animation Team Lead. Уверена, что её опыт, компетенции и личные качества станут значительным преимуществом для любой команды, занимающейся разработкой игр.",
        highlights: [
          { value: "−30%", label: "ручной работы" },
          { value: "−70%", label: "итераций на препродакшне" },
          { value: "+30–50%", label: "скорость производства" },
        ],
        signatureName: "Нестеренко Екатерина",
        signatureRole: "Арт-директор GreenPixel Ltd",
        action: "Открыть письмо",
        fileNote: "PDF · 343 КБ",
      },
      process: {
        eyebrow: "Как я работаю",
        title: "Процесс",
      },
      contact: {
        eyebrow: "На связи",
        title: "Будем на связи",
        description:
          "Для предложений о работе, сотрудничества и вопросов по проектам.",
      },
    },
    footer: {
      copyright: "© 2026 Наталия Крайнова",
      tagline: "Spine 2D Animator · Portfolio",
      back: "Вернуться к работам",
      navigationTitle: "Навигация",
      contactTitle: "Контакты",
    },
    notFound: {
      eyebrow: "404",
      title: "Страница не найдена",
      description:
        "Похоже, такой страницы нет. Вернитесь к портфолио и продолжите знакомство с работами.",
      action: "На главную",
    },
  },
  en: {
    meta: {
      description:
        "Natalia Krainova’s portfolio of Spine 2D game animation, UI animation and visual effects.",
      home: "Natalia Krainova — Spine 2D Animator",
      about: "About — Natalia Krainova",
      notFound: "Page not found — Natalia Krainova",
    },
    brand: {
      name: "Natalia Krainova",
      role: "Spine 2D Animator",
    },
    nav: {
      portfolio: "Portfolio",
      about: "About",
    },
    a11y: {
      skip: "Skip to content",
      videoError: "Video could not be loaded.",
      retry: "Try again",
    },
    header: {
      emailLabel: "Send an email",
      linkedinLabel: "LinkedIn",
      languageLabel: "Interface language",
      navigationLabel: "Main navigation",
    },
    home: {
      hero: {
        eyebrow: "SENIOR 2D SPINE ANIMATOR / ANIMATION TEAM LEAD",
        titleLine1: "Natalia",
        titleLine2: "Krainova",
        description:
          "I bring characters and game worlds to life through expressive, smooth, and technically precise animation.",
        primaryAction: "View work",
        secondaryAction: "About me",
      },
      projects: {
        eyebrow: "Selected projects",
        title: "Selected work",
        note: "More projects →",
      },
      showroom: {
        eyebrow: "Motion library",
        title: "Animation Showroom",
        description:
          "Short loops and mechanics that demonstrate the range of my skills.",
        filtersLabel: "Animation categories",
        filters: {
          all: "All",
          idle: "Idle",
          move: "Move",
          combat: "Combat",
          fx: "FX",
        },
        artAlt: "Original concept strip of a fox character in different poses",
        caption: "Key poses and movement phases from the character animation.",
      },
      selectedWorks: {
        eyebrow: "MY PORTFOLIO",
        title: "Selected Works",
        description: "A selection of my favorite projects",
        viewAll: "View all projects",
        videoUnsupported: "Your browser does not support video.",
        play: "Play video",
        close: "Close video",
        previous: "Previous video",
        next: "Next video",
        categories: {
          environment: "Environment",
          objects: "Objects",
          gameplay: "Gameplay",
          events: "Events",
          character: "Character",
          ui: "UI & special",
          icons: "Icons",
          meta: "Meta",
        },
      },
      animationShowroom: {
        eyebrow: "MOTION GALLERY",
        title: "Animation Showroom",
        description: "Explore my animation work in action",
        filtersLabel: "Filter animations by category",
        filters: {
          all: "All",
          environment: "Environment",
          objects: "Objects",
          gameplay: "Gameplay",
          events: "Events",
          character: "Character",
          ui: "User interface",
          icons: "Icons",
          meta: "Meta",
        },
        playLabel: "Play animation",
        previousLabel: "Previous animation",
        nextLabel: "Next animation",
        videoUnsupported: "Your browser does not support video playback.",
      },
      cta: {
        title: "Shall we create something alive?",
        description: "Open to interesting projects and collaborations.",
        button: "Get in touch",
        eyebrow: "LET'S COLLABORATE",
      },
    },
    about: {
      hero: {
        eyebrow: "A little about me",
        title: "Natalia Krainova",
        subtitle: "SENIOR 2D SPINE ANIMATOR / ANIMATION TEAM LEAD",
        description:
          "Senior 2D Spine Animator with commercial experience since 2022. Experience in managing a team of GUI animators, organizing production processes, and developing animation pipelines. Leadership of a team of 5 specialists, coordination of production for 3 projects simultaneously.\nPractical experience in creating animations, technical preparation, and quality control of game assets. Direct interaction with programmers and related departments.",
        action: "Discuss a project",
      },
      skills: {
        eyebrow: "Technical Expertise",
        title: "Technical Skills",

        categories: [
          {
            id: "animation",
            title: "Animation",
            items: [
              "Spine",
              "2D Animation",
              "GUI Animation",
              "Character Animation",
              "VFX",
            ],
          },
          {
            id: "graphics",
            title: "Graphics & Motion Design",
            items: ["Adobe Photoshop", "Adobe After Effects"],
          },
          {
            id: "engines",
            title: "Game Engines",
            items: ["Cocos"],
            note: "Understanding of engine-specific features and technical limitations.",
          },
          {
            id: "production",
            title: "Production Management",
            items: [
              "Jira",
              "Pipeline Development",
              "Task Management",
              "Production Planning",
              "Quality Control",
            ],
          },
          {
            id: "ai",
            title: "AI Tools",
            items: [
              "ChatGPT",
              "OpenAI Codex",
              "Google Gemini",
              "Nano Banana",
              "And others",
            ],
          },
        ],
      },
      competencies: {
        eyebrow: "Leadership & Collaboration",
        title: "Management Competencies",

        items: {
          team: "Team Leadership",
          workload: "Workload Management",
          mentoring: "Mentoring",
          production: "Production Management",
          pipeline: "Pipeline Development",
          communication: "Cross-functional Communication",
          coordination: "Technical Coordination",
          quality: "Quality Assurance",
        },
        languagesTitle: "Languages",
        languages: [
          {
            name: "Russian",
            level: "Native",
          },
        ],
      },
      tools: {
        eyebrow: "Software",
        title: "Tools",
      },
      experience: {
        eyebrow: "Career path",
        title: "Experience",

        company: "Green Pixel Studio / Moon Active",
        companyPeriod: "2022 — Present",
        companyNote:
          "Worked as part of Green Pixel Studio, with the team later transitioning under Moon Active leadership.",

        positions: [
          {
            id: "gui-team-lead",
            title: "GUI Animation Team Lead",
            period: "December 2025 — Present",

            responsibilities: [
              "Leading a team of 5 animators.",
              "Task allocation and workload management.",
              "Production planning and delivery estimation.",
              "Development and optimization of production pipelines.",
              "Animation quality control and reviews.",
              "Mentoring and employee development.",
              "Managing workspaces and production workflows.",
              "Coordination with related departments.",
              "Participation in project meetings and project development.",
              "Direct collaboration with programmers.",
              "Alignment of technical animation implementation.",
              "Tracking and identifying bugs before project handoff.",
            ],

            workload: "Up to 3 concurrent projects",
          },

          {
            id: "spine-animator",
            title: "2D Spine Animator",
            period: "2022 — December 2025",

            responsibilities: [
              "Character and game object animation.",
              "Creation of VFX animations.",
              "Development of narrative animations.",
              "Animation of gameplay mechanics.",
              "Optimization of Spine animations.",
              "Technical preparation of animation assets.",
              "Working with technical features and limitations of the Cocos game engine.",
            ],
          },
        ],

        resultsTitle: "Key Achievements",

        results: [
          "Reduced the number of animation review and approval iterations.",
          "Increased the team’s production capacity.",
          "Completed production tasks ahead of schedule.",
          "Improved production timeline estimation accuracy.",
          "Optimized production workflows.",
        ],

        projectsTitle: "Projects",

        projects: ["Merge Hotel Empire", "Merge Adventure"],
      },
      recommendation: {
        eyebrow: "Recommendation",
        title: "Recommendation Letter",
        company: "GreenPixel Ltd",
        location: "Paphos, Cyprus",
        period: "June 2022 — December 2026",
        quote:
          "Natalia has proven to be a highly qualified, responsible, and versatile specialist in game animation, with strong professional, managerial, and organizational skills.",
        paragraphs: [
          "Natalia successfully combines hands-on animation work with the roles of Lead Animator, Animator Manager, and Production Coordinator. Her responsibilities include managing a team of five animators, distributing tasks, monitoring deadlines and quality, conducting reviews, supporting professional development, and ensuring a consistent level of quality across visual materials.",
          "Beyond team management, Natalia actively contributes to organizing the production process: she coordinates communication between design, art, animation, and development, structures work in Jira, oversees project preparation for release, and maintains order in production files.",
          "Her initiative and ability to find effective solutions deserve special mention. Natalia actively introduces modern technologies and AI tools into production workflows, including Adobe Firefly, Stable Diffusion, and Midjourney.",
          "Natalia stands out for her thoughtful approach to tasks. She does not stop at meeting the stated requirements; she strives to understand the essence of the task, find the optimal solution, and achieve a high-quality result. She can work at a fast pace, maintain attention to detail, and effectively organize both her own work and that of the entire team.",
        ],
        resultsTitle: "Her work has delivered the following results:",
        results: [
          "Around 30% reduction in manual work.",
          "Around 70% reduction in preproduction iterations.",
          "Significant acceleration of asset and VFX preparation.",
          "Around 30–50% faster production cycle.",
          "More consistent quality and more predictable production timelines.",
          "Better team workload balance and reduced operational risks.",
        ],
        closing:
          "I confidently recommend Natalia for the position of Lead 2D Animator / Animation Team Lead. I am certain that her experience, competencies, and personal qualities will be a significant advantage for any game development team.",
        highlights: [
          { value: "−30%", label: "manual work" },
          { value: "−70%", label: "preproduction iterations" },
          { value: "+30–50%", label: "production speed" },
        ],
        signatureName: "Ekaterina Nesterenko",
        signatureRole: "Art Director, GreenPixel Ltd",
        action: "Open the letter",
        fileNote: "PDF · 343 KB",
      },
      process: {
        eyebrow: "How I work",
        title: "Process",
      },
      contact: {
        eyebrow: "Let's connect",
        title: "Stay in touch",
        description:
          "For job opportunities, collaborations, and questions about projects.",
      },
    },
    footer: {
      copyright: "© 2026 Natalia Krainova",
      tagline: "Spine 2D Animator · Portfolio",
      back: "Back to works",
      navigationTitle: "Explore",
      contactTitle: "Connect",
    },
    notFound: {
      eyebrow: "404",
      title: "Page not found",
      description:
        "It looks like this page does not exist. Head back to the portfolio and keep exploring the work.",
      action: "Go to homepage",
    },
  },
};
