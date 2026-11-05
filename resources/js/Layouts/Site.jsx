import { Link, router, usePage } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { GemLoader } from '../Components/Motion';

const NAV = [
    ['Work', '/work'],
    ['Services', '/services'],
    ['Safety & Standards', '/safety-and-standards'],
    ['About', '/about'],
];

/** Shows the gem only for visits slower than 250ms, so fast pages never flash it. */
function usePageLoading() {
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        let timer;
        const offStart = router.on('start', () => { timer = setTimeout(() => setLoading(true), 250); });
        const offFinish = router.on('finish', () => { clearTimeout(timer); setLoading(false); });
        return () => { offStart(); offFinish(); clearTimeout(timer); };
    }, []);
    return loading;
}

export default function Site({ children }) {
    const { site } = usePage().props;
    const { component } = usePage();
    const overHero = component === 'Home'; // transparent nav over the full-bleed hero
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const loading = usePageLoading();
    const nav = site.fullSite ? NAV : [];

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);
    useEffect(() => setOpen(false), [component]);

    const solid = !overHero || scrolled || open;

    return (
        <div className="flex min-h-screen flex-col">
            <div className="fixed inset-x-0 top-0 z-50 h-1 bg-teal" />
            {site.preview === 'editor' && (
                <a href="/admin" className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-full bg-night px-5 py-2.5 text-sm text-white shadow-lg ring-1 ring-white/20 hover:bg-teal-ink">
                    Preview mode: drafts shown{site.fullSite && !site.launched ? '; the public sees Home, Contact and Privacy only' : ''} · Back to admin
                </a>
            )}
            {site.preview === 'client' && (
                <div role="note" className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-[980px] flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl bg-night px-5 py-3.5 text-sm leading-snug text-white shadow-lg ring-1 ring-white/20">
                    <p className="min-w-0 flex-[1_1_420px]">
                        <strong className="font-bold text-teal-accent">Preview for review.</strong>{' '}
                        A working draft, not yet public. Notes in [brackets] mark details still being confirmed; cases marked Draft await client clearance.
                    </p>
                    <p className="flex shrink-0 items-center gap-3">
                        <span className="text-white/75">Colour look:</span>
                        {[['grey', 'Grey'], ['teal', 'Teal']].map(([look, label]) => (
                            site.look === look
                                ? <strong key={look} aria-current="true" className="font-bold text-white">{label}</strong>
                                : <a key={look} href={`?look=${look}`} className="font-semibold text-teal-accent underline-offset-4 hover:underline">{label}</a>
                        ))}
                    </p>
                    <a href="/preview/exit" className="shrink-0 font-semibold text-teal-accent underline-offset-4 hover:underline">Exit preview</a>
                </div>
            )}
            <header className={`fixed inset-x-0 top-1 z-40 transition-colors duration-300 ${solid ? 'border-b border-teal-light bg-white/95 backdrop-blur' : 'bg-transparent'}`}>
                <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-6 px-4 py-5 sm:px-10">
                    <Link href="/" aria-label="OmniSpace 3D — home">
                        <img src={solid ? '/brand/logo-horizontal.svg' : '/brand/logo-horizontal-white.svg'} alt="OmniSpace 3D" className="h-8 w-auto sm:h-9" />
                    </Link>
                    <nav aria-label="Main" className="hidden items-center gap-9 text-[15px] font-medium lg:flex">
                        {nav.map(([label, href]) => (
                            <Link key={href} href={href} className={solid ? 'text-ink hover:text-teal-ink' : 'text-white hover:text-teal-light'}>{label}</Link>
                        ))}
                        <Link href="/contact" className={`rounded-full px-5 py-3 font-semibold ${solid ? 'bg-teal-ink text-white hover:bg-teal-dark' : 'bg-white text-night hover:bg-teal-light'}`}>
                            Start a conversation
                        </Link>
                    </nav>
                    <button
                        className={`flex h-11 w-11 items-center justify-center lg:hidden ${solid ? 'text-ink' : 'text-white'}`}
                        onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
                        </svg>
                    </button>
                </div>
                {open && (
                    <nav aria-label="Mobile" className="flex flex-col gap-1 border-t border-teal-light bg-white px-4 pb-6 pt-2 lg:hidden">
                        {nav.map(([label, href]) => <Link key={href} href={href} className="py-3 text-lg text-ink">{label}</Link>)}
                        <Link href="/contact" className="mt-2 rounded-full bg-teal-ink px-5 py-3 text-center font-semibold text-white">Start a conversation</Link>
                    </nav>
                )}
            </header>

            <main className={`flex-1 ${overHero ? '' : 'pt-[84px]'}`}>{children}</main>

            {component !== 'Contact' && <CtaBand />}
            <Footer site={site} />

            <AnimatePresence>
                {loading && (
                    <motion.div
                        className="fixed inset-0 z-[60] flex items-center justify-center bg-white/70 backdrop-blur-sm"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    >
                        <GemLoader size={56} />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

/** One CTA verb, repeated site-wide (Blueprint §5.3). */
export function CtaBand() {
    return (
        <section className="bg-teal-ink text-white">
            <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-10 px-4 py-24 sm:px-10 md:flex-row md:items-end">
                <h2 className="max-w-[820px] text-[clamp(40px,4.8vw,72px)] font-bold leading-[1.02] tracking-[-0.025em]">
                    Planning something complex? Start a conversation.
                </h2>
                <Link href="/contact" className="inline-flex shrink-0 items-center gap-3 rounded-full bg-white px-8 py-4 text-[17px] font-bold text-teal-ink hover:bg-teal-light">
                    Start a conversation <Arrow />
                </Link>
            </div>
        </section>
    );
}

export function Arrow({ className = '' }) {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
            <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
    );
}

const NETWORKS = [['facebook.com', 'Facebook'], ['instagram.com', 'Instagram'], ['linkedin.com', 'LinkedIn'], ['youtube.com', 'YouTube'], ['youtu.be', 'YouTube'], ['x.com', 'X'], ['tiktok.com', 'TikTok']];
const networkName = (url) => NETWORKS.find(([host]) => url.includes(host))?.[1] ?? url.replace(/^https?:\/\/(www\.)?/, '').split('/')[0];

/** The authoritative company record on every page (§6.6). */
function Footer({ site }) {
    return (
        <footer className="bg-night text-[15px] text-white/75">
            <div className="mx-auto max-w-[1360px] px-4 pb-10 pt-18 sm:px-10">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                        <img src="/brand/logo-horizontal-white.svg" alt="OmniSpace 3D" className="h-[30px] w-auto" />
                        <p className="mt-5 italic">Your Space, Your Way</p>
                    </div>
                    <div className="leading-7">
                        <p className="font-semibold text-white">OmniSpace 3D Events Ltd</p>
                        <p>{site.address?.streetAddress}, {site.address?.addressLocality}, Kenya</p>
                    </div>
                    <div className="leading-7">
                        {site.phones?.map((p) => <p key={p}><a href={`tel:${p.replace(/\s/g, '')}`} className="hover:text-white">{p}</a></p>)}
                        <p><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></p>
                    </div>
                    <div className="leading-7">
                        <p className="font-semibold text-white">Professional memberships</p>
                        <p>{site.memberships?.join(' · ')}</p>
                        {site.socials?.length > 0 && (
                            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1" aria-label="OmniSpace 3D on social media">
                                {site.socials.map((url) => (
                                    <li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-accent hover:text-white">{networkName(url)}</a></li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
                <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-white/15 pt-6 text-[13px]">
                    <p>© {new Date().getFullYear()} OmniSpace 3D Events Ltd · Photography credited on every image</p>
                    <Link href="/privacy" className="hover:text-white">Privacy</Link>
                </div>
            </div>
            <div className="h-1 bg-teal" />
        </footer>
    );
}
