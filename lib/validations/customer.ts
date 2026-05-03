import { z } from "zod";

export const customerSchema = z.object({
  name: z.string().min(1, "กรุณาระบุชื่อลูกค้า"),
  email: z
    .string()
    .optional()
    .refine((val) => !val || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
      message: "รูปแบบอีเมลไม่ถูกต้อง",
    }),
  phone: z
    .string()
    .optional()
    .refine((val) => !val || /^0\d{8,9}$/.test(val), {
      message: "เบอร์โทรศัพท์ต้องเป็นตัวเลข 9-10 หลัก",
    }),
  address: z.string().optional(),
  tax_id: z.string().optional(),
  credit_limit: z
    .number()
    .min(0, "วงเงินเครดิตต้องไม่ต่ำกว่า 0")
    .optional(),
  status: z.enum(["active", "inactive"]),
  company_id: z.string().optional(),
});

export type CustomerFormValues = z.infer<typeof customerSchema>;
