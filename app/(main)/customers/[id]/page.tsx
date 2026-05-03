"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowLeft,
  Edit,
  Trash2,
  User,
  Hash,
  MapPin,
  Phone,
  Mail,
  Wallet,
  Building2,
  Loader2,
} from "lucide-react";

interface Customer {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  tax_id: string | null;
  credit_limit: number;
  balance: number;
  status: "active" | "inactive";
  company_id: string | null;
  company_name?: string | null;
  created_at: string;
  updated_at: string;
}

interface CustomerResponse {
  data: Customer;
  error?: string;
}

export default function CustomerViewPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const fetchCustomer = async (id: string) => {
    try {
      setLoading(true);
      const response = await fetch(`/api/customers/${id}`);
      const data: CustomerResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "ไม่พบข้อมูลลูกค้า");
      }

      setCustomer(data.data);
    } catch (error) {
      console.error("Fetch customer error:", error);
      toast.error("เกิดข้อผิดพลาด", {
        description: "ไม่สามารถดึงข้อมูลลูกค้าได้",
      });
      router.push("/customers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const init = async () => {
      const resolvedParams = await params;
      fetchCustomer(resolvedParams.id);
    };
    init();
  }, [params]);

  const handleDelete = async () => {
    if (!customer) return;

    try {
      setDeleting(true);
      const response = await fetch(`/api/customers/${customer.id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "ไม่สามารถลบลูกค้าได้");
      }

      toast.success("ลบลูกค้าสำเร็จ", {
        description: `ลบข้อมูลลูกค้า "${customer.name}" เรียบร้อยแล้ว`,
      });

      setDeleteDialogOpen(false);
      router.push("/customers");
    } catch (error) {
      console.error("Delete customer error:", error);
      toast.error("เกิดข้อผิดพลาด", {
        description: error instanceof Error ? error.message : "ไม่สามารถลบลูกค้าได้",
      });
    } finally {
      setDeleting(false);
    }
  };

  const getStatusBadge = (status: string) => {
    return status === "active" ? (
      <Badge className="bg-green-100 text-green-700 hover:bg-green-200">
        ใช้งานอยู่
      </Badge>
    ) : (
      <Badge variant="secondary">ไม่ใช้งาน</Badge>
    );
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("th-TH", {
      style: "currency",
      currency: "THB",
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="mb-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          กลับ
        </Button>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </div>
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-4 w-1/3" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-4/6" />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="space-y-6">
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="mb-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          กลับ
        </Button>
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground">ไม่พบข้อมูลลูกค้า</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          onClick={() => router.back()}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          กลับ
        </Button>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => router.push(`/customers/${customer.id}/edit`)}
          >
            <Edit className="mr-2 h-4 w-4" />
            แก้ไข
          </Button>
          <Button
            variant="destructive"
            onClick={() => setDeleteDialogOpen(true)}
          >
            <Trash2 className="mr-2 h-4 w-4" />
            ลบ
          </Button>
        </div>
      </div>

      <div>
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-3xl font-bold tracking-tight">{customer.name}</h1>
          {getStatusBadge(customer.status)}
        </div>
        {customer.tax_id && (
          <p className="text-muted-foreground">
            เลขประจำตัวผู้เสียภาษี: {customer.tax_id}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              ข้อมูลลูกค้า
            </CardTitle>
            <CardDescription>รายละเอียดข้อมูลลูกค้า</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <User className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium">ชื่อลูกค้า</p>
                <p className="text-sm text-muted-foreground">{customer.name}</p>
              </div>
            </div>

            {customer.tax_id && (
              <div className="flex items-start gap-3">
                <Hash className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm font-medium">เลขประจำตัวผู้เสียภาษี</p>
                  <p className="text-sm text-muted-foreground">{customer.tax_id}</p>
                </div>
              </div>
            )}

            {customer.company_name && (
              <div className="flex items-start gap-3">
                <Building2 className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm font-medium">บริษัท</p>
                  <Button
                    variant="link"
                    className="h-auto p-0 text-left"
                    onClick={() => router.push(`/companies/${customer.company_id}`)}
                  >
                    {customer.company_name}
                  </Button>
                </div>
              </div>
            )}

            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium">ที่อยู่</p>
                <p className="text-sm text-muted-foreground">
                  {customer.address || "-"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              ข้อมูลติดต่อ
            </CardTitle>
            <CardDescription>ช่องทางการติดต่อลูกค้า</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium">เบอร์โทรศัพท์</p>
                <p className="text-sm text-muted-foreground">{customer.phone || "-"}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium">อีเมล</p>
                <p className="text-sm text-muted-foreground">{customer.email || "-"}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <User className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium">สถานะ</p>
                <p className="text-sm">{getStatusBadge(customer.status)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wallet className="h-5 w-5" />
            ข้อมูลทางการเงิน
          </CardTitle>
          <CardDescription>วงเงินเครดิตและยอดเงินคงเหลือ</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <p className="text-sm font-medium">วงเงินเครดิต</p>
              <p className="text-2xl font-bold">{formatCurrency(customer.credit_limit)}</p>
            </div>
            <div>
              <p className="text-sm font-medium">ยอดเงินคงเหลือ</p>
              <p className="text-2xl font-bold">{formatCurrency(customer.balance)}</p>
              <p className="text-xs text-muted-foreground mt-1">
                * คำนวณอัตโนมัติจากใบแจ้งหนี้และการชำระเงิน
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>ข้อมูลเพิ่มเติม</CardTitle>
          <CardDescription>ข้อมูลเกี่ยวกับการสร้างและแก้ไข</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <p className="text-sm font-medium">สร้างเมื่อ</p>
              <p className="text-sm text-muted-foreground">
                {new Date(customer.created_at).toLocaleString("th-TH")}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium">อัปเดตล่าสุด</p>
              <p className="text-sm text-muted-foreground">
                {new Date(customer.updated_at).toLocaleString("th-TH")}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>ยืนยันการลบลูกค้า</DialogTitle>
            <DialogDescription>
              คุณต้องการลบข้อมูลลูกค้า "{customer.name}" ใช่หรือไม่?
              การกระทำนี้ไม่สามารถย้อนกลับได้
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteDialogOpen(false)}
              disabled={deleting}
            >
              ยกเลิก
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  กำลังลบ...
                </>
              ) : (
                "ลบ"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
