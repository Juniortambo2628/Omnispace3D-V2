import { Link } from '@inertiajs/react';
import { ParallaxImage, Reveal } from '../../Components/Motion';
import { PageHeader, img } from '../../Components/Ui';
import { Arrow } from '../../Layouts/Site';

/** Four outcome-led doors, not sixteen line items (Blueprint §6.1, §6.4). */
export default function ServicesIndex({ services }) {
    return (
        <>
            <PageHeader badge="Services" title="One partner. One accountability chain."
                lead="From first concept to final report, on infrastructure OmniSpace 3D owns." />
            <section className="bg-night">
                <div className="mx-auto grid max-w-[1360px] gap-5 px-4 py-24 sm:px-10 md:grid-cols-2">
                    {services.map((s, i) => (
                        <Reveal key={s.slug} delay={(i % 2) * 0.08}>
                            <Link href={`/services/${s.slug}`} className="group relative flex min-h-[560px] flex-col justify-end overflow-hidden bg-[#1E2A2A] text-white">
                                {s.hero_image && <ParallaxImage src={img(s.hero_image)} speed={0.85} imgClassName="opacity-60 transition duration-700 group-hover:scale-105 group-hover:opacity-75" />}
                                <div className="relative border-t-4 border-teal bg-night/75 p-10">
                                    <p className="text-sm font-bold text-teal-accent">0{i + 1}</p>
                                    <h2 className="mt-3 text-[clamp(28px,2.6vw,36px)] font-bold leading-[1.1]">{s.name}</h2>
                                    <p className="mt-4 max-w-[520px] text-lg leading-normal text-white/80">{s.door_copy}</p>
                                    <span className="mt-7 inline-flex items-center gap-3 font-semibold text-teal-accent transition group-hover:gap-4">Explore <Arrow /></span>
                                </div>
                            </Link>
                        </Reveal>
                    ))}
                </div>
            </section>
        </>
    );
}
