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

    // Fetch company
    const { data: company, error } = await supabase
      .from('companies')
      .select('*')
      .eq('id', id)
      .eq('user_id', user.id)
      .single();

    if (error) {
      return NextResponse.json(
        { error: 'ไม่พบข้อมูลบริษัท' },
        { status: 404 }
      );
    }

    return NextResponse.json({ data: company });

  } catch (error) {
    console.error('Company fetch error:', error);
    return NextResponse.json(
      { error: 'เกิดข้อผิดพลาดในการดึงข้อมูลบริษัท' },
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

    // Check if company exists and belongs to user
    const { data: existingCompany, error: fetchError } = await supabase
      .from('companies')
      .select('id')
      .eq('id', id)
      .eq('user_id', user.id)
      .single();

    if (fetchError || !existingCompany) {
      return NextResponse.json(
        { error: 'ไม่พบข้อมูลบริษัท' },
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

    // Check if tax ID already exists for this user (if changing tax ID)
    if (body.tax_id !== undefined) {
      const { data: taxIdExists } = await supabase
        .from('companies')
        .select('id')
        .eq('user_id', user.id)
        .eq('tax_id', body.tax_id)
        .neq('id', id)
        .single();

      if (taxIdExists) {
        return NextResponse.json(
          { error: 'เลขประจำตัวผู้เสียภาษีนี้ถูกใช้งานแล้ว' },
          { status: 400 }
        );
      }
    }

    // Build update data object
    const updateData: any = {};
    if (body.name !== undefined) updateData.name = body.name;
    if (body.tax_id !== undefined) updateData.tax_id = body.tax_id;
    if (body.address !== undefined) updateData.address = body.address;
    if (body.phone !== undefined) updateData.phone = body.phone;
    if (body.email !== undefined) updateData.email = body.email;
    if (body.status !== undefined) updateData.status = body.status;

    // Update company (updated_at is handled automatically by database trigger)
    const { data: company, error } = await supabase
      .from('companies')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: `เกิดข้อผิดพลาดในการอัปเดตบริษัท: ${error.message}` },
        { status: 500 }
      );
    }

    return NextResponse.json({ data: company });

  } catch (error) {
    console.error('Company update error:', error);
    return NextResponse.json(
      { error: 'เกิดข้อผิดพลาดในการอัปเดตบริษัท' },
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

    // Check if company exists and belongs to user
    const { data: existingCompany, error: fetchError } = await supabase
      .from('companies')
      .select('id')
      .eq('id', id)
      .eq('user_id', user.id)
      .single();

    if (fetchError || !existingCompany) {
      return NextResponse.json(
        { error: 'ไม่พบข้อมูลบริษัท' },
        { status: 404 }
      );
    }

    // Delete company
    const { error } = await supabase
      .from('companies')
      .delete()
      .eq('id', id);

    if (error) {
      return NextResponse.json(
        { error: `เกิดข้อผิดพลาดในการลบบริษัท: ${error.message}` },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error('Company deletion error:', error);
    return NextResponse.json(
      { error: 'เกิดข้อผิดพลาดในการลบบริษัท' },
      { status: 500 }
    );
  }
}
