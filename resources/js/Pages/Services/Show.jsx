import CaseCard from '../../Components/CaseCard';
import Section from '../../Components/Section';

/** Headline promise, then the operational capability beneath it, then linked proof (§5.3, §6.4). */
export default function ServiceShow({ service, cases }) {
    return (
        <>
            <Section>
                <h1 className="text-4xl font-bold text-teal">{service.name}</h1>
                <p className="mt-4 max-w-3xl text-2xl">{service.door_copy}</p>
                {service.body && <div className="prose mt-10 max-w-3xl" dangerouslySetInnerHTML={{ __html: service.body }} />}
            </Section>
            {service.capabilities?.length > 0 && (
                <Section title="Owned capability" className="bg-teal-light/50">
                    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {service.capabilities.map((c) => <li key={c} className="rounded bg-white p-5 font-medium shadow-sm">{c}</li>)}
                    </ul>
                </Section>
            )}
            {cases.length > 0 && (
                <Section title="Delivered">
                    <div className="grid gap-8 md:grid-cols-3">{cases.map((c) => <CaseCard key={c.slug} item={c} />)}</div>
                </Section>
            )}
        </>
    );
}
