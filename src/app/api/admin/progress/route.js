import { NextResponse } from 'next/server';
import { supabaseAdmin as supabase } from '@/lib/supabaseAdmin';
import { getAdminAuth } from '@/lib/adminAuth';

export async function GET(request) {
  const auth = getAdminAuth(request);
  
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }


  const { data, error } = await supabase
    .from('progress_tasks')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ tasks: data || [] });
}

export async function POST(request) {
  const auth = getAdminAuth(request);
  
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { title, status, percentage } = body;

  if (!title) {
    return NextResponse.json({ error: 'Title required' }, { status: 400 });
  }

  const { data, error } = await supabase
    .from('progress_tasks')
    .insert([{ 
      title, 
      status: status || 'planned',
      percentage: percentage || 0
    }])
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true, task: data });
}

export async function PATCH(request) {
  const auth = getAdminAuth(request);
  
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { id, title, status, percentage } = body;

  if (!id) {
    return NextResponse.json({ error: 'Task ID required' }, { status: 400 });
  }

  const updateData = {};
  if (title) updateData.title = title;
  if (status) updateData.status = status;
  if (percentage !== undefined) updateData.percentage = percentage;

  const { data, error } = await supabase
    .from('progress_tasks')
    .update(updateData)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true, task: data });
}

export async function DELETE(request) {
  const auth = getAdminAuth(request);
  
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ error: 'Task ID required' }, { status: 400 });
  }

  const { error } = await supabase
    .from('progress_tasks')
    .delete()
    .eq('id', id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}