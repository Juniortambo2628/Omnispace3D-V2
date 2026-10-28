import { Link } from '@inertiajs/react';
import { CountUp, Reveal } from '../../Components/Motion';
import { DraftTag, PhotoPending } from '../../Components/Ui';
import VideoEmbed from '../../Components/VideoEmbed';
import { Arrow } from '../../Layouts/Site';

const img = (path) => (path ? `/storage/${path}` : null);

function Badge({ children }) {
    return <p className="mb-5 inline-block bg-teal-ink px-2.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-white">{children}</p>;
}

/** Case-study template, Blueprint §6.3 — design pass v1 (the Imagination pattern). */
export default function WorkShow({ case: c, related }) {
    const venue = c.metrics?.find((m) => /venue/i.test(m.label));

    return (
        <article>
            {/* Title block */}
            <header className="mx-auto max-w-[1360px] px-4 pb-14 pt-16 sm:px-10">
                <p className="text-sm text-muted">
                    <Link href="/work" className="hover:text-teal-ink">Work</Link>
                    {c.sectors.length > 0 && <> / {c.sectors.map((s) => s.name).join(' · ')}</>}
                    {c.is_draft && <DraftTag className="ml-3 align-middle" />}
                </p>
                <div className="mt-7 flex flex-wrap items-end justify-between gap-10">
                    <h1 className="max-w-[980px] text-[clamp(44px,6vw,92px)] font-bold leading-[0.98] tracking-[-0.03em] text-night">{c.event}</h1>
                    <dl className="grid grid-cols-2 gap-x-10 gap-y-4 text-[15px]">
                        <div><dt className="text-muted">Client</dt><dd className="mt-1 font-semibold text-night">{c.client}</dd></div>
                        <div><dt className="text-muted">Year</dt><dd className="mt-1 font-semibold text-night">{c.year}</dd></div>
                        {venue && <div><dt className="text-muted">Venues</dt><dd className="mt-1 font-semibold text-night">{venue.label.replace(/^venues?\s*[—,-]?\s*/i, '')}</dd></div>}
                    </dl>
                </div>
            </header>

            {/* 1 · hero */}
            <div className="relative aspect-[21/9] min-h-[420px] overflow-hidden bg-night">
                {c.hero_video_url ? <VideoEmbed url={c.hero_video_url} title={c.title} /> : c.hero_image ? (
                    <img src={img(c.hero_image)} alt={c.title} className="absolute inset-0 h-full w-full object-cover object-[center_45%]" />
                ) : <div className="absolute inset-0"><PhotoPending large /></div>}
                {c.hero_photographer_credit && <p className="absolute bottom-5 left-4 text-xs text-white/60 sm:left-10">Photo: {c.hero_photographer_credit}</p>}
            </div>

            {/* 2 · context + 3 · brief */}
            {(c.context || c.brief) && (
                <section className="mx-auto flex max-w-[1360px] flex-wrap gap-18 px-4 py-30 sm:px-10">
                    <div className="min-w-0 flex-[1_1_280px]"><Badge>The context</Badge></div>
                    <Reveal className="min-w-0 flex-[3_1_640px]">
                        {c.context && <p className="text-[clamp(24px,2.4vw,34px)] font-medium leading-[1.35] text-night">{c.context}</p>}
                        {c.brief && (
                            <div className="mt-14">
                                <h2 className="text-xl font-bold text-teal-ink">The brief</h2>
                                <p className="mt-3 max-w-[760px] text-[17px] leading-relaxed">{c.brief}</p>
                            </div>
                        )}
                    </Reveal>
                </section>
            )}

            {/* 5 · metrics panel — scale only (standing rule 1) */}
            {c.metrics?.length > 0 && (
                <section className="bg-teal-ink text-white">
                    <dl className="mx-auto grid max-w-[1360px] gap-y-10 px-4 py-24 sm:grid-cols-2 sm:px-10 lg:grid-cols-4">
                        {c.metrics.map((m, i) => (
                            <Reveal key={m.label} delay={i * 0.06} className={`sm:px-8 ${i % 4 ? 'lg:border-l lg:border-white/35' : 'lg:pl-0'}`}>
                                <dt className="sr-only">{m.label}</dt>
                                <dd className="text-[clamp(60px,6vw,88px)] font-bold leading-none tracking-[-0.04em]"><CountUp value={m.value} /></dd>
                                <dd className="mt-3.5 text-[17px]">{m.label}</dd>
                            </Reveal>
                        ))}
                    </dl>
                </section>
            )}

            {/* 4 · what OmniSpace delivered — sticky heading, numbered steps */}
            {(c.delivery_steps?.length > 0 || c.delivered) && (
                <section className="mx-auto flex max-w-[1360px] flex-wrap items-start gap-18 px-4 py-32 sm:px-10">
                    <div className="min-w-0 flex-[1_1_360px] lg:sticky lg:top-28">
                        <Badge>What OmniSpace 3D delivered</Badge>
                        <h2 className="text-[clamp(36px,3.6vw,52px)] font-bold leading-[1.05] tracking-[-0.02em] text-night">From brief to derig, on one contract.</h2>
                    </div>
                    <div className="min-w-0 flex-[2_1_560px]">
                        {c.delivery_steps?.length > 0 ? (
                            <ol className="border-b border-teal-light">
                                {c.delivery_steps.map((step, i) => (
                                    <Reveal as="li" key={step.title} className="flex gap-7 border-t border-teal-light py-8">
                                        <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-teal-ink font-bold text-white">{i + 1}</span>
                                        <div>
                                            <h3 className="text-[22px] font-bold text-night">{step.title}</h3>
                                            <p className="mt-2 text-[17px] leading-relaxed">{step.body}</p>
                                        </div>
                                    </Reveal>
                                ))}
                            </ol>
                        ) : (
                            <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: c.delivered }} />
                        )}
                    </div>
                </section>
            )}

            {/* Photo story */}
            {c.images.length > 0 && (
                <section className="bg-night">
                    <div className="mx-auto grid max-w-[1360px] gap-4 px-4 py-24 sm:grid-cols-2 sm:px-10 lg:grid-cols-3">
                        {c.images.map((image, i) => (
                            <Reveal as="figure" key={image.id} delay={(i % 3) * 0.08} className="group">
                                <div className="aspect-[3/2] overflow-hidden">
                                    <img src={img(image.path)} alt={image.alt} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                                </div>
                                <figcaption className="mt-2 text-xs text-white/55">{image.alt} · Photo: {image.photographer_credit}</figcaption>
                            </Reveal>
                        ))}
                    </div>
                </section>
            )}

            {/* 6 · safety line + 7 · client's word */}
            {(c.safety_line || c.testimonial) && (
                <section className="mx-auto flex max-w-[1360px] flex-wrap gap-18 px-4 py-32 sm:px-10">
                    {c.safety_line && (
                        <Reveal className="min-w-0 flex-[1_1_360px] border-t-4 border-teal bg-teal-light p-10">
                            <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-dark">Safety</p>
                            <p className="mt-4 text-xl leading-normal text-night">{c.safety_line}</p>
                        </Reveal>
                    )}
                    {c.testimonial && (
                        <Reveal as="blockquote" delay={0.1} className="min-w-0 flex-[2_1_560px]">
                            <p className="text-[clamp(26px,2.8vw,40px)] font-medium leading-[1.3] text-night">“{c.testimonial.quote}”</p>
                            <footer className="mt-6 text-muted">— {c.testimonial.attribution}</footer>
                        </Reveal>
                    )}
                </section>
            )}

            {/* 8 · related (CTA band comes from the layout) */}
            {related.length > 0 && (
                <section className="border-t border-teal-light">
                    <div className="mx-auto max-w-[1360px] px-4 pb-32 pt-24 sm:px-10">
                        <h2 className="text-[32px] font-bold text-night">Related work</h2>
                        <div className="mt-10 grid gap-8 md:grid-cols-3">
                            {related.map((r, i) => (
                                <Reveal key={r.slug} delay={i * 0.08}>
                                    <Link href={`/work/${r.slug}`} className="group flex flex-col gap-4 text-night">
                                        <div className="relative aspect-[4/3] overflow-hidden bg-night">
                                            {r.is_draft && <DraftTag className="absolute left-3 top-3 z-10" />}
                                            {r.hero_image ? <img src={img(r.hero_image)} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /> : <PhotoPending />}
                                        </div>
                                        <p className="text-sm text-muted">{r.client}</p>
                                        <h3 className="flex items-center gap-2 text-2xl font-bold group-hover:text-teal-ink">{r.title} <Arrow className="opacity-0 transition group-hover:opacity-100" /></h3>
                                    </Link>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </article>
    );
}
