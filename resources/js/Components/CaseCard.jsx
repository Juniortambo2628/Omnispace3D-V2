import { Link } from '@inertiajs/react';

/** card = photo + client + title; numbers live inside the case (§5.3). */
export default function CaseCard({ item }) {
    return (
        <Link href={`/work/${item.slug}`} className="group block">
            <div className="aspect-[4/3] overflow-hidden rounded-lg bg-charcoal">
                {item.hero_image && (
                    <img src={`/storage/${item.hero_image}`} alt="" loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                )}
            </div>
            <p className="mt-3 text-sm text-muted">{item.client}</p>
            <h3 className="font-semibold group-hover:text-teal">{item.title}</h3>
        </Link>
    );
}
