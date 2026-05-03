"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { format } from "date-fns";
import { th } from "date-fns/locale";

interface Transaction {
  id: string;
  type: string;
  description: string;
  amount: number;
  status: string;
  created_at: string;
}

interface TransactionsTableProps {
  transactions: Transaction[];
  onView?: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const statusColors: Record<string, string> = {
  completed: "bg-green-500",
  pending: "bg-yellow-500",
  cancelled: "bg-red-500",
  paid: "bg-green-500",
  unpaid: "bg-red-500",
  draft: "bg-gray-500",
};

const statusLabels: Record<string, string> = {
  completed: "เสร็จสมบูรณ์",
  pending: "รอดำเนินการ",
  cancelled: "ยกเลิก",
  paid: "ชำระแล้ว",
  unpaid: "ยังไม่ชำระ",
  draft: "ฉบับร่าง",
};

const typeLabels: Record<string, string> = {
  invoice: "ใบแจ้งหนี้",
  bill: "บิล",
  payment: "การชำระเงิน",
  refund: "การคืนเงิน",
};

export function TransactionsTable({
  transactions,
  onView,
  onEdit,
  onDelete,
}: TransactionsTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>ธุรกรรมล่าสุด</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>วันที่</TableHead>
              <TableHead>ประเภท</TableHead>
              <TableHead>รายละเอียด</TableHead>
              <TableHead>จำนวนเงิน</TableHead>
              <TableHead>สถานะ</TableHead>
              <TableHead className="text-right">จัดการ</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground">
                  ไม่พบข้อมูลธุรกรรม
                </TableCell>
              </TableRow>
            ) : (
              transactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell>
                    {format(new Date(transaction.created_at), "dd MMM yyyy", {
                      locale: th,
                    })}
                  </TableCell>
                  <TableCell>{typeLabels[transaction.type] || transaction.type}</TableCell>
                  <TableCell className="font-medium">{transaction.description}</TableCell>
                  <TableCell>
                    {transaction.amount.toLocaleString()} ฿
                  </TableCell>
                  <TableCell>
                    <Badge className={statusColors[transaction.status] || "bg-gray-500"}>
                      {statusLabels[transaction.status] || transaction.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        {onView && (
                          <DropdownMenuItem onClick={() => onView(transaction.id)}>
                            <Eye className="mr-2 h-4 w-4" />
                            ดูรายละเอียด
                          </DropdownMenuItem>
                        )}
                        {onEdit && (
                          <DropdownMenuItem onClick={() => onEdit(transaction.id)}>
                            แก้ไข
                          </DropdownMenuItem>
                        )}
                        {onDelete && (
                          <DropdownMenuItem
                            onClick={() => onDelete(transaction.id)}
                            className="text-red-600"
                          >
                            ลบ
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
