import heritageScenic from '../../../images/heritage-scenic.jpg';
import heritageShare from '../../../images/heritage-share.jpg';
import couplePortrait from '../../../images/prewedding/couple-portrait.jpg';
import bridePortrait from '../../../images/prewedding/bride-portrait.jpg';
import groomPortrait from '../../../images/prewedding/groom-portrait.jpg';

export type Attendance = 'hadir' | 'tidak' | 'belum';

export type Wish = {
    id: number;
    name: string;
    attendance: Attendance;
    message: string;
};

export type GalleryPhoto = {
    id: string;
    src: string;
    alt: string;
    caption: string;
    featured?: boolean;
    width: number;
    height: number;
    objectPosition?: string;
};

const venueAddress = 'Ds. Kebonagung, Kec. Sawahan, Kab. Nganjuk, Jawa Timur';
const venueMapsUrl = 'https://www.google.com/maps?q=-7.689476,111.806274';

export const invitation = {
    coupleDisplay: {
        firstShort: 'Febri',
        secondShort: 'Agis',
        pairLabel: 'Febri & Agis',
        pairAria: 'Febri dan Agis',
    },
    groom: {
        short: 'Febri',
        full: 'Ahmad Febri Kurniawan, S.E.',
        role: 'Mempelai Pria',
        childLabel: 'Putra dari',
        father: 'Bapak Saeroni',
        mother: 'Ibu Binti Amanah',
        photo: groomPortrait,
        photoAlt:
            'Potret Ahmad Febri Kurniawan mengenakan busana beskap adat Jawa warna maroon',
    },
    bride: {
        short: 'Agis',
        full: 'Yaya Mugis Agisni',
        role: 'Mempelai Wanita',
        childLabel: 'Putri dari',
        father: 'Abah Rosyid',
        mother: 'Ibu Sri Wahyuni',
        photo: bridePortrait,
        photoAlt:
            'Potret Yaya Mugis Agisni mengenakan kebaya putih dan batik adat Jawa membawa melati',
    },
    monogram: {
        first: 'F',
        second: 'A',
    },
    date: {
        dayName: 'Minggu',
        dayNumber: '31',
        monthName: 'Januari',
        year: '2027',
        fullLabel: 'Minggu, 31 Januari 2027',
        compactLabel: '31 JANUARI 2027',
        countdownTargetIso: '2027-01-31T00:00:00+07:00',
    },
    musicTitle: 'Sarining Kartika',
    scenicArtwork: heritageScenic,
    shareArtwork: heritageShare,
    coupleHeroPhoto: {
        src: couplePortrait,
        alt: 'Potret berdua Ahmad Febri Kurniawan dan Yaya Mugis Agisni dalam busana adat Jawa',
        width: 1200,
        height: 1600,
    },
    gallery: [
        {
            id: '01',
            src: couplePortrait,
            alt: 'Potret berdua Febri dan Agis dalam balutan busana adat Jawa maroon dan kebaya putih',
            caption: 'Potret Berdua',
            featured: true,
            width: 1200,
            height: 1600,
            objectPosition: 'center 18%',
        },
        {
            id: '02',
            src: bridePortrait,
            alt: 'Potret anggun Yaya Mugis Agisni mengenakan kebaya putih brokat dan roncean melati',
            caption: 'Rona Melati',
            width: 900,
            height: 1600,
            objectPosition: 'center 14%',
        },
        {
            id: '03',
            src: groomPortrait,
            alt: 'Potret Ahmad Febri Kurniawan duduk dengan beskap maroon dan keris adat Jawa',
            caption: 'Wibawa Jawa',
            width: 900,
            height: 1600,
            objectPosition: 'center 16%',
        },
    ] satisfies GalleryPhoto[],
    quoteArabic:
        'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِقَوْمٍ يَتَفَكَّرُونَ',
    quote: 'Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.',
    quoteSource: 'Q.S. Ar-Rum : 21',
    events: [
        {
            name: 'Resepsi Pernikahan',
            subtitle: 'Walimatul Ursy · Kediaman Mempelai Pria',
            day: 'Minggu',
            date: '31',
            month: 'Januari 2027',
            time: 'Sewaktu-waktu (Jam bebas)',
            venue: 'Kediaman Mempelai Pria',
            address: venueAddress,
            mapsUrl: venueMapsUrl,
            calendarStart: '20270131',
            calendarEnd: '20270201',
        },
    ],
    gifts: [
        {
            id: 'bri',
            provider: 'Bank BRI',
            number: '642401029567536',
            holder: 'Ahmad Febri Kurniawan',
        },
    ],
    giftDelivery: {
        recipient: 'Ahmad Febri Kurniawan',
        address: venueAddress,
    },
};

export const allInvitationImageUrls: readonly string[] = Array.from(
    new Set([
        invitation.scenicArtwork,
        invitation.coupleHeroPhoto.src,
        invitation.groom.photo,
        invitation.bride.photo,
        ...invitation.gallery.map((photo) => photo.src),
    ]),
);

export const attendanceLabels: Record<Attendance, string> = {
    hadir: 'Hadir',
    tidak: 'Berhalangan',
    belum: 'Belum pasti',
};

export function formatAccountNumber(number: string): string {
    return number
        .replace(/\D/g, '')
        .replace(/(.{4})/g, '$1 ')
        .trim();
}

export function getGoogleCalendarUrl(): string {
    const [primaryEvent] = invitation.events;
    const parameters = new URLSearchParams({
        action: 'TEMPLATE',
        text: `Pernikahan ${invitation.coupleDisplay.pairLabel}`,
        dates: `${primaryEvent.calendarStart}/${primaryEvent.calendarEnd}`,
        ctz: 'Asia/Jakarta',
        details: [
            `Pernikahan ${invitation.groom.full} & ${invitation.bride.full}`,
            '',
            `${primaryEvent.name}: ${primaryEvent.day}, ${primaryEvent.date} ${primaryEvent.month} · ${primaryEvent.time}`,
            `Lokasi: ${primaryEvent.venue}, ${primaryEvent.address}`,
            `Google Maps: ${primaryEvent.mapsUrl}`,
        ].join('\n'),
        location: `${primaryEvent.venue}, ${primaryEvent.address}`,
    });

    return `https://calendar.google.com/calendar/render?${parameters.toString()}`;
}
