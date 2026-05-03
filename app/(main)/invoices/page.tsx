import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function InvoicesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">ใบแจ้งหนี้</h1>
        <p className="text-muted-foreground">จัดการใบแจ้งหนี้และการเก็บเงิน</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>รายการใบแจ้งหนี้</CardTitle>
          <CardDescription>จัดการใบแจ้งหนี้ทั้งหมด</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">ยังไม่มีใบแจ้งหนี้</p>
        </CardContent>
      </Card>
    </div>
  );
}
