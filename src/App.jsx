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

const copy = {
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
    atlas: "Explore the living world",
    atlasSub: "Science-backed entries across human, animal, plant and microbial health.",
    search: "Search diseases, pathogens, species, topics…",
    all: "All topics",
    human: "Human health",
    animal: "Animal health",
    plant: "Plant health",
    microbe: "Microbiology",
    researchTitle: "Science for a connected planet",
    researchSub: "Frameworks, methods and evidence shaping life sciences.",
    services: "Explore our services",
    servicesSub: "Tools and knowledge supporting research, education and informed decisions.",
    news: "From the research desk",
    newsSub: "Field notes, synthesis briefs and perspectives from across life sciences.",
    disclaimer:
      "Educational platform only. Information here does not replace professional medical, veterinary or agricultural advice, diagnosis or treatment.",
    footer: "Understanding life. Advancing science. Protecting every species."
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
    atlas: "Исследуйте живой мир",
    atlasSub: "Научные карточки по здоровью человека, животных, растений и микробиологии.",
    search: "Поиск заболеваний, патогенов, видов, тем…",
    all: "Все темы",
    human: "Здоровье людей",
    animal: "Здоровье животных",
    plant: "Здоровье растений",
    microbe: "Микробиология",
    researchTitle: "Наука для единой планеты",
    researchSub: "Подходы, методы и доказательства, меняющие науки о жизни.",
    services: "Наши направления",
    servicesSub: "Инструменты и знания для исследований, образования и решений.",
    news: "Научная повестка",
    newsSub: "Обзоры, полевые заметки и аналитика из наук о жизни.",
    disclaimer:
      "Только образовательная информация. Материалы не заменяют консультацию специалиста, диагностику или лечение.",
    footer: "Понимать жизнь. Развивать науку. Защищать все виды."
  },
  kk: {
    nav: ["Басты бет", "Аурулар атласы", "Түрлер", "Зерттеулер", "Қызметтер"],
    eyebrow: "ӨМІР ТУРАЛЫ ҒЫЛЫМДАРДЫҢ ЖАҺАНДЫҚ ИНСТИТУТЫ",
    title: "Өмірді түсіну. Оның",
    accent: "әрбір түрін қорғау.",
    intro:
      "Адамдар, жануарлар, өсімдіктер және микроорганизмдер денсаулығын зерттейтін ортақ ғылыми платформа.",
    explore: "Атласты ашу",
    research: "Зерттеулер",
    stats: ["Ағзалар тобы", "Атлас тақырыптары", "Ортақ планета"],
    atlas: "Тірі әлемді зерттеңіз",
    atlasSub: "Адам, жануарлар, өсімдіктер және микробиология бойынша ғылыми шолулар.",
    search: "Аурулар, қоздырғыштар, түрлер…",
    all: "Барлық тақырып",
    human: "Адам денсаулығы",
    animal: "Жануарлар денсаулығы",
    plant: "Өсімдіктер денсаулығы",
    microbe: "Микробиология",
    researchTitle: "Біртұтас планетаға арналған ғылым",
    researchSub: "Өмір туралы ғылымдардағы тәсілдер мен зерттеу бағыттары.",
    services: "Қызмет бағыттары",
    servicesSub: "Зерттеу мен білімге арналған ресурстар.",
    news: "Ғылыми жаңалықтар",
    newsSub: "Далалық жазбалар мен шолулар.",
    disclaimer:
      "Тек білім беру платформасы. Бұл ақпарат маман кеңесін немесе емдеуді алмастырмайды.",
    footer: "Өмірді түсіну. Ғылымды дамыту. Барлық түрді қорғау."
  }
};

const topics = [
  {
    id: 1,
    group: "human",
    name: "Cardiovascular Diseases",
    ru: "Сердечно-сосудистые заболевания",
    kk: "Жүрек-қантамыр аурулары",
    desc: "Disorders of the heart and blood vessels, including coronary artery and cerebrovascular conditions.",
    tag: "HUMAN HEALTH",
    icon: Activity,
    image: "/images/topic-cardio.jpg",
    overview: "Group of disorders affecting the heart and blood vessels, a leading cause of mortality globally.",
    causes: "Atherosclerosis, hypertension, dyslipidemia, diabetes, tobacco use and genetic predisposition.",
    symptoms: "Chest discomfort, dyspnea, palpitations, fatigue or acute neurological deficits in stroke.",
    transmission: "Non-communicable; not transmitted between individuals.",
    diagnosis: "ECG, echocardiography, lipid/troponin panels, blood pressure monitoring and CT angiography.",
    prevention: "Blood pressure and lipid control, balanced diet, physical activity and smoking cessation.",
    sourceLabel: "WHO — Cardiovascular diseases",
    sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/cardiovascular-diseases-%28cvds%29"
  },
  {
    id: 2,
    group: "human",
    name: "Seasonal Influenza",
    ru: "Сезонный грипп",
    kk: "Маусымдық тұмау",
    desc: "Acute viral respiratory infection caused by influenza viruses circulating globally.",
    tag: "HUMAN HEALTH",
    icon: Sparkles,
    image: "/images/topic-immune.jpg",
    overview: "Contagious respiratory illness driven primarily by influenza A and B viruses with annual antigenic drift.",
    causes: "Influenza A/B orthomyxoviruses; higher severity risk in older adults, pregnant people and chronic illness.",
    symptoms: "Sudden fever, cough, sore throat, myalgia, headache and fatigue.",
    transmission: "Respiratory droplets, aerosols and contaminated surfaces.",
    diagnosis: "RT-PCR, rapid antigen assays and sentinel syndromic surveillance.",
    prevention: "Annual vaccination, hand hygiene, ventilation and timely antiviral care when indicated.",
    sourceLabel: "WHO — Influenza (Seasonal)",
    sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/influenza-%28seasonal%29"
  },
  {
    id: 3,
    group: "human",
    name: "Immune System Disorders",
    ru: "Нарушения иммунной системы",
    kk: "Иммундық жүйе бұзылыстары",
    desc: "Immunodeficiencies, autoimmune conditions and hypersensitivity affecting host defense.",
    tag: "HUMAN HEALTH",
    icon: ShieldCheck,
    image: "/images/topic-immune.jpg",
    overview: "Conditions where immune regulation is impaired, resulting in recurrent infections or self-reactivity.",
    causes: "Primary genetic variants, secondary immunosuppressive therapy, infections or multifactorial triggers.",
    symptoms: "Recurrent/opportunistic infections, chronic inflammation, joint pain or cytopenias.",
    transmission: "Mostly non-communicable; secondary immunodeficiency can follow transmissible infections such as HIV.",
    diagnosis: "Immunoglobulin profiling, flow cytometry, autoantibody panels and genetic testing.",
    prevention: "Specialist-guided immunization schedules, infection prophylaxis and early clinical management.",
    sourceLabel: "CDC — Immune System Overview",
    sourceUrl: "https://www.cdc.gov/"
  },
  {
    id: 4,
    group: "animal",
    name: "Rabies",
    ru: "Бешенство",
    kk: "Құтыру",
    desc: "Preventable viral zoonotic encephalomyelitis affecting mammals worldwide.",
    tag: "ANIMAL HEALTH",
    icon: ShieldCheck,
    image: "/images/topic-wildlife.jpg",
    overview: "Acute progressive viral encephalitis; once clinical symptoms appear, it is almost universally fatal.",
    causes: "Lyssaviruses (most commonly rabies virus transmitted by carnivores or bats).",
    symptoms: "Prodromal paresthesia at bite site, agitation, hydrophobia, hypersalivation and paralysis.",
    transmission: "Saliva via bites, scratches or mucous membrane exposure from infected mammals.",
    diagnosis: "Direct fluorescent antibody (DFA) test, RT-PCR on saliva/skin biopsy and post-mortem brain tissue.",
    prevention: "Dog vaccination campaigns, wildlife surveillance and prompt post-exposure prophylaxis (PEP).",
    sourceLabel: "WOAH — Rabies",
    sourceUrl: "https://www.woah.org/en/disease/rabies/"
  },
  {
    id: 5,
    group: "animal",
    name: "Avian Influenza",
    ru: "Птичий грипп",
    kk: "Құс тұмауы",
    desc: "Influenza A viruses adapted to birds with spillover risks to poultry, mammals and humans.",
    tag: "ANIMAL HEALTH",
    icon: Globe2,
    image: "/images/topic-wildlife.jpg",
    overview: "Low- and high-pathogenicity avian influenza viruses monitored across wild waterfowl and poultry.",
    causes: "Avian influenza A subtypes (e.g., H5N1, H5N6, H7N9).",
    symptoms: "Sudden flock mortality, respiratory distress, cyanosis and drop in egg production in poultry.",
    transmission: "Direct contact with infected birds, contaminated equipment/feces and rare mammalian/human spillover.",
    diagnosis: "rRT-PCR, virus isolation in biosafety containment and hemagglutinin sequencing.",
    prevention: "Farm biosecurity, movement controls, culling/vaccination policies and One Health surveillance.",
    sourceLabel: "FAO — Avian Influenza",
    sourceUrl: "https://www.fao.org/avian-flu/en/"
  },
  {
    id: 6,
    group: "plant",
    name: "Wheat Rust",
    ru: "Ржавчина пшеницы",
    kk: "Бидай таты",
    desc: "Fungal cereal diseases (stem, stripe and leaf rust) threatening grain yield and food security.",
    tag: "PLANT HEALTH",
    icon: Leaf,
    image: "/images/topic-plant.jpg",
    overview: "Obligate biotrophic rust fungi that disrupt photosynthesis and lodging resistance in wheat.",
    causes: "Puccinia graminis, Puccinia striiformis and Puccinia triticina.",
    symptoms: "Rust-colored pustules (uredinia) on leaves, sheaths or stems; shriveled grain.",
    transmission: "Windborne urediniospores over long distances and alternate hosts where present.",
    diagnosis: "Field pustule morphology, spore trapping and molecular race genotyping.",
    prevention: "Resistant cultivars, gene stewardship, barberry eradication and targeted fungicides.",
    sourceLabel: "FAO — Wheat Rust Management",
    sourceUrl: "https://www.fao.org/pest-and-pesticide-management/ipm/wheat-rust/en/"
  },
  {
    id: 7,
    group: "plant",
    name: "Citrus Greening",
    ru: "Позеленение цитрусовых (HLB)",
    kk: "Цитрустық жасылдану (HLB)",
    desc: "Destructive vector-borne bacterial disease (Huanglongbing) affecting citrus orchards.",
    tag: "PLANT HEALTH",
    icon: Leaf,
    image: "/images/topic-crops.jpg",
    overview: "Phloem-limited bacterial disease causing tree decline, bitter fruit and orchard loss.",
    causes: "Candidatus Liberibacter species (asiaticus, africanus, americanus).",
    symptoms: "Asymmetric blotchy mottling on leaves, twig dieback, lopsided small fruit and root loss.",
    transmission: "Asian/African citrus psyllids (Diaphorina citri, Trioza erytraeae) and infected grafting material.",
    diagnosis: "qPCR of midrib/petiole tissue and psyllid vector monitoring.",
    prevention: "Certified disease-free nursery stock, psyllid control, roguing and tolerant rootstock research.",
    sourceLabel: "USDA — Citrus Greening (HLB)",
    sourceUrl: "https://www.aphis.usda.gov/"
  },
  {
    id: 8,
    group: "microbe",
    name: "Fungal Infections",
    ru: "Грибковые инфекции",
    kk: "Саңырауқұлақ инфекциялары",
    desc: "Superficial to invasive mycoses affecting immunocompromised and environmental-exposed hosts.",
    tag: "MICROBIOLOGY",
    icon: Microscope,
    image: "/images/topic-microbe.jpg",
    overview: "Diseases caused by yeasts, molds and dimorphic fungi across clinical and ecological settings.",
    causes: "Candida, Aspergillus, Cryptococcus and endemic dimorphic fungi.",
    symptoms: "Mucocutaneous lesions, pneumonia, fever refractory to antibacterials or CNS signs.",
    transmission: "Environmental spore inhalation or endogenous colonization; limited person-to-person spread.",
    diagnosis: "Fungal culture, MALDI-TOF, antigen/beta-D-glucan assays and PCR.",
    prevention: "Air filtration in high-risk wards, antifungal stewardship and early diagnostic access.",
    sourceLabel: "CDC — Fungal Diseases",
    sourceUrl: "https://www.cdc.gov/fungal/about/index.html"
  },
  {
    id: 9,
    group: "microbe",
    name: "Antimicrobial Resistance",
    ru: "Устойчивость к противомикробным препаратам",
    kk: "Микробқа қарсы төзімділік",
    desc: "Evolutionary adaptation enabling microbes to survive antimicrobial drugs across sectors.",
    tag: "MICROBIOLOGY",
    icon: Microscope,
    image: "/images/news-microbiome.jpg",
    overview: "Cross-cutting One Health threat reducing efficacy of antibiotics, antifungals and antivirals.",
    causes: "Mutation, horizontal gene transfer and antimicrobial overuse/misuse in humans, animals and crops.",
    symptoms: "Prolonged illness, treatment failure, higher mortality and expanded healthcare costs.",
    transmission: "Clonal spread of resistant strains and mobile resistance genes across clinics, farms and wastewater.",
    diagnosis: "Phenotypic MIC testing, disk diffusion and whole-genome resistome sequencing.",
    prevention: "Infection prevention, stewardship programs, diagnostics, vaccines and wastewater monitoring.",
    sourceLabel: "WHO — Antimicrobial Resistance",
    sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance"
  }
];

const research = [
  { n: "01", title: "One Health approach", desc: "Integrating human, animal and environmental surveillance.", icon: Globe2 },
  { n: "02", title: "Genomics & bioinformatics", desc: "Tracking pathogen evolution, resistance and host traits.", icon: Dna },
  { n: "03", title: "Ecology & biodiversity", desc: "Resilience of habitats, pollinators and agroecosystems.", icon: Leaf }
];

const newsItems = [
  {
    image: "/images/news-onehealth.jpg",
    tag: "FEATURE / ONE HEALTH",
    date: "Brief · 2026",
    title: "One Health Research: Shared surveillance across species",
    desc: "How integrated laboratory and field networks detect spillover earlier.",
    body: "One Health coordinates epidemiologists, veterinarians, agronomists and environmental scientists so zoonotic and vector-borne signals are compared across borders and sectors before outbreaks escalate.",
    sourceLabel: "WHO — One Health",
    sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/one-health",
    icon: Dna
  },
  {
    image: "/images/news-biodiversity.jpg",
    tag: "INSIGHT / BIODIVERSITY",
    date: "Brief · 2026",
    title: "Biodiversity & Ecosystems: Buffers against disruption",
    desc: "Functional diversity supports pollination, soil stability and disease dilution.",
    body: "Intact ecosystems sustain nutrient cycling and trophic balance. Habitat fragmentation can alter host-vector ratios, making landscape-level conservation central to long-term resilience.",
    sourceLabel: "FAO — Biodiversity",
    sourceUrl: "https://www.fao.org/pest-and-pesticide-management/ipm/wheat-rust/en/",
    icon: Globe2
  },
  {
    image: "/images/news-microbiome.jpg",
    tag: "RESEARCH / MICROBIOLOGY",
    date: "Brief · 2026",
    title: "The Microbiome: Communities and resistance dynamics",
    desc: "Metagenomics reveals how microbial consortia respond to stress and drugs.",
    body: "Culture-independent sequencing maps taxonomic and functional shifts in clinical, soil and aquatic microbiomes, helping researchers distinguish commensal stability from emerging antimicrobial resistance.",
    sourceLabel: "CDC — Antimicrobial Resistance",
    sourceUrl: "https://www.cdc.gov/fungal/about/index.html",
    icon: Microscope
  }
];

const speciesTiles = [
  { key: "human", code: "01 / HOMO SAPIENS", title: "Human", meta: "Medicine · Public health · Genetics", img: "/images/topic-cardio.jpg", Icon: Activity },
  { key: "animal", code: "02 / ANIMALIA", title: "Animal", meta: "Wildlife · Veterinary · Ecosystems", img: "/images/topic-wildlife.jpg", Icon: ShieldCheck },
  { key: "plant", code: "03 / PLANTAE", title: "Plant", meta: "Botany · Agriculture · Pathology", img: "/images/topic-plant.jpg", Icon: Leaf },
  { key: "microbe", code: "04 / MICROORGANISMS", title: "Microbial", meta: "Bacteria · Fungi · Viruses", img: "/images/topic-microbe.jpg", Icon: Microscope }
];

function App() {
  const [lang, setLang] = useState("en");
  const [theme, setTheme] = useState("midnight");
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [saved, setSaved] = useState([]);
  const [modal, setModal] = useState(null);

  const t = copy[lang];
  const filters = [
    ["all", t.all],
    ["human", t.human],
    ["animal", t.animal],
    ["plant", t.plant],
    ["microbe", t.microbe]
  ];

  const shown = useMemo(
    () =>
      topics.filter(
        (x) =>
          (filter === "all" || x.group === filter) &&
          [x.name, x.ru, x.kk, x.desc, x.tag, x.overview]
            .join(" ")
            .toLowerCase()
            .includes(query.toLowerCase())
      ),
    [filter, query]
  );

  const jump = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenu(false);
  };

  const topicName = (x) => (lang === "ru" ? x.ru : lang === "kk" ? x.kk : x.name);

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
            <div className="hero-note"><span className="pulse" /> ONE HEALTH · ONE PLANET · ONE FUTURE</div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="planet"><div className="planet-shine" /><Dna size={116} strokeWidth={0.8} /></div>
            <div className="float-label label-a"><span className="tiny-dot" /> BIOLOGY <b>01</b></div>
            <div className="float-label label-b"><span className="tiny-dot" /> ECOLOGY <b>02</b></div>
            <div className="visual-caption">LIFE SYSTEMS<br /><strong>INTERCONNECTED</strong></div>
          </div>
          <div className="hero-bottom">
            <div><strong>01</strong><span>HUMAN</span></div>
            <div><strong>02</strong><span>ANIMAL</span></div>
            <div><strong>03</strong><span>PLANT</span></div>
            <div><strong>04</strong><span>MICROBIAL</span></div>
          </div>
        </section>

        <section className="stats">
          <div><strong>04</strong><span>{t.stats[0]}</span></div>
          <div><strong>{topics.length}</strong><span>{t.stats[1]}</span></div>
          <div><strong>01</strong><span>{t.stats[2]}</span></div>
          <div className="stat-statement">SCIENCE HAS NO<br />BORDERS<span>↗</span></div>
        </section>

        <section className="section atlas-section" id="atlas">
          <div className="section-head">
            <div>
              <div className="eyebrow">01 / KNOWLEDGE ATLAS</div>
              <h2>{t.atlas}</h2>
              <p>{t.atlasSub}</p>
            </div>
            <div className="atlas-count">BIOSPHERE<br /><b>DATABASE / 2026</b></div>
          </div>

          <div className="search-row">
            <div className="searchbox">
              <Search size={18} />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.search} />
              <kbd>⌘ K</kbd>
            </div>
            <span className="result-count">{shown.length.toString().padStart(2, "0")} RESULTS</span>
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
                  <img src={x.image} alt={topicName(x)} loading="lazy" />
                  <span>{x.tag}</span>
                  <button
                    className={saved.includes(x.id) ? "save saved" : "save"}
                    onClick={() => setSaved((s) => (s.includes(x.id) ? s.filter((a) => a !== x.id) : [...s, x.id]))}
                    aria-label="Save topic"
                  >
                    {saved.includes(x.id) ? "★" : "☆"}
                  </button>
                </div>
                <div className="topic-tag">{x.tag}</div>
                <h3>{topicName(x)}</h3>
                <p>{x.desc}</p>
                <button className="text-link" onClick={() => setModal(x)}>
                  Explore topic <ArrowRight size={15} />
                </button>
              </article>
            ))}
          </div>
          {shown.length === 0 && <div className="empty">No matching topics. Try another search.</div>}
        </section>

        <section className="species-band" id="species">
          <div className="species-intro">
            <div className="eyebrow">02 / ALL FORMS OF LIFE</div>
            <h2>One planet.<br /><em>Many perspectives.</em></h2>
            <p>Life does not exist in isolation. Species-focused pathways connect biology, ecology, veterinary science and medicine.</p>
            <button className="line-link" onClick={() => jump("atlas")}>Browse knowledge atlas <ArrowRight size={16} /></button>
          </div>
          <div className="species-cards">
            {speciesTiles.map(({ key, code, title, meta, img, Icon }) => (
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
                <span>{code}</span>
                <Icon />
                <h3>{title}</h3>
                <p>{meta}</p>
              </button>
            ))}
          </div>
        </section>

        <section className="section research-section" id="research">
          <div className="section-head">
            <div>
              <div className="eyebrow">03 / RESEARCH FRONTIERS</div>
              <h2>{t.researchTitle}</h2>
              <p>{t.researchSub}</p>
            </div>
            <span className="section-index">R / 03</span>
          </div>
          <div className="research-grid">
            {research.map((r) => {
              const Icon = r.icon;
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
            <div className="eyebrow">04 / SCIENCE IN ACTION</div>
            <h2>{t.services}</h2>
            <p>{t.servicesSub}</p>
            <div className="service-list">
              <div><Microscope />Research & laboratory knowledge</div>
              <div><BookOpen />Scientific learning resources</div>
              <div><BarChart3 />Data, trends & global observation</div>
              <div><Stethoscope />Professional care information</div>
            </div>
            <button
              className="primary"
              onClick={() =>
                setModal({
                  name: "Services & collaboration",
                  desc: "Educational resources and reference pathways. This platform does not provide clinical consultations or bookings."
                })
              }
            >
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
              return (
                <article key={item.title} onClick={() => setModal(item)} style={{ cursor: "pointer" }}>
                  <div className="news-art">
                    <img src={item.image} alt={item.title} loading="lazy" />
                    <span className="news-badge"><Icon size={18} /></span>
                  </div>
                  <span>{item.tag} · {item.date}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="cta">
          <div className="eyebrow">THE BIOSPHERE INITIATIVE</div>
          <h2>Curiosity is where<br /><em>discovery begins.</em></h2>
          <p>Explore the connections that make life possible.</p>
          <button className="primary" onClick={() => jump("atlas")}>Start exploring <ArrowRight size={17} /></button>
        </section>
      </main>

      <footer>
        <a className="brand" href="#home"><span className="brand-mark"><Dna size={20} /></span> BIOSPHERE<span className="brand-dot">.</span></a>
        <p>{t.footer}</p>
        <span>© 2026 BIOSPHERE · GLOBAL LIFE SCIENCES</span>
      </footer>
      <div className="disclaimer"><ShieldCheck size={16} />{t.disclaimer}</div>

      {modal && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setModal(null)}><X /></button>
            {modal.image && (
              <div className="modal-photo">
                <img src={modal.image} alt={modal.name || modal.title || topicName(modal)} />
              </div>
            )}
            <div className="eyebrow">BIOSPHERE KNOWLEDGE NOTE</div>
            <h2>{modal.name || modal.title || topicName(modal)}</h2>
            <p>{modal.desc}</p>

            {modal.body && (
              <div className="detail-sections">
                <div><h4>BRIEF</h4><p>{modal.body}</p></div>
              </div>
            )}

            {modal.overview && (
              <div className="detail-sections">
                <div><h4>OVERVIEW</h4><p>{modal.overview}</p></div>
                <div><h4>CAUSES</h4><p>{modal.causes}</p></div>
                <div><h4>SIGNS & SYMPTOMS</h4><p>{modal.symptoms}</p></div>
                <div><h4>TRANSMISSION</h4><p>{modal.transmission}</p></div>
                <div><h4>RESEARCH & DIAGNOSIS</h4><p>{modal.diagnosis}</p></div>
                <div><h4>PREVENTION</h4><p>{modal.prevention}</p></div>
              </div>
            )}

            {modal.sourceUrl && (
              <div className="detail-sections">
                <div>
                  <h4>SCIENTIFIC SOURCE</h4>
                  <a className="source-link" href={modal.sourceUrl} target="_blank" rel="noreferrer">
                    {modal.sourceLabel} ↗
                  </a>
                </div>
              </div>
            )}

            <div className="modal-info"><ShieldCheck size={18} /> Educational overview · Not a medical diagnosis or treatment</div>
            <button className="primary" onClick={() => setModal(null)}>Close <ArrowRight size={16} /></button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;