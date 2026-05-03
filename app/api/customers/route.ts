import { NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function GET(request: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    const { searchParams } = new URL(request.url);

    // Get current user
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      return NextResponse.json(
        { error: 'ไม่ได้รับอนุญาตให้เข้าใช้งาน' },
        { status: 401 }
      );
    }

    // Parse query parameters
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const search = searchParams.get('search') || '';
    const status = searchParams.get('status');
    const company_id = searchParams.get('company_id');

    // Build query with company name
    let query = supabase
      .from('customers')
      .select('*, companies(name)', { count: 'exact' })
      .eq('user_id', user.id);

    // Apply search filter by name, email, or phone
    if (search) {
      query = query.or(`name.ilike.%${search}%,email.ilike.%${search}%,phone.ilike.%${search}%`);
    }

    // Apply status filter
    if (status) {
      query = query.eq('status', status);
    }

    // Apply company_id filter (multi-tenant)
    if (company_id) {
      query = query.eq('company_id', company_id);
    }

    // Apply pagination and ordering
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    const { data: customers, error, count } = await query
      .order('created_at', { ascending: false })
      .range(from, to);

    if (error) {
      return NextResponse.json(
        { error: `เกิดข้อผิดพลาดในการดึงข้อมูล: ${error.message}` },
        { status: 500 }
      );
    }

    // Flatten company name into customer objects
    const customersWithCompany = customers?.map(customer => ({
      ...customer,
      company_name: customer.companies?.name || null
    })) || [];

    const total = count || 0;
    const totalPages = Math.ceil(total / limit);

    return NextResponse.json({
      data: customersWithCompany,
      pagination: {
        page,
        limit,
        totalPages,
        total,
      },
    });

  } catch (error) {
    console.error('Customers API error:', error);
    return NextResponse.json(
      { error: 'เกิดข้อผิดพลาดในการดึงข้อมูลลูกค้า' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    const body = await request.json();

    // Get current user
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      return NextResponse.json(
        { error: 'ไม่ได้รับอนุญาตให้เข้าใช้งาน' },
        { status: 401 }
      );
    }

    // Validate required fields
    const { name, email, phone, address, tax_id, credit_limit, status, company_id } = body;

    if (!name || name.trim() === '') {
      return NextResponse.json(
        { error: 'กรุณาระบุชื่อลูกค้า' },
        { status: 400 }
      );
    }

    // Validate email format if provided
    if (email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return NextResponse.json(
          { error: 'รูปแบบอีเมลไม่ถูกต้อง' },
          { status: 400 }
        );
      }
    }

    // Validate company_id exists (optional, for multi-tenant)
    if (company_id) {
      const { data: company, error: companyError } = await supabase
        .from('companies')
        .select('id')
        .eq('id', company_id)
        .eq('user_id', user.id)
        .single();

      if (companyError || !company) {
        return NextResponse.json(
          { error: 'ไม่พบข้อมูลบริษัทที่ระบุ' },
          { status: 400 }
        );
      }
    }

    // Create customer
    const { data: customer, error } = await supabase
      .from('customers')
      .insert({
        user_id: user.id,
        name: name.trim(),
        email,
        phone,
        address,
        tax_id,
        credit_limit: credit_limit || 0,
        status: status || 'active',
        company_id,
        balance: 0,
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: `เกิดข้อผิดพลาดในการสร้างลูกค้า: ${error.message}` },
        { status: 500 }
      );
    }

    return NextResponse.json({ data: customer }, { status: 201 });

  } catch (error) {
    console.error('Customer creation error:', error);
    return NextResponse.json(
      { error: 'เกิดข้อผิดพลาดในการสร้างลูกค้า' },
      { status: 500 }
    );
  }
}
