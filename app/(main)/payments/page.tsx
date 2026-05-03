import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function PaymentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">การชำระเงิน</h1>
        <p className="text-muted-foreground">จัดการการชำระเงินทั้งหมด</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>รายการการชำระเงิน</CardTitle>
          <CardDescription>ติดตามการชำระเงินทั้งหมด</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">ยังไม่มีการชำระเงิน</p>
        </CardContent>
      </Card>
    </div>
  );
}
