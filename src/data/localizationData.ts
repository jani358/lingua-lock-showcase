export type TargetLocale = "ja" | "de" | "fr" | "ar" | "si";
export type ToneProfile = "Formal Enterprise" | "Concise UI" | "Warm Hospitality";
export type DatasetKey = "ecommerce" | "legal" | "ui-json";
export type SegmentStatus = "pending" | "approved" | "flagged";

export interface LocaleMeta {
  code: TargetLocale;
  name: string;
  nativeName: string;
  market: string;
  dir: "ltr" | "rtl";
  charExpansionNote: string;
}

export interface GlossaryTerm {
  id: string;
  source: string;
  locked: boolean;
  notes: string;
  preferredByLocale: Record<TargetLocale, string>;
}

export interface SourceSegment {
  id: string;
  key: string;
  context: string;
  sourceText: string;
  maxChars: number;
  baseConfidence: Record<TargetLocale, number>;
  translations: Record<TargetLocale, string>;
}

export interface TranslatedSegment {
  id: string;
  key: string;
  context: string;
  sourceText: string;
  translatedText: string;
  confidence: number;
  status: SegmentStatus;
  qaIssues: string[];
  lockedTermsMatched: string[];
  placeholdersPreserved: boolean;
  maxChars: number;
}

export const LOCALES: LocaleMeta[] = [
  {
    code: "ja",
    name: "Japanese",
    nativeName: "日本語",
    market: "Tokyo Enterprise",
    dir: "ltr",
    charExpansionNote: "Compact width; enforce polite Keigo register.",
  },
  {
    code: "de",
    name: "German",
    nativeName: "Deutsch",
    market: "DACH Compliance",
    dir: "ltr",
    charExpansionNote: "Expands +20% to +35%; watch UI button widths.",
  },
  {
    code: "fr",
    name: "French",
    nativeName: "Français",
    market: "Paris Retail",
    dir: "ltr",
    charExpansionNote: "Expands +15% to +25%; preserve formal vous tone.",
  },
  {
    code: "ar",
    name: "Arabic",
    nativeName: "العربية",
    market: "GCC / RTL",
    dir: "rtl",
    charExpansionNote: "Right-to-left (RTL) layout; protect {vars} order.",
  },
  {
    code: "si",
    name: "Sinhala",
    nativeName: "සිංහල",
    market: "Sri Lanka Local",
    dir: "ltr",
    charExpansionNote: "Unicode shaping; avoid translating English tech acronyms.",
  },
];

export const TONES: ToneProfile[] = [
  "Formal Enterprise",
  "Concise UI",
  "Warm Hospitality",
];

export const DEFAULT_GLOSSARY: GlossaryTerm[] = [
  {
    id: "g-justcalm",
    source: "JustCalm",
    locked: true,
    notes: "Brand name must never be transliterated or translated.",
    preferredByLocale: {
      ja: "JustCalm",
      de: "JustCalm",
      fr: "JustCalm",
      ar: "JustCalm",
      si: "JustCalm",
    },
  },
  {
    id: "g-cloudsync",
    source: "CloudSync Pro",
    locked: true,
    notes: "Product SKU stays verbatim in every market.",
    preferredByLocale: {
      ja: "CloudSync Pro",
      de: "CloudSync Pro",
      fr: "CloudSync Pro",
      ar: "CloudSync Pro",
      si: "CloudSync Pro",
    },
  },
  {
    id: "g-sla",
    source: "SLA 99.9%",
    locked: true,
    notes: "Contract metric must retain exact numeric formatting.",
    preferredByLocale: {
      ja: "SLA 99.9%",
      de: "SLA 99.9%",
      fr: "SLA 99.9%",
      ar: "SLA 99.9%",
      si: "SLA 99.9%",
    },
  },
  {
    id: "g-refund",
    source: "Refund Window",
    locked: true,
    notes: "Legal phrase locked to approved regional terminology.",
    preferredByLocale: {
      ja: "返金保証期間",
      de: "Rückgabefrist",
      fr: "Délai de remboursement",
      ar: "فترة الاسترداد",
      si: "මුදල් ආපසු ලබාගැනීමේ කාලය",
    },
  },
  {
    id: "g-dispatch",
    source: "Express Dispatch",
    locked: true,
    notes: "Fulfillment tier label consistent across catalog and receipts.",
    preferredByLocale: {
      ja: "エクスプレス発送",
      de: "Expressversand",
      fr: "Expédition Express",
      ar: "الشحن السريع",
      si: "වේගවත් බෙදාහැරීම",
    },
  },
];

export const DATASET_LABELS: Record<DatasetKey, { label: string; desc: string }> = {
  ecommerce: {
    label: "E-Commerce Catalog",
    desc: "Cross-border hardware SKUs, shipping guarantees, and dynamic currency strings.",
  },
  legal: {
    label: "Legal / SLA",
    desc: "Enterprise uptime clauses, data residency rules, and approved Refund Window copy.",
  },
  "ui-json": {
    label: "UI i18n JSON",
    desc: "Strict character-budget buttons, booking confirmations, and live toast messages.",
  },
};

export const DATASETS: Record<DatasetKey, SourceSegment[]> = {
  ecommerce: [
    {
      id: "ec-1",
      key: "catalog.hero.title",
      context: "Product listing headline for flagship device.",
      sourceText: "CloudSync Pro ships worldwide with Express Dispatch in {days} days.",
      maxChars: 88,
      baseConfidence: { ja: 98, de: 96, fr: 97, ar: 95, si: 94 },
      translations: {
        ja: "CloudSync Proはエクスプレス発送により{days}日以内に世界へお届けします。",
        de: "CloudSync Pro wird weltweit per Expressversand innerhalb von {days} Tagen geliefert.",
        fr: "CloudSync Pro est livré dans le monde entier via Expédition Express sous {days} jours.",
        ar: "يتم شحن CloudSync Pro حول العالم عبر الشحن السريع خلال {days} أيام.",
        si: "CloudSync Pro ලොව පුරා දින {days} කින් වේගවත් බෙදාහැරීම මගින් එවනු ලැබේ.",
      },
    },
    {
      id: "ec-2",
      key: "catalog.warranty.note",
      context: "Warranty badge beneath add-to-cart action.",
      sourceText: "Backed by JustCalm with a {days}-day Refund Window and zero restocking fees.",
      maxChars: 96,
      baseConfidence: { ja: 97, de: 95, fr: 96, ar: 94, si: 93 },
      translations: {
        ja: "JustCalmのサポートにより、{days}日間の返金保証期間と手数料無料での返品に対応。",
        de: "Abgesichert durch JustCalm mit {days}-tägiger Rückgabefrist und ohne Wiedereinlagerungsgebühren.",
        fr: "Garanti par JustCalm avec un Délai de remboursement de {days} jours sans frais de retour.",
        ar: "مدعوم من JustCalm مع فترة الاسترداد لمدة {days} يومًا وبدون رسوم إعادة تخزين.",
        si: "JustCalm වගකීම සමග දින {days} ක මුදල් ආපසු ලබාගැනීමේ කාලය සහ අමතර ගාස්තු නොමැතිව.",
      },
    },
    {
      id: "ec-3",
      key: "catalog.order.status",
      context: "Automated shipping notification SMS and email.",
      sourceText: "Order {order_id} confirmed for {currency} {amount}. Tracking activates shortly.",
      maxChars: 94,
      baseConfidence: { ja: 99, de: 97, fr: 98, ar: 96, si: 95 },
      translations: {
        ja: "ご注文{order_id}（{currency} {amount}）を確定しました。追跡番号はまもなく有効になります。",
        de: "Bestellung {order_id} über {currency} {amount} bestätigt. Die Sendungsverfolgung folgt.",
        fr: "Commande {order_id} confirmée pour {currency} {amount}. Le suivi sera actif sous peu.",
        ar: "تم تأكيد الطلب {order_id} بمبلغ {currency} {amount}. سيتم تفعيل التتبع قريبًا.",
        si: "{order_id} ඇණවුම ({currency} {amount}) තහවුරු විය. ලුහුබැඳීම ඉක්මනින් සක්‍රීය වේ.",
      },
    },
    {
      id: "ec-4",
      key: "catalog.promo.banner",
      context: "Compact top announcement strip (strict width).",
      sourceText: "Upgrade to CloudSync Pro today and save {amount}%.",
      maxChars: 52,
      baseConfidence: { ja: 95, de: 84, fr: 89, ar: 91, si: 88 },
      translations: {
        ja: "今すぐCloudSync Proへアップグレードして{amount}%割引。",
        de: "Wechseln Sie heute auf CloudSync Pro und sparen Sie genau {amount}%.",
        fr: "Passez à CloudSync Pro dès aujourd'hui et économisez {amount}%.",
        ar: "قم بالترقية إلى CloudSync Pro اليوم ووفر {amount}%.",
        si: "අදම CloudSync Pro වෙත මාරු වී {amount}% ඉතිරි කරන්න.",
      },
    },
    {
      id: "ec-5",
      key: "catalog.support.line",
      context: "Footer reassurance line next to checkout button.",
      sourceText: "Questions? JustCalm specialists reply within {hours} hours in your language.",
      maxChars: 96,
      baseConfidence: { ja: 96, de: 95, fr: 95, ar: 93, si: 92 },
      translations: {
        ja: "ご質問はJustCalm担当者がお客様の言語で{hours}時間以内に回答いたします。",
        de: "Fragen? JustCalm Spezialisten antworten innerhalb von {hours} Stunden in Ihrer Sprache.",
        fr: "Des questions ? Les spécialistes JustCalm répondent sous {hours} heures dans votre langue.",
        ar: "هل لديك أسئلة؟ يرد مختصو JustCalm خلال {hours} ساعة بلغتك.",
        si: "ප්‍රශ්න තිබේද? JustCalm විශේෂඥයින් පැය {hours} කින් ඔබේ භාෂාවෙන් පිළිතුරු දෙයි.",
      },
    },
  ],
  legal: [
    {
      id: "lg-1",
      key: "legal.sla.uptime",
      context: "Master Services Agreement section 4.1.",
      sourceText: "JustCalm guarantees SLA 99.9% monthly uptime for CloudSync Pro in {region}.",
      maxChars: 98,
      baseConfidence: { ja: 98, de: 97, fr: 97, ar: 96, si: 94 },
      translations: {
        ja: "JustCalmは{region}におけるCloudSync Proの月間稼働率SLA 99.9%を保証します。",
        de: "JustCalm garantiert eine monatliche SLA 99.9% Verfügbarkeit für CloudSync Pro in {region}.",
        fr: "JustCalm garantit une disponibilité mensuelle SLA 99.9% pour CloudSync Pro dans {region}.",
        ar: "تضمن JustCalm توافر SLA 99.9% شهريًا لخدمة CloudSync Pro في {region}.",
        si: "{region} කලාපයේ CloudSync Pro සඳහා JustCalm විසින් SLA 99.9% මාසික සක්‍රීය කාලය සහතික කරයි.",
      },
    },
    {
      id: "lg-2",
      key: "legal.refund.clause",
      context: "Billing terms requiring approved regional legal phrase.",
      sourceText: "Enterprise clients may invoke the Refund Window within {days} calendar days.",
      maxChars: 94,
      baseConfidence: { ja: 96, de: 94, fr: 95, ar: 93, si: 91 },
      translations: {
        ja: "法人のお客様は{days}暦日以内に返金保証期間を行使できます。",
        de: "Unternehmenskunden können die Rückgabefrist innerhalb von {days} Kalendertagen nutzen.",
        fr: "Les clients entreprises peuvent utiliser le Délai de remboursement sous {days} jours calendaires.",
        ar: "يمكن لعملاء المؤسسات الاستفادة من فترة الاسترداد خلال {days} يومًا تقويميًا.",
        si: "ආයතනික ගනුදෙනුකරුවන්ට දින {days} ක් ඇතුළත මුදල් ආපසු ලබාගැනීමේ කාලය භාවිත කළ හැක.",
      },
    },
    {
      id: "lg-3",
      key: "legal.incident.sla",
      context: "Security incident disclosure commitment.",
      sourceText: "Severity-1 incidents trigger engineer response within {hours} hours across {region}.",
      maxChars: 100,
      baseConfidence: { ja: 94, de: 92, fr: 93, ar: 90, si: 89 },
      translations: {
        ja: "重大度1の障害発生時は、{region}全体で{hours}時間以内にエンジニアが対応します。",
        de: "Schweregrad-1-Vorfälle lösen in {region} innerhalb von {hours} Stunden eine Reaktion aus.",
        fr: "Les incidents de gravité 1 déclenchent une intervention sous {hours} heures en {region}.",
        ar: "تؤدي حوادث الخطورة 1 إلى استجابة هندسية خلال {hours} ساعة عبر {region}.",
        si: "පළමු මට්ටමේ දෝෂ සඳහා {region} පුරා පැය {hours} ක් ඇතුළත ඉංජිනේරු ප්‍රතිචාර දක්වනු ලැබේ.",
      },
    },
    {
      id: "lg-4",
      key: "legal.data.retention",
      context: "GDPR and regional data purge statement.",
      sourceText: "Customer records are encrypted at rest and purged {days} days after termination.",
      maxChars: 84,
      baseConfidence: { ja: 92, de: 86, fr: 87, ar: 88, si: 86 },
      translations: {
        ja: "顧客データは保存時に暗号化され、解約から{days}日後に完全に消去されます。",
        de: "Alle Kundendaten werden verschlüsselt gespeichert und {days} Tage nach Vertragsende dauerhaft gelöscht.",
        fr: "Les données clients sont chiffrées et supprimées {days} jours après la résiliation.",
        ar: "يتم تشفير سجلات العملاء وحذفها نهائيًا بعد {days} يومًا من إنهاء العقد.",
        si: "පාරිභෝගික දත්ත සංකේතනය කර අවසන් වීමෙන් දින {days} කට පසු මකා දමනු ලැබේ.",
      },
    },
    {
      id: "lg-5",
      key: "legal.notice.email",
      context: "Official legal notices endpoint.",
      sourceText: "Send formal notices referencing contract {order_id} to our compliance desk.",
      maxChars: 92,
      baseConfidence: { ja: 97, de: 96, fr: 96, ar: 94, si: 93 },
      translations: {
        ja: "契約番号{order_id}を記載のうえ、コンプライアンス窓口まで正式通知をご送付ください。",
        de: "Formelle Mitteilungen unter Angabe von {order_id} richten Sie an unsere Rechtsabteilung.",
        fr: "Envoyez vos avis formels référençant {order_id} à notre équipe conformité.",
        ar: "أرسل الإشعارات الرسمية مع مرجع العقد {order_id} إلى مكتب الامتثال لدينا.",
        si: "{order_id} ගිවිසුම් අංකය සඳහන් කර නිල දැනුම්දීම් අපගේ අනුකූලතා කාර්යාලයට එවන්න.",
      },
    },
  ],
  "ui-json": [
    {
      id: "ui-1",
      key: "checkout.cta.pay",
      context: "Primary mobile checkout button (tight width limit).",
      sourceText: "Pay {total} now",
      maxChars: 20,
      baseConfidence: { ja: 99, de: 83, fr: 91, ar: 94, si: 90 },
      translations: {
        ja: "{total}を支払う",
        de: "Jetzt {total} bezahlen",
        fr: "Payer {total} ici",
        ar: "ادفع {total} الآن",
        si: "දැන් {total} ගෙවන්න",
      },
    },
    {
      id: "ui-2",
      key: "booking.toast.confirmed",
      context: "Confirmation toast after reservation succeeds.",
      sourceText: "Welcome {guest_name}, your stay at {hotel_name} is confirmed.",
      maxChars: 88,
      baseConfidence: { ja: 98, de: 96, fr: 97, ar: 95, si: 94 },
      translations: {
        ja: "{guest_name}様、{hotel_name}のご予約が確定いたしました。",
        de: "Willkommen {guest_name}, Ihr Aufenthalt im {hotel_name} ist bestätigt.",
        fr: "Bienvenue {guest_name}, votre séjour à {hotel_name} est confirmé.",
        ar: "مرحبًا {guest_name}، تم تأكيد إقامتك في {hotel_name}.",
        si: "ආයුබෝවන් {guest_name}, {hotel_name} හි ඔබගේ වෙන්කිරීම තහවුරු විය.",
      },
    },
    {
      id: "ui-3",
      key: "dashboard.badge.items",
      context: "Summary counter in navigation header.",
      sourceText: "{count} pending tasks in CloudSync Pro",
      maxChars: 54,
      baseConfidence: { ja: 97, de: 95, fr: 96, ar: 94, si: 92 },
      translations: {
        ja: "CloudSync Proに{count}件の保留タスク",
        de: "{count} offene Aufgaben in CloudSync Pro",
        fr: "{count} tâches en attente dans CloudSync Pro",
        ar: "{count} مهام معلقة في CloudSync Pro",
        si: "CloudSync Pro තුළ කාර්යයන් {count} ක් ඉතිරියි",
      },
    },
    {
      id: "ui-4",
      key: "shipping.badge.fast",
      context: "Order drawer shipping option label.",
      sourceText: "Express Dispatch selected",
      maxChars: 38,
      baseConfidence: { ja: 98, de: 97, fr: 96, ar: 95, si: 94 },
      translations: {
        ja: "エクスプレス発送を選択中",
        de: "Expressversand gewählt",
        fr: "Expédition Express choisie",
        ar: "تم اختيار الشحن السريع",
        si: "වේගවත් බෙදාහැරීම තෝරාගෙන ඇත",
      },
    },
    {
      id: "ui-5",
      key: "auth.footer.powered",
      context: "Sign-in modal legal attribution.",
      sourceText: "Protected by JustCalm · SLA 99.9%",
      maxChars: 48,
      baseConfidence: { ja: 99, de: 98, fr: 98, ar: 97, si: 96 },
      translations: {
        ja: "JustCalm保護 · SLA 99.9%",
        de: "Geschützt durch JustCalm · SLA 99.9%",
        fr: "Protégé par JustCalm · SLA 99.9%",
        ar: "محمي بواسطة JustCalm · SLA 99.9%",
        si: "JustCalm ආරක්ෂිතයි · SLA 99.9%",
      },
    },
  ],
};
