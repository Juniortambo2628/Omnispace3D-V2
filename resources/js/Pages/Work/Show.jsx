import { Link } from '@inertiajs/react';
import CaseCard from '../../Components/CaseCard';
import Section from '../../Components/Section';
import VideoEmbed from '../../Components/VideoEmbed';

/** Case-study template, Blueprint §6.3 — eight blocks in order. */
export default function WorkShow({ case: c, related }) {
    return (
        <article>
            {/* 1 hero */}
            <header className="relative bg-charcoal text-white">
                {c.hero_video_url ? <VideoEmbed url={c.hero_video_url} /> : c.hero_image && (
                    <img src={`/storage/${c.hero_image}`} alt="" className="max-h-[75vh] w-full object-cover" />
                )}
                <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
                    <p className="text-sm text-teal-light">{c.sectors.map((s) => s.name).join(' · ')}</p>
                    <h1 className="mt-2 text-4xl font-bold">{c.title}</h1>
                    {c.hero_photographer_credit && <p className="mt-2 text-xs text-white/60">Photo: {c.hero_photographer_credit}</p>}
                </div>
            </header>

            <Section>
                <div className="grid gap-12 lg:grid-cols-3">
                    <div className="prose max-w-none lg:col-span-2">
                        {/* 2 context · 3 brief · 4 delivered */}
                        {c.context && <><h2>Context</h2><p>{c.context}</p></>}
                        {c.brief && <><h2>The brief</h2><p>{c.brief}</p></>}
                        {c.delivered && <><h2>What OmniSpace 3D delivered</h2><div dangerouslySetInnerHTML={{ __html: c.delivered }} /></>}
                        {/* 6 safety line */}
                        {c.safety_line && <p className="border-l-4 border-teal pl-4 font-medium">{c.safety_line}</p>}
                    </div>
                    {/* 5 metrics panel — scale only */}
                    <aside className="space-y-6">
                        {c.metrics?.map((m) => (
                            <div key={m.label}><p className="text-4xl font-bold text-teal">{m.value}</p><p className="text-sm">{m.label}</p></div>
                        ))}
                        <div className="text-sm">
                            {c.services.map((s) => <Link key={s.slug} href={`/services/${s.slug}`} className="block text-teal">{s.name} →</Link>)}
                        </div>
                    </aside>
                </div>

                {/* 7 the client's word */}
                {c.testimonial && (
                    <blockquote className="mt-16 border-t pt-10 text-2xl">
                        “{c.testimonial.quote}”<footer className="mt-3 text-base text-muted">— {c.testimonial.attribution}</footer>
                    </blockquote>
                )}

                {c.images.length > 0 && (
                    <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {c.images.map((img) => (
                            <figure key={img.id}>
                                <img src={`/storage/${img.path}`} alt={img.alt} loading="lazy" className="aspect-[4/3] w-full rounded object-cover" />
                                <figcaption className="mt-1 text-xs text-muted">Photo: {img.photographer_credit}</figcaption>
                            </figure>
                        ))}
                    </div>
                )}
            </Section>

            {/* 8 related + CTA (CTA from layout) */}
            {related.length > 0 && (
                <Section title="Related work">
                    <div className="grid gap-8 md:grid-cols-3">{related.map((r) => <CaseCard key={r.slug} item={r} />)}</div>
                </Section>
            )}
        </article>
    );
}
