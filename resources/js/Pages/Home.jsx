import { Link, usePage } from '@inertiajs/react';
import CaseCard from '../Components/CaseCard';
import Section from '../Components/Section';
import StatTiles from '../Components/StatTiles';

/** Homepage wireframe, Blueprint §6.2 — nine blocks, both proofs before the first click. */
export default function Home({ stats, lead, featured, logos, services }) {
    // Interim mode (LAUNCH_FULL_SITE=false): no links into sections that aren't live yet.
    const { site } = usePage().props;
    const More = ({ href, children, className }) => site.fullSite ? <Link href={href} className={className}>{children}</Link> : null;
    const Door = site.fullSite ? Link : 'div';

    return (
        <>
            {/* 1 — hero: one real photograph/film + one statement under eight words */}
            <section className="relative flex min-h-[80vh] items-end bg-charcoal text-white">
                <img src="/images/hero.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-60" />
                <div className="relative mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6">
                    <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">Kenya’s most complex events. Delivered.</h1>
                    <p className="mt-4 text-lg">OmniSpace 3D — End-to-End Event Production · Your Space, Your Way</p>
                    <Link href="/contact" className="mt-8 inline-block rounded-full bg-white px-6 py-3 font-semibold text-teal">Start a conversation</Link>
                </div>
            </section>

            {/* 2 — by the numbers */}
            <Section><StatTiles stats={stats} /></Section>

            {/* 3 — lead case */}
            {lead && (
                <Section>
                    <Link href={`/work/${lead.slug}`} className="grid items-center gap-8 md:grid-cols-2">
                        <img src={`/storage/${lead.hero_image}`} alt="" className="aspect-[4/3] w-full rounded-lg object-cover" />
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-wide text-teal">Lead case</p>
                            <h2 className="mt-2 text-3xl font-bold">{lead.title}</h2>
                            <p className="mt-4 text-muted">{lead.context}</p>
                            <span className="mt-6 inline-block font-semibold text-teal">See the work →</span>
                        </div>
                    </Link>
                </Section>
            )}

            {/* 4 — logo wall (only cleared, non-UN logos reach here) */}
            {logos.length > 0 && (
                <Section className="!py-14">
                    <p className="mb-8 text-[13px] uppercase tracking-[0.16em] text-muted">Trusted by institutions, brands and venues across Kenya</p>
                    {/* Greyscale on a white ground: several logos are dark-ink and vanish on Night/Teal. */}
                    <ul className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] border-l border-t border-teal-light">
                        {logos.map((l) => (
                            <li key={l.name} className="flex h-30 items-center justify-center border-b border-r border-teal-light p-5">
                                <img src={`/storage/${l.logo}`} alt={l.name} loading="lazy"
                                    className="max-h-16 max-w-[130px] opacity-75 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0" />
                            </li>
                        ))}
                    </ul>
                </Section>
            )}

            {/* 5 — four solution doors */}
            <Section title="What we do" className="bg-teal-light/50">
                <div className="grid gap-4 md:grid-cols-4">
                    {services.map((s) => (
                        <Door key={s.slug} href={`/services/${s.slug}`} className="rounded-lg bg-white p-6 shadow-sm hover:shadow-md">
                            <h3 className="font-bold">{s.name}</h3>
                            <p className="mt-2 text-sm text-muted">{s.door_copy}</p>
                        </Door>
                    ))}
                </div>
            </Section>

            {/* 6 — safety band */}
            <section className="bg-charcoal text-white">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
                    <h2 className="text-2xl font-bold">Every event de-risked before a single structure goes up.</h2>
                    <p className="mt-2 text-white/80">A dedicated, credentialled EHS function on every OmniSpace 3D event — Tatu City Live 2026: zero safety incidents.</p>
                    <More href="/safety-and-standards" className="mt-4 inline-block font-semibold text-teal-light">How we de-risk events →</More>
                </div>
            </section>

            {/* 7 — featured work */}
            {featured.length > 0 && (
                <Section title="Featured work">
                    <div className="grid gap-8 md:grid-cols-3">{featured.map((c) => <CaseCard key={c.slug} item={c} />)}</div>
                </Section>
            )}

            {/* 8 — owned, not hired */}
            <Section title="Owned, not hired" intro="Five departments under full-time heads. Structures, AV, décor, furniture and staging held in our own warehouses and moved on our own fleet — no subcontracted delivery on core scope.">
                <More href="/services/event-infrastructure-at-scale" className="font-semibold text-teal">Event Infrastructure at Scale →</More>
            </Section>
            {/* 9 — CTA band + footer come from the layout */}
        </>
    );
}
