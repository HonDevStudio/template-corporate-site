"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Loader2, CheckCircle2 } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { INQUIRY_TYPES, type ContactFormData, type InquiryType } from "@/types/contact";
import { cn } from "@/lib/utils";

const INITIAL_FORM: ContactFormData = {
  name: "",
  email: "",
  phone: "",
  inquiryType: "",
  message: "",
  consentGiven: false,
};

export function ContactSection() {
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      const inquiryType = (e as CustomEvent<InquiryType>).detail;
      setForm((prev) => ({ ...prev, inquiryType }));
    };
    window.addEventListener("set-inquiry-type", handler);
    return () => window.removeEventListener("set-inquiry-type", handler);
  }, []);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ContactFormData, string>> = {};
    if (!form.name.trim()) newErrors.name = "お名前を入力してください";
    if (!form.email.trim()) {
      newErrors.email = "メールアドレスを入力してください";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "正しいメールアドレスを入力してください";
    }
    if (!form.inquiryType) newErrors.inquiryType = "お問い合わせ種別を選択してください";
    if (!form.message.trim()) {
      newErrors.message = "お問い合わせ内容を入力してください";
    } else if (form.message.length < 10) {
      newErrors.message = "10文字以上で入力してください";
    }
    if (!form.consentGiven) newErrors.consentGiven = "個人情報の取り扱いに同意してください";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("送信に失敗しました");
      setIsSubmitted(true);
      toast.success("お問い合わせを受け付けました", {
        description: "担当者より1営業日以内にご連絡いたします。",
      });
    } catch {
      toast.error("送信に失敗しました", {
        description: "時間をおいて再度お試しください。",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (field: keyof ContactFormData) =>
    cn(
      "w-full px-4 py-3 rounded-lg border text-sm text-zinc-950 bg-white placeholder-zinc-400 transition-colors outline-none focus:ring-2",
      errors[field]
        ? "border-red-400 focus:border-red-400 focus:ring-red-200/30"
        : "border-zinc-200 focus:border-zinc-700 focus:ring-zinc-200/30"
    );

  if (isSubmitted) {
    return (
      <section id="contact" className="section-padding bg-white">
        <div className="container-wide">
          <div className="max-w-xl mx-auto text-center py-16">
            <CheckCircle2 size={64} className="text-zinc-400 mx-auto mb-6" strokeWidth={1.5} />
            <h2 className="font-display text-2xl font-bold text-zinc-950 mb-4">
              お問い合わせを受け付けました
            </h2>
            <p className="text-zinc-500 leading-relaxed mb-8">
              担当者より1営業日以内にご連絡いたします。<br />
              しばらくお待ちください。
            </p>
            <button
              onClick={() => { setForm(INITIAL_FORM); setIsSubmitted(false); setErrors({}); }}
              className="px-6 py-3 bg-zinc-950 hover:bg-zinc-800 text-white rounded-lg text-sm font-medium transition-colors"
            >
              別のお問い合わせをする
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container-wide">
        <FadeIn>
          <div className="text-center mb-14">
            <div className="section-divider mx-auto" />
            <h2 className="section-title">お問い合わせ</h2>
            <p className="section-subtitle">Contact Us</p>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="max-w-2xl mx-auto">
            <div className="bg-zinc-50 rounded-2xl p-6 sm:p-10 border border-zinc-100">
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-zinc-900 mb-1.5">
                    お名前 <span className="text-red-500 ml-0.5">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="山田 太郎"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputClass("name")}
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-zinc-900 mb-1.5">
                    メールアドレス <span className="text-red-500 ml-0.5">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="example@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputClass("email")}
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-zinc-900 mb-1.5">
                    電話番号{" "}
                    <span className="text-zinc-400 ml-0.5 text-xs font-normal">（任意）</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="03-0000-0000"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className={inputClass("phone")}
                  />
                </div>

                {/* Inquiry Type */}
                <div>
                  <label className="block text-sm font-medium text-zinc-900 mb-1.5">
                    お問い合わせ種別 <span className="text-red-500 ml-0.5">*</span>
                  </label>
                  <select
                    value={form.inquiryType}
                    onChange={(e) =>
                      setForm({ ...form, inquiryType: e.target.value as ContactFormData["inquiryType"] })
                    }
                    className={cn(inputClass("inquiryType"), "cursor-pointer")}
                  >
                    <option value="">選択してください</option>
                    {INQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                  {errors.inquiryType && (
                    <p className="mt-1 text-xs text-red-500">{errors.inquiryType}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-zinc-900 mb-1.5">
                    お問い合わせ内容 <span className="text-red-500 ml-0.5">*</span>
                  </label>
                  <textarea
                    rows={5}
                    placeholder="ご相談内容をご記入ください（10文字以上）"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={cn(inputClass("message"), "resize-none")}
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
                </div>

                {/* Consent */}
                <div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.consentGiven}
                      onChange={(e) => setForm({ ...form, consentGiven: e.target.checked })}
                      className="mt-0.5 w-4 h-4 accent-zinc-800"
                    />
                    <span className="text-sm text-zinc-600 leading-relaxed">
                      個人情報の取り扱いについて同意します。
                      お預かりした情報は本件の対応のみに使用します。
                    </span>
                  </label>
                  {errors.consentGiven && (
                    <p className="mt-1 text-xs text-red-500">{errors.consentGiven}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-zinc-950 hover:bg-zinc-800 disabled:bg-zinc-300 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 text-sm"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      送信中...
                    </>
                  ) : (
                    "送信する"
                  )}
                </button>
              </form>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
