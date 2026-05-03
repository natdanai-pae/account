import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function BankAccountsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">บัญชีธนาคาร</h1>
        <p className="text-muted-foreground">จัดการบัญชีธนาคารของคุณ</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>รายการบัญชีธนาคาร</CardTitle>
          <CardDescription>จัดการบัญชีธนาคารทั้งหมด</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">ยังไม่มีบัญชีธนาคาร</p>
        </CardContent>
      </Card>
    </div>
  );
}
