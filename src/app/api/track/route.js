import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) return NextResponse.json({ error: 'Case ID required' }, { status: 400 });

  try {
    const { data, error } = await supabase
      .from('feedback')
      .select('case_id, status, created_at')
      .eq('case_id', id)
      .single();

    if (error || !data) return NextResponse.json({ error: 'Case not found' }, { status: 404 });

    return NextResponse.json({
      id: data.case_id,
      status: data.status,
      date: new Date(data.created_at).toLocaleDateString()
    });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
