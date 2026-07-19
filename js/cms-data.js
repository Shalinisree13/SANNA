/**
 * Sanna Innovations — CMS Data Store
 * localStorage-backed dynamic content manager
 * All CRUD operations for: SEO, Blogs, Testimonials, Case Studies, Portfolio
 */

(function () {
  'use strict';

  const KEYS = {
    seo: 'sanna_cms_seo',
    blogs: 'sanna_cms_blogs',
    testimonials: 'sanna_cms_testimonials',
    caseStudies: 'sanna_cms_case_studies',
    portfolio: 'sanna_cms_portfolio',
    auth: 'sanna_cms_auth',
  };

  /* ============================================================
     HELPERS
  ============================================================ */
  function load(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function save(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch (e) {
      return false;
    }
  }

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
  }

  function nowISO() {
    return new Date().toISOString();
  }

  /* ============================================================
     SEED DATA
  ============================================================ */
  const SEED = {
    seo: {
      'index.html': {
        title: 'Sanna Innovations | One Ecosystem. Endless Possibilities.',
        description: 'Sanna Innovations is a deep-tech enterprise delivering AI-driven solutions, scalable technology, and exceptional digital transformation for businesses worldwide.',
      },
      'solutions.html': {
        title: 'Technology Solutions | Sanna Innovations',
        description: 'Custom software, web & mobile development, ERP systems, enterprise portals and government-grade secure digital platforms built to scale.',
      },
      'astra.html': {
        title: 'Astra AI Suite | Sanna Innovations',
        description: 'Purpose-built AI platforms — Astra Quant, Astra CRM, Astra Flow & Astra Ads — for intelligent trading, sales automation and advertising.',
      },
      'hipapa.html': {
        title: 'Hi Papa Cloud | Sanna Innovations',
        description: 'Enterprise-grade cloud hosting, SSD servers, SSL security, domain management, daily backups, and 24/7 technical support.',
      },
      'digital.html': {
        title: 'Digital Growth | Sanna Innovations',
        description: 'Performance marketing, branding, SEO, social media growth, and creative design driving measurable digital presence for your business.',
      },
      'lab.html': {
        title: 'Innovation Lab R&D | Sanna Innovations',
        description: 'Frontier research in AI/ML, blockchain, advanced trading algorithms and computer vision powering next-generation products.',
      },
      'services.html': {
        title: 'Business Services | Sanna Innovations',
        description: 'End-to-end business services including consulting, digital strategy, managed IT, and enterprise transformation programs.',
      },
      'industries.html': {
        title: 'Industries Served | Sanna Innovations',
        description: 'Tailored solutions for manufacturing, healthcare, education, retail, government, fintech and startups across 12+ countries.',
      },
      'blog.html': {
        title: 'Insights & Blog | Sanna Innovations',
        description: 'Expert insights, industry trends, AI research, and technology deep-dives from the Sanna Innovations team.',
      },
      'case-studies.html': {
        title: 'Case Studies | Sanna Innovations',
        description: 'Real-world digital transformation success stories — how Sanna Innovations helped enterprises scale, automate, and grow.',
      },
      'portfolio.html': {
        title: 'Portfolio | Sanna Innovations',
        description: 'Explore our portfolio of enterprise software, AI platforms, web applications, and digital transformation projects.',
      },
    },

    blogs: [
      {
        id: uid(),
        title: 'How AI is Reshaping Enterprise Decision-Making in 2026',
        slug: 'ai-reshaping-enterprise-decision-making-2026',
        category: 'Artificial Intelligence',
        author: 'Sanna Research Team',
        excerpt: 'From predictive analytics to autonomous workflows, discover how AI is transforming how enterprises make decisions at every level — from supply chain optimization to real-time customer insights.',
        body: `<p>The enterprise landscape has undergone a seismic shift in the way decisions are made. Where intuition and historical reports once dominated boardrooms, AI-driven intelligence now powers real-time, data-backed decisions across every department.</p>
<h2>The Rise of Predictive Intelligence</h2>
<p>Predictive analytics has evolved from a specialized tool into a core operating layer for forward-thinking enterprises. By ingesting historical patterns, market signals, and behavioral data, modern AI models can forecast demand, detect churn, and flag operational bottlenecks before they become critical failures.</p>
<h2>Autonomous Workflows & Agentic AI</h2>
<p>Agentic AI — systems capable of planning, reasoning, and taking multi-step actions without human intervention — is no longer a research concept. At Sanna Innovations, our Astra Suite embeds autonomous decision loops into sales pipelines, trading strategies, and marketing campaigns, cutting manual overhead by up to 70%.</p>
<h2>The Human-AI Partnership</h2>
<p>The future isn't AI replacing humans — it's AI amplifying human judgment. The most successful organizations are those building hybrid decision frameworks where AI handles pattern recognition and routine optimization, while humans focus on strategy, ethics, and stakeholder relationships.</p>
<p>As we look ahead, enterprises that invest in AI literacy alongside AI infrastructure will hold the decisive competitive edge in every vertical.</p>`,
        coverImage: '',
        tags: ['AI', 'Enterprise', 'Decision-Making', 'Automation'],
        published: true,
        createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
        updatedAt: new Date(Date.now() - 86400000 * 5).toISOString(),
      },
      {
        id: uid(),
        title: 'Building Scalable SaaS Architecture: Lessons from 200+ Deployments',
        slug: 'scalable-saas-architecture-lessons',
        category: 'Technology',
        author: 'Sanna Engineering',
        excerpt: 'After architecting and deploying over 200 enterprise SaaS platforms, our engineering team shares the key architectural principles that separate platforms that scale from those that collapse under pressure.',
        body: `<p>Scalability isn't a feature you add later — it's a first-principle design decision. After delivering 200+ enterprise SaaS platforms, we've distilled our engineering philosophy into a set of non-negotiable architectural tenets.</p>
<h2>Principle 1: Microservices from Day One</h2>
<p>Monolithic applications are technical debt waiting to materialize. Every platform we build is decomposed into bounded-context microservices from the initial commit. This allows teams to deploy, scale, and maintain individual services independently — without cascading failure risk.</p>
<h2>Principle 2: Event-Driven Communication</h2>
<p>Synchronous API calls create tight coupling and single points of failure. Our preferred pattern is event-driven architecture using message queues, enabling loose coupling, replay capability, and horizontal scaling under variable load profiles.</p>
<h2>Principle 3: Observability as Infrastructure</h2>
<p>You cannot optimize what you cannot observe. Every platform we deploy includes distributed tracing, structured logging, and real-time alerting baked in from the start — not bolted on as an afterthought.</p>`,
        coverImage: '',
        tags: ['SaaS', 'Architecture', 'Cloud', 'Scalability'],
        published: true,
        createdAt: new Date(Date.now() - 86400000 * 12).toISOString(),
        updatedAt: new Date(Date.now() - 86400000 * 12).toISOString(),
      },
      {
        id: uid(),
        title: 'Digital Growth Playbook: How Indian SMEs Can Win Online in 2026',
        slug: 'digital-growth-playbook-indian-smes-2026',
        category: 'Digital Marketing',
        author: 'Sanna Digital Team',
        excerpt: 'India has the second largest internet user base on the planet. Yet most SMEs still treat digital as an afterthought. Here\'s the exact playbook we use to grow our clients\' digital revenue by 3x in under 12 months.',
        body: `<p>India's digital economy is accelerating at an unprecedented pace. With 900M+ internet users and deepening smartphone penetration in Tier 2 and 3 cities, the opportunity for SMEs has never been larger — or more competitive.</p>
<h2>Step 1: Build a Conversion-First Digital Foundation</h2>
<p>Before any marketing spend, your digital foundation must convert. This means a performance-optimized website with clear CTAs, mobile-first design, sub-2-second load times, and trust signals (testimonials, certifications, case studies) prominently placed.</p>
<h2>Step 2: SEO as a Long-Term Revenue Engine</h2>
<p>Paid ads provide volume but burn budget. SEO compounds. Our clients who invest 6-12 months in structured content, technical SEO, and local authority building see 40-60% of their qualified leads coming from organic search — at near-zero marginal cost per lead.</p>
<h2>Step 3: Leverage AI-Powered Personalization</h2>
<p>Generic messaging converts poorly. Using behavioral data and AI-segmented audiences, we craft personalized email sequences, landing pages, and ad creatives that speak directly to the prospect's industry, pain point, and stage in the buying journey.</p>`,
        coverImage: '',
        tags: ['Digital Marketing', 'SEO', 'SME', 'India', 'Growth'],
        published: true,
        createdAt: new Date(Date.now() - 86400000 * 20).toISOString(),
        updatedAt: new Date(Date.now() - 86400000 * 20).toISOString(),
      },
    ],

    testimonials: [
      {
        id: uid(),
        name: 'Rajesh Menon',
        role: 'Chief Technology Officer',
        company: 'Apex Manufacturing Ltd.',
        content: 'Sanna Innovations completely transformed our production ERP. What used to be a 3-day monthly reporting cycle now runs in under 4 hours — fully automated. The team\'s architectural rigor and attention to business outcomes is unlike any vendor we\'ve worked with before.',
        rating: 5,
        avatar: '',
        industry: 'Manufacturing',
        createdAt: nowISO(),
      },
      {
        id: uid(),
        name: 'Priya Sharma',
        role: 'CEO',
        company: 'NexHealth Diagnostics',
        content: 'The AI-powered patient engagement platform they built for us has been a game-changer. Patient retention improved by 34% in the first quarter, and our clinical teams spend less time on admin and more time on care. Truly a strategic technology partner.',
        rating: 5,
        avatar: '',
        industry: 'Healthcare',
        createdAt: nowISO(),
      },
      {
        id: uid(),
        name: 'Arjun Kapoor',
        role: 'VP Digital Strategy',
        company: 'RetailEdge Group',
        content: 'We launched our entire omnichannel retail platform — 50,000 SKUs, 12 distribution centers — in just 8 weeks. The Sanna team delivered on an impossibly tight deadline without compromising quality. Their Astra CRM integration alone doubled our sales team productivity.',
        rating: 5,
        avatar: '',
        industry: 'Retail',
        createdAt: nowISO(),
      },
      {
        id: uid(),
        name: 'Dr. Sunita Rao',
        role: 'Director, Digital Initiatives',
        company: 'EduFuture Academy',
        content: 'From a static website to a full-featured LMS serving 80,000 students in under 3 months. The scalability and uptime have been impeccable — zero downtime during our peak exam season. Sanna\'s cloud infrastructure (via Hi Papa) gave us confidence we couldn\'t find elsewhere.',
        rating: 5,
        avatar: '',
        industry: 'Education',
        createdAt: nowISO(),
      },
      {
        id: uid(),
        name: 'Vikram Iyer',
        role: 'Founder & Managing Director',
        company: 'FinWave Capital',
        content: 'Astra Quant gave our trading desk a genuine edge. The AI-driven signal generation and risk management layer processed 2.4 million data points per second during live market hours. Our risk-adjusted returns improved by 22% in the first trading quarter post-deployment.',
        rating: 5,
        avatar: '',
        industry: 'Fintech',
        createdAt: nowISO(),
      },
    ],

    caseStudies: [
      {
        id: uid(),
        title: 'AI-Powered ERP Transformation for Apex Manufacturing',
        client: 'Apex Manufacturing Ltd.',
        industry: 'Manufacturing',
        challenge: 'Apex operated across 8 plants with siloed data systems — no unified visibility into production, inventory, or financials. Monthly reporting took 3 days and was riddled with reconciliation errors.',
        solution: 'We architected a cloud-native ERP platform with real-time data pipelines connecting all 8 plants. AI modules automated demand forecasting, predictive maintenance scheduling, and financial reconciliation. A unified executive dashboard gave leadership live operational intelligence.',
        results: ['Reporting cycle reduced from 72 hours to 4 hours', 'Inventory carrying costs reduced by 28%', 'Machine downtime reduced by 41% through predictive maintenance', 'ERP adoption rate: 98% across 1,200 users within 60 days'],
        image: '',
        tags: ['ERP', 'AI', 'Manufacturing', 'Cloud', 'Automation'],
        featured: true,
        createdAt: nowISO(),
      },
      {
        id: uid(),
        title: 'Patient Engagement Platform — NexHealth Diagnostics',
        client: 'NexHealth Diagnostics',
        industry: 'Healthcare',
        challenge: 'NexHealth struggled with patient no-shows (28% rate), poor follow-up compliance, and fragmented patient records across 14 diagnostic centers. Manual appointment reminders consumed 3 FTEs daily.',
        solution: 'Built an AI-powered patient engagement platform with automated appointment reminders (WhatsApp + SMS + Email), intelligent rescheduling, and a unified health record portal. Integrated with their existing LIMS for seamless lab result delivery.',
        results: ['Patient no-show rate reduced from 28% to 9%', 'Patient retention increased by 34%', '3 FTEs redeployed to clinical roles', 'Lab result delivery time cut from 48 hours to real-time'],
        image: '',
        tags: ['Healthcare', 'AI', 'Patient Engagement', 'WhatsApp', 'Automation'],
        featured: true,
        createdAt: nowISO(),
      },
      {
        id: uid(),
        title: 'Omnichannel Retail Platform — RetailEdge Group',
        client: 'RetailEdge Group',
        industry: 'Retail',
        challenge: 'RetailEdge needed to launch a complete omnichannel commerce platform — covering 50,000+ SKUs, 12 distribution centers, and 300+ retail points — within an 8-week deadline ahead of the festive season.',
        solution: 'Deployed a modular e-commerce + inventory + CRM platform using microservices architecture. Astra CRM integration gave the sales team a 360° customer view. Real-time inventory sync across all channels prevented oversell and stockout scenarios.',
        results: ['Full platform live in 8 weeks, ahead of schedule', 'Sales team productivity doubled via Astra CRM', 'Zero oversell incidents during peak festive season (1.2M orders)', 'Avg. order fulfillment time reduced by 37%'],
        image: '',
        tags: ['Retail', 'E-commerce', 'CRM', 'Omnichannel', 'Inventory'],
        featured: false,
        createdAt: nowISO(),
      },
    ],

    portfolio: [
      {
        id: uid(),
        title: 'Astra Quant — AI Trading Intelligence Platform',
        category: 'AI / FinTech',
        client: 'Internal Product',
        description: 'A sophisticated quantitative trading intelligence platform powered by real-time AI signal generation, multi-asset risk management, and autonomous strategy execution across global markets.',
        image: '',
        liveUrl: 'astra.html',
        techStack: ['Python', 'TensorFlow', 'Kafka', 'Redis', 'React', 'WebSocket', 'PostgreSQL'],
        featured: true,
        createdAt: nowISO(),
      },
      {
        id: uid(),
        title: 'NexHealth Patient Portal — Healthcare SaaS',
        category: 'Healthcare / SaaS',
        client: 'NexHealth Diagnostics',
        description: 'End-to-end patient engagement platform with appointment management, automated reminders, lab result delivery, and a unified health record portal serving 14 diagnostic centers.',
        image: '',
        liveUrl: '#',
        techStack: ['Node.js', 'React', 'PostgreSQL', 'WhatsApp API', 'AWS', 'Docker'],
        featured: true,
        createdAt: nowISO(),
      },
      {
        id: uid(),
        title: 'RetailEdge Omnichannel Commerce Platform',
        category: 'E-commerce',
        client: 'RetailEdge Group',
        description: 'High-performance omnichannel platform handling 50,000+ SKUs across 12 distribution centers and 300+ retail points, with real-time inventory sync and Astra CRM integration.',
        image: '',
        liveUrl: '#',
        techStack: ['Next.js', 'Node.js', 'MongoDB', 'Redis', 'Elasticsearch', 'Kubernetes'],
        featured: true,
        createdAt: nowISO(),
      },
      {
        id: uid(),
        title: 'EduFuture Learning Management System',
        category: 'EdTech / SaaS',
        client: 'EduFuture Academy',
        description: 'A scalable LMS serving 80,000 students with live classes, recorded content, AI-powered personalized learning paths, assessments, and a real-time student performance dashboard.',
        image: '',
        liveUrl: '#',
        techStack: ['React', 'Django', 'PostgreSQL', 'WebRTC', 'AWS S3', 'Cloudfront'],
        featured: false,
        createdAt: nowISO(),
      },
      {
        id: uid(),
        title: 'Government Smart Grievance Portal',
        category: 'GovTech',
        client: 'State Government (NDA)',
        description: 'AES-256 encrypted citizen grievance management system with multi-tier departmental workflows, auto-escalation, SLA tracking, and multilingual support serving 2M+ citizens.',
        image: '',
        liveUrl: '#',
        techStack: ['Angular', 'Java Spring Boot', 'Oracle DB', 'Redis', 'AWS GovCloud'],
        featured: false,
        createdAt: nowISO(),
      },
      {
        id: uid(),
        title: 'Apex Manufacturing Cloud ERP',
        category: 'Enterprise / ERP',
        client: 'Apex Manufacturing Ltd.',
        description: 'Cloud-native ERP connecting 8 manufacturing plants with real-time production, inventory, and financial data. AI modules handle demand forecasting, predictive maintenance, and automated reconciliation.',
        image: '',
        liveUrl: '#',
        techStack: ['React', 'Node.js', 'PostgreSQL', 'Apache Kafka', 'TensorFlow', 'Azure'],
        featured: false,
        createdAt: nowISO(),
      },
    ],
  };

  /* ============================================================
     INIT — Seed default data if localStorage is empty
  ============================================================ */
  function init() {
    if (!load(KEYS.seo)) save(KEYS.seo, SEED.seo);
    if (!load(KEYS.blogs)) save(KEYS.blogs, SEED.blogs);
    if (!load(KEYS.testimonials)) save(KEYS.testimonials, SEED.testimonials);
    if (!load(KEYS.caseStudies)) save(KEYS.caseStudies, SEED.caseStudies);
    if (!load(KEYS.portfolio)) save(KEYS.portfolio, SEED.portfolio);
  }

  /* ============================================================
     AUTH
  ============================================================ */
  const AUTH_PASSWORD = 'sanna2026';
  const auth = {
    login(password) {
      if (password === AUTH_PASSWORD) {
        save(KEYS.auth, { loggedIn: true, ts: nowISO() });
        return true;
      }
      return false;
    },
    logout() {
      localStorage.removeItem(KEYS.auth);
    },
    isLoggedIn() {
      const s = load(KEYS.auth);
      return !!(s && s.loggedIn);
    },
    requireAuth() {
      if (!this.isLoggedIn()) {
        window.location.href = '../admin/index.html';
      }
    },
  };

  /* ============================================================
     SEO MODULE
  ============================================================ */
  const seo = {
    getAll() {
      return load(KEYS.seo) || {};
    },
    getPage(page) {
      const all = this.getAll();
      return all[page] || { title: '', description: '' };
    },
    setPage(page, title, description) {
      const all = this.getAll();
      all[page] = { title, description };
      save(KEYS.seo, all);
    },
    getCurrentPageKey() {
      const path = window.location.pathname;
      const file = path.split('/').pop() || 'index.html';
      return file || 'index.html';
    },
    injectCurrentPage() {
      const pageKey = this.getCurrentPageKey();
      const data = this.getPage(pageKey);
      if (data.title) {
        document.title = data.title;
      }
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.name = 'description';
        document.head.appendChild(metaDesc);
      }
      if (data.description) {
        metaDesc.content = data.description;
      }
    },
  };

  /* ============================================================
     BLOGS MODULE
  ============================================================ */
  const blogs = {
    list() {
      return load(KEYS.blogs) || [];
    },
    published() {
      return this.list().filter(b => b.published);
    },
    get(id) {
      return this.list().find(b => b.id === id) || null;
    },
    getBySlug(slug) {
      return this.list().find(b => b.slug === slug) || null;
    },
    create(data) {
      const items = this.list();
      const item = { id: uid(), createdAt: nowISO(), updatedAt: nowISO(), published: false, ...data };
      items.unshift(item);
      save(KEYS.blogs, items);
      return item;
    },
    update(id, data) {
      const items = this.list();
      const idx = items.findIndex(b => b.id === id);
      if (idx === -1) return null;
      items[idx] = { ...items[idx], ...data, updatedAt: nowISO() };
      save(KEYS.blogs, items);
      return items[idx];
    },
    delete(id) {
      const items = this.list().filter(b => b.id !== id);
      save(KEYS.blogs, items);
    },
    categories() {
      const cats = [...new Set(this.list().map(b => b.category).filter(Boolean))];
      return cats;
    },
  };

  /* ============================================================
     TESTIMONIALS MODULE
  ============================================================ */
  const testimonials = {
    list() {
      return load(KEYS.testimonials) || [];
    },
    get(id) {
      return this.list().find(t => t.id === id) || null;
    },
    create(data) {
      const items = this.list();
      const item = { id: uid(), createdAt: nowISO(), rating: 5, ...data };
      items.unshift(item);
      save(KEYS.testimonials, items);
      return item;
    },
    update(id, data) {
      const items = this.list();
      const idx = items.findIndex(t => t.id === id);
      if (idx === -1) return null;
      items[idx] = { ...items[idx], ...data };
      save(KEYS.testimonials, items);
      return items[idx];
    },
    delete(id) {
      const items = this.list().filter(t => t.id !== id);
      save(KEYS.testimonials, items);
    },
  };

  /* ============================================================
     CASE STUDIES MODULE
  ============================================================ */
  const caseStudies = {
    list() {
      return load(KEYS.caseStudies) || [];
    },
    get(id) {
      return this.list().find(c => c.id === id) || null;
    },
    create(data) {
      const items = this.list();
      const item = { id: uid(), createdAt: nowISO(), featured: false, results: [], tags: [], ...data };
      items.unshift(item);
      save(KEYS.caseStudies, items);
      return item;
    },
    update(id, data) {
      const items = this.list();
      const idx = items.findIndex(c => c.id === id);
      if (idx === -1) return null;
      items[idx] = { ...items[idx], ...data };
      save(KEYS.caseStudies, items);
      return items[idx];
    },
    delete(id) {
      const items = this.list().filter(c => c.id !== id);
      save(KEYS.caseStudies, items);
    },
    industries() {
      return [...new Set(this.list().map(c => c.industry).filter(Boolean))];
    },
  };

  /* ============================================================
     PORTFOLIO MODULE
  ============================================================ */
  const portfolio = {
    list() {
      return load(KEYS.portfolio) || [];
    },
    get(id) {
      return this.list().find(p => p.id === id) || null;
    },
    create(data) {
      const items = this.list();
      const item = { id: uid(), createdAt: nowISO(), featured: false, techStack: [], ...data };
      items.unshift(item);
      save(KEYS.portfolio, items);
      return item;
    },
    update(id, data) {
      const items = this.list();
      const idx = items.findIndex(p => p.id === id);
      if (idx === -1) return null;
      items[idx] = { ...items[idx], ...data };
      save(KEYS.portfolio, items);
      return items[idx];
    },
    delete(id) {
      const items = this.list().filter(p => p.id !== id);
      save(KEYS.portfolio, items);
    },
    categories() {
      return [...new Set(this.list().map(p => p.category).filter(Boolean))];
    },
  };

  /* ============================================================
     EXPOSE GLOBAL
  ============================================================ */
  init();

  window.SannaCMS = { auth, seo, blogs, testimonials, caseStudies, portfolio };

})();
