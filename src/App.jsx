import React, { useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  Atom,
  BarChart3,
  BookOpen,
  Dna,
  Globe2,
  Leaf,
  Menu,
  Microscope,
  Moon,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Sun,
  X
} from "lucide-react";

const uiCopy = {
  en: {
    nav: ["Overview", "Disease atlas", "Species", "Research", "Services"],
    eyebrow: "GLOBAL INSTITUTE OF LIFE SCIENCES",
    title: "Understanding life. Protecting",
    accent: "every form of it.",
    intro:
      "A connected scientific platform exploring health across humans, animals, plants and microorganisms — because all life is interconnected.",
    explore: "Explore the atlas",
    research: "Discover research",
    stats: ["Species groups", "Atlas topics", "Connected planet"],
    heroBottom: ["HUMAN", "ANIMAL", "PLANT", "MICROBIAL"],
    heroNote: "ONE HEALTH · ONE PLANET · ONE FUTURE",
    visualCaptionTop: "LIFE SYSTEMS",
    visualCaptionBottom: "INTERCONNECTED",
    statementTop: "SCIENCE HAS NO",
    statementBottom: "BORDERS",
    atlasEyebrow: "01 / KNOWLEDGE ATLAS",
    atlasDatabase: "DATABASE / 2026",
    atlas: "Explore the living world",
    atlasSub: "Science-backed entries across human, animal, plant and microbial health.",
    search: "Search diseases, pathogens, species, topics…",
    resultsSuffix: "RESULTS",
    emptySearch: "No matching topics. Try another search.",
    exploreTopic: "Explore topic",
    saveTopicLabel: "Save topic",
    all: "All topics",
    human: "Human health",
    animal: "Animal health",
    plant: "Plant health",
    microbe: "Microbiology",
    speciesEyebrow: "02 / ALL FORMS OF LIFE",
    speciesTitleTop: "One planet.",
    speciesTitleAccent: "Many perspectives.",
    speciesIntro:
      "Life does not exist in isolation. Species-focused pathways connect biology, ecology, veterinary science and medicine.",
    speciesCta: "Browse knowledge atlas",
    speciesCards: {
      human: { code: "01 / HOMO SAPIENS", title: "Human", meta: "Medicine · Public health · Genetics" },
      animal: { code: "02 / ANIMALIA", title: "Animal", meta: "Wildlife · Veterinary · Ecosystems" },
      plant: { code: "03 / PLANTAE", title: "Plant", meta: "Botany · Agriculture · Pathology" },
      microbe: { code: "04 / MICROORGANISMS", title: "Microbial", meta: "Bacteria · Fungi · Viruses" }
    },
    researchEyebrow: "03 / RESEARCH FRONTIERS",
    researchIndex: "R / 03",
    researchTitle: "Science for a connected planet",
    researchSub: "Frameworks, methods and evidence shaping life sciences.",
    researchCards: [
      {
        n: "01",
        title: "One Health approach",
        desc: "Integrating human, animal and environmental surveillance."
      },
      {
        n: "02",
        title: "Genomics & bioinformatics",
        desc: "Tracking pathogen evolution, resistance and host traits."
      },
      {
        n: "03",
        title: "Ecology & biodiversity",
        desc: "Resilience of habitats, pollinators and agroecosystems."
      }
    ],
    servicesEyebrow: "04 / SCIENCE IN ACTION",
    services: "Explore our services",
    servicesSub: "Tools and knowledge supporting research, education and informed decisions.",
    serviceItems: [
      "Research & laboratory knowledge",
      "Scientific learning resources",
      "Data, trends & global observation",
      "Professional care information"
    ],
    servicesModalTitle: "Services & collaboration",
    servicesModalDesc:
      "Educational resources and reference pathways. This platform does not provide clinical consultations or bookings.",
    newsEyebrow: "05 / FIELD NOTES",
    newsIndex: "LATEST / 2026",
    news: "From the research desk",
    newsSub: "Field notes, synthesis briefs and perspectives from across life sciences.",
    ctaEyebrow: "THE BIOSPHERE INITIATIVE",
    ctaTitleTop: "Curiosity is where",
    ctaTitleAccent: "discovery begins.",
    ctaSub: "Explore the connections that make life possible.",
    ctaBtn: "Start exploring",
    disclaimer:
      "Educational platform only. Information here does not replace professional medical, veterinary or agricultural advice, diagnosis or treatment.",
    footer: "Understanding life. Advancing science. Protecting every species.",
    copyright: "© 2026 BIOSPHERE · GLOBAL LIFE SCIENCES",
    modal: {
      eyebrow: "BIOSPHERE KNOWLEDGE NOTE",
      brief: "BRIEF",
      overview: "OVERVIEW",
      causes: "CAUSES",
      symptoms: "SIGNS & SYMPTOMS",
      transmission: "TRANSMISSION",
      diagnosis: "RESEARCH & DIAGNOSIS",
      prevention: "PREVENTION",
      source: "SCIENTIFIC SOURCE",
      info: "Educational overview · Not a medical diagnosis or treatment",
      close: "Close"
    }
  },
  ru: {
    nav: ["Главная", "Атлас болезней", "Виды", "Исследования", "Сервисы"],
    eyebrow: "ГЛОБАЛЬНЫЙ ИНСТИТУТ НАУК О ЖИЗНИ",
    title: "Понимать жизнь. Защищать",
    accent: "каждую её форму.",
    intro:
      "Единая научная платформа о здоровье людей, животных, растений и микроорганизмов — ведь всё живое взаимосвязано.",
    explore: "Открыть атлас",
    research: "Научные исследования",
    stats: ["Группы организмов", "Темы атласа", "Единая планета"],
    heroBottom: ["ЧЕЛОВЕК", "ЖИВОТНЫЕ", "РАСТЕНИЯ", "МИКРООРГАНИЗМЫ"],
    heroNote: "ЕДИНОЕ ЗДОРОВЬЕ · ОДНА ПЛАНЕТА · ОБЩЕЕ БУДУЩЕЕ",
    visualCaptionTop: "СИСТЕМЫ ЖИЗНИ",
    visualCaptionBottom: "ВЗАИМОСВЯЗАНЫ",
    statementTop: "У НАУКИ НЕТ",
    statementBottom: "ГРАНИЦ",
    atlasEyebrow: "01 / АТЛАС ЗНАНИЙ",
    atlasDatabase: "БАЗА ДАННЫХ / 2026",
    atlas: "Исследуйте живой мир",
    atlasSub: "Научные карточки по здоровью человека, животных, растений и микробиологии.",
    search: "Поиск заболеваний, патогенов, видов, тем…",
    resultsSuffix: "РЕЗУЛЬТАТОВ",
    emptySearch: "Совпадений не найдено. Попробуйте другой запрос.",
    exploreTopic: "Подробнее о теме",
    saveTopicLabel: "Сохранить тему",
    all: "Все темы",
    human: "Здоровье людей",
    animal: "Здоровье животных",
    plant: "Здоровье растений",
    microbe: "Микробиология",
    speciesEyebrow: "02 / ВСЕ ФОРМЫ ЖИЗНИ",
    speciesTitleTop: "Одна планета.",
    speciesTitleAccent: "Много ракурсов.",
    speciesIntro:
      "Жизнь не существует изолированно. Направления по видам объединяют биологию, экологию, ветеринарию и медицину.",
    speciesCta: "Открыть атлас знаний",
    speciesCards: {
      human: { code: "01 / HOMO SAPIENS", title: "Человек", meta: "Медицина · Общественное здоровье · Генетика" },
      animal: { code: "02 / ANIMALIA", title: "Животные", meta: "Дикая природа · Ветеринария · Экосистемы" },
      plant: { code: "03 / PLANTAE", title: "Растения", meta: "Ботаника · Агрономия · Патология" },
      microbe: { code: "04 / MICROORGANISMS", title: "Микроорганизмы", meta: "Бактерии · Грибы · Вирусы" }
    },
    researchEyebrow: "03 / ГОРИЗОНТЫ ИССЛЕДОВАНИЙ",
    researchIndex: "R / 03",
    researchTitle: "Наука для единой планеты",
    researchSub: "Подходы, методы и доказательная база, формирующие науки о жизни.",
    researchCards: [
      {
        n: "01",
        title: "Подход «Единое здоровье»",
        desc: "Интеграция эпиднадзора за здоровьем людей, животных и состоянием среды."
      },
      {
        n: "02",
        title: "Геномика и биоинформатика",
        desc: "Отслеживание эволюции патогенов, устойчивости и признаков хозяев."
      },
      {
        n: "03",
        title: "Экология и биоразнообразие",
        desc: "Устойчивость местообитаний, опылителей и агроэкосистем."
      }
    ],
    servicesEyebrow: "04 / НАУКА В ДЕЙСТВИИ",
    services: "Наши направления",
    servicesSub: "Инструменты и знания для исследований, образования и решений.",
    serviceItems: [
      "Исследования и лабораторная база знаний",
      "Научно-образовательные материалы",
      "Данные, тренды и глобальный мониторинг",
      "Справочная информация для специалистов"
    ],
    servicesModalTitle: "Направления и сотрудничество",
    servicesModalDesc:
      "Образовательные ресурсы и справочные материалы. Платформа не оказывает клинические услуги и не ведёт запись на приём.",
    newsEyebrow: "05 / ПОЛЕВЫЕ ЗАМЕТКИ",
    newsIndex: "АКТУАЛЬНО / 2026",
    news: "Научная повестка",
    newsSub: "Обзоры, полевые заметки и аналитика из наук о жизни.",
    ctaEyebrow: "ИНИЦИАТИВА BIOSPHERE",
    ctaTitleTop: "Любознательность — начало",
    ctaTitleAccent: "открытий.",
    ctaSub: "Изучайте связи, благодаря которым возможна жизнь.",
    ctaBtn: "Начать изучение",
    disclaimer:
      "Только образовательная информация. Материалы не заменяют консультацию специалиста, диагностику или лечение.",
    footer: "Понимать жизнь. Развивать науку. Защищать все виды.",
    copyright: "© 2026 BIOSPHERE · ГЛОБАЛЬНЫЙ ИНСТИТУТ НАУК О ЖИЗНИ",
    modal: {
      eyebrow: "НАУЧНАЯ ЗАМЕТКА BIOSPHERE",
      brief: "КРАТКО",
      overview: "ОБЩИЙ ОБЗОР",
      causes: "ПРИЧИНЫ",
      symptoms: "ПРИЗНАКИ И СИМПТОМЫ",
      transmission: "ПУТИ ПЕРЕДАЧИ",
      diagnosis: "ИССЛЕДОВАНИЯ И ДИАГНОСТИКА",
      prevention: "ПРОФИЛАКТИКА",
      source: "НАУЧНЫЙ ИСТОЧНИК",
      info: "Образовательный обзор · Не является медицинским диагнозом или назначением лечения",
      close: "Закрыть"
    }
  },
  kk: {
    nav: ["Басты бет", "Аурулар атласы", "Түрлер", "Зерттеулер", "Қызметтер"],
    eyebrow: "ӨМІР ТУРАЛЫ ҒЫЛЫМДАРДЫҢ ЖАҺАНДЫҚ ИНСТИТУТЫ",
    title: "Өмірді түсіну. Оның",
    accent: "әрбір түрін қорғау.",
    intro:
      "Адамдар, жануарлар, өсімдіктер және микроорганизмдер денсаулығын зерттейтін ортақ ғылыми платформа — өйткені тіршілік өзара байланысты.",
    explore: "Атласты ашу",
    research: "Зерттеулер",
    stats: ["Ағзалар тобы", "Атлас тақырыптары", "Ортақ планета"],
    heroBottom: ["АДАМ", "ЖАНУАРЛАР", "ӨСІМДІКТЕР", "МИКРОАҒЗАЛАР"],
    heroNote: "БІРТҰТАС ДЕНСАУЛЫҚ · БІР ПЛАНЕТА · ОРТАҚ БОЛАШАҚ",
    visualCaptionTop: "ТІРШІЛІК ЖҮЙЕЛЕРІ",
    visualCaptionBottom: "ӨЗАРА БАЙЛАНЫСТЫ",
    statementTop: "ҒЫЛЫМДА",
    statementBottom: "ШЕКАРА ЖОҚ",
    atlasEyebrow: "01 / БІЛІМ АТЛАСЫ",
    atlasDatabase: "ДЕРЕКҚОР / 2026",
    atlas: "Тірі әлемді зерттеңіз",
    atlasSub: "Адам, жануарлар, өсімдіктер және микробиология бойынша ғылыми шолулар.",
    search: "Ауруларды, қоздырғыштарды, түрлерді іздеу…",
    resultsSuffix: "НӘТИЖЕ",
    emptySearch: "Сәйкес тақырыптар табылмады. Басқа сөзбен іздеп көріңіз.",
    exploreTopic: "Толығырақ қарау",
    saveTopicLabel: "Тақырыпты сақтау",
    all: "Барлық тақырып",
    human: "Адам денсаулығы",
    animal: "Жануарлар денсаулығы",
    plant: "Өсімдіктер денсаулығы",
    microbe: "Микробиология",
    speciesEyebrow: "02 / ТІРШІЛІКТІҢ БАРЛЫҚ ТҮРІ",
    speciesTitleTop: "Бір планета.",
    speciesTitleAccent: "Көп қырлы көзқарас.",
    speciesIntro:
      "Тіршілік оқшау өмір сүрмейді. Түрлерге бағытталған бағыттар биология, экология, ветеринария және медицинаны біріктіреді.",
    speciesCta: "Білім атласын ашу",
    speciesCards: {
      human: { code: "01 / HOMO SAPIENS", title: "Адам", meta: "Медицина · Қоғамдық денсаулық · Генетика" },
      animal: { code: "02 / ANIMALIA", title: "Жануарлар", meta: "Жабайы табиғат · Ветеринария · Экожүйелер" },
      plant: { code: "03 / PLANTAE", title: "Өсімдіктер", meta: "Ботаника · Агрономия · Патология" },
      microbe: { code: "04 / MICROORGANISMS", title: "Микроағзалар", meta: "Бактериялар · Саңырауқұлақтар · Вирустар" }
    },
    researchEyebrow: "03 / ЗЕРТТЕУ КӨКЖИЕГІ",
    researchIndex: "R / 03",
    researchTitle: "Біртұтас планетаға арналған ғылым",
    researchSub: "Өмір туралы ғылымдарды қалыптастыратын тәсілдер мен дәлелдер.",
    researchCards: [
      {
        n: "01",
        title: "«Біртұтас денсаулық» тәсілі",
        desc: "Адам, жануарлар денсаулығы мен орта жағдайын біріктірілген бақылау."
      },
      {
        n: "02",
        title: "Геномика және биоинформатика",
        desc: "Қоздырғыштар эволюциясын, төзімділікті және иесінің белгілерін талдау."
      },
      {
        n: "03",
        title: "Экология және биоалуантүрлілік",
        desc: "Тіршілік ортасының, тозаңдатқыштардың және агроэкожүйелердің орнықтылығы."
      }
    ],
    servicesEyebrow: "04 / ҒЫЛЫМ ІС ЖҮЗІНДЕ",
    services: "Қызмет бағыттары",
    servicesSub: "Зерттеу, білім және саналы шешімдерге арналған құралдар мен білім.",
    serviceItems: [
      "Зерттеу және зертханалық білім қоры",
      "Ғылыми оқу ресурстары",
      "Деректер, трендтер және жаһандық бақылау",
      "Мамандарға арналған анықтамалық ақпарат"
    ],
    servicesModalTitle: "Қызметтер және ынтымақтастық",
    servicesModalDesc:
      "Білім беру ресурстары мен анықтамалық бағыттар. Платформа клиникалық кеңес бермейді және қабылдауға жазбайды.",
    newsEyebrow: "05 / ДАЛАЛЫҚ ЖАЗБАЛАР",
    newsIndex: "ЖАҢАЛЫҚ / 2026",
    news: "Ғылыми жаңалықтар",
    newsSub: "Өмір туралы ғылымдар саласындағы шолулар мен талдаулар.",
    ctaEyebrow: "BIOSPHERE БАСТАМАСЫ",
    ctaTitleTop: "Қызығушылық —",
    ctaTitleAccent: "жаңалықтың бастауы.",
    ctaSub: "Тіршілікті мүмкін ететін байланыстарды зерттеңіз.",
    ctaBtn: "Зерттеуді бастау",
    disclaimer:
      "Тек білім беру платформасы. Бұл ақпарат маман кеңесін, диагнозды немесе емдеуді алмастырмайды.",
    footer: "Өмірді түсіну. Ғылымды дамыту. Барлық түрді қорғау.",
    copyright: "© 2026 BIOSPHERE · ӨМІР ТУРАЛЫ ҒЫЛЫМДАР ИНСТИТУТЫ",
    modal: {
      eyebrow: "BIOSPHERE ҒЫЛЫМИ ЖАЗБАСЫ",
      brief: "ҚЫСҚАША",
      overview: "ЖАЛПЫ ШОЛУ",
      causes: "СЕБЕПТЕРІ",
      symptoms: "БЕЛГІЛЕРІ ЖӘНЕ СИМПТОМДАРЫ",
      transmission: "ТАРАЛУ ЖОЛДАРЫ",
      diagnosis: "ЗЕРТТЕУ ЖӘНЕ ДИАГНОСТИКА",
      prevention: "АЛДЫН АЛУ",
      source: "ҒЫЛЫМИ ДЕРЕККӨЗ",
      info: "Білім беру шолуы · Медициналық диагноз немесе ем тағайындау емес",
      close: "Жабу"
    }
  }
};

const topics = [
  {
    id: 1,
    group: "human",
    icon: Activity,
    image: "/images/topic-cardio.jpg",
    sourceLabel: "WHO — Cardiovascular diseases",
    sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/cardiovascular-diseases-%28cvds%29",
    translations: {
      en: {
        tag: "HUMAN HEALTH",
        name: "Cardiovascular Diseases",
        desc: "Disorders of the heart and blood vessels, including coronary artery and cerebrovascular conditions.",
        overview: "Group of disorders affecting the heart and blood vessels, a leading cause of mortality globally.",
        causes: "Atherosclerosis, hypertension, dyslipidemia, diabetes, tobacco use and genetic predisposition.",
        symptoms: "Chest discomfort, dyspnea, palpitations, fatigue or acute neurological deficits in stroke.",
        transmission: "Non-communicable; not transmitted between individuals.",
        diagnosis: "ECG, echocardiography, lipid/troponin panels, blood pressure monitoring and CT angiography.",
        prevention: "Blood pressure and lipid control, balanced diet, physical activity and smoking cessation."
      },
      ru: {
        tag: "ЗДОРОВЬЕ ЛЮДЕЙ",
        name: "Сердечно-сосудистые заболевания",
        desc: "Нарушения работы сердца и сосудов, включая ишемическую болезнь сердца и цереброваскулярные патологии.",
        overview: "Группа заболеваний сердца и кровеносных сосудов — одна из ведущих причин смертности в мире.",
        causes: "Атеросклероз, артериальная гипертензия, дислипидемия, диабет, курение и наследственная предрасположенность.",
        symptoms: "Дискомфорт или боль в груди, одышка, сердцебиение, утомляемость или острые неврологические симптомы при инсульте.",
        transmission: "Неинфекционные заболевания; от человека к человеку не передаются.",
        diagnosis: "ЭКГ, эхокардиография, липидный профиль и тропонины, мониторинг АД, КТ-ангиография.",
        prevention: "Контроль давления и липидов, сбалансированное питание, физическая активность и отказ от табака."
      },
      kk: {
        tag: "АДАМ ДЕНСАУЛЫҒЫ",
        name: "Жүрек-қантамыр аурулары",
        desc: "Жүрек пен қантамырлардың қызмет бұзылыстары, оның ішінде коронарлық және цереброваскулярлық жағдайлар.",
        overview: "Жүрек пен қантамырларды зақымдайтын аурулар тобы — әлемдегі өлім-жітімнің негізгі себептерінің бірі.",
        causes: "Атеросклероз, артериялық гипертензия, дислипидемия, қант диабеті, темекі шегу және тұқымқуалаушылық бейімділік.",
        symptoms: "Кеуде тұсындағы жайсыздық, ентігу, жүрек қағысының жиілеуі, әлсіздік немесе инсульт кезіндегі неврологиялық белгілер.",
        transmission: "Жұқпалы емес; адамнан адамға берілмейді.",
        diagnosis: "ЭКГ, эхокардиография, липид/тропонин панельдері, қан қысымын бақылау және КТ-ангиография.",
        prevention: "Қан қысымы мен липидтерді бақылау, теңгерімді тамақтану, белсенділік және темекіден бас тарту."
      }
    }
  },
  {
    id: 2,
    group: "human",
    icon: Sparkles,
    image: "/images/topic-immune.jpg",
    sourceLabel: "WHO — Influenza (Seasonal)",
    sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/influenza-%28seasonal%29",
    translations: {
      en: {
        tag: "HUMAN HEALTH",
        name: "Seasonal Influenza",
        desc: "Acute viral respiratory infection caused by influenza viruses circulating globally.",
        overview: "Contagious respiratory illness driven primarily by influenza A and B viruses with annual antigenic drift.",
        causes: "Influenza A/B orthomyxoviruses; higher severity risk in older adults, pregnant people and chronic illness.",
        symptoms: "Sudden fever, cough, sore throat, myalgia, headache and fatigue.",
        transmission: "Respiratory droplets, aerosols and contaminated surfaces.",
        diagnosis: "RT-PCR, rapid antigen assays and sentinel syndromic surveillance.",
        prevention: "Annual vaccination, hand hygiene, ventilation and timely antiviral care when indicated."
      },
      ru: {
        tag: "ЗДОРОВЬЕ ЛЮДЕЙ",
        name: "Сезонный грипп",
        desc: "Острая вирусная респираторная инфекция, вызываемая циркулирующими вирусами гриппа.",
        overview: "Заразное заболевание дыхательных путей, связанное преимущественно с вирусами гриппа A и B и их ежегодным антигенным дрейфом.",
        causes: "Ортомиксовирусы гриппа A/B; повышенный риск тяжёлого течения у пожилых, беременных и людей с хроническими болезнями.",
        symptoms: "Внезапная лихорадка, кашель, боль в горле, миалгия, головная боль и выраженная усталость.",
        transmission: "Воздушно-капельным и аэрозольным путём, а также через контаминированные поверхности.",
        diagnosis: "ОТ-ПЦР, экспресс-тесты на антигены и дозорный синдромный эпиднадзор.",
        prevention: "Ежегодная вакцинация, гигиена рук, проветривание и своевременная противовирусная терапия по показаниям."
      },
      kk: {
        tag: "АДАМ ДЕНСАУЛЫҒЫ",
        name: "Маусымдық тұмау",
        desc: "Әлемде айналымдағы тұмау вирустары тудыратын жедел респираторлық инфекция.",
        overview: "Негізінен A және B тұмау вирустарымен байланысты, жыл сайынғы антигендік өзгерістермен жүретін жұқпалы тыныс алу ауруы.",
        causes: "A/B ортомиксовирустары; егде жастағыларда, жүкті әйелдерде және созылмалы дерті барларда асқыну қаупі жоғары.",
        symptoms: "Кенеттен қызба, жөтел, тамақ ауруы, бұлшықет ауруы, бас ауруы және әлсіздік.",
        transmission: "Ауа-тамшылы, аэрозольдік жолмен және ластанған беттер арқылы.",
        diagnosis: "Кері транскрипция-ПТР, жедел антигендік тесттер және шолу эпидемиологиялық қадағалауы.",
        prevention: "Жыл сайынғы вакцинация, қол гигиенасы, желдету және көрсетілім бойынша вирусқа қарсы ем."
      }
    }
  },
  {
    id: 3,
    group: "human",
    icon: ShieldCheck,
    image: "/images/topic-immune.jpg",
    sourceLabel: "CDC — Immune System Overview",
    sourceUrl: "https://www.cdc.gov/",
    translations: {
      en: {
        tag: "HUMAN HEALTH",
        name: "Immune System Disorders",
        desc: "Immunodeficiencies, autoimmune conditions and hypersensitivity affecting host defense.",
        overview: "Conditions where immune regulation is impaired, resulting in recurrent infections or self-reactivity.",
        causes: "Primary genetic variants, secondary immunosuppressive therapy, infections or multifactorial triggers.",
        symptoms: "Recurrent/opportunistic infections, chronic inflammation, joint pain or cytopenias.",
        transmission: "Mostly non-communicable; secondary immunodeficiency can follow transmissible infections such as HIV.",
        diagnosis: "Immunoglobulin profiling, flow cytometry, autoantibody panels and genetic testing.",
        prevention: "Specialist-guided immunization schedules, infection prophylaxis and early clinical management."
      },
      ru: {
        tag: "ЗДОРОВЬЕ ЛЮДЕЙ",
        name: "Нарушения иммунной системы",
        desc: "Иммунодефициты, аутоиммунные состояния и гиперчувствительность, нарушающие защиту организма.",
        overview: "Состояния с нарушением иммунной регуляции, приводящие к повторным инфекциям или реакции против собственных тканей.",
        causes: "Первичные генетические варианты, вторичная иммуносупрессивная терапия, инфекции или многофакторные триггеры.",
        symptoms: "Рецидивирующие/оппортунистические инфекции, хроническое воспаление, боли в суставах или цитопении.",
        transmission: "В основном не передаются; вторичный иммунодефицит может развиваться после инфекций, например ВИЧ.",
        diagnosis: "Профилирование иммуноглобулинов, проточная цитометрия, панели аутоантител и генетическое тестирование.",
        prevention: "Индивидуальные схемы вакцинации под контролем врача, профилактика инфекций и раннее ведение."
      },
      kk: {
        tag: "АДАМ ДЕНСАУЛЫҒЫ",
        name: "Иммундық жүйе бұзылыстары",
        desc: "Ағза қорғанысын әлсірететін иммунтапшылықтар, аутоиммундық жағдайлар және асқын сезімталдық.",
        overview: "Иммундық реттелу бұзылып, қайталама инфекцияларға немесе өз тіндеріне қарсы реакцияға әкелетін жағдайлар.",
        causes: "Бастапқы генетикалық өзгерістер, қайталама иммуносупрессивті ем, инфекциялар немесе көпфакторлы триггерлер.",
        symptoms: "Қайталама/оппортунистік инфекциялар, созылмалы қабыну, буын ауруы немесе цитопениялар.",
        transmission: "Көбіне жұқпалы емес; қайталама иммунтапшылық АИТВ сияқты инфекциялардан кейін дамуы мүмкін.",
        diagnosis: "Иммуноглобулин профилі, ағынды цитометрия, аутоантидене панельдері және генетикалық тестілеу.",
        prevention: "Маман бақылауындағы вакцинация, инфекция профилактикасы және ерте емдеу."
      }
    }
  },
  {
    id: 4,
    group: "animal",
    icon: ShieldCheck,
    image: "/images/topic-wildlife.jpg",
    sourceLabel: "WOAH — Rabies",
    sourceUrl: "https://www.woah.org/en/disease/rabies/",
    translations: {
      en: {
        tag: "ANIMAL HEALTH",
        name: "Rabies",
        desc: "Preventable viral zoonotic encephalomyelitis affecting mammals worldwide.",
        overview: "Acute progressive viral encephalitis; once clinical symptoms appear, it is almost universally fatal.",
        causes: "Lyssaviruses (most commonly rabies virus transmitted by carnivores or bats).",
        symptoms: "Prodromal paresthesia at bite site, agitation, hydrophobia, hypersalivation and paralysis.",
        transmission: "Saliva via bites, scratches or mucous membrane exposure from infected mammals.",
        diagnosis: "Direct fluorescent antibody (DFA) test, RT-PCR on saliva/skin biopsy and post-mortem brain tissue.",
        prevention: "Dog vaccination campaigns, wildlife surveillance and prompt post-exposure prophylaxis (PEP)."
      },
      ru: {
        tag: "ЗДОРОВЬЕ ЖИВОТНЫХ",
        name: "Бешенство",
        desc: "Предотвратимый вирусный зоонозный энцефаломиелит, поражающий млекопитающих по всему миру.",
        overview: "Острый прогрессирующий вирусный энцефалит; после появления симптомов исход почти всегда летальный.",
        causes: "Лиссавирусы (чаще всего вирус бешенства, переносимый плотоядными или летучими мышами).",
        symptoms: "Продромальная парестезия в месте укуса, возбуждение, гидрофобия, гиперсаливация и параличи.",
        transmission: "Со слюной при укусах, оцарапывании или попадании на слизистые от заражённых млекопитающих.",
        diagnosis: "Прямая иммунофлуоресценция (DFA), ОТ-ПЦР слюны/биоптата кожи и посмертное исследование ткани мозга.",
        prevention: "Вакцинация собак, надзор за дикой фауной и экстренная постконтактная профилактика (PEP)."
      },
      kk: {
        tag: "ЖАНУАРЛАР ДЕНСАУЛЫҒЫ",
        name: "Құтыру",
        desc: "Дүние жүзіндегі сүтқоректілерді зақымдайтын, алдын алуға болатын вирустық зооноздық энцефаломиелит.",
        overview: "Жедел үдемелі вирустық энцефалит; клиникалық белгілер басталған соң көбіне өліммен аяқталады.",
        causes: "Лиссавирустар (көбіне жыртқыштар немесе жарқанаттар арқылы таралатын құтыру вирусы).",
        symptoms: "Тістеген жердің ұюы/қышуы, қозу, судан қорқу, сілекей ағу және салдану.",
        transmission: "Жұқтырылған сүтқоректілердің сілекейі арқылы тістеу, тырнау немесе шырышты қабыққа тию кезінде.",
        diagnosis: "Тікелей иммунофлуоресценция (DFA), сілекей/тері биопсиясының ОТ-ПЦР және ми тінін зерттеу.",
        prevention: "Иттерді вакцинациялау, жабайы фаунаны қадағалау және шұғыл жанасудан кейінгі профилактика (PEP)."
      }
    }
  },
  {
    id: 5,
    group: "animal",
    icon: Globe2,
    image: "/images/topic-wildlife.jpg",
    sourceLabel: "FAO — Avian Influenza",
    sourceUrl: "https://www.fao.org/avian-flu/en/",
    translations: {
      en: {
        tag: "ANIMAL HEALTH",
        name: "Avian Influenza",
        desc: "Influenza A viruses adapted to birds with spillover risks to poultry, mammals and humans.",
        overview: "Low- and high-pathogenicity avian influenza viruses monitored across wild waterfowl and poultry.",
        causes: "Avian influenza A subtypes (e.g., H5N1, H5N6, H7N9).",
        symptoms: "Sudden flock mortality, respiratory distress, cyanosis and drop in egg production in poultry.",
        transmission: "Direct contact with infected birds, contaminated equipment/feces and rare mammalian/human spillover.",
        diagnosis: "rRT-PCR, virus isolation in biosafety containment and hemagglutinin sequencing.",
        prevention: "Farm biosecurity, movement controls, culling/vaccination policies and One Health surveillance."
      },
      ru: {
        tag: "ЗДОРОВЬЕ ЖИВОТНЫХ",
        name: "Птичий грипп",
        desc: "Вирусы гриппа A, адаптированные к птицам, с риском межвидовой передачи птице, млекопитающим и людям.",
        overview: "Низко- и высокопатогенные вирусы гриппа птиц, отслеживаемые у водоплавающих и домашней птицы.",
        causes: "Подтипы вируса гриппа A птиц (например, H5N1, H5N6, H7N9).",
        symptoms: "Внезапный падёж поголовья, дыхательная недостаточность, цианоз и падение яйценоскости у птиц.",
        transmission: "Прямой контакт с заражёнными птицами, помёт и инвентарь; редкие случаи передачи млекопитающим и людям.",
        diagnosis: "ОТ-ПЦР в реальном времени, выделение вируса в контейнменте биобезопасности и секвенирование гемагглютинина.",
        prevention: "Биобезопасность хозяйств, контроль перемещений, санитарные меры/вакцинация и надзор «Единое здоровье»."
      },
      kk: {
        tag: "ЖАНУАРЛАР ДЕНСАУЛЫҒЫ",
        name: "Құс тұмауы",
        desc: "Құстарға бейімделген A тұмауы вирустары; үй құстарына, сүтқоректілерге және адамға өту қаупі бар.",
        overview: "Жабайы су құстары мен үй құстарында бақыланатын төмен және жоғары патогенді құс тұмауы вирустары.",
        causes: "Құс тұмауы A кіші түрлері (мысалы, H5N1, H5N6, H7N9).",
        symptoms: "Құстардың кенеттен қырылуы, тыныс алудың қиындауы, цианоз және жұмыртқалаудың төмендеуі.",
        transmission: "Жұқтырылған құстармен тікелей байланыс, саңғырық/құралдар; сирек жағдайда сүтқоректілер мен адамға өту.",
        diagnosis: "Нақты уақыттағы ОТ-ПЦР, биобезопасность жағдайында вирусты бөлу және гемагглютининді секвенирлеу.",
        prevention: "Шаруашылық биоқауіпсіздігі, тасымалдауды шектеу, вакцинация/санитарлық шаралар және «Біртұтас денсаулық»."
      }
    }
  },
  {
    id: 6,
    group: "plant",
    icon: Leaf,
    image: "/images/topic-plant.jpg",
    sourceLabel: "FAO — Wheat Rust Management",
    sourceUrl: "https://www.fao.org/pest-and-pesticide-management/ipm/wheat-rust/en/",
    translations: {
      en: {
        tag: "PLANT HEALTH",
        name: "Wheat Rust",
        desc: "Fungal cereal diseases (stem, stripe and leaf rust) threatening grain yield and food security.",
        overview: "Obligate biotrophic rust fungi that disrupt photosynthesis and lodging resistance in wheat.",
        causes: "Puccinia graminis, Puccinia striiformis and Puccinia triticina.",
        symptoms: "Rust-colored pustules (uredinia) on leaves, sheaths or stems; shriveled grain.",
        transmission: "Windborne urediniospores over long distances and alternate hosts where present.",
        diagnosis: "Field pustule morphology, spore trapping and molecular race genotyping.",
        prevention: "Resistant cultivars, gene stewardship, barberry eradication and targeted fungicides."
      },
      ru: {
        tag: "ЗДОРОВЬЕ РАСТЕНИЙ",
        name: "Ржавчина пшеницы",
        desc: "Грибковые болезни злаков (стеблевая, жёлтая и бурая ржавчина), угрожающие урожаю и продовольственной безопасности.",
        overview: "Облигатные биотрофные ржавчинные грибы, нарушающие фотосинтез и устойчивость пшеницы к полеганию.",
        causes: "Puccinia graminis, Puccinia striiformis и Puccinia triticina.",
        symptoms: "Ржаво-бурые пустулы (урединии) на листьях, влагалищах или стеблях; щуплое зерно.",
        transmission: "Перенос уредоспор ветром на большие расстояния и участие промежуточных хозяев при их наличии.",
        diagnosis: "Морфология пустул в поле, спороуловители и молекулярное генотипирование рас.",
        prevention: "Устойчивые сорта, бережное использование генов устойчивости, уничтожение сорных хозяев и фунгициды."
      },
      kk: {
        tag: "ӨСІМДІКТЕР ДЕНСАУЛЫҒЫ",
        name: "Бидай таты",
        desc: "Астық түсімділігі мен азық-түлік қауіпсіздігіне қатер төндіретін саңырауқұлақ аурулары (сабақ, сары, жапырақ таты).",
        overview: "Фотосинтезді бұзып, бидайдың жапырылуға төзімділігін төмендететін облигатты биотрофты тат саңырауқұлақтары.",
        causes: "Puccinia graminis, Puccinia striiformis және Puccinia triticina.",
        symptoms: "Жапырақ, қынап немесе сабақтағы тат түсті пустулалар; ұсақталған/семімеген дән.",
        transmission: "Уредоспоралардың желмен алыс қашықтыққа таралуы және аралық иелер.",
        diagnosis: "Далалық пустула морфологиясы, спора ұстағыштар және молекулалық генотиптеу.",
        prevention: "Төзімді сорттар, төзімділік гендерін сақтау, аралық иелерді жою және фунгицидтер."
      }
    }
  },
  {
    id: 7,
    group: "plant",
    icon: Leaf,
    image: "/images/topic-crops.jpg",
    sourceLabel: "USDA — Citrus Greening (HLB)",
    sourceUrl: "https://www.aphis.usda.gov/",
    translations: {
      en: {
        tag: "PLANT HEALTH",
        name: "Citrus Greening",
        desc: "Destructive vector-borne bacterial disease (Huanglongbing) affecting citrus orchards.",
        overview: "Phloem-limited bacterial disease causing tree decline, bitter fruit and orchard loss.",
        causes: "Candidatus Liberibacter species (asiaticus, africanus, americanus).",
        symptoms: "Asymmetric blotchy mottling on leaves, twig dieback, lopsided small fruit and root loss.",
        transmission: "Asian/African citrus psyllids (Diaphorina citri, Trioza erytraeae) and infected grafting material.",
        diagnosis: "qPCR of midrib/petiole tissue and psyllid vector monitoring.",
        prevention: "Certified disease-free nursery stock, psyllid control, roguing and tolerant rootstock research."
      },
      ru: {
        tag: "ЗДОРОВЬЕ РАСТЕНИЙ",
        name: "Позеленение цитрусовых (HLB)",
        desc: "Разрушительное трансмиссивное бактериальное заболевание (хуанлунбин), поражающее цитрусовые сады.",
        overview: "Бактериальная инфекция флоэмы, вызывающая усыхание деревьев, горечь плодов и гибель насаждений.",
        causes: "Бактерии рода Candidatus Liberibacter (asiaticus, africanus, americanus).",
        symptoms: "Асимметричная пятнистость листьев, отмирание побегов, мелкие асимметричные плоды и деградация корней.",
        transmission: "Цитрусовые листоблошки (Diaphorina citri, Trioza erytraeae) и заражённый прививочный материал.",
        diagnosis: "кПЦР тканей центральной жилки/черешка и мониторинг переносчиков.",
        prevention: "Сертифицированный безвирусный посадочный материал, контроль листоблошек, выбраковка и толерантные подвои."
      },
      kk: {
        tag: "ӨСІМДІКТЕР ДЕНСАУЛЫҒЫ",
        name: "Цитрустық жасылдану (HLB)",
        desc: "Цитрус бақтарын зақымдайтын қауіпті трансмиссивті бактериялық ауру (хуанлунбин).",
        overview: "Флоэманы зақымдап, ағаштардың қурауына, жемістің ащы болуына және бақтың сиреуіне әкелетін инфекция.",
        causes: "Candidatus Liberibacter түрлері (asiaticus, africanus, americanus).",
        symptoms: "Жапырақтағы асимметриялық дақтар, өркендердің қурауы, ұсақ қисық жемістер және тамырдың әлсіреуі.",
        transmission: "Цитрус бүргелері (Diaphorina citri, Trioza erytraeae) және зақымдалған телу материалы.",
        diagnosis: "Жапырақ жүйкесі/сағағының qPCR талдауы және тасымалдаушыларды бақылау.",
        prevention: "Сертификатталған таза көшеттер, бүргелерді бақылау, ауру ағаштарды жою және төзімді телімдер."
      }
    }
  },
  {
    id: 8,
    group: "microbe",
    icon: Microscope,
    image: "/images/topic-microbe.jpg",
    sourceLabel: "CDC — Fungal Diseases",
    sourceUrl: "https://www.cdc.gov/fungal/about/index.html",
    translations: {
      en: {
        tag: "MICROBIOLOGY",
        name: "Fungal Infections",
        desc: "Superficial to invasive mycoses affecting immunocompromised and environmental-exposed hosts.",
        overview: "Diseases caused by yeasts, molds and dimorphic fungi across clinical and ecological settings.",
        causes: "Candida, Aspergillus, Cryptococcus and endemic dimorphic fungi.",
        symptoms: "Mucocutaneous lesions, pneumonia, fever refractory to antibacterials or CNS signs.",
        transmission: "Environmental spore inhalation or endogenous colonization; limited person-to-person spread.",
        diagnosis: "Fungal culture, MALDI-TOF, antigen/beta-D-glucan assays and PCR.",
        prevention: "Air filtration in high-risk wards, antifungal stewardship and early diagnostic access."
      },
      ru: {
        tag: "МИКРОБИОЛОГИЯ",
        name: "Грибковые инфекции",
        desc: "Поверхностные и инвазивные микозы у пациентов с иммунодефицитом и при контакте с природными очагами.",
        overview: "Заболевания, вызываемые дрожжевыми, плесневыми и диморфными грибами в клинике и природе.",
        causes: "Candida, Aspergillus, Cryptococcus и эндемичные диморфные грибы.",
        symptoms: "Поражения слизистых и кожи, пневмония, лихорадка, не отвечающая на антибиотики, или признаки поражения ЦНС.",
        transmission: "Вдыхание спор из среды или эндогенная колонизация; передача от человека к человеку ограничена.",
        diagnosis: "Микологический посев, MALDI-TOF, тесты на антигены/бета-D-глюкан и ПЦР.",
        prevention: "Фильтрация воздуха в отделениях риска, рациональная противогрибковая терапия и ранняя диагностика."
      },
      kk: {
        tag: "МИКРОБИОЛОГИЯ",
        name: "Саңырауқұлақ инфекциялары",
        desc: "Иммунтапшылығы бар және табиғи ошақтармен жанасатын ағзалардағы беткейлік әрі инвазивті микоздар.",
        overview: "Клиникалық және табиғи ортада ашытқы, зең және диморфты саңырауқұлақтар тудыратын аурулар.",
        causes: "Candida, Aspergillus, Cryptococcus және эндемиялық диморфты саңырауқұлақтар.",
        symptoms: "Шырышты қабық пен тері зақымдануы, пневмония, антибиотикке көнбейтін қызба немесе орталық жүйке белгілері.",
        transmission: "Ортадағы спораларды жұту немесе эндогендік колонизация; адамнан адамға берілуі шектеулі.",
        diagnosis: "Саңырауқұлақ өсіндісі, MALDI-TOF, антиген/бета-D-глюкан тесттері және ПТР.",
        prevention: "Қауіпті бөлімдердегі ауа сүзгілеуі, саңырауқұлаққа қарсы дәрілерді дұрыс қолдану және ерте диагностика."
      }
    }
  },
  {
    id: 9,
    group: "microbe",
    icon: Microscope,
    image: "/images/news-microbiome.jpg",
    sourceLabel: "WHO — Antimicrobial Resistance",
    sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance",
    translations: {
      en: {
        tag: "MICROBIOLOGY",
        name: "Antimicrobial Resistance",
        desc: "Evolutionary adaptation enabling microbes to survive antimicrobial drugs across sectors.",
        overview: "Cross-cutting One Health threat reducing efficacy of antibiotics, antifungals and antivirals.",
        causes: "Mutation, horizontal gene transfer and antimicrobial overuse/misuse in humans, animals and crops.",
        symptoms: "Prolonged illness, treatment failure, higher mortality and expanded healthcare costs.",
        transmission: "Clonal spread of resistant strains and mobile resistance genes across clinics, farms and wastewater.",
        diagnosis: "Phenotypic MIC testing, disk diffusion and whole-genome resistome sequencing.",
        prevention: "Infection prevention, stewardship programs, diagnostics, vaccines and wastewater monitoring."
      },
      ru: {
        tag: "МИКРОБИОЛОГИЯ",
        name: "Устойчивость к противомикробным препаратам",
        desc: "Эволюционная адаптация микроорганизмов, позволяющая выживать при действии антимикробных средств.",
        overview: "Межсекторальная угроза «Единого здоровья», снижающая эффективность антибиотиков, антимикотиков и противовирусных препаратов.",
        causes: "Мутации, горизонтальный перенос генов и избыточное или некорректное применение препаратов в медицине, ветеринарии и агросекторе.",
        symptoms: "Затяжное течение болезни, неэффективность терапии, рост летальности и затрат на лечение.",
        transmission: "Клональное распространение резистентных штаммов и мобильных генов устойчивости через клиники, фермы и сточные воды.",
        diagnosis: "Фенотипическое определение МПК, диско-диффузионный метод и полногеномное секвенирование резистома.",
        prevention: "Профилактика инфекций, программы сдерживания (stewardship), диагностика, вакцины и мониторинг сточных вод."
      },
      kk: {
        tag: "МИКРОБИОЛОГИЯ",
        name: "Микробқа қарсы төзімділік",
        desc: "Микроағзалардың микробқа қарсы препараттарға төтеп беруіне мүмкіндік беретін эволюциялық бейімделу.",
        overview: "Антибиотиктердің, зеңге және вирусқа қарсы дәрілердің тиімділігін төмендететін «Біртұтас денсаулық» қатері.",
        causes: "Мутациялар, гендердің көлденең тасымалы және медицина, ветеринария мен ауыл шаруашылығында дәрілерді шамадан тыс/дұрыс емес қолдану.",
        symptoms: "Аурудың созылуы, емнің нәтижесіздігі, өлім-жітімнің өсуі және емдеу шығындарының артуы.",
        transmission: "Төзімді штамдар мен мобильді гендердің клиника, ферма және ағынды сулар арқылы таралуы.",
        diagnosis: "Фенотиптік МПК сынағы, диск-диффузиялық әдіс және резистомды толық геномдық секвенирлеу.",
        prevention: "Инфекциялардың алдын алу, stewardship бағдарламалары, диагностика, вакциналар және ағынды су мониторингі."
      }
    }
  }
];

const newsItems = [
  {
    id: "onehealth",
    image: "/images/news-onehealth.jpg",
    icon: Dna,
    sourceLabel: "WHO — One Health",
    sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/one-health",
    translations: {
      en: {
        tag: "FEATURE / ONE HEALTH",
        date: "Brief · 2026",
        title: "One Health Research: Shared surveillance across species",
        desc: "How integrated laboratory and field networks detect spillover earlier.",
        body: "One Health coordinates epidemiologists, veterinarians, agronomists and environmental scientists so zoonotic and vector-borne signals are compared across borders and sectors before outbreaks escalate."
      },
      ru: {
        tag: "ОБЗОР / ЕДИНОЕ ЗДОРОВЬЕ",
        date: "Сводка · 2026",
        title: "Исследования «Единого здоровья»: межвидовой эпиднадзор",
        desc: "Как объединение лабораторных и полевых сетей помогает раньше выявлять переходы патогенов.",
        body: "Подход «Единое здоровье» согласует работу эпидемиологов, ветеринаров, агрономов и экологов, чтобы зоонозные и трансмиссивные сигналы сопоставлялись между секторами до развития вспышек."
      },
      kk: {
        tag: "ШОЛУ / БІРТҰТАС ДЕНСАУЛЫҚ",
        date: "Қысқаша · 2026",
        title: "«Біртұтас денсаулық» зерттеулері: түр аралық қадағалау",
        desc: "Зертханалық және далалық желілердің үйлесімі қоздырғыштардың өтуін ерте анықтауға қалай көмектеседі.",
        body: "«Біртұтас денсаулық» эпидемиологтарды, ветеринарларды, агрономдарды және экологтарды біріктіріп, зооноздық белгілерді өршуге дейін салыстыруға мүмкіндік береді."
      }
    }
  },
  {
    id: "biodiversity",
    image: "/images/news-biodiversity.jpg",
    icon: Globe2,
    sourceLabel: "FAO — Biodiversity",
    sourceUrl: "https://www.fao.org/pest-and-pesticide-management/ipm/wheat-rust/en/",
    translations: {
      en: {
        tag: "INSIGHT / BIODIVERSITY",
        date: "Brief · 2026",
        title: "Biodiversity & Ecosystems: Buffers against disruption",
        desc: "Functional diversity supports pollination, soil stability and disease dilution.",
        body: "Intact ecosystems sustain nutrient cycling and trophic balance. Habitat fragmentation can alter host-vector ratios, making landscape-level conservation central to long-term resilience."
      },
      ru: {
        tag: "АНАЛИТИКА / БИОРАЗНООБРАЗИЕ",
        date: "Сводка · 2026",
        title: "Биоразнообразие и экосистемы: буфер против сбоев",
        desc: "Функциональное разнообразие поддерживает опыление, устойчивость почв и разбавление инфекций.",
        body: "Целостные экосистемы сохраняют круговорот веществ и трофический баланс. Фрагментация местообитаний меняет соотношение хозяев и переносчиков, поэтому охрана ландшафтов критична для устойчивости."
      },
      kk: {
        tag: "ТАЛДАУ / БИОАЛУАНТҮРЛІЛІК",
        date: "Қысқаша · 2026",
        title: "Биоалуантүрлілік және экожүйелер: тұрақтылық тірегі",
        desc: "Функционалдық әртүрлілік тозаңдануды, топырақ орнықтылығын және тепе-теңдікті қолдайды.",
        body: "Тұтас экожүйелер қоректік заттар айналымын сақтайды. Тіршілік ортасының бөлшектенуі тасымалдаушылар теңгерімін өзгертетіндіктен, ландшафтты қорғау маңызды."
      }
    }
  },
  {
    id: "microbiome",
    image: "/images/news-microbiome.jpg",
    icon: Microscope,
    sourceLabel: "CDC — Fungal Diseases",
    sourceUrl: "https://www.cdc.gov/fungal/about/index.html",
    translations: {
      en: {
        tag: "RESEARCH / MICROBIOLOGY",
        date: "Brief · 2026",
        title: "The Microbiome: Communities and resistance dynamics",
        desc: "Metagenomics reveals how microbial consortia respond to stress and drugs.",
        body: "Culture-independent sequencing maps taxonomic and functional shifts in clinical, soil and aquatic microbiomes, helping researchers distinguish commensal stability from emerging antimicrobial resistance."
      },
      ru: {
        tag: "ИССЛЕДОВАНИЯ / МИКРОБИОЛОГИЯ",
        date: "Сводка · 2026",
        title: "Микробиом: сообщества и динамика устойчивости",
        desc: "Метагеномика показывает, как микробные консорциумы реагируют на стресс и препараты.",
        body: "Секвенирование без культивирования фиксирует таксономические и функциональные сдвиги в клинических, почвенных и водных микробиомах, помогая отличать норму от формирующейся резистентности."
      },
      kk: {
        tag: "ЗЕРТТЕУ / МИКРОБИОЛОГИЯ",
        date: "Қысқаша · 2026",
        title: "Микробиом: қауымдастықтар және төзімділік динамикасы",
        desc: "Метагеномика микробтық қауымдастықтардың күйзеліс пен дәрілерге реакциясын көрсетеді.",
        body: "Өсірусіз секвенирлеу клиникалық, топырақ және су микробиомдарындағы өзгерістерді тіркеп, қалыпты тепе-теңдікті жаңа төзімділіктен ажыратуға көмектеседі."
      }
    }
  }
];

const speciesTiles = [
  { key: "human", img: "/images/topic-cardio.jpg", Icon: Activity },
  { key: "animal", img: "/images/topic-wildlife.jpg", Icon: ShieldCheck },
  { key: "plant", img: "/images/topic-plant.jpg", Icon: Leaf },
  { key: "microbe", img: "/images/topic-microbe.jpg", Icon: Microscope }
];

function App() {
  const [lang, setLang] = useState("en");
  const [theme, setTheme] = useState("midnight");
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [saved, setSaved] = useState([]);
  const [modalRef, setModalRef] = useState(null);

  const t = uiCopy[lang];
  const filters = [
    ["all", t.all],
    ["human", t.human],
    ["animal", t.animal],
    ["plant", t.plant],
    ["microbe", t.microbe]
  ];

  const localizedTopics = useMemo(
    () =>
      topics.map((item) => ({
        ...item,
        ...item.translations[lang]
      })),
    [lang]
  );

  const localizedNews = useMemo(
    () =>
      newsItems.map((item) => ({
        ...item,
        ...item.translations[lang]
      })),
    [lang]
  );

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return localizedTopics.filter((x) => {
      const matchesFilter = filter === "all" || x.group === filter;
      if (!matchesFilter) return false;
      if (!q) return true;
      const searchable = [
        x.name,
        x.tag,
        x.desc,
        x.overview,
        x.causes,
        x.symptoms,
        x.transmission,
        x.diagnosis,
        x.prevention
      ]
        .join(" ")
        .toLowerCase();
      return searchable.includes(q);
    });
  }, [filter, query, localizedTopics]);

  const activeModal = useMemo(() => {
    if (!modalRef) return null;
    if (modalRef.kind === "topic") {
      return localizedTopics.find((x) => x.id === modalRef.id) || null;
    }
    if (modalRef.kind === "news") {
      return localizedNews.find((x) => x.id === modalRef.id) || null;
    }
    if (modalRef.kind === "services") {
      return {
        name: t.servicesModalTitle,
        desc: t.servicesModalDesc
      };
    }
    return null;
  }, [modalRef, localizedTopics, localizedNews, t]);

  const jump = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenu(false);
  };

  return (
    <div className={`app theme-${theme}`}>
      <header className="topbar">
        <a className="brand" href="#home">
          <span className="brand-mark"><Dna size={21} /></span> BIOSPHERE<span className="brand-dot">.</span>
        </a>
        <nav className={menu ? "nav open" : "nav"}>
          {t.nav.map((n, i) => (
            <button key={n} onClick={() => jump(["home", "atlas", "species", "research", "services"][i])}>
              {n}
            </button>
          ))}
        </nav>
        <div className="head-actions">
          <select aria-label="Language" value={lang} onChange={(e) => setLang(e.target.value)}>
            <option value="en">EN</option>
            <option value="ru">RU</option>
            <option value="kk">ҚАЗ</option>
          </select>
          <button
            className="theme-btn"
            title="Change theme"
            onClick={() => setTheme(theme === "midnight" ? "light" : theme === "light" ? "forest" : "midnight")}
          >
            {theme === "light" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button className="menu-btn" onClick={() => setMenu(!menu)}>
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid" />
          <div className="hero-copy">
            <div className="eyebrow"><span />{t.eyebrow}</div>
            <h1>{t.title}<br /><em>{t.accent}</em></h1>
            <p>{t.intro}</p>
            <div className="hero-actions">
              <button className="primary" onClick={() => jump("atlas")}>{t.explore}<ArrowRight size={17} /></button>
              <button className="secondary" onClick={() => jump("research")}>{t.research}</button>
            </div>
            <div className="hero-note"><span className="pulse" /> {t.heroNote}</div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="planet"><div className="planet-shine" /><Dna size={116} strokeWidth={0.8} /></div>
            <div className="float-label label-a"><span className="tiny-dot" /> BIOLOGY <b>01</b></div>
            <div className="float-label label-b"><span className="tiny-dot" /> ECOLOGY <b>02</b></div>
            <div className="visual-caption">{t.visualCaptionTop}<br /><strong>{t.visualCaptionBottom}</strong></div>
          </div>
          <div className="hero-bottom">
            {t.heroBottom.map((label, idx) => (
              <div key={label}>
                <strong>0{idx + 1}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="stats">
          <div><strong>04</strong><span>{t.stats[0]}</span></div>
          <div><strong>{topics.length}</strong><span>{t.stats[1]}</span></div>
          <div><strong>01</strong><span>{t.stats[2]}</span></div>
          <div className="stat-statement">{t.statementTop}<br />{t.statementBottom}<span>↗</span></div>
        </section>

        <section className="section atlas-section" id="atlas">
          <div className="section-head">
            <div>
              <div className="eyebrow">{t.atlasEyebrow}</div>
              <h2>{t.atlas}</h2>
              <p>{t.atlasSub}</p>
            </div>
            <div className="atlas-count">BIOSPHERE<br /><b>{t.atlasDatabase}</b></div>
          </div>

          <div className="search-row">
            <div className="searchbox">
              <Search size={18} />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.search} />
              <kbd>⌘ K</kbd>
            </div>
            <span className="result-count">{shown.length.toString().padStart(2, "0")} {t.resultsSuffix}</span>
          </div>

          <div className="filter-row">
            {filters.map(([id, label]) => (
              <button key={id} className={filter === id ? "active" : ""} onClick={() => setFilter(id)}>
                {label}
              </button>
            ))}
          </div>

          <div className="topic-grid">
            {shown.map((x) => (
              <article className="topic-card" key={x.id}>
                <div className="topic-photo">
                  <img src={x.image} alt={x.name} loading="lazy" />
                  <span>{x.tag}</span>
                  <button
                    className={saved.includes(x.id) ? "save saved" : "save"}
                    onClick={() => setSaved((s) => (s.includes(x.id) ? s.filter((a) => a !== x.id) : [...s, x.id]))}
                    aria-label={t.saveTopicLabel}
                  >
                    {saved.includes(x.id) ? "★" : "☆"}
                  </button>
                </div>
                <div className="topic-tag">{x.tag}</div>
                <h3>{x.name}</h3>
                <p>{x.desc}</p>
                <button className="text-link" onClick={() => setModalRef({ kind: "topic", id: x.id })}>
                  {t.exploreTopic} <ArrowRight size={15} />
                </button>
              </article>
            ))}
          </div>
          {shown.length === 0 && <div className="empty">{t.emptySearch}</div>}
        </section>

        <section className="species-band" id="species">
          <div className="species-intro">
            <div className="eyebrow">{t.speciesEyebrow}</div>
            <h2>{t.speciesTitleTop}<br /><em>{t.speciesTitleAccent}</em></h2>
            <p>{t.speciesIntro}</p>
            <button className="line-link" onClick={() => jump("atlas")}>{t.speciesCta} <ArrowRight size={16} /></button>
          </div>
          <div className="species-cards">
            {speciesTiles.map(({ key, img, Icon }) => {
              const card = t.speciesCards[key];
              return (
                <button
                  type="button"
                  key={key}
                  className={`species-tile ${key}`}
                  style={{ backgroundImage: `linear-gradient(180deg, rgba(7,19,29,.62), rgba(7,19,29,.92)), url('${img}')` }}
                  onClick={() => {
                    setFilter(key);
                    jump("atlas");
                  }}
                >
                  <span>{card.code}</span>
                  <Icon />
                  <h3>{card.title}</h3>
                  <p>{card.meta}</p>
                </button>
              );
            })}
          </div>
        </section>

        <section className="section research-section" id="research">
          <div className="section-head">
            <div>
              <div className="eyebrow">{t.researchEyebrow}</div>
              <h2>{t.researchTitle}</h2>
              <p>{t.researchSub}</p>
            </div>
            <span className="section-index">{t.researchIndex}</span>
          </div>
          <div className="research-grid">
            {t.researchCards.map((r, idx) => {
              const Icon = [Globe2, Dna, Leaf][idx];
              return (
                <article className="research-card" key={r.n}>
                  <span className="research-number">{r.n}</span>
                  <Icon size={29} />
                  <h3>{r.title}</h3>
                  <p>{r.desc}</p>
                  <span className="research-arrow">↗</span>
                </article>
              );
            })}
          </div>
        </section>

        <section className="service-section" id="services">
          <div className="service-orb"><Atom size={130} /></div>
          <div>
            <div className="eyebrow">{t.servicesEyebrow}</div>
            <h2>{t.services}</h2>
            <p>{t.servicesSub}</p>
            <div className="service-list">
              {t.serviceItems.map((label, idx) => {
                const Icon = [Microscope, BookOpen, BarChart3, Stethoscope][idx];
                return (
                  <div key={label}><Icon />{label}</div>
                );
              })}
            </div>
            <button className="primary" onClick={() => setModalRef({ kind: "services" })}>
              {t.services}<ArrowRight size={17} />
            </button>
          </div>
        </section>

<section className="section news-section">
  <div className="section-head">
    <div>
      <div className="eyebrow">05 / FIELD NOTES</div>
      <h2>{t.news}</h2>
      <p>{t.newsSub}</p>
    </div>
    <span className="section-index">LATEST / 2026</span>
  </div>

  <div className="news-grid">
   {newsItems.map((item) => {
  const Icon = item.icon;
  const content = item.translations[language] || item.translations.en;

  return (
    <article
      key={item.id}
      className="news-card"
      onClick={() => setModal({
        ...item,
        ...content,
        title: content.title,
        desc: content.desc,
        body: content.body
      })}
    >
      <div className="news-art">
        <img
          src={item.image}
          alt={content.title}
          loading="lazy"
        />
        <span className="news-badge" aria-hidden="true">
          <Icon size={18} />
        </span>
      </div>

      <div className="news-content">
        <span className="news-meta">
          {content.tag} · {content.date}
        </span>

        <h3>{content.title}</h3>
        <p>{content.desc}</p>
      </div>
    </article>
  );
})}
  </div>
</section>

        <section className="cta">
          <div className="eyebrow">{t.ctaEyebrow}</div>
          <h2>{t.ctaTitleTop}<br /><em>{t.ctaTitleAccent}</em></h2>
          <p>{t.ctaSub}</p>
          <button className="primary" onClick={() => jump("atlas")}>{t.ctaBtn} <ArrowRight size={17} /></button>
        </section>
      </main>

      <footer>
        <a className="brand" href="#home"><span className="brand-mark"><Dna size={20} /></span> BIOSPHERE<span className="brand-dot">.</span></a>
        <p>{t.footer}</p>
        <span>{t.copyright}</span>
      </footer>
      <div className="disclaimer"><ShieldCheck size={16} />{t.disclaimer}</div>

      {activeModal && (
        <div className="modal-backdrop" onClick={() => setModalRef(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setModalRef(null)}><X /></button>
            {activeModal.image && (
              <div className="modal-photo">
                <img src={activeModal.image} alt={activeModal.name || activeModal.title} />
              </div>
            )}
            <div className="eyebrow">{t.modal.eyebrow}</div>
            <h2>{activeModal.name || activeModal.title}</h2>
            <p>{activeModal.desc}</p>

            {activeModal.body && (
              <div className="detail-sections">
                <div><h4>{t.modal.brief}</h4><p>{activeModal.body}</p></div>
              </div>
            )}

            {activeModal.overview && (
              <div className="detail-sections">
                <div><h4>{t.modal.overview}</h4><p>{activeModal.overview}</p></div>
                <div><h4>{t.modal.causes}</h4><p>{activeModal.causes}</p></div>
                <div><h4>{t.modal.symptoms}</h4><p>{activeModal.symptoms}</p></div>
                <div><h4>{t.modal.transmission}</h4><p>{activeModal.transmission}</p></div>
                <div><h4>{t.modal.diagnosis}</h4><p>{activeModal.diagnosis}</p></div>
                <div><h4>{t.modal.prevention}</h4><p>{activeModal.prevention}</p></div>
              </div>
            )}

            {activeModal.sourceUrl && (
              <div className="detail-sections">
                <div>
                  <h4>{t.modal.source}</h4>
                  <a className="source-link" href={activeModal.sourceUrl} target="_blank" rel="noreferrer">
                    {activeModal.sourceLabel} ↗
                  </a>
                </div>
              </div>
            )}

            <div className="modal-info"><ShieldCheck size={18} /> {t.modal.info}</div>
            <button className="primary" onClick={() => setModalRef(null)}>{t.modal.close} <ArrowRight size={16} /></button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;