"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { CompanyForm } from "@/components/companies/company-form";
import type { CompanyFormValues } from "@/lib/validations/company";

export default function NewCompanyPage() {
  const router = useRouter();

  const handleSubmit = async (data: CompanyFormValues) => {
    try {
      const response = await fetch("/api/companies", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "ไม่สามารถสร้างบริษัทได้");
      }

      toast.success("สร้างบริษัทสำเร็จ", {
        description: `สร้างบริษัท "${data.name}" เรียบร้อยแล้ว`,
      });

      router.push("/companies");
    } catch (error) {
      console.error("Create company error:", error);
      throw error;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">เพิ่มบริษัทใหม่</h1>
        <p className="text-muted-foreground">กรอกข้อมูลบริษัทที่คุณต้องการเพิ่ม</p>
      </div>

      <div className="max-w-2xl">
        <CompanyForm onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
