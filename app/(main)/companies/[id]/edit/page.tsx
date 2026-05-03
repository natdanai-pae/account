"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { CompanyForm } from "@/components/companies/company-form";
import type { CompanyFormValues } from "@/lib/validations/company";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft } from "lucide-react";

interface Company {
  id: string;
  name: string;
  tax_id: string;
  address: string | null;
  phone: string | null;
  email: string | null;
  status: "active" | "inactive";
  created_at: string;
  updated_at: string;
}

interface CompanyResponse {
  data: Company;
  error?: string;
}

export default function CompanyEditPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [company, setCompany] = useState<Company | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchCompany = async (id: string) => {
    try {
      setLoading(true);
      const response = await fetch(`/api/companies/${id}`);
      const data: CompanyResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "ไม่พบข้อมูลบริษัท");
      }

      setCompany(data.data);
    } catch (error) {
      console.error("Fetch company error:", error);
      toast.error("เกิดข้อผิดพลาด", {
        description: "ไม่สามารถดึงข้อมูลบริษัทได้",
      });
      router.push("/companies");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const init = async () => {
      const resolvedParams = await params;
      fetchCompany(resolvedParams.id);
    };
    init();
  }, [params]);

  const handleSubmit = async (data: CompanyFormValues) => {
    if (!company) return;

    try {
      const response = await fetch(`/api/companies/${company.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "ไม่สามารถอัปเดตบริษัทได้");
      }

      toast.success("แก้ไขบริษัทสำเร็จ", {
        description: `แก้ไขข้อมูลบริษัท "${data.name}" เรียบร้อยแล้ว`,
      });

      router.push(`/companies/${company.id}`);
    } catch (error) {
      console.error("Update company error:", error);
      throw error;
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="mb-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          กลับ
        </Button>
        <div className="space-y-6 max-w-2xl">
          <div className="space-y-2">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-4 w-1/2" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </div>
          <div className="space-y-2">
            <Skeleton className="h-10 w-full" />
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Skeleton className="h-10 w-full" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-10 w-full" />
            </div>
          </div>
          <div className="space-y-2">
            <Skeleton className="h-10 w-full" />
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-10 w-24" />
          </div>
        </div>
      </div>
    );
  }

  if (!company) {
    return (
      <div className="space-y-6">
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="mb-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          กลับ
        </Button>
        <div className="max-w-2xl">
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-muted-foreground">ไม่พบข้อมูลบริษัท</p>
          </div>
        </div>
      </div>
    );
  }

  const initialData: Partial<CompanyFormValues> = {
    name: company.name,
    taxId: company.tax_id,
    address: company.address || "",
    phone: company.phone || "",
    email: company.email || "",
    status: company.status,
  };

  return (
    <div className="space-y-6">
      <Button
        variant="ghost"
        onClick={() => router.push(`/companies/${company.id}`)}
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        กลับ
      </Button>

      <div>
        <h1 className="text-3xl font-bold tracking-tight">แก้ไขบริษัท</h1>
        <p className="text-muted-foreground">แก้ไขข้อมูลบริษัท: {company.name}</p>
      </div>

      <div className="max-w-2xl">
        <CompanyForm
          initialData={initialData}
          isEdit={true}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}
