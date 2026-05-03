import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function BillsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">บิล</h1>
        <p className="text-muted-foreground">จัดการบิลจากผู้ขาย</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>รายการบิล</CardTitle>
          <CardDescription>จัดการบิลค่าใช้จ่ายทั้งหมด</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">ยังไม่มีบิล</p>
        </CardContent>
      </Card>
    </div>
  );
}
