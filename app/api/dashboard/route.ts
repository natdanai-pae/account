import { NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function GET(request: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    const { searchParams } = new URL(request.url);
    const companyId = searchParams.get('company_id');

    // Get current user
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Base query with company filter if provided
    const companyFilter = companyId ? { company_id: companyId } : {};
    const userFilter = { user_id: user.id, ...companyFilter };

    // Fetch total revenue from invoices
    const { data: invoices, error: invoicesError } = await supabase
      .from('invoices')
      .select('amount, status, created_at')
      .eq('user_id', user.id)
      .gte('created_at', new Date(new Date().setMonth(new Date().getMonth() - 6)).toISOString());

    const totalRevenue = invoices?.reduce((sum, inv) => 
      inv.status === 'paid' ? sum + (inv.amount || 0) : sum, 0
    ) || 0;

    // Fetch total expenses from bills
    const { data: bills, error: billsError } = await supabase
      .from('bills')
      .select('amount, status, created_at')
      .eq('user_id', user.id)
      .gte('created_at', new Date(new Date().setMonth(new Date().getMonth() - 6)).toISOString());

    const totalExpenses = bills?.reduce((sum, bill) => 
      bill.status === 'paid' ? sum + (bill.amount || 0) : sum, 0
    ) || 0;

    // Pending invoices count
    const { count: pendingInvoicesCount, error: pendingInvoicesError } = await supabase
      .from('invoices')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .eq('status', 'pending');

    // Pending bills count
    const { count: pendingBillsCount, error: pendingBillsError } = await supabase
      .from('bills')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .eq('status', 'pending');

    // Fetch recent transactions (last 10)
    const { data: recentTransactions, error: transactionsError } = await supabase
      .from('transactions')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(10);

    // Calculate revenue trend (last 6 months)
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      months.push({
        month: date.toLocaleString('th-TH', { month: 'short' }),
        year: date.getFullYear(),
        monthIndex: date.getMonth()
      });
    }

    const revenueTrend = months.map(month => {
      const monthInvoices = invoices?.filter(inv => {
        const invDate = new Date(inv.created_at);
        return invDate.getMonth() === month.monthIndex && 
               invDate.getFullYear() === month.year &&
               inv.status === 'paid';
      }) || [];
      return {
        month: month.month,
        revenue: monthInvoices.reduce((sum, inv) => sum + (inv.amount || 0), 0)
      };
    });

    const expenseTrend = months.map(month => {
      const monthBills = bills?.filter(bill => {
        const billDate = new Date(bill.created_at);
        return billDate.getMonth() === month.monthIndex && 
               billDate.getFullYear() === month.year &&
               bill.status === 'paid';
      }) || [];
      return {
        month: month.month,
        expense: monthBills.reduce((sum, bill) => sum + (bill.amount || 0), 0)
      };
    });

    // Calculate income breakdown
    const incomeBreakdown = [
      { name: 'รายรับจากใบแจ้งหนี้', value: totalRevenue, color: '#10b981' },
      { name: 'รายจ่ายจากบิล', value: totalExpenses, color: '#ef4444' }
    ];

    return NextResponse.json({
      totalRevenue,
      totalExpenses,
      netProfit: totalRevenue - totalExpenses,
      pendingInvoicesCount: pendingInvoicesCount || 0,
      pendingBillsCount: pendingBillsCount || 0,
      recentTransactions: recentTransactions || [],
      revenueTrend,
      expenseTrend,
      incomeBreakdown
    });

  } catch (error) {
    console.error('Dashboard API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch dashboard data' },
      { status: 500 }
    );
  }
}
