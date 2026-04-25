import { NextResponse } from 'next/server';
import { supabaseAdmin as supabase } from '@/lib/supabaseAdmin';
import { getAdminAuth } from '@/lib/adminAuth';

export async function GET(request) {
  const auth = getAdminAuth(request);
  
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Get total votes count
  const { count: totalVotes } = await supabase
    .from('votes')
    .select('*', { count: 'exact', head: true });

  // Get votes by grade
  const { data: votesByGrade } = await supabase
    .from('votes')
    .select('grade')
    .not('grade', 'is', null);

  const gradeCounts = {};
  if (votesByGrade) {
    votesByGrade.forEach(v => {
      const grade = v.grade || 'Unknown';
      gradeCounts[grade] = (gradeCounts[grade] || 0) + 1;
    });
  }

  // Get recent votes
  const { data: recentVotes } = await supabase
    .from('votes')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(10);

  // Get votes from last 24 hours
  const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const { count: recentVotesCount } = await supabase
    .from('votes')
    .select('*', { count: 'exact', head: true })
    .gte('created_at', yesterday);

  return NextResponse.json({
    totalVotes: totalVotes || 0,
    votesByGrade: gradeCounts,
    recentVotes: recentVotes || [],
    recentVotesCount: recentVotesCount || 0
  });
}

export async function DELETE(request) {
  const auth = getAdminAuth(request);
  
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ error: 'Vote ID required' }, { status: 400 });
  }

  const { error } = await supabase
    .from('votes')
    .delete()
    .eq('id', id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}