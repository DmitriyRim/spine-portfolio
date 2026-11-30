export type Language = 'ru' | 'en'

export interface Translation {
  meta: {
    home: string
    about: string
    notFound: string
  }
  brand: {
    name: string
    role: string
  }
  nav: {
    portfolio: string
    about: string
  }
  a11y: {
    skip: string
  }
  header: {
    emailLabel: string
    linkedinLabel: string
    languageLabel: string
    navigationLabel: string
  }
  home: {
    hero: {
      eyebrow: string
      titleLine1: string
      titleLine2: string
      description: string
      primaryAction: string
      secondaryAction: string
    }
    projects: {
      eyebrow: string
      title: string
      note: string
    }
    showroom: {
      eyebrow: string
      title: string
      description: string
      filtersLabel: string
      filters: {
        all: string
        idle: string
        move: string
        combat: string
        fx: string
      }
      artAlt: string
      caption: string
    }
    cta: {
      title: string
      description: string
      button: string
    }
  }
  about: {
    hero: {
      eyebrow: string
      title: string
      subtitle: string
      description: string
      action: string
    }
    skills: {
      eyebrow: string
      title: string
    }
    tools: {
      eyebrow: string
      title: string
    }
    experience: {
      eyebrow: string
      title: string
      note: string
    }
    process: {
      eyebrow: string
      title: string
    }
    contact: {
      eyebrow: string
      title: string
      description: string
    }
  }
  footer: {
    copyright: string
    tagline: string
    back: string
  }
  notFound: {
    eyebrow: string
    title: string
    description: string
    action: string
  }
}

export const translations: Record<Language, Translation> = {
  ru: {
    meta: {
      home: 'Имя Фамилия — Spine 2D Animator',
      about: 'Обо мне — Имя Фамилия',
      notFound: 'Страница не найдена — Имя Фамилия',
    },
    brand: {
      name: 'Имя Фамилия',
      role: 'Spine 2D Animator',
    },
    nav: {
      portfolio: 'Портфолио',
      about: 'Обо мне',
    },
    a11y: {
      skip: 'Перейти к содержимому',
    },
    header: {
      emailLabel: 'Написать на email',
      linkedinLabel: 'LinkedIn',
      languageLabel: 'Язык интерфейса',
      navigationLabel: 'Основная навигация',
    },
    home: {
      hero: {
        eyebrow: '2D-анимация персонажей · Разработка игр',
        titleLine1: 'Spine 2D',
        titleLine2: 'Animator',
        description:
          'Оживляю персонажей и игровые миры через выразительную, плавную и технически аккуратную анимацию.',
        primaryAction: 'Смотреть работы',
        secondaryAction: 'Обо мне',
      },
      projects: {
        eyebrow: 'Избранные проекты',
        title: 'Избранные работы',
        note: 'Больше проектов →',
      },
      showroom: {
        eyebrow: 'Библиотека движения',
        title: 'Витрина анимации',
        description:
          'Короткие циклы и механики, которые показывают диапазон навыков.',
        filtersLabel: 'Категории анимации',
        filters: {
          all: 'Все',
          idle: 'Idle',
          move: 'Move',
          combat: 'Combat',
          fx: 'FX',
        },
        artAlt: 'Оригинальная концепт-полоска персонажа лиса в разных позах',
        caption:
          'Ключевые позы и фазы движения персонажа.',
      },
      cta: {
        title: 'Создадим что-то живое?',
        description: 'Открыт(а) к интересным проектам и сотрудничеству.',
        button: 'Связаться',
      },
    },
    about: {
      hero: {
        eyebrow: 'Немного обо мне',
        title: 'Обо мне',
        subtitle: 'Spine 2D Animator',
        description:
          'Я 2D-аниматор, которому нравится придавать персонажам характер через движение. Специализируюсь на Spine-анимации для игр и интерактивных проектов — от выразительных циклов до боевых механик и эффектов.',
        action: 'Обсудить проект',
      },
      skills: {
        eyebrow: 'Что я делаю',
        title: 'Навыки',
      },
      tools: {
        eyebrow: 'Софт',
        title: 'Инструменты',
      },
      experience: {
        eyebrow: 'Карьерный путь',
        title: 'Опыт',
        note: 'Замените названия, даты и обязанности на подтверждённый опыт. Если коммерческого опыта нет — используйте блок «Selected collaborations» или «Personal projects».',
      },
      process: {
        eyebrow: 'Как я работаю',
        title: 'Процесс',
      },
      contact: {
        eyebrow: 'На связи',
        title: 'Будем на связи',
        description:
          'Для предложений о работе, сотрудничества и вопросов по проектам.',
      },
    },
    footer: {
      copyright: '© 2026 Имя Фамилия',
      tagline: 'Spine 2D Animator · Portfolio',
      back: '← Вернуться к работам',
    },
    notFound: {
      eyebrow: '404',
      title: 'Страница не найдена',
      description:
        'Похоже, такой страницы нет. Вернитесь к портфолио и продолжите знакомство с работами.',
      action: 'На главную',
    },
  },
  en: {
    meta: {
      home: 'Your Name — Spine 2D Animator',
      about: 'About — Your Name',
      notFound: 'Page not found — Your Name',
    },
    brand: {
      name: 'Your Name',
      role: 'Spine 2D Animator',
    },
    nav: {
      portfolio: 'Portfolio',
      about: 'About',
    },
    a11y: {
      skip: 'Skip to content',
    },
    header: {
      emailLabel: 'Send an email',
      linkedinLabel: 'LinkedIn',
      languageLabel: 'Interface language',
      navigationLabel: 'Main navigation',
    },
    home: {
      hero: {
        eyebrow: '2D character animation · Game development',
        titleLine1: 'Spine 2D',
        titleLine2: 'Animator',
        description:
          'I bring characters and game worlds to life through expressive, smooth, and technically precise animation.',
        primaryAction: 'View work',
        secondaryAction: 'About me',
      },
      projects: {
        eyebrow: 'Selected projects',
        title: 'Selected work',
        note: 'More projects →',
      },
      showroom: {
        eyebrow: 'Motion library',
        title: 'Animation Showroom',
        description:
          'Short loops and mechanics that demonstrate the range of my skills.',
        filtersLabel: 'Animation categories',
        filters: {
          all: 'All',
          idle: 'Idle',
          move: 'Move',
          combat: 'Combat',
          fx: 'FX',
        },
        artAlt: 'Original concept strip of a fox character in different poses',
        caption:
          'Key poses and movement phases from the character animation.',
      },
      cta: {
        title: 'Shall we create something alive?',
        description: 'Open to interesting projects and collaborations.',
        button: 'Get in touch',
      },
    },
    about: {
      hero: {
        eyebrow: 'A little about me',
        title: 'About Me',
        subtitle: 'Spine 2D Animator',
        description:
          'I am a 2D animator who loves giving characters personality through movement. I specialize in Spine animation for games and interactive projects — from expressive loops to combat mechanics and effects.',
        action: 'Discuss a project',
      },
      skills: {
        eyebrow: 'What I do',
        title: 'Skills',
      },
      tools: {
        eyebrow: 'Software',
        title: 'Tools',
      },
      experience: {
        eyebrow: 'Career path',
        title: 'Experience',
        note: 'Replace the titles, dates, and responsibilities with verified experience. If you do not have commercial experience yet, use a “Selected collaborations” or “Personal projects” block.',
      },
      process: {
        eyebrow: 'How I work',
        title: 'Process',
      },
      contact: {
        eyebrow: "Let's connect",
        title: 'Stay in touch',
        description:
          'For job opportunities, collaborations, and questions about projects.',
      },
    },
    footer: {
      copyright: '© 2026 Your Name',
      tagline: 'Spine 2D Animator · Portfolio',
      back: '← Back to works',
    },
    notFound: {
      eyebrow: '404',
      title: 'Page not found',
      description:
        'It looks like this page does not exist. Head back to the portfolio and keep exploring the work.',
      action: 'Go to homepage',
    },
  },
}
