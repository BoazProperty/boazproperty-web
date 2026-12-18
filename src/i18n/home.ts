import type { LangCode } from './langs';

// Text for the home page only. th = source. en = to be human-reviewed. Others = AI draft (noindex).
export interface HomeText {
  eyebrow: string;
  tabs: [string, string, string]; // buy, rent, sell
  fieldType: string;
  types: [string, string, string, string, string]; // any, house, condo, villa, land
  fieldArea: string;
  areaPh: string;
  searchBtn: string;
  sellText: string;
  sellBtn: string;
  searchNote: string;
  stepsTitle: string;
  steps: [{ t: string; d: string }, { t: string; d: string }, { t: string; d: string }];
  cards: [{ t: string; d: string }, { t: string; d: string }, { t: string; d: string }]; // buy, sell, rent
  more: string;
  featuredTitle: string;
  featuredSoon: string;
  agentTitle: string;
  agentText: string;
  agentCta: string;
}

export const HOME: Record<LangCode, HomeText> = {
  th: {
    eyebrow: 'อสังหาริมทรัพย์ทั่วประเทศไทย',
    tabs: ['ซื้อ', 'เช่า', 'ฝากขาย'],
    fieldType: 'ประเภททรัพย์',
    types: ['ทุกประเภท', 'บ้านเดี่ยว', 'คอนโด', 'วิลล่า', 'ที่ดิน'],
    fieldArea: 'ทำเล',
    areaPh: 'จังหวัดหรือพื้นที่ที่สนใจ',
    searchBtn: 'ค้นหา',
    sellText: 'ฝากขายหรือให้เช่าทรัพย์ของคุณผ่านเอเจนต์ที่ผ่านการตรวจสอบ ประกาศหลายภาษา เลือกระดับการแสดงที่ตั้งได้',
    sellBtn: 'ฝากขายกับเรา',
    searchNote: 'ระบบค้นหากำลังเปิดเร็ว ๆ นี้',
    stepsTitle: 'ง่าย โปร่งใส ไว้ใจได้',
    steps: [
      { t: 'ค้นหา', d: 'เลือกทำเล ประเภท และงบประมาณที่ต้องการ' },
      { t: 'ผ่านการตรวจสอบ', d: 'ทุกประกาศและเอเจนต์ผ่านการตรวจโดยทีมงานก่อนเผยแพร่' },
      { t: 'ติดต่อผ่านเรา', d: 'ทีมงานประสานนัดชมและดูแลทุกขั้นตอนให้คุณ' },
    ],
    cards: [
      { t: 'ซื้อ', d: 'บ้าน คอนโด วิลล่า และที่ดิน พร้อมข้อมูลที่ชัดเจน' },
      { t: 'ฝากขาย', d: 'ให้เอเจนต์ที่ผ่านการตรวจสอบดูแลทรัพย์ของคุณ' },
      { t: 'เช่า', d: 'ค้นหาที่พักตามทำเลและงบประมาณ' },
    ],
    more: 'ดูรายละเอียด',
    featuredTitle: 'ทรัพย์แนะนำ',
    featuredSoon: 'รายการทรัพย์กำลังจะเปิดให้ชม',
    agentTitle: 'ร่วมเป็นส่วนหนึ่งของเครือข่ายเอเจนต์ BOAZ',
    agentText: 'ทำงานอย่างซื่อสัตย์ สร้างรายได้ และเติบโตไปพร้อมกับเรา ผ่านการตรวจสอบและเงื่อนไขที่โปร่งใส',
    agentCta: 'สนใจเป็นเอเจนต์',
  },
  en: {
    eyebrow: 'Real estate across Thailand',
    tabs: ['Buy', 'Rent', 'Sell'],
    fieldType: 'Property type',
    types: ['All types', 'House', 'Condo', 'Villa', 'Land'],
    fieldArea: 'Location',
    areaPh: 'Province or area',
    searchBtn: 'Search',
    sellText: 'List or let your property through vetted agents. Multilingual listings and a choice of how your location is shown.',
    sellBtn: 'List with us',
    searchNote: 'Search is opening soon',
    stepsTitle: 'Simple, transparent, trustworthy',
    steps: [
      { t: 'Search', d: 'Choose the area, type and budget you want.' },
      { t: 'Vetted', d: 'Every listing and agent is checked by our team before publication.' },
      { t: 'Contact through us', d: 'Our team coordinates viewings and looks after every step.' },
    ],
    cards: [
      { t: 'Buy', d: 'Houses, condos, villas and land with clear information.' },
      { t: 'Sell', d: 'Let a vetted agent look after your property.' },
      { t: 'Rent', d: 'Find a home by area and budget.' },
    ],
    more: 'Learn more',
    featuredTitle: 'Featured properties',
    featuredSoon: 'Listings are opening soon',
    agentTitle: 'Join the BOAZ agent network',
    agentText: 'Work honestly, earn an income and grow with us, under transparent vetting and terms.',
    agentCta: 'Become an agent',
  },
  ru: {
    eyebrow: 'Недвижимость по всему Таиланду',
    tabs: ['Купить', 'Аренда', 'Продать'],
    fieldType: 'Тип объекта',
    types: ['Любой тип', 'Дом', 'Кондо', 'Вилла', 'Земля'],
    fieldArea: 'Район',
    areaPh: 'Провинция или район',
    searchBtn: 'Найти',
    sellText: 'Разместите объект на продажу или в аренду через проверенных агентов. Объявления на нескольких языках и выбор показа местоположения.',
    sellBtn: 'Разместить у нас',
    searchNote: 'Поиск скоро откроется',
    stepsTitle: 'Просто, прозрачно, надёжно',
    steps: [
      { t: 'Поиск', d: 'Выберите район, тип и бюджет.' },
      { t: 'Проверка', d: 'Каждое объявление и каждого агента проверяет наша команда до публикации.' },
      { t: 'Связь через нас', d: 'Команда организует просмотры и сопровождает каждый шаг.' },
    ],
    cards: [
      { t: 'Купить', d: 'Дома, кондо, виллы и земля с понятной информацией.' },
      { t: 'Продать', d: 'Доверьте объект проверенному агенту.' },
      { t: 'Аренда', d: 'Найдите жильё по району и бюджету.' },
    ],
    more: 'Подробнее',
    featuredTitle: 'Рекомендуемые объекты',
    featuredSoon: 'Объекты скоро появятся',
    agentTitle: 'Станьте частью сети агентов BOAZ',
    agentText: 'Работайте честно, зарабатывайте и растите вместе с нами: прозрачная проверка и условия.',
    agentCta: 'Стать агентом',
  },
  zh: {
    eyebrow: '泰国全境房地产',
    tabs: ['购买', '租赁', '出售'],
    fieldType: '房产类型',
    types: ['全部类型', '独栋房屋', '公寓', '别墅', '土地'],
    fieldArea: '地区',
    areaPh: '府或区域',
    searchBtn: '搜索',
    sellText: '通过经过审核的经纪人出售或出租您的房产。多语言房源，可选择位置显示方式。',
    sellBtn: '委托我们出售',
    searchNote: '搜索功能即将开放',
    stepsTitle: '简单、透明、可信赖',
    steps: [
      { t: '搜索', d: '选择您想要的区域、类型和预算。' },
      { t: '经过审核', d: '每条房源和每位经纪人在发布前都经过团队审核。' },
      { t: '通过我们联系', d: '团队负责安排看房并协助每个环节。' },
    ],
    cards: [
      { t: '购买', d: '信息清晰的房屋、公寓、别墅和土地。' },
      { t: '出售', d: '让经过审核的经纪人为您打理房产。' },
      { t: '租赁', d: '按区域和预算寻找住所。' },
    ],
    more: '了解更多',
    featuredTitle: '精选房源',
    featuredSoon: '房源即将开放',
    agentTitle: '加入 BOAZ 经纪人网络',
    agentText: '诚实工作、创造收入，与我们一同成长，审核与条款公开透明。',
    agentCta: '成为经纪人',
  },
  de: {
    eyebrow: 'Immobilien in ganz Thailand',
    tabs: ['Kaufen', 'Mieten', 'Verkaufen'],
    fieldType: 'Immobilienart',
    types: ['Alle Arten', 'Haus', 'Wohnung', 'Villa', 'Grundstück'],
    fieldArea: 'Lage',
    areaPh: 'Provinz oder Gebiet',
    searchBtn: 'Suchen',
    sellText: 'Verkaufen oder vermieten Sie Ihre Immobilie über geprüfte Makler. Mehrsprachige Angebote und Wahl der Standortanzeige.',
    sellBtn: 'Bei uns inserieren',
    searchNote: 'Die Suche öffnet in Kürze',
    stepsTitle: 'Einfach, transparent, vertrauenswürdig',
    steps: [
      { t: 'Suchen', d: 'Wählen Sie Gebiet, Art und Budget.' },
      { t: 'Geprüft', d: 'Jedes Angebot und jeder Makler wird vor der Veröffentlichung von unserem Team geprüft.' },
      { t: 'Kontakt über uns', d: 'Unser Team koordiniert Besichtigungen und begleitet jeden Schritt.' },
    ],
    cards: [
      { t: 'Kaufen', d: 'Häuser, Wohnungen, Villen und Grundstücke mit klaren Informationen.' },
      { t: 'Verkaufen', d: 'Überlassen Sie Ihre Immobilie einem geprüften Makler.' },
      { t: 'Mieten', d: 'Finden Sie ein Zuhause nach Gebiet und Budget.' },
    ],
    more: 'Mehr erfahren',
    featuredTitle: 'Ausgewählte Immobilien',
    featuredSoon: 'Angebote folgen in Kürze',
    agentTitle: 'Werden Sie Teil des BOAZ-Maklernetzwerks',
    agentText: 'Arbeiten Sie ehrlich, verdienen Sie und wachsen Sie mit uns, bei transparenter Prüfung und klaren Bedingungen.',
    agentCta: 'Makler werden',
  },
  no: {
    eyebrow: 'Eiendom over hele Thailand',
    tabs: ['Kjøp', 'Leie', 'Selg'],
    fieldType: 'Eiendomstype',
    types: ['Alle typer', 'Hus', 'Leilighet', 'Villa', 'Tomt'],
    fieldArea: 'Beliggenhet',
    areaPh: 'Provins eller område',
    searchBtn: 'Søk',
    sellText: 'Legg ut eiendommen din for salg eller utleie via kontrollerte meglere. Flerspråklige annonser og valg av hvordan beliggenheten vises.',
    sellBtn: 'Legg ut hos oss',
    searchNote: 'Søket åpner snart',
    stepsTitle: 'Enkelt, åpent og pålitelig',
    steps: [
      { t: 'Søk', d: 'Velg område, type og budsjett.' },
      { t: 'Kontrollert', d: 'Hver annonse og hver megler kontrolleres av teamet vårt før publisering.' },
      { t: 'Kontakt via oss', d: 'Teamet koordinerer visninger og følger opp hvert steg.' },
    ],
    cards: [
      { t: 'Kjøp', d: 'Hus, leiligheter, villaer og tomter med tydelig informasjon.' },
      { t: 'Selg', d: 'La en kontrollert megler ta seg av eiendommen din.' },
      { t: 'Leie', d: 'Finn bolig etter område og budsjett.' },
    ],
    more: 'Les mer',
    featuredTitle: 'Utvalgte eiendommer',
    featuredSoon: 'Annonsene åpner snart',
    agentTitle: 'Bli en del av BOAZ meglernettverk',
    agentText: 'Arbeid ærlig, tjen penger og voks sammen med oss, med åpen kontroll og tydelige vilkår.',
    agentCta: 'Bli megler',
  },
  fr: {
    eyebrow: 'L’immobilier dans toute la Thaïlande',
    tabs: ['Acheter', 'Louer', 'Vendre'],
    fieldType: 'Type de bien',
    types: ['Tous types', 'Maison', 'Appartement', 'Villa', 'Terrain'],
    fieldArea: 'Secteur',
    areaPh: 'Province ou zone',
    searchBtn: 'Rechercher',
    sellText: 'Mettez votre bien en vente ou en location via des agents vérifiés. Annonces multilingues et choix de l’affichage de l’emplacement.',
    sellBtn: 'Publier chez nous',
    searchNote: 'La recherche ouvrira bientôt',
    stepsTitle: 'Simple, transparent, fiable',
    steps: [
      { t: 'Rechercher', d: 'Choisissez le secteur, le type et le budget.' },
      { t: 'Vérifié', d: 'Chaque annonce et chaque agent est contrôlé par notre équipe avant publication.' },
      { t: 'Contact via nous', d: 'Notre équipe organise les visites et vous accompagne à chaque étape.' },
    ],
    cards: [
      { t: 'Acheter', d: 'Maisons, appartements, villas et terrains avec des informations claires.' },
      { t: 'Vendre', d: 'Confiez votre bien à un agent vérifié.' },
      { t: 'Louer', d: 'Trouvez un logement selon le secteur et le budget.' },
    ],
    more: 'En savoir plus',
    featuredTitle: 'Biens à la une',
    featuredSoon: 'Les annonces ouvriront bientôt',
    agentTitle: 'Rejoignez le réseau d’agents BOAZ',
    agentText: 'Travaillez honnêtement, gagnez votre vie et grandissez avec nous, avec un contrôle et des conditions transparents.',
    agentCta: 'Devenir agent',
  },
  it: {
    eyebrow: 'Immobili in tutta la Thailandia',
    tabs: ['Compra', 'Affitta', 'Vendi'],
    fieldType: 'Tipo di immobile',
    types: ['Tutti i tipi', 'Casa', 'Appartamento', 'Villa', 'Terreno'],
    fieldArea: 'Zona',
    areaPh: 'Provincia o area',
    searchBtn: 'Cerca',
    sellText: 'Metti in vendita o in affitto il tuo immobile tramite agenti verificati. Annunci multilingue e scelta di come mostrare la posizione.',
    sellBtn: 'Pubblica con noi',
    searchNote: 'La ricerca aprirà presto',
    stepsTitle: 'Semplice, trasparente, affidabile',
    steps: [
      { t: 'Cerca', d: 'Scegli zona, tipo e budget.' },
      { t: 'Verificato', d: 'Ogni annuncio e ogni agente è controllato dal nostro team prima della pubblicazione.' },
      { t: 'Contatto tramite noi', d: 'Il nostro team organizza le visite e ti segue in ogni passo.' },
    ],
    cards: [
      { t: 'Compra', d: 'Case, appartamenti, ville e terreni con informazioni chiare.' },
      { t: 'Vendi', d: 'Affida il tuo immobile a un agente verificato.' },
      { t: 'Affitta', d: 'Trova casa per zona e budget.' },
    ],
    more: 'Scopri di più',
    featuredTitle: 'Immobili in evidenza',
    featuredSoon: 'Gli annunci apriranno presto',
    agentTitle: 'Entra nella rete di agenti BOAZ',
    agentText: 'Lavora con onestà, guadagna e cresci con noi, con controlli e condizioni trasparenti.',
    agentCta: 'Diventa agente',
  },
};
