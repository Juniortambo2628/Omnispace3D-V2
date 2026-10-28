import { usePage } from '@inertiajs/react';
import { CountUp, Reveal } from '../Components/Motion';
import { Badge, H2, ImageZone, PageHeader, Section, img } from '../Components/Ui';

/*
 * About — the company story as the Repositioning Overview tells it (Blueprint §6.6).
 * The opening paragraph is the approved boilerplate once Susan signs it off (§8.5).
 */
const DEPARTMENTS = ['Production', 'Audiovisual', 'Décor & linens', 'Tents & infrastructure', 'Furniture'];

export default function About({ team, testimonials, stats }) {
    const { site } = usePage().props;

    return (
        <>
            <PageHeader badge="About OmniSpace 3D" title="Tents built the business. Delivery is what it’s built on now."
                lead="OmniSpace 3D Events Ltd was founded in Nairobi in 2018. Today it conceives, plans and runs Kenya’s most complex events — heads-of-state summits, international conferences and exhibitions — on infrastructure it owns." />

            {stats.length > 0 && (
                <section className="bg-teal-ink text-white">
                    <dl className="mx-auto grid max-w-[1360px] grid-cols-2 gap-y-10 px-4 py-20 sm:px-10 lg:grid-cols-4">
                        {stats.slice(0, 4).map((s, i) => (
                            <Reveal key={s.label} delay={i * 0.06} className={`pr-4 ${i % 4 ? 'lg:border-l lg:border-white/35 lg:pl-8' : ''}`}>
                                <dt className="sr-only">{s.label}</dt>
                                <dd className="text-[clamp(44px,5.5vw,80px)] font-bold leading-none tracking-[-0.04em]"><CountUp value={s.value} /></dd>
                                <dd className="mt-3 text-[17px]">{s.label}</dd>
                            </Reveal>
                        ))}
                    </dl>
                </section>
            )}

            <Section inner="flex flex-wrap items-start gap-18">
                <div className="min-w-0 flex-[1_1_360px] lg:sticky lg:top-28">
                    <Badge>Five departments</Badge>
                    <H2 className="text-night">Every discipline in-house, under full-time heads.</H2>
                </div>
                <div className="min-w-0 flex-[2_1_560px]">
                    {team.length > 0 ? (
                        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                            {team.map((m, i) => (
                                <Reveal key={m.name} delay={(i % 3) * 0.06}>
                                    <div className="aspect-[4/5] overflow-hidden bg-teal-light">
                                        {m.portrait && <img src={img(m.portrait)} alt={m.name} loading="lazy" className="h-full w-full object-cover" />}
                                    </div>
                                    <p className="mt-4 text-xl font-bold text-night">{m.name}</p>
                                    <p className="text-teal-ink">{m.title}</p>
                                    {m.bio && <p className="mt-2 leading-normal text-muted">{m.bio}</p>}
                                </Reveal>
                            ))}
                        </div>
                    ) : (
                        // Until portraits and consents arrive (§8.5), list the departments themselves.
                        <ol className="border-b border-teal-light">
                            {DEPARTMENTS.map((d, i) => (
                                <Reveal as="li" key={d} className="flex items-baseline gap-7 border-t border-teal-light py-7">
                                    <span className="text-sm font-bold text-teal-ink">{String(i + 1).padStart(2, '0')}</span>
                                    <span className="text-[clamp(24px,2.4vw,32px)] font-bold text-night">{d}</span>
                                </Reveal>
                            ))}
                        </ol>
                    )}
                </div>
            </Section>

            <Section className="bg-night text-white" inner="flex flex-wrap items-center gap-16">
                <Reveal className="min-w-0 flex-[1_1_480px]">
                    <Badge>Nairobi base, national reach</Badge>
                    <H2>Our warehouses. Our fleet. Our crew.</H2>
                    <p className="mt-6 max-w-[560px] text-lg leading-normal text-white/80">
                        Structures, AV, décor, furniture and staging held in our own warehouses and moved on our own transport fleet — prime movers to vans — with no third-party logistics on core scope.
                    </p>
                </Reveal>
                <ImageZone label="Warehouse or fleet photograph — trucks loaded for a build" dark className="aspect-[4/3] min-w-0 flex-[1_1_480px]" />
            </Section>

            <Section inner="flex flex-wrap items-end justify-between gap-12">
                <Reveal className="min-w-0 max-w-[720px]">
                    <Badge>Memberships &amp; responsibility</Badge>
                    <H2 className="text-night">Accountable to the profession, and to the places we build in.</H2>
                    <p className="mt-6 text-lg leading-normal">Member of {site.memberships?.join(', ')}. [Zero Waste initiative — one factual line from the Repositioning Overview, Blueprint §6.6.]</p>
                </Reveal>
                <ul className="flex flex-wrap gap-3">
                    {site.memberships?.map((m) => <li key={m} className="border border-teal px-6 py-4 text-lg font-bold text-teal-ink">{m}</li>)}
                </ul>
            </Section>

            {testimonials.length > 0 && (
                <Section className="bg-teal-light">
                    <Badge>In our clients’ words</Badge>
                    <div className="mt-6 grid gap-14 md:grid-cols-2">
                        {testimonials.map((t, i) => (
                            <Reveal as="blockquote" key={i} delay={(i % 2) * 0.08}>
                                <p className="text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.35] text-night">“{t.quote}”</p>
                                <footer className="mt-5 text-muted">— {[t.name, t.title, t.organisation].filter(Boolean).join(', ')}</footer>
                            </Reveal>
                        ))}
                    </div>
                </Section>
            )}
        </>
    );
}
