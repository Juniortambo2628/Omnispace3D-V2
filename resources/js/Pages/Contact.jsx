import { useForm, usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import { Reveal } from '../Components/Motion';
import { Badge } from '../Components/Ui';

const ROUTES = [['new-business', 'New business'], ['general', 'General'], ['careers', 'Careers']];

function Field({ label, error, children }) {
    return (
        <label className="block">
            <span className="text-sm font-semibold text-night">{label}</span>
            {children}
            {error && <span className="mt-1 block text-sm text-red-700">{error}</span>}
        </label>
    );
}

const input = 'mt-2 w-full border-0 border-b-2 border-night/15 bg-transparent px-0 py-3 text-lg focus:border-teal focus:outline-none focus:ring-0';

/** One page, short form, triaged New business / General / Careers (Blueprint §6.6). */
export default function Contact({ newBusiness }) {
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

    return (
        <div className="mx-auto flex max-w-[1360px] flex-wrap gap-18 px-4 pb-32 pt-16 sm:px-10 sm:pt-20">
            <Reveal className="min-w-0 flex-[1_1_380px]">
                <Badge>Contact</Badge>
                <h1 className="text-[clamp(44px,5.4vw,84px)] font-bold leading-[0.98] tracking-[-0.03em] text-night">Planning something complex?</h1>
                <p className="mt-6 text-[21px] leading-[1.55]">Start a conversation. Tell us the scale, the date and the protocol level, and the right person will come back to you.</p>

                <dl className="mt-14 space-y-6 border-t border-teal-light pt-8 text-[17px]">
                    {/* Named new-business contact (GPJ device, §6.6) — set in /admin › Site settings. */}
                    {newBusiness && (
                        <div>
                            <dt className="text-sm text-muted">New business</dt>
                            <dd className="mt-1">
                                <span className="block font-semibold text-night">{newBusiness.name}</span>
                                {newBusiness.title && <span className="block text-muted">{newBusiness.title}</span>}
                                {newBusiness.email && <a href={`mailto:${newBusiness.email}`} className="block font-semibold text-teal-ink hover:text-teal-dark">{newBusiness.email}</a>}
                                {newBusiness.phone && <a href={`tel:${newBusiness.phone.replace(/\s/g, '')}`} className="block font-semibold text-night hover:text-teal-ink">{newBusiness.phone}</a>}
                            </dd>
                        </div>
                    )}
                    <div><dt className="text-sm text-muted">Office</dt><dd className="mt-1 font-semibold text-night">{site.address?.streetAddress}, {site.address?.addressLocality}, Kenya</dd></div>
                    <div><dt className="text-sm text-muted">Phone</dt><dd className="mt-1 space-y-1">{site.phones?.map((p) => <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="block font-semibold text-night hover:text-teal-ink">{p}</a>)}</dd></div>
                    <div><dt className="text-sm text-muted">Email</dt><dd className="mt-1"><a href={`mailto:${site.email}`} className="font-semibold text-teal-ink hover:text-teal-dark">{site.email}</a></dd></div>
                </dl>
            </Reveal>

            <form onSubmit={submit} className="min-w-0 flex-[1.4_1_560px] bg-teal-light/50 p-6 sm:p-12">
                {flash.success ? (
                    <div className="flex min-h-[420px] flex-col items-start justify-center">
                        <img src="/brand/icon.svg" alt="" className="h-14 w-auto" />
                        <p className="mt-6 text-3xl font-bold text-night">{flash.success}</p>
                    </div>
                ) : (
                    <div className="space-y-8">
                        <fieldset>
                            <legend className="text-sm font-semibold text-night">This is about</legend>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {ROUTES.map(([v, l]) => (
                                    <button type="button" key={v} onClick={() => setData('route', v)} aria-pressed={data.route === v}
                                        className={`min-h-11 rounded-full border px-5 text-[15px] transition ${data.route === v ? 'border-teal-ink bg-teal-ink text-white' : 'border-night/20 bg-white hover:border-teal'}`}>{l}</button>
                                ))}
                            </div>
                        </fieldset>
                        <div className="grid gap-8 sm:grid-cols-2">
                            <Field label="Name" error={errors.name}><input required value={data.name} onChange={(e) => setData('name', e.target.value)} className={input} autoComplete="name" /></Field>
                            <Field label="Organisation" error={errors.organisation}><input value={data.organisation} onChange={(e) => setData('organisation', e.target.value)} className={input} autoComplete="organization" /></Field>
                            <Field label="Email" error={errors.email}><input type="email" required value={data.email} onChange={(e) => setData('email', e.target.value)} className={input} autoComplete="email" /></Field>
                            <Field label="Phone" error={errors.phone}><input type="tel" value={data.phone} onChange={(e) => setData('phone', e.target.value)} className={input} autoComplete="tel" /></Field>
                        </div>
                        <Field label={data.route === 'careers' ? 'Tell us about yourself' : 'Tell us about the event'} error={errors.note}>
                            <textarea rows={5} required value={data.note} onChange={(e) => setData('note', e.target.value)} className={`${input} resize-y`} />
                        </Field>
                        <input type="text" name="website" value={data.website} onChange={(e) => setData('website', e.target.value)} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                        {site.turnstileSiteKey && <div className="cf-turnstile" data-sitekey={site.turnstileSiteKey} data-callback="onTurnstile" />}
                        <button disabled={processing} className="inline-flex min-h-14 items-center rounded-full bg-teal-ink px-8 text-[17px] font-bold text-white hover:bg-teal-dark disabled:opacity-50">
                            {processing ? 'Sending…' : 'Start a conversation'}
                        </button>
                    </div>
                )}
            </form>
        </div>
    );
}
