import { sbInsert } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function deviceFromUserAgent(ua = '') {
  if (/iPad|Tablet/i.test(ua)) return 'tablet';
  if (/Mobile|Android|iPhone/i.test(ua)) return 'mobil';
  return 'počítač';
}

function clip(value, max = 300) {
  if (value === null || value === undefined) return null;
  const text = String(value);
  return text.length > max ? text.slice(0, max) : text;
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }

  const visitorId = clip(body.visitorId, 100);
  if (!visitorId) return Response.json({ ok: false, error: 'missing_visitor' }, { status: 400 });

  const headers = request.headers;
  const country = headers.get('x-vercel-ip-country') || null;
  const userAgent = clip(headers.get('user-agent'), 400);
  const name = clip(body.name, 60);

  try {
    switch (body.type) {
      case 'visit':
        await sbInsert('qz_visits', {
          visitor_id: visitorId,
          name,
          path: clip(body.path, 200) || '/',
          referrer: clip(body.referrer, 300),
          country,
          device: deviceFromUserAgent(userAgent || ''),
          user_agent: userAgent,
        });
        break;
      case 'start':
        await sbInsert('qz_sessions', {
          id: clip(body.sessionId, 60),
          visitor_id: visitorId,
          name,
          mode: clip(body.mode, 20),
          question_count: Number(body.questionCount) || 0,
        });
        break;
      case 'answer':
        await sbInsert('qz_answers', {
          session_id: clip(body.sessionId, 60),
          visitor_id: visitorId,
          question_id: Number(body.questionId) || null,
          question_text: clip(body.questionText, 400),
          chosen: clip(body.chosen, 200),
          correct_choice: clip(body.correctChoice, 200),
          is_correct: Boolean(body.isCorrect),
          time_ms: Number(body.timeMs) || 0,
        });
        break;
      case 'finish':
        await sbInsert('qz_finishes', {
          session_id: clip(body.sessionId, 60),
          visitor_id: visitorId,
          answered: Number(body.answered) || 0,
          correct: Number(body.correct) || 0,
          duration_ms: Number(body.durationMs) || 0,
          wrong_answers: Array.isArray(body.wrong)
            ? body.wrong.slice(0, 60).map((item) => ({
                questionId: Number(item?.questionId) || null,
                question: clip(item?.question, 400),
                chosen: clip(item?.chosen, 200),
                correct: clip(item?.correct, 200),
              }))
            : null,
        });
        break;
      case 'rating':
        await sbInsert('qz_ratings', {
          session_id: clip(body.sessionId, 60),
          visitor_id: visitorId,
          stars: Math.min(5, Math.max(1, Number(body.stars) || 0)),
          comment: clip(body.comment, 500),
        });
        break;
      default:
        return Response.json({ ok: false, error: 'unknown_type' }, { status: 400 });
    }
    return Response.json({ ok: true });
  } catch (error) {
    console.error('[track]', error);
    return Response.json({ ok: false }, { status: 500 });
  }
}
