import { FormEvent, useEffect, useState } from "react";
import { Check, Copy, Instagram, MapPin, MessageCircle, Send } from "lucide-react";
import { CONTACT_INFO, Lang, PRODUCTS, UI_COPY } from "../data/translations";
import { TwoGisMap } from "./TwoGisMap";

interface ContactSectionProps {
  lang: Lang;
  preselectedProduct?: string;
}

export function ContactSection({ lang, preselectedProduct }: ContactSectionProps) {
  const productOptions = PRODUCTS.map((p) => p.title[lang]);

  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [productType, setProductType] = useState(productOptions[0]);
  const [orderQuantity, setOrderQuantity] = useState("");
  const [message, setMessage] = useState("");

  const [formError, setFormError] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedProduct) {
      setProductType(preselectedProduct);
    } else if (!productOptions.includes(productType)) {
      setProductType(productOptions[0]);
    }
  }, [preselectedProduct, lang]);

  const copy = UI_COPY.contact;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanName = fullName.trim();
    const cleanPhone = phone.trim();
    const cleanQty = orderQuantity.trim();

    if (cleanName.length < 2) {
      setFormError(copy.form.errName[lang]);
      return;
    }

    const digitsCount = cleanPhone.replace(/\D/g, "").length;
    if (digitsCount < 7) {
      setFormError(copy.form.errPhone[lang]);
      return;
    }

    if (!cleanQty) {
      setFormError(copy.form.errQty[lang]);
      return;
    }

    setFormError(null);

    const summary = [
      `BAZIKO PREMIUM — Quote Request`,
      `${copy.form.fullName[lang]}: ${cleanName}`,
      companyName.trim() ? `${copy.form.companyName[lang]}: ${companyName.trim()}` : null,
      `${copy.form.phone[lang]}: ${cleanPhone}`,
      `${copy.form.productType[lang]}: ${productType}`,
      `${copy.form.orderQuantity[lang]}: ${cleanQty}`,
      message.trim() ? `${copy.form.message[lang]}: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    setSubmittedSummary(summary);
  }

  async function handleCopy() {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard unavailability
    }
  }

  const whatsappDirectUrl = submittedSummary
    ? `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(submittedSummary)}`
    : CONTACT_INFO.whatsappUrl;

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#0A0A0B] text-zinc-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct WhatsApp, Instagram, Location, 2GIS Map */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C5A059] mb-3">
                {copy.kicker[lang]}
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white text-balance leading-[1.1]">
                {copy.title[lang]}
              </h2>
              <p className="mt-4 text-base text-zinc-400 leading-relaxed">
                {copy.subtitle[lang]}
              </p>
            </div>

            {/* Primary Direct WhatsApp Action */}
            <div className="p-6 bg-[#141416] border border-zinc-800 rounded-xl space-y-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-zinc-400">{copy.whatsappLabel[lang]}</p>
                  <p className="mt-1 text-xl font-mono tabular-nums font-medium text-white">
                    {CONTACT_INFO.whatsappDisplay}
                  </p>
                </div>
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-zinc-950 bg-[#C5A059] hover:bg-[#D4B06A] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{copy.whatsappBtn[lang]}</span>
                </a>
              </div>

              <div className="pt-5 border-t border-zinc-800 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs text-zinc-500">{copy.instagramLabel[lang]}</p>
                  <a
                    href={CONTACT_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-zinc-200 hover:text-[#C5A059] transition-colors font-medium"
                  >
                    <Instagram className="w-4 h-4 text-[#C5A059]" />
                    <span>{CONTACT_INFO.instagramHandle}</span>
                  </a>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">{copy.locationLabel[lang]}</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-zinc-200 font-medium">
                    <MapPin className="w-4 h-4 text-[#C5A059]" />
                    <span>{CONTACT_INFO.location[lang]}</span>
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-800 flex items-center justify-between text-xs">
                <span className="text-zinc-500">{copy.capacityLabel[lang]}</span>
                <span className="font-mono tabular-nums text-zinc-200 font-medium">
                  {copy.capacityValue[lang]}
                </span>
              </div>
            </div>

            {/* Interactive 2GIS Map */}
            <TwoGisMap lang={lang} />
          </div>

          {/* Right Column: 6-Field Quote Request Form */}
          <div className="lg:col-span-7 bg-[#141416] border border-zinc-800 rounded-xl p-6 sm:p-8 lg:p-10">
            {!submittedSummary ? (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-fullname"
                      className="block text-xs font-medium text-zinc-300 mb-2"
                    >
                      {copy.form.fullName[lang]} *
                    </label>
                    <input
                      id="contact-fullname"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={copy.form.fullNamePlaceholder[lang]}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0B] border border-zinc-800 rounded-lg text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-medium text-zinc-300 mb-2"
                    >
                      {copy.form.companyName[lang]}
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder={copy.form.companyPlaceholder[lang]}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0B] border border-zinc-800 rounded-lg text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium text-zinc-300 mb-2"
                    >
                      {copy.form.phone[lang]} *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+996 998 154 550"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0B] border border-zinc-800 rounded-lg text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#C5A059] font-mono tabular-nums"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-product"
                      className="block text-xs font-medium text-zinc-300 mb-2"
                    >
                      {copy.form.productType[lang]}
                    </label>
                    <select
                      id="contact-product"
                      value={productType}
                      onChange={(e) => setProductType(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0B] border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-[#C5A059]"
                    >
                      {productOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-quantity"
                    className="block text-xs font-medium text-zinc-300 mb-2"
                  >
                    {copy.form.orderQuantity[lang]} *
                  </label>
                  <input
                    id="contact-quantity"
                    type="text"
                    value={orderQuantity}
                    onChange={(e) => setOrderQuantity(e.target.value)}
                    placeholder={copy.form.quantityPlaceholder[lang]}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0B] border border-zinc-800 rounded-lg text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-zinc-300 mb-2"
                  >
                    {copy.form.message[lang]}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={copy.form.messagePlaceholder[lang]}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0B] border border-zinc-800 rounded-lg text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#C5A059] resize-none"
                  />
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="p-3.5 text-sm text-red-300 bg-red-950/50 border border-red-900 rounded-lg"
                  >
                    {formError}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-zinc-950 bg-[#C5A059] hover:bg-[#D4B06A] rounded-lg transition-colors whitespace-nowrap"
                >
                  <Send className="w-4 h-4" />
                  <span>{copy.form.submit[lang]}</span>
                </button>
              </form>
            ) : (
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-zinc-800">
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {copy.form.confirmedTitle[lang]}
                    </h3>
                    <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed">
                      {copy.form.confirmedDesc[lang]}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmittedSummary(null)}
                    className="text-xs font-medium text-zinc-400 hover:text-white whitespace-nowrap shrink-0"
                  >
                    {copy.form.editBtn[lang]}
                  </button>
                </div>

                <pre className="p-4 bg-[#0A0A0B] border border-zinc-800 rounded-lg text-sm text-zinc-200 font-sans whitespace-pre-wrap leading-relaxed">
                  {submittedSummary}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-zinc-950 bg-[#C5A059] hover:bg-[#D4B06A] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{copy.form.sendWhatsappBtn[lang]}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-zinc-200 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#C5A059]" />
                        <span>{copy.form.copiedBtn[lang]}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>{copy.form.copyBtn[lang]}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
