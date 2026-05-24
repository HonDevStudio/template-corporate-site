export const INQUIRY_TYPES = [
  "売却相談",
  "購入相談",
  "賃貸管理",
  "土地活用",
  "コンサルティング",
  "その他",
] as const;

export type InquiryType = (typeof INQUIRY_TYPES)[number];

export type ContactFormData = {
  name: string;
  email: string;
  phone: string;
  inquiryType: InquiryType | "";
  message: string;
  consentGiven: boolean;
};
