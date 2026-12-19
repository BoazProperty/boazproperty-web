// Privacy notice + site terms (DRAFT — must be reviewed by a Thai lawyer / PDPA adviser before launch).
// Thai is the binding text. Other languages are AI drafts (noindex until reviewed by a human).
// Rule: nothing here may claim facts that are not true yet (no certifications, no invented contact details).
import type { LangCode } from './langs';
import type { PageText } from './pages/types';

/** Bump whenever the privacy text changes in substance: it is stored with every consent record. */
export const POLICY_VERSION = '2026-12-draft-1';

export type LegalSlug = 'privacy' | 'terms';
export const LEGAL_SLUGS: LegalSlug[] = ['privacy', 'terms'];

export const LEGAL_NAV: Record<LangCode, { privacy: string; terms: string }> = {
  th: { privacy: 'นโยบายความเป็นส่วนตัว', terms: 'ข้อกำหนดการใช้งาน' },
  en: { privacy: 'Privacy notice', terms: 'Terms of use' },
  ru: { privacy: 'Политика конфиденциальности', terms: 'Условия использования' },
  zh: { privacy: '隐私声明', terms: '使用条款' },
  de: { privacy: 'Datenschutzhinweise', terms: 'Nutzungsbedingungen' },
  no: { privacy: 'Personvernerklæring', terms: 'Brukervilkår' },
  fr: { privacy: 'Politique de confidentialité', terms: "Conditions d'utilisation" },
  it: { privacy: 'Informativa sulla privacy', terms: 'Termini di utilizzo' },
};

type LegalSet = Record<LegalSlug, PageText>;

const th: LegalSet = {
  privacy: {
    title: 'นโยบายความเป็นส่วนตัว (ฉบับร่าง) | BOAZ PROPERTY',
    description: 'ฉบับร่างนโยบายความเป็นส่วนตัวของ BOAZ PROPERTY อธิบายว่าเก็บข้อมูลอะไร ใช้ทำอะไร เก็บนานแค่ไหน และสิทธิของเจ้าของข้อมูลตาม PDPA',
    h1: 'นโยบายความเป็นส่วนตัว',
    lead: 'หน้านี้อธิบายว่า BOAZ PROPERTY เก็บ ใช้ และเปิดเผยข้อมูลส่วนบุคคลของคุณอย่างไร ตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)',
    note: '⚠ ฉบับร่างสำหรับระยะพัฒนา ยังไม่ผ่านการตรวจจากที่ปรึกษากฎหมาย/ผู้เชี่ยวชาญ PDPA และยังไม่ใช่ข้อความสุดท้าย ช่องที่เขียนว่า [รอระบุ] จะถูกเติมให้ครบก่อนเปิดให้ใช้งานจริง เวอร์ชันข้อความ: ' + POLICY_VERSION,
    sections: [
      { h2: '1. ผู้ควบคุมข้อมูลส่วนบุคคล', items: ['[รอระบุ: ชื่อนิติบุคคลหรือผู้ประกอบการ ที่อยู่ และช่องทางติดต่อเจ้าหน้าที่ดูแลข้อมูลส่วนบุคคล] ช่องทางติดต่ออย่างเป็นทางการจะประกาศที่หน้า "ติดต่อเรา"'] },
      { h2: '2. ข้อมูลที่เราเก็บในตอนนี้', items: [
        'ข้อมูลบัญชี: อีเมล ชื่อที่แสดง และข้อมูลยืนยันตัวตนจากบริการลงชื่อเข้าใช้ (อีเมล/รหัสผ่าน หรือ Google) เราไม่เห็นรหัสผ่านของคุณ',
        'ข้อมูลโปรไฟล์ที่คุณเลือกกรอก: เบอร์โทร LINE ID และรูปโปรไฟล์',
        'บันทึกความยินยอม: เวลา เวอร์ชันของนโยบายที่คุณยอมรับ และสถานะรับข่าวสารการตลาด',
        'เมื่อเปิดรับคำขอจากลูกค้า (หาซื้อบ้าน หาเช่าบ้าน ฝากขายบ้าน ฝากให้เช่า ติดต่อ) เราจะเก็บข้อมูลที่คุณกรอกในคำขอนั้นเพิ่ม และจะแจ้งรายละเอียดกับขอความยินยอมตรงจุดก่อนเก็บ',
        'เรายังไม่เก็บสำเนาบัตรประชาชนหรือเอกสารยืนยันตัวตน หากจำเป็นในอนาคตจะแจ้งและขอความยินยอมแยกต่างหาก',
      ] },
      { h2: '3. เราใช้ข้อมูลเพื่ออะไร', items: [
        'สร้างและดูแลบัญชี เข้าสู่ระบบ และปกป้องบัญชีของคุณ',
        'ติดต่อกลับและดำเนินการตามคำขอที่คุณส่งมา (เมื่อเปิดรับคำขอ)',
        'รักษาความปลอดภัยและป้องกันการใช้งานที่ไม่เหมาะสม เช่น สแปม',
        'ส่งข่าวสารหรือข้อเสนอทางการตลาด เฉพาะเมื่อคุณติ๊กยินยอมรับข่าวสารแยกต่างหาก และเปลี่ยนใจได้ทุกเมื่อ',
      ] },
      { h2: '4. ฐานทางกฎหมายที่เราอ้าง', items: [
        'ความยินยอมของคุณ (เช่น การเก็บโปรไฟล์ การรับข่าวสาร)',
        'การให้บริการตามที่คุณขอ (เช่น การดำเนินคำขอและการติดต่อกลับ)',
        'ประโยชน์โดยชอบด้วยกฎหมายของเรา ในเรื่องความปลอดภัยของระบบ โดยไม่กระทบสิทธิขั้นพื้นฐานของคุณเกินสมควร',
      ] },
      { h2: '5. ใครบ้างที่เกี่ยวข้องกับข้อมูล', items: [
        'ผู้ให้บริการระบบ: Google (Firebase Authentication และ Cloud Firestore) ฐานข้อมูลโปรไฟล์ตั้งอยู่ที่ภูมิภาค asia-southeast1 (สิงคโปร์) ส่วนระบบยืนยันตัวตนอาจประมวลผลนอกประเทศไทย ซึ่งหมายถึงอาจมีการส่งข้อมูลไปต่างประเทศ',
        'ทีมงาน BOAZ PROPERTY เข้าถึงได้เฉพาะข้อมูลที่จำเป็นตามหน้าที่',
        'เราไม่ขายข้อมูลส่วนบุคคลของคุณ และจะไม่เปิดเผยแก่บุคคลอื่นโดยไม่มีฐานทางกฎหมายหรือความยินยอม ยกเว้นตามคำสั่งของหน่วยงานที่มีอำนาจตามกฎหมาย',
      ] },
      { h2: '6. เก็บนานแค่ไหน', items: [
        '[รอระบุ: ระยะเวลาเก็บข้อมูลแต่ละประเภท] ร่างแนวทาง: เก็บข้อมูลบัญชีตลอดเวลาที่บัญชียังใช้งาน และลบหรือทำให้ไม่สามารถระบุตัวตนได้เมื่อคุณขอลบ ยกเว้นข้อมูลที่กฎหมายกำหนดให้เก็บ',
        'ข้อมูลที่สร้างระหว่างการทดสอบระบบจะถูกลบก่อนเปิดใช้งานจริง',
      ] },
      { h2: '7. สิทธิของคุณ', items: [
        'ขอเข้าถึงและขอสำเนาข้อมูลของคุณ · ขอให้แก้ไขให้ถูกต้อง (แก้ชื่อ เบอร์ LINE และรูปได้เองที่หน้าโปรไฟล์)',
        'ขอลบหรือทำให้ข้อมูลไม่สามารถระบุตัวตนได้ · ขอระงับหรือคัดค้านการใช้ข้อมูลในกรณีที่กฎหมายให้สิทธิ',
        'ถอนความยินยอมได้ทุกเมื่อ (เช่น เอาเครื่องหมายรับข่าวสารออกที่หน้าโปรไฟล์) การถอนไม่กระทบการใช้ข้อมูลก่อนหน้านั้น',
        'ร้องเรียนต่อสำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคลได้ หากเห็นว่าเราไม่ปฏิบัติตามกฎหมาย',
        'ช่องทางใช้สิทธิ: [รอระบุ] ระหว่างนี้โปรดติดต่อผ่านช่องทางที่ประกาศที่หน้า "ติดต่อเรา" เมื่อเปิดแล้ว',
      ] },
      { h2: '8. ความปลอดภัยของข้อมูล', items: [
        'ฐานข้อมูลตั้งกฎให้ปฏิเสธการเข้าถึงโดยค่าเริ่มต้น และอนุญาตเฉพาะสิ่งที่จำเป็น เช่น คุณอ่านและแก้ได้เฉพาะโปรไฟล์ของคุณเอง',
        'ไม่มีระบบใดปลอดภัยสมบูรณ์ หากเกิดเหตุละเมิดข้อมูลที่กระทบสิทธิของคุณ เราจะดำเนินการและแจ้งตามที่กฎหมายกำหนด',
      ] },
      { h2: '9. การเก็บข้อมูลในเครื่องของคุณ', items: [
        'เว็บไซต์ใช้พื้นที่เก็บข้อมูลของเบราว์เซอร์เพื่อจำสถานะการเข้าสู่ระบบ ตำแหน่งปุ่มบนหน้าจอ และตัวเลือกการดูหน้าเว็บ ไม่ใช้เพื่อโฆษณา',
        'ขณะนี้เราไม่ใช้เครื่องมือวิเคราะห์การเข้าชมหรือคุกกี้โฆษณา หากจะเพิ่มในอนาคต เราจะแจ้งและขอความยินยอมก่อน',
        'ตัวเลือก "ภาษาอื่น" (Google Translate) จะโหลดเมื่อคุณกดเลือกเท่านั้น และอยู่ภายใต้นโยบายของ Google',
      ] },
      { h2: '10. การเปลี่ยนแปลงนโยบาย', items: ['หากแก้ไขเนื้อหาสำคัญ เราจะเปลี่ยนเลขเวอร์ชันและขอให้คุณรับทราบ/ยืนยันใหม่เมื่อจำเป็น ฉบับภาษาไทยเป็นฉบับที่มีผลผูกพัน ฉบับภาษาอื่นเป็นคำแปลเพื่อความเข้าใจ'] },
    ],
  },
  terms: {
    title: 'ข้อกำหนดการใช้งานเว็บไซต์ (ฉบับร่าง) | BOAZ PROPERTY',
    description: 'ฉบับร่างข้อกำหนดการใช้งานเว็บไซต์ BOAZ PROPERTY ครอบคลุมบัญชีผู้ใช้ การใช้งานที่ห้าม ความถูกต้องของข้อมูล และช่องทางติดต่อผ่านบริษัท',
    h1: 'ข้อกำหนดการใช้งาน',
    lead: 'เงื่อนไขการใช้เว็บไซต์ boazproperty.com ของผู้เยี่ยมชมและสมาชิก (เงื่อนไขสำหรับเอเจนต์มีฉบับร่างแยกต่างหาก)',
    note: '⚠ ฉบับร่างสำหรับระยะพัฒนา ยังไม่ผ่านการตรวจจากที่ปรึกษากฎหมาย ยังไม่ใช่ข้อความสุดท้าย เวอร์ชันข้อความ: ' + POLICY_VERSION,
    sections: [
      { h2: '1. เกี่ยวกับบริการ', items: ['BOAZ PROPERTY เป็นแพลตฟอร์มด้านอสังหาริมทรัพย์ในประเทศไทย ข้อมูลบนเว็บไซต์มีไว้ประกอบการตัดสินใจเท่านั้น ไม่ใช่คำเสนอซื้อ ขาย หรือเช่าที่ผูกพัน และไม่ใช่คำแนะนำทางกฎหมายหรือการเงิน'] },
      { h2: '2. บัญชีผู้ใช้', items: [
        'ให้ข้อมูลที่เป็นความจริงและเป็นปัจจุบัน และรักษารหัสผ่านของคุณเป็นความลับ',
        'คุณรับผิดชอบการใช้งานที่เกิดขึ้นผ่านบัญชีของคุณ หากสงสัยว่าบัญชีถูกใช้โดยผู้อื่น ให้เปลี่ยนรหัสผ่านและแจ้งเรา',
        'เราอาจระงับบัญชีที่ใช้งานผิดข้อกำหนด',
      ] },
      { h2: '3. การใช้งานที่ห้าม', items: ['ห้ามส่งข้อมูลเท็จ แอบอ้างเป็นผู้อื่น ส่งสแปม พยายามเข้าถึงข้อมูลของผู้อื่นโดยไม่ได้รับอนุญาต รบกวนระบบ หรือใช้เว็บไซต์เพื่อวัตถุประสงค์ที่ผิดกฎหมาย'] },
      { h2: '4. ข้อมูลและความถูกต้อง', items: ['เราพยายามให้ข้อมูลถูกต้อง แต่ราคา สถานะ และรายละเอียดทรัพย์อาจเปลี่ยนแปลงได้ โปรดตรวจสอบกับทีมงานก่อนตัดสินใจเสมอ'] },
      { h2: '5. การติดต่อผ่านบริษัท', items: ['การติดต่อเรื่องทรัพย์สินเป็นไปตามขั้นตอนของ BOAZ PROPERTY โปรดระวังผู้ที่อ้างชื่อเราผ่านช่องทางที่เราไม่ได้ประกาศ'] },
      { h2: '6. ทรัพย์สินทางปัญญา', items: ['เนื้อหา เครื่องหมาย โลโก้ และการออกแบบของเว็บไซต์เป็นของ BOAZ PROPERTY หรือผู้อนุญาต ห้ามคัดลอกหรือนำไปใช้เชิงพาณิชย์โดยไม่ได้รับอนุญาต'] },
      { h2: '7. ข้อจำกัดความรับผิด', items: ['[รอที่ปรึกษากฎหมายกำหนดถ้อยคำ] ภายใต้ขอบเขตที่กฎหมายอนุญาต เราไม่รับผิดต่อความเสียหายทางอ้อมที่เกิดจากการใช้หรือใช้ไม่ได้ของเว็บไซต์ ข้อนี้ไม่ตัดสิทธิของผู้บริโภคตามกฎหมาย'] },
      { h2: '8. กฎหมายที่ใช้และการเปลี่ยนแปลง', items: ['ข้อกำหนดนี้อยู่ภายใต้กฎหมายไทย เราอาจแก้ไขข้อกำหนดได้ โดยประกาศฉบับใหม่ในหน้านี้ ฉบับภาษาไทยเป็นฉบับที่มีผลผูกพัน'] },
    ],
  },
};

const en: LegalSet = {
  privacy: {
    title: 'Privacy notice (draft) | BOAZ PROPERTY',
    description: 'Draft privacy notice of BOAZ PROPERTY: what personal data we collect, why, how long we keep it, and your rights under the Thai PDPA.',
    h1: 'Privacy notice',
    lead: 'This page explains how BOAZ PROPERTY collects, uses and discloses your personal data under the Thai Personal Data Protection Act B.E. 2562 (PDPA).',
    note: '⚠ Development-stage draft, not yet reviewed by a lawyer or PDPA adviser, and not the final text. Items marked [to be specified] will be completed before real use. English is a translation; the Thai version is binding. Text version: ' + POLICY_VERSION,
    sections: [
      { h2: '1. Data controller', items: ['[to be specified: legal entity or operator, address and contact of the data-protection contact]. Official contact channels will be published on the Contact page.'] },
      { h2: '2. Data we collect now', items: [
        'Account data: e-mail, display name and sign-in data from the sign-in provider (e-mail/password or Google). We never see your password.',
        'Profile data you choose to enter: phone number, LINE ID and profile photo.',
        'Consent record: time, the version of this notice you accepted, and whether you opted in to marketing.',
        'When customer requests open (buy, rent, sell, lease, contact) we will also store what you enter in them, and tell you the details and ask for consent at that point.',
        'We do not collect ID-card copies or identity documents. If this becomes necessary we will tell you and ask for separate consent.',
      ] },
      { h2: '3. Why we use it', items: [
        'To create and run your account, sign you in and protect it.',
        'To contact you and process requests you send (once requests are open).',
        'To keep the service secure and prevent misuse such as spam.',
        'To send news or offers only if you tick the separate marketing box; you can change your mind at any time.',
      ] },
      { h2: '4. Legal bases', items: ['Your consent (e.g. keeping a profile, marketing).', 'Providing the service you ask for (e.g. handling a request).', 'Our legitimate interest in system security, without overriding your fundamental rights.'] },
      { h2: '5. Who is involved', items: [
        'Service provider: Google (Firebase Authentication and Cloud Firestore). The profile database is located in asia-southeast1 (Singapore); sign-in processing may take place outside Thailand, so data may be transferred abroad.',
        'BOAZ PROPERTY staff only see the data they need for their role.',
        'We do not sell your personal data and will not disclose it without a legal basis or consent, except when required by a competent authority.',
      ] },
      { h2: '6. How long we keep it', items: ['[to be specified: retention periods]. Draft approach: keep account data while the account is active; delete or anonymise it when you ask, except data we must keep by law.', 'Data created during testing will be deleted before real launch.'] },
      { h2: '7. Your rights', items: [
        'Access and obtain a copy of your data; correct it (you can edit your name, phone/LINE and photo on your profile page).',
        'Request deletion or anonymisation; request restriction or object where the law gives you that right.',
        'Withdraw consent at any time (e.g. untick marketing on your profile). Withdrawal does not affect earlier use.',
        'Complain to the Personal Data Protection Committee Office if you believe we do not comply with the law.',
        'How to exercise rights: [to be specified]. Meanwhile, use the channel announced on the Contact page once it is published.',
      ] },
      { h2: '8. Security', items: ['The database denies access by default and allows only what is needed, e.g. you can read and edit only your own profile.', 'No system is perfectly secure. If a breach affects your rights we will act and notify as the law requires.'] },
      { h2: '9. Data stored on your device', items: [
        'The site uses browser storage to remember your sign-in state, button position and view options. It is not used for advertising.',
        'We currently use no analytics or advertising cookies. If we add any, we will tell you and ask for consent first.',
        'The "Other languages" option (Google Translate) loads only when you choose it and is governed by Google’s policies.',
      ] },
      { h2: '10. Changes', items: ['If we change this notice materially we will change the version number and ask you to acknowledge it again where needed.'] },
    ],
  },
  terms: {
    title: 'Terms of use (draft) | BOAZ PROPERTY',
    description: 'Draft terms of use for the BOAZ PROPERTY website: user accounts, prohibited use, accuracy of information and contact through the company.',
    h1: 'Terms of use',
    lead: 'Conditions for visitors and members using boazproperty.com (agent terms are a separate draft).',
    note: '⚠ Development-stage draft, not yet reviewed by a lawyer and not final. English is a translation; the Thai version is binding. Text version: ' + POLICY_VERSION,
    sections: [
      { h2: '1. About the service', items: ['BOAZ PROPERTY is a real-estate platform for Thailand. Information on the site is for guidance only; it is not a binding offer to buy, sell or rent, and not legal or financial advice.'] },
      { h2: '2. Accounts', items: ['Give true and current information and keep your password secret.', 'You are responsible for activity through your account; if you suspect misuse, change your password and tell us.', 'We may suspend accounts that breach these terms.'] },
      { h2: '3. Prohibited use', items: ['No false information, impersonation, spam, unauthorised access to others’ data, disruption of the system, or unlawful use.'] },
      { h2: '4. Accuracy of information', items: ['We aim to be accurate, but prices, status and property details can change. Always confirm with our team before deciding.'] },
      { h2: '5. Contact through the company', items: ['Property enquiries follow BOAZ PROPERTY’s process. Beware of anyone using our name through channels we have not announced.'] },
      { h2: '6. Intellectual property', items: ['Site content, marks, logos and design belong to BOAZ PROPERTY or its licensors; do not copy or use them commercially without permission.'] },
      { h2: '7. Limitation of liability', items: ['[wording to be set by a lawyer] To the extent permitted by law we are not liable for indirect loss from using or being unable to use the site. This does not remove consumer rights under law.'] },
      { h2: '8. Governing law and changes', items: ['These terms are governed by Thai law. We may update them by publishing a new version on this page. The Thai version is binding.'] },
    ],
  },
};

// AI-drafted translations (noindex until a human reviews them). Same structure as the Thai text, kept concise.
function draft(
  x: { p: [string, string, string, string, string]; t: [string, string, string, string, string]; ph: string[]; ps: string[][]; th: string[]; ts: string[][] },
): LegalSet {
  return {
    privacy: { title: x.p[0], description: x.p[1], h1: x.p[2], lead: x.p[3], note: x.p[4] + ' ' + POLICY_VERSION, sections: x.ph.map((h2, i) => ({ h2, items: x.ps[i] })) },
    terms: { title: x.t[0], description: x.t[1], h1: x.t[2], lead: x.t[3], note: x.t[4] + ' ' + POLICY_VERSION, sections: x.th.map((h2, i) => ({ h2, items: x.ts[i] })) },
  };
}

const ru = draft({
  p: ['Политика конфиденциальности (черновик) | BOAZ PROPERTY', 'Черновик политики конфиденциальности BOAZ PROPERTY: какие данные мы собираем, зачем, как долго храним и ваши права по закону PDPA Таиланда.', 'Политика конфиденциальности', 'Как BOAZ PROPERTY собирает и использует ваши персональные данные в соответствии с Законом Таиланда о защите персональных данных (PDPA).', '⚠ Черновик этапа разработки, не проверен юристом. Перевод выполнен ИИ и не проверен человеком; обязательна тайская версия. Версия текста:'],
  t: ['Условия использования (черновик) | BOAZ PROPERTY', 'Черновик условий использования сайта BOAZ PROPERTY: учётные записи, запрещённое использование, точность информации и связь через компанию.', 'Условия использования', 'Условия для посетителей и участников сайта boazproperty.com (условия для агентов — отдельный черновик).', '⚠ Черновик, не проверен юристом. Перевод ИИ; обязательна тайская версия. Версия текста:'],
  ph: ['1. Оператор данных', '2. Какие данные мы собираем сейчас', '3. Для чего мы их используем', '4. Правовые основания', '5. Кто участвует в обработке', '6. Срок хранения', '7. Ваши права', '8. Безопасность', '9. Данные на вашем устройстве', '10. Изменения'],
  ps: [
    ['[будет указано: юридическое лицо, адрес и контакт ответственного за защиту данных]. Официальные каналы связи будут опубликованы на странице «Контакты».'],
    ['Данные аккаунта: e-mail, отображаемое имя, данные входа (e-mail/пароль или Google). Пароль нам не виден.', 'Данные профиля по вашему желанию: телефон, LINE ID, фото.', 'Запись согласия: время, версия принятой политики, согласие на рассылки.', 'Когда откроется приём заявок, мы будем хранить введённые вами данные и отдельно запросим согласие.', 'Копии документов, удостоверяющих личность, мы не собираем.'],
    ['Создание и защита аккаунта.', 'Связь с вами и обработка ваших заявок (после их открытия).', 'Безопасность и защита от спама.', 'Рассылки — только при отдельном согласии; его можно отозвать в любой момент.'],
    ['Ваше согласие.', 'Оказание запрошенной вами услуги.', 'Наш законный интерес в безопасности системы.'],
    ['Поставщик: Google (Firebase Authentication и Cloud Firestore). База профилей расположена в asia-southeast1 (Сингапур); обработка входа может происходить за пределами Таиланда.', 'Сотрудники видят только необходимые им данные.', 'Мы не продаём данные и не раскрываем их без правового основания или согласия, кроме требований компетентных органов.'],
    ['[будет указано]. Черновой подход: хранить, пока аккаунт активен, и удалять или обезличивать по вашему запросу, кроме данных, хранение которых требует закон.', 'Тестовые данные будут удалены до запуска.'],
    ['Доступ и копия данных; исправление (имя, телефон/LINE и фото можно изменить в профиле).', 'Удаление или обезличивание; ограничение обработки или возражение, если это допускает закон.', 'Отзыв согласия в любой момент (например, отключить рассылки в профиле).', 'Жалоба в Управление Комитета по защите персональных данных.', 'Порядок обращения: [будет указан].'],
    ['База данных по умолчанию запрещает доступ и разрешает только необходимое, например, вы читаете и меняете лишь свой профиль.', 'Абсолютно безопасных систем нет; при утечке мы действуем и уведомляем в порядке, установленном законом.'],
    ['Сайт использует хранилище браузера для состояния входа, положения кнопки и параметров просмотра; не для рекламы.', 'Сейчас мы не используем аналитику и рекламные cookie.', 'Опция «Другие языки» (Google Translate) загружается только по вашему выбору.'],
    ['При существенных изменениях мы изменим номер версии и при необходимости попросим подтвердить заново.'],
  ],
  th: ['1. О сервисе', '2. Учётная запись', '3. Запрещённое использование', '4. Точность информации', '5. Связь через компанию', '6. Интеллектуальная собственность', '7. Ограничение ответственности', '8. Применимое право и изменения'],
  ts: [
    ['BOAZ PROPERTY — платформа недвижимости в Таиланде. Информация носит справочный характер и не является офертой, юридической или финансовой консультацией.'],
    ['Указывайте достоверные данные и храните пароль в тайне.', 'Вы отвечаете за действия в своей учётной записи.', 'Мы можем блокировать аккаунты за нарушения.'],
    ['Запрещены ложные сведения, выдача себя за другого, спам, несанкционированный доступ, нарушение работы системы и незаконное использование.'],
    ['Цены, статус и характеристики объектов могут меняться. Подтверждайте их у нашей команды.'],
    ['Запросы по объектам обрабатываются по процедуре BOAZ PROPERTY. Остерегайтесь тех, кто использует наше имя через неопубликованные каналы.'],
    ['Контент, знаки и дизайн принадлежат BOAZ PROPERTY или лицензиарам; коммерческое использование без разрешения запрещено.'],
    ['[формулировка будет определена юристом] В пределах, допустимых законом, мы не отвечаем за косвенные убытки. Права потребителей сохраняются.'],
    ['Применяется право Таиланда. Мы можем обновлять условия, публикуя новую версию. Обязательна тайская версия.'],
  ],
});

const zh = draft({
  p: ['隐私声明（草稿）| BOAZ PROPERTY', 'BOAZ PROPERTY 隐私声明草稿：我们收集哪些个人数据、用途、保存期限，以及您依据泰国 PDPA 享有的权利。', '隐私声明', '本页说明 BOAZ PROPERTY 如何依据泰国《个人数据保护法》（PDPA）收集、使用和披露您的个人数据。', '⚠ 开发阶段草稿，尚未经律师审核。本译文由 AI 生成，未经人工审核，以泰语版本为准。文本版本：'],
  t: ['使用条款（草稿）| BOAZ PROPERTY', 'BOAZ PROPERTY 网站使用条款草稿：涵盖用户账户、禁止行为、信息准确性、知识产权、责任限制，以及如何通过公司联系。', '使用条款', '适用于访客和会员使用 boazproperty.com 的条件（经纪人条款为单独草稿）。', '⚠ 草稿，尚未经律师审核。AI 译文，以泰语版本为准。文本版本：'],
  ph: ['1. 数据控制者', '2. 目前收集的数据', '3. 使用目的', '4. 法律依据', '5. 涉及哪些方', '6. 保存期限', '7. 您的权利', '8. 安全', '9. 存储在您设备上的数据', '10. 变更'],
  ps: [
    ['[待填写：法人或运营者名称、地址及数据保护联系人]。官方联系方式将公布在“联系我们”页面。'],
    ['账户数据：电子邮箱、显示名称及登录服务（邮箱/密码或 Google）的数据。我们看不到您的密码。', '您自愿填写的资料：电话、LINE ID、头像。', '同意记录：时间、您接受的声明版本、是否同意接收营销信息。', '开放客户请求后，我们会保存您在请求中填写的内容，并在当时单独告知并征求同意。', '我们不收集身份证件复印件。'],
    ['创建、管理并保护您的账户。', '联系您并处理您提交的请求（开放后）。', '保障安全、防止垃圾信息等滥用。', '仅在您单独勾选同意时发送资讯或优惠，可随时撤回。'],
    ['您的同意。', '提供您所要求的服务。', '我们在系统安全方面的合法利益。'],
    ['服务提供商：Google（Firebase Authentication 与 Cloud Firestore）。资料数据库位于 asia-southeast1（新加坡）；登录处理可能在泰国境外进行。', '员工仅可访问其职责所需的数据。', '我们不出售您的数据，除非有法律依据或您的同意，或主管机关要求，否则不会披露。'],
    ['[待填写]。草案思路：账户有效期间保存；经您要求删除或匿名化，法律要求保留的除外。', '测试期间产生的数据将在正式上线前删除。'],
    ['访问并获取副本；更正（可在个人资料页自行修改姓名、电话/LINE 和头像）。', '要求删除或匿名化；在法律允许时要求限制处理或提出异议。', '可随时撤回同意（例如在个人资料页取消营销勾选）。', '可向个人数据保护委员会办公室投诉。', '行使权利的方式：[待填写]。'],
    ['数据库默认拒绝访问，仅开放必要权限，例如您只能读取和修改自己的资料。', '没有绝对安全的系统；发生影响您权利的泄露时，我们将依法处理并通知。'],
    ['网站使用浏览器存储来记住登录状态、按钮位置和浏览选项，不用于广告。', '目前不使用分析或广告 Cookie。', '“其他语言”（Google 翻译）仅在您选择时加载。'],
    ['如有重大变更，我们将更改版本号，并在必要时请您重新确认。'],
  ],
  th: ['1. 关于服务', '2. 账户', '3. 禁止行为', '4. 信息准确性', '5. 通过公司联系', '6. 知识产权', '7. 责任限制', '8. 适用法律与变更'],
  ts: [
    ['BOAZ PROPERTY 是面向泰国的房地产平台。网站信息仅供参考，不构成要约，也不是法律或财务建议。'],
    ['请提供真实、最新的信息并保管好密码。', '您对账户下的活动负责。', '违反条款的账户可能被暂停。'],
    ['禁止虚假信息、冒充他人、垃圾信息、未经授权访问他人数据、干扰系统或非法使用。'],
    ['价格、状态和房产详情可能变化，请在决定前向我们的团队确认。'],
    ['房产咨询按 BOAZ PROPERTY 的流程办理。请警惕通过我们未公布的渠道冒用我们名义的人。'],
    ['网站内容、标志和设计归 BOAZ PROPERTY 或其许可方所有，未经许可不得商业使用。'],
    ['[措辞待律师确定] 在法律允许范围内，我们不对间接损失负责。不影响法定消费者权利。'],
    ['适用泰国法律。我们可通过发布新版本更新条款。以泰语版本为准。'],
  ],
});

const de = draft({
  p: ['Datenschutzhinweise (Entwurf) | BOAZ PROPERTY', 'Entwurf der Datenschutzhinweise von BOAZ PROPERTY: welche Daten wir erheben, wozu, wie lange und welche Rechte Sie nach dem thailändischen PDPA haben.', 'Datenschutzhinweise', 'Diese Seite erklärt, wie BOAZ PROPERTY Ihre personenbezogenen Daten nach dem thailändischen Datenschutzgesetz (PDPA) erhebt, nutzt und weitergibt.', '⚠ Entwurf in der Entwicklungsphase, nicht anwaltlich geprüft. KI-Übersetzung ohne menschliche Prüfung; maßgeblich ist die thailändische Fassung. Textversion:'],
  t: ['Nutzungsbedingungen (Entwurf) | BOAZ PROPERTY', 'Entwurf der Nutzungsbedingungen der Website BOAZ PROPERTY: Konten, verbotene Nutzung, Richtigkeit der Angaben und Kontakt über das Unternehmen.', 'Nutzungsbedingungen', 'Bedingungen für Besucher und Mitglieder von boazproperty.com (Bedingungen für Makler sind ein separater Entwurf).', '⚠ Entwurf, nicht anwaltlich geprüft. KI-Übersetzung; maßgeblich ist die thailändische Fassung. Textversion:'],
  ph: ['1. Verantwortlicher', '2. Daten, die wir derzeit erheben', '3. Wozu wir sie nutzen', '4. Rechtsgrundlagen', '5. Wer beteiligt ist', '6. Speicherdauer', '7. Ihre Rechte', '8. Sicherheit', '9. Daten auf Ihrem Gerät', '10. Änderungen'],
  ps: [
    ['[wird ergänzt: Rechtsträger, Anschrift und Datenschutzkontakt]. Offizielle Kontaktwege werden auf der Kontaktseite veröffentlicht.'],
    ['Kontodaten: E-Mail, Anzeigename und Anmeldedaten (E-Mail/Passwort oder Google). Ihr Passwort sehen wir nie.', 'Freiwillige Profildaten: Telefon, LINE-ID, Profilfoto.', 'Einwilligungsnachweis: Zeitpunkt, akzeptierte Version, Marketing-Einwilligung.', 'Sobald Anfragen möglich sind, speichern wir Ihre Eingaben und fragen dann gesondert nach Ihrer Einwilligung.', 'Ausweiskopien erheben wir nicht.'],
    ['Konto einrichten, betreiben und schützen.', 'Sie kontaktieren und Anfragen bearbeiten (sobald geöffnet).', 'Sicherheit und Schutz vor Missbrauch wie Spam.', 'Neuigkeiten/Angebote nur mit gesonderter Einwilligung; jederzeit widerrufbar.'],
    ['Ihre Einwilligung.', 'Erbringung der gewünschten Leistung.', 'Unser berechtigtes Interesse an der Systemsicherheit.'],
    ['Dienstleister: Google (Firebase Authentication und Cloud Firestore). Die Profildatenbank liegt in asia-southeast1 (Singapur); die Anmeldung kann außerhalb Thailands verarbeitet werden.', 'Mitarbeitende sehen nur die für ihre Aufgabe nötigen Daten.', 'Wir verkaufen keine Daten und geben sie ohne Rechtsgrundlage oder Einwilligung nicht weiter, außer auf behördliche Anordnung.'],
    ['[wird ergänzt]. Entwurf: Speicherung solange das Konto aktiv ist; Löschung oder Anonymisierung auf Ihren Wunsch, außer bei gesetzlichen Aufbewahrungspflichten.', 'Testdaten werden vor dem Start gelöscht.'],
    ['Auskunft und Kopie; Berichtigung (Name, Telefon/LINE und Foto selbst im Profil änderbar).', 'Löschung oder Anonymisierung; Einschränkung oder Widerspruch, soweit gesetzlich vorgesehen.', 'Widerruf der Einwilligung jederzeit (z. B. Marketing im Profil abwählen).', 'Beschwerde beim thailändischen Datenschutzkomitee.', 'Ausübung der Rechte: [wird ergänzt].'],
    ['Die Datenbank verweigert standardmäßig den Zugriff und erlaubt nur das Nötige, z. B. lesen und ändern Sie nur Ihr eigenes Profil.', 'Kein System ist vollkommen sicher; bei einer Verletzung handeln und informieren wir wie gesetzlich vorgeschrieben.'],
    ['Die Website nutzt den Browserspeicher für Anmeldestatus, Tastenposition und Ansichtsoptionen; nicht für Werbung.', 'Derzeit keine Analyse- oder Werbe-Cookies.', '„Weitere Sprachen“ (Google Übersetzer) wird nur nach Ihrer Auswahl geladen.'],
    ['Bei wesentlichen Änderungen ändern wir die Versionsnummer und bitten ggf. um erneute Bestätigung.'],
  ],
  th: ['1. Über den Dienst', '2. Konten', '3. Verbotene Nutzung', '4. Richtigkeit der Angaben', '5. Kontakt über das Unternehmen', '6. Geistiges Eigentum', '7. Haftungsbeschränkung', '8. Anwendbares Recht und Änderungen'],
  ts: [
    ['BOAZ PROPERTY ist eine Immobilienplattform für Thailand. Angaben dienen nur der Orientierung, sind kein verbindliches Angebot und keine Rechts- oder Finanzberatung.'],
    ['Machen Sie wahre, aktuelle Angaben und halten Sie Ihr Passwort geheim.', 'Sie sind für Aktivitäten über Ihr Konto verantwortlich.', 'Wir können Konten bei Verstößen sperren.'],
    ['Verboten sind falsche Angaben, Identitätsvortäuschung, Spam, unbefugter Zugriff auf Daten anderer, Störung des Systems und rechtswidrige Nutzung.'],
    ['Preise, Status und Objektangaben können sich ändern. Bitte vor Entscheidungen bei unserem Team bestätigen.'],
    ['Objektanfragen laufen nach dem Verfahren von BOAZ PROPERTY. Vorsicht bei Personen, die unseren Namen über nicht veröffentlichte Kanäle nutzen.'],
    ['Inhalte, Marken, Logos und Design gehören BOAZ PROPERTY oder Lizenzgebern; keine kommerzielle Nutzung ohne Erlaubnis.'],
    ['[Formulierung durch Anwalt festzulegen] Soweit gesetzlich zulässig haften wir nicht für mittelbare Schäden. Verbraucherrechte bleiben unberührt.'],
    ['Es gilt thailändisches Recht. Änderungen werden durch Veröffentlichung einer neuen Fassung wirksam. Maßgeblich ist die thailändische Fassung.'],
  ],
});

const no = draft({
  p: ['Personvernerklæring (utkast) | BOAZ PROPERTY', 'Utkast til personvernerklæring for BOAZ PROPERTY: hvilke data vi samler inn, hvorfor, hvor lenge, og dine rettigheter etter thailandsk PDPA.', 'Personvernerklæring', 'Denne siden forklarer hvordan BOAZ PROPERTY samler inn, bruker og utleverer personopplysninger etter thailandsk personvernlov (PDPA).', '⚠ Utkast under utvikling, ikke juridisk kontrollert. KI-oversettelse uten menneskelig kontroll; den thailandske versjonen gjelder. Tekstversjon:'],
  t: ['Brukervilkår (utkast) | BOAZ PROPERTY', 'Utkast til brukervilkår for BOAZ PROPERTY: kontoer, forbudt bruk, riktighet av informasjon og kontakt via selskapet.', 'Brukervilkår', 'Vilkår for besøkende og medlemmer på boazproperty.com (vilkår for meglere er et eget utkast).', '⚠ Utkast, ikke juridisk kontrollert. KI-oversettelse; den thailandske versjonen gjelder. Tekstversjon:'],
  ph: ['1. Behandlingsansvarlig', '2. Data vi samler inn nå', '3. Hva vi bruker dem til', '4. Rettslig grunnlag', '5. Hvem som er involvert', '6. Hvor lenge vi lagrer', '7. Dine rettigheter', '8. Sikkerhet', '9. Data på enheten din', '10. Endringer'],
  ps: [
    ['[fylles ut: juridisk enhet, adresse og personvernkontakt]. Offisielle kontaktkanaler publiseres på kontaktsiden.'],
    ['Kontodata: e-post, visningsnavn og innloggingsdata (e-post/passord eller Google). Vi ser aldri passordet ditt.', 'Frivillige profildata: telefon, LINE-ID og profilbilde.', 'Samtykkelogg: tidspunkt, godkjent versjon og markedsføringssamtykke.', 'Når forespørsler åpnes lagrer vi det du fyller inn og ber da om eget samtykke.', 'Vi samler ikke inn kopi av ID-dokumenter.'],
    ['Opprette, drifte og beskytte kontoen din.', 'Kontakte deg og behandle forespørsler (når de åpnes).', 'Sikkerhet og vern mot misbruk som søppelpost.', 'Nyheter/tilbud bare med eget samtykke; kan trekkes tilbake når som helst.'],
    ['Ditt samtykke.', 'Levering av tjenesten du ber om.', 'Vår berettigede interesse i systemsikkerhet.'],
    ['Leverandør: Google (Firebase Authentication og Cloud Firestore). Profildatabasen ligger i asia-southeast1 (Singapore); innlogging kan behandles utenfor Thailand.', 'Ansatte ser bare data de trenger for jobben.', 'Vi selger ikke data og utleverer dem ikke uten rettslig grunnlag eller samtykke, bortsett fra etter pålegg fra myndighet.'],
    ['[fylles ut]. Utkast: lagre mens kontoen er aktiv; slette eller anonymisere på forespørsel, med unntak for lovpålagt lagring.', 'Testdata slettes før lansering.'],
    ['Innsyn og kopi; retting (navn, telefon/LINE og bilde kan endres i profilen).', 'Sletting eller anonymisering; begrensning eller innsigelse der loven gir rett.', 'Trekke samtykke tilbake når som helst (fjern markedsføring i profilen).', 'Klage til den thailandske personvernmyndigheten.', 'Hvordan utøve rettigheter: [fylles ut].'],
    ['Databasen nekter tilgang som standard og tillater bare det nødvendige, f.eks. kan du bare lese og endre din egen profil.', 'Ingen system er helt sikkert; ved brudd handler og varsler vi som loven krever.'],
    ['Nettstedet bruker nettleserlagring for innloggingsstatus, knapposisjon og visningsvalg; ikke til reklame.', 'Vi bruker foreløpig ingen analyse- eller reklameinformasjonskapsler.', '«Andre språk» (Google Translate) lastes bare når du velger det.'],
    ['Ved vesentlige endringer endrer vi versjonsnummeret og ber om ny bekreftelse ved behov.'],
  ],
  th: ['1. Om tjenesten', '2. Kontoer', '3. Forbudt bruk', '4. Riktighet av informasjon', '5. Kontakt via selskapet', '6. Immaterielle rettigheter', '7. Ansvarsbegrensning', '8. Lovvalg og endringer'],
  ts: [
    ['BOAZ PROPERTY er en eiendomsplattform for Thailand. Informasjonen er veiledende, ikke et bindende tilbud og ikke juridisk eller finansiell rådgivning.'],
    ['Oppgi riktige, oppdaterte opplysninger og hold passordet hemmelig.', 'Du er ansvarlig for aktivitet via kontoen din.', 'Vi kan stenge kontoer som bryter vilkårene.'],
    ['Forbudt: falske opplysninger, utgi seg for andre, søppelpost, uautorisert tilgang til andres data, forstyrrelse av systemet og ulovlig bruk.'],
    ['Priser, status og detaljer kan endres. Bekreft alltid med teamet vårt før du bestemmer deg.'],
    ['Henvendelser om eiendom følger BOAZ PROPERTYs prosess. Vær varsom med dem som bruker navnet vårt i kanaler vi ikke har publisert.'],
    ['Innhold, merker, logoer og design tilhører BOAZ PROPERTY eller lisensgivere; ingen kommersiell bruk uten tillatelse.'],
    ['[ordlyd fastsettes av jurist] I den utstrekning loven tillater er vi ikke ansvarlige for indirekte tap. Forbrukerrettigheter berøres ikke.'],
    ['Thailandsk rett gjelder. Vi kan oppdatere vilkårene ved å publisere en ny versjon. Den thailandske versjonen gjelder.'],
  ],
});

const fr = draft({
  p: ['Politique de confidentialité (projet) | BOAZ PROPERTY', 'Projet de politique de confidentialité de BOAZ PROPERTY : données collectées, finalités, durée de conservation et vos droits selon la PDPA thaïlandaise.', 'Politique de confidentialité', 'Cette page explique comment BOAZ PROPERTY collecte, utilise et communique vos données personnelles selon la loi thaïlandaise PDPA.', '⚠ Projet en phase de développement, non relu par un juriste. Traduction par IA non relue par un humain ; la version thaïlandaise fait foi. Version du texte :'],
  t: ["Conditions d'utilisation (projet) | BOAZ PROPERTY", "Projet de conditions d'utilisation du site BOAZ PROPERTY : comptes, usages interdits, exactitude des informations et contact via la société.", "Conditions d'utilisation", "Conditions applicables aux visiteurs et membres de boazproperty.com (les conditions pour agents font l'objet d'un projet distinct).", '⚠ Projet non relu par un juriste. Traduction IA ; la version thaïlandaise fait foi. Version du texte :'],
  ph: ['1. Responsable du traitement', '2. Données collectées actuellement', '3. Finalités', '4. Bases juridiques', '5. Qui intervient', '6. Durée de conservation', '7. Vos droits', '8. Sécurité', '9. Données sur votre appareil', '10. Modifications'],
  ps: [
    ["[à préciser : entité juridique, adresse et contact du responsable de la protection des données]. Les canaux officiels seront publiés sur la page Contact."],
    ["Données de compte : e-mail, nom affiché et données de connexion (e-mail/mot de passe ou Google). Nous ne voyons jamais votre mot de passe.", 'Données de profil facultatives : téléphone, identifiant LINE, photo.', 'Trace du consentement : date, version acceptée, consentement marketing.', "À l'ouverture des demandes, nous conserverons ce que vous saisissez et demanderons un consentement distinct.", "Nous ne collectons pas de copies de pièces d'identité."],
    ['Créer, gérer et protéger votre compte.', 'Vous contacter et traiter vos demandes (une fois ouvertes).', 'Assurer la sécurité et prévenir les abus tels que le spam.', "Envoyer des actualités/offres uniquement avec un consentement distinct, retirable à tout moment."],
    ['Votre consentement.', 'La fourniture du service demandé.', "Notre intérêt légitime pour la sécurité du système."],
    ["Prestataire : Google (Firebase Authentication et Cloud Firestore). La base des profils est en asia-southeast1 (Singapour) ; la connexion peut être traitée hors de Thaïlande.", "Le personnel n'accède qu'aux données nécessaires à sa fonction.", "Nous ne vendons pas vos données et ne les divulguons pas sans base légale ou consentement, sauf demande d'une autorité compétente."],
    ["[à préciser]. Approche proposée : conservation tant que le compte est actif ; suppression ou anonymisation sur demande, sauf obligation légale.", 'Les données de test seront supprimées avant le lancement.'],
    ["Accès et copie ; rectification (nom, téléphone/LINE et photo modifiables dans le profil).", "Effacement ou anonymisation ; limitation ou opposition lorsque la loi le permet.", 'Retrait du consentement à tout moment (décocher le marketing dans le profil).', "Réclamation auprès du comité thaïlandais de protection des données.", "Exercice des droits : [à préciser]."],
    ["La base refuse l'accès par défaut et n'autorise que le nécessaire ; vous ne lisez et ne modifiez que votre propre profil.", "Aucun système n'est parfaitement sûr ; en cas de violation, nous agirons et notifierons selon la loi."],
    ["Le site utilise le stockage du navigateur pour l'état de connexion, la position du bouton et les options d'affichage ; pas de publicité.", "Nous n'utilisons actuellement ni cookies d'analyse ni cookies publicitaires.", "L'option « Autres langues » (Google Traduction) ne se charge que si vous la choisissez."],
    ["En cas de modification importante, nous changerons le numéro de version et demanderons une nouvelle confirmation si nécessaire."],
  ],
  th: ['1. À propos du service', '2. Comptes', '3. Usages interdits', "4. Exactitude des informations", '5. Contact via la société', '6. Propriété intellectuelle', '7. Limitation de responsabilité', '8. Droit applicable et modifications'],
  ts: [
    ["BOAZ PROPERTY est une plateforme immobilière pour la Thaïlande. Les informations sont indicatives ; elles ne constituent ni une offre ferme ni un conseil juridique ou financier."],
    ['Fournissez des informations exactes et à jour et gardez votre mot de passe secret.', "Vous êtes responsable de l'activité de votre compte.", 'Nous pouvons suspendre les comptes en infraction.'],
    ["Interdits : fausses informations, usurpation d'identité, spam, accès non autorisé aux données d'autrui, perturbation du système et usage illégal."],
    ["Prix, statut et détails peuvent changer. Confirmez toujours auprès de notre équipe avant de décider."],
    ["Les demandes suivent la procédure de BOAZ PROPERTY. Méfiez-vous de ceux qui utilisent notre nom par des canaux non annoncés."],
    ["Contenus, marques, logos et design appartiennent à BOAZ PROPERTY ou à ses concédants ; pas d'usage commercial sans autorisation."],
    ["[formulation à fixer par un juriste] Dans la mesure permise par la loi, nous ne répondons pas des dommages indirects. Les droits des consommateurs demeurent."],
    ["Le droit thaïlandais s'applique. Nous pouvons modifier les conditions en publiant une nouvelle version. La version thaïlandaise fait foi."],
  ],
});

const it = draft({
  p: ['Informativa sulla privacy (bozza) | BOAZ PROPERTY', 'Bozza di informativa privacy di BOAZ PROPERTY: quali dati raccogliamo, perché, per quanto tempo e quali diritti hai secondo il PDPA thailandese.', 'Informativa sulla privacy', 'Questa pagina spiega come BOAZ PROPERTY raccoglie, usa e comunica i tuoi dati personali ai sensi del PDPA thailandese.', '⚠ Bozza in fase di sviluppo, non verificata da un legale. Traduzione IA non rivista da una persona; fa fede la versione thailandese. Versione del testo:'],
  t: ['Termini di utilizzo (bozza) | BOAZ PROPERTY', 'Bozza dei termini di utilizzo del sito BOAZ PROPERTY: account, usi vietati, accuratezza delle informazioni e contatto tramite la società.', 'Termini di utilizzo', 'Condizioni per visitatori e membri di boazproperty.com (i termini per gli agenti sono una bozza separata).', '⚠ Bozza non verificata da un legale. Traduzione IA; fa fede la versione thailandese. Versione del testo:'],
  ph: ['1. Titolare del trattamento', '2. Dati raccolti ora', '3. Per quali scopi', '4. Basi giuridiche', '5. Chi è coinvolto', '6. Per quanto tempo', '7. I tuoi diritti', '8. Sicurezza', '9. Dati sul tuo dispositivo', '10. Modifiche'],
  ps: [
    ['[da specificare: entità giuridica, indirizzo e contatto per la protezione dei dati]. I canali ufficiali saranno pubblicati nella pagina Contatti.'],
    ['Dati dell’account: e-mail, nome visualizzato e dati di accesso (e-mail/password o Google). Non vediamo mai la tua password.', 'Dati di profilo facoltativi: telefono, ID LINE, foto.', 'Registro del consenso: data, versione accettata, consenso marketing.', 'Quando le richieste saranno attive, conserveremo ciò che inserisci e chiederemo un consenso distinto.', 'Non raccogliamo copie di documenti d’identità.'],
    ['Creare, gestire e proteggere il tuo account.', 'Contattarti ed elaborare le tue richieste (quando attive).', 'Sicurezza e prevenzione di abusi come lo spam.', 'Novità/offerte solo con consenso separato, revocabile in qualsiasi momento.'],
    ['Il tuo consenso.', 'Erogazione del servizio richiesto.', 'Il nostro legittimo interesse alla sicurezza del sistema.'],
    ['Fornitore: Google (Firebase Authentication e Cloud Firestore). Il database dei profili è in asia-southeast1 (Singapore); l’accesso può essere elaborato fuori dalla Thailandia.', 'Il personale vede solo i dati necessari al proprio ruolo.', 'Non vendiamo i dati e non li comunichiamo senza base giuridica o consenso, salvo richiesta di un’autorità competente.'],
    ['[da specificare]. Bozza: conservazione finché l’account è attivo; cancellazione o anonimizzazione su richiesta, salvo obblighi di legge.', 'I dati di test saranno eliminati prima del lancio.'],
    ['Accesso e copia; rettifica (nome, telefono/LINE e foto modificabili nel profilo).', 'Cancellazione o anonimizzazione; limitazione od opposizione dove la legge lo consente.', 'Revoca del consenso in qualsiasi momento (deseleziona il marketing nel profilo).', 'Reclamo al comitato thailandese per la protezione dei dati.', 'Come esercitare i diritti: [da specificare].'],
    ['Il database nega l’accesso per impostazione predefinita e consente solo il necessario; leggi e modifichi solo il tuo profilo.', 'Nessun sistema è perfettamente sicuro; in caso di violazione agiremo e informeremo come richiesto dalla legge.'],
    ['Il sito usa l’archiviazione del browser per stato di accesso, posizione del pulsante e opzioni di visualizzazione; non per pubblicità.', 'Al momento non usiamo cookie di analisi o pubblicitari.', 'L’opzione «Altre lingue» (Google Traduttore) si carica solo se la scegli.'],
    ['In caso di modifiche sostanziali cambieremo il numero di versione e, se necessario, chiederemo una nuova conferma.'],
  ],
  th: ['1. Il servizio', '2. Account', '3. Usi vietati', '4. Accuratezza delle informazioni', '5. Contatto tramite la società', '6. Proprietà intellettuale', '7. Limitazione di responsabilità', '8. Legge applicabile e modifiche'],
  ts: [
    ['BOAZ PROPERTY è una piattaforma immobiliare per la Thailandia. Le informazioni sono indicative: non costituiscono offerta vincolante né consulenza legale o finanziaria.'],
    ['Fornisci dati veritieri e aggiornati e tieni segreta la password.', 'Sei responsabile dell’attività sul tuo account.', 'Possiamo sospendere gli account che violano i termini.'],
    ['Vietati: informazioni false, furto d’identità, spam, accesso non autorizzato ai dati altrui, interferenze col sistema e usi illeciti.'],
    ['Prezzi, stato e dettagli possono cambiare. Conferma sempre con il nostro team prima di decidere.'],
    ['Le richieste seguono la procedura di BOAZ PROPERTY. Diffida di chi usa il nostro nome su canali non annunciati.'],
    ['Contenuti, marchi, loghi e design appartengono a BOAZ PROPERTY o ai licenzianti; vietato l’uso commerciale senza permesso.'],
    ['[formulazione da definire con un legale] Nei limiti di legge non rispondiamo di danni indiretti. I diritti dei consumatori restano salvi.'],
    ['Si applica la legge thailandese. Possiamo aggiornare i termini pubblicando una nuova versione. Fa fede la versione thailandese.'],
  ],
});

export const LEGAL: Record<LangCode, LegalSet> = { th, en, ru, zh, de, no, fr, it };
