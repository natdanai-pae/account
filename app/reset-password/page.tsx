import { Suspense } from "react";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function ResetPasswordContent() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10 p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center space-y-1">
          <CardTitle className="text-2xl font-bold">รีเซ็ตรหัสผ่าน</CardTitle>
          <p className="text-sm text-muted-foreground">
            กรอกรหัสผ่านใหม่ของคุณ
          </p>
        </CardHeader>
        <CardContent>
          <Suspense fallback={<div className="text-center">กำลังโหลด...</div>}>
            <ResetPasswordForm />
          </Suspense>
        </CardContent>
      </Card>
    </div>
  );
}

export default function ResetPasswordPage() {
  return <ResetPasswordContent />;
}
