import { NextResponse } from 'next/server';
import { supabaseAdmin as supabase } from '@/lib/supabaseAdmin';
import { getAdminAuth } from '@/lib/adminAuth';

export async function GET(request) {
  const auth = getAdminAuth(request);
  
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const category = searchParams.get('category');
  const limit = parseInt(searchParams.get('limit') || '50');
  const offset = parseInt(searchParams.get('offset') || '0');

  let query = supabase
    .from('feedback')
    .select('*')
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1);

  if (status && status !== 'all') {
    query = query.eq('status', status);
  }
  if (category && category !== 'all') {
    query = query.eq('category', category);
  }

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Get total count
  let countQuery = supabase.from('feedback').select('*', { count: 'exact', head: true });
  if (status && status !== 'all') {
    countQuery = countQuery.eq('status', status);
  }
  if (category && category !== 'all') {
    countQuery = countQuery.eq('category', category);
  }
  const { count } = await countQuery;

  return NextResponse.json({ 
    feedback: data, 
    total: count,
    limit,
    offset
  });
}

export async function PATCH(request) {
  const auth = getAdminAuth(request);
  
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { id, status, notes } = body;

  if (!id) {
    return NextResponse.json({ error: 'Feedback ID required' }, { status: 400 });
  }

  const updateData = {};
  if (status) updateData.status = status;
  if (notes) updateData.admin_notes = notes;

  const { data, error } = await supabase
    .from('feedback')
    .update(updateData)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true, feedback: data });
}

export async function DELETE(request) {
  const auth = getAdminAuth(request);
  
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ error: 'Feedback ID required' }, { status: 400 });
  }

  const { error } = await supabase
    .from('feedback')
    .delete()
    .eq('id', id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}