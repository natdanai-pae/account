import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">ตั้งค่า</h1>
        <p className="text-muted-foreground">จัดการการตั้งค่าของระบบ</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>การตั้งค่า</CardTitle>
          <CardDescription>จัดการการตั้งค่าต่างๆ</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">ยังไม่มีการตั้งค่า</p>
        </CardContent>
      </Card>
    </div>
  );
}
