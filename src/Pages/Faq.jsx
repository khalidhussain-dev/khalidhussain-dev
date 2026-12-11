import { ArrowRight, Briefcase, Clock3, Globe2, MapPin, MessageCircleQuestion, Plus } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import EnquiryModal from '../components/EnquiryModal';
import { faqs } from '../data/site';

const facts = [
    { Icon: MapPin, label: 'Based in', value: 'Lahore, Pakistan' },
    { Icon: Globe2, label: 'Works with', value: 'Teams worldwide, remote' },
    { Icon: Briefcase, label: 'Available for', value: 'Contract, project & retainer' },
    { Icon: Clock3, label: 'Replies within', value: '1 to 2 working days' },
];

const Faq = () => {
    const containerRef = useRef(null);
    const [open, setOpen] = useState(0);
    const [enquiry, setEnquiry] = useState(false);
    const closeEnquiry = useCallback(() => setEnquiry(false), []);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) entry.target.classList.add('visible');
                    else entry.target.classList.remove('visible');
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );
        const elements = containerRef.current?.querySelectorAll('.scroll-trigger');
        elements?.forEach(el => observer.observe(el));
        return () => elements?.forEach(el => observer.unobserve(el));
    }, []);

    return (
        <section id="faq" aria-labelledby="faq-heading" className="py-20 relative overflow-x-clip" style={{ backgroundColor: "#F4EEDD" }}>
            <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 15% 30%, rgba(168,120,27,0.07), transparent 55%)' }} />

            <div ref={containerRef} className="container mx-auto px-6 relative z-10">
                <div className="scroll-trigger animate-fade-in text-center mb-12">
                    <p className="text-sm font-semibold uppercase mb-3" style={{ color: '#8A7E63', letterSpacing: '0.2em' }}>
                        Good to know
                    </p>
                    <h2
                        id="faq-heading"
                        className="text-4xl md:text-5xl font-bold section-ruled-header inline-block"
                        style={{
                            background: 'linear-gradient(135deg, #A8781B, #7A560F)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text'
                        }}
                    >
                        Frequently Asked Questions
                    </h2>
                    <p className="mt-6 max-w-2xl mx-auto" style={{ color: '#4E4635' }}>
                        Quick answers about my work, the tools I use and how we can work together.
                    </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-8 max-w-6xl mx-auto items-start">
                    {/* Quick facts + CTA */}
                    <aside
                        className="scroll-trigger lg:col-span-4 lg:sticky lg:top-24 rounded-2xl p-6 overflow-hidden relative"
                        style={{ background: 'linear-gradient(160deg, #221C12 0%, #2B2214 60%, #1A140C 100%)', boxShadow: '0 18px 44px rgba(34,28,18,0.25)' }}
                    >
                        <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(214,188,110,0.18), transparent 70%)' }} />
                        <div className="relative">
                            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: 'linear-gradient(135deg, #D6BC6E, #A8781B)' }}>
                                <MessageCircleQuestion size={24} color="#1E180F" />
                            </div>
                            <h3 className="text-xl font-bold mb-1.5" style={{ color: '#FCF8EC' }}>Quick facts</h3>
                            <p className="text-sm mb-5" style={{ color: '#B9AC8F' }}>The essentials before we talk.</p>

                            <dl className="space-y-3 mb-6">
                                {facts.map((fact) => {
                                    const { Icon, label, value } = fact;
                                    return (
                                    <div key={label} className="flex items-start gap-3 rounded-lg p-3" style={{ backgroundColor: 'rgba(252,248,236,0.05)', border: '1px solid rgba(214,188,110,0.18)' }}>
                                        <Icon size={16} className="mt-0.5 flex-shrink-0" style={{ color: '#D6BC6E' }} />
                                        <div>
                                            <dt className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: '#8A7E63' }}>{label}</dt>
                                            <dd className="text-sm font-medium" style={{ color: '#FCF8EC' }}>{value}</dd>
                                        </div>
                                    </div>
                                    );
                                })}
                            </dl>

                            <button
                                type="button"
                                onClick={() => setEnquiry(true)}
                                className="w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover-lift active:scale-95"
                                style={{ background: 'linear-gradient(135deg, #D6BC6E, #A8781B)', color: '#1E180F' }}
                            >
                                Start a project <ArrowRight size={16} />
                            </button>
                            <a
                                href="#contact"
                                className="mt-2.5 w-full py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center transition-colors duration-300"
                                style={{ color: '#E4DAC2', border: '1px solid rgba(214,188,110,0.25)' }}
                                onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(214,188,110,0.1)'}
                                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                            >
                                Ask a different question
                            </a>
                        </div>
                    </aside>

                    {/* Questions */}
                    <div className="lg:col-span-8 space-y-3">
                        {faqs.map(({ q, a }, i) => {
                            const isOpen = open === i;
                            return (
                                <div
                                    key={q}
                                    className="scroll-trigger faq-item rounded-xl border overflow-hidden relative"
                                    style={{
                                        backgroundColor: isOpen ? '#FFFDF6' : '#FCF8EC',
                                        borderColor: isOpen ? '#A8781B' : '#D9CFB6',
                                        boxShadow: isOpen ? '0 12px 30px rgba(168,120,27,0.14)' : '0 2px 10px rgba(168,120,27,0.05)',
                                    }}
                                >
                                    {/* Brass bar on the open question */}
                                    <span
                                        className="absolute left-0 top-0 bottom-0 w-1 transition-transform duration-300 origin-top"
                                        style={{ background: 'linear-gradient(to bottom, #D6BC6E, #A8781B)', transform: isOpen ? 'scaleY(1)' : 'scaleY(0)' }}
                                    />
                                    <h3>
                                        <button
                                            type="button"
                                            aria-expanded={isOpen}
                                            aria-controls={`faq-answer-${i}`}
                                            id={`faq-question-${i}`}
                                            onClick={() => setOpen(isOpen ? -1 : i)}
                                            className="w-full flex items-center gap-4 px-5 py-4 text-left"
                                        >
                                            <span
                                                className="text-xs font-bold tabular-nums w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-300"
                                                style={{
                                                    backgroundColor: isOpen ? '#A8781B' : 'rgba(168,120,27,0.1)',
                                                    color: isOpen ? '#FCF8EC' : '#7A560F',
                                                }}
                                            >
                                                {String(i + 1).padStart(2, '0')}
                                            </span>
                                            <span className="flex-1 font-semibold" style={{ color: '#221C12' }}>{q}</span>
                                            <span
                                                className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300"
                                                style={{
                                                    border: `1.5px solid ${isOpen ? '#A8781B' : '#D9CFB6'}`,
                                                    color: '#A8781B',
                                                    transform: isOpen ? 'rotate(45deg)' : 'none',
                                                }}
                                            >
                                                <Plus size={15} />
                                            </span>
                                        </button>
                                    </h3>
                                    {/* Answers stay in the DOM (only visually collapsed) so crawlers can read them */}
                                    <div
                                        id={`faq-answer-${i}`}
                                        role="region"
                                        aria-labelledby={`faq-question-${i}`}
                                        className="grid transition-all duration-300"
                                        style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                                    >
                                        <p
                                            className="overflow-hidden text-sm leading-relaxed pl-[4.25rem] pr-6"
                                            style={{ color: '#4E4635', paddingBottom: isOpen ? '1.2rem' : 0, opacity: isOpen ? 1 : 0, transition: 'opacity 0.3s ease' }}
                                        >
                                            {a}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {enquiry && <EnquiryModal engagement="Project-based" onClose={closeEnquiry} />}
        </section>
    );
};

export default Faq;
