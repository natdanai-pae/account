import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function VendorsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">ผู้ขาย</h1>
        <p className="text-muted-foreground">จัดการข้อมูลผู้ขายของคุณ</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>รายการผู้ขาย</CardTitle>
          <CardDescription>จัดการข้อมูลผู้ขายและประวัติการทำธุรกรรม</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">ยังไม่มีข้อมูลผู้ขาย</p>
        </CardContent>
      </Card>
    </div>
  );
}
