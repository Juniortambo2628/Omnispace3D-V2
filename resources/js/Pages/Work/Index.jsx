import { Link } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import CaseCard from '../../Components/CaseCard';
import Section from '../../Components/Section';

export default function WorkIndex({ cases, sectors, services }) {
    const [sector, setSector] = useState(null);
    const [service, setService] = useState(null);
    const shown = useMemo(() => cases.filter((c) =>
        (!sector || c.sectors.some((s) => s.slug === sector)) &&
        (!service || c.services.some((s) => s.slug === service))), [cases, sector, service]);

    const chip = (active, onClick, label) => (
        <button key={label} onClick={onClick}
            className={`rounded-full border px-4 py-1.5 text-sm ${active ? 'border-teal bg-teal text-white' : 'border-black/10'}`}>{label}</button>
    );

    return (
        <Section title="Work" intro="Judge us by the rooms we’ve built.">
            <div className="flex flex-wrap gap-2">
                {chip(!sector, () => setSector(null), 'All sectors')}
                {sectors.map((s) => chip(sector === s.slug, () => setSector(s.slug), s.name))}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
                {chip(!service, () => setService(null), 'All services')}
                {services.map((s) => chip(service === s.slug, () => setService(s.slug), s.name))}
            </div>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{shown.map((c) => <CaseCard key={c.slug} item={c} />)}</div>
            <Link href="/work/gallery" className="mt-12 inline-block font-semibold text-teal">Browse the photo & video gallery →</Link>
        </Section>
    );
}
