import { Form, Head } from '@inertiajs/react';
import { ArrowUpRight, LockKeyhole, MailOpen } from 'lucide-react';
import { ProtectedText } from '@/components/protected-text';
import { claim } from '@/routes/undangan';
import { HeritageScenicPanel } from './invitation-cover';
import { invitation } from './invitation-data';
import {
    HeritageCorner,
    HeritageOvalMirror,
    MelatiDivider,
} from './invitation-javanese';

type Props = {
    guestName: string;
    guestSlug: string;
    invitationAssets: { style: string; compat: string };
    locked: boolean;
};

export default function InvitationAccess({
    guestName,
    guestSlug,
    invitationAssets,
    locked,
}: Props) {
    return (
        <>
            <Head title="Undangan Pernikahan">
                <link
                    head-key="invitation-style"
                    rel="stylesheet"
                    href={invitationAssets.style}
                />
                <link
                    head-key="invitation-compat"
                    rel="stylesheet"
                    href={invitationAssets.compat}
                />
            </Head>
            <main className="heritage-invitation">
                <section className="heritage-cover" aria-label="Akses undangan">
                    <div className="cover-visual">
                        <HeritageScenicPanel
                            priority
                            centerContent="portrait"
                            className="is-in-view"
                        />
                        <span className="art-caption">
                            THE WEDDING OF {invitation.monogram.first} &amp;{' '}
                            {invitation.monogram.second} ·{' '}
                            {invitation.date.year}
                        </span>
                    </div>

                    <div className="cover-editorial">
                        <HeritageCorner position="top-left" tone="mauve" />
                        <HeritageCorner position="top-right" tone="mauve" />
                        <HeritageCorner position="bottom-left" tone="mauve" />
                        <HeritageCorner position="bottom-right" tone="mauve" />

                        <div className="cover-monogram" aria-hidden="true">
                            <span>{invitation.monogram.first}</span>
                            <em>&amp;</em>
                            <span>{invitation.monogram.second}</span>
                        </div>

                        <div className="cover-mobile-portrait">
                            <HeritageOvalMirror size="sm" mode="portrait">
                                <div className="oval-portrait-mask">
                                    <img
                                        src={invitation.coupleHeroPhoto.src}
                                        alt={invitation.coupleHeroPhoto.alt}
                                        width={invitation.coupleHeroPhoto.width}
                                        height={
                                            invitation.coupleHeroPhoto.height
                                        }
                                        loading="eager"
                                        decoding="sync"
                                    />
                                </div>
                            </HeritageOvalMirror>
                        </div>

                        <p className="eyebrow">The Wedding Of</p>

                        <h1 className="cover-script-title">
                            <ProtectedText>
                                {invitation.coupleDisplay.firstShort}
                            </ProtectedText>
                            <span className="script-amp">&amp;</span>
                            <ProtectedText>
                                {invitation.coupleDisplay.secondShort}
                            </ProtectedText>
                        </h1>

                        <p className="cover-date-line">
                            {invitation.date.fullLabel}
                        </p>

                        <MelatiDivider
                            tone="mauve"
                            className="cover-divider"
                            ambient={false}
                        />

                        <div className="guest-card">
                            <p className="guest-card__salutation">
                                Kepada Yth. Bapak/Ibu/Saudara/i
                            </p>
                            <strong className="guest-card__name" translate="no">
                                {guestName}
                            </strong>
                            <p className="guest-card__note">
                                {locked
                                    ? 'Batas browser untuk undangan ini sudah penuh.'
                                    : 'Tekan tombol di bawah untuk membuka undangan pribadi Anda.'}
                            </p>
                        </div>

                        {locked ? (
                            <p className="access-locked">
                                <LockKeyhole size={16} />
                                <span>
                                    Hubungi pengirim undangan agar akses browser
                                    Anda direset.
                                </span>
                            </p>
                        ) : (
                            <Form
                                action={claim().url}
                                method={claim().method}
                                className="access-form"
                            >
                                {({ processing, errors }) => (
                                    <>
                                        <input
                                            type="hidden"
                                            name="guest_slug"
                                            value={guestSlug}
                                        />
                                        <button
                                            className="heritage-button"
                                            type="submit"
                                            disabled={processing}
                                        >
                                            <MailOpen size={17} />
                                            <span>
                                                {processing
                                                    ? 'Membuka…'
                                                    : 'Buka Undangan'}
                                            </span>
                                            <ArrowUpRight size={16} />
                                        </button>
                                        {errors.access && (
                                            <p
                                                className="form-error access-error"
                                                role="alert"
                                            >
                                                {errors.access}
                                            </p>
                                        )}
                                    </>
                                )}
                            </Form>
                        )}

                        <p className="cover-footnote">
                            Mohon maaf apabila ada kesalahan penulisan nama atau
                            gelar.
                        </p>
                    </div>
                </section>
            </main>
        </>
    );
}
