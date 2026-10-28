import { Link } from '@inertiajs/react';
import { Reveal } from '../../Components/Motion';
import { Badge, CaseCard, H2, Section, img } from '../../Components/Ui';
import { Arrow } from '../../Layouts/Site';

/** Headline promise → owned capability → linked proof (Blueprint §5.3, §6.4). */
export default function ServiceShow({ service, cases, others, index }) {
    return (
        <>
            {/* Split hero: promise left, photograph right */}
            <header className="mx-auto flex max-w-[1360px] flex-wrap items-stretch gap-14 px-4 pb-20 pt-16 sm:px-10 sm:pt-20">
                <Reveal className="flex min-w-0 flex-[1_1_480px] flex-col justify-end">
                    <p className="text-sm text-muted"><Link href="/services" className="hover:text-teal-ink">Services</Link> / 0{index}</p>
                    <h1 className="mt-6 text-[clamp(44px,5.4vw,84px)] font-bold leading-[0.98] tracking-[-0.03em] text-night">{service.name}</h1>
                    <p className="mt-8 text-[clamp(22px,2vw,28px)] leading-[1.35] text-night">{service.door_copy}</p>
                </Reveal>
                <div className="min-w-0 flex-[1_1_520px]">
                    <div className="aspect-[4/3] overflow-hidden bg-night">
                        {service.hero_image && <img src={img(service.hero_image)} alt="" className="h-full w-full object-cover" />}
                    </div>
                    {service.hero_photographer_credit && <p className="mt-2 text-xs text-muted">Photo: {service.hero_photographer_credit}</p>}
                </div>
            </header>

            {(service.summary || service.body) && (
                <Section className="border-t border-teal-light" inner="flex flex-wrap gap-18">
                    <div className="min-w-0 flex-[1_1_280px]"><Badge>The approach</Badge></div>
                    <Reveal className="min-w-0 flex-[3_1_640px]">
                        {service.summary && <p className="text-[clamp(24px,2.4vw,32px)] font-medium leading-[1.35] text-night">{service.summary}</p>}
                        {service.body && <div className="prose prose-lg mt-10 max-w-[760px] prose-headings:text-night prose-a:text-teal-ink" dangerouslySetInnerHTML={{ __html: service.body }} />}
                    </Reveal>
                </Section>
            )}

            {service.capabilities?.length > 0 && (
                <Section className="bg-teal-ink text-white">
                    <Badge tone="white">Owned capability</Badge>
                    <H2 className="max-w-[820px]">On systems and structures we own.</H2>
                    <ul className="mt-14 grid border-t border-white/35 sm:grid-cols-2 lg:grid-cols-3">
                        {service.capabilities.map((c, i) => (
                            <Reveal as="li" key={c} delay={(i % 3) * 0.06} className="flex gap-5 border-b border-white/35 py-7 pr-6">
                                <span className="pt-1 text-sm font-bold text-white">{String(i + 1).padStart(2, '0')}</span>
                                <span className="text-lg font-medium leading-snug">{c}</span>
                            </Reveal>
                        ))}
                    </ul>
                </Section>
            )}

            {cases.length > 0 && (
                <Section>
                    <div className="flex flex-wrap items-end justify-between gap-6">
                        <H2 className="text-night">Delivered.</H2>
                        <Link href="/work" className="text-[17px] font-semibold text-teal-ink">All work</Link>
                    </div>
                    <div className="mt-14 grid gap-8 md:grid-cols-3">
                        {cases.map((c, i) => <Reveal key={c.slug} delay={i * 0.08}><CaseCard item={c} Wrapper={Link} /></Reveal>)}
                    </div>
                </Section>
            )}

            {/* The other three doors */}
            <section className="bg-night text-white">
                <div className="mx-auto grid max-w-[1360px] gap-px bg-white/10 sm:grid-cols-3">
                    {others.map((o) => (
                        <Link key={o.slug} href={`/services/${o.slug}`} className="group bg-night px-4 py-14 sm:px-10">
                            <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-accent">Also</p>
                            <h3 className="mt-3 text-2xl font-bold group-hover:text-teal-accent">{o.name}</h3>
                            <p className="mt-3 leading-normal text-white/70">{o.door_copy}</p>
                            <Arrow className="mt-6 text-teal-accent transition group-hover:translate-x-1" />
                        </Link>
                    ))}
                </div>
            </section>
        </>
    );
}
