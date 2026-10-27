import Section from '../Components/Section';

// Copy pending Susan's EHS phrasing decision (Blueprint §2.3, open item 1). Do not add exclusivity claims here until approved.
const PILLARS = [
    ['EHS oversight', 'A dedicated, credentialled EHS professional on staff, on every OmniSpace 3D event.'],
    ['Risk methodology', 'Formal risk assessment: venue safety, crowd management, installation, food safety, weather contingency.'],
    ['Engineering standards', 'Structures certified to 100 km/h wind loads; fire and egress provision; PWD access as default.'],
    ['Quality assurance', 'Pre-event sign-offs, daily snag lists and corrective/preventive action (CAPA).'],
    ['Insurance & compliance', 'Event liability insurance, tax compliance and professional memberships (EMAK · MSK · PRSK · MPI).'],
];

export default function Safety() {
    return (
        <>
            <section className="bg-charcoal text-white">
                <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
                    <h1 className="max-w-3xl text-4xl font-bold md:text-5xl">Every event de-risked before a single structure goes up.</h1>
                </div>
            </section>
            <Section>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {PILLARS.map(([t, d]) => (
                        <div key={t} className="rounded-lg border-t-4 border-teal bg-teal-light/40 p-6">
                            <h2 className="font-bold">{t}</h2><p className="mt-2 text-sm">{d}</p>
                        </div>
                    ))}
                </div>
                <p className="mt-12 text-xl">The record: Tatu City Live 2026 — delivered under a named EHS Officer, with zero safety incidents.</p>
            </Section>
        </>
    );
}
