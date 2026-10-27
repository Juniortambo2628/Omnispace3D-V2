import { useForm, usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import Section from '../Components/Section';

const ROUTES = [['new-business', 'New business'], ['general', 'General'], ['careers', 'Careers']];

export default function Contact() {
    const { site, flash } = usePage().props;
    const { data, setData, post, processing, errors, reset } = useForm({
        route: 'new-business', name: '', organisation: '', email: '', phone: '', note: '', website: '', 'cf-turnstile-response': '',
    });

    useEffect(() => {
        if (!site.turnstileSiteKey) return;
        window.onTurnstile = (token) => setData('cf-turnstile-response', token);
        const s = document.createElement('script');
        s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
        s.async = true;
        document.body.appendChild(s);
        return () => s.remove();
    }, []);

    const submit = (e) => { e.preventDefault(); post('/contact', { preserveScroll: true, onSuccess: () => reset() }); };
    const field = (name, label, props = {}) => (
        <label className="block">
            <span className="text-sm font-medium">{label}</span>
            <input {...props} value={data[name]} onChange={(e) => setData(name, e.target.value)}
                className="mt-1 w-full rounded border border-black/15 px-3 py-2 focus:border-teal focus:outline-none" />
            {errors[name] && <span className="text-sm text-red-700">{errors[name]}</span>}
        </label>
    );

    return (
        <Section title="Planning something complex? Start a conversation.">
            <div className="grid gap-12 lg:grid-cols-3">
                <form onSubmit={submit} className="space-y-5 lg:col-span-2">
                    {flash.success && <p className="rounded bg-teal-light p-4">{flash.success}</p>}
                    <div className="flex flex-wrap gap-2">
                        {ROUTES.map(([v, l]) => (
                            <button type="button" key={v} onClick={() => setData('route', v)}
                                className={`rounded-full border px-4 py-1.5 text-sm ${data.route === v ? 'border-teal bg-teal text-white' : 'border-black/10'}`}>{l}</button>
                        ))}
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                        {field('name', 'Name', { required: true })}
                        {field('organisation', 'Organisation')}
                        {field('email', 'Email', { type: 'email', required: true })}
                        {field('phone', 'Phone', { type: 'tel' })}
                    </div>
                    <label className="block">
                        <span className="text-sm font-medium">Tell us about the event</span>
                        <textarea rows={5} required value={data.note} onChange={(e) => setData('note', e.target.value)}
                            className="mt-1 w-full rounded border border-black/15 px-3 py-2 focus:border-teal focus:outline-none" />
                        {errors.note && <span className="text-sm text-red-700">{errors.note}</span>}
                    </label>
                    <input type="text" name="website" value={data.website} onChange={(e) => setData('website', e.target.value)} className="hidden" tabIndex={-1} autoComplete="off" />
                    {site.turnstileSiteKey && <div className="cf-turnstile" data-sitekey={site.turnstileSiteKey} data-callback="onTurnstile" />}
                    <button disabled={processing} className="rounded-full bg-teal px-6 py-3 font-semibold text-white disabled:opacity-50">Start a conversation</button>
                </form>
                <aside className="space-y-2 text-sm">
                    {/* Named new-business contact (GPJ device, §6.6) — add once Susan names the person. */}
                    <p className="font-bold">OmniSpace 3D Events Ltd</p>
                    <p>{site.address?.streetAddress}, {site.address?.addressLocality}, Kenya</p>
                    {site.phones?.map((p) => <p key={p}>{p}</p>)}
                    <p><a className="text-teal" href={`mailto:${site.email}`}>{site.email}</a></p>
                </aside>
            </div>
        </Section>
    );
}
