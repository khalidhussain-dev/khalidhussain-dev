import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Menu, X, Code2 } from 'lucide-react';

const navItems = [
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
    { name: 'Experience', id: 'experience' },
    { name: 'Education', id: 'education' },
    { name: 'FAQ', id: 'faq' },
    { name: 'Contact', id: 'contact' },
];

// Sections with a dark background: the header switches to its dark style over them
const DARK_SECTIONS = new Set(['services']);
const NAV_HEIGHT = 80;

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [current, setCurrent] = useState('home'); // section under the header
    const [progress, setProgress] = useState(0);    // 0..1 scroll progress
    const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false });
    const linkRefs = useRef({});
    const menuRef = useRef(null);

    // Track scroll position, the section under the header and overall progress
    useEffect(() => {
        let frame = 0;
        const update = () => {
            frame = 0;
            const y = window.scrollY;
            setIsScrolled(y > 20);
            const max = document.documentElement.scrollHeight - window.innerHeight;
            setProgress(max > 0 ? Math.min(1, y / max) : 0);

            let found = 'home';
            for (const el of document.querySelectorAll('main section[id]')) {
                if (el.getBoundingClientRect().top <= NAV_HEIGHT + 1) found = el.id;
                else break;
            }
            // At the very bottom, the last section counts as current even if it's short
            if (max > 0 && y >= max - 4) found = 'contact';
            setCurrent(found);
        };
        const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            cancelAnimationFrame(frame);
        };
    }, []);

    // Slide the underline to the active link
    useLayoutEffect(() => {
        const measure = () => {
            const link = linkRefs.current[current];
            if (!link || !menuRef.current) {
                setIndicator(i => ({ ...i, visible: false }));
                return;
            }
            setIndicator({ left: link.offsetLeft + 12, width: link.offsetWidth - 24, visible: true });
        };
        measure();
        window.addEventListener('resize', measure);
        return () => window.removeEventListener('resize', measure);
    }, [current]);

    const dark = DARK_SECTIONS.has(current) && !isMobileMenuOpen;
    const activeLabel = navItems.find(n => n.id === current)?.name;

    return (
        <nav
            className={`site-nav fixed top-0 w-full z-50 ${isScrolled ? 'is-scrolled' : ''} ${dark ? 'is-dark' : ''}`}
            aria-label="Main"
        >
            <div className="container mx-auto px-6">
                <div className="flex items-center justify-between h-20">
                    <a
                        href="#home"
                        className="text-2xl font-bold hover:scale-105 transition-all duration-500 ease-out animate-slide-in-left flex items-center gap-2.5 group transform-gpu"
                    >
                        <div
                            className="w-9 h-9 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-all duration-500 ease-out"
                            style={{
                                background: 'linear-gradient(135deg, #A8781B, #D6BC6E)',
                                boxShadow: '0 2px 10px rgba(168, 120, 27, 0.2)',
                                transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)'
                            }}
                        >
                            <Code2 size={20} style={{ color: '#FCF8EC' }} />
                        </div>
                        <span className="nav-brand hidden sm:inline">Khalid</span>
                        {/* Current section, shown next to the name on small screens */}
                        {activeLabel && (
                            <span key={activeLabel} className="nav-current lg:hidden text-sm font-semibold animate-fade-in">
                                / {activeLabel}
                            </span>
                        )}
                    </a>

                    {/* Desktop Menu */}
                    <div ref={menuRef} className="hidden lg:flex items-center gap-0.5 relative">
                        {navItems.map((item, index) => (
                            <a
                                key={item.id}
                                ref={el => { linkRefs.current[item.id] = el; }}
                                href={`#${item.id}`}
                                aria-current={current === item.id ? 'location' : undefined}
                                className={`nav-link px-3 xl:px-4 py-2 rounded-lg font-medium animate-fade-in ${current === item.id ? 'is-active' : ''}`}
                                style={{ animationDelay: `${index * 0.06}s` }}
                            >
                                {item.name}
                            </a>
                        ))}
                        {/* Sliding underline under the current section */}
                        <span
                            className="nav-indicator"
                            style={{
                                transform: `translateX(${indicator.left}px)`,
                                width: indicator.width,
                                opacity: indicator.visible ? 1 : 0,
                            }}
                        />
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="nav-toggle lg:hidden transition-all duration-300 cursor-pointer hover:scale-110"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={isMobileMenuOpen}
                    >
                        {isMobileMenuOpen ? <X size={28} className="animate-rotate-in" /> : <Menu size={28} className="animate-rotate-in" />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div
                        className="lg:hidden py-4 px-4 backdrop-blur-lg rounded-b-2xl animate-slide-up shadow-xl space-y-1 border-b"
                        style={{ backgroundColor: 'rgba(252, 248, 236, 0.98)', borderColor: '#B9AC8F' }}
                    >
                        {navItems.map((item, index) => (
                            <a
                                key={item.id}
                                href={`#${item.id}`}
                                aria-current={current === item.id ? 'location' : undefined}
                                className={`nav-mobile-link block py-3 px-4 rounded-lg font-medium animate-fade-in ${current === item.id ? 'is-active' : ''}`}
                                style={{ animationDelay: `${index * 0.05}s` }}
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <span className="flex items-center gap-2.5">
                                    <span className="nav-mobile-dot" />
                                    {item.name}
                                </span>
                            </a>
                        ))}
                    </div>
                )}
            </div>

            {/* Scroll progress */}
            <div className="nav-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
        </nav>
    );
};

export default Navbar;
