import { usePage } from '@inertiajs/react';
import { CountUp, Reveal } from '../Components/Motion';
import { Badge, H2, Section } from '../Components/Ui';

/*
 * Safety & Standards — the page no Kenyan competitor publishes (Blueprint §4.1, §6.5).
 * EHS wording follows the blueprint's recommended phrasing without the exclusivity claim
 * until Susan decides open item 1 (§2.3). 5 Nov 2026 review: no unverified figures (the wind-load
 * rating is removed); insurance leads the de-risking story, wording to confirm with Susan.
 */
const PILLARS = [
    ['EHS oversight', 'A dedicated, credentialled EHS professional on staff, on every OmniSpace 3D event.'],
    ['Risk methodology', 'A formal assessment before every build: venue safety, crowd management, installation, food safety and weather contingency.'],
    ['Engineering standards', 'Fire and egress provision, and PWD access as the default, on every structure we build.'],
    ['Quality assurance', 'Pre-event sign-offs, daily snag lists, and corrective and preventive action (CAPA) through to derig.'],
];

// Steps restate the methodology in Blueprint §6.5 only; add detail once Susan's team confirms it.
const PROCESS = [
    ['Assess', 'Formal risk assessment: venue safety, crowd management, installation, food safety, weather contingency.'],
    ['Engineer', 'Fire and egress provision and PWD access by default.'],
    ['Sign off', 'Pre-event sign-offs before doors open.'],
    ['Inspect & correct', 'Daily snag lists and corrective and preventive action (CAPA) through to derig.'],
];

export default function Safety() {
    const { site } = usePage().props;

    return (
        <>
            <header className="relative overflow-hidden bg-night text-white">
                <img src="/brand/icon-white.svg" alt="" aria-hidden="true" className="pointer-events-none absolute -right-24 top-1/2 w-[560px] -translate-y-1/2 opacity-[0.07]" />
                <div className="relative mx-auto max-w-[1360px] px-4 pb-28 pt-20 sm:px-10 sm:pt-28">
                    <Reveal>
                        <Badge>Safety &amp; Standards</Badge>
                        <h1 className="max-w-[1000px] text-[clamp(44px,6.4vw,100px)] font-bold leading-[0.98] tracking-[-0.03em]">Every event de-risked before a single structure goes up.</h1>
                    </Reveal>
                    <div className="mt-20 grid gap-px bg-white/15 sm:grid-cols-3">
                        {[['0', 'safety incidents at Tatu City Live 2026, delivered under a named EHS Officer'], ['Insured', 'Full event insurance on every build [cover details to confirm]'], ['5', 'full-time in-house departments, one accountability chain']].map(([v, t], i) => (
                            <Reveal key={v} delay={i * 0.08} className="bg-night py-8 pr-8 sm:px-8 sm:first:pl-0">
                                <p className="text-[clamp(52px,5vw,80px)] font-bold leading-none tracking-[-0.04em] text-teal-accent"><CountUp value={v} /></p>
                                <p className="mt-3 text-white/80">{t}</p>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </header>

            <Section>
                <div className="grid gap-5 md:grid-cols-2">
                    {PILLARS.map(([t, d], i) => (
                        <Reveal key={t} delay={(i % 2) * 0.08} className="border-t-4 border-teal bg-teal-light/60 p-10">
                            <p className="text-sm font-bold text-teal-dark">{String(i + 1).padStart(2, '0')}</p>
                            <h2 className="mt-3 text-[28px] font-bold text-night">{t}</h2>
                            <p className="mt-3 text-lg leading-normal">{d}</p>
                        </Reveal>
                    ))}
                </div>
            </Section>

            <Section className="border-t border-teal-light" inner="flex flex-wrap items-start gap-18">
                <div className="min-w-0 flex-[1_1_360px] lg:sticky lg:top-28">
                    <Badge>How it runs</Badge>
                    <H2 className="text-night">The same four steps, on every event.</H2>
                </div>
                <ol className="min-w-0 flex-[2_1_560px] border-b border-teal-light">
                    {PROCESS.map(([t, d], i) => (
                        <Reveal as="li" key={t} className="flex gap-7 border-t border-teal-light py-8">
                            <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-teal-ink font-bold text-white">{i + 1}</span>
                            <div>
                                <h3 className="text-[22px] font-bold text-night">{t}</h3>
                                <p className="mt-2 text-[17px] leading-relaxed">{d}</p>
                            </div>
                        </Reveal>
                    ))}
                </ol>
            </Section>

            <Section className="bg-teal-light" inner="flex flex-wrap items-end justify-between gap-12">
                <Reveal className="min-w-0 max-w-[720px]">
                    <Badge>Insurance &amp; compliance</Badge>
                    <H2 className="text-night">Insured, tax-compliant, and accountable to our professional bodies.</H2>
                    <p className="mt-6 text-lg leading-normal">Event liability insurance and tax compliance. [Insurance summary line — confirm wording, Blueprint §8.5.]</p>
                </Reveal>
                <ul className="flex flex-wrap gap-3">
                    {site.memberships?.map((m) => <li key={m} className="border border-teal bg-white px-6 py-4 text-lg font-bold text-teal-ink">{m}</li>)}
                </ul>
            </Section>
        </>
    );
}
