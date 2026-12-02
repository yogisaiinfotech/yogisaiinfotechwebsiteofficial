import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Briefcase,
  CheckCircle2,
  Crown,
  FileSignature,
  MapPin,
  MessageCircle,
  Palette,
  Phone,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  X
} from "lucide-react";
import { companyInfo, content, services } from "../data/content";

// Mapping from internal service id to exact <select> option value in App.jsx
const SERVICE_SELECT_MAP = {
  erp: "ERP Solutions",
  invoicing: "Invoicing Software",
  inventory: "Inventory Management",
  payroll: "Payroll Management",
  websites: "Website Design & Development",
  webapps: "Web Application Development",
  dsc: "Digital Signature Certificates (DSC)",
  "pdf-signer": "PDF Signer Software",
  "auto-pdf-signer": "Auto PDF Signer",
  "pdf-signer-api": "PDF Signer API",
  etender: "e-Tender Filing & Training",
  gem: "GeM Registration & Management",
  iso: "ISO Certification",
  trademark: "Trademark Registration",
  "logo-design": "Logo Design & Brand Identity",
  "brochure-design": "Brochure Design",
  "visiting-card": "Visiting Card Design",
  "banner-design": "Banner Design",
  "flex-design": "Flex Design & Large Format Printing"
};

// Curated Premium Bundles highlighting multi-service enterprise options
const PREMIUM_PACKAGES = {
  en: [
    {
      id: "pkg-enterprise-auto",
      badge: "BEST SELLER • ENTERPRISE",
      title: "Enterprise ERP + Auto Signing Suite",
      subtitle: "Full digital billing & compliance automation",
      highlights: [
        "Custom ERP + GST Invoicing + Inventory",
        "Auto PDF Signer Folder Automation",
        "Class 3 DSC Token + Dedicated Setup Support"
      ],
      selectValue: "ERP Solutions",
      prefillText: "Interested in the Premium Enterprise ERP + Auto PDF Signer + Class 3 DSC Bundle."
    },
    {
      id: "pkg-tender-pro",
      badge: "GOVT BIDDER PRO",
      title: "e-Tender & GeM Accelerator Pack",
      subtitle: "Everything required to win Govt contracts",
      highlights: [
        "Class 3 Signing + Encryption Combo DSC",
        "GeM Vendor Onboarding & Catalog Upload",
        "ISO 9001 Certification + Live e-Tender Training"
      ],
      selectValue: "e-Tender Filing & Training",
      prefillText: "Interested in the Premium e-Tender & GeM Accelerator Pack (DSC + GeM + ISO + Training)."
    },
    {
      id: "pkg-startup-launch",
      badge: "STARTUP & BRAND PRO",
      title: "Business Launch & Brand Identity Pack",
      subtitle: "Legal protection + digital presence + print",
      highlights: [
        "Trademark Brand Filing + ISO Consultation",
        "Responsive Corporate Website",
        "Custom Logo, Brochure & Executive Visiting Cards"
      ],
      selectValue: "Website Design & Development",
      prefillText: "Interested in the Premium Startup Launch & Brand Identity Pack (Website + Trademark + Logo & Print)."
    },
    {
      id: "pkg-api-signer",
      badge: "DEVELOPER & SCALE",
      title: "PDF Signer API & Bulk Automation Pro",
      subtitle: "High-speed signing integrated into your app",
      highlights: [
        "REST API & SDK for ERP/CRM Integration",
        "Silent Automated Bulk Invoice Signing",
        "HSM / USB Token Support & Priority Engineering"
      ],
      selectValue: "PDF Signer API",
      prefillText: "Interested in the Premium PDF Signer API & Bulk Automation Pro package."
    }
  ],
  ta: [
    {
      id: "pkg-enterprise-auto",
      badge: "சிறப்புத் தொகுப்பு • ENTERPRISE",
      title: "நிறுவன ERP + தானியங்கி PDF கையொப்பத் தொகுப்பு",
      subtitle: "முழுமையான பில்லிங் மற்றும் ஆட்டோமேஷன் தீர்வு",
      highlights: [
        "ERP + GST பில்லிங் + இருப்பு மேலாண்மை",
        "Auto PDF Signer தானியங்கி கையொப்பம்",
        "Class 3 DSC டோக்கன் + நேரடி நிறுவல் உதவி"
      ],
      selectValue: "ERP Solutions",
      prefillText: "Premium Enterprise ERP + Auto PDF Signer + Class 3 DSC தொகுப்பு பற்றி விவரம் வேண்டும்."
    },
    {
      id: "pkg-tender-pro",
      badge: "அரசு டெண்டர் PRO",
      title: "மின்-டெண்டர் & GeM முழுமையான தொகுப்பு",
      subtitle: "அரசு ஒப்பந்தங்களில் வெற்றி பெற முழு ஆதரவு",
      highlights: [
        "Class 3 Signing + Encryption DSC டோக்கன்",
        "GeM விற்பனையாளர் பதிவு & பட்டியல் பதிவேற்றம்",
        "ISO 9001 சான்றிதழ் + நேரடி டெண்டர் பயிற்சி"
      ],
      selectValue: "e-Tender Filing & Training",
      prefillText: "Premium e-Tender & GeM தொகுப்பு (DSC + GeM + ISO + பயிற்சி) பற்றி விவரம் வேண்டும்."
    },
    {
      id: "pkg-startup-launch",
      badge: "புதிய வணிகம் & பிராண்டிங்",
      title: "வணிக தொடக்கம் & பிராண்ட் அடையாளத் தொகுப்பு",
      subtitle: "சட்டப் பாதுகாப்பு + இணையதளம் + அச்சு வடிவமைப்பு",
      highlights: [
        "Trademark பதிவு + ISO ஆலோசனை",
        "நவீன நிறுவன இணையதளம்",
        "லோகோ, பிரோஷர் & விசிட்டிங் கார்டு வடிவமைப்பு"
      ],
      selectValue: "Website Design & Development",
      prefillText: "Premium Business Launch & Brand Identity தொகுப்பு பற்றி விவரம் வேண்டும்."
    },
    {
      id: "pkg-api-signer",
      badge: "டெவலப்பர் & API PRO",
      title: "PDF Signer API & மொத்த கையொப்பத் தொகுப்பு",
      subtitle: "உங்கள் ERP/CRM உடன் நேரடி இணைப்பு",
      highlights: [
        "REST API & SDK ஒருங்கிணைப்பு",
        "தானியங்கி பில் கையொப்பமிடும் சேவை",
        "முன்னுரிமை தொழில்நுட்ப ஆதரவு"
      ],
      selectValue: "PDF Signer API",
      prefillText: "Premium PDF Signer API தொகுப்பு பற்றி விவரம் வேண்டும்."
    }
  ]
};

const BOT_UI = {
  en: {
    launcherTitle: "Ask YSI AI",
    callout: "Need help or a Premium service bundle? Chat with YSI Concierge!",
    headerTitle: "YSI Smart Concierge",
    headerSub: "AI Service Guide • Instant Quotes",
    reset: "New chat",
    close: "Close assistant",
    placeholder: "Ask about ERP, DSC, GeM, Logo, or Premium packs...",
    sendAria: "Send message",
    prefillBtn: "Enquire in Form",
    waBtn: "WhatsApp Quote",
    exploreBtn: "View All in Section",
    welcome:
      "Welcome to YogisaiInfotech! I'm your interactive service concierge. Ask me anything about our 19 services, required documents, turnaround time, or explore our curated **Premium Service Bundles** below.",
    quickTabs: [
      { id: "premium", label: "Premium Packs", icon: Crown },
      { id: "tech", label: "ERP & Web", icon: Briefcase },
      { id: "digital-sign", label: "DSC & PDF", icon: FileSignature },
      { id: "compliance", label: "Tender & GeM", icon: ShieldCheck },
      { id: "creative", label: "Creative Print", icon: Palette },
      { id: "contact", label: "Contact", icon: Phone }
    ],
    prompts: [
      "Show Premium Packages",
      "Class 3 DSC & Documents",
      "ERP & Billing Software",
      "e-Tender & GeM Support",
      "Logo & Flex Design",
      "Office Address & Phone"
    ]
  },
  ta: {
    launcherTitle: "YSI AI உதவி",
    callout: "சேவைகள் அல்லது பிரீமியம் தொகுப்புகள் பற்றி கேட்க வேண்டுமா?",
    headerTitle: "YSI ஸ்மார்ட் உதவியாளர்",
    headerSub: "உடனடி சேவை வழிகாட்டி",
    reset: "புதிய உரையாடல்",
    close: "மூடு",
    placeholder: "ERP, DSC, GeM, லோகோ அல்லது பிரீமியம் தொகுப்பு பற்றி கேளுங்கள்...",
    sendAria: "அனுப்பு",
    prefillBtn: "படிவத்தில் நிரப்பு",
    waBtn: "WhatsApp விலைப்பட்டியல்",
    exploreBtn: "பிரிவில் பார்க்க",
    welcome:
      "YogisaiInfotech-க்கு நல்வரவு! எங்கள் 19 சேவைகள், தேவையான ஆவணங்கள் அல்லது சிறப்பாக வடிவமைக்கப்பட்ட **பிரீமியம் சேவைத் தொகுப்புகள் (Premium Packs)** பற்றி என்னிடம் நேரடியாகக் கேட்கலாம்.",
    quickTabs: [
      { id: "premium", label: "பிரீமியம்", icon: Crown },
      { id: "tech", label: "ERP & வெப்", icon: Briefcase },
      { id: "digital-sign", label: "DSC & PDF", icon: FileSignature },
      { id: "compliance", label: "டெண்டர் & GeM", icon: ShieldCheck },
      { id: "creative", label: "டிசைன் & அச்சு", icon: Palette },
      { id: "contact", label: "தொடர்பு", icon: Phone }
    ],
    prompts: [
      "பிரீமியம் தொகுப்புகள்",
      "Class 3 DSC விவரம்",
      "ERP & பில்லிங் மென்பொருள்",
      "மின்-டெண்டர் & GeM",
      "லோகோ & ஃப்ளெக்ஸ் வடிவமைப்பு",
      "அலுவலக முகவரி & எண்"
    ]
  }
};

// Detailed metadata per service for richer interactive answers
const SERVICE_KEYWORDS = {
  erp: ["erp", "enterprise", "manufacturing", "resource", "ஈஆர்பி"],
  invoicing: ["invoice", "invoicing", "billing", "gst bill", "பில்லிங்", "இன்வாய்ஸ்"],
  inventory: ["inventory", "stock", "warehouse", "barcode", "இருப்பு", "கிடங்கு"],
  payroll: ["payroll", "salary", "hr", "pf", "esi", "tds", "payslip", "சம்பள", "வருகை"],
  websites: ["website", "web design", "site", "ecommerce", "domain", "இணையதளம்"],
  webapps: ["web app", "webapp", "portal", "dashboard", "cloud app", "கிளவுட்"],
  dsc: ["dsc", "digital signature", "class 3", "token", "usb token", "icegate", "mca", "டிஜிட்டல் கையொப்ப"],
  "pdf-signer": ["pdf signer", "sign pdf", "bulk sign", "சிக்னர்"],
  "auto-pdf-signer": ["auto pdf", "auto signer", "folder", "automatic sign", "தானியங்கி"],
  "pdf-signer-api": ["api", "sdk", "rest", "integration", "developer", "ஏபிஐ"],
  etender: ["tender", "e-tender", "etender", "bid", "bidding", "டெண்டர்"],
  gem: ["gem", "government e-marketplace", "vendor", "l1", "அரசு"],
  iso: ["iso", "9001", "14001", "27001", "certification", "audit", "தரச்சான்றிதழ்"],
  trademark: ["trademark", "tm", "ip", "brand protection", "copyright", "வர்த்தக முத்திரை"],
  "logo-design": ["logo", "brand identity", "branding", "லோகோ"],
  "brochure-design": ["brochure", "catalog", "catalogue", "flyer", "பிரோஷர்"],
  "visiting-card": ["visiting card", "business card", "card", "விசிட்டிங்"],
  "banner-design": ["banner", "poster", "social media", "பேனர்"],
  "flex-design": ["flex", "hoarding", "standee", "printing", "print", "ஃப்ளெக்ஸ்", "அச்சு"]
};

const waLink = (message) =>
  `https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(message)}`;

export default function ServiceBot({ lang = "en", onPrefillService, onExploreCategory }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showCallout, setShowCallout] = useState(true);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [quoteMode, setQuoteMode] = useState(false);
  const [quoteForm, setQuoteForm] = useState({ name: "", phone: "", topic: "Premium Enterprise Pack" });
  const [messages, setMessages] = useState(() => [
    {
      id: "welcome-init",
      sender: "bot",
      text: BOT_UI[lang].welcome,
      showPrompts: true
    }
  ]);

  const scrollRef = useRef(null);
  const ui = BOT_UI[lang] || BOT_UI.en;
  const t = content[lang] || content.en;
  const packages = PREMIUM_PACKAGES[lang] || PREMIUM_PACKAGES.en;

  // Keep welcome message aligned when language switches if user hasn't started chatting yet
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === "welcome-init") {
        return [{ id: "welcome-init", sender: "bot", text: BOT_UI[lang].welcome, showPrompts: true }];
      }
      return prev;
    });
  }, [lang]);

  // Smooth scroll chat feed to latest message
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth"
      });
    }
  }, [messages, isTyping, isOpen, quoteMode]);

  // Auto-hide floating callout pill after 12 seconds if untouched
  useEffect(() => {
    const timer = setTimeout(() => setShowCallout(false), 12000);
    return () => clearTimeout(timer);
  }, []);

  const serviceLookup = useMemo(() => {
    return services.map((s) => ({
      ...s,
      name: t.serviceNames[s.id],
      desc: t.serviceDescs[s.id],
      selectValue: SERVICE_SELECT_MAP[s.id],
      keywords: SERVICE_KEYWORDS[s.id] || []
    }));
  }, [t]);

  const buildBotReply = (rawQuery) => {
    const q = rawQuery.toLowerCase().trim();

    // 1. Premium / Bundle / Pricing intent
    if (
      /premium|bundle|package|pack|combo|best|offer|plan|பிரீமியம்|தொகுப்பு/.test(q)
    ) {
      return {
        text:
          lang === "ta"
            ? "வணிகங்களுக்கு அதிக மதிப்பும் விரைவான சேவையும் தரும் எங்கள் **பிரீமியம் சேவைத் தொகுப்புகள்** கீழே உள்ளன:"
            : "Here are our curated **Premium Service Bundles** — designed to save cost and fast-track your business with priority engineering & compliance onboarding:",
        packages
      };
    }

    // 2. Contact / Location / Phone / Email / Office intent
    if (
      /contact|phone|call|number|address|location|office|where|map|email|mail|whatsapp|chennai|kundrathur|தொடர்பு|முகவரி|எண்/.test(q)
    ) {
      return {
        text:
          lang === "ta"
            ? "YogisaiInfotech குழுவை எப்போது வேண்டுமானாலும் தொடர்பு கொள்ளலாம்:"
            : "You can reach YogisaiInfotech directly via phone, WhatsApp, or visit our Chennai office:",
        contactCard: true
      };
    }

    // 3. Direct Price / Quotation / Cost inquiry
    if (/price|cost|rate|fee|charges|quote|quotation|estimate|விலை|கட்டணம்/.test(q)) {
      return {
        text:
          lang === "ta"
            ? "ஒவ்வொரு வணிகத் தேவையும் தனித்துவமானது என்பதால், துல்லியமான விலைப்பட்டியலுக்கு கீழே உள்ள விரைவு படிவத்தைப் பயன்படுத்தலாம் அல்லது WhatsApp-ல் உடனடியாகப் பெறலாம்:"
            : "Pricing depends on user licenses, compliance scope, or print volume. Choose a Premium Pack or click **Request Priority Quote** below for an instant custom estimate:",
        packages: packages.slice(0, 2),
        offerQuoteAction: true
      };
    }

    // 4. Required Documents inquiry (DSC / GeM / ISO / Trademark / e-Tender)
    if (/doc|document|kyc|aadhaar|pan|require|needed|ஆவண/.test(q)) {
      return {
        text:
          lang === "ta"
            ? "Class 3 DSC & அரசு பதிவுகளுக்கு பொதுவாகத் தேவையான ஆவணங்கள்:\n• ஆதார் அட்டை & பான் கார்டு (PAN)\n• பாஸ்போர்ட் அளவு புகைப்படம் & மின்னஞ்சல் / மொபைல் எண்\n• நிறுவனப் பதிவுச் சான்றிதழ் / GST (நிறுவன DSC மற்றும் GeM-க்கு)"
            : "Typical documents for **Class 3 DSC, GeM & Compliance**:\n• Individual / Authorized Signatory PAN & Aadhaar\n• Passport Photo, Active Email & Mobile (for OTP/Video KYC)\n• Business GST / Incorporation / Partnership Deed (for Organization DSC & GeM)\n\nWe handle end-to-end verification and filing!",
        matchedServices: serviceLookup.filter((s) => ["dsc", "gem", "etender", "trademark"].includes(s.id))
      };
    }

    // 5. Category intent
    if (/erp & web|software|tech|enterprise|மென்பொருள்/.test(q) && !/pdf/.test(q)) {
      return {
        text:
          lang === "ta"
            ? "எங்கள் **நிறுவன மென்பொருள் & இணையதள சேவைகள்** (6 தீர்வுகள்):"
            : "Explore our **Technology & Enterprise Software** division (6 solutions):",
        matchedServices: serviceLookup.filter((s) => s.group === "tech"),
        groupId: "tech"
      };
    }

    if (/digital sign|pdf|dsc|signer|டிஜிட்டல்/.test(q) && !/tender|gem/.test(q)) {
      const specificDsc = /dsc|class 3|token/.test(q) && !/pdf|api|auto/.test(q);
      if (specificDsc) {
        return {
          text:
            lang === "ta"
              ? "Class 3 டிஜிட்டல் கையொப்ப சான்றிதழ்கள் (DSC) & PDF சிக்னர் தீர்வுகள் — அரசு டெண்டர், MCA, GST மற்றும் வருமான வரி தாக்கலுக்கு 15-30 நிமிடங்களில் விரைவான செயல்பாடு:"
              : "We issue **Class 3 DSC Tokens** (Signing + Encryption) and **Bulk PDF Signing** tools with fast paperless KYC approval:",
          matchedServices: serviceLookup.filter((s) => s.group === "digital-sign"),
          groupId: "digital-sign"
        };
      }
      return {
        text:
          lang === "ta"
            ? "எங்கள் **டிஜிட்டல் கையொப்பம் & PDF ஆட்டோமேஷன்** சேவைகள்:"
            : "Here are our **Digital Signature & PDF Automation** solutions:",
        matchedServices: serviceLookup.filter((s) => s.group === "digital-sign"),
        groupId: "digital-sign"
      };
    }

    if (/compliance|govt|government|tender|gem|அரசு|டெண்டர்/.test(q)) {
      return {
        text:
          lang === "ta"
            ? "எங்கள் **அரசு போர்ட்டல் இணக்கம் & சட்டப் பதிவு சேவைகள்**:"
            : "Here are our **Government Compliance & Legal Registration** services:",
        matchedServices: serviceLookup.filter((s) => s.group === "compliance"),
        groupId: "compliance"
      };
    }

    if (/creative|print|design|branding|கிரியேட்டிவ்|டிசைன்|அச்சு/.test(q)) {
      return {
        text:
          lang === "ta"
            ? "எங்கள் **கிரியேட்டிவ் ஸ்டுடியோ, கிராபிக் டிசைன் & அச்சு சேவைகள்**:"
            : "Here are our **Creative Studio, Design & Print Media** services:",
        matchedServices: serviceLookup.filter((s) => s.group === "creative"),
        groupId: "creative"
      };
    }

    // 6. Specific service keyword matching across all 19 services
    const matches = serviceLookup.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.keywords.some((kw) => q.includes(kw))
    );

    if (matches.length > 0) {
      return {
        text:
          lang === "ta"
            ? `உங்கள் தேடலுக்குப் பொருத்தமான ${matches.length} சேவை(கள்) கீழே உள்ளன:`
            : `I found ${matches.length} matching service${matches.length > 1 ? "s" : ""} for "${rawQuery}":`,
        matchedServices: matches.slice(0, 4),
        offerQuoteAction: true
      };
    }

    // 7. Greeting / General fallback
    if (/^(hi|hello|hey|vanakkam|வணக்கம்|help|start)/.test(q)) {
      return {
        text: ui.welcome,
        showPrompts: true
      };
    }

    // 8. Smart Fallback with category suggestions & Premium option CTA
    return {
      text:
        lang === "ta"
          ? `“${rawQuery}” தொடர்பான உங்கள் தேவைக்கு எங்கள் நிபுணர் குழு உதவத் தயாராக உள்ளது. கீழே உள்ள பிரிவுகளைத் தேர்ந்தெடுக்கவும் அல்லது பிரீமியம் தொகுப்புகளைப் பார்க்கவும்:`
          : `I'd be happy to connect you with a specialist regarding "${rawQuery}". Pick a category below, explore our **Premium Packs**, or send a quick quote directly!`,
      showPrompts: true,
      offerQuoteAction: true
    };
  };

  const pushBotTurn = (userLabel, replyPayload) => {
    const userMsg = {
      id: `u-${Date.now()}-${Math.random()}`,
      sender: "user",
      text: userLabel
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}-${Math.random()}`,
          sender: "bot",
          ...replyPayload
        }
      ]);
    }, 320);
  };

  const handleSend = (e) => {
    if (e) e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setInput("");
    setQuoteMode(false);
    pushBotTurn(trimmed, buildBotReply(trimmed));
  };

  const handleQuickTab = (tab) => {
    setQuoteMode(false);
    if (tab.id === "premium") {
      pushBotTurn(tab.label, {
        text:
          lang === "ta"
            ? "அதிக மதிப்புமிக்க எங்கள் **பிரீமியம் சேவைத் தொகுப்புகள்** — முன்னுரிமை ஆதரவு மற்றும் சிறப்புச் சலுகைகளுடன்:"
            : "Discover our **Premium Service Bundles** — engineered for businesses seeking maximum efficiency, priority support, and turnkey delivery:",
        packages
      });
      return;
    }

    if (tab.id === "contact") {
      pushBotTurn(tab.label, {
        text:
          lang === "ta"
            ? "YogisaiInfotech அலுவலக முகவரி மற்றும் நேரடி தொடர்பு விவரங்கள்:"
            : "Reach YogisaiInfotech directly by phone, WhatsApp, or visit our registered office in Chennai:",
        contactCard: true
      });
      return;
    }

    const groupItems = serviceLookup.filter((s) => s.group === tab.id);
    pushBotTurn(tab.label, {
      text:
        lang === "ta"
          ? `**${tab.label}** பிரிவில் உள்ள ${groupItems.length} சேவைகள்:`
          : `Here are all ${groupItems.length} services under **${tab.label}**:`,
      matchedServices: groupItems,
      groupId: tab.id
    });
  };

  const handlePromptClick = (promptText) => {
    setQuoteMode(false);
    pushBotTurn(promptText, buildBotReply(promptText));
  };

  const handleReset = () => {
    setQuoteMode(false);
    setMessages([
      {
        id: "welcome-init",
        sender: "bot",
        text: ui.welcome,
        showPrompts: true
      }
    ]);
  };

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    if (!quoteForm.name.trim() || !quoteForm.phone.trim()) return;
    const msg = `Hello YogisaiInfotech! (Priority Bot Enquiry)\nName: ${quoteForm.name}\nMobile: ${quoteForm.phone}\nInterested In: ${quoteForm.topic}\nPlease share details & best quotation.`;
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
    setQuoteMode(false);
    setMessages((prev) => [
      ...prev,
      {
        id: `b-confirm-${Date.now()}`,
        sender: "bot",
        text:
          lang === "ta"
            ? `நன்றி **${quoteForm.name}**! உங்கள் முன்னுரிமை விசாரணை WhatsApp-ல் திறக்கப்பட்டது.`
            : `Thank you **${quoteForm.name}**! Your priority request for **${quoteForm.topic}** has been opened in WhatsApp.`
      }
    ]);
    setQuoteForm({ name: "", phone: "", topic: "Premium Enterprise Pack" });
  };

  const openQuoteWithTopic = (topic) => {
    setQuoteForm((prev) => ({ ...prev, topic }));
    setQuoteMode(true);
  };

  return (
    <>
      {/* Interactive Floating Assistant Trigger + Callout */}
      <div className="bot-dock">
        <AnimatePresence>
          {!isOpen && showCallout && (
            <motion.div
              className="bot-callout"
              initial={{ opacity: 0, y: 10, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.94 }}
              transition={{ duration: 0.25 }}
            >
              <button
                type="button"
                className="bot-callout-body"
                onClick={() => {
                  setShowCallout(false);
                  setIsOpen(true);
                }}
              >
                <Crown size={14} className="bot-callout-crown" />
                <span>{ui.callout}</span>
              </button>
              <button
                type="button"
                className="bot-callout-close"
                aria-label="Dismiss message"
                onClick={() => setShowCallout(false)}
              >
                <X size={12} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          className={`bot-launcher ${isOpen ? "open" : ""}`}
          onClick={() => {
            setShowCallout(false);
            setIsOpen((prev) => !prev);
          }}
          aria-label={isOpen ? ui.close : ui.launcherTitle}
        >
          {isOpen ? (
            <X size={24} />
          ) : (
            <>
              <span className="bot-launcher-pulse" aria-hidden="true" />
              <Bot size={22} />
              <span className="bot-launcher-label">{ui.launcherTitle}</span>
            </>
          )}
        </button>
      </div>

      {/* Interactive Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            className="bot-window"
            aria-label="YogisaiInfotech Interactive Service Assistant"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 24, stiffness: 320 }}
          >
            {/* Header */}
            <div className="bot-header">
              <div className="bot-header-id">
                <div className="bot-avatar-badge">
                  <Sparkles size={18} />
                  <span className="bot-online-dot" />
                </div>
                <div>
                  <h4>{ui.headerTitle}</h4>
                  <p>{ui.headerSub}</p>
                </div>
              </div>

              <div className="bot-header-actions">
                <button
                  type="button"
                  onClick={() => setQuoteMode((prev) => !prev)}
                  className={`bot-quote-pill ${quoteMode ? "active" : ""}`}
                  title="Priority Quote"
                >
                  <Crown size={12} />
                  <span>{lang === "ta" ? "விலை" : "Quote"}</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="bot-icon-btn"
                  title={ui.reset}
                  aria-label={ui.reset}
                >
                  <RotateCcw size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="bot-icon-btn"
                  title={ui.close}
                  aria-label={ui.close}
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            {/* Category Quick-Switch Bar */}
            <div className="bot-quick-tabs" role="tablist" aria-label="Service categories">
              {ui.quickTabs.map((tab) => {
                const TabIcon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    className={`bot-quick-tab ${tab.id === "premium" ? "premium" : ""}`}
                    onClick={() => handleQuickTab(tab)}
                  >
                    <TabIcon size={12} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Inline Priority Quote Drawer (Toggleable) */}
            {quoteMode ? (
              <form className="bot-quote-form" onSubmit={handleQuoteSubmit}>
                <div className="bot-quote-banner">
                  <Crown size={16} />
                  <div>
                    <b>{lang === "ta" ? "முன்னுரிமை விலைப்பட்டியல் கோரிக்கை" : "Priority Service & Premium Quote"}</b>
                    <small>{lang === "ta" ? "நேரடியாக WhatsApp-ல் உடனடி பதில்" : "Direct specialist callback & instant WhatsApp summary"}</small>
                  </div>
                </div>

                <label>
                  {t.name} *
                  <input
                    required
                    type="text"
                    value={quoteForm.name}
                    onChange={(e) => setQuoteForm({ ...quoteForm, name: e.target.value })}
                    placeholder="e.g. Rajesh / Sri Enterprises"
                  />
                </label>

                <label>
                  {t.mobile} *
                  <input
                    required
                    type="tel"
                    value={quoteForm.phone}
                    onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                  />
                </label>

                <label>
                  {lang === "ta" ? "தேர்ந்தெடுக்கப்பட்ட சேவை / தொகுப்பு" : "Service / Premium Package"}
                  <select
                    value={quoteForm.topic}
                    onChange={(e) => setQuoteForm({ ...quoteForm, topic: e.target.value })}
                  >
                    <optgroup label="⭐ Premium Bundles">
                      {packages.map((pkg) => (
                        <option key={pkg.id} value={pkg.title}>
                          {pkg.title}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Individual Services">
                      {serviceLookup.map((s) => (
                        <option key={s.id} value={s.selectValue}>
                          {s.name}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </label>

                <div className="bot-quote-actions">
                  <button type="submit" className="bot-btn-whatsapp">
                    <MessageCircle size={15} />
                    <span>{ui.waBtn}</span>
                  </button>
                  <button
                    type="button"
                    className="bot-btn-secondary"
                    onClick={() => setQuoteMode(false)}
                  >
                    {lang === "ta" ? "அரட்டைக்கு திரும்பு" : "Back to Chat"}
                  </button>
                </div>
              </form>
            ) : (
              /* Messages Feed */
              <div className="bot-messages" ref={scrollRef}>
                {messages.map((msg) => (
                  <div key={msg.id} className={`bot-msg-row ${msg.sender}`}>
                    {msg.sender === "bot" && (
                      <div className="bot-msg-avatar" aria-hidden="true">
                        <Sparkles size={13} />
                      </div>
                    )}

                    <div className="bot-msg-content">
                      <div className={`bot-bubble ${msg.sender}`}>
                        {msg.text.split("\n").map((line, idx) => (
                          <p key={idx}>
                            {line.split(/(\*\*.*?\*\*)/g).map((part, pIdx) =>
                              part.startsWith("**") && part.endsWith("**") ? (
                                <strong key={pIdx}>{part.slice(2, -2)}</strong>
                              ) : (
                                part
                              )
                            )}
                          </p>
                        ))}
                      </div>

                      {/* Quick Suggestion Prompts */}
                      {msg.showPrompts && (
                        <div className="bot-prompts-grid">
                          {ui.prompts.map((p) => (
                            <button
                              key={p}
                              type="button"
                              className="bot-prompt-chip"
                              onClick={() => handlePromptClick(p)}
                            >
                              {p}
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Premium Bundle Cards */}
                      {msg.packages && (
                        <div className="bot-cards-stack">
                          {msg.packages.map((pkg) => (
                            <div key={pkg.id} className="bot-premium-card">
                              <span className="bot-pkg-badge">
                                <Crown size={11} /> {pkg.badge}
                              </span>
                              <h5>{pkg.title}</h5>
                              <small className="bot-pkg-sub">{pkg.subtitle}</small>
                              <ul className="bot-pkg-list">
                                {pkg.highlights.map((h) => (
                                  <li key={h}>
                                    <CheckCircle2 size={12} /> <span>{h}</span>
                                  </li>
                                ))}
                              </ul>
                              <div className="bot-card-actions">
                                <button
                                  type="button"
                                  className="bot-card-btn primary"
                                  onClick={() => openQuoteWithTopic(pkg.title)}
                                >
                                  <Crown size={12} /> Priority Quote
                                </button>
                                <button
                                  type="button"
                                  className="bot-card-btn outline"
                                  onClick={() => {
                                    onPrefillService?.(pkg.selectValue, pkg.prefillText);
                                    setIsOpen(false);
                                  }}
                                >
                                  {ui.prefillBtn} <ArrowUpRight size={12} />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Matched Individual Service Cards */}
                      {msg.matchedServices && (
                        <div className="bot-cards-stack">
                          {msg.matchedServices.map((srv) => (
                            <div key={srv.id} className="bot-service-card">
                              <div className="bot-service-top">
                                <b>{srv.name}</b>
                                <span>{srv.badge}</span>
                              </div>
                              <p>{srv.desc}</p>
                              <div className="bot-card-actions">
                                <a
                                  href={waLink(`Hello YogisaiInfotech, I would like details & pricing for ${srv.selectValue}.`)}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="bot-card-btn whatsapp"
                                >
                                  <MessageCircle size={12} /> {ui.waBtn}
                                </a>
                                <button
                                  type="button"
                                  className="bot-card-btn outline"
                                  onClick={() => {
                                    onPrefillService?.(
                                      srv.selectValue,
                                      `Requesting details and quotation for ${srv.selectValue}.`
                                    );
                                    setIsOpen(false);
                                  }}
                                >
                                  {ui.prefillBtn}
                                </button>
                              </div>
                            </div>
                          ))}

                          {msg.groupId && (
                            <button
                              type="button"
                              className="bot-view-section-btn"
                              onClick={() => {
                                onExploreCategory?.(msg.groupId);
                                setIsOpen(false);
                              }}
                            >
                              <span>{ui.exploreBtn}</span>
                              <ArrowUpRight size={14} />
                            </button>
                          )}
                        </div>
                      )}

                      {/* Contact Card */}
                      {msg.contactCard && (
                        <div className="bot-contact-card">
                          <a href={`tel:${companyInfo.rawPhones[0]}`} className="bot-contact-row">
                            <Phone size={14} />
                            <span>{companyInfo.phones[0]} / {companyInfo.phones[1]}</span>
                          </a>
                          <a
                            href={waLink("Hello YogisaiInfotech, I'm reaching out from the website assistant.")}
                            target="_blank"
                            rel="noreferrer"
                            className="bot-contact-row wa"
                          >
                            <MessageCircle size={14} />
                            <span>Chat directly on WhatsApp</span>
                          </a>
                          <a
                            href={companyInfo.mapUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="bot-contact-row"
                          >
                            <MapPin size={14} />
                            <span>SLV Complex, Kundrathur, Chennai – 600069</span>
                          </a>
                        </div>
                      )}

                      {/* Optional Priority Quote Prompt */}
                      {msg.offerQuoteAction && !msg.packages && (
                        <button
                          type="button"
                          className="bot-inline-quote-cta"
                          onClick={() => setQuoteMode(true)}
                        >
                          <Crown size={13} />
                          <span>
                            {lang === "ta"
                              ? "பிரீமியம் / முன்னுரிமை விலைப்பட்டியல் பெறுங்கள்"
                              : "Get Priority Quote / Premium Options"}
                          </span>
                          <ArrowUpRight size={13} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="bot-msg-row bot">
                    <div className="bot-msg-avatar" aria-hidden="true">
                      <Sparkles size={13} />
                    </div>
                    <div className="bot-typing" aria-label="Typing">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Input Footer */}
            {!quoteMode && (
              <form className="bot-input-bar" onSubmit={handleSend}>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={ui.placeholder}
                  aria-label={ui.placeholder}
                />
                <button type="submit" disabled={!input.trim()} aria-label={ui.sendAria}>
                  <Send size={16} />
                </button>
              </form>
            )}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
