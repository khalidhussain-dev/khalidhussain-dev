import { ArrowRight, Bot, BrainCircuit, Check, Code2, Download, Server, Terminal, Workflow } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import EnquiryModal from '../components/EnquiryModal';
import { Resume } from '../assets';
import { engagements, services } from '../data/site';

const icons = {
    automation: Workflow,
    agents: Bot,
    ml: BrainCircuit,
    saas: Code2,
    claude: Terminal,
    systems: Server,
};

const C = {
    text: '#FCF8EC',
    body: '#E4DAC2',
    muted: '#B9AC8F',
    brass: '#D6BC6E',
    brassDeep: '#A8781B',
    line: 'rgba(214, 188, 110, 0.22)',
};

const Services = () => {
    const containerRef = useRef(null);
    const [enquiry, setEnquiry] = useState(null);
    const closeEnquiry = useCallback(() => setEnquiry(null), []);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) entry.target.classList.add('visible');
                    else entry.target.classList.remove('visible');
                });
            },
            { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
        );
        const elements = containerRef.current?.querySelectorAll('.scroll-trigger, .scroll-scale-in');
        elements?.forEach(el => observer.observe(el));
        return () => elements?.forEach(el => observer.unobserve(el));
    }, []);

    return (
        <section
            id="services"
            aria-labelledby="services-heading"
            className="py-20 relative overflow-hidden"
            style={{ background: 'linear-gradient(160deg, #221C12 0%, #2B2214 55%, #1A140C 100%)' }}
        >
            <div className="absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(214,188,110,0.12), transparent 70%)' }} />
            <div className="absolute -bottom-40 -right-24 w-[30rem] h-[30rem] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(46,125,79,0.12), transparent 70%)' }} />

            <div ref={containerRef} className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="scroll-trigger animate-fade-in text-center mb-12">
                    <p className="text-sm font-semibold uppercase mb-3" style={{ color: C.muted, letterSpacing: '0.2em' }}>
                        Hire me
                    </p>
                    <h2
                        id="services-heading"
                        className="text-4xl md:text-5xl font-bold section-ruled-header inline-block"
                        style={{
                            background: `linear-gradient(135deg, ${C.brass}, ${C.brassDeep})`,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text'
                        }}
                    >
                        Services
                    </h2>
                    <p className="mt-6 max-w-2xl mx-auto text-lg leading-relaxed" style={{ color: C.body }}>
                        I help companies put AI to work: automations that save hours every week, agents that talk to
                        customers, and machine learning models that sit inside real products.
                    </p>
                </div>

                {/* Engagement models */}
                <div className="scroll-trigger max-w-5xl mx-auto mb-12 rounded-2xl p-5 sm:p-6" style={{ backgroundColor: 'rgba(0,0,0,0.22)', border: `1px solid ${C.line}` }}>
                    <div className="flex flex-wrap items-center justify-center gap-2 mb-5">
                        <span className="w-2 h-2 rounded-full suite-pulse" style={{ backgroundColor: '#7FC99A' }} />
                        <span className="text-sm font-semibold" style={{ color: '#7FC99A' }}>Available now · remote, worldwide</span>
                    </div>
                    <p className="text-center text-sm mb-5 -mt-2" style={{ color: C.muted }}>Choose how you'd like to work together to send a quick enquiry.</p>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {engagements.map(({ title, desc }) => (
                            <button
                                key={title}
                                type="button"
                                onClick={() => setEnquiry(title)}
                                aria-haspopup="dialog"
                                className="engagement-card group text-left rounded-xl p-4 flex flex-col"
                            >
                                <h3 className="text-sm font-bold uppercase tracking-wider mb-1.5" style={{ color: C.brass, letterSpacing: '0.1em' }}>{title}</h3>
                                <p className="text-sm leading-relaxed mb-3" style={{ color: C.muted }}>{desc}</p>
                                <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold engagement-cta" style={{ color: C.brass }}>
                                    Enquire now <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Service cards */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                    {services.map((service) => {
                        const Icon = icons[service.id];
                        return (
                            <article
                                key={service.id}
                                className="scroll-trigger scroll-scale-in flex flex-col rounded-xl p-6 transition-all duration-500"
                                style={{ backgroundColor: 'rgba(252,248,236,0.04)', border: `1px solid ${C.line}` }}
                                onMouseEnter={e => { e.currentTarget.style.borderColor = C.brass; e.currentTarget.style.backgroundColor = 'rgba(214,188,110,0.08)'; }}
                                onMouseLeave={e => { e.currentTarget.style.borderColor = C.line; e.currentTarget.style.backgroundColor = 'rgba(252,248,236,0.04)'; }}
                            >
                                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ background: `linear-gradient(135deg, ${C.brass}, ${C.brassDeep})` }}>
                                    <Icon size={24} color="#1E180F" />
                                </div>
                                <h3 className="text-lg font-bold mb-2" style={{ color: C.text }}>{service.title}</h3>
                                <p className="text-sm leading-relaxed mb-4" style={{ color: C.body }}>{service.summary}</p>
                                <ul className="space-y-2 mb-5">
                                    {service.deliverables.map(item => (
                                        <li key={item} className="flex items-start gap-2 text-sm" style={{ color: C.muted }}>
                                            <Check size={14} className="mt-0.5 flex-shrink-0" style={{ color: C.brass }} />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <p className="mt-auto pt-4 text-xs" style={{ color: C.muted, borderTop: `1px solid ${C.line}` }}>
                                    <span className="font-semibold uppercase tracking-wider" style={{ color: C.brass }}>Proof: </span>
                                    {service.proof}
                                </p>
                            </article>
                        );
                    })}
                </div>

                {/* CTA */}
                <div className="scroll-trigger mt-12 flex flex-wrap justify-center gap-3">
                    <a
                        href="#contact"
                        className="px-7 py-3 rounded-lg font-semibold flex items-center gap-2 hover-lift active:scale-95"
                        style={{ background: `linear-gradient(135deg, ${C.brass}, ${C.brassDeep})`, color: '#1E180F', boxShadow: '0 4px 20px rgba(214,188,110,0.25)' }}
                    >
                        Start a project <ArrowRight size={18} />
                    </a>
                    <a
                        href={Resume}
                        download="Khalid_Hussain_Resume.pdf"
                        className="px-7 py-3 rounded-lg font-semibold flex items-center gap-2 border hover-lift active:scale-95 transition-all duration-300"
                        style={{ borderColor: C.line, color: C.text }}
                    >
                        <Download size={18} /> Download resume
                    </a>
                </div>
            </div>
            {enquiry && <EnquiryModal key={enquiry} engagement={enquiry} onClose={closeEnquiry} />}
        </section>
    );
};

export default Services;
