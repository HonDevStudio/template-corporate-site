import { NextResponse } from "next/server";
import { z } from "zod";
import { INQUIRY_TYPES } from "@/types/contact";

const contactSchema = z.object({
  name: z.string().min(1, "お名前は必須です").max(50),
  email: z.string().email("正しいメールアドレスを入力してください"),
  phone: z.string().optional(),
  inquiryType: z.enum(INQUIRY_TYPES as unknown as [string, ...string[]]),
  message: z.string().min(10, "10文字以上で入力してください").max(2000),
  consentGiven: z.literal(true, "同意が必要です"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { success: false, errors: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
