import emailjs from '@emailjs/browser';
import { CheckCircle2, Send, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { engagements } from '../data/site';

const timelines = ['As soon as possible', 'Within a month', '1 to 3 months', 'Flexible'];
const budgets = ['Not sure yet', 'Under $1,000', '$1,000 to $5,000', '$5,000 to $15,000', '$15,000+'];

const C = {
    panel: '#FCF8EC',
    ink: '#221C12',
    body: '#4E4635',
    muted: '#8A7E63',
    line: '#D9CFB6',
    brass: '#A8781B',
    brassDeep: '#7A560F',
};

const fieldStyle = {
    width: '100%',
    padding: '10px 12px',
    borderRadius: 8,
    border: `1.5px solid ${C.line}`,
    backgroundColor: '#FFFDF6',
    color: C.ink,
    fontSize: 14,
    outline: 'none',
};

const Label = ({ htmlFor, children }) => (
    <label htmlFor={htmlFor} className="block text-xs font-semibold uppercase mb-1.5" style={{ color: C.body, letterSpacing: '0.08em' }}>
        {children}
    </label>
);

const EnquiryModal = ({ engagement, onClose }) => {
    const [type, setType] = useState(engagement);
    const [form, setForm] = useState({ name: '', email: '', timeline: timelines[0], budget: budgets[0], brief: '' });
    const [status, setStatus] = useState('idle'); // idle | sending | sent | error
    const firstField = useRef(null);

    // Close on Escape, lock page scroll, focus the first field
    useEffect(() => {
        const onKey = (e) => e.key === 'Escape' && onClose();
        document.addEventListener('keydown', onKey);
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        firstField.current?.focus();
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = prevOverflow;
        };
    }, [onClose]);

    const update = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

    const submit = (e) => {
        e.preventDefault();
        if (status === 'sending') return;

        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
        if (!serviceId || !templateId || !publicKey) {
            setStatus('error');
            return;
        }

        setStatus('sending');
        // Same fields as the main contact form (name, email, message), so the existing EmailJS template works as-is.
        const message = [
            `New ${type} enquiry from the portfolio`,
            '',
            `Engagement: ${type}`,
            `Timeline: ${form.timeline}`,
            `Budget: ${form.budget}`,
            '',
            'Project brief:',
            form.brief,
        ].join('\n');

        emailjs
            .send(serviceId, templateId, {
                name: form.name,
                email: form.email,
                message,
                title: `${type} enquiry`,
                time: new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }),
            }, { publicKey })
            .then(() => setStatus('sent'))
            .catch((err) => {
                console.error('EmailJS error response:', err);
                setStatus('error');
            });
    };

    const focusOn = (e) => { e.target.style.borderColor = C.brass; e.target.style.boxShadow = '0 0 0 3px rgba(168,120,27,0.12)'; };
    const focusOff = (e) => { e.target.style.borderColor = C.line; e.target.style.boxShadow = 'none'; };

    // Rendered into <body> so no section's stacking context can sit above it
    return createPortal(
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 enquiry-backdrop"
            style={{ backgroundColor: 'rgba(18, 14, 8, 0.72)', backdropFilter: 'blur(4px)' }}
            onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="enquiry-title"
                className="enquiry-panel relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl"
                style={{ backgroundColor: C.panel, boxShadow: '0 30px 80px rgba(0,0,0,0.45)' }}
            >
                <div className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl" style={{ background: 'linear-gradient(to right, #A8781B, #D6BC6E, #A8781B)' }} />
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close"
                    className="absolute top-4 right-4 p-1.5 rounded-lg transition-colors"
                    style={{ color: C.muted }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = '#EAE1CA'}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                    <X size={18} />
                </button>

                {status === 'sent' ? (
                    <div className="px-7 py-12 text-center">
                        <CheckCircle2 size={48} className="mx-auto mb-4" style={{ color: '#2E7D4F' }} />
                        <h3 className="text-xl font-bold mb-2" style={{ color: C.ink }}>Enquiry sent</h3>
                        <p className="text-sm leading-relaxed mb-6" style={{ color: C.body }}>
                            Thanks, {form.name.split(' ')[0] || 'there'}. I'll read your brief and reply within one to two working days.
                        </p>
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2.5 rounded-lg font-semibold"
                            style={{ background: `linear-gradient(135deg, ${C.brass}, ${C.brassDeep})`, color: '#FCF8EC' }}
                        >
                            Done
                        </button>
                    </div>
                ) : (
                    <form onSubmit={submit} className="px-6 sm:px-7 pt-7 pb-6 space-y-4">
                        <div className="pr-8">
                            <h3 id="enquiry-title" className="text-xl font-bold" style={{ color: C.ink }}>Start a {type.toLowerCase()} enquiry</h3>
                            <p className="text-sm mt-1" style={{ color: C.muted }}>A few details and I'll come back with next steps.</p>
                        </div>

                        <div>
                            <Label>Engagement</Label>
                            <div className="flex flex-wrap gap-2">
                                {engagements.map(({ title }) => {
                                    const on = title === type;
                                    return (
                                        <button
                                            key={title}
                                            type="button"
                                            onClick={() => setType(title)}
                                            aria-pressed={on}
                                            className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200"
                                            style={{
                                                backgroundColor: on ? C.brass : 'transparent',
                                                color: on ? '#FCF8EC' : C.body,
                                                border: `1.5px solid ${on ? C.brass : C.line}`,
                                            }}
                                        >
                                            {title}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="enq-name">Name</Label>
                                <input ref={firstField} id="enq-name" name="name" required value={form.name} onChange={update} placeholder="Your name" style={fieldStyle} onFocus={focusOn} onBlur={focusOff} />
                            </div>
                            <div>
                                <Label htmlFor="enq-email">Email</Label>
                                <input id="enq-email" name="email" type="email" required value={form.email} onChange={update} placeholder="you@company.com" style={fieldStyle} onFocus={focusOn} onBlur={focusOff} />
                            </div>
                            <div>
                                <Label htmlFor="enq-timeline">Timeline</Label>
                                <select id="enq-timeline" name="timeline" value={form.timeline} onChange={update} style={fieldStyle} onFocus={focusOn} onBlur={focusOff}>
                                    {timelines.map(t => <option key={t}>{t}</option>)}
                                </select>
                            </div>
                            <div>
                                <Label htmlFor="enq-budget">Budget (USD)</Label>
                                <select id="enq-budget" name="budget" value={form.budget} onChange={update} style={fieldStyle} onFocus={focusOn} onBlur={focusOff}>
                                    {budgets.map(b => <option key={b}>{b}</option>)}
                                </select>
                            </div>
                        </div>

                        <div>
                            <Label htmlFor="enq-brief">What do you need?</Label>
                            <textarea
                                id="enq-brief"
                                name="brief"
                                required
                                rows={4}
                                value={form.brief}
                                onChange={update}
                                placeholder="A few lines about the project, the problem to solve, or the role."
                                style={{ ...fieldStyle, resize: 'none' }}
                                onFocus={focusOn}
                                onBlur={focusOff}
                            />
                        </div>

                        {status === 'error' && (
                            <p className="px-3 py-2.5 rounded-lg text-sm" style={{ backgroundColor: 'rgba(196,60,44,0.08)', border: '1px solid rgba(196,60,44,0.25)', color: '#C43C2C' }}>
                                Sorry, the enquiry couldn't be sent. Please try again, or use the contact form further down the page.
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={status === 'sending'}
                            className="w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300"
                            style={{
                                background: status === 'sending' ? C.line : `linear-gradient(135deg, ${C.brass}, ${C.brassDeep})`,
                                color: status === 'sending' ? C.muted : '#FCF8EC',
                                boxShadow: status === 'sending' ? 'none' : '0 4px 18px rgba(168,120,27,0.3)',
                            }}
                        >
                            {status === 'sending' ? 'Sending...' : <>Send enquiry <Send size={16} /></>}
                        </button>
                    </form>
                )}
            </div>
        </div>,
        document.body
    );
};

export default EnquiryModal;
