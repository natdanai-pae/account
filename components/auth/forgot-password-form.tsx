"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createClient } from "@/lib/supabase/client";
import {
  forgotPasswordSchema,
  type ForgotPasswordFormValues,
} from "@/lib/validations/auth";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";

export function ForgotPasswordForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordFormValues) => {
    try {
      setLoading(true);
      const supabase = createClient();

      const { error } = await supabase.auth.resetPasswordForEmail(data.email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) {
        toast.error("ส่งลิงก์รีเซ็ตรหัสผ่านไม่สำเร็จ", {
          description: error.message,
        });
        return;
      }

      setSuccess(true);
      reset();
      toast.success("ส่งลิงก์รีเซ็ตรหัสผ่านสำเร็จ", {
        description: "กรุณาตรวจสอบอีเมลของคุณ",
      });
    } catch (error) {
      console.error("Forgot password error:", error);
      toast.error("เกิดข้อผิดพลาด", {
        description: "ไม่สามารถส่งลิงก์รีเซ็ตรหัสผ่านได้ กรุณาลองใหม่อีกครั้ง",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">อีเมล</Label>
        <Input
          id="email"
          type="email"
          placeholder="example@email.com"
          {...register("email")}
          disabled={loading || success}
        />
        {errors.email && (
          <p className="text-sm text-destructive">{errors.email.message}</p>
        )}
      </div>

      <Button type="submit" className="w-full" disabled={loading || success}>
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            กำลังส่ง...
          </>
        ) : success ? (
          "ส่งเรียบร้อยแล้ว"
        ) : (
          "ส่งลิงก์รีเซ็ตรหัสผ่าน"
        )}
      </Button>

      <div className="text-center text-sm">
        จำรหัสผ่านของคุณแล้ว?{" "}
        <a href="/login" className="text-primary hover:underline">
          เข้าสู่ระบบ
        </a>
      </div>
    </form>
  );
}
