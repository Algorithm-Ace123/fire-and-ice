import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseAdmin';
import { moderateMessage } from '@/lib/moderation';
import { checkRateLimit } from '@/lib/rateLimit';
import { hashIp } from '@/lib/hashing';
import { generateCaseId } from '@/lib/caseId';
import { verifyCaptcha } from '@/lib/captcha';

export async function POST(request) {
  try {
    const ip = request.headers.get('x-forwarded-for') || '127.0.0.1';
    const ipHash = hashIp(ip);
    
    if (!checkRateLimit(ipHash)) {
      return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
    }

    const { category, message, urgency, grade, captchaToken } = await request.json();

    // Verify Captcha (disabled locally for now)
    // const isValid = await verifyCaptcha(captchaToken);
    // if (!isValid) return NextResponse.json({ error: 'Invalid CAPTCHA' }, { status: 400 });

    // AI Moderation (commented out until key is provided)
    // const aiResult = await moderateMessage(message);
    const aiResult = {
      isToxic: false,
      isFlagged: false,
      safetyRisk: false,
      cleanedMessage: message,
      category: category,
      urgency: urgency
    };

    if (aiResult.isToxic && !aiResult.safetyRisk) {
      return NextResponse.json({ error: 'Message flagged as toxic. Please be respectful.' }, { status: 400 });
    }

    const caseId = generateCaseId();

    const { error } = await supabaseAdmin.from('feedback').insert({
      case_id: caseId,
      category: aiResult.category,
      message: message,
      cleaned_message: aiResult.cleanedMessage,
      urgency: aiResult.urgency,
      grade: grade,
      is_toxic: aiResult.isToxic,
      is_flagged: aiResult.isFlagged,
      safety_risk: aiResult.safetyRisk
    });

    if (error) throw error;

    return NextResponse.json({ success: true, caseId });

  } catch (error) {
    console.error('Feedback submission error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
