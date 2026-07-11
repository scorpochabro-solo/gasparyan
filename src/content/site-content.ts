export type SectionHref = `#${string}`;
export type ExternalHref = `https://${string}`;
export type ContentHref = SectionHref | ExternalHref;

export const doctorPortraitSrc = `${import.meta.env.BASE_URL}images/david-gasparyan.webp`;

export interface ContentLink {
  readonly label: string;
  readonly href: ContentHref;
  readonly ariaLabel?: string;
}

export interface NavItem extends ContentLink {
  readonly href: SectionHref;
}

export interface PatientNeed {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly link: ContentLink;
}

export interface ServiceItem {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly whenRelevant: string;
  readonly process: string;
  readonly nextStep: string;
  readonly link: ContentLink;
}

export interface ApproachItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export interface JourneyStep {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export interface ContactLink extends ContentLink {
  readonly id: string;
}

export interface SiteContent {
  readonly doctor: {
    readonly fullName: string;
    readonly shortName: string;
    readonly specialties: readonly string[];
    readonly city: string;
  };
  readonly nav: readonly NavItem[];
  readonly hero: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly primaryCta: ContentLink;
    readonly secondaryCta: ContentLink;
    readonly trustPoints: readonly string[];
  };
  readonly patientNeeds: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly PatientNeed[];
  };
  readonly services: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly ServiceItem[];
  };
  readonly approach: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly ApproachItem[];
  };
  readonly journey: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly steps: readonly JourneyStep[];
  };
  readonly faq: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly FaqItem[];
  };
  readonly contacts: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly clinic: {
      readonly name: string;
      readonly city: string;
      readonly address: string;
    };
    readonly booking: ContactLink;
    readonly messengers: readonly ContactLink[];
    readonly socials: readonly ContactLink[];
    readonly socialNotice: string;
  };
  readonly medicalDisclaimer: string;
}

const links = {
  proDoctorov: "https://prodoctorov.ru/nnovgorod/vrach/359061-gasparyan/",
  telegramContact: "https://t.me/MD_Gasparyan",
  telegramChannel: "https://t.me/doctor_gasparyan",
  vk: "https://vk.com/davidgasparyan_onkolog",
  instagram: "https://instagram.com/doctor_gasparyan",
} as const satisfies Record<string, ExternalHref>;

export const siteContent = {
  doctor: {
    fullName: "Давид Суренович Гаспарян",
    shortName: "Давид Гаспарян",
    specialties: ["онколог", "онколог-дерматолог", "хирург"],
    city: "Нижний Новгород",
  },

  nav: [
    { label: "О враче", href: "#doctor" },
    { label: "Направления", href: "#services" },
    { label: "Как проходит приём", href: "#journey" },
    { label: "Вопросы", href: "#faq" },
  ],

  hero: {
    eyebrow: "Онколог · онколог-дерматолог · хирург",
    title: "Внимательная диагностика и продуманная тактика лечения кожи",
    description:
      "Давид Суренович Гаспарян принимает в Нижнем Новгороде. На консультации врач оценивает новообразование, объясняет возможные варианты и помогает выбрать тактику после очного осмотра.",
    primaryCta: {
      label: "Записаться на консультацию",
      href: links.proDoctorov,
      ariaLabel: "Записаться к Давиду Суреновичу Гаспаряну на ПроДокторов",
    },
    secondaryCta: {
      label: "Выбрать направление",
      href: "#patient-needs",
    },
    trustPoints: [
      "Выбор метода после консультации",
      "Дерматоскопия по показаниям",
      "Понятные рекомендации по дальнейшим действиям",
    ],
  },

  patientNeeds: {
    eyebrow: "С чего начать",
    title: "Выберите вопрос, который беспокоит сейчас",
    description:
      "Необязательно заранее знать название процедуры. Начните с ситуации, а подходящий следующий шаг врач определит после осмотра.",
    items: [
      {
        id: "changing-lesion",
        title: "Изменилась родинка или другое образование",
        description:
          "Если изменились форма, цвет или размер, появилась травматизация, кровоточивость либо новый дискомфорт, стоит запланировать очный осмотр.",
        link: { label: "Узнать о диагностике", href: "#services" },
      },
      {
        id: "removal",
        title: "Хочу безопасно удалить образование",
        description:
          "Перед удалением важно определить характер образования и понять, какой метод подходит в конкретной ситуации.",
        link: { label: "Посмотреть варианты", href: "#services" },
      },
      {
        id: "surgical-treatment",
        title: "Нужно хирургическое удаление",
        description:
          "Хирургический метод может рассматриваться для образований, которые важно удалить с сохранением материала для исследования.",
        link: { label: "О хирургическом методе", href: "#services" },
      },
      {
        id: "scar",
        title: "Беспокоит заметный или келоидный рубец",
        description:
          "На консультации можно оценить состояние рубца, обсудить доступные подходы и реалистичные ожидания от лечения.",
        link: { label: "О лечении рубцов", href: "#services" },
      },
      {
        id: "dermatoscopy",
        title: "Нужна дерматоскопия",
        description:
          "Исследование помогает врачу подробнее оценить структуру кожного образования и определить дальнейшую тактику.",
        link: { label: "Как проходит исследование", href: "#services" },
      },
      {
        id: "second-opinion",
        title: "Хочу получить второе мнение",
        description:
          "Возьмите имеющиеся заключения и результаты исследований — врач сопоставит их с данными очного осмотра.",
        link: { label: "Запланировать консультацию", href: "#contacts" },
      },
    ],
  },

  services: {
    eyebrow: "Направления работы",
    title: "От первичной оценки до выбранной тактики",
    description:
      "Объём диагностики и способ лечения определяются индивидуально. Окончательное решение принимается после консультации и оценки показаний.",
    items: [
      {
        id: "consultation",
        title: "Консультация онколога-дерматолога и хирурга",
        summary:
          "Очный осмотр, обсуждение жалоб и имеющихся медицинских документов.",
        whenRelevant:
          "При появлении нового образования, изменении уже существующего или необходимости обсудить удаление.",
        process:
          "Врач уточняет историю изменений, проводит осмотр и при необходимости рекомендует дополнительную диагностику.",
        nextStep:
          "После консультации вы получите понятный план дальнейших действий.",
        link: { label: "Записаться на консультацию", href: "#contacts" },
      },
      {
        id: "dermatoscopy",
        title: "Дерматоскопия",
        summary:
          "Неинвазивная оценка кожного образования с помощью оптического увеличения.",
        whenRelevant:
          "Когда врачу важно подробнее изучить структуру образования перед наблюдением, удалением или другим решением.",
        process:
          "Исследование проводится во время очного приёма и интерпретируется вместе с клинической картиной.",
        nextStep:
          "По результатам врач обсуждает наблюдение, дополнительное исследование или лечение.",
        link: { label: "Обсудить исследование", href: "#contacts" },
      },
      {
        id: "laser-removal",
        title: "Лазерное удаление новообразований",
        summary:
          "Метод удаления отдельных поверхностных доброкачественных образований кожи.",
        whenRelevant:
          "Возможность лазерного удаления рассматривается только после осмотра и исключения ситуаций, требующих другого подхода.",
        process:
          "Врач объясняет ход процедуры, особенности обезболивания и правила ухода с учётом выбранной тактики.",
        nextStep:
          "Сначала запишитесь на консультацию, чтобы подтвердить показания к методу.",
        link: { label: "Записаться на осмотр", href: "#contacts" },
      },
      {
        id: "surgical-excision",
        title: "Хирургическое иссечение",
        summary:
          "Удаление образования хирургическим способом с закрытием послеоперационной раны.",
        whenRelevant:
          "Метод может быть выбран, когда важно удалить образование целиком и сохранить материал для исследования.",
        process:
          "Объём вмешательства, обезболивание и последующее наблюдение обсуждаются до процедуры.",
        nextStep:
          "После осмотра врач объяснит, подходит ли хирургическая тактика и какая подготовка потребуется.",
        link: { label: "Обсудить удаление", href: "#contacts" },
      },
      {
        id: "histology",
        title: "Гистологическое исследование",
        summary:
          "Лабораторное исследование удалённого материала для уточнения его строения.",
        whenRelevant:
          "Необходимость исследования определяется врачом с учётом вида образования и выбранного метода удаления.",
        process:
          "Сохранённый материал направляется в лабораторию, а результат оценивается в медицинском контексте.",
        nextStep:
          "Врач разъяснит результат и при необходимости предложит дальнейшие действия.",
        link: { label: "Задать вопрос врачу", href: "#contacts" },
      },
      {
        id: "scar-treatment",
        title: "Лечение рубцов и келоидов",
        summary:
          "Оценка зрелости, структуры и расположения рубца с подбором индивидуального плана.",
        whenRelevant:
          "Если рубец растёт, причиняет дискомфорт, ограничивает движение или заметно беспокоит эстетически.",
        process:
          "На приёме врач оценивает рубец, уточняет историю его появления и обсуждает возможные методы коррекции.",
        nextStep:
          "Начните с консультации: результат и сроки зависят от особенностей конкретного рубца.",
        link: { label: "Записаться на оценку рубца", href: "#contacts" },
      },
    ],
  },

  approach: {
    eyebrow: "Подход к лечению",
    title: "Сначала разобраться, затем действовать",
    description:
      "Задача консультации — не просто выбрать процедуру, а принять обоснованное и понятное пациенту решение.",
    items: [
      {
        id: "diagnosis-first",
        title: "Диагностика перед удалением",
        description:
          "Любое решение начинается с очной оценки образования и уточнения медицинской истории.",
      },
      {
        id: "individual-method",
        title: "Метод по показаниям",
        description:
          "Лазерная и хирургическая тактики решают разные задачи; подход выбирается для конкретной ситуации.",
      },
      {
        id: "clear-explanation",
        title: "Понятное объяснение",
        description:
          "До процедуры обсуждаются её цель, ограничения, возможные альтернативы и особенности восстановления.",
      },
      {
        id: "oncological-attention",
        title: "Онкологическая настороженность",
        description:
          "При оценке образования учитывается не только эстетический запрос, но и медицинская безопасность выбранной тактики.",
      },
      {
        id: "aesthetic-attention",
        title: "Внимание к эстетике",
        description:
          "Расположение образования и особенности кожи учитываются при планировании вмешательства, без обещаний одинакового результата для всех.",
      },
      {
        id: "aftercare",
        title: "Рекомендации после процедуры",
        description:
          "Пациент получает инструкции по уходу и ориентиры, когда требуется повторный контакт с врачом.",
      },
    ],
  },

  journey: {
    eyebrow: "Путь пациента",
    title: "Что происходит от записи до восстановления",
    description:
      "Последовательность может меняться в зависимости от задачи, но ключевые решения всегда принимаются после медицинской оценки.",
    steps: [
      {
        id: "booking",
        title: "Запись",
        description:
          "Выберите удобный способ связи и кратко укажите причину обращения.",
      },
      {
        id: "consultation",
        title: "Консультация и осмотр",
        description:
          "Врач уточняет жалобы, оценивает образование и знакомится с предыдущими заключениями, если они есть.",
      },
      {
        id: "diagnostics",
        title: "Диагностика и выбор тактики",
        description:
          "При необходимости проводится дерматоскопия или назначается дополнительное исследование.",
      },
      {
        id: "procedure",
        title: "Процедура",
        description:
          "Если вмешательство показано, врач заранее объясняет его ход, подготовку и ожидаемый период восстановления.",
      },
      {
        id: "follow-up",
        title: "Рекомендации и контроль",
        description:
          "После процедуры вы получаете правила ухода и план дальнейшего наблюдения с учётом выбранного метода.",
      },
    ],
  },

  faq: {
    eyebrow: "Перед визитом",
    title: "Ответы на частые вопросы",
    description:
      "Короткие ориентиры помогут подготовиться, но не заменяют индивидуальную консультацию.",
    items: [
      {
        id: "consultation-before-removal",
        question: "Нужна ли консультация перед удалением?",
        answer:
          "Да. Сначала врач должен осмотреть образование и определить, допустимо ли его удаление выбранным способом и требуется ли дополнительная диагностика.",
      },
      {
        id: "same-day-removal",
        question: "Можно ли удалить образование в день обращения?",
        answer:
          "Иногда это возможно, но решение принимается только после осмотра. Оно зависит от вида образования, расположения, объёма вмешательства и необходимой подготовки.",
      },
      {
        id: "histology-needed",
        question: "Всегда ли требуется гистология?",
        answer:
          "Необходимость гистологического исследования определяет врач. Она зависит от клинической картины и метода удаления.",
      },
      {
        id: "pain",
        question: "Больно ли проходит процедура?",
        answer:
          "Для вмешательств может применяться местное обезболивание. Ощущения индивидуальны, поэтому способ обезболивания и ход процедуры обсуждаются заранее.",
      },
      {
        id: "recovery",
        question: "Сколько длится восстановление?",
        answer:
          "Срок зависит от метода, размера и расположения образования, а также индивидуальных особенностей кожи. Более точный ориентир врач даст после осмотра.",
      },
      {
        id: "scar",
        question: "Останется ли след после удаления?",
        answer:
          "Любое повреждение кожи может оставить след. Врач обсудит факторы, влияющие на заживление, и даст рекомендации по уходу, но заранее гарантировать конкретный эстетический результат нельзя.",
      },
      {
        id: "urgent-signs",
        question: "Когда осмотр лучше не откладывать?",
        answer:
          "Если образование быстро меняется, кровоточит, изъязвляется, регулярно травмируется или вызывает новый дискомфорт, запланируйте очную консультацию как можно скорее.",
      },
      {
        id: "what-to-bring",
        question: "Что взять с собой на приём?",
        answer:
          "Возьмите паспорт и имеющиеся заключения, результаты дерматоскопии или гистологии, а также список принимаемых препаратов и известных аллергических реакций.",
      },
    ],
  },

  contacts: {
    eyebrow: "Запись и контакты",
    title: "Начните с консультации",
    description:
      "Опишите, что вас беспокоит, или выберите запись через медицинский сервис. Метод диагностики и лечения врач определит после очного осмотра.",
    clinic: {
      name: "Медицинский центр «Чистая кожа»",
      city: "Нижний Новгород",
      address: "ул. Ошарская, д. 21",
    },
    booking: {
      id: "prodoctorov",
      label: "Записаться на ПроДокторов",
      href: links.proDoctorov,
      ariaLabel: "Открыть запись к Давиду Суреновичу Гаспаряну на ПроДокторов",
    },
    messengers: [
      {
        id: "telegram-contact",
        label: "Написать в Telegram",
        href: links.telegramContact,
        ariaLabel: "Написать Давиду Суреновичу Гаспаряну в Telegram",
      },
    ],
    socials: [
      {
        id: "telegram-channel",
        label: "Telegram-канал",
        href: links.telegramChannel,
        ariaLabel: "Открыть Telegram-канал Давида Суреновича Гаспаряна",
      },
      {
        id: "vk",
        label: "ВКонтакте",
        href: links.vk,
        ariaLabel: "Открыть страницу Давида Гаспаряна во ВКонтакте",
      },
      {
        id: "instagram",
        label: "Instagram",
        href: links.instagram,
        ariaLabel: "Открыть страницу Давида Гаспаряна в Instagram",
      },
    ],
    socialNotice:
      "Instagram принадлежит компании Meta, признанной экстремистской организацией и запрещённой на территории Российской Федерации.",
  },

  medicalDisclaimer:
    "Информация на сайте носит справочный характер и не заменяет консультацию врача. Имеются противопоказания; необходима консультация специалиста.",
} as const satisfies SiteContent;

export default siteContent;
