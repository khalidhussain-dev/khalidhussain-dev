// Shared copy for the Services and FAQ sections.
// vite.config.js also reads this file to build the structured data (JSON-LD)
// in index.html, so search engines and AI assistants see the same text as visitors.

export const SITE_URL = 'https://khalidhussain-dev.github.io/khalidhussain-dev/';

export const engagements = [
    { title: 'Contract', desc: 'Join your team for a set period, full-time or part-time hours, fully remote.' },
    { title: 'Project-based', desc: 'A fixed scope with clear milestones, from first build to production launch.' },
    { title: 'Retainer', desc: 'Ongoing hours each month for new features, automations and maintenance.' },
    { title: 'Full-time remote', desc: 'Open to the right full-time AI engineering or full stack role.' },
];

export const services = [
    {
        id: 'automation',
        title: 'AI Automation & Workflows',
        summary: 'Automations in n8n, Make.com and Zapier that move data between your tools and let AI handle the repetitive steps.',
        deliverables: ['Lead capture, follow-ups and CRM updates', 'Document, email and report processing with LLMs', 'Webhooks and API integrations between your tools'],
        proof: 'Zintari AI call-to-lead automation',
    },
    {
        id: 'agents',
        title: 'AI Agents & Voice Assistants',
        summary: 'Chat and voice agents built on LLMs that answer questions, qualify leads, book appointments and hand off to your team.',
        deliverables: ['Inbound and outbound AI calling', 'LangChain and LangGraph agent workflows', 'RAG over your own documents and data'],
        proof: 'Zintari AI voice agents in production',
    },
    {
        id: 'ml',
        title: 'Machine Learning & Deep Learning',
        summary: 'Custom models for text, images and recommendations, trained on your data, evaluated properly and served behind an API.',
        deliverables: ['NLP, classification and sentiment analysis', 'Recommendation and ranking systems', 'Computer vision and face recognition'],
        proof: 'CareerTrust NLP and face recognition',
    },
    {
        id: 'saas',
        title: 'AI SaaS & Full Stack Web Apps',
        summary: 'Multi-tenant SaaS products and web apps with dashboards, billing and integrations, from first version to launch.',
        deliverables: ['React, Next.js and NestJS builds', 'Stripe subscriptions and payments', 'Deployment on Azure, Railway or Vercel'],
        proof: 'Zintari AI, Drip N Dry, Big Break Snooker',
    },
    {
        id: 'claude',
        title: 'Claude Code Automation',
        summary: 'I set up Claude Code as an engineering teammate, so your developers ship faster with AI that follows your codebase and rules.',
        deliverables: ['Custom skills, subagents and hooks for your workflows', 'MCP connections to your tools, docs and data', 'Automated code review, fixes and CI tasks'],
        proof: 'My daily workflow for shipping client builds',
    },
    {
        id: 'systems',
        title: 'Software Systems & Mobile Apps',
        summary: 'Offline-first desktop and point-of-sale systems with real-time sync, plus mobile apps taken through App Store and Google Play release.',
        deliverables: ['Electron desktop apps with local SQLite', 'React Native, Expo and native Kotlin apps', 'Admin portals, reporting and real-time sync'],
        proof: 'Big Break EPOS, Splitly, YeboNadi',
    },
];

export const faqs = [
    {
        q: 'Who is Khalid Hussain?',
        a: 'Khalid Hussain is an AI Engineer, AI automation expert and Full Stack Developer based in Lahore, Pakistan, working remotely with clients worldwide. His core expertise is machine learning and deep learning, which he ships through LLM agents, automations and full stack products. He works as a Full Stack Developer at HyperLogic and holds a B.S. in Computer Science from Sukkur IBA University.',
    },
    {
        q: 'Is Khalid Hussain available for contract or project-based work?',
        a: 'Yes. Khalid is available for contract work, fixed-scope projects and monthly retainers, and is open to full-time remote roles. He works with teams in any time zone.',
    },
    {
        q: 'What AI services does Khalid offer?',
        a: 'AI automation with n8n, Make.com and Zapier; AI chat and voice agents built with Azure OpenAI, LangChain and LangGraph; custom machine learning and deep learning models for NLP, recommendations and computer vision; Claude Code automation for engineering teams; and full stack AI SaaS products built with React, Next.js and NestJS.',
    },
    {
        q: 'Which AI and automation tools does Khalid use?',
        a: 'Claude Code, n8n, Make.com, Zapier, LangChain, LangGraph, Azure OpenAI, the OpenAI API, Azure Speech, Hugging Face Transformers, PyTorch, TensorFlow, scikit-learn, OpenCV and FastAPI.',
    },
    {
        q: 'Does Khalid offer Claude Code automation?',
        a: 'Yes. Khalid uses Claude Code every day to build and ship software, and sets it up for other teams: custom skills, subagents and hooks, MCP connections to their tools and data, and automated code review and CI tasks.',
    },
    {
        q: 'What machine learning work has Khalid done?',
        a: 'For CareerTrust he built transformer-based resume parsing and job recommendations, DistilBERT aspect-based sentiment analysis to score employer reputation, and face recognition with OpenCV and InsightFace for identity checks. For Zintari AI he built pipelines that turn AI call transcripts into structured leads, bookings and quotes.',
    },
    {
        q: 'What has Khalid built?',
        a: 'Zintari AI, a multi-tenant SaaS with AI voice agents; Big Break EPOS, an offline-first point-of-sale suite with a desktop app, admin portal and QR ordering; Drip N Dry, a laundrette booking platform with Stripe payments; and Splitly, an expense tracker app live on Google Play, among others.',
    },
    {
        q: 'How do I hire Khalid for a project?',
        a: 'Send a short brief through the contact form on this page, by email or on LinkedIn, covering your goal, timeline and budget range. Khalid replies within one to two working days and suggests a fixed-price or hourly plan.',
    },
];
