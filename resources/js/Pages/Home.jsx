import { Link, usePage } from '@inertiajs/react';
import { motion, useReducedMotion } from 'framer-motion';
import HeroMedia from '../Components/HeroMedia';
import { CountUp, ParallaxImage, Reveal } from '../Components/Motion';
import { DraftTag, PhotoPending } from '../Components/Ui';
import { Arrow } from '../Layouts/Site';

const img = (path) => (path ? `/storage/${path}` : null);

function Badge({ children, tone = 'teal' }) {
    const tones = { teal: 'bg-teal-ink text-white', white: 'bg-white text-teal-ink' };
    return <p className={`mb-5 inline-block px-2.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] ${tones[tone]}`}>{children}</p>;
}

/** Homepage, design pass v1 — the Blueprint §6.2 wireframe in nine blocks. */
export default function Home({ hero, stats, lead, featured, logos, services }) {
    const { site } = usePage().props;
    const reduce = useReducedMotion();
    const More = ({ href, children, className }) => (site.fullSite ? <Link href={href} className={className}>{children}</Link> : null);
    const Door = site.fullSite ? Link : 'div';

    return (
        <>
            {/* 1 — hero: film or still, one statement under eight words */}
            <header className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden text-white">
                <HeroMedia poster={img(hero.image)} videoUrl={hero.videoUrl} />
                <div className="relative mx-auto w-full max-w-[1360px] px-4 pb-18 pt-40 sm:px-10">
                    <motion.p
                        className="mb-7 inline-flex border border-white/50 px-3.5 py-2 text-[13px] uppercase tracking-[0.14em]"
                        initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }}
                    >
                        End-to-End Event Production · Nairobi
                    </motion.p>
                    <motion.h1
                        className="max-w-[1100px] text-[clamp(52px,8vw,116px)] font-bold leading-[0.98] tracking-[-0.03em]"
                        initial={reduce ? false : { opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    >
                        Kenya’s most complex events. Delivered.
                    </motion.h1>
                    <motion.div
                        className="mt-10 flex flex-wrap items-center justify-between gap-8"
                        initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.8 }}
                    >
                        <p className="text-[22px] text-white/90">OmniSpace 3D — <span className="italic">Your Space, Your Way</span></p>
                        <Link href="/contact" className="rounded-full bg-white px-6 py-3.5 font-semibold text-night hover:bg-teal-light">Start a conversation</Link>
                    </motion.div>
                </div>
            </header>

            {/* 2 — by the numbers */}
            {stats.length > 0 && (
                <section className="relative overflow-hidden bg-teal-ink text-white">
                    <img src="/brand/icon-white.svg" alt="" aria-hidden="true" className="pointer-events-none absolute -right-28 -top-20 w-[520px] opacity-[0.12]" />
                    <div className="relative mx-auto max-w-[1360px] px-4 py-26 sm:px-10">
                        <Reveal>
                            <Badge tone="white">By the numbers</Badge>
                            <h2 className="max-w-[720px] text-[clamp(36px,4vw,56px)] font-bold leading-[1.05] tracking-[-0.02em]">The record, in numbers.</h2>
                        </Reveal>
                        <dl className="mt-18 grid grid-cols-2 border-t border-white/35 lg:grid-cols-3">
                            {stats.map((s, i) => (
                                <Reveal key={s.label} delay={i * 0.06} className="border-b border-white/35 py-9 pr-4 lg:border-l lg:px-8 lg:[&:nth-child(3n+1)]:border-l-0 lg:[&:nth-child(3n+1)]:pl-0">
                                    <dt className="sr-only">{s.label}</dt>
                                    <dd className="text-[clamp(44px,7vw,96px)] font-bold leading-none tracking-[-0.04em]"><CountUp value={s.value} /></dd>
                                    <dd className="mt-3.5 text-[17px]">{s.label}</dd>
                                </Reveal>
                            ))}
                        </dl>
                    </div>
                </section>
            )}

            {/* 3 — lead case: image sticks while the copy scrolls */}
            {lead && (
                <section className="mx-auto flex max-w-[1360px] flex-wrap items-start gap-18 px-4 py-32 sm:px-10">
                    <div className="min-w-0 flex-[1_1_560px] lg:sticky lg:top-28">
                        <div className="aspect-[4/5] overflow-hidden bg-night">
                            {lead.hero_image ? <img src={img(lead.hero_image)} alt={lead.title} className="h-full w-full object-cover object-[55%_center]" /> : <PhotoPending large />}
                        </div>
                    </div>
                    <Reveal className="min-w-0 flex-[1_1_480px] lg:pt-12">
                        <Badge>Lead case · {lead.year}{lead.is_draft && ' · Draft'}</Badge>
                        <h2 className="text-[clamp(40px,4.4vw,64px)] font-bold leading-[1.02] tracking-[-0.025em] text-night">{lead.event}</h2>
                        {lead.context && <p className="mt-7 text-[21px] leading-[1.55]">{lead.context}</p>}
                        {lead.metrics?.length > 0 && (
                            <div className="mt-12 grid grid-cols-2 border-t border-teal-light">
                                {lead.metrics.slice(0, 4).map((m, i) => (
                                    <div key={m.label} className={`border-b border-teal-light py-7 ${i % 2 ? 'border-l pl-7' : ''}`}>
                                        <p className="text-[56px] font-bold leading-none tracking-[-0.03em] text-teal-ink"><CountUp value={m.value} /></p>
                                        <p className="mt-2.5 text-[15px] text-muted">{m.label}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                        <More href={`/work/${lead.slug}`} className="mt-11 inline-flex items-center gap-3 text-[17px] font-semibold text-teal-ink hover:text-teal-dark">
                            See the work <Arrow />
                        </More>
                    </Reveal>
                </section>
            )}

            {/* 4 — logo wall: greyscale on white (dark-ink logos vanish on Night/Teal) */}
            {logos.length > 0 && (
                <section aria-label="Clients" className="border-y border-teal-light">
                    <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-10">
                        <p className="mb-8 text-[13px] uppercase tracking-[0.16em] text-muted">Trusted by institutions, brands and venues across Kenya</p>
                        <ul className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] border-l border-t border-teal-light">
                            {logos.map((l) => (
                                <li key={l.name} className="flex h-30 items-center justify-center border-b border-r border-teal-light p-5">
                                    <img src={img(l.logo)} alt={l.name} loading="lazy" className="max-h-16 max-w-[130px] opacity-75 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0" />
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            )}

            {/* 5 — four doors */}
            <section className="bg-night text-white">
                <div className="mx-auto max-w-[1360px] px-4 py-32 sm:px-10">
                    <Reveal className="flex flex-wrap items-end justify-between gap-8">
                        <div>
                            <Badge>What we do</Badge>
                            <h2 className="max-w-[760px] text-[clamp(40px,4.4vw,64px)] font-bold leading-[1.02] tracking-[-0.025em]">One partner. One accountability chain.</h2>
                        </div>
                        <p className="max-w-[420px] text-lg leading-[1.55] text-white/75">From first concept to final report, on infrastructure OmniSpace 3D owns.</p>
                    </Reveal>
                    <div className="mt-18 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {services.map((s, i) => (
                            <Reveal key={s.slug} delay={i * 0.08}>
                                <Door href={`/services/${s.slug}`} className="group relative flex min-h-[520px] flex-col justify-end overflow-hidden bg-[#1E2A2A] transition-transform duration-500 hover:-translate-y-2">
                                    {s.hero_image && <ParallaxImage src={img(s.hero_image)} speed={0.85} imgClassName="opacity-60 transition duration-700 group-hover:scale-105 group-hover:opacity-75" />}
                                    <div className="relative border-t-4 border-teal bg-night/72 p-8">
                                        <p className="text-sm font-bold text-teal-accent">0{i + 1}</p>
                                        <h3 className="mt-3 text-[26px] font-bold leading-[1.15]">{s.name}</h3>
                                        <p className="mt-3 leading-normal text-white/80">{s.door_copy}</p>
                                    </div>
                                </Door>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6 — safety & standards */}
            <section className="bg-teal-light">
                <div className="mx-auto flex max-w-[1360px] flex-wrap items-center gap-16 px-4 py-30 sm:px-10">
                    <Reveal className="min-w-0 flex-[1_1_520px]">
                        <Badge>Safety &amp; Standards</Badge>
                        <h2 className="text-[clamp(36px,3.8vw,56px)] font-bold leading-[1.05] tracking-[-0.02em] text-night">Every event de-risked before a single structure goes up.</h2>
                        <More href="/safety-and-standards" className="mt-9 inline-flex items-center gap-3 text-[17px] font-semibold text-teal-dark">How we de-risk events <Arrow /></More>
                    </Reveal>
                    <div className="grid min-w-0 flex-[1_1_520px] gap-4 sm:grid-cols-2">
                        {[
                            ['0', 'safety incidents — Tatu City Live 2026, delivered under a named EHS Officer'],
                        ].map(([v, t], i) => (
                            <Reveal key={v} delay={i * 0.08} className="border border-teal-accent bg-white p-7">
                                <p className="text-[44px] font-bold leading-none text-teal-ink"><CountUp value={v} /></p>
                                <p className="mt-3 text-[15px] leading-normal">{t}</p>
                            </Reveal>
                        ))}
                        {[
                            ['Fully insured', 'Full event insurance on every build. [Cover details to confirm.]'],
                            ['Formal risk methodology', 'Venue safety, crowd management, installation, food safety, weather contingency.'],
                            ['QA on every build', 'Pre-event sign-offs, daily snag lists, corrective and preventive action.'],
                        ].map(([h, t], i) => (
                            <Reveal key={h} delay={0.08 + i * 0.08} className="border border-teal-accent bg-white p-7">
                                <p className="text-xl font-bold text-night">{h}</p>
                                <p className="mt-2.5 text-[15px] leading-normal">{t}</p>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* 7 — featured work */}
            {featured.length > 0 && (
                <section className="mx-auto max-w-[1360px] px-4 py-32 sm:px-10">
                    <Reveal className="flex flex-wrap items-end justify-between gap-6">
                        <h2 className="text-[clamp(40px,4.4vw,64px)] font-bold leading-[1.02] tracking-[-0.025em] text-night">Judge us by the rooms we’ve built.</h2>
                        <More href="/work" className="text-[17px] font-semibold text-teal-ink">All work</More>
                    </Reveal>
                    <div className="mt-16 grid gap-8 md:grid-cols-3">
                        {featured.map((c, i) => (
                            <Reveal key={c.slug} delay={i * 0.08}>
                                <Door href={`/work/${c.slug}`} className="group flex flex-col gap-4.5 text-night">
                                    <div className="relative aspect-[4/3] overflow-hidden bg-night">
                                        {c.is_draft && <DraftTag className="absolute left-3 top-3 z-10" />}
                                        {c.hero_image ? <img src={img(c.hero_image)} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /> : <PhotoPending />}
                                    </div>
                                    <p className="text-sm text-muted">{c.year}</p>
                                    <h3 className="text-[26px] font-bold leading-[1.2] group-hover:text-teal-ink">{c.event}</h3>
                                </Door>
                            </Reveal>
                        ))}
                    </div>
                </section>
            )}

            {/* 8 — owned, not hired: parallax band */}
            <section className="relative overflow-hidden bg-night text-white">
                {hero.ownedImage && <ParallaxImage src={img(hero.ownedImage)} speed={0.6} imgClassName="opacity-45" />}
                <div className="relative mx-auto max-w-[1360px] px-4 py-40 sm:px-10">
                    <Reveal>
                        <h2 className="max-w-[900px] text-[clamp(48px,6vw,96px)] font-bold leading-[0.98] tracking-[-0.03em]">Owned, not hired.</h2>
                        <p className="mt-6 text-[clamp(20px,1.8vw,26px)] font-semibold text-teal-accent">Our warehouses. Our fleet. Our crew.</p>
                        <p className="mt-5 max-w-[640px] text-xl leading-[1.55] text-white/85">
                            Five departments under full-time heads. Structures, AV, décor, furniture and staging held in our own warehouses and moved on our own fleet — no subcontracted delivery on core scope.
                        </p>
                    </Reveal>
                    <ul className="mt-14 flex flex-wrap gap-3">
                        {/* Broad capability in place of model names (5 Nov review); figures from the verified stats and
                          * Capability Master File. Refine against the company profile Susan is sending. */}
                        {['Kenya’s only 50m clear-span structures', '30,000+ sqm of tent structures', 'Sound for audiences up to 50,000', '1,000+ sqm of staging', 'Our own power, to 275 kVA', 'Indoor and outdoor LED screens', 'Our own transport fleet'].map((t, i) => (
                            <Reveal as="li" key={t} delay={i * 0.05} y={12} className="border border-white/50 px-4.5 py-3 text-[15px]">{t}</Reveal>
                        ))}
                    </ul>
                </div>
            </section>
            {/* 9 — CTA band + footer come from the layout */}
        </>
    );
}
