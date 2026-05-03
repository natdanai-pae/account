import { NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createServerSupabaseClient();
    const { id } = await params;

    // Get current user
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      return NextResponse.json(
        { error: 'ไม่ได้รับอนุญาตให้เข้าใช้งาน' },
        { status: 401 }
      );
    }

    // Fetch customer with user ownership check and company name
    const { data: customer, error } = await supabase
      .from('customers')
      .select('*, companies(name)')
      .eq('id', id)
      .eq('user_id', user.id)
      .single();

    if (error) {
      return NextResponse.json(
        { error: 'ไม่พบข้อมูลลูกค้า' },
        { status: 404 }
      );
    }

    // Flatten company name
    const customerWithCompany = {
      ...customer,
      company_name: customer.companies?.name || null
    };

    return NextResponse.json({ data: customerWithCompany });

  } catch (error) {
    console.error('Customer fetch error:', error);
    return NextResponse.json(
      { error: 'เกิดข้อผิดพลาดในการดึงข้อมูลลูกค้า' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createServerSupabaseClient();
    const { id } = await params;
    const body = await request.json();

    // Get current user
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      return NextResponse.json(
        { error: 'ไม่ได้รับอนุญาตให้เข้าใช้งาน' },
        { status: 401 }
      );
    }

    // Check if customer exists and belongs to user
    const { data: existingCustomer, error: fetchError } = await supabase
      .from('customers')
      .select('id')
      .eq('id', id)
      .eq('user_id', user.id)
      .single();

    if (fetchError || !existingCustomer) {
      return NextResponse.json(
        { error: 'ไม่พบข้อมูลลูกค้า' },
        { status: 404 }
      );
    }

    // Validate email format if provided
    if (body.email !== undefined) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (body.email && !emailRegex.test(body.email)) {
        return NextResponse.json(
          { error: 'รูปแบบอีเมลไม่ถูกต้อง' },
          { status: 400 }
        );
      }
    }

    // Validate company_id exists if provided
    if (body.company_id !== undefined) {
      const { data: company, error: companyError } = await supabase
        .from('companies')
        .select('id')
        .eq('id', body.company_id)
        .eq('user_id', user.id)
        .single();

      if (companyError || !company) {
        return NextResponse.json(
          { error: 'ไม่พบข้อมูลบริษัทที่ระบุ' },
          { status: 400 }
        );
      }
    }

    // Build update data object
    // Don't allow direct update of balance (auto-calculated from invoices/payments)
    const updateData: any = {};
    if (body.name !== undefined) updateData.name = body.name.trim();
    if (body.email !== undefined) updateData.email = body.email;
    if (body.phone !== undefined) updateData.phone = body.phone;
    if (body.address !== undefined) updateData.address = body.address;
    if (body.tax_id !== undefined) updateData.tax_id = body.tax_id;
    if (body.credit_limit !== undefined) updateData.credit_limit = body.credit_limit;
    if (body.status !== undefined) updateData.status = body.status;
    if (body.company_id !== undefined) updateData.company_id = body.company_id;

    // Update customer (updated_at is handled automatically by database trigger)
    const { data: customer, error } = await supabase
      .from('customers')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: `เกิดข้อผิดพลาดในการอัปเดตลูกค้า: ${error.message}` },
        { status: 500 }
      );
    }

    return NextResponse.json({ data: customer });

  } catch (error) {
    console.error('Customer update error:', error);
    return NextResponse.json(
      { error: 'เกิดข้อผิดพลาดในการอัปเดตลูกค้า' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createServerSupabaseClient();
    const { id } = await params;

    // Get current user
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      return NextResponse.json(
        { error: 'ไม่ได้รับอนุญาตให้เข้าใช้งาน' },
        { status: 401 }
      );
    }

    // Check if customer exists and belongs to user
    const { data: existingCustomer, error: fetchError } = await supabase
      .from('customers')
      .select('id')
      .eq('id', id)
      .eq('user_id', user.id)
      .single();

    if (fetchError || !existingCustomer) {
      return NextResponse.json(
        { error: 'ไม่พบข้อมูลลูกค้า' },
        { status: 404 }
      );
    }

    // Delete customer
    const { error } = await supabase
      .from('customers')
      .delete()
      .eq('id', id);

    if (error) {
      return NextResponse.json(
        { error: `เกิดข้อผิดพลาดในการลบลูกค้า: ${error.message}` },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error('Customer deletion error:', error);
    return NextResponse.json(
      { error: 'เกิดข้อผิดพลาดในการลบลูกค้า' },
      { status: 500 }
    );
  }
}
