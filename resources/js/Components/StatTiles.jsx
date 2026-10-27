/** "OmniSpace by the numbers" — only verified tiles reach the client (Stat::visible). */
export default function StatTiles({ stats, dark = false }) {
    if (!stats?.length) return null;
    return (
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-black/5 md:grid-cols-3 lg:grid-cols-6">
            {stats.map((s) => (
                <div key={s.label} className={dark ? 'bg-teal-dark p-6 text-white' : 'bg-teal-light p-6'}>
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="text-3xl font-bold text-teal">{s.value}</dd>
                    <dd className="mt-1 text-sm">{s.label}</dd>
                </div>
            ))}
        </dl>
    );
}
