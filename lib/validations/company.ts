import { z } from "zod";

export const companySchema = z.object({
  name: z.string().min(1, "กรุณาระบุชื่อบริษัท"),
  taxId: z
    .string()
    .min(1, "กรุณาระบุเลขประจำตัวผู้เสียภาษี")
    .regex(/^\d{13}$/, "เลขประจำตัวผู้เสียภาษีต้องเป็นตัวเลข 13 หลัก"),
  address: z.string().optional(),
  phone: z
    .string()
    .optional()
    .refine((val) => !val || /^0\d{8,9}$/.test(val), {
      message: "เบอร์โทรศัพท์ต้องเป็นตัวเลข 9-10 หลัก",
    }),
  email: z
    .string()
    .optional()
    .refine((val) => !val || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
      message: "รูปแบบอีเมลไม่ถูกต้อง",
    }),
  status: z.enum(["active", "inactive"]),
});

export type CompanyFormValues = z.infer<typeof companySchema>;
