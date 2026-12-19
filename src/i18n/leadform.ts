import type { LangCode } from './langs';

// Text of the request form (buy / rent / general contact). th = source. en = needs human review.
// ru/zh/de/no/fr/it = AI drafts, NOT human-reviewed (those languages stay noindex).
export interface LeadText {
  title: { buy: string; rent: string; other: string };
  intro: string; name: string; phone: string; email: string; line: string; area: string; budget: string; message: string;
  hint: string;
  consent: [string, string, string]; // before link, link text, after link
  marketing: string; submit: string; sending: string;
  ok: string; okSub: string; again: string;
  err: { name: string; channel: string; email: string; consent: string; denied: string; network: string; unknown: string };
}

export const LEAD_TEXT: Record<LangCode, LeadText> = {
  th: {
    title: { buy: 'ต้องการซื้อ: บอกความต้องการของคุณ', rent: 'ต้องการเช่า: บอกความต้องการของคุณ', other: 'ติดต่อทั่วไป: ส่งข้อความถึงทีมงาน' },
    intro: 'กรอกชื่อและช่องทางติดต่ออย่างน้อยหนึ่งช่องทาง ไม่ต้องสมัครสมาชิก ทีมงาน BOAZ PROPERTY จะเป็นผู้ติดต่อกลับ',
    name: 'ชื่อ', phone: 'เบอร์โทร', email: 'อีเมล', line: 'LINE ID', area: 'ทำเลหรือพื้นที่ที่สนใจ (ไม่บังคับ)',
    budget: 'งบประมาณสูงสุด เป็นบาท (ไม่บังคับ)', message: 'ข้อความ (ไม่บังคับ)',
    hint: 'ต้องกรอกเบอร์โทร อีเมล หรือ LINE ID อย่างน้อยหนึ่งช่อง',
    consent: ['ฉันได้อ่านและยอมรับ', 'นโยบายความเป็นส่วนตัว (ฉบับร่าง)', 'และยินยอมให้ BOAZ PROPERTY เก็บและใช้ข้อมูลนี้เพื่อติดต่อกลับเรื่องคำขอของฉัน'],
    marketing: 'ฉันยินยอมรับข่าวสารและข้อเสนอจาก BOAZ PROPERTY (ไม่บังคับ ถอนได้ทุกเมื่อ)',
    submit: 'ส่งคำขอ', sending: 'กำลังส่ง…',
    ok: 'บันทึกคำขอของคุณแล้ว', okSub: 'ทีมงานจะติดต่อกลับผ่านช่องทางที่คุณให้ไว้', again: 'ส่งคำขออื่นเพิ่ม',
    err: {
      name: 'กรุณากรอกชื่ออย่างน้อย 2 ตัวอักษร', channel: 'กรุณากรอกเบอร์โทร อีเมล หรือ LINE ID อย่างน้อยหนึ่งช่อง',
      email: 'รูปแบบอีเมลไม่ถูกต้อง', consent: 'กรุณาติ๊กยอมรับนโยบายความเป็นส่วนตัวก่อนส่ง',
      denied: 'ระบบไม่รับข้อมูลนี้ กรุณาตรวจข้อมูลที่กรอก (ข้อความยาวเกินไปหรือไม่?) และตรวจว่านาฬิกาในเครื่องตรงเวลา แล้วลองอีกครั้ง',
      network: 'ยังยืนยันการบันทึกไม่ได้ กรุณาตรวจอินเทอร์เน็ตแล้วลองอีกครั้ง (หากส่งซ้ำอาจมีรายการซ้ำ)',
      unknown: 'ส่งไม่สำเร็จ กรุณาลองอีกครั้งภายหลัง',
    },
  },
  en: {
    title: { buy: 'Looking to Buy: tell us what you need', rent: 'Looking to Rent: tell us what you need', other: 'General contact: message our team' },
    intro: 'Enter your name and at least one way to reach you. No account is needed. The BOAZ PROPERTY team will contact you.',
    name: 'Name', phone: 'Phone', email: 'E-mail', line: 'LINE ID', area: 'Area or location of interest (optional)',
    budget: 'Maximum budget in THB (optional)', message: 'Message (optional)',
    hint: 'Please give a phone number, e-mail or LINE ID (at least one).',
    consent: ['I have read and accept the', 'privacy notice (draft)', 'and agree that BOAZ PROPERTY stores and uses this information to follow up on my request.'],
    marketing: 'I agree to receive news and offers from BOAZ PROPERTY (optional, you can withdraw any time).',
    submit: 'Send request', sending: 'Sending…',
    ok: 'Your request has been saved', okSub: 'The team will contact you through the details you gave.', again: 'Send another request',
    err: {
      name: 'Please enter a name (at least 2 characters).', channel: 'Please give a phone number, e-mail or LINE ID (at least one).',
      email: 'The e-mail address looks invalid.', consent: 'Please tick the privacy notice box before sending.',
      denied: 'The system did not accept this data. Check what you entered (is a text too long?) and that your device clock is correct, then try again.',
      network: 'We could not confirm that it was saved. Check your connection and try again (sending twice may create a duplicate).',
      unknown: 'Sending failed. Please try again later.',
    },
  },
  ru: {
    title: { buy: 'Расскажите, что вы хотите купить', rent: 'Расскажите, что вы хотите снять', other: 'Написать команде' },
    intro: 'Укажите имя и хотя бы один способ связи. Регистрация не нужна. Команда BOAZ PROPERTY свяжется с вами.',
    name: 'Имя', phone: 'Телефон', email: 'Эл. почта', line: 'LINE ID', area: 'Район или локация (необязательно)',
    budget: 'Максимальный бюджет в батах (необязательно)', message: 'Сообщение (необязательно)',
    hint: 'Укажите телефон, эл. почту или LINE ID (минимум одно).',
    consent: ['Я прочитал(а) и принимаю', 'уведомление о конфиденциальности (черновик)', 'и согласен(на), чтобы BOAZ PROPERTY хранила и использовала эти данные для ответа на мой запрос.'],
    marketing: 'Я согласен(на) получать новости и предложения BOAZ PROPERTY (необязательно, можно отозвать в любое время).',
    submit: 'Отправить запрос', sending: 'Отправка…',
    ok: 'Ваш запрос сохранён', okSub: 'Команда свяжется с вами по указанным данным.', again: 'Отправить ещё один запрос',
    err: {
      name: 'Укажите имя (не менее 2 символов).', channel: 'Укажите телефон, эл. почту или LINE ID (минимум одно).',
      email: 'Неверный формат эл. почты.', consent: 'Отметьте согласие с уведомлением о конфиденциальности.',
      denied: 'Система не приняла данные. Проверьте введённое (не слишком ли длинный текст?) и время на устройстве, затем повторите.',
      network: 'Не удалось подтвердить сохранение. Проверьте соединение и повторите (повторная отправка может создать дубликат).',
      unknown: 'Не удалось отправить. Повторите позже.',
    },
  },
  zh: {
    title: { buy: '告诉我们您想购买的房产', rent: '告诉我们您想租赁的房产', other: '给团队留言' },
    intro: '请填写姓名和至少一种联系方式，无需注册。BOAZ PROPERTY 团队会与您联系。',
    name: '姓名', phone: '电话', email: '电子邮箱', line: 'LINE ID', area: '感兴趣的区域或位置（选填）',
    budget: '最高预算，泰铢（选填）', message: '留言（选填）',
    hint: '请至少填写电话、邮箱或 LINE ID 之一。',
    consent: ['我已阅读并接受', '隐私声明（草案）', '，并同意 BOAZ PROPERTY 保存并使用这些信息来跟进我的请求。'],
    marketing: '我同意接收 BOAZ PROPERTY 的资讯和优惠（选填，可随时撤回）。',
    submit: '提交请求', sending: '发送中…',
    ok: '您的请求已保存', okSub: '团队将通过您提供的方式与您联系。', again: '再提交一个请求',
    err: {
      name: '请填写姓名（至少 2 个字符）。', channel: '请至少填写电话、邮箱或 LINE ID 之一。',
      email: '邮箱格式不正确。', consent: '提交前请勾选隐私声明。',
      denied: '系统未接受这些数据。请检查填写内容（文字是否过长？）以及设备时间是否正确，然后重试。',
      network: '无法确认是否已保存。请检查网络后重试（重复提交可能产生重复记录）。',
      unknown: '发送失败，请稍后再试。',
    },
  },
  de: {
    title: { buy: 'Sagen Sie uns, was Sie kaufen möchten', rent: 'Sagen Sie uns, was Sie mieten möchten', other: 'Nachricht an unser Team' },
    intro: 'Geben Sie Ihren Namen und mindestens einen Kontaktweg an. Ein Konto ist nicht nötig. Das Team von BOAZ PROPERTY meldet sich bei Ihnen.',
    name: 'Name', phone: 'Telefon', email: 'E-Mail', line: 'LINE-ID', area: 'Gegend oder Ort (optional)',
    budget: 'Höchstbudget in THB (optional)', message: 'Nachricht (optional)',
    hint: 'Bitte Telefon, E-Mail oder LINE-ID angeben (mindestens eines).',
    consent: ['Ich habe die', 'Datenschutzhinweise (Entwurf)', 'gelesen, akzeptiere sie und bin einverstanden, dass BOAZ PROPERTY diese Angaben speichert und zur Bearbeitung meiner Anfrage nutzt.'],
    marketing: 'Ich möchte Neuigkeiten und Angebote von BOAZ PROPERTY erhalten (optional, jederzeit widerrufbar).',
    submit: 'Anfrage senden', sending: 'Wird gesendet…',
    ok: 'Ihre Anfrage wurde gespeichert', okSub: 'Das Team meldet sich über die von Ihnen angegebenen Kontaktdaten.', again: 'Weitere Anfrage senden',
    err: {
      name: 'Bitte einen Namen angeben (mindestens 2 Zeichen).', channel: 'Bitte Telefon, E-Mail oder LINE-ID angeben (mindestens eines).',
      email: 'Die E-Mail-Adresse ist ungültig.', consent: 'Bitte vor dem Senden die Datenschutzhinweise bestätigen.',
      denied: 'Das System hat die Daten nicht akzeptiert. Prüfen Sie Ihre Eingaben (Text zu lang?) und die Uhrzeit Ihres Geräts und versuchen Sie es erneut.',
      network: 'Das Speichern konnte nicht bestätigt werden. Prüfen Sie die Verbindung und versuchen Sie es erneut (doppeltes Senden kann ein Duplikat erzeugen).',
      unknown: 'Senden fehlgeschlagen. Bitte später erneut versuchen.',
    },
  },
  no: {
    title: { buy: 'Fortell oss hva du vil kjøpe', rent: 'Fortell oss hva du vil leie', other: 'Send en melding til teamet' },
    intro: 'Oppgi navn og minst én måte å nå deg på. Du trenger ikke konto. Teamet i BOAZ PROPERTY kontakter deg.',
    name: 'Navn', phone: 'Telefon', email: 'E-post', line: 'LINE-ID', area: 'Område eller sted (valgfritt)',
    budget: 'Maksimalt budsjett i THB (valgfritt)', message: 'Melding (valgfritt)',
    hint: 'Oppgi telefon, e-post eller LINE-ID (minst én).',
    consent: ['Jeg har lest og godtar', 'personvernerklæringen (utkast)', 'og samtykker til at BOAZ PROPERTY lagrer og bruker opplysningene for å følge opp henvendelsen min.'],
    marketing: 'Jeg vil motta nyheter og tilbud fra BOAZ PROPERTY (valgfritt, kan trekkes tilbake når som helst).',
    submit: 'Send forespørsel', sending: 'Sender…',
    ok: 'Forespørselen din er lagret', okSub: 'Teamet kontakter deg via opplysningene du oppga.', again: 'Send en ny forespørsel',
    err: {
      name: 'Oppgi et navn (minst 2 tegn).', channel: 'Oppgi telefon, e-post eller LINE-ID (minst én).',
      email: 'E-postadressen er ugyldig.', consent: 'Kryss av for personvernerklæringen før du sender.',
      denied: 'Systemet godtok ikke dataene. Sjekk det du skrev (for lang tekst?) og at klokken på enheten stemmer, og prøv igjen.',
      network: 'Vi kunne ikke bekrefte at det ble lagret. Sjekk tilkoblingen og prøv igjen (sending to ganger kan gi duplikat).',
      unknown: 'Sending mislyktes. Prøv igjen senere.',
    },
  },
  fr: {
    title: { buy: 'Dites-nous ce que vous souhaitez acheter', rent: 'Dites-nous ce que vous souhaitez louer', other: 'Envoyer un message à l’équipe' },
    intro: 'Indiquez votre nom et au moins un moyen de vous joindre. Aucun compte n’est nécessaire. L’équipe BOAZ PROPERTY vous recontactera.',
    name: 'Nom', phone: 'Téléphone', email: 'E-mail', line: 'ID LINE', area: 'Zone ou lieu souhaité (facultatif)',
    budget: 'Budget maximum en THB (facultatif)', message: 'Message (facultatif)',
    hint: 'Indiquez un téléphone, un e-mail ou un ID LINE (au moins un).',
    consent: ['J’ai lu et j’accepte la', 'notice de confidentialité (projet)', 'et j’accepte que BOAZ PROPERTY conserve et utilise ces informations pour donner suite à ma demande.'],
    marketing: 'J’accepte de recevoir les actualités et offres de BOAZ PROPERTY (facultatif, retrait possible à tout moment).',
    submit: 'Envoyer la demande', sending: 'Envoi…',
    ok: 'Votre demande a été enregistrée', okSub: 'L’équipe vous contactera via les coordonnées indiquées.', again: 'Envoyer une autre demande',
    err: {
      name: 'Indiquez un nom (2 caractères minimum).', channel: 'Indiquez un téléphone, un e-mail ou un ID LINE (au moins un).',
      email: 'L’adresse e-mail semble invalide.', consent: 'Cochez la notice de confidentialité avant d’envoyer.',
      denied: 'Le système n’a pas accepté ces données. Vérifiez votre saisie (texte trop long ?) et l’heure de votre appareil, puis réessayez.',
      network: 'Impossible de confirmer l’enregistrement. Vérifiez votre connexion et réessayez (un double envoi peut créer un doublon).',
      unknown: 'Échec de l’envoi. Réessayez plus tard.',
    },
  },
  it: {
    title: { buy: 'Dicci cosa vuoi acquistare', rent: 'Dicci cosa vuoi affittare', other: 'Invia un messaggio al team' },
    intro: 'Inserisci il tuo nome e almeno un modo per contattarti. Non serve un account. Il team di BOAZ PROPERTY ti ricontatterà.',
    name: 'Nome', phone: 'Telefono', email: 'E-mail', line: 'ID LINE', area: 'Zona o località di interesse (facoltativo)',
    budget: 'Budget massimo in THB (facoltativo)', message: 'Messaggio (facoltativo)',
    hint: 'Inserisci un telefono, un’e-mail o un ID LINE (almeno uno).',
    consent: ['Ho letto e accetto l’', 'informativa sulla privacy (bozza)', 'e acconsento a che BOAZ PROPERTY conservi e usi questi dati per dare seguito alla mia richiesta.'],
    marketing: 'Acconsento a ricevere novità e offerte da BOAZ PROPERTY (facoltativo, revocabile in qualsiasi momento).',
    submit: 'Invia richiesta', sending: 'Invio…',
    ok: 'La tua richiesta è stata salvata', okSub: 'Il team ti contatterà ai recapiti indicati.', again: 'Invia un’altra richiesta',
    err: {
      name: 'Inserisci un nome (almeno 2 caratteri).', channel: 'Inserisci un telefono, un’e-mail o un ID LINE (almeno uno).',
      email: 'L’indirizzo e-mail non sembra valido.', consent: 'Spunta l’informativa sulla privacy prima di inviare.',
      denied: 'Il sistema non ha accettato i dati. Controlla quanto inserito (testo troppo lungo?) e l’orologio del dispositivo, poi riprova.',
      network: 'Non è stato possibile confermare il salvataggio. Controlla la connessione e riprova (un doppio invio può creare un duplicato).',
      unknown: 'Invio non riuscito. Riprova più tardi.',
    },
  },
};
