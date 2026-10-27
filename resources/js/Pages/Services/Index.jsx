import { Link } from '@inertiajs/react';
import Section from '../../Components/Section';

/** Four outcome-led doors, not sixteen line items (§6.1). */
export default function ServicesIndex({ services }) {
    return (
        <Section title="Services" intro="One partner, one accountability chain — from concept to derig, on infrastructure we own.">
            <div className="grid gap-6 md:grid-cols-2">
                {services.map((s) => (
                    <Link key={s.slug} href={`/services/${s.slug}`} className="rounded-lg border border-black/10 p-8 hover:border-teal">
                        <h2 className="text-2xl font-bold">{s.name}</h2>
                        <p className="mt-3 text-muted">{s.door_copy}</p>
                        <span className="mt-6 inline-block font-semibold text-teal">Explore →</span>
                    </Link>
                ))}
            </div>
        </Section>
    );
}
