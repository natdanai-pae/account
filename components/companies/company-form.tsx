"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { companySchema, type CompanyFormValues } from "@/lib/validations/company";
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

interface CompanyFormProps {
  initialData?: Partial<CompanyFormValues>;
  isEdit?: boolean;
  onSubmit?: (data: CompanyFormValues) => Promise<void>;
}

export function CompanyForm({ initialData, isEdit = false, onSubmit }: CompanyFormProps) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<CompanyFormValues>({
    resolver: zodResolver(companySchema),
    defaultValues: initialData || {
      name: "",
      taxId: "",
      address: "",
      phone: "",
      email: "",
      status: "active",
    },
  });

  const status = watch("status");

  const handleFormSubmit = async (data: CompanyFormValues) => {
    try {
      setLoading(true);
      if (onSubmit) {
        await onSubmit(data);
      }
    } catch (error) {
      console.error("Company form error:", error);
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
          <Label htmlFor="name">ชื่อบริษัท *</Label>
          <Input
            id="name"
            type="text"
            placeholder="บริษัท ตัวอย่าง จำกัด"
            {...register("name")}
            disabled={loading}
          />
          {errors.name && (
            <p className="text-sm text-destructive">{errors.name.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="taxId">เลขประจำตัวผู้เสียภาษี *</Label>
          <Input
            id="taxId"
            type="text"
            placeholder="xxxxxxxxxxx"
            {...register("taxId")}
            disabled={loading}
            maxLength={13}
          />
          {errors.taxId && (
            <p className="text-sm text-destructive">{errors.taxId.message}</p>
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

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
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

        <div className="space-y-2">
          <Label htmlFor="email">อีเมล</Label>
          <Input
            id="email"
            type="email"
            placeholder="company@example.com"
            {...register("email")}
            disabled={loading}
          />
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>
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
            "สร้างบริษัท"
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
