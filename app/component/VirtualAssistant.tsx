"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { type Locale, useLanguage } from "../providers/LanguageProvider";

type LocalizedText = Record<Locale, string>;
type Message = {
  id: number;
  from: "assistant" | "visitor";
  text: LocalizedText;
};
type Action = "service" | "permit" | "topic" | "main-menu" | "previous";
type QuickReply = { label: LocalizedText; action: Action; value?: string };
type Topic = { id: string; label: LocalizedText; answer: LocalizedText };

const t = (ar: string, en: string): LocalizedText => ({ ar, en });

const ui = {
  ar: {
    title: "مساعدك الافتراضي من أجير",
    welcome:
      "مرحبًا، أنا المساعد الافتراضي من أجير. يسعدني مساعدتك والإجابة عن استفساراتك 👍",
    chooseService: "اختر إحدى خدماتنا للإجابة عن استفساراتك.",
    choosePermit: "يرجى اختيار نوع التصريح الذي ترغب في الاستفسار عنه 👇",
    chooseTopic: "اختر نوع الاستفسار الذي يناسبك 👇",
    choose: "اختر",
    mainMenu: "القائمة الرئيسية",
    previous: "عرض الاستفسارات السابقة",
    noHistory: "لا توجد استفسارات سابقة في هذه المحادثة حتى الآن.",
    historyTitle: "استفساراتك السابقة:",
    genericService:
      "يمكنني مساعدتك بشأن «{service}». اكتب سؤالك أو اختر أحد الخيارات أدناه.",
    unknownPermit:
      "اخترت «{permit}». لا تتوفر لدي هنا تفاصيل الشروط أو المدة لهذا التصريح. يمكنك اختيار تصريح آخر أو العودة إلى القائمة الرئيسية.",
    typedReply:
      "شكرًا لرسالتك. اختر الخدمة أو نوع الاستفسار أعلاه لأرشدك إلى المعلومات المناسبة.",
    end: "شكرًا لاستخدامك أجير.",
    open: "فتح محادثة المساعد الافتراضي",
    close: "إغلاق المحادثة",
    minimize: "تصغير المحادثة",
    expand: "تكبير المحادثة",
    newChat: "بدء محادثة جديدة",
    toggle: "تبديل عرض المحادثة",
    send: "إرسال الرسالة",
    attach: "إرفاق ملف (غير متاح حاليًا)",
    attachTitle: "إرفاق الملفات غير مفعّل حاليًا",
    placeholder: "اكتب رسالتك هنا",
    assistant: "أجير · المساعد",
    visitor: "أنت",
    language: "English",
  },
  en: {
    title: "Your virtual assistant from Ajir",
    welcome:
      "Hello, I'm your virtual assistant from Ajir. I'm happy to help you and answer your questions 👍",
    chooseService:
      "Please choose one of our services to have your questions answered.",
    choosePermit:
      "Please select the type of permit you wish to inquire about 👇",
    chooseTopic: "Choose the type of inquiry that best suits your needs 👇",
    choose: "Choose",
    mainMenu: "View main menu",
    previous: "View previous inquiries",
    noHistory:
      "You don't have any previous inquiries in this conversation yet.",
    historyTitle: "Your previous inquiries:",
    genericService:
      "I can help with “{service}”. Type your question or choose one of the options below.",
    unknownPermit:
      "You selected “{permit}”. I don't have detailed conditions or duration for this permit in the information available here. Choose another permit or return to the main menu.",
    typedReply:
      "Thanks for your message. Choose a service or inquiry type above so I can point you to the relevant information.",
    end: "Thank you for using Ajir.",
    open: "Open virtual assistant chat",
    close: "Close chat",
    minimize: "Minimize chat",
    expand: "Expand chat",
    newChat: "Start a new conversation",
    toggle: "Toggle chat panel",
    send: "Send message",
    attach: "Attach a file (not available yet)",
    attachTitle: "File attachments aren't enabled yet",
    placeholder: "Write your message here",
    assistant: "Ajir · assistant",
    visitor: "You",
    language: "العربية",
  },
} satisfies Record<Locale, Record<string, string>>;

const services = [
  {
    id: "hired-worker",
    label: t("عقد العامل المستأجر", "Hired worker contract"),
  },
  {
    id: "manpower",
    label: t("خدمة التعاقد على القوى العاملة", "Manpower contracting service"),
  },
  {
    id: "contracting",
    label: t(
      "التعاقد بين المنشآت",
      "Contracting service between establishments",
    ),
  },
];

const permits = [
  { id: "participation", label: t("تصريح المشاركة", "Participation permit") },
  { id: "loan", label: t("تصريح إعارة أجير", "Employee loan permit") },
  {
    id: "saudi-assignment",
    label: t("تصريح إسناد سعودي", "Saudi assignment permit"),
  },
  {
    id: "individual-loan",
    label: t(
      "تصريح إعارة أجير - المنشآت الفردية (1-5)",
      "Employee loan permit - Individual establishments (1-5)",
    ),
  },
  { id: "security-guard", label: t("تصريح حارس أمن", "Security Guard Permit") },
];

const participationTopics: Topic[] = [
  {
    id: "conditions",
    label: t(
      "شروط إصدار التصاريح للمنشآت",
      "Conditions for issuing permits to establishments",
    ),
    answer: t(
      "يجب أن تكون المنشأة مصرحًا لها بإصدار تصريح المشاركة، وأن يتضمن سجلها التجاري أنشطة متوافقة مع الخدمة المقدمة عبر المنصة الإلكترونية، وفق متطلبات جهات الترخيص ذات العلاقة.",
      "Establishments authorized to issue a participation permit must have commercial activities compatible with the service provided through the electronic platform, in accordance with the requirements of the relevant licensing authorities.",
    ),
  },
  {
    id: "duration",
    label: t("مدة تصريح المشاركة", "Duration of participation permit"),
    answer: t(
      "الحد الأدنى لمدة التصريح شهر واحد، والحد الأقصى سنة واحدة.",
      "The minimum permit duration is one month, and the maximum duration is one year.",
    ),
  },
  {
    id: "other",
    label: t("معلومات أخرى", "Other information"),
    answer: t(
      "يمكن للمنشأة إصدار عدة تصاريح لأنواع مختلفة من العاملين خلال الفترة نفسها. والحد الأقصى لمدة الشراكة بين المنشأة والمنصة الإلكترونية هو ثلاث سنوات.",
      "The establishment can issue multiple permits for different types of workers during the same period. The maximum duration of the partnership between the establishment and the online platform is three years.",
    ),
  },
];

const loanTopics: Topic[] = [
  {
    id: "conditions",
    label: t(
      "شروط إصدار التصاريح للمنشآت",
      "Conditions for issuing permits to establishments",
    ),
    answer: t(
      "تصدر التصاريح من مقدم الخدمة الذي يتبع له العامل، وهي متاحة لجميع الأنشطة. تُعفى المنشآت متناهية الصغر من نسب الإعارة. يلزم الحصول على موافقة العامل لإعارته إلى جهة أخرى. لا يجوز إعارة العامل خلال أول 12 شهرًا من دخوله إلى المملكة. يجب ألا تتجاوز نسبة العمال المعارين 50٪ من إجمالي القوى العاملة الوافدة لدى مقدم الخدمة. كما يجب أن يتوفر لدى المنشأة رصيد تأشيرات يكفي لعدد العمال المطلوب إصدار التصاريح لهم.",
      "Permits are issued by the service provider sponsoring the workers and are available for all activities. Very small establishments are exempt from the loan-percentage limits. The worker's consent is required. Workers cannot be loaned during their first 12 months after entering Saudi Arabia. The number of loaned workers must not exceed 50% of the provider's expatriate workforce. The establishment must have an available visa quota for the number of workers covered by the permits.",
    ),
  },
  {
    id: "duration",
    label: t("مدة تصريح إعارة أجير", "Duration of employee loan permit"),
    answer: t(
      "الحد الأقصى لمدة الإعارة 12 شهرًا خلال كل فترة مدتها سنتان (24 شهرًا إجمالًا)، بدءًا من تاريخ أول تصريح.",
      "The maximum loan period is 12 months in each two-year period (24 months total), starting from the date of the first permit.",
    ),
  },
  {
    id: "other",
    label: t("معلومات أخرى", "Other information"),
    answer: t(
      "تُشترط موافقة العامل. وتُعفى المنشآت متناهية الصغر من نسب الإعارة، مع استمرار سريان بقية الشروط والأحكام.",
      "The worker's consent is required. Very small establishments are exempt from the loan-percentage limits; other conditions still apply.",
    ),
  },
];

const permitDetails: Record<string, { intro: LocalizedText; topics: Topic[] }> =
  {
    participation: {
      intro: t(
        "تُعنى هذه الخدمة بتنظيم عمل العاملين عبر المنصات الإلكترونية التشاركية، وتمكّن المنشآت من إصدار تصريح أجير للعاملين لتقديم خدماتهم، مثل توصيل الطلبات أو صيانة المنازل.",
        'This service organizes work through collaborative online platforms. It allows establishments to issue an "Ajir" permit for workers to provide services such as order delivery or home maintenance.',
      ),
      topics: participationTopics,
    },
    loan: {
      intro: t(
        "تتيح هذه الخدمة للمنشآت إعارة العاملين لديها مؤقتًا إلى منشآت أخرى، وفقًا لأنظمة ولوائح وزارة الموارد البشرية والتنمية الاجتماعية.",
        "This service allows establishments to temporarily lend their employees to other establishments, in accordance with the regulations of the Ministry of Human Resources and Social Development.",
      ),
      topics: loanTopics,
    },
  };

const initialMessages: Message[] = [
  { id: 1, from: "assistant", text: t(ui.ar.welcome, ui.en.welcome) },
  {
    id: 2,
    from: "assistant",
    text: t(ui.ar.chooseService, ui.en.chooseService),
  },
];

function ChatMark({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M11.8 16.4c-4.25 0-7.7-2.8-7.7-6.25S7.55 3.9 11.8 3.9s7.7 2.8 7.7 6.25c0 1.55-.72 2.97-1.92 4.06l.18 3.2-3.37-1.52c-.82.33-1.7.51-2.59.51Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.85 13.4c3.08.22 5.25 2.08 5.25 4.39 0 .7-.2 1.35-.58 1.92l.2 2.06-2.18-.94a6.2 6.2 0 0 1-1.8.27c-2.83 0-5.12-1.71-5.12-3.82"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MiniIcon({ kind }: { kind: number }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      className="shrink-0 text-[#466b91]"
      aria-hidden="true"
    >
      {kind === 0 ? (
        <>
          <circle
            cx="14"
            cy="7"
            r="3"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle
            cx="6"
            cy="12"
            r="2.4"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle
            cx="22"
            cy="12"
            r="2.4"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M9 22v-2.5a5 5 0 0 1 10 0V22M2 22v-2a4 4 0 0 1 5-3.87M26 22v-2a4 4 0 0 0-5-3.87"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M10 13.5h8M14 10v7"
            stroke="#48a665"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </>
      ) : kind === 1 ? (
        <>
          <path
            d="M6 2.8h10l6 6V25H6V2.8Z"
            fill="white"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M16 3v6h6M9 13h10M9 17h10M9 21h6"
            stroke="#48a665"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="m19 22 4-7 2 1-4 7-2 1v-2Z"
            fill="white"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </>
      ) : (
        <>
          <path
            d="M7 4h14v21H7z"
            fill="white"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M11 4V2h6v2M10 9h8M10 13h8"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="14" cy="19" r="3.2" stroke="#48a665" strokeWidth="1.5" />
          <path
            d="M14 17v2l1.5 1"
            stroke="#48a665"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

export default function VirtualAssistant() {
  const { locale, dir, isGoogleTranslated, toggleLocale } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [quickReplies, setQuickReplies] = useState<QuickReply[]>([]);
  const [selectedPermit, setSelectedPermit] = useState("");
  const [inquiries, setInquiries] = useState<
    Array<{ permit: LocalizedText; topic: LocalizedText }>
  >([]);
  const nextId = useRef(3);
  const scrollArea = useRef<HTMLDivElement>(null);
  const text = ui[locale];

  useEffect(() => {
    scrollArea.current?.scrollTo({
      top: scrollArea.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, quickReplies]);

  function addMessage(from: Message["from"], message: LocalizedText) {
    const id = nextId.current++;
    setMessages((current) => [...current, { id, from, text: message }]);
  }

  function serviceOptions(): QuickReply[] {
    return services.map((service) => ({
      label: service.label,
      action: "service",
      value: service.id,
    }));
  }

  function permitOptions(): QuickReply[] {
    return permits.map((permit) => ({
      label: permit.label,
      action: "permit",
      value: permit.id,
    }));
  }

  function topicOptions(permitId: string): QuickReply[] {
    const permit = permitDetails[permitId];
    return permit
      ? permit.topics.map((topic) => ({
          label: topic.label,
          action: "topic",
          value: `${permitId}:${topic.id}`,
        }))
      : [];
  }

  function restartChat() {
    nextId.current = 3;
    setMessages(initialMessages);
    setDraft("");
    setSelectedPermit("");
    setInquiries([]);
    setQuickReplies(serviceOptions());
  }

  function showMainMenu() {
    addMessage("visitor", t("القائمة الرئيسية", "View main menu"));
    addMessage("assistant", t(ui.ar.chooseService, ui.en.chooseService));
    setSelectedPermit("");
    setQuickReplies(serviceOptions());
  }

  function handleReply(reply: QuickReply) {
    addMessage("visitor", reply.label);

    if (reply.action === "service") {
      if (reply.value === "contracting") {
        addMessage("assistant", t(ui.ar.choosePermit, ui.en.choosePermit));
        setQuickReplies(permitOptions());
      } else {
        const service =
          services.find((item) => item.id === reply.value)?.label ??
          reply.label;
        addMessage(
          "assistant",
          t(
            `يمكنني مساعدتك بشأن «${service.ar}». اكتب سؤالك أو اختر أحد الخيارات أدناه.`,
            `I can help with “${service.en}”. Type your question or choose one of the options below.`,
          ),
        );
        setQuickReplies([
          {
            label: t("القائمة الرئيسية", "View main menu"),
            action: "main-menu",
          },
          {
            label: t("عرض الاستفسارات السابقة", "View previous inquiries"),
            action: "previous",
          },
        ]);
      }
      return;
    }

    if (reply.action === "permit") {
      const permitId = reply.value ?? "";
      setSelectedPermit(permitId);
      const selected = permits.find((permit) => permit.id === permitId);
      const info = permitDetails[permitId];
      if (selected && info) {
        addMessage(
          "assistant",
          t(
            `${info.intro.ar}\n\n${ui.ar.chooseTopic}`,
            `${info.intro.en}\n\n${ui.en.chooseTopic}`,
          ),
        );
        setQuickReplies([
          ...topicOptions(permitId),
          {
            label: t("عرض الاستفسارات السابقة", "View previous inquiries"),
            action: "previous",
          },
          {
            label: t("القائمة الرئيسية", "View main menu"),
            action: "main-menu",
          },
        ]);
      } else if (selected) {
        addMessage(
          "assistant",
          t(
            `اخترت «${selected.label.ar}». لا تتوفر لدي هنا تفاصيل الشروط أو المدة لهذا التصريح. يمكنك اختيار تصريح آخر أو العودة إلى القائمة الرئيسية.`,
            `You selected “${selected.label.en}”. I don't have detailed conditions or duration for this permit in the information available here. Choose another permit or return to the main menu.`,
          ),
        );
        setQuickReplies([
          ...permitOptions(),
          {
            label: t("القائمة الرئيسية", "View main menu"),
            action: "main-menu",
          },
        ]);
      }
      return;
    }

    if (reply.action === "topic") {
      const [permitId, topicId] = (reply.value ?? "").split(":");
      const permit = permits.find((item) => item.id === permitId);
      const topic = permitDetails[permitId]?.topics.find(
        (item) => item.id === topicId,
      );
      if (permit && topic) {
        addMessage("assistant", topic.answer);
        setInquiries((current) => [
          ...current,
          { permit: permit.label, topic: topic.label },
        ]);
        setQuickReplies([
          ...topicOptions(permitId),
          {
            label: t("عرض الاستفسارات السابقة", "View previous inquiries"),
            action: "previous",
          },
          {
            label: t("القائمة الرئيسية", "View main menu"),
            action: "main-menu",
          },
        ]);
      }
      return;
    }

    if (reply.action === "previous") {
      const history = inquiries.length
        ? inquiries
            .map(
              (item, index) =>
                `${index + 1}. ${item.permit[locale]}: ${item.topic[locale]}`,
            )
            .join("\n")
        : text.noHistory;
      addMessage(
        "assistant",
        t(
          `${ui.ar.historyTitle}\n${history}`,
          `${ui.en.historyTitle}\n${history}`,
        ),
      );
      setQuickReplies([
        { label: t("القائمة الرئيسية", "View main menu"), action: "main-menu" },
        ...(selectedPermit ? topicOptions(selectedPermit) : permitOptions()),
      ]);
      return;
    }

    showMainMenu();
  }

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = draft.trim();
    if (!value) return;
    addMessage("visitor", t(value, value));
    addMessage("assistant", t(ui.ar.typedReply, ui.en.typedReply));
    setDraft("");
  }

  function toggleLanguage() {
    toggleLocale();
  }

  return (
    <div
      key={locale}
      lang={locale}
      dir={dir}
      translate={isGoogleTranslated ? "no" : undefined}
      className={`fixed bottom-4 left-4 z-[100] font-sans sm:bottom-6 sm:left-6 ${isGoogleTranslated ? "notranslate" : ""}`}
    >
      {!isOpen ? (
        <button
          type="button"
          onClick={() => {
            setIsOpen(true);
            setIsMinimized(false);
            setQuickReplies(serviceOptions());
          }}
          aria-label={text.open}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-[#40a45d] text-white shadow-lg transition hover:scale-105 hover:bg-[#348e4e] focus:outline-none focus:ring-4 focus:ring-green-200"
        >
          <ChatMark size={27} />
        </button>
      ) : (
        <section
          lang={locale}
          dir={dir}
          aria-label={text.title}
          className={`flex w-[min(400px,calc(100vw-2rem))] flex-col overflow-hidden rounded-[22px] border border-black/5 bg-[#f8f8f8] shadow-[0_8px_35px_rgba(0,0,0,0.2)] ${isMinimized ? "h-[68px]" : "h-[min(620px,85vh)]"}`}
        >
          <header className="flex h-[68px] shrink-0 items-center gap-2 border-b border-gray-100 bg-white px-3">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={text.close}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#102a3d] text-sm font-bold text-white hover:bg-[#24445d]"
            >
              ×
            </button>
            <button
              type="button"
              onClick={() => setIsMinimized((value) => !value)}
              aria-label={isMinimized ? text.expand : text.minimize}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#102a3d] text-sm font-bold text-white hover:bg-[#24445d]"
            >
              {isMinimized ? "+" : "−"}
            </button>
            <button
              type="button"
              onClick={restartChat}
              aria-label={text.newChat}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#102a3d] text-white hover:bg-[#24445d]"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="m10 2 8 7h-2v8h-5v-5H9v5H4V9H2l8-7Z" />
              </svg>
            </button>
            <div className="min-w-0 flex-1 text-center text-[12px] font-semibold leading-tight text-[#111827]">
              {text.title}
            </div>
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={text.language}
              className="shrink-0 rounded-full border border-gray-200 px-2 py-1 text-[11px] font-semibold text-[#17354c] hover:bg-gray-50"
            >
              {text.language}
            </button>
            <button
              type="button"
              onClick={() => setIsMinimized((value) => !value)}
              aria-label={text.toggle}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#40a45d] text-white"
            >
              <ChatMark size={21} />
            </button>
          </header>

          {!isMinimized && (
            <>
              <div
                ref={scrollArea}
                aria-live="polite"
                className="flex-1 space-y-4 overflow-y-auto px-4 py-5 [scrollbar-color:#999_transparent] [scrollbar-width:thin]"
              >
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={
                      message.from === "visitor"
                        ? "ml-auto max-w-[88%]"
                        : "mr-auto max-w-[90%]"
                    }
                  >
                    <div
                      className={`whitespace-pre-line rounded-xl px-4 py-4 text-center text-[14px] leading-[1.65] shadow-[0_8px_22px_rgba(0,0,0,0.035)] ${message.from === "visitor" ? "bg-[#061747] text-white" : "bg-white text-[#202124]"}`}
                    >
                      {message.text[locale]}
                    </div>
                    <div className="mt-2 px-1 text-[11px] text-gray-400">
                      {message.from === "assistant"
                        ? text.assistant
                        : text.visitor}
                    </div>
                  </div>
                ))}

                {quickReplies.length > 0 && (
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    {quickReplies.map((reply, index) => (
                      <button
                        key={`${reply.action}-${reply.value ?? index}`}
                        type="button"
                        onClick={() => handleReply(reply)}
                        className="flex min-h-[82px] flex-col items-center justify-center gap-2 rounded-[22px] bg-white px-3 py-3 text-center shadow-[0_8px_22px_rgba(0,0,0,0.025)] transition hover:bg-[#f1f6f3] focus:outline-none focus:ring-2 focus:ring-[#40a45d]"
                      >
                        <span className="text-[13px] font-bold leading-5 text-[#333]">
                          {reply.label[locale]}
                        </span>
                        <span className="border-t border-gray-100 pt-2 text-[10px] text-[#19344a]">
                          {text.choose}
                        </span>
                        {reply.action === "service" && (
                          <MiniIcon kind={index % 3} />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <form
                onSubmit={sendMessage}
                className="flex min-h-[64px] shrink-0 items-center gap-2 border-t border-gray-100 bg-white px-3"
              >
                <button
                  type="submit"
                  aria-label={text.send}
                  className="flex h-9 w-9 shrink-0 items-center justify-center text-[#17354c] transition hover:text-[#40a45d]"
                >
                  <svg
                    width="25"
                    height="25"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M2 12 22 3l-5.8 18-4.1-7.1L2 12Zm12.3 1.1 2.2 3.8 2.4-7.4-4.6 3.6Z" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label={text.attach}
                  title={text.attachTitle}
                  className="text-gray-400"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="m8.5 12.5 6.2-6.2a3.2 3.2 0 0 1 4.5 4.5l-8.4 8.4a5 5 0 0 1-7.1-7.1l8.4-8.4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
                <span
                  className="select-none text-xl font-bold tracking-[2px] text-[#17354c]"
                  aria-hidden="true"
                >
                  ···
                </span>
                <input
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder={text.placeholder}
                  aria-label={text.placeholder}
                  className="min-w-0 flex-1 bg-transparent px-1 py-3 text-center text-[14px] text-gray-800 outline-none placeholder:text-gray-400"
                />
              </form>
            </>
          )}
        </section>
      )}
    </div>
  );
}
