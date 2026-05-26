import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  Factory,
  Globe2,
  Layers3,
  Leaf,
  Lightbulb,
  LineChart,
  MapPin,
  Menu,
  Recycle,
  ShieldCheck,
  TimerReset,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import './styles.css';

const calculatorUrl = import.meta.env.VITE_CALCULATOR_URL || '#';

const copy = {
  zh: {
    nav: {
      home: '首頁', calculator: '導入效益報告', warRoom: '戰情室', technology: '技術原理', applications: '應用場景'
    },
    cta: { primary: '試算導入效益', secondary: '查看戰情室' },
    hero: {
      eyebrow: 'QUICKET Modular Lighting System',
      title: '讓照明設備從整燈更換，進入模組維護時代。',
      desc: 'QUICKET 以快速更換光源模組、延用燈具結構、降低維修工時與材料浪費，重新定義 LED 照明的生命週期價值。',
      badge1: '≤ 1 分鐘模組更換目標',
      badge2: '15 年生命週期效益',
      badge3: '維修、節能、材料延用整合試算'
    },
    problem: {
      title: 'LED 已節能，但產品邏輯仍停在整燈更換。',
      desc: '多數 LED 燈具仍將光源、電源、散熱件、外殼與安裝結構高度綁定。當光源衰退、規格升級或現場維修時，客戶往往仍要拆卸整燈、重新配線、重新固定，讓工時、材料與維護成本被重複消耗。',
      cards: [
        ['維修慢', '拆卸、配線、復原與測試，使大型案場維護成本被時間放大。'],
        ['材料浪費', '局部零件衰退，卻常導致整燈提前報廢。'],
        ['升級不彈性', '光效提升後，既有燈具難以低成本升級。']
      ]
    },
    solution: {
      title: 'QUICKET 把整燈更換，轉成模組更換。',
      desc: '核心不是單純快拆，而是在單一操作中完成定位、導熱、導電與機械鎖固。',
      steps: ['放入光源模組', '短行程旋入', '側向電極導通', '完成鎖固與更換']
    },
    values: {
      title: '四項價值，對應客戶真正會計算的成本。',
      items: [
        ['維修工時', '從傳統 15–20 分鐘／盞，降低到 1 分鐘級別。'],
        ['能源效率', '以同光通量下更低瓦數，支撐節能試算。'],
        ['材料延用', '保留外殼、固定座與散熱件，降低整燈報廢。'],
        ['回收價值', '更換模組可納入原廠回購與材料整理模型。']
      ]
    },
    calculator: {
      title: '導入效益報告工具',
      desc: '輸入案場規模、燈具數量、更換週期與電價條件，即可估算 15 年維修工時、節電效益、材料延用與回收價值，並儲存 PDF 報告。',
      note: 'V1 採外部連結，不破壞既有 calculator repo；主站穩定後，再整合為 /calculator route。',
      button: '開啟試算工具'
    },
    warRoom: {
      title: 'QUICKET Impact War Room',
      desc: '戰情室用來展示 QUICKET 的累積部署成果。計算機讓單一客戶看到自己的案場效益；戰情室讓市場看到 QUICKET 的規模效益。',
      stats: [['部署燈數', '12,500+', 'demo'], ['累積節省工時', '3,200 hr', 'demo'], ['累積節電量', '480 MWh', 'demo'], ['累積減碳量', '240 tCO₂e', 'demo']]
    },
    technology: {
      title: '技術原理',
      desc: 'QUICKET 的價值建立在光源模組、固定座、側向電極、導熱接觸面與防呆鎖固結構的整合。',
      items: [
        ['定位', '模組對準固定座，降低現場操作的不確定性。'],
        ['導熱', '可拆式接觸面仍需維持穩定熱傳導。'],
        ['導電', '側向電極在旋入過程中進入導通軌道。'],
        ['鎖固', '在快速更換後，仍保留固定式燈具的可靠性。']
      ]
    },
    applications: {
      title: '應用場景',
      desc: '同一套模組化介面可延伸到多種燈具與場域，讓維護、升級與產品開發成本被平台化吸收。',
      items: ['商辦／百貨／飯店', '工廠／倉儲', '公共空間', '高挑空照明', '景觀與特殊燈具', '未來 PoE／感測整合']
    },
    footer: 'QUICKET｜Modular Lighting System. This V1 site links to the calculator externally before full integration.'
  },
  en: {
    nav: { home: 'Home', calculator: 'Impact Calculator', warRoom: 'War Room', technology: 'Technology', applications: 'Applications' },
    cta: { primary: 'Estimate Impact', secondary: 'View War Room' },
    hero: {
      eyebrow: 'QUICKET Modular Lighting System',
      title: 'From whole-luminaire replacement to modular lighting maintenance.',
      desc: 'QUICKET redefines the lifecycle value of LED lighting through quick light-engine replacement, structural reuse, reduced maintenance time, and lower material waste.',
      badge1: '≤ 1 minute module replacement target',
      badge2: '15-year lifecycle value',
      badge3: 'Maintenance, energy, and material impact model'
    },
    problem: {
      title: 'LED is already efficient, but the product logic still relies on whole-unit replacement.',
      desc: 'Most LED luminaires bind the light source, power, thermal parts, housing, and installation structure together. When the light source degrades, specifications change, or maintenance is required, the whole unit is often removed and reworked.',
      cards: [['Slow maintenance', 'Disassembly, wiring, restoration, and testing multiply labor cost at scale.'], ['Material waste', 'Local component degradation often leads to early whole-unit disposal.'], ['Limited upgrade path', 'Higher efficacy light engines are hard to adopt without replacing the full fixture.']]
    },
    solution: {
      title: 'QUICKET converts whole-unit replacement into module replacement.',
      desc: 'The core is not quick release alone. One operation completes positioning, thermal contact, electrical contact, and mechanical locking.',
      steps: ['Insert module', 'Short rotation', 'Side electrode contact', 'Locked and replaced']
    },
    values: {
      title: 'Four value drivers tied to costs customers actually calculate.',
      items: [['Maintenance time', 'From 15–20 minutes per unit to a one-minute-level target.'], ['Energy efficiency', 'Lower wattage under equivalent lumen output.'], ['Material reuse', 'Preserve housing, holder, and thermal structure.'], ['Recycling value', 'Replacement modules can enter buyback and material recovery models.']]
    },
    calculator: {
      title: 'Impact Report Calculator',
      desc: 'Enter project scale, fixture count, replacement cycle, and electricity price to estimate 15-year labor savings, energy savings, material reuse, and recycling value, then save the result as a PDF report.',
      note: 'V1 links to the existing calculator externally. After the main site is stable, it can be integrated into the /calculator route.',
      button: 'Open Calculator'
    },
    warRoom: {
      title: 'QUICKET Impact War Room',
      desc: 'The War Room displays accumulated deployment impact. The calculator shows one customer their project value; the War Room shows the market QUICKET’s scale effect.',
      stats: [['Deployed fixtures', '12,500+', 'demo'], ['Labor hours saved', '3,200 hr', 'demo'], ['Energy saved', '480 MWh', 'demo'], ['Carbon reduced', '240 tCO₂e', 'demo']]
    },
    technology: {
      title: 'Technology',
      desc: 'QUICKET is built on the integration of the light module, holder, side electrodes, thermal contact surface, and poka-yoke locking structure.',
      items: [['Positioning', 'The module aligns with the holder to reduce on-site uncertainty.'], ['Thermal contact', 'A detachable interface must still maintain stable heat transfer.'], ['Electrical contact', 'Side electrodes engage conductive tracks during rotation.'], ['Locking', 'Fast replacement still preserves the reliability of fixed luminaires.']]
    },
    applications: {
      title: 'Applications',
      desc: 'The same modular interface can extend across fixture types and sites, allowing maintenance, upgrade, and development costs to be absorbed by a platform.',
      items: ['Offices / retail / hotels', 'Factories / warehouses', 'Public spaces', 'High-bay spaces', 'Landscape and specialty fixtures', 'Future PoE / sensor integration']
    },
    footer: 'QUICKET｜Modular Lighting System. This V1 site links to the calculator externally before full integration.'
  }
};

function Header({ lang, setLang, page, setPage }) {
  const [open, setOpen] = useState(false);
  const t = copy[lang];
  const navItems = [
    ['home', t.nav.home],
    ['calculator', t.nav.calculator],
    ['warRoom', t.nav.warRoom],
    ['technology', t.nav.technology],
    ['applications', t.nav.applications],
  ];

  const go = (key) => {
    setPage(key);
    setOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="site-header">
      <button className="brand" onClick={() => go('home')} aria-label="QUICKET home">
        <span className="brand-mark">Q</span>
        <span><strong>QUICKET</strong><small>Modular Lighting System</small></span>
      </button>
      <nav className="desktop-nav">
        {navItems.map(([key, label]) => (
          <button key={key} className={page === key ? 'active' : ''} onClick={() => go(key)}>{label}</button>
        ))}
      </nav>
      <div className="header-actions">
        <button className="lang" onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}>{lang === 'zh' ? 'EN' : '中'}</button>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="mobile-nav">
          {navItems.map(([key, label]) => <button key={key} onClick={() => go(key)}>{label}</button>)}
        </div>
      )}
    </header>
  );
}

const iconMap = [TimerReset, Zap, Recycle, Layers3];

function Home({ lang, setPage }) {
  const t = copy[lang];
  return (
    <main>
      <section className="hero section-grid">
        <div className="hero-copy">
          <p className="eyebrow">{t.hero.eyebrow}</p>
          <h1>{t.hero.title}</h1>
          <p className="hero-desc">{t.hero.desc}</p>
          <div className="cta-row">
            <button className="primary" onClick={() => setPage('calculator')}>{t.cta.primary}<ArrowRight size={18} /></button>
            <button className="secondary" onClick={() => setPage('warRoom')}>{t.cta.secondary}</button>
          </div>
          <div className="badge-row">
            <span>{t.hero.badge1}</span><span>{t.hero.badge2}</span><span>{t.hero.badge3}</span>
          </div>
        </div>
        <div className="hero-visual" aria-label="QUICKET module illustration">
          <div className="fixture-ring"><div className="module-core"><Lightbulb size={52} /></div></div>
          <div className="visual-card top"><Wrench /> Quick module maintenance</div>
          <div className="visual-card bottom"><LineChart /> Lifecycle impact</div>
        </div>
      </section>

      <section className="section narrow">
        <p className="eyebrow">Problem</p>
        <h2>{t.problem.title}</h2>
        <p className="section-desc">{t.problem.desc}</p>
        <div className="card-grid three">
          {t.problem.cards.map(([title, desc], idx) => <InfoCard key={title} icon={[Wrench, Recycle, Zap][idx]} title={title} desc={desc} />)}
        </div>
      </section>

      <section className="section split">
        <div>
          <p className="eyebrow">Solution</p>
          <h2>{t.solution.title}</h2>
          <p className="section-desc">{t.solution.desc}</p>
        </div>
        <div className="steps">
          {t.solution.steps.map((step, idx) => <div className="step" key={step}><span>{idx + 1}</span>{step}</div>)}
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">Value</p>
        <h2>{t.values.title}</h2>
        <div className="card-grid four">
          {t.values.items.map(([title, desc], idx) => <InfoCard key={title} icon={iconMap[idx]} title={title} desc={desc} />)}
        </div>
      </section>

      <section className="section calculator-band">
        <div>
          <p className="eyebrow">Calculator</p>
          <h2>{t.calculator.title}</h2>
          <p>{t.calculator.desc}</p>
          <small>{t.calculator.note}</small>
        </div>
        <a className="primary link" href={calculatorUrl} target={calculatorUrl === '#' ? '_self' : '_blank'} rel="noreferrer">{t.calculator.button}<ArrowRight size={18} /></a>
      </section>
    </main>
  );
}

function InfoCard({ icon: Icon, title, desc }) {
  return <article className="info-card"><Icon /><h3>{title}</h3><p>{desc}</p></article>;
}

function CalculatorPage({ lang }) {
  const t = copy[lang];
  return <PageShell eyebrow="Calculator" title={t.calculator.title} desc={t.calculator.desc}>
    <div className="panel large-panel">
      <BarChart3 size={56} />
      <h3>{t.calculator.button}</h3>
      <p>{t.calculator.note}</p>
      <a className="primary link" href={calculatorUrl} target={calculatorUrl === '#' ? '_self' : '_blank'} rel="noreferrer">{t.calculator.button}<ArrowRight size={18} /></a>
      {calculatorUrl === '#' && <p className="warning">尚未設定 VITE_CALCULATOR_URL。部署前請在 Vercel Environment Variables 填入 calculator 網址。</p>}
    </div>
  </PageShell>;
}

function WarRoomPage({ lang }) {
  const t = copy[lang];
  return <PageShell eyebrow="War Room" title={t.warRoom.title} desc={t.warRoom.desc}>
    <div className="stat-grid">
      {t.warRoom.stats.map(([label, value, tag]) => <div className="stat-card" key={label}><small>{tag}</small><strong>{value}</strong><span>{label}</span></div>)}
    </div>
    <div className="map-panel"><Globe2 size={72} /><p>Deployment map placeholder</p><span>Taiwan / Asia / Global roll-out view</span></div>
  </PageShell>;
}

function TechnologyPage({ lang }) {
  const t = copy[lang];
  return <PageShell eyebrow="Technology" title={t.technology.title} desc={t.technology.desc}>
    <div className="card-grid four">
      {t.technology.items.map(([title, desc], idx) => <InfoCard key={title} icon={[MapPin, Leaf, Zap, ShieldCheck][idx]} title={title} desc={desc} />)}
    </div>
  </PageShell>;
}

function ApplicationsPage({ lang }) {
  const t = copy[lang];
  const icons = [Building2, Factory, MapPin, Lightbulb, Layers3, Zap];
  return <PageShell eyebrow="Applications" title={t.applications.title} desc={t.applications.desc}>
    <div className="card-grid three">
      {t.applications.items.map((item, idx) => <InfoCard key={item} icon={icons[idx]} title={item} desc={lang === 'zh' ? '適合作為 QUICKET 導入與效益試算的目標場景。' : 'A target scenario for QUICKET deployment and impact estimation.'} />)}
    </div>
  </PageShell>;
}

function PageShell({ eyebrow, title, desc, children }) {
  return <main className="page"><section className="section narrow"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="section-desc">{desc}</p></section><section className="section">{children}</section></main>;
}

function App() {
  const [lang, setLang] = useState('zh');
  const [page, setPage] = useState('home');
  const t = useMemo(() => copy[lang], [lang]);
  const pages = {
    home: <Home lang={lang} setPage={setPage} />,
    calculator: <CalculatorPage lang={lang} />,
    warRoom: <WarRoomPage lang={lang} />,
    technology: <TechnologyPage lang={lang} />,
    applications: <ApplicationsPage lang={lang} />,
  };
  return <>
    <Header lang={lang} setLang={setLang} page={page} setPage={setPage} />
    {pages[page]}
    <footer>{t.footer}</footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
