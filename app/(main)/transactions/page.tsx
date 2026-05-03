import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function TransactionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">ธุรกรรม</h1>
        <p className="text-muted-foreground">ดูประวัติธุรกรรมทั้งหมด</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>ประวัติธุรกรรม</CardTitle>
          <CardDescription>ดูและจัดการธุรกรรมทั้งหมด</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">ยังไม่มีธุรกรรม</p>
        </CardContent>
      </Card>
    </div>
  );
}
