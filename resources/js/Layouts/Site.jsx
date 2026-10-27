import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

const NAV = [
    ['Work', '/work'],
    ['Services', '/services'],
    ['Safety & Standards', '/safety-and-standards'],
    ['About', '/about'],
    ['Contact', '/contact'],
];

export default function Site({ children }) {
    const { site } = usePage().props;
    const [open, setOpen] = useState(false);
    const nav = site.fullSite ? NAV : NAV.filter(([, href]) => href === '/contact');

    return (
        <div className="flex min-h-screen flex-col">
            <header className="sticky top-0 z-40 border-b border-black/5 bg-white/95 backdrop-blur">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
                    <Link href="/" className="flex items-center gap-2" aria-label="OmniSpace 3D — home">
                        <img src="/logo.svg" alt="OmniSpace 3D" className="h-9 w-auto" />
                    </Link>
                    <nav className="hidden gap-8 text-sm font-medium md:flex">
                        {nav.map(([label, href]) => (
                            <Link key={href} href={href} className="hover:text-teal">{label}</Link>
                        ))}
                    </nav>
                    <button className="md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">☰</button>
                </div>
                {open && (
                    <nav className="flex flex-col gap-4 border-t px-4 py-4 md:hidden">
                        {nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
                    </nav>
                )}
            </header>

            <main className="flex-1">{children}</main>

            <CtaBand />
            <Footer site={site} />
        </div>
    );
}

/** One CTA verb, repeated site-wide (Blueprint §5.3). */
export function CtaBand() {
    return (
        <section className="bg-teal text-white">
            <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-12 sm:px-6 md:flex-row md:items-center">
                <p className="text-2xl font-bold">Planning something complex? Start a conversation.</p>
                <Link href="/contact" className="rounded-full bg-white px-6 py-3 font-semibold text-teal">Start a conversation</Link>
            </div>
        </section>
    );
}

/** The authoritative company record on every page (§6.6). */
function Footer({ site }) {
    return (
        <footer className="bg-charcoal text-sm text-white/80">
            <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
                <div>
                    <p className="font-bold text-white">OmniSpace 3D Events Ltd</p>
                    <p className="mt-1">End-to-End Event Production · Your Space, Your Way</p>
                    <p className="mt-3">{site.address?.streetAddress}, {site.address?.addressLocality}, Kenya</p>
                </div>
                <div>
                    {site.phones?.map((p) => <p key={p}><a href={`tel:${p.replace(/\s/g, '')}`}>{p}</a></p>)}
                    <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
                </div>
                <div>
                    <p className="font-semibold text-white">Professional memberships</p>
                    <p className="mt-1">{site.memberships?.join(' · ')}</p>
                    <p className="mt-3"><Link href="/privacy">Privacy</Link> · Photography credited on each image</p>
                </div>
            </div>
            <p className="border-t border-white/10 py-4 text-center text-xs">© {new Date().getFullYear()} OmniSpace 3D Events Ltd</p>
        </footer>
    );
}
