import { Briefcase, Calendar, ExternalLink } from 'lucide-react';
import { useEffect, useRef } from 'react';

const Experience = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    } else {
                        entry.target.classList.remove('visible');
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );

        const elements = containerRef.current?.querySelectorAll('.scroll-trigger, .scroll-fade-in-left');
        elements?.forEach(el => observer.observe(el));

        return () => {
            elements?.forEach(el => observer.unobserve(el));
        };
    }, []);

    // ── Newest first ───────────────────────────────────────────────────────────
    const experiences = [
        {
            title: 'Full Stack Developer',
            company: 'HyperLogic',
            companyType: 'Hybrid',
            period: 'Nov 2025 – Present',
            accentColor: '#A8781B',
            isCurrent: true,
            description: [
                'Deliver production web platforms, a 4-app EPOS software suite and mobile apps across venue management, digital media, retail and personal finance, covering frontend, backend, database, integrations and deployment.',
                'Co-built Big Break Snooker as one of 2 engineers, owning online booking, dynamic pricing, scheduling, database design, REST APIs and payments through to production.',
                'Built Big Break EPOS end to end, an offline-first venue suite of 4 connected apps (Electron desktop EPOS, web Admin Portal, NestJS central server and QR ordering portal) synced in real time with Socket.IO, handling per-minute billing, prepaid time, stock, receipt printing and sales reports.',
                'Delivered the Hypno Switch subscription platform with authentication, payments, media delivery and admin workflows.',
                'Built Scentello, a premium showcase website for luxury fragrance vending machines in Next.js, Redux and Framer Motion, with SEO-optimised, fast-loading pages that work on every device.',
                'Built and published Splitly to Google Play, an offline-first expense tracker and bill splitter in React Native and Expo with SQLite, fair splits and settlements across 33+ currencies, PDF reports and AdMob, plus its marketing website.',
                'Built NoteNova, a native Android notes app in Kotlin with Jetpack Compose, Room, MVVM and Coroutines.',
            ],
            technologies: ['React.js', 'Next.js', 'NestJS', 'Node.js', 'PostgreSQL', 'Stripe', 'Redux', 'Framer Motion', 'Electron', 'SQLite', 'Prisma ORM', 'Socket.IO', 'React Native', 'Expo', 'Kotlin', 'Jetpack Compose'],
            liveLinks: [
                { label: 'Big Break Snooker', url: 'https://www.bigbreaksnooker.co.uk/' },
                { label: 'Hypno Switch', url: 'https://hypnoswitch.app/' },
                { label: 'Scentello', url: 'https://scentello.co.uk/' },
                { label: 'Splitly App', url: 'https://play.google.com/store/apps/details?id=com.splitly.expense' },
            ]
        },
        {
            title: 'Full Stack & AI Developer',
            company: 'Contract Work',
            companyType: 'Remote',
            period: 'Dec 2025 – Present',
            accentColor: '#2E7D4F',
            isCurrent: true,
            description: [
                'Deliver end-to-end builds for clients on a contract basis, from scoping and architecture to production launch and ongoing support.',
                'Co-built Zintari AI, a multi-tenant AI SaaS platform, as one of 2 engineers. Its LLM voice agents answer inbound calls and make outbound ones, then create leads, book appointments and trigger quotes automatically.',
                'Owned the Zintari AI frontend architecture, a 9-language UI managed through Strapi, authentication, Stripe payments, calendar scheduling and production deployment, and integrated 8+ services including Azure OpenAI, Azure Speech, Azure Communication Services, Stripe Connect, Google Calendar, Outlook and Apple Calendar.',
                'Published 2 React Native apps to the App Store and Google Play: the Zintari mobile app (AI call activity, leads, scheduling, invoicing and real-time notifications in 9+ languages) and YeboNadi, an encrypted audio evidence recorder with chunked uploads and subscriptions.',
                'Built Drip N Dry end to end, a laundrette collection and delivery booking platform in Next.js with Stripe pay-first checkout and webhooks, an admin operations dashboard, role-based access and Microsoft Graph email, deployed on Railway.',
            ],
            technologies: ['Azure OpenAI', 'Azure Speech Services', 'Azure Communication Services', 'React.js', 'Next.js', 'NestJS', 'PostgreSQL', 'Redis', 'Prisma ORM', 'Stripe Connect', 'Strapi CMS', 'React Native', 'Railway'],
            liveLinks: [
                { label: 'Zintari AI', url: 'https://portal.zintariai.com/' },
                { label: 'Zintari Marketing', url: 'https://www.zintariai.com/' },
                { label: 'Drip N Dry', url: 'https://www.dripndry.co.uk/' },
                { label: 'YeboNadi App', url: 'https://apps.apple.com/pk/app/yebonadi/id6760420574' },
            ]
        },
    ];

    return (
        <section
            id="experience"
            className="py-20 relative overflow-hidden"
            style={{ backgroundColor: '#F4EEDD' }}
        >
            {/* Subtle ruled paper texture */}
            <div
                className="absolute inset-0 opacity-15 pointer-events-none"
                style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 36px, #D9CFB6 36px, #D9CFB6 37px)'
                }}
            />
            <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(circle at 50% 50%, rgba(47, 111, 168, 0.04), transparent 70%)' }}
            />

            <div ref={containerRef} className="container mx-auto px-6 relative z-10">
                <div className="scroll-trigger animate-fade-in stagger-1 text-center mb-16">
                    <p
                        className="text-sm font-semibold uppercase tracking-widest mb-3"
                        style={{ color: '#8A7E63', letterSpacing: '0.2em' }}
                    >
                        Professional Journey
                    </p>
                    <h2
                        className="text-4xl md:text-5xl font-bold section-ruled-header inline-block"
                        style={{
                            background: 'linear-gradient(135deg, #A8781B, #7A560F)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text'
                        }}
                    >
                        Experience
                    </h2>
                    <p className="mt-6 max-w-2xl mx-auto animate-blur-in stagger-2" style={{ color: '#4E4635' }}>
                        Shipping AI-powered SaaS and production web platforms for real businesses
                    </p>
                </div>

                {/* Timeline */}
                <div className="max-w-4xl mx-auto space-y-8 relative">
                    {/* Vertical timeline line */}
                    <div
                        className="absolute left-0 top-0 bottom-0 w-px hidden md:block"
                        style={{
                            background: 'linear-gradient(to bottom, #A8781B, rgba(168,120,27,0.1))',
                            left: '-24px'
                        }}
                    />

                    {experiences.map((exp, index) => (
                        <div
                            key={index}
                            className="scroll-trigger scroll-fade-in-left p-8 rounded-xl border transition-all duration-500 card-brass-rule relative"
                            style={{
                                backgroundColor: '#FCF8EC',
                                borderColor: index === 0 ? 'rgba(168,120,27,0.4)' : '#D9CFB6',
                                boxShadow: index === 0
                                    ? '0 4px 24px rgba(168, 120, 27, 0.14)'
                                    : '0 2px 16px rgba(168, 120, 27, 0.07)'
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.borderColor = exp.accentColor;
                                e.currentTarget.style.boxShadow = `0 16px 40px rgba(168, 120, 27, 0.14)`;
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.borderColor = index === 0 ? 'rgba(168,120,27,0.4)' : '#D9CFB6';
                                e.currentTarget.style.boxShadow = index === 0
                                    ? '0 4px 24px rgba(168, 120, 27, 0.14)'
                                    : '0 2px 16px rgba(168, 120, 27, 0.07)';
                            }}
                        >
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-5 gap-3">
                                <div>
                                    <h3
                                        className="text-xl font-bold mb-0.5 flex items-center gap-2"
                                        style={{ color: '#221C12' }}
                                    >
                                        <Briefcase size={20} style={{ color: exp.accentColor }} />
                                        {exp.title}
                                    </h3>
                                    <p className="font-bold text-base" style={{ color: exp.accentColor }}>
                                        {exp.company}
                                    </p>
                                    <p className="text-xs mt-0.5" style={{ color: '#8A7E63' }}>
                                        {exp.companyType}
                                    </p>
                                </div>
                                <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
                                    {exp.isCurrent && (
                                        <span
                                            className="px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
                                            style={{ backgroundColor: 'rgba(46,125,79,0.12)', color: '#2E7D4F', border: '1px solid rgba(46,125,79,0.3)' }}
                                        >
                                            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: '#2E7D4F' }} />
                                            Current
                                        </span>
                                    )}
                                    <div
                                        className="flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold"
                                        style={{ borderColor: '#D9CFB6', color: '#4E4635', backgroundColor: '#EAE1CA' }}
                                    >
                                        <Calendar size={13} />
                                        {exp.period}
                                    </div>
                                </div>
                            </div>

                            {/* Hairline rule */}
                            <div className="mb-4 h-px" style={{ backgroundColor: '#D9CFB6' }} />

                            <ul className="space-y-2.5 mb-5">
                                {exp.description.map((item, i) => (
                                    <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed" style={{ color: '#4E4635' }}>
                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: exp.accentColor }} />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* Live links */}
                            {exp.liveLinks.length > 0 && (
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {exp.liveLinks.map(({ label, url }) => (
                                        <a
                                            key={label}
                                            href={url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-all duration-300 hover:scale-105"
                                            style={{ borderColor: exp.accentColor, color: exp.accentColor }}
                                            onMouseEnter={e => { e.currentTarget.style.backgroundColor = exp.accentColor; e.currentTarget.style.color = '#FCF8EC'; }}
                                            onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = exp.accentColor; }}
                                        >
                                            <ExternalLink size={10} /> {label}
                                        </a>
                                    ))}
                                </div>
                            )}

                            {/* Tech tags */}
                            <div className="flex flex-wrap gap-2">
                                {exp.technologies.map((tech, ti) => (
                                    <span
                                        key={ti}
                                        className="px-2.5 py-1 text-xs rounded border hover:scale-105 transition-all duration-200 cursor-default"
                                        style={{
                                            backgroundColor: 'rgba(168,120,27,0.07)',
                                            color: '#7A560F',
                                            borderColor: 'rgba(168,120,27,0.2)'
                                        }}
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
