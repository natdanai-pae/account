"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { CustomerForm } from "@/components/customers/customer-form";
import type { CustomerFormValues } from "@/lib/validations/customer";

export default function NewCustomerPage() {
  const router = useRouter();

  const handleSubmit = async (data: CustomerFormValues) => {
    try {
      const response = await fetch("/api/customers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "ไม่สามารถสร้างลูกค้าได้");
      }

      toast.success("สร้างลูกค้าสำเร็จ", {
        description: `สร้างลูกค้า "${data.name}" เรียบร้อยแล้ว`,
      });

      router.push("/customers");
    } catch (error) {
      console.error("Create customer error:", error);
      throw error;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">เพิ่มลูกค้าใหม่</h1>
        <p className="text-muted-foreground">กรอกข้อมูลลูกค้าที่คุณต้องการเพิ่ม</p>
      </div>

      <div className="max-w-2xl">
        <CustomerForm onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
