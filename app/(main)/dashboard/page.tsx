"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatsCard } from "@/components/dashboard/stats-card";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { IncomeBreakdownChart } from "@/components/dashboard/income-breakdown-chart";
import { TransactionsTable } from "@/components/dashboard/transactions-table";
import { DollarSign, TrendingUp, TrendingDown, FileText } from "lucide-react";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";

interface DashboardData {
  totalRevenue: number;
  totalExpenses: number;
  netProfit: number;
  pendingInvoicesCount: number;
  pendingBillsCount: number;
  recentTransactions: Array<{
    id: string;
    type: string;
    description: string;
    amount: number;
    status: string;
    created_at: string;
  }>;
  revenueTrend: Array<{ month: string; revenue: number }>;
  expenseTrend: Array<{ month: string; expense: number }>;
  incomeBreakdown: Array<{
    name: string;
    value: number;
    color: string;
  }>;
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/dashboard");
      
      if (!response.ok) {
        throw new Error("Failed to fetch dashboard data");
      }

      const dashboardData = await response.json();
      setData(dashboardData);
      setError(null);
    } catch (err) {
      setError("เกิดข้อผิดพลาดในการโหลดข้อมูล");
      toast.error("เกิดข้อผิดพลาดในการโหลดข้อมูล");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleViewTransaction = (id: string) => {
    toast.info(`ดูรายละเอียดธุรกรรม: ${id}`);
  };

  const handleEditTransaction = (id: string) => {
    toast.info(`แก้ไขธุรกรรม: ${id}`);
  };

  const handleDeleteTransaction = (id: string) => {
    toast.info(`ลบธุรกรรม: ${id}`);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">แดชบอร์ด</h1>
          <p className="text-muted-foreground">ภาพรวมของระบบบัญชี</p>
        </div>

        {/* Loading Skeletons */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <Skeleton className="h-4 w-[100px]" />
                <Skeleton className="h-4 w-4" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-[150px] mb-2" />
                <Skeleton className="h-3 w-[120px]" />
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-[200px]" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-[300px] w-full" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-[200px]" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-[300px] w-full" />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-[200px]" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-[300px] w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">แดชบอร์ด</h1>
          <p className="text-muted-foreground">ภาพรวมของระบบบัญชี</p>
        </div>
        <Card>
          <CardContent className="flex items-center justify-center py-12">
            <div className="text-center">
              <p className="text-red-600 mb-4">{error}</p>
              <button
                onClick={fetchDashboardData}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
              >
                ลองใหม่
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">แดชบอร์ด</h1>
        <p className="text-muted-foreground">ภาพรวมของระบบบัญชี</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="รายรับรวม"
          value={`฿${data.totalRevenue.toLocaleString()}`}
          description="รายรับจากใบแจ้งหนี้ทั้งหมด"
          icon={DollarSign}
          trend={{
            value: data.revenueTrend.length > 1 
              ? `${((data.revenueTrend[data.revenueTrend.length - 1].revenue - data.revenueTrend[data.revenueTrend.length - 2].revenue) / data.revenueTrend[data.revenueTrend.length - 2].revenue * 100).toFixed(1)}%`
              : "0%",
            positive: data.revenueTrend.length > 1 
              ? data.revenueTrend[data.revenueTrend.length - 1].revenue >= data.revenueTrend[data.revenueTrend.length - 2].revenue
              : true
          }}
        />
        <StatsCard
          title="รายจ่ายรวม"
          value={`฿${data.totalExpenses.toLocaleString()}`}
          description="รายจ่ายจากบิลทั้งหมด"
          icon={TrendingDown}
          trend={{
            value: data.expenseTrend.length > 1 
              ? `${((data.expenseTrend[data.expenseTrend.length - 1].expense - data.expenseTrend[data.expenseTrend.length - 2].expense) / data.expenseTrend[data.expenseTrend.length - 2].expense * 100).toFixed(1)}%`
              : "0%",
            positive: data.expenseTrend.length > 1 
              ? data.expenseTrend[data.expenseTrend.length - 1].expense <= data.expenseTrend[data.expenseTrend.length - 2].expense
              : true
          }}
        />
        <StatsCard
          title="กำไรสุทธิ"
          value={`฿${data.netProfit.toLocaleString()}`}
          description="รายรับหักรายจ่าย"
          icon={TrendingUp}
          trend={{
            value: data.netProfit >= 0 ? "+ขาดทุน" : "กำไร",
            positive: data.netProfit >= 0
          }}
        />
        <StatsCard
          title="รอดำเนินการ"
          value={`${data.pendingInvoicesCount + data.pendingBillsCount}`}
          description={`${data.pendingInvoicesCount} ใบแจ้งหนี้, ${data.pendingBillsCount} บิล`}
          icon={FileText}
        />
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <RevenueChart
          revenueTrend={data.revenueTrend}
          expenseTrend={data.expenseTrend}
        />
        <IncomeBreakdownChart data={data.incomeBreakdown} />
      </div>

      {/* Recent Transactions */}
      <TransactionsTable
        transactions={data.recentTransactions}
        onView={handleViewTransaction}
        onEdit={handleEditTransaction}
        onDelete={handleDeleteTransaction}
      />
    </div>
  );
}
