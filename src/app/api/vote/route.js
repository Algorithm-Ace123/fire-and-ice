import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseAdmin';
import { hashIp } from '@/lib/hashing';

export async function POST(request) {
  try {
    const ip = request.headers.get('x-forwarded-for') || '127.0.0.1';
    const ipHash = hashIp(ip);
    
    const { name, grade } = await request.json();

    const { error } = await supabaseAdmin.from('votes').insert({
      name: name || 'Anonymous',
      grade: grade,
      ip_hash: ipHash
    });

    if (error) {
      if (error.code === '23505') { // Unique violation
        return NextResponse.json({ error: 'You have already pledged support.' }, { status: 400 });
      }
      throw error;
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Vote submission error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
