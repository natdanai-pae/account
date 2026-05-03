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
    const name = searchParams.get('name') || '';
    const tax_id = searchParams.get('tax_id') || '';
    const status = searchParams.get('status');

    // Build query
    let query = supabase
      .from('companies')
      .select('*', { count: 'exact' })
      .eq('user_id', user.id);

    // Apply search filter by name
    if (name) {
      query = query.ilike('name', `%${name}%`);
    }

    // Apply search filter by tax_id
    if (tax_id) {
      query = query.ilike('tax_id', `%${tax_id}%`);
    }

    // Apply status filter
    if (status) {
      query = query.eq('status', status);
    }

    // Apply pagination and ordering
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    const { data: companies, error, count } = await query
      .order('created_at', { ascending: false })
      .range(from, to);

    if (error) {
      return NextResponse.json(
        { error: `เกิดข้อผิดพลาดในการดึงข้อมูล: ${error.message}` },
        { status: 500 }
      );
    }

    const total = count || 0;
    const totalPages = Math.ceil(total / limit);

    return NextResponse.json({
      data: companies || [],
      pagination: {
        page,
        limit,
        totalPages,
        total,
      },
    });

  } catch (error) {
    console.error('Companies API error:', error);
    return NextResponse.json(
      { error: 'เกิดข้อผิดพลาดในการดึงข้อมูลบริษัท' },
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
    const { name, tax_id, address, phone, email, status } = body;

    if (!name || !tax_id) {
      return NextResponse.json(
        { error: 'กรุณาระบุชื่อบริษัทและเลขประจำตัวผู้เสียภาษี' },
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

    // Check if tax ID already exists for this user
    const { data: existingCompany } = await supabase
      .from('companies')
      .select('id')
      .eq('user_id', user.id)
      .eq('tax_id', tax_id)
      .single();

    if (existingCompany) {
      return NextResponse.json(
        { error: 'เลขประจำตัวผู้เสียภาษีนี้ถูกใช้งานแล้ว' },
        { status: 400 }
      );
    }

    // Create company
    const { data: company, error } = await supabase
      .from('companies')
      .insert({
        user_id: user.id,
        name,
        tax_id,
        address,
        phone,
        email,
        status: status || 'active',
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: `เกิดข้อผิดพลาดในการสร้างบริษัท: ${error.message}` },
        { status: 500 }
      );
    }

    return NextResponse.json({ data: company }, { status: 201 });

  } catch (error) {
    console.error('Company creation error:', error);
    return NextResponse.json(
      { error: 'เกิดข้อผิดพลาดในการสร้างบริษัท' },
      { status: 500 }
    );
  }
}
