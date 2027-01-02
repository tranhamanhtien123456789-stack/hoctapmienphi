/**
 * HocTapMienPhi v22 — Secure AI Backend Proxy (Cloudflare Workers)
 * Giữ kín GEMINI_API_KEY trên server (Environment Secret), không bao giờ lộ ra Frontend.
 * Hỗ trợ CORS, Rate Limiting theo IP, tiêm ngữ cảnh RAG từ Kho SGK 2026-2027.
 *
 * Cách triển khai nhanh (miễn phí trên Cloudflare Workers):
 * 1. Tạo Worker mới -> dán nội dung tệp này.
 * 2. Vào Settings -> Variables & Secrets -> thêm Secret tên GEMINI_API_KEY.
 * 3. Copy URL Worker dán vào mục "⚙️ Kết nối Backend AI" trên trang Gia sư AI.
 */
const RATE_MAP = new Map();
const MAX_REQ_PER_MIN = 20;

export default {
  async fetch(request, env) {
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    };
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (request.method !== 'POST') return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers: { ...cors, 'Content-Type': 'application/json' } });

    // Simple per-IP rate limit
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const now = Date.now();
    const rec = RATE_MAP.get(ip) || { count: 0, resetAt: now + 60000 };
    if (now > rec.resetAt) { rec.count = 0; rec.resetAt = now + 60000; }
    rec.count++;
    RATE_MAP.set(ip, rec);
    if (rec.count > MAX_REQ_PER_MIN) {
      return new Response(JSON.stringify({ error: 'Quá giới hạn yêu cầu, vui lòng thử lại sau 1 phút.' }), { status: 429, headers: { ...cors, 'Content-Type': 'application/json' } });
    }

    if (!env.GEMINI_API_KEY) {
      return new Response(JSON.stringify({ error: 'Chưa cấu hình GEMINI_API_KEY trên server.' }), { status: 500, headers: { ...cors, 'Content-Type': 'application/json' } });
    }

    try {
      const body = await request.json();
      const prompt = String(body.prompt || '').trim().slice(0, 2000);
      if (!prompt) return new Response(JSON.stringify({ error: 'Empty prompt' }), { status: 400, headers: { ...cors, 'Content-Type': 'application/json' } });

      const ragBlock = Array.isArray(body.ragContext) && body.ragContext.length
        ? 'Tài liệu SGK truy xuất từ hệ thống:\n' + body.ragContext.map((r, i) => `[${i+1}] ${r.source}\n- Tóm tắt: ${r.summary}\n- Ý chính: ${(r.keyPoints||[]).join('; ')}`).join('\n\n')
        : 'Không có đoạn SGK khớp trực tiếp.';

      const historyBlock = Array.isArray(body.history) && body.history.length
        ? 'Lịch sử hội thoại gần nhất:\n' + body.history.map(h => `HS: ${h.u}\nAI: ${h.a}`).join('\n')
        : '';

      const sysInstruction =
        'Bạn là Gia sư AI chuyên chương trình THPT Việt Nam (Lớp 10, 11, 12 — GDPT 2018). ' +
        'Hãy trả lời chính xác, rõ ràng, giải bài tập theo từng bước (Dữ kiện -> Công thức -> Tính toán -> Kiểm tra kết quả). ' +
        'BẮT BUỘC chống ảo giác: không bịa công thức, không tự tạo link/nguồn, thừa nhận nếu thiếu dữ kiện. ' +
        'Trích dẫn đúng nguồn SGK nếu sử dụng tài liệu truy xuất bên dưới.';

      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;
      const upstream = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: sysInstruction }] },
          contents: [{ role: 'user', parts: [{ text: `${ragBlock}\n\n${historyBlock}\n\nCâu hỏi học sinh: ${prompt}` }] }],
          generationConfig: { temperature: 0.25, maxOutputTokens: 1200 }
        })
      });

      if (!upstream.ok) {
        return new Response(JSON.stringify({ error: 'Upstream AI error', status: upstream.status }), { status: 502, headers: { ...cors, 'Content-Type': 'application/json' } });
      }
      const data = await upstream.json();
      const answer = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      return new Response(JSON.stringify({ answer, model: 'gemini-2.5-flash (via Proxy)' }), { status: 200, headers: { ...cors, 'Content-Type': 'application/json' } });
    } catch (err) {
      return new Response(JSON.stringify({ error: 'Internal proxy error' }), { status: 500, headers: { ...cors, 'Content-Type': 'application/json' } });
    }
  }
};
