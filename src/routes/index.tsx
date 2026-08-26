import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowLeft,
  BadgeCheck,
  BarChart3,
  CarFront,
  Check,
  CircleDollarSign,
  ClipboardList,
  Globe2,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  ScanLine,
  Search,
  Sparkles,
  Star,
  Store,
  Target,
  TrendingUp,
  Users,
  WalletCards,
  type LucideIcon,
} from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: MarketingPlan,
})

type TabId = 'plan' | 'instagram' | 'google' | 'market' | 'website'

type Tab = {
  id: TabId
  label: string
  shortLabel: string
  icon: LucideIcon
}

const tabs: Tab[] = [
  { id: 'plan', label: 'نظرة عامة', shortLabel: 'الخطة', icon: ClipboardList },
  { id: 'instagram', label: 'إنستقرام', shortLabel: 'إنستقرام', icon: Instagram },
  { id: 'google', label: 'جوجل', shortLabel: 'جوجل', icon: Search },
  { id: 'market', label: 'منصات البيع', shortLabel: 'السوق', icon: Store },
  { id: 'website', label: 'الموقع', shortLabel: 'الموقع', icon: Globe2 },
]

const channelData = [
  {
    name: 'إنستقرام',
    purpose: 'بناء الثقة والوعي',
    budget: '120 ر.ع',
    share: 40,
    icon: Instagram,
  },
  {
    name: 'جوجل',
    purpose: 'الوصول للعميل الجاهز',
    budget: '90 ر.ع',
    share: 30,
    icon: Search,
  },
  {
    name: 'السوق المفتوح ودوبيزل',
    purpose: 'زيادة اتصالات المشترين',
    budget: '60 ر.ع',
    share: 20,
    icon: Store,
  },
  {
    name: 'الموقع الإلكتروني',
    purpose: 'تحويل الثقة إلى تواصل',
    budget: '30 ر.ع',
    share: 10,
    icon: Globe2,
  },
]

function MarketingPlan() {
  const [activeTab, setActiveTab] = useState<TabId>('plan')

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <a className="brand" href="#top" aria-label="مكتب زين - الصفحة الرئيسية">
          <span className="brand-mark"><CarFront size={24} strokeWidth={1.8} /></span>
          <span>
            <strong>مكتب زين</strong>
            <small>ZAIN CARS</small>
          </span>
        </a>
        <div className="topbar-actions">
          <span className="location-pill"><MapPin size={15} /> شارع المها، بوشر</span>
          <a className="icon-button" href="tel:+96894755722" aria-label="اتصل بمكتب زين">
            <Phone size={18} />
          </a>
        </div>
      </header>

      <div className="dashboard" id="top">
        <aside className="sidebar" aria-label="أقسام الخطة">
          <div className="sidebar-copy">
            <span className="eyebrow">خطة النمو</span>
            <strong>التسويق 360°</strong>
          </div>
          <nav className="desktop-tabs">
            {tabs.map((tab) => (
              <TabButton
                key={tab.id}
                tab={tab}
                active={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
              />
            ))}
          </nav>
          <div className="sidebar-card">
            <span className="sidebar-card-icon"><Sparkles size={18} /></span>
            <p>خطة مركزة لبناء الثقة وتحويل الاهتمام إلى مكالمات ومبيعات.</p>
            <span className="plan-status"><i /> جاهزة للتنفيذ</span>
          </div>
        </aside>

        <section className="content-wrap">
          <div className="mobile-tabs" role="tablist" aria-label="أقسام الخطة">
            {tabs.map((tab) => (
              <TabButton
                key={tab.id}
                tab={tab}
                active={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                compact
              />
            ))}
          </div>

          <div className="content-panel" key={activeTab}>
            {activeTab === 'plan' && <PlanView />}
            {activeTab === 'instagram' && <InstagramView />}
            {activeTab === 'google' && <GoogleView />}
            {activeTab === 'market' && <MarketView />}
            {activeTab === 'website' && <WebsiteView />}
          </div>
        </section>
      </div>
    </main>
  )
}

function TabButton({
  tab,
  active,
  onClick,
  compact = false,
}: {
  tab: Tab
  active: boolean
  onClick: () => void
  compact?: boolean
}) {
  const Icon = tab.icon

  return (
    <button
      className={`tab-button ${active ? 'is-active' : ''} ${compact ? 'is-compact' : ''}`}
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
    >
      <Icon size={18} strokeWidth={1.8} />
      <span>{compact ? tab.shortLabel : tab.label}</span>
      {!compact && <ArrowLeft className="tab-arrow" size={15} />}
    </button>
  )
}

function PageIntro({
  kicker,
  title,
  description,
}: {
  kicker: string
  title: string
  description: string
}) {
  return (
    <header className="page-intro">
      <span className="eyebrow">{kicker}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  )
}

function PlanView() {
  return (
    <>
      <PageIntro
        kicker="خارطة الطريق"
        title="من الظهور إلى البيع."
        description="خطة شهرية عملية تجعل مكتب زين الخيار الأكثر حضوراً وثقة لبيع وتأجير السيارات في بوشر ومسقط."
      />

      <section className="metric-grid" aria-label="أهداف الخطة">
        <Metric icon={CarFront} value="50" label="سيارة مباعة شهرياً" />
        <Metric icon={Users} value="100" label="عقد إيجار مستهدف" />
        <Metric icon={WalletCards} value="300 ر.ع" label="ميزانية شهرية" />
        <Metric icon={TrendingUp} value="8–12×" label="عائد متوقع" highlight />
      </section>

      <section className="section-card allocation-card">
        <div className="section-heading">
          <div>
            <span className="section-kicker">توزيع الاستثمار</span>
            <h2>كل قناة لها وظيفة واضحة</h2>
          </div>
          <span className="total-budget"><CircleDollarSign size={17} /> 300 ر.ع / شهر</span>
        </div>
        <div className="channel-list">
          {channelData.map((channel) => {
            const Icon = channel.icon
            return (
              <div className="channel-row" key={channel.name}>
                <span className="channel-icon"><Icon size={18} /></span>
                <div className="channel-info">
                  <div><strong>{channel.name}</strong><small>{channel.purpose}</small></div>
                  <div className="progress-track"><i style={{ width: `${channel.share}%` }} /></div>
                </div>
                <strong className="channel-budget">{channel.budget}<small>{channel.share}%</small></strong>
              </div>
            )
          })}
        </div>
      </section>

      <section className="advantage-card">
        <div className="advantage-icon"><BadgeCheck size={28} /></div>
        <div>
          <span className="section-kicker">الميزة التنافسية</span>
          <h2>لا نعرض سيارة فقط، بل نقدم ملف ثقة كامل.</h2>
          <p>صورة حقيقية عالية الدقة، فيديو قصير، باركود فريد، فاتورة إلكترونية، موقع دقيق وتقييمات عملاء — تجربة يصعب على المعارض التقليدية مجاراتها.</p>
        </div>
      </section>
    </>
  )
}

function InstagramView() {
  return (
    <>
      <PageIntro
        kicker="قناة بناء الثقة"
        title="إنستقرام يحوّل السيارات إلى قصص تُباع."
        description="محتوى سريع ومتكرر يظهر جودة السيارات وشفافية المكتب ويقود المتابع مباشرة إلى واتساب."
      />
      <div className="feature-grid two-column">
        <section className="section-card profile-preview">
          <div className="profile-head">
            <span className="profile-logo"><CarFront size={25} /></span>
            <div><strong>zain.cars.om</strong><small>مكتب زين للسيارات</small></div>
            <BadgeCheck className="verified" size={19} />
          </div>
          <p>بيع وتأجير السيارات في بوشر<br />البيع لحساب الغير بعمولة 2%<br />شارع المها، بوشر، مسقط</p>
          <span className="profile-link"><MessageCircle size={15} /> واتساب فوري: 94755722</span>
          <div className="highlight-row">
            {['للبيع', 'للإيجار', 'آراء العملاء', 'موقعنا'].map((item) => <span key={item}>{item}</span>)}
          </div>
        </section>
        <section className="section-card">
          <div className="section-heading compact-heading">
            <div><span className="section-kicker">إيقاع النشر</span><h2>3 قطع محتوى يومياً</h2></div>
            <Instagram size={23} />
          </div>
          <Checklist items={[
            'ريلز 7 ثوانٍ: السعر يظهر في أول ثانيتين',
            'فيديو فحص قصير يعكس الشفافية',
            'ستوري يومية: استفتاء وجولة في المعرض',
            'باركود واضح في كل منشور سيارة',
          ]} />
        </section>
      </div>
      <OutcomeBanner value="15–25" label="رسالة واتساب يومياً" note="بميزانية إعلانية تبدأ من 4 ر.ع يومياً" />
    </>
  )
}

function GoogleView() {
  return (
    <>
      <PageIntro
        kicker="قناة الطلب المباشر"
        title="نظهر عندما يكون العميل جاهزاً."
        description="حضور قوي على خرائط جوجل وإعلانات بحث دقيقة لالتقاط الأشخاص الباحثين عن سيارة الآن."
      />
      <div className="steps-grid">
        <StepCard number="01" icon={MapPin} title="ملف Google Business" text="إضافة 20 صورة واضحة، العنوان الدقيق، ساعات العمل ورابط واتساب مباشر." />
        <StepCard number="02" icon={Star} title="نظام طلب التقييم" text="طلب تقييم من كل عميل بعد إتمام المعاملة لبناء ترتيب محلي قوي." />
        <StepCard number="03" icon={Search} title="إعلانات بحث مركزة" text="استهداف كلمات: تأجير سيارات بوشر، بيع سيارات مسقط، والبيع لحساب الغير." />
      </div>
      <section className="search-preview section-card">
        <span className="search-icon"><Search size={22} /></span>
        <div><small>عمليات البحث المستهدفة</small><strong>معرض سيارات قريب مني</strong></div>
        <span className="search-result">30–50 اتصال مجاني / شهر</span>
      </section>
      <OutcomeBanner value="2–3" label="محادثات واتساب لكل 10 نقرات" note="ميزانية مقترحة: 3 ر.ع يومياً" />
    </>
  )
}

function MarketView() {
  return (
    <>
      <PageIntro
        kicker="قنوات العرض"
        title="الإعلان الصحيح يبقى في أول القائمة."
        description="نظام موحّد لصور السيارات ووصفها وتجديدها على السوق المفتوح ودوبيزل، مع تركيز مختلف لكل منصة."
      />
      <div className="market-grid">
        <section className="platform-card primary-platform">
          <div className="platform-top"><Store size={25} /><span>الأولوية الأولى</span></div>
          <h2>السوق المفتوح</h2>
          <p>للانتشار الواسع والسيارات المتوسطة والاقتصادية.</p>
          <Checklist items={['8 صور احترافية + فيديو', 'باركود تعريفي مثل ZAIN-001', 'تمييز مختار بقيمة 2 ر.ع', 'تجديد الإعلان كل 3 أيام']} />
        </section>
        <section className="platform-card">
          <div className="platform-top"><CarFront size={25} /><span>السيارات الفاخرة</span></div>
          <h2>دوبيزل عمان</h2>
          <p>للكزس، لاندكروزر، مرسيدس والفئات ذات القيمة الأعلى.</p>
          <Checklist items={['باقة تاجر من 10 إعلانات', 'الباركود في الصورة الأولى', 'وصف موحد ومعلومات فحص واضحة', 'رد مباشر عبر واتساب']} />
        </section>
      </div>
      <OutcomeBanner value="8–12" label="عملية بيع من كل 100 اتصال" note="مع إدارة ثابتة وجودة عرض موحّدة" />
    </>
  )
}

function WebsiteView() {
  return (
    <>
      <PageIntro
        kicker="مركز التحويل"
        title="الموقع هو صالة العرض التي لا تغلق."
        description="وجهة موثوقة تجمع السيارات والباركود والفواتير والموقع والتقييمات في رحلة واحدة واضحة."
      />
      <section className="journey-card section-card">
        <div className="section-heading">
          <div><span className="section-kicker">رحلة العميل</span><h2>من البحث إلى الدفع</h2></div>
          <Globe2 size={25} />
        </div>
        <div className="journey-line">
          {[
            ['01', 'زيارة من جوجل'],
            ['02', 'صور وباركود'],
            ['03', 'تواصل واتساب'],
            ['04', 'فاتورة ودفع'],
          ].map(([number, text]) => (
            <div className="journey-step" key={number}><span>{number}</span><strong>{text}</strong></div>
          ))}
        </div>
      </section>
      <div className="feature-grid three-column">
        <MiniFeature icon={CircleDollarSign} title="حاسبة عمولة" text="حساب فوري لعمولة البيع 2%" />
        <MiniFeature icon={Star} title="تقييمات جوجل" text="دليل اجتماعي في لحظة القرار" />
        <MiniFeature icon={ScanLine} title="باركود لكل سيارة" text="وصول مباشر لصفحة السيارة" />
      </div>
      <a
        className="whatsapp-cta"
        href="https://wa.me/96894755722?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%A7%D9%84%D8%AA%D9%81%D8%A7%D8%B5%D9%8A%D9%84%20%D8%B9%D9%86%20%D8%B3%D9%8A%D8%A7%D8%B1%D8%A9"
        target="_blank"
        rel="noreferrer"
      >
        <span><MessageCircle size={23} /><strong>ابدأ محادثة واتساب</strong></span>
        <ArrowLeft size={20} />
      </a>
    </>
  )
}

function Metric({ icon: Icon, value, label, highlight = false }: { icon: LucideIcon; value: string; label: string; highlight?: boolean }) {
  return (
    <article className={`metric-card ${highlight ? 'is-highlight' : ''}`}>
      <Icon size={20} strokeWidth={1.8} />
      <strong>{value}</strong>
      <span>{label}</span>
    </article>
  )
}

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="checklist">
      {items.map((item) => <li key={item}><span><Check size={14} strokeWidth={2.5} /></span>{item}</li>)}
    </ul>
  )
}

function OutcomeBanner({ value, label, note }: { value: string; label: string; note: string }) {
  return (
    <section className="outcome-banner">
      <div className="outcome-icon"><BarChart3 size={27} /></div>
      <div><span>النتيجة المتوقعة</span><strong>{value} <small>{label}</small></strong></div>
      <p>{note}</p>
    </section>
  )
}

function StepCard({ number, icon: Icon, title, text }: { number: string; icon: LucideIcon; title: string; text: string }) {
  return (
    <article className="step-card">
      <span className="step-number">{number}</span>
      <span className="step-icon"><Icon size={22} /></span>
      <h2>{title}</h2>
      <p>{text}</p>
    </article>
  )
}

function MiniFeature({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <article className="mini-feature">
      <span><Icon size={20} /></span>
      <div><strong>{title}</strong><p>{text}</p></div>
    </article>
  )
}
