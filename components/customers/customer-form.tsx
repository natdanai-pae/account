"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { customerSchema, type CustomerFormValues } from "@/lib/validations/customer";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";

interface Company {
  id: string;
  name: string;
}

interface CustomerFormProps {
  initialData?: Partial<CustomerFormValues>;
  balance?: number;
  isEdit?: boolean;
  onSubmit?: (data: CustomerFormValues) => Promise<void>;
}

export function CustomerForm({ initialData, balance, isEdit = false, onSubmit }: CustomerFormProps) {
  const [loading, setLoading] = useState(false);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loadingCompanies, setLoadingCompanies] = useState(true);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<CustomerFormValues>({
    resolver: zodResolver(customerSchema),
    defaultValues: initialData || {
      name: "",
      email: "",
      phone: "",
      address: "",
      tax_id: "",
      credit_limit: 0,
      status: "active",
      company_id: "",
    },
  });

  const status = watch("status");
  const companyId = watch("company_id");

  // Fetch companies for dropdown
  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        setLoadingCompanies(true);
        const response = await fetch("/api/companies?limit=100");
        const data = await response.json();
        if (response.ok) {
          setCompanies(data.data || []);
        }
      } catch (error) {
        console.error("Fetch companies error:", error);
      } finally {
        setLoadingCompanies(false);
      }
    };

    fetchCompanies();
  }, []);

  const handleFormSubmit = async (data: CustomerFormValues) => {
    try {
      setLoading(true);
      if (onSubmit) {
        await onSubmit(data);
      }
    } catch (error) {
      console.error("Customer form error:", error);
      toast.error("เกิดข้อผิดพลาด", {
        description: "ไม่สามารถบันทึกข้อมูลได้ กรุณาลองใหม่อีกครั้ง",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">ชื่อลูกค้า *</Label>
          <Input
            id="name"
            type="text"
            placeholder="ชื่อลูกค้า"
            {...register("name")}
            disabled={loading}
          />
          {errors.name && (
            <p className="text-sm text-destructive">{errors.name.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="tax_id">เลขประจำตัวผู้เสียภาษี</Label>
          <Input
            id="tax_id"
            type="text"
            placeholder="xxxxxxxxxxx"
            {...register("tax_id")}
            disabled={loading}
            maxLength={13}
          />
          {errors.tax_id && (
            <p className="text-sm text-destructive">{errors.tax_id.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="email">อีเมล</Label>
          <Input
            id="email"
            type="email"
            placeholder="customer@example.com"
            {...register("email")}
            disabled={loading}
          />
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">เบอร์โทรศัพท์</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="0xxxxxxxxx"
            {...register("phone")}
            disabled={loading}
          />
          {errors.phone && (
            <p className="text-sm text-destructive">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">ที่อยู่</Label>
        <Input
          id="address"
          type="text"
          placeholder="123 ถนนสายหลัก แขวงลาดพร้าว เขตลาดพร้าว กรุงเทพฯ 10230"
          {...register("address")}
          disabled={loading}
        />
        {errors.address && (
          <p className="text-sm text-destructive">{errors.address.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="credit_limit">วงเงินเครดิต (บาท)</Label>
          <Input
            id="credit_limit"
            type="number"
            placeholder="0.00"
            {...register("credit_limit", { valueAsNumber: true })}
            disabled={loading}
            min={0}
            step={0.01}
          />
          {errors.credit_limit && (
            <p className="text-sm text-destructive">{errors.credit_limit.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="status">สถานะ</Label>
          <Select
            value={status}
            onValueChange={(value) => setValue("status", value as "active" | "inactive")}
            disabled={loading}
          >
            <SelectTrigger id="status">
              <SelectValue placeholder="เลือกสถานะ" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="active">ใช้งานอยู่</SelectItem>
              <SelectItem value="inactive">ไม่ใช้งาน</SelectItem>
            </SelectContent>
          </Select>
          {errors.status && (
            <p className="text-sm text-destructive">{errors.status.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="company_id">บริษัท (ถ้ามี)</Label>
          <Select
            value={companyId || ""}
            onValueChange={(value) => setValue("company_id", value || "")}
            disabled={loading || loadingCompanies}
          >
            <SelectTrigger id="company_id">
              <SelectValue placeholder="เลือกบริษัท" />
            </SelectTrigger>
            <SelectContent>
              {loadingCompanies ? (
                <SelectItem value="" disabled>กำลังโหลด...</SelectItem>
              ) : companies.length === 0 ? (
                <SelectItem value="" disabled>ไม่พบข้อมูลบริษัท</SelectItem>
              ) : (
                <>
                  <SelectItem value="">ไม่ระบุ</SelectItem>
                  {companies.map((company) => (
                    <SelectItem key={company.id} value={company.id}>
                      {company.name}
                    </SelectItem>
                  ))}
                </>
              )}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Show balance for edit mode (read-only) */}
      {isEdit && balance !== undefined && (
        <div className="rounded-md bg-muted p-4">
          <Label className="text-base">ยอดเงินคงเหลือ</Label>
          <p className="text-2xl font-bold">
            {new Intl.NumberFormat("th-TH", {
              style: "currency",
              currency: "THB",
            }).format(balance)}
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            * คำนวณอัตโนมัติจากใบแจ้งหนี้และการชำระเงิน
          </p>
        </div>
      )}

      <div className="flex items-center gap-3 pt-4">
        <Button type="submit" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              กำลังบันทึก...
            </>
          ) : isEdit ? (
            "บันทึกการแก้ไข"
          ) : (
            "สร้างลูกค้า"
          )}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          disabled={loading}
        >
          ยกเลิก
        </Button>
      </div>
    </form>
  );
}
