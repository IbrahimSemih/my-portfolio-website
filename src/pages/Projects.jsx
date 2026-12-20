import { useRef, useState, useSyncExternalStore } from 'react';
import ScreenshotGallery from '../components/ScreenshotGallery';
import packmixerIcon from '../assets/projects/packmixer/icon.webp';
import packmixerMixer from '../assets/projects/packmixer/mixer.webp';
import packmixerPicker from '../assets/projects/packmixer/texture-picker.webp';
import packmixerHome from '../assets/projects/packmixer/home.webp';
import ibanIcon from '../assets/projects/iban-cuzdanim/icon.webp';
import ibanHome from '../assets/projects/iban-cuzdanim/home.webp';
import ibanDetails from '../assets/projects/iban-cuzdanim/iban-details.webp';
import ibanAdd from '../assets/projects/iban-cuzdanim/add-iban.webp';
import ibanCards from '../assets/projects/iban-cuzdanim/cards.webp';
import ibanAddCard from '../assets/projects/iban-cuzdanim/add-card.webp';
import napsakIcon from '../assets/projects/napsak/icon.webp';
import napsakHome from '../assets/projects/napsak/home.webp';
import napsakPoll from '../assets/projects/napsak/live-poll.webp';
import napsakDate from '../assets/projects/napsak/date-poll.webp';
import napsakWheel from '../assets/projects/napsak/wheel.webp';
import napsakGuest from '../assets/projects/napsak/guest-vote.webp';
import stockIcon from '../assets/projects/smartstock/icon.webp';
import stockHome from '../assets/projects/smartstock/home.webp';
import stockProducts from '../assets/projects/smartstock/products.webp';
import stockHistory from '../assets/projects/smartstock/history.webp';
import stockReports from '../assets/projects/smartstock/reports.webp';
import stockDark from '../assets/projects/smartstock/dark.webp';
import { useLang } from '../i18n';
import './Projects.css';

/* ---------- Card artwork ---------- */

/* Phone screenshots: the first one in front, the others fanned out behind it.
   A full-width card has room for two more at the outer edges. */
function PhoneCover({ shots, tone, wide }) {
  const [front, left, right, ...rest] = shots;
  const [farLeft, farRight] = wide ? rest : [];
  return (
    <div className={`art art-phones art--${tone}`}>
      {farLeft && <img className="art-screen art-screen--far-left" src={farLeft.src} alt="" width={farLeft.width} height={farLeft.height} />}
      {left && <img className="art-screen art-screen--left" src={left.src} alt="" width={left.width} height={left.height} />}
      <img className="art-screen art-screen--front" src={front.src} alt={front.alt} width={front.width} height={front.height} />
      {right && <img className="art-screen art-screen--right" src={right.src} alt="" width={right.width} height={right.height} />}
      {farRight && <img className="art-screen art-screen--far-right" src={farRight.src} alt="" width={farRight.width} height={farRight.height} />}
    </div>
  );
}

/* Cover built from real screenshots; the first one in the list leads. */
function ShotCover({ shots, tone = 'ink', wide }) {
  const [first] = shots;
  if (first.height > first.width) return <PhoneCover shots={shots} tone={tone} wide={wide} />;
  return <img className="art art-shot" src={first.src} alt={first.alt} width={first.width} height={first.height} />;
}

function DocArt() {
  return (
    <div className="art art-doc art--ink">
      <div className="art-paper">
        <span style={{ width: '70%' }} />
        <span />
        <span className="art-paper-hl" />
        <span style={{ width: '60%' }} />
      </div>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
      <pre className="art-json">{'{ "type":\n  "transfer",\n  "gpa": 3.42 }'}</pre>
    </div>
  );
}

function SiteArt() {
  return (
    <div className="art art-site art--stone">
      <div className="art-site-win">
        <div className="art-site-pill" />
        <div className="art-site-line" style={{ width: '78%' }} />
        <div className="art-site-line" style={{ width: '58%' }} />
        <div className="art-site-line art-site-line--accent" style={{ width: '40%' }} />
        <div className="art-site-foot" />
      </div>
    </div>
  );
}

/* ---------- Idle illustrations ---------- */

function PhonesIdle() {
  return (
    <div className="idle">
      <div className="idle-phone idle-phone--back idle-phone--left" />
      <div className="idle-phone idle-phone--front">
        <div className="art-block art-block--ink" />
        <div className="art-block art-block--stone" />
        <div className="art-block art-block--stone" />
      </div>
      <div className="idle-phone idle-phone--back idle-phone--right" />
    </div>
  );
}

function BrowserIdle() {
  return (
    <div className="idle">
      <div className="idle-browser">
        <div className="idle-browser-shadow" />
        <div className="idle-browser-win">
          <div className="idle-browser-bar">
            <span />
            <span />
            <span className="accent-dot" />
          </div>
          <div className="idle-browser-body">
            <div className="idle-line idle-line--title" />
            <div className="idle-line" style={{ width: '85%' }} />
            <div className="idle-line" style={{ width: '70%' }} />
            <div className="idle-cta" />
          </div>
        </div>
        <svg className="idle-cursor" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 3l14 7-6 2-2 6z" fill="#EFEDE7" stroke="#121210" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

/* ---------- Data ---------- */

const sides = [
  {
    id: 'mobile',
    index: '01',
    title: { en: 'Mobile', tr: 'Mobil' },
    hint: { en: '3 apps on Google Play', tr: "Google Play'de 3 uygulama" },
    stack: 'Flutter · Dart · Riverpod · Supabase · Firebase',
    idle: PhonesIdle,
    projects: [
      {
        id: 'napsak',
        title: 'Napsak',
        icon: napsakIcon,
        desc: { en: 'A polling app where groups of friends decide together where to eat, what to watch or which day to meet.', tr: 'Arkadaş gruplarının nerede yiyeceğine, ne izleyeceğine ya da hangi gün buluşacağına birlikte karar verdiği bir oylama uygulaması.' },
        features: {
          en: [
            'Live polls: add the options, share the link and watch the result update as votes come in',
            'Date and time polls: everyone marks when they are free, and the app scores the slots and highlights the best one',
            'Tie-breaks: the poll owner has the final say, a second round runs, or a wheel with a server-decided result is spun',
            'No app needed: friends without it vote as guests on the web, from the shared link',
          ],
          tr: [
            'Canlı oylama: seçenekleri ekle, bağlantıyı paylaş ve oylar geldikçe sonucun güncellenmesini izle',
            'Tarih ve saat oylaması: herkes ne zaman müsait olduğunu işaretler, uygulama saatleri puanlayıp en uygununu öne çıkarır',
            'Eşitlik bozma: son sözü oylamanın sahibi söyler, ikinci tur yapılır ya da sonucu sunucuda belirlenen bir çark çevrilir',
            'Uygulama gerekmez: uygulaması olmayan arkadaşlar paylaşılan bağlantıdan web’de misafir olarak oy verir',
          ],
        },
        tags: [
          'Flutter',
          'Dart',
          'Riverpod',
          'go_router',
          'Supabase',
          'PostgreSQL',
          'Firebase Cloud Messaging',
          'Vercel',
          'RLS',
          'Realtime',
          'Edge Functions',
          'Crashlytics',
          'pgTAP',
          'GitHub Actions',
        ],
        store: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=tr.net.napsak',
        tone: 'mint',
        featured: true,
        shots: [
          {
            src: napsakHome,
            width: 924,
            height: 2000,
            caption: { en: 'Open decisions and groups', tr: 'Açık kararlar ve gruplar' },
            alt: { en: 'Napsak home screen with a decision waiting for a vote and other open polls', tr: 'Oy bekleyen bir karar ve diğer açık oylamalarla Napsak ana ekranı' },
          },
          {
            src: napsakPoll,
            width: 924,
            height: 2000,
            caption: { en: 'Live poll results', tr: 'Canlı oylama sonuçları' },
            alt: { en: 'Live poll about where to eat, showing the share of votes for each place', tr: 'Nerede yeneceğine dair canlı oylama; her mekânın aldığı oy oranı görünüyor' },
          },
          {
            src: napsakDate,
            width: 924,
            height: 2000,
            caption: { en: 'Finding a date that suits everyone', tr: 'Herkese uyan tarihi bulmak' },
            alt: { en: 'Date poll grid with who can make each time slot, and the best slot highlighted', tr: 'Her saate kimin katılabileceğini gösteren tarih oylaması tablosu, en uygun saat vurgulu' },
          },
          {
            src: napsakWheel,
            width: 924,
            height: 2000,
            caption: { en: 'Tie-break wheel', tr: 'Eşitliği bozan çark' },
            alt: { en: 'Wheel spinning between two tied options, landing on one of them', tr: 'Berabere kalan iki seçenek arasında dönüp birinde duran çark' },
          },
          {
            src: napsakGuest,
            width: 924,
            height: 2000,
            caption: { en: 'Voting from the web, no app needed', tr: 'Uygulama olmadan web’den oy verme' },
            alt: { en: 'Guest voting page opened from a shared link in the browser', tr: 'Paylaşılan bağlantıdan tarayıcıda açılan misafir oy sayfası' },
          },
        ],
      },
      {
        id: 'iban',
        title: 'IBAN Cüzdanım',
        icon: ibanIcon,
        desc: { en: 'Keeps your IBANs and bank cards encrypted, on your phone only. Copy in one tap or share as a QR code.', tr: "IBAN'larını ve banka kartlarını yalnızca telefonunda, şifreli olarak saklar. Tek dokunuşla kopyala ya da QR kod olarak paylaş." },
        features: {
          en: [
            'Add an IBAN by scanning its QR code, and share any saved one the same way',
            'Validates every IBAN with its check digits (MOD-97) and detects the bank from the number',
            'Encrypts sensitive fields with AES-256-GCM; IBAN and card details are never sent to a server',
            'Locks with a PIN or biometrics, on launch and after a set time in the background, with a cooldown after repeated failed attempts',
          ],
          tr: [
            'QR kodunu tarayarak IBAN ekle, kayıtlı olanları da aynı şekilde paylaş',
            "Her IBAN'ı kontrol basamaklarıyla (MOD-97) doğrular ve bankayı numaradan tanır",
            'Hassas alanları AES-256-GCM ile şifreler; IBAN ve kart bilgileri hiçbir sunucuya gönderilmez',
            'Açılışta ve arka planda belirli bir süre kaldıktan sonra PIN ya da biyometrik doğrulamayla kilitlenir; art arda hatalı denemelerden sonra bekleme süresi başlar',
          ],
        },
        tags: [
          'Flutter',
          'Dart',
          'Riverpod',
          'SQLite',
          'Flutter Secure Storage',
          'AES-256-GCM',
          'local_auth',
          'Google Play Billing',
          'Google AdMob',
        ],
        store: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.ibrahim.iban_wallet',
        tone: 'cobalt',
        shots: [
          {
            src: ibanHome,
            width: 900,
            height: 2000,
            caption: { en: 'Saved IBANs', tr: "Kayıtlı IBAN'lar" },
            alt: { en: 'IBAN Cüzdanım home screen listing saved IBANs with copy, share and delete actions', tr: "Kayıtlı IBAN'ları kopyalama, paylaşma ve silme seçenekleriyle listeleyen IBAN Cüzdanım ana ekranı" },
          },
          {
            src: ibanDetails,
            width: 900,
            height: 2000,
            caption: { en: 'IBAN details with QR code', tr: 'QR kodlu IBAN ayrıntıları' },
            alt: { en: 'IBAN details screen showing the account and a QR code for sharing it', tr: 'Hesap bilgilerini ve paylaşmak için QR kodu gösteren IBAN ayrıntıları ekranı' },
          },
          {
            src: ibanAdd,
            width: 900,
            height: 2000,
            caption: { en: 'Adding an IBAN, bank detected', tr: 'IBAN ekleme, banka otomatik tanındı' },
            alt: { en: 'New IBAN form where the bank has been detected from the number', tr: 'Bankanın numaradan tanındığı yeni IBAN formu' },
          },
          {
            src: ibanCards,
            width: 900,
            height: 2000,
            caption: { en: 'Saved bank cards', tr: 'Kayıtlı banka kartları' },
            alt: { en: 'Cards tab listing saved bank cards with copy, share and delete actions', tr: 'Kayıtlı banka kartlarını kopyalama, paylaşma ve silme seçenekleriyle listeleyen Kartlar sekmesi' },
          },
          {
            src: ibanAddCard,
            width: 900,
            height: 2000,
            caption: { en: 'Adding a bank card', tr: 'Banka kartı ekleme' },
            alt: { en: 'New card form with a live preview of the bank card', tr: 'Kartın canlı önizlemesini gösteren yeni kart formu' },
          },
        ],
      },
      {
        id: 'smartstock',
        title: 'SmartStock',
        icon: stockIcon,
        desc: { en: 'Stock tracking for small businesses: manage products, stock movements and reports from your phone.', tr: 'Küçük işletmeler için stok takibi: ürünleri, stok hareketlerini ve raporları telefondan yönet.' },
        features: {
          en: [
            'Scan a barcode or QR code with the camera to find a product or add a new one',
            'Stock in and out history with date filters, and in-app alerts when an item drops below its set limit',
            'Daily, monthly, most-moved and stock value reports, with export to PDF and Excel',
            'Data stays on the device in SQLite, with optional Firebase backup and separate data for each account',
          ],
          tr: [
            'Kamerayla barkod ya da QR kod tarayarak ürünü bul veya yeni ürün ekle',
            'Tarih filtreli stok giriş/çıkış geçmişi ve belirlenen eşiğin altına düşen ürünler için uygulama içi uyarı',
            "Günlük, aylık, en çok hareket gören ürünler ve stok değeri raporları; PDF ve Excel'e aktarma",
            "Veriler cihazda SQLite'ta tutulur, istenirse Firebase'e yedeklenir; her hesabın verisi ayrıdır",
          ],
        },
        tags: ['Flutter', 'Dart', 'Provider', 'SQLite', 'Firebase Authentication', 'Cloud Firestore', 'Material 3'],
        store: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.devisb.stock_management',
        tone: 'sun',
        shots: [
          {
            src: stockHome,
            width: 900,
            height: 2000,
            caption: { en: 'Dashboard', tr: 'Ana panel' },
            alt: { en: 'SmartStock dashboard with product, stock and low-stock totals', tr: 'Ürün, stok ve kritik stok toplamlarını gösteren SmartStock ana paneli' },
          },
          {
            src: stockProducts,
            width: 900,
            height: 2000,
            caption: { en: 'Products and stock levels', tr: 'Ürünler ve stok durumu' },
            alt: { en: 'Product list with search, category and brand filters, prices and stock levels', tr: 'Arama, kategori ve marka filtreleri, fiyatlar ve stok durumuyla ürün listesi' },
          },
          {
            src: stockHistory,
            width: 900,
            height: 2000,
            caption: { en: 'Stock history', tr: 'Stok geçmişi' },
            alt: { en: 'Stock history listing items in and out with dates', tr: 'Giren ve çıkan ürünleri tarihleriyle listeleyen stok geçmişi' },
          },
          {
            src: stockReports,
            width: 900,
            height: 2000,
            caption: { en: 'Reports and export', tr: 'Raporlar ve dışa aktarma' },
            alt: { en: 'Reports screen with Excel and PDF export and stock movement reports', tr: "Excel ve PDF'e aktarma seçenekleri ile stok hareket raporlarının bulunduğu Raporlar ekranı" },
          },
          {
            src: stockDark,
            width: 900,
            height: 2000,
            caption: { en: 'Dark theme', tr: 'Koyu tema' },
            alt: { en: 'SmartStock dashboard in the dark theme', tr: 'Koyu temada SmartStock ana paneli' },
          },
        ],
      },
    ],
  },
  {
    id: 'web',
    index: '02',
    title: { en: 'Web', tr: 'Web' },
    hint: { en: 'Sites & tools', tr: 'Siteler ve araçlar' },
    stack: 'React · TypeScript · Vite · Node.js · Python',
    idle: BrowserIdle,
    projects: [
      {
        id: 'packmixer',
        title: 'PackMixer',
        icon: packmixerIcon,
        desc: { en: 'Mix the best parts of your favourite Minecraft texture packs into one, right in the browser.', tr: 'En sevdiğin Minecraft doku paketlerinin en iyi kısımlarını doğrudan tarayıcıda tek bir pakette birleştir.' },
        features: {
          en: [
            'Packs split into 18 categories: take the sword from one, the armour from another, or pick texture by texture',
            'Mixing runs on your own device with no file uploads, and a game-like scene previews every change live',
            'Converts packs between Minecraft Java 1.8.9 and 1.21+ to match the version you choose',
            'Premium plan with a cloud library, payments in 5 currencies and 8 languages, including right-to-left Arabic',
          ],
          tr: [
            'Paketler 18 kategoriye ayrılır: kılıcı birinden, zırhı diğerinden al ya da doku doku seç',
            'Birleştirme dosya yüklenmeden kendi cihazında çalışır; oyun benzeri bir sahne her değişikliği canlı gösterir',
            'Paketleri seçtiğin sürüme göre Minecraft Java 1.8.9 ile 1.21+ arasında dönüştürür',
            'Bulut kütüphaneli Premium plan, 5 para biriminde ödeme ve sağdan sola yazılan Arapça dahil 8 dil',
          ],
        },
        tags: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Web Workers', 'Cloudflare Workers', 'Supabase', 'Polar', 'Vitest'],
        store: 'packmixer.net',
        url: 'https://packmixer.net',
        featured: true,
        // The first screenshot is also the card cover.
        shots: [
          {
            src: packmixerHome,
            width: 2000,
            height: 1125,
            caption: { en: 'Home page and pack upload', tr: 'Ana sayfa ve paket yükleme' },
            alt: { en: 'PackMixer home page with a drop area for texture pack zip files and folders', tr: 'Doku paketi zip dosyaları ve klasörleri için sürükle-bırak alanı olan PackMixer ana sayfası' },
          },
          {
            src: packmixerMixer,
            width: 2000,
            height: 1125,
            caption: { en: 'Mixer with live preview', tr: 'Canlı önizlemeli birleştirici' },
            alt: { en: 'PackMixer editor: a game-like scene previews the mixed pack next to the recipe and export options', tr: 'PackMixer düzenleyicisi: oyun benzeri bir sahne, tarif ve dışa aktarma seçeneklerinin yanında birleştirilen paketi gösteriyor' },
          },
          {
            src: packmixerPicker,
            width: 2000,
            height: 1125,
            caption: { en: 'Texture-by-texture picker', tr: 'Doku doku seçici' },
            alt: { en: 'PackMixer block picker comparing cobblestone, dirt, grass, planks and stone textures from three packs', tr: 'Üç paketten kırık taş, toprak, çimen, tahta ve taş dokularını karşılaştıran PackMixer blok seçicisi' },
          },
        ],
      },
      {
        id: 'documatch',
        title: 'DocuMatch',
        desc: { en: 'PDF in, clean data out.', tr: 'PDF girer, temiz veri çıkar.' },
        features: {
          en: [
            'Turns academic PDFs into text with OCR',
            'Classifies documents with NLP',
            'Pulls out key fields such as GPA',
            'Returns everything as structured JSON',
          ],
          tr: [
            "Akademik PDF'leri OCR ile metne çevirir",
            'Belgeleri NLP ile sınıflandırır',
            'Not ortalaması gibi önemli alanları çıkarır',
            'Sonuçların hepsini yapılandırılmış JSON olarak döndürür',
          ],
        },
        tags: ['Python', 'OCR', 'NLP', 'OpenAI'],
        art: DocArt,
      },
      {
        id: 'portfolio',
        title: { en: 'This portfolio', tr: 'Bu portföy' },
        desc: { en: 'React + Vite, built from scratch.', tr: 'React ve Vite ile sıfırdan yapıldı.' },
        features: {
          en: [
            'Hand-written CSS, no UI library',
            'Keyboard and screen-reader friendly',
            'Respects reduced-motion settings',
            'Responsive down to small phones',
          ],
          tr: [
            'Elle yazılmış CSS, UI kütüphanesi yok',
            'Klavye ve ekran okuyucu dostu',
            'Hareketi azaltma ayarına uyar',
            'Küçük ekranlı telefonlarda da düzgün görünür',
          ],
        },
        tags: ['React', 'Vite', 'CSS'],
        store: 'GitHub',
        url: 'https://github.com/IbrahimSemih/my-portfolio-website',
        art: SiteArt,
      },
    ],
  },
];

/* ---------- Helpers ---------- */

function useMediaQuery(query) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Project card ---------- */

const MAX_TAGS = 3;
const MAX_TAGS_FEATURED = 8;

function ProjectCard({ id, title, icon, desc, features, tags, store, url, art, shots, tone, featured, order }) {
  const [open, setOpen] = useState(false);
  const { t } = useLang();
  const Art = art;
  const detailsId = `proj-${id}-details`;
  // Long stacks stay short until the card is opened; a full-width card has room for more.
  const maxTags = featured ? MAX_TAGS_FEATURED : MAX_TAGS;
  const isTrimmed = !open && tags.length > maxTags + 1;
  const visibleTags = isTrimmed ? tags.slice(0, maxTags) : tags;

  return (
    <article className={`proj${featured ? ' proj--featured' : ''}${open ? ' proj--open' : ''}`} style={{ '--order': order }}>
      {shots ? (
        <div className="art-wrap">
          <ShotCover shots={shots} tone={tone} wide={featured} />
        </div>
      ) : (
        <div className="art-wrap" aria-hidden="true">
          <Art />
        </div>
      )}

      <h3 className="proj-title">
        <button
          type="button"
          className="proj-toggle"
          aria-expanded={open}
          aria-controls={detailsId}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="proj-name">
            {icon && <img className="proj-icon" src={icon} alt="" width="44" height="44" />}
            {title}
          </span>
          <span className="proj-plus" aria-hidden="true" />
          <span className="sr-only">
            {open ? t({ en: ' — hide details', tr: ' — ayrıntıları gizle' }) : t({ en: ' — show details', tr: ' — ayrıntıları göster' })}
          </span>
        </button>
      </h3>
      <p className="proj-desc">{desc}</p>

      <div id={detailsId} className="proj-details" inert={!open}>
        <div className="proj-details-inner">
          <ul className="proj-features">
            {features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          {shots?.length > 1 && <ScreenshotGallery title={title} shots={shots} />}
        </div>
      </div>

      <div className="proj-foot">
        <ul className="proj-tags mono" lang="en" aria-label={t({ en: 'Built with', tr: 'Kullanılan teknolojiler' })}>
          {visibleTags.map((t) => (
            <li key={t}>{t}</li>
          ))}
          {isTrimmed && (
            <li>
              +{tags.length - maxTags}
              <span className="sr-only" lang={t({ en: 'en', tr: 'tr' })}>
                {t({ en: ' more, open details to see all', tr: ' tane daha, hepsi için ayrıntıları aç' })}
              </span>
            </li>
          )}
        </ul>
        {url && (
          <a className="proj-store mono" lang="en" href={url} target="_blank" rel="noopener noreferrer">
            {store}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
              <path d="M7 17L17 7M8 7h9v9" />
            </svg>
            <span className="sr-only" lang={t({ en: 'en', tr: 'tr' })}>
              {t({ en: ' (opens in a new tab)', tr: ' (yeni sekmede açılır)' })}
            </span>
          </a>
        )}
      </div>
    </article>
  );
}

function ProjectList({ projects }) {
  const { t } = useLang();
  return (
    <div className="pane-projects">
      {projects.map((p, i) => (
        <ProjectCard
          key={p.id}
          {...p}
          title={t(p.title)}
          desc={t(p.desc)}
          features={t(p.features)}
          shots={p.shots?.map((s) => ({ ...s, caption: t(s.caption), alt: t(s.alt) }))}
          order={i}
        />
      ))}
    </div>
  );
}

/* ---------- Desktop: two panes that expand ---------- */

function PaneSplit() {
  const [open, setOpen] = useState(null);
  const { t } = useLang();
  const toggle = (id) => setOpen((cur) => (cur === id ? null : id));

  return (
    <div className="panes">
      {sides.map(({ id, index, title, hint, stack, idle, projects }) => {
        const Idle = idle;
        const isOpen = open === id;
        const state = isOpen ? 'open' : open ? 'shrunk' : 'idle';
        const regionId = `pane-${id}-projects`;
        return (
          <div key={id} className={`pane pane--${id} pane--${state}`}>
            <button
              type="button"
              className="pane-toggle"
              onClick={() => toggle(id)}
              aria-expanded={isOpen}
              aria-controls={regionId}
            >
              <span className="mono pane-hint">
                {index} · {isOpen ? t({ en: 'Close', tr: 'Kapat' }) : t(hint)}
              </span>
              <span className="pane-title">
                {t(title)}{' '}
                <span className="pane-title-arrow" aria-hidden="true">
                  ↗
                </span>
              </span>
              <span className="sr-only">
                {isOpen
                  ? t({ en: ` — hide ${title.en.toLowerCase()} projects`, tr: ` — ${title.tr.toLocaleLowerCase('tr')} projeleri gizle` })
                  : t({ en: ` — show ${title.en.toLowerCase()} projects`, tr: ` — ${title.tr.toLocaleLowerCase('tr')} projeleri göster` })}
              </span>
            </button>

            <div id={regionId} className="pane-body">
              {isOpen ? (
                <ProjectList projects={projects} />
              ) : (
                <div className="idle-wrap" aria-hidden="true">
                  <Idle />
                </div>
              )}
            </div>

            <div className="mono pane-stack" lang="en">
              {stack}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Phone: segmented tabs + swipe ---------- */

function PaneTabs() {
  const [active, setActive] = useState(sides[0].id);
  const [dir, setDir] = useState(0);
  const { t } = useLang();
  const tabRefs = useRef({});
  const listRef = useRef(null);
  const panelRef = useRef(null);
  const touch = useRef(null);

  const activeIndex = sides.findIndex((s) => s.id === active);
  const side = sides[activeIndex];

  const select = (id, { focus = false } = {}) => {
    if (!id || id === active) return;
    const nextIndex = sides.findIndex((s) => s.id === id);
    setDir(nextIndex > activeIndex ? 1 : -1);
    setActive(id);
    if (focus) tabRefs.current[id]?.focus();

    // If the user has scrolled into the cards, bring the new panel's start back into view.
    const panel = panelRef.current;
    const list = listRef.current;
    if (panel && list) {
      const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 0;
      const offset = headerH + list.offsetHeight + 16;
      const top = panel.getBoundingClientRect().top;
      if (top < offset - 1) {
        window.scrollTo({
          top: window.scrollY + top - offset,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        });
      }
    }
  };

  const onKeyDown = (e) => {
    const last = sides.length - 1;
    let next = null;
    if (e.key === 'ArrowRight') next = activeIndex === last ? 0 : activeIndex + 1;
    else if (e.key === 'ArrowLeft') next = activeIndex === 0 ? last : activeIndex - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    if (next === null) return;
    e.preventDefault();
    select(sides[next].id, { focus: true });
  };

  const onTouchStart = (e) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touch.current.x;
    const dy = t.clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    select(sides[activeIndex + (dx < 0 ? 1 : -1)]?.id);
  };

  return (
    <div className="ptabs">
      <div
        ref={listRef}
        className={`ptabs-list ptabs-list--${active}`}
        role="tablist"
        aria-label={t({ en: 'Project type', tr: 'Proje türü' })}
        onKeyDown={onKeyDown}
      >
        <span className="ptabs-indicator" aria-hidden="true" />
        {sides.map(({ id, title, projects }) => (
          <button
            key={id}
            ref={(el) => {
              tabRefs.current[id] = el;
            }}
            type="button"
            role="tab"
            id={`ptab-${id}`}
            className="ptabs-tab"
            aria-selected={active === id}
            aria-controls="ptab-panel"
            tabIndex={active === id ? 0 : -1}
            onClick={() => select(id)}
          >
            {t(title)}
            <span className="ptabs-count" aria-hidden="true">
              {projects.length}
            </span>
            <span className="sr-only">
              , {projects.length} {t({ en: 'projects', tr: 'proje' })}
            </span>
          </button>
        ))}
      </div>

      <div
        key={active}
        ref={panelRef}
        id="ptab-panel"
        role="tabpanel"
        aria-labelledby={`ptab-${active}`}
        tabIndex={0}
        className={`pane pane--${active} pane--open pane--tab`}
        data-dir={dir}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="pane-head" aria-hidden="true">
          <span className="mono pane-hint">
            {side.index} · {t(side.hint)}
          </span>
          <span className="pane-title">
            {t(side.title)} <span className="pane-title-arrow">↗</span>
          </span>
        </div>
        <ProjectList projects={side.projects} />
        <div className="mono pane-stack" lang="en">
          {side.stack}
        </div>
      </div>

    </div>
  );
}

/* ---------- Section ---------- */

function Projects() {
  const narrow = useMediaQuery('(max-width: 760px)');
  const { t } = useLang();

  return (
    <section id="work" className="work container" aria-labelledby="work-title">
      <div className="work-head" data-reveal>
        <h2 id="work-title">{t({ en: 'Pick a side', tr: 'Bir taraf seç' })}</h2>
        <span className="mono work-hint">
          {narrow ? t({ en: 'Tap or swipe', tr: 'Dokun ya da kaydır' }) : t({ en: 'Click a side to open', tr: 'Açmak için bir tarafa tıkla' })}
        </span>
      </div>

      <div data-reveal style={{ '--reveal-delay': '120ms' }}>
        {narrow ? <PaneTabs /> : <PaneSplit />}
      </div>
    </section>
  );
}

export default Projects;
