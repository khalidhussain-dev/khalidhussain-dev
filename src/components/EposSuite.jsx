import { LayoutDashboard, Monitor, QrCode, Server, Star, Layers, Check, Maximize2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

// ── Desktop EPOS ──
import eposDashboard from '../assets/epos/epos_dashboard.png';
import eposSessionStart from '../assets/epos/epos_session_start_prepay.png';
import eposAddProducts from '../assets/epos/epos_adding_products.png';
import eposEndSession from '../assets/epos/epos_end_session_popup.png';
import eposReceipt from '../assets/epos/epos_bill_reciept.png';
import eposQrOrder from '../assets/epos/epos_qr_order.png';
import eposPending from '../assets/epos/epos_pending_payments.png';

// ── Admin Portal ──
import adminLiveFloor from '../assets/epos/admin_live_floor.png';
import adminSales from '../assets/epos/admin_sales.png';
import adminRooms from '../assets/epos/admin_all_rooms.png';
import adminReports from '../assets/epos/admin_reports_excel_export.png';
import adminRoomQr from '../assets/epos/admin_room_qr.png';

// ── QR Ordering Portal ──
import qrMenu from '../assets/epos/qr_menu_page.png';
import qrItem from '../assets/epos/qr_menu_item_selected.png';
import qrPreview from '../assets/epos/qr_order_preview.png';
import qrList from '../assets/epos/qr_menu_list_view.png';
import qrProcessing from '../assets/epos/qr_order_processing.png';
import qrConfirmed from '../assets/epos/qr_order_confirmed.png';

const products = [
    {
        id: 'desktop',
        label: 'Desktop EPOS',
        short: 'EPOS',
        sub: 'Windows · Floor staff',
        Icon: Monitor,
        frame: 'window',
        frameTitle: 'Big Break EPOS · Staff',
        audience: 'For floor staff',
        about: 'The Windows app staff use all day on the venue floor. It runs offline first on a local SQLite database and syncs to the cloud in the background whenever the internet is available.',
        features: [
            'Live room timers with per-minute billing',
            'Prepaid play time, top-ups and split refunds',
            'Food and drink orders with stock checks',
            'Epson 80mm receipts and shift summaries',
        ],
        tech: ['Electron', 'React', 'TypeScript', 'SQLite', 'Socket.IO'],
        slides: [
            { images: [eposDashboard], caption: 'Live room dashboard with running timers and prepaid time left' },
            { images: [eposSessionStart], caption: 'Starting a session with prepaid play time' },
            { images: [eposAddProducts], caption: 'Adding food & drink to a room bill, with stock checks' },
            { images: [eposQrOrder], caption: 'Customer QR orders arriving for staff to confirm' },
            { images: [eposEndSession], caption: 'Ending a session with per-minute billing and automatic refunds' },
            { images: [eposReceipt], caption: 'Bill receipt for Epson 80mm thermal printing' },
            { images: [eposPending], caption: 'Due payments and unpaid bills' },
        ],
    },
    {
        id: 'admin',
        label: 'Admin Portal',
        short: 'Admin',
        sub: 'Web · Owners & managers',
        Icon: LayoutDashboard,
        frame: 'browser',
        frameTitle: 'Admin Portal',
        audience: 'For owners & managers',
        about: 'A web portal for running the venue from anywhere. It updates live as sessions start, bills are paid and stock moves on the floor.',
        features: [
            'Live floor view of every room and bill',
            'Bills to review, with bulk acknowledgement',
            'Rooms, products, stock and staff management',
            'Sales reports with Excel export',
        ],
        tech: ['React', 'TypeScript', 'Tailwind CSS', 'NestJS', 'PostgreSQL', 'ExcelJS'],
        slides: [
            { images: [adminLiveFloor], caption: 'Live floor view of every room, session and bill' },
            { images: [adminSales], caption: 'Sales dashboard with takings and payment split' },
            { images: [adminRooms], caption: 'Room and room type management' },
            { images: [adminReports], caption: 'Sales reports with Excel export' },
            { images: [adminRoomQr], caption: 'Replaceable QR code for every room' },
        ],
    },
    {
        id: 'qr',
        label: 'QR Ordering',
        short: 'QR',
        sub: 'Mobile web · Customers',
        Icon: QrCode,
        frame: 'phones',
        audience: 'For customers',
        about: 'Customers scan the QR code at their table and order food and drinks from their own phone, with no app to install.',
        features: [
            'Category menu in picture or list view',
            'Stock-aware ordering, so sold-out items are blocked',
            'Staff confirm each order before it hits the bill',
            'Live order tracking with sound alerts',
        ],
        tech: ['React', 'TypeScript', 'Tailwind CSS', 'Socket.IO'],
        slides: [
            { images: [qrMenu, qrItem, qrPreview], caption: 'Scan, browse the menu and build an order from the table' },
            { images: [qrList, qrProcessing, qrConfirmed], caption: 'Live order tracking until staff confirm it' },
        ],
    },
];

const suiteNodes = [
    { id: 'desktop', label: 'Desktop EPOS', detail: 'Electron · SQLite · offline-first', Icon: Monitor },
    { id: 'server', label: 'Central Server', detail: 'NestJS · Prisma · PostgreSQL', Icon: Server },
    { id: 'admin', label: 'Admin Portal', detail: 'React · TypeScript · Tailwind', Icon: LayoutDashboard },
    { id: 'qr', label: 'QR Ordering', detail: 'Mobile-first web ordering', Icon: QrCode },
];

const highlights = [
    'Offline-first EPOS with local SQLite and automatic background sync',
    'Real-time sync between EPOS, server and admin over Socket.IO',
    'Per-minute room billing, prepaid credit, top-ups and split refunds',
    'Stock-aware QR ordering sent to staff for confirmation',
    'Epson thermal receipts and Excel sales reports',
];

const tech = ['React.js', 'TypeScript', 'Electron', 'SQLite', 'Nest.js', 'Prisma ORM', 'PostgreSQL', 'Socket.IO', 'Tailwind CSS', 'ExcelJS', 'Microsoft Graph', 'Vitest', 'Railway'];

const C = {
    bg: '#1E180F',
    panel: '#2A2215',
    line: 'rgba(214, 188, 110, 0.22)',
    brass: '#D6BC6E',
    brassDeep: '#A8781B',
    text: '#FCF8EC',
    muted: '#B9AC8F',
};

// ── Device frames ───────────────────────────────────────────────────────────
const WindowBar = ({ children }) => (
    <div className="flex items-center gap-2 px-3 h-7 flex-shrink-0" style={{ backgroundColor: '#120E08', borderBottom: `1px solid ${C.line}` }}>
        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#C43C2C' }} />
        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#D6A23A' }} />
        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#3E8E5A' }} />
        {children}
    </div>
);

const Stage = ({ product, slide }) => {
    const { images } = product.slides[slide];

    if (product.frame === 'phones') {
        return (
            <div
                className="absolute inset-0 flex items-center justify-center gap-3 sm:gap-5 px-4"
                style={{ background: 'radial-gradient(circle at 50% 40%, rgba(214,188,110,0.16), transparent 70%)' }}
            >
                {images.map((src, i) => (
                    <div
                        key={src}
                        className="suite-fade rounded-[18px] sm:rounded-[22px] overflow-hidden flex-shrink-0"
                        style={{
                            height: i === 1 ? '92%' : '84%',
                            aspectRatio: '1179 / 2556',
                            border: '4px solid #0B0805',
                            boxShadow: '0 18px 40px rgba(0,0,0,0.45), 0 0 0 1px rgba(214,188,110,0.25)',
                            animationDelay: `${i * 90}ms`,
                        }}
                    >
                        <img src={src} alt={`${product.label} screen ${i + 1}`} loading="lazy" className="w-full h-full object-cover object-top" />
                    </div>
                ))}
            </div>
        );
    }

    return (
        <div className="absolute inset-0 flex flex-col rounded-lg overflow-hidden" style={{ border: `1px solid ${C.line}`, boxShadow: '0 18px 40px rgba(0,0,0,0.4)' }}>
            <WindowBar>
                {product.frame === 'browser' ? (
                    <span className="ml-3 flex-1 max-w-[60%] text-[10px] px-3 py-0.5 rounded-full truncate" style={{ backgroundColor: '#211A10', color: C.muted }}>
                        🔒 {product.frameTitle}
                    </span>
                ) : (
                    <span className="ml-3 text-[10px] truncate" style={{ color: C.muted }}>{product.frameTitle}</span>
                )}
            </WindowBar>
            <div className="relative flex-1 overflow-hidden" style={{ backgroundColor: '#0B0805' }}>
                <img
                    key={images[0]}
                    src={images[0]}
                    alt={product.slides[slide].caption}
                    loading="lazy"
                    className="suite-fade absolute inset-0 w-full h-full object-cover object-top"
                />
            </div>
        </div>
    );
};

// ── Full-screen view of the current slide ─────────────────────────────────
const Lightbox = ({ product, slide, onClose }) => {
    useEffect(() => {
        const onKey = (e) => e.key === 'Escape' && onClose();
        document.addEventListener('keydown', onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = prev;
        };
    }, [onClose]);

    const { images, caption } = product.slides[slide];
    const phones = product.frame === 'phones';

    return createPortal(
        <div
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 p-4 sm:p-8 enquiry-backdrop"
            style={{ backgroundColor: 'rgba(12, 9, 5, 0.9)', backdropFilter: 'blur(4px)' }}
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label={`${product.label}: ${caption}`}
        >
            <button type="button" onClick={onClose} aria-label="Close" className="absolute top-4 right-4 p-2 rounded-lg" style={{ color: C.text, backgroundColor: 'rgba(252,248,236,0.08)' }}>
                <X size={20} />
            </button>
            <div className={`enquiry-panel flex items-center justify-center gap-3 sm:gap-6 ${phones ? 'h-[78vh]' : ''}`}>
                {images.map(src => (
                    <img
                        key={src}
                        src={src}
                        alt={caption}
                        className="rounded-lg"
                        style={phones
                            ? { height: '100%', width: 'auto', maxWidth: '30vw', objectFit: 'contain', border: '4px solid #0B0805', borderRadius: 22 }
                            : { maxWidth: '94vw', maxHeight: '82vh', objectFit: 'contain', boxShadow: '0 30px 80px rgba(0,0,0,0.5)' }}
                    />
                ))}
            </div>
            <p className="text-sm text-center" style={{ color: C.muted }}>
                <span className="font-semibold" style={{ color: C.brass }}>{product.label} · </span>{caption}
            </p>
        </div>,
        document.body
    );
};

// ── Suite showcase ──────────────────────────────────────────────────────────
const EposSuite = () => {
    const [active, setActive] = useState(0);
    const [slide, setSlide] = useState(0);
    const [userPicked, setUserPicked] = useState(false);
    const [zoomed, setZoomed] = useState(null); // slide index shown full screen

    const product = products[active];

    // Rotate slides; once a product's slides are done, tour on to the next product
    // (until the visitor picks a product themselves).
    useEffect(() => {
        if (zoomed !== null) return; // hold the slide while it's open full screen
        const timer = setTimeout(() => {
            if (slide + 1 < product.slides.length) {
                setSlide(slide + 1);
            } else if (!userPicked) {
                setActive((active + 1) % products.length);
                setSlide(0);
            } else {
                setSlide(0);
            }
        }, 3500);
        return () => clearTimeout(timer);
    }, [slide, active, userPicked, zoomed, product.slides.length]);

    const pick = (i) => {
        setActive(i);
        setSlide(0);
        setUserPicked(true);
    };

    return (
        <div
            className="scroll-trigger scroll-scale-in md:col-span-2 lg:col-span-3 rounded-2xl overflow-hidden relative"
            style={{
                background: `linear-gradient(135deg, ${C.bg} 0%, #2B2214 55%, #1A140C 100%)`,
                border: `1px solid ${C.brassDeep}`,
                boxShadow: '0 24px 60px rgba(34, 28, 18, 0.28)',
            }}
        >
            {/* Brass top rule + glow */}
            <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: `linear-gradient(to right, ${C.brassDeep}, ${C.brass}, ${C.brassDeep})` }} />
            <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(214,188,110,0.14), transparent 70%)' }} />

            <div className="relative grid lg:grid-cols-5 gap-8 p-5 sm:p-8">
                {/* ── Showcase ── */}
                <div className="lg:col-span-3 flex flex-col gap-4">
                    {/* Product switcher */}
                    <div className="grid grid-cols-3 gap-2 sm:gap-3">
                        {products.map((p, i) => {
                            const { id, label, short, sub, Icon } = p;
                            const on = i === active;
                            return (
                                <button
                                    key={id}
                                    onClick={() => pick(i)}
                                    className="relative text-left rounded-xl px-2.5 sm:px-4 py-2.5 sm:py-3 transition-all duration-300 overflow-hidden"
                                    style={{
                                        backgroundColor: on ? 'rgba(214,188,110,0.14)' : 'rgba(252,248,236,0.03)',
                                        border: `1px solid ${on ? C.brass : C.line}`,
                                    }}
                                >
                                    <div className="flex items-center gap-2">
                                        <Icon size={16} style={{ color: on ? C.brass : C.muted, flexShrink: 0 }} />
                                        <span className="text-xs sm:text-sm font-semibold truncate" style={{ color: on ? C.text : C.muted }}>
                                            <span className="sm:hidden">{short}</span>
                                            <span className="hidden sm:inline">{label}</span>
                                        </span>
                                    </div>
                                    <p className="hidden sm:block text-[11px] mt-1 truncate" style={{ color: C.muted }}>{sub}</p>
                                    {on && (
                                        <span
                                            key={`${active}-${slide}`}
                                            className="absolute bottom-0 left-0 h-[2px] suite-progress"
                                            style={{ backgroundColor: C.brass }}
                                        />
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    {/* Device stage */}
                    <button
                        type="button"
                        onClick={() => setZoomed(slide)}
                        aria-label={`View ${product.label} screen full size`}
                        className="suite-stage group relative w-full block text-left"
                        style={{ aspectRatio: '16 / 10.4' }}
                    >
                        <Stage product={product} slide={slide} />
                        <span
                            className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            style={{ backgroundColor: 'rgba(18,14,8,0.85)', color: C.brass, border: `1px solid ${C.line}` }}
                        >
                            <Maximize2 size={11} /> Click to view full size
                        </span>
                    </button>
                    {zoomed !== null && (
                        <Lightbox product={product} slide={Math.min(zoomed, product.slides.length - 1)} onClose={() => setZoomed(null)} />
                    )}

                    {/* Caption + slide dots */}
                    <div className="flex items-center justify-between gap-4 min-h-[2.5rem]">
                        <p key={`${active}-${slide}`} className="suite-fade text-sm" style={{ color: C.muted }}>
                            <span className="font-semibold" style={{ color: C.brass }}>{product.label} · </span>
                            {product.slides[slide].caption}
                        </p>
                        <div className="flex gap-1.5 flex-shrink-0">
                            {product.slides.map((_, i) => (
                                <button
                                    key={i}
                                    aria-label={`Show ${product.label} screen ${i + 1}`}
                                    onClick={() => { setSlide(i); setUserPicked(true); }}
                                    className="rounded-full transition-all duration-300"
                                    style={{ width: i === slide ? 16 : 6, height: 6, backgroundColor: i === slide ? C.brass : 'rgba(252,248,236,0.3)' }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* About the product on screen */}
                    <div key={product.id} className="suite-fade flex-1 rounded-xl p-4 sm:p-5" style={{ backgroundColor: 'rgba(0,0,0,0.22)', border: `1px solid ${C.line}` }}>
                        <div className="flex flex-wrap items-center gap-2 mb-2.5">
                            <product.Icon size={18} style={{ color: C.brass }} />
                            <h4 className="text-base font-bold" style={{ color: C.text }}>{product.label}</h4>
                            <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded" style={{ color: C.brass, border: `1px solid ${C.line}` }}>
                                {product.audience}
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed mb-4" style={{ color: '#E4DAC2' }}>{product.about}</p>
                        <ul className="grid sm:grid-cols-2 gap-x-5 gap-y-2 mb-4">
                            {product.features.map(f => (
                                <li key={f} className="flex items-start gap-2 text-sm" style={{ color: C.muted }}>
                                    <Check size={14} className="mt-1 flex-shrink-0" style={{ color: C.brass }} />
                                    {f}
                                </li>
                            ))}
                        </ul>
                        <div className="flex flex-wrap gap-1.5">
                            {product.tech.map(t => (
                                <span key={t} className="px-2 py-0.5 rounded text-xs font-medium" style={{ backgroundColor: 'rgba(214,188,110,0.08)', color: C.brass, border: `1px solid ${C.line}` }}>
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ── Details ── */}
                <div className="lg:col-span-2 flex flex-col">
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                        <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 rounded" style={{ background: `linear-gradient(135deg, ${C.brass}, ${C.brassDeep})`, color: '#1E180F' }}>
                            <Star size={11} fill="currentColor" /> Flagship
                        </span>
                        <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded" style={{ border: `1px solid ${C.line}`, color: C.brass }}>
                            <Layers size={11} /> Software Suite · 4 apps
                        </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold leading-tight" style={{ color: C.text }}>Big Break EPOS</h3>
                    <p className="text-sm font-medium mt-1" style={{ color: C.brass }}>Offline-first EPOS suite for snooker venues</p>
                    <p className="text-xs mt-2 mb-4" style={{ color: C.muted }}>Sep 2025 – Dec 2026</p>

                    <p className="text-sm leading-relaxed mb-5" style={{ color: '#E4DAC2' }}>
                        A complete point-of-sale and venue management suite. It handles room billing, prepaid play time, food &amp; drink,
                        stock, receipts, reporting and customer self-ordering from the table. The EPOS keeps working without
                        internet and syncs in real time whenever it is back online.
                    </p>

                    {/* Suite map */}
                    <div className="rounded-xl p-3 mb-5" style={{ backgroundColor: 'rgba(0,0,0,0.22)', border: `1px solid ${C.line}` }}>
                        <div className="flex items-center justify-between mb-2.5">
                            <span className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: C.muted }}>One connected system</span>
                            <span className="flex items-center gap-1.5 text-[11px] font-semibold" style={{ color: '#7FC99A' }}>
                                <span className="w-1.5 h-1.5 rounded-full suite-pulse" style={{ backgroundColor: '#7FC99A' }} /> Live sync
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            {suiteNodes.map((node) => {
                                const { id, label, detail, Icon } = node;
                                const idx = products.findIndex(p => p.id === id);
                                const on = idx === active;
                                const clickable = idx !== -1;
                                return (
                                    <button
                                        key={id}
                                        type="button"
                                        disabled={!clickable}
                                        onClick={() => clickable && pick(idx)}
                                        className="flex items-start gap-2 rounded-lg p-2 text-left transition-all duration-300"
                                        style={{
                                            backgroundColor: on ? 'rgba(214,188,110,0.14)' : 'rgba(252,248,236,0.03)',
                                            border: `1px solid ${on ? C.brass : id === 'server' ? 'rgba(127,201,154,0.35)' : 'transparent'}`,
                                            cursor: clickable ? 'pointer' : 'default',
                                        }}
                                    >
                                        <Icon size={15} className="mt-0.5 flex-shrink-0" style={{ color: id === 'server' ? '#7FC99A' : on ? C.brass : C.muted }} />
                                        <span className="min-w-0">
                                            <span className="block text-xs font-semibold" style={{ color: C.text }}>{label}</span>
                                            <span className="block text-[10.5px] leading-snug" style={{ color: C.muted }}>{detail}</span>
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Highlights */}
                    <ul className="space-y-2 mb-5">
                        {highlights.map(h => (
                            <li key={h} className="flex items-start gap-2 text-sm" style={{ color: '#E4DAC2' }}>
                                <Check size={14} className="mt-1 flex-shrink-0" style={{ color: C.brass }} />
                                {h}
                            </li>
                        ))}
                    </ul>

                    {/* Tech */}
                    <div className="flex flex-wrap gap-1.5 mt-auto">
                        {tech.map(t => (
                            <span key={t} className="px-2 py-0.5 rounded text-xs font-medium" style={{ backgroundColor: 'rgba(214,188,110,0.08)', color: C.brass, border: `1px solid ${C.line}` }}>
                                {t}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EposSuite;
