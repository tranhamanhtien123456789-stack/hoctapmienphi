/* ============================================================================
   HOCTAPMIENPHI V22 — UNIFIED KNOWLEDGE HUB, VECTOR/BM25 RAG & ADAPTIVE ENGINE
   Kết nối 3 hệ thống trung tâm: Kho kiến thức SGK <-> Gia sư AI <-> Luyện tập
   ============================================================================ */
(function (global) {
  'use strict';

  /* --- 1. Chuẩn hóa tiếng Việt + Khắc phục lỗi thiếu dấu & chính tả phổ biến --- */
  const TYPO_MAP = {
    'natri': 'na natri', 'kali': 'k kali', 'oxi': 'o2 oxi oxy', 'oxy': 'o2 oxi oxy',
    'axit': 'acid axit', 'acid': 'acid axit', 'bazo': 'base bazo kiem', 'kiem': 'base bazo kiem',
    'phan ung': 'phan ung hoa hoc', 'phuong trinh': 'phuong trinh', 'dao ham': 'dao ham',
    'tich phan': 'tich phan nguyen ham', 'nguyen ham': 'nguyen ham tich phan',
    'dinh luat om': 'dinh luat ohm om dien tro', 'ohm': 'dinh luat ohm om',
    'roi tu do': 'roi tu do gia toc trong truong', 'newton': 'newton luc gia toc',
    'quang hop': 'quang hop luc lap diep luc', 'di truyen': 'di truyen adn dna gen',
    'adn': 'adn dna', 'dna': 'adn dna', 'tay tien': 'tay tien quang dung',
    'viet bac': 'viet bac to huu', 'dat nuoc': 'dat nuoc nguyen khoa diem',
    'asean': 'asean dong nam a 11 nuoc timor leste',
    'tinh thanh': '34 don vi hanh chinh 25 tinh 9 thanh pho',
    'html': 'html the lien ket web', 'python': 'python lap trinh ham bien'
  };

  function stripVN(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9\s\+\-\^\*\/=]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function tokenize(str) {
    let norm = stripVN(str);
    for (const [k, v] of Object.entries(TYPO_MAP)) {
      if (norm.includes(k)) norm += ' ' + v;
    }
    const stop = new Set(['la', 'gi', 'cua', 'va', 'cac', 'cho', 'trong', 'co', 'khong', 'mot', 'nhung', 've', 'khi', 'nao', 'sao', 'tai', 'hay', 'em', 'minh', 'ban', 'giup', 'hoi', 'voi', 'duoc', 'bi', 'lam', 'the']);
    return norm.split(' ').filter(w => w.length >= 2 && !stop.has(w));
  }

  /* --- 2. Đối chiếu 3 bộ SGK GDPT 2018 (Kết nối tri thức / Chân trời sáng tạo / Cánh Diều) --- */
  const SERIES_INFO = {
    kntt: {
      id: 'kntt',
      name: 'Kết nối tri thức với cuộc sống',
      publisher: 'NXB Giáo dục Việt Nam',
      status: 'Đầy đủ 33 đầu sách / 491 bài học (Bộ thống nhất toàn quốc từ năm học 2026–2027 theo QĐ 3588/QĐ-BGDĐT)',
      fullContent: true
    },
    ctst: {
      id: 'ctst',
      name: 'Chân trời sáng tạo',
      publisher: 'NXB Giáo dục Việt Nam',
      status: 'Đối chiếu khung chương trình GDPT 2018 theo chủ đề tương đương (chưa nhập toàn văn từng bài riêng)',
      fullContent: false
    },
    cd: {
      id: 'cd',
      name: 'Cánh Diều',
      publisher: 'NXB ĐH Sư phạm / NXB ĐH Sư phạm TP.HCM',
      status: 'Đối chiếu khung chương trình GDPT 2018 theo chủ đề tương đương (chưa nhập toàn văn từng bài riêng)',
      fullContent: false
    }
  };

  /* --- 3. Xây dựng Vector Index (TF-IDF + BM25) dùng chung từ Kho SGK + Câu hỏi --- */
  let chunks = [];
  let dfMap = new Map();
  let avgDocLen = 1;
  let indexedCount = 0;

  function buildIndex(force) {
    const db = global.EMBEDDED_TEXTBOOKS;
    const books = (db && Array.isArray(db.books)) ? db.books : [];
    let loadedBooks = books.filter(b => !b._lazy).length;
    if (!force && chunks.length > 0 && indexedCount === loadedBooks) return chunks;

    chunks = [];
    dfMap = new Map();
    let totalLen = 0;

    for (const b of books) {
      const parts = (b.parts && b.parts.length) ? b.parts : [{ title: '', chapters: b.chapters || [] }];
      for (const p of parts) {
        for (const ch of (p.chapters || [])) {
          for (const l of (ch.lessons || [])) {
            const textParts = [
              b.title, ch.title, l.title,
              l.summary || '',
              Array.isArray(l.keyPoints) ? l.keyPoints.join(' ') : '',
              Array.isArray(l.formulas) ? l.formulas.join(' ') : '',
              l.content || '',
              Array.isArray(l.examples) ? l.examples.map(e => (e.q || '') + ' ' + (e.a || '')).join(' ') : ''
            ];
            const fullText = textParts.filter(Boolean).join('\n');
            const toks = tokenize(fullText);
            const tf = new Map();
            for (const tk of toks) tf.set(tk, (tf.get(tk) || 0) + 1);
            for (const tk of tf.keys()) dfMap.set(tk, (dfMap.get(tk) || 0) + 1);
            totalLen += toks.length;
            chunks.push({
              id: l.id,
              bookId: b.id,
              bookTitle: b.title,
              grade: Number(b.grade),
              subject: b.subject,
              series: b.seriesName || 'Kết nối tri thức với cuộc sống',
              chapterTitle: ch.title,
              lessonTitle: l.title,
              summary: l.summary || (Array.isArray(l.keyPoints) ? l.keyPoints.slice(0, 3).join('; ') : ''),
              keyPoints: Array.isArray(l.keyPoints) ? l.keyPoints : [],
              formulas: Array.isArray(l.formulas) ? l.formulas : [],
              examples: Array.isArray(l.examples) ? l.examples : [],
              flashcards: Array.isArray(l.flashcards) ? l.flashcards : [],
              len: toks.length || 1,
              tf,
              sourceLabel: `SGK ${b.title} • ${ch.title} • ${l.title}`
            });
          }
        }
      }
    }
    avgDocLen = chunks.length ? (totalLen / chunks.length) : 1;
    indexedCount = loadedBooks;
    return chunks;
  }

  function semanticSearch(query, opts) {
    const o = opts || {};
    buildIndex(false);
    const qToks = tokenize(query);
    if (!qToks.length || !chunks.length) return [];

    const N = chunks.length;
    const k1 = 1.5, b = 0.75;
    const qNorm = stripVN(query);
    const scored = [];

    for (const c of chunks) {
      if (o.subject && c.subject !== o.subject) continue;
      if (o.grade && Number(c.grade) !== Number(o.grade)) continue;

      let bm25 = 0;
      let matchedTerms = 0;
      for (const qt of qToks) {
        const freq = c.tf.get(qt) || 0;
        if (freq > 0) {
          matchedTerms++;
          const df = dfMap.get(qt) || 1;
          const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
          bm25 += idf * ((freq * (k1 + 1)) / (freq + k1 * (1 - b + b * (c.len / avgDocLen))));
        }
      }
      // Boost exact phrase match in lesson title
      const titleNorm = stripVN(c.lessonTitle + ' ' + c.chapterTitle);
      if (qNorm.length >= 4 && titleNorm.includes(qNorm)) bm25 += 8.0;
      if (bm25 > 0.6 && matchedTerms >= 1) {
        scored.push({ chunk: c, score: Number(bm25.toFixed(2)), matchedTerms });
      }
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, o.topK || 4);
  }

  /* --- 4. Kho giải thích chuyên sâu hiện tượng khoa học & suy luận 3 cấp độ --- */
  const DEEP_CONCEPTS = [
    {
      match: (n) => (/\bna\b|natri/.test(n)) && /(nuoc|h2o)/.test(n) && /(tai sao|vi sao|phan ung|hien tuong|giai thich|cho vao)/.test(n),
      subject: 'chem',
      title: 'Bản chất phản ứng giữa Natri (Na) và Nước (H₂O)',
      answer:
        'Giải thích bản chất hóa học — Tại sao Na cho vào nước lại phản ứng mãnh liệt?\n\n' +
        '1. Nguyên nhân bản chất (Cấu tạo nguyên tử — Hóa 10/12):\n' +
        '• Natri (Z = 11) thuộc nhóm IA (kim loại kiềm), cấu hình electron: 1s² 2s² 2p⁶ 3s¹.\n' +
        '• Nguyên tử Na chỉ có 1 electron lớp ngoài cùng và bán kính nguyên tử lớn, năng lượng ion hóa thứ nhất rất nhỏ ⇒ Na rất dễ nhường 1e để đạt cấu hình bền vững của khí hiếm Neon (Na → Na⁺ + 1e). Do đó Na có tính khử rất mạnh.\n' +
        '• Trong phân tử H₂O, nguyên tử H mang số oxi hóa +1 có khả năng nhận electron từ kim loại kiềm.\n\n' +
        '2. Phương trình phản ứng:\n' +
        '• 2Na + 2H₂O → 2NaOH + H₂↑  (phản ứng oxi hóa – khử tỏa nhiệt rất mạnh)\n\n' +
        '3. Hiện tượng quan sát được:\n' +
        '• Mẩu Na nóng chảy thành giọt tròn (do nhiệt độ nóng chảy của Na thấp: 97,8°C và phản ứng tỏa nhiều nhiệt).\n' +
        '• Giọt Na chạy nhanh trên mặt nước (vì khối lượng riêng của Na nhỏ hơn nước: 0,97 g/cm³ < 1 g/cm³ và bị luồng khí H₂ sinh ra đẩy đi).\n' +
        '• Có tiếng xèo xèo, sủi bọt khí không màu (H₂); nếu mẩu Na lớn có thể bốc cháy với ngọn lửa màu vàng.\n' +
        '• Dung dịch sau phản ứng tạo NaOH (bazơ mạnh) nên làm quỳ tím hóa xanh hoặc phenolphtalein hóa hồng.\n\n' +
        '4. Lưu ý an toàn: Chỉ dùng mẩu Na rất nhỏ (bằng hạt đậu xanh), đeo kính bảo hộ; tuyệt đối không cầm Na bằng tay trần.',
      explainNote: 'Mức độ phân tích: Kết hợp cấu tạo nguyên tử (Hóa 10) + tính chất kim loại kiềm nhóm IA (Hóa 12).',
      checkNote: 'Bạn có thể vào Phòng Lab Hóa học để mô phỏng trực tiếp thí nghiệm Na + H₂O và quan sát hiện tượng an toàn.'
    },
    {
      match: (n) => /(tai sao|vi sao|giai thich)/.test(n) && /(quang hop|cay xanh)/.test(n) && /(ban dem|toi|o2|co2|ho hap)/.test(n),
      subject: 'bio',
      title: 'Quang hợp và Hô hấp ở thực vật (Ban ngày vs Ban đêm)',
      answer:
        'Giải thích sinh học — Quang hợp và hô hấp ở cây xanh:\n\n' +
        '• Ban ngày (có ánh sáng): Cây thực hiện đồng thời cả quang hợp (hấp thụ CO₂, thải O₂) và hô hấp (hấp thụ O₂, thải CO₂). Tuy nhiên cường độ quang hợp mạnh hơn hô hấp rất nhiều nên cây hấp thụ ròng CO₂ và giải phóng O₂.\n' +
        '• Ban đêm (không có ánh sáng): Pha sáng quang hợp ngừng lại nên cây KHÔNG quang hợp, nhưng vẫn hô hấp tế bào liên tục để tạo ATP duy trì sự sống ⇒ cây lấy O₂ và thải CO₂.\n' +
        '• Phương trình quang hợp: 6CO₂ + 6H₂O —(ánh sáng, diệp lục)→ C₆H₁₂O₆ + 6O₂.\n' +
        '• Ứng dụng thực tế: Không nên để quá nhiều chậu cây xanh lớn trong phòng ngủ kín vào ban đêm để tránh giảm nồng độ O₂ và tăng CO₂.',
      explainNote: 'Kiến thức Sinh học 11 (Chuyển hóa vật chất và năng lượng ở thực vật).',
      checkNote: 'Mở Phòng Lab Sinh học → tab Quang hợp & Hô hấp để thay đổi cường độ ánh sáng và quan sát tốc độ sủi bọt O₂.'
    }
  ];

  /* --- 5. Bộ nhớ hội thoại đa lượt (Multi-turn Context Memory per account) --- */
  function getMemKey() {
    let acc = 'guest';
    try {
      const u = global.API && global.API.getSavedUser ? global.API.getSavedUser() : null;
      if (u && u.username) acc = u.username;
    } catch (_) {}
    return 'v22_ai_ctx_' + acc;
  }

  function getContext() {
    try { return JSON.parse(localStorage.getItem(getMemKey()) || '{"turns":[],"lastTopic":null}'); }
    catch (_) { return { turns: [], lastTopic: null }; }
  }

  function saveTurn(userMsg, botSummary, meta) {
    const ctx = getContext();
    ctx.turns.push({ u: String(userMsg).slice(0, 300), a: String(botSummary).slice(0, 400), meta: meta || {}, ts: Date.now() });
    ctx.turns = ctx.turns.slice(-12);
    if (meta && (meta.topic || meta.lessonId)) ctx.lastTopic = meta;
    try { localStorage.setItem(getMemKey(), JSON.stringify(ctx)); } catch (_) {}
  }

  function isFollowUpQuery(normQ) {
    return /^(giai thich ky hon|giai thich ro hon|noi ro hon|tai sao vay|vi sao vay|tai sao|cho vi du|vi du cu the|co cach khac khong|cach giai khac|cho bai tap|luyen tap phan nay|tom tat lai|chi tiet hon)$/i.test(normQ) ||
      (normQ.length <= 36 && /(giai thich ky hon|cach khac|cho vi du|vi du them|bai tap phan nay|tom tat lai)/.test(normQ));
  }

  function handleFollowUp(prompt, normQ) {
    const ctx = getContext();
    const last = ctx.lastTopic || (ctx.turns.length ? ctx.turns[ctx.turns.length - 1].meta : null);
    if (!last || !last.lessonId) return null;
    buildIndex(false);
    const chunk = chunks.find(c => c.id === last.lessonId);
    if (!chunk) return null;

    if (/(vi du|bai tap|luyen tap)/.test(normQ)) {
      const exText = chunk.examples.length
        ? chunk.examples.map((e, i) => `Ví dụ ${i + 1}: ${e.q || ''}\n→ Lời giải: ${e.a || ''}`).join('\n\n')
        : (chunk.flashcards.length ? chunk.flashcards.slice(0, 3).map((fc, i) => `Câu hỏi ôn ${i + 1}: ${fc.front || fc.q}\n→ Đáp án: ${fc.back || fc.a}`).join('\n\n') : '');
      return {
        detectedSubject: chunk.subject,
        answer: `Tiếp nối bài "${chunk.lessonTitle}" (${chunk.bookTitle}):\n\n${exText || chunk.summary}`,
        sources: [{ label: chunk.sourceLabel, bookId: chunk.bookId, lessonId: chunk.id }],
        lessonMeta: { lessonId: chunk.id, bookId: chunk.bookId, subject: chunk.subject, topic: chunk.lessonTitle }
      };
    }

    const detail = [
      `Giải thích chi tiết hơn cho bài "${chunk.lessonTitle}" (${chunk.bookTitle}):`,
      chunk.summary ? `• Tóm tắt trọng tâm: ${chunk.summary}` : '',
      chunk.keyPoints.length ? `• Các ý cốt lõi:\n  - ${chunk.keyPoints.join('\n  - ')}` : '',
      chunk.formulas.length ? `• Công thức / Ghi nhớ quan trọng:\n  - ${chunk.formulas.join('\n  - ')}` : ''
    ].filter(Boolean).join('\n\n');

    return {
      detectedSubject: chunk.subject,
      answer: detail,
      sources: [{ label: chunk.sourceLabel, bookId: chunk.bookId, lessonId: chunk.id }],
      lessonMeta: { lessonId: chunk.id, bookId: chunk.bookId, subject: chunk.subject, topic: chunk.lessonTitle }
    };
  }

  /* --- 6. Cấu hình Backend AI Proxy an toàn (không lộ API Key ở Frontend) --- */
  const PROXY_CFG_KEY = 'v22_ai_proxy_url';
  function getProxyUrl() {
    try { return (localStorage.getItem(PROXY_CFG_KEY) || '').trim(); } catch (_) { return ''; }
  }
  function setProxyUrl(url) {
    const clean = String(url || '').trim();
    if (clean && !/^https?:\/\//i.test(clean)) return false;
    try {
      if (clean) localStorage.setItem(PROXY_CFG_KEY, clean);
      else localStorage.removeItem(PROXY_CFG_KEY);
      return true;
    } catch (_) { return false; }
  }

  async function callBackendProxy(prompt, ragHits) {
    const url = getProxyUrl();
    if (!url) return null;
    const ctrl = new AbortController();
    const tid = setTimeout(() => ctrl.abort(), 12000);
    try {
      const ctx = getContext();
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: ctrl.signal,
        body: JSON.stringify({
          prompt,
          history: ctx.turns.slice(-6),
          ragContext: (ragHits || []).map(h => ({
            source: h.chunk.sourceLabel,
            summary: h.chunk.summary,
            keyPoints: h.chunk.keyPoints.slice(0, 5),
            formulas: h.chunk.formulas.slice(0, 5)
          }))
        })
      });
      clearTimeout(tid);
      if (!res.ok) return null;
      const data = await res.json();
      if (data && typeof data.answer === 'string' && data.answer.trim()) {
        return { answer: data.answer.trim(), model: data.model || 'Backend LLM Proxy' };
      }
      return null;
    } catch (_) {
      clearTimeout(tid);
      return null;
    }
  }

  /* --- 7. Bộ máy Chống lặp Câu hỏi & Học tập Thích ứng (V22AdaptiveQuiz) --- */
  function getSeenKey() {
    let acc = 'guest';
    try {
      const u = global.API && global.API.getSavedUser ? global.API.getSavedUser() : null;
      if (u && u.username) acc = u.username;
    } catch (_) {}
    return 'v22_quiz_antirepeat_' + acc;
  }

  function getAntiRepeatState() {
    try { return JSON.parse(localStorage.getItem(getSeenKey()) || '{"recentIds":[],"topicStats":{}}'); }
    catch (_) { return { recentIds: [], topicStats: {} }; }
  }

  function saveAntiRepeatState(st) {
    try { localStorage.setItem(getSeenKey(), JSON.stringify(st)); } catch (_) {}
  }

  function recordSeenQuestions(qIds) {
    const st = getAntiRepeatState();
    const set = new Set(qIds);
    st.recentIds = [...qIds, ...st.recentIds.filter(id => !set.has(id))].slice(0, 180);
    saveAntiRepeatState(st);
  }

  function recordTopicOutcome(subject, topic, isCorrect) {
    if (!subject || !topic) return;
    const st = getAntiRepeatState();
    const key = `${subject}::${topic}`;
    const cur = st.topicStats[key] || { ok: 0, total: 0, streakWrong: 0 };
    cur.total++;
    if (isCorrect) { cur.ok++; cur.streakWrong = 0; }
    else { cur.streakWrong++; }
    st.topicStats[key] = cur;
    saveAntiRepeatState(st);
  }

  function selectDiverseQuestions(pool, count, opts) {
    const o = opts || {};
    const st = getAntiRepeatState();
    const recentRank = new Map();
    st.recentIds.forEach((id, idx) => recentRank.set(id, idx));

    // Filter by cognitive level (1: Nhận biết, 2: Thông hiểu, 3: Vận dụng, 4: Vận dụng cao)
    let filtered = pool.slice();
    if (o.level && Number(o.level) >= 1 && Number(o.level) <= 4) {
      const lv = Number(o.level);
      const exact = filtered.filter(q => Math.min(4, Number(q.level || 2)) === lv);
      if (exact.length >= Math.min(count, 4)) filtered = exact;
    }

    // Deduplicate by normalized prompt signature
    const seenSig = new Set();
    filtered = filtered.filter(q => {
      const sig = stripVN(q.prompt || q.q || '').slice(0, 75);
      if (!sig || seenSig.has(sig)) return false;
      seenSig.add(sig);
      return true;
    });

    // Score each question: unseen gets highest priority, then oldest-seen, plus slight diversity boost across types & topics
    const scored = filtered.map(q => {
      const rIdx = recentRank.has(q.id) ? recentRank.get(q.id) : 9999;
      const isWeakTopic = st.topicStats[`${q.subject}::${q.topic}`]?.streakWrong >= 2;
      const priority = (rIdx === 9999 ? 1000 : rIdx) + (isWeakTopic ? 150 : 0) + Math.random() * 25;
      return { q, priority };
    });
    scored.sort((a, b) => b.priority - a.priority);

    // Pick ensuring type & topic diversity (avoid >2 consecutive questions of identical topic when alternatives exist)
    const picked = [];
    const topicCount = {};
    for (const item of scored) {
      if (picked.length >= count) break;
      const tp = item.q.topic || 'general';
      if ((topicCount[tp] || 0) >= 2 && scored.length > count * 1.4) continue;
      picked.push(item.q);
      topicCount[tp] = (topicCount[tp] || 0) + 1;
    }
    if (picked.length < count) {
      const pickedIds = new Set(picked.map(x => x.id));
      for (const item of scored) {
        if (picked.length >= count) break;
        if (!pickedIds.has(item.q.id)) picked.push(item.q);
      }
    }
    recordSeenQuestions(picked.map(x => x.id));
    return picked;
  }

  /* --- 8. Sinh bài luyện tập trực tiếp từ 1 bài SGK (Kết nối Kho Kiến thức -> Luyện tập) --- */
  function getQuestionsForLesson(lessonId) {
    buildIndex(false);
    const chunk = chunks.find(c => c.id === lessonId);
    if (!chunk) return [];
    const rawQ = global.EMBEDDED_QUESTIONS;
    const allQ = Array.isArray(rawQ) ? rawQ : (rawQ && rawQ.questions ? rawQ.questions : []);
    const subjQ = allQ.filter(q => q.subject === chunk.subject && Number(q.grade) === Number(chunk.grade));
    const toks = tokenize(chunk.lessonTitle + ' ' + chunk.chapterTitle);
    const scored = subjQ.map(q => {
      const qNorm = stripVN((q.topic || '') + ' ' + (q.prompt || ''));
      let s = 0;
      toks.forEach(t => { if (qNorm.includes(t)) s += 2; });
      return { q, s };
    }).sort((a, b) => b.s - a.s);
    return scored.slice(0, 8).map(x => x.q);
  }

  /* --- 9. Export unified KnowledgeHub API --- */
  global.KnowledgeHub = {
    version: '22.0',
    SERIES_INFO,
    stripVN,
    tokenize,
    buildIndex,
    semanticSearch,
    matchDeepConcept: (normQ) => DEEP_CONCEPTS.find(c => c.match(normQ)) || null,
    isFollowUpQuery,
    handleFollowUp,
    getContext,
    saveTurn,
    getProxyUrl,
    setProxyUrl,
    callBackendProxy,
    selectDiverseQuestions,
    recordSeenQuestions,
    recordTopicOutcome,
    getAntiRepeatState,
    getQuestionsForLesson,
    getStats: () => {
      buildIndex(false);
      const rawQ = global.EMBEDDED_QUESTIONS;
      const allQ = Array.isArray(rawQ) ? rawQ : (rawQ && rawQ.questions ? rawQ.questions : []);
      return { chunks: chunks.length, vocabTerms: dfMap.size, questions: allQ.length, seriesSupported: Object.keys(SERIES_INFO) };
    }
  };
})(window);
