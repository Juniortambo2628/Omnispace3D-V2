import Section from '../Components/Section';
import StatTiles from '../Components/StatTiles';

export default function About({ team, testimonials, stats }) {
    return (
        <>
            <Section title="About OmniSpace 3D"
                intro="Tents built the business in 2018. Production, planning and international-standard delivery are what it is built on now.">
                {/* Opening copy = approved boilerplate from the Repositioning Overview (§8.5) — paste once approved. */}
                <StatTiles stats={stats} />
            </Section>
            {team.length > 0 && (
                <Section title="Five in-house departments">
                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
                        {team.map((m) => (
                            <div key={m.name}>
                                {m.portrait && <img src={`/storage/${m.portrait}`} alt={m.name} className="aspect-square w-full rounded-lg object-cover" />}
                                <p className="mt-3 font-bold">{m.name}</p>
                                <p className="text-sm text-teal">{m.title}</p>
                                {m.bio && <p className="mt-2 text-sm text-muted">{m.bio}</p>}
                            </div>
                        ))}
                    </div>
                </Section>
            )}
            {testimonials.length > 0 && (
                <Section title="In our clients’ words" className="bg-teal-light/40">
                    <div className="grid gap-8 md:grid-cols-2">
                        {testimonials.map((t, i) => (
                            <blockquote key={i} className="text-lg">“{t.quote}”
                                <footer className="mt-2 text-sm text-muted">— {[t.name, t.title, t.organisation].filter(Boolean).join(', ')}</footer>
                            </blockquote>
                        ))}
                    </div>
                </Section>
            )}
        </>
    );
}
