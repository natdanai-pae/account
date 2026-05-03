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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
  Plus,
  Search,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  Loader2,
} from "lucide-react";

interface Company {
  id: string;
  name: string;
  tax_id: string;
  address: string | null;
  phone: string | null;
  email: string | null;
  status: "active" | "inactive";
  created_at: string;
  updated_at: string;
}

interface PaginationInfo {
  page: number;
  limit: number;
  totalPages: number;
  total: number;
}

interface CompaniesResponse {
  data: Company[];
  pagination: PaginationInfo;
  error?: string;
}

export default function CompaniesPage() {
  const router = useRouter();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [companyToDelete, setCompanyToDelete] = useState<Company | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Filters and pagination
  const [searchName, setSearchName] = useState("");
  const [searchTaxId, setSearchTaxId] = useState("");
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [pagination, setPagination] = useState<PaginationInfo>({
    page: 1,
    limit: 10,
    totalPages: 0,
    total: 0,
  });

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
      });

      if (searchName) params.append("name", searchName);
      if (searchTaxId) params.append("tax_id", searchTaxId);
      if (statusFilter) params.append("status", statusFilter);

      const response = await fetch(`/api/companies?${params.toString()}`);
      const data: CompaniesResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "ไม่สามารถดึงข้อมูลบริษัทได้");
      }

      setCompanies(data.data);
      setPagination(data.pagination);
    } catch (error) {
      console.error("Fetch companies error:", error);
      toast.error("เกิดข้อผิดพลาด", {
        description: "ไม่สามารถดึงข้อมูลบริษัทได้",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, [page, statusFilter]);

  const handleSearch = () => {
    setPage(1);
    fetchCompanies();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleDelete = async () => {
    if (!companyToDelete) return;

    try {
      setDeleting(true);
      const response = await fetch(`/api/companies/${companyToDelete.id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "ไม่สามารถลบบริษัทได้");
      }

      toast.success("ลบบริษัทสำเร็จ", {
        description: `ลบข้อมูลบริษัท "${companyToDelete.name}" เรียบร้อยแล้ว`,
      });

      setDeleteDialogOpen(false);
      setCompanyToDelete(null);
      fetchCompanies();
    } catch (error) {
      console.error("Delete company error:", error);
      toast.error("เกิดข้อผิดพลาด", {
        description: error instanceof Error ? error.message : "ไม่สามารถลบบริษัทได้",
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

  const totalPages = pagination.totalPages;
  const canPreviousPage = page > 1;
  const canNextPage = page < totalPages;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">บริษัท</h1>
          <p className="text-muted-foreground">จัดการข้อมูลบริษัทของคุณ</p>
        </div>
        <Button onClick={() => router.push("/companies/new")}>
          <Plus className="mr-2 h-4 w-4" />
          เพิ่มบริษัท
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>รายการบริษัท</CardTitle>
          <CardDescription>จัดการข้อมูลบริษัทและตั้งค่าต่างๆ</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 space-y-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
              <div className="space-y-2">
                <Label htmlFor="searchName">ค้นหาชื่อบริษัท</Label>
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="searchName"
                    placeholder="ค้นหาชื่อบริษัท..."
                    className="pl-9"
                    value={searchName}
                    onChange={(e) => setSearchName(e.target.value)}
                    onKeyPress={handleKeyPress}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="searchTaxId">ค้นหาเลขประจำตัวผู้เสียภาษี</Label>
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="searchTaxId"
                    placeholder="ค้นหาเลขประจำตัวผู้เสียภาษี..."
                    className="pl-9"
                    value={searchTaxId}
                    onChange={(e) => setSearchTaxId(e.target.value)}
                    onKeyPress={handleKeyPress}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="statusFilter">สถานะ</Label>
                <Select
                  value={statusFilter || ""}
                  onValueChange={(value) => {
                    setStatusFilter(value || null);
                    setPage(1);
                  }}
                >
                  <SelectTrigger id="statusFilter">
                    <SelectValue placeholder="ทั้งหมด" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">ทั้งหมด</SelectItem>
                    <SelectItem value="active">ใช้งานอยู่</SelectItem>
                    <SelectItem value="inactive">ไม่ใช้งาน</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>&nbsp;</Label>
                <Button onClick={handleSearch} className="w-full">
                  <Search className="mr-2 h-4 w-4" />
                  ค้นหา
                </Button>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="space-y-4">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
            </div>
          ) : companies.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <p className="text-muted-foreground">
                {searchName || searchTaxId || statusFilter
                  ? "ไม่พบข้อมูลบริษัทที่ค้นหา"
                  : "ยังไม่มีข้อมูลบริษัท"}
              </p>
              {!searchName && !searchTaxId && !statusFilter && (
                <Button
                  onClick={() => router.push("/companies/new")}
                  className="mt-4"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  เพิ่มบริษัทแรกของคุณ
                </Button>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ชื่อบริษัท</TableHead>
                    <TableHead>เลขประจำตัวผู้เสียภาษี</TableHead>
                    <TableHead>ที่อยู่</TableHead>
                    <TableHead>เบอร์โทรศัพท์</TableHead>
                    <TableHead>สถานะ</TableHead>
                    <TableHead className="w-[70px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {companies.map((company) => (
                    <TableRow key={company.id}>
                      <TableCell className="font-medium">{company.name}</TableCell>
                      <TableCell>{company.tax_id}</TableCell>
                      <TableCell className="max-w-[200px] truncate">
                        {company.address || "-"}
                      </TableCell>
                      <TableCell>{company.phone || "-"}</TableCell>
                      <TableCell>{getStatusBadge(company.status)}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            render={
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-4 w-4" />
                                <span className="sr-only">เมนู</span>
                              </Button>
                            }
                          />
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={() => router.push(`/companies/${company.id}`)}
                            >
                              <Eye className="mr-2 h-4 w-4" />
                              ดูรายละเอียด
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() =>
                                router.push(`/companies/${company.id}/edit`)
                              }
                            >
                              <Edit className="mr-2 h-4 w-4" />
                              แก้ไข
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-destructive"
                              onClick={() => {
                                setCompanyToDelete(company);
                                setDeleteDialogOpen(true);
                              }}
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              ลบ
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {totalPages > 1 && (
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    แสดง {((page - 1) * limit) + 1} ถึง{" "}
                    {Math.min(page * limit, pagination.total)} จากทั้งหมด{" "}
                    {pagination.total} รายการ
                  </p>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setPage(page - 1)}
                      disabled={!canPreviousPage}
                    >
                      ก่อนหน้า
                    </Button>
                    <div className="text-sm">
                      หน้า {page} จาก {totalPages}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setPage(page + 1)}
                      disabled={!canNextPage}
                    >
                      ถัดไป
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>ยืนยันการลบบริษัท</DialogTitle>
            <DialogDescription>
              คุณต้องการลบข้อมูลบริษัท "{companyToDelete?.name}" ใช่หรือไม่?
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
