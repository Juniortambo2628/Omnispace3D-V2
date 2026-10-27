import { useState } from 'react';
import Section from '../../Components/Section';
import VideoEmbed from '../../Components/VideoEmbed';

export default function Gallery({ items, categories }) {
    const [cat, setCat] = useState(null);
    const shown = cat ? items.filter((i) => i.category === cat) : items;

    return (
        <Section title="Gallery" intro="Real events, credited photography — browse by type of work.">
            <div className="flex flex-wrap gap-2">
                {[[null, 'All'], ...Object.entries(categories)].map(([key, label]) => (
                    <button key={label} onClick={() => setCat(key)}
                        className={`rounded-full border px-4 py-1.5 text-sm ${cat === key ? 'border-teal bg-teal text-white' : 'border-black/10'}`}>{label}</button>
                ))}
            </div>
            <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
                {shown.map((i) => (
                    <figure key={i.id} className="mb-4 break-inside-avoid">
                        {i.video_url ? <VideoEmbed url={i.video_url} title={i.caption} />
                            : <img src={`/storage/${i.image}`} alt={i.caption} loading="lazy" className="w-full rounded" />}
                        <figcaption className="mt-1 text-xs text-muted">{i.caption}{i.event && ` — ${i.event}`} · Photo: {i.photographer_credit}</figcaption>
                    </figure>
                ))}
            </div>
        </Section>
    );
}
