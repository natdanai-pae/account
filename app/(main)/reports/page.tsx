import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">รายงาน</h1>
        <p className="text-muted-foreground">ดูรายงานและวิเคราะห์ข้อมูล</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>รายงาน</CardTitle>
          <CardDescription>ดูรายงานและสถิติต่างๆ</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">ยังไม่มีรายงาน</p>
        </CardContent>
      </Card>
    </div>
  );
}
