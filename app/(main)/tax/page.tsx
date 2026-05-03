import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function TaxPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">ภาษี</h1>
        <p className="text-muted-foreground">จัดการภาษีและรายงานภาษี</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>ภาษี</CardTitle>
          <CardDescription>จัดการภาษีและการคำนวณภาษี</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">ยังไม่มีข้อมูลภาษี</p>
        </CardContent>
      </Card>
    </div>
  );
}
