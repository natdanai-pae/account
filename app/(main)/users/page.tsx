import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">ผู้ใช้งาน</h1>
        <p className="text-muted-foreground">จัดการผู้ใช้งานและสิทธิ์การเข้าถึง</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>รายการผู้ใช้งาน</CardTitle>
          <CardDescription>จัดการผู้ใช้งานและบทบาท</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">ยังไม่มีผู้ใช้งาน</p>
        </CardContent>
      </Card>
    </div>
  );
}
