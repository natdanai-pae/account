"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { CustomerForm } from "@/components/customers/customer-form";
import type { CustomerFormValues } from "@/lib/validations/customer";

interface Customer {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  tax_id: string | null;
  credit_limit: number;
  balance: number;
  status: "active" | "inactive";
  company_id: string | null;
  created_at: string;
  updated_at: string;
}

interface CustomerResponse {
  data: Customer;
  error?: string;
}

export default function EditCustomerPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchCustomer = async (id: string) => {
    try {
      setLoading(true);
      const response = await fetch(`/api/customers/${id}`);
      const data: CustomerResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "ไม่พบข้อมูลลูกค้า");
      }

      setCustomer(data.data);
    } catch (error) {
      console.error("Fetch customer error:", error);
      toast.error("เกิดข้อผิดพลาด", {
        description: "ไม่สามารถดึงข้อมูลลูกค้าได้",
      });
      router.push("/customers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const init = async () => {
      const resolvedParams = await params;
      fetchCustomer(resolvedParams.id);
    };
    init();
  }, [params]);

  const handleSubmit = async (data: CustomerFormValues) => {
    try {
      const response = await fetch(`/api/customers/${customer!.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "ไม่สามารถแก้ไขลูกค้าได้");
      }

      toast.success("แก้ไขลูกค้าสำเร็จ", {
        description: `แก้ไขข้อมูลลูกค้า "${data.name}" เรียบร้อยแล้ว`,
      });

      router.push(`/customers/${customer!.id}`);
    } catch (error) {
      console.error("Update customer error:", error);
      throw error;
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">แก้ไขลูกค้า</h1>
          <p className="text-muted-foreground">กรอกข้อมูลลูกค้าที่คุณต้องการแก้ไข</p>
        </div>
        <div className="max-w-2xl space-y-6">
          <div className="h-8 w-3/4 animate-pulse bg-muted rounded" />
          <div className="h-8 w-1/2 animate-pulse bg-muted rounded" />
          <div className="h-8 w-full animate-pulse bg-muted rounded" />
          <div className="h-8 w-full animate-pulse bg-muted rounded" />
          <div className="h-8 w-full animate-pulse bg-muted rounded" />
        </div>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">แก้ไขลูกค้า</h1>
          <p className="text-muted-foreground">กรอกข้อมูลลูกค้าที่คุณต้องการแก้ไข</p>
        </div>
        <div className="max-w-2xl">
          <div className="rounded-md border p-8 text-center">
            <p className="text-muted-foreground">ไม่พบข้อมูลลูกค้า</p>
          </div>
        </div>
      </div>
    );
  }

  const initialData: Partial<CustomerFormValues> = {
    name: customer.name,
    email: customer.email || "",
    phone: customer.phone || "",
    address: customer.address || "",
    tax_id: customer.tax_id || "",
    credit_limit: customer.credit_limit,
    status: customer.status,
    company_id: customer.company_id || "",
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">แก้ไขลูกค้า</h1>
        <p className="text-muted-foreground">กรอกข้อมูลลูกค้าที่คุณต้องการแก้ไข</p>
      </div>

      <div className="max-w-2xl">
        <CustomerForm initialData={initialData} balance={customer.balance} isEdit={true} onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
