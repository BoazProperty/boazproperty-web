import type { LangCode } from './langs';

// NOTE: th = source. en = to be human-reviewed. ru/zh/de/no/fr/it = AI draft, NOT human-reviewed (noindex).
export interface UI {
  title: string;
  description: string;
  tagline: string;
  heroTitle: string;
  heroText: string;
  book: string;
  nav: [string, string, string, string, string, string, string];
  valuesTitle: string;
  values: [string, string, string, string];
  soon: string;
  chooseLang: string;
  notFoundTitle: string;
  notFoundText: string;
  backHome: string;
  rights: string;
}

export const UI_TEXT: Record<LangCode, UI> = {
  th: {
    title: 'BOAZ PROPERTY | อสังหาริมทรัพย์ไทย บนความไว้วางใจ',
    description: 'BOAZ PROPERTY แพลตฟอร์มอสังหาริมทรัพย์ในประเทศไทย ซื้อ ขาย เช่า บ้าน คอนโด วิลล่า และที่ดิน ผ่านเอเจนต์ที่ผ่านการตรวจสอบ',
    tagline: 'Beyond Property. Beyond Expectations.',
    heroTitle: 'อสังหาริมทรัพย์เพื่อความมั่นคงของชีวิต',
    heroText: 'ซื้อ ขาย และเช่าทรัพย์สินทั่วประเทศไทย ผ่านเอเจนต์ที่ผ่านการตรวจสอบ และทีมงานที่ดูแลคุณตลอดขั้นตอน',
    book: 'นัดหมายชมทรัพย์',
    nav: ['หน้าแรก', 'ซื้อ', 'ขาย', 'เช่า', 'บริการของเรา', 'เกี่ยวกับเรา', 'ติดต่อเรา'],
    valuesTitle: 'สิ่งที่เรายึดมั่น',
    values: ['ซื่อสัตย์', 'ไว้วางใจ', 'มั่นคง', 'เติบโตอย่างยั่งยืน'],
    soon: 'เว็บไซต์กำลังอยู่ระหว่างพัฒนา ระบบค้นหาและรายการทรัพย์จะเปิดให้ใช้งานเร็ว ๆ นี้',
    chooseLang: 'เลือกภาษา / Choose your language',
    notFoundTitle: 'ไม่พบหน้าที่ต้องการ',
    notFoundText: 'หน้านี้อาจถูกย้ายหรือลบไปแล้ว',
    backHome: 'กลับหน้าแรก',
    rights: 'สงวนลิขสิทธิ์',
  },
  en: {
    title: 'BOAZ PROPERTY | Thailand Real Estate Built on Trust',
    description: 'BOAZ PROPERTY is a Thailand real estate platform to buy, sell and rent houses, condos, villas and land through vetted agents.',
    tagline: 'Beyond Property. Beyond Expectations.',
    heroTitle: 'Real estate for a secure life',
    heroText: 'Buy, sell and rent property across Thailand with vetted agents and a team that looks after you at every step.',
    book: 'Book a viewing',
    nav: ['Home', 'Buy', 'Sell', 'Rent', 'Our services', 'About us', 'Contact us'],
    valuesTitle: 'What we stand for',
    values: ['Honesty', 'Trust', 'Stability', 'Sustainable growth'],
    soon: 'This website is under development. Search and property listings will open soon.',
    chooseLang: 'Choose your language',
    notFoundTitle: 'Page not found',
    notFoundText: 'This page may have been moved or removed.',
    backHome: 'Back to home',
    rights: 'All rights reserved',
  },
  ru: {
    title: 'BOAZ PROPERTY | Недвижимость Таиланда, построенная на доверии',
    description: 'BOAZ PROPERTY — платформа недвижимости в Таиланде: покупка, продажа и аренда домов, кондо, вилл и земли через проверенных агентов.',
    tagline: 'Beyond Property. Beyond Expectations.',
    heroTitle: 'Недвижимость для надёжной жизни',
    heroText: 'Покупайте, продавайте и арендуйте недвижимость по всему Таиланду с проверенными агентами и командой, которая сопровождает вас на каждом шаге.',
    book: 'Записаться на просмотр',
    nav: ['Главная', 'Купить', 'Продать', 'Аренда', 'Услуги', 'О нас', 'Контакты'],
    valuesTitle: 'Наши ценности',
    values: ['Честность', 'Доверие', 'Надёжность', 'Устойчивый рост'],
    soon: 'Сайт находится в разработке. Поиск и список объектов скоро откроются.',
    chooseLang: 'Выберите язык',
    notFoundTitle: 'Страница не найдена',
    notFoundText: 'Возможно, страница была перемещена или удалена.',
    backHome: 'На главную',
    rights: 'Все права защищены',
  },
  zh: {
    title: 'BOAZ PROPERTY | 以信任为基的泰国房地产平台',
    description: 'BOAZ PROPERTY 是泰国房地产平台，通过经过审核的经纪人买卖和租赁房屋、公寓、别墅和土地。',
    tagline: 'Beyond Property. Beyond Expectations.',
    heroTitle: '为安稳人生而选的房产',
    heroText: '通过经过审核的经纪人，在泰国各地买卖和租赁房产，团队全程为您提供协助。',
    book: '预约看房',
    nav: ['首页', '购买', '出售', '租赁', '我们的服务', '关于我们', '联系我们'],
    valuesTitle: '我们的理念',
    values: ['诚实', '信任', '稳固', '可持续成长'],
    soon: '网站正在开发中，搜索功能和房源列表即将开放。',
    chooseLang: '选择语言',
    notFoundTitle: '找不到页面',
    notFoundText: '该页面可能已被移动或删除。',
    backHome: '返回首页',
    rights: '版权所有',
  },
  de: {
    title: 'BOAZ PROPERTY | Immobilien in Thailand, auf Vertrauen gebaut',
    description: 'BOAZ PROPERTY ist eine Immobilienplattform in Thailand: Häuser, Eigentumswohnungen, Villen und Grundstücke über geprüfte Makler kaufen, verkaufen und mieten.',
    tagline: 'Beyond Property. Beyond Expectations.',
    heroTitle: 'Immobilien für ein sicheres Leben',
    heroText: 'Kaufen, verkaufen und mieten Sie Immobilien in ganz Thailand mit geprüften Maklern und einem Team, das Sie bei jedem Schritt begleitet.',
    book: 'Besichtigung vereinbaren',
    nav: ['Startseite', 'Kaufen', 'Verkaufen', 'Mieten', 'Leistungen', 'Über uns', 'Kontakt'],
    valuesTitle: 'Wofür wir stehen',
    values: ['Ehrlichkeit', 'Vertrauen', 'Stabilität', 'Nachhaltiges Wachstum'],
    soon: 'Diese Website befindet sich im Aufbau. Suche und Immobilienangebote folgen in Kürze.',
    chooseLang: 'Sprache wählen',
    notFoundTitle: 'Seite nicht gefunden',
    notFoundText: 'Diese Seite wurde möglicherweise verschoben oder entfernt.',
    backHome: 'Zur Startseite',
    rights: 'Alle Rechte vorbehalten',
  },
  no: {
    title: 'BOAZ PROPERTY | Eiendom i Thailand bygget på tillit',
    description: 'BOAZ PROPERTY er en eiendomsplattform i Thailand for å kjøpe, selge og leie hus, leiligheter, villaer og tomter gjennom godkjente meglere.',
    tagline: 'Beyond Property. Beyond Expectations.',
    heroTitle: 'Eiendom for et trygt liv',
    heroText: 'Kjøp, selg og lei eiendom i hele Thailand med godkjente meglere og et team som følger deg i hvert steg.',
    book: 'Bestill visning',
    nav: ['Hjem', 'Kjøp', 'Selg', 'Lei', 'Våre tjenester', 'Om oss', 'Kontakt oss'],
    valuesTitle: 'Dette står vi for',
    values: ['Ærlighet', 'Tillit', 'Stabilitet', 'Bærekraftig vekst'],
    soon: 'Nettstedet er under utvikling. Søk og boligannonser åpner snart.',
    chooseLang: 'Velg språk',
    notFoundTitle: 'Siden ble ikke funnet',
    notFoundText: 'Siden kan ha blitt flyttet eller fjernet.',
    backHome: 'Til forsiden',
    rights: 'Alle rettigheter reservert',
  },
  fr: {
    title: 'BOAZ PROPERTY | Immobilier en Thaïlande bâti sur la confiance',
    description: 'BOAZ PROPERTY est une plateforme immobilière en Thaïlande : achetez, vendez et louez maisons, condos, villas et terrains via des agents vérifiés.',
    tagline: 'Beyond Property. Beyond Expectations.',
    heroTitle: "L'immobilier pour une vie sereine",
    heroText: 'Achetez, vendez et louez des biens partout en Thaïlande avec des agents vérifiés et une équipe qui vous accompagne à chaque étape.',
    book: 'Réserver une visite',
    nav: ['Accueil', 'Acheter', 'Vendre', 'Louer', 'Nos services', 'À propos', 'Contact'],
    valuesTitle: 'Nos valeurs',
    values: ['Honnêteté', 'Confiance', 'Stabilité', 'Croissance durable'],
    soon: "Ce site est en cours de développement. La recherche et les annonces ouvriront bientôt.",
    chooseLang: 'Choisissez votre langue',
    notFoundTitle: 'Page introuvable',
    notFoundText: 'Cette page a peut-être été déplacée ou supprimée.',
    backHome: "Retour à l'accueil",
    rights: 'Tous droits réservés',
  },
  it: {
    title: 'BOAZ PROPERTY | Immobili in Thailandia costruiti sulla fiducia',
    description: 'BOAZ PROPERTY è una piattaforma immobiliare in Thailandia: acquista, vendi e affitta case, condomini, ville e terreni tramite agenti verificati.',
    tagline: 'Beyond Property. Beyond Expectations.',
    heroTitle: 'Immobili per una vita sicura',
    heroText: 'Acquista, vendi e affitta immobili in tutta la Thailandia con agenti verificati e un team che ti accompagna in ogni passo.',
    book: 'Prenota una visita',
    nav: ['Home', 'Acquista', 'Vendi', 'Affitta', 'I nostri servizi', 'Chi siamo', 'Contatti'],
    valuesTitle: 'I nostri valori',
    values: ['Onestà', 'Fiducia', 'Stabilità', 'Crescita sostenibile'],
    soon: 'Il sito è in fase di sviluppo. Ricerca e annunci saranno presto disponibili.',
    chooseLang: 'Scegli la lingua',
    notFoundTitle: 'Pagina non trovata',
    notFoundText: 'Questa pagina potrebbe essere stata spostata o rimossa.',
    backHome: 'Torna alla home',
    rights: 'Tutti i diritti riservati',
  },
};
