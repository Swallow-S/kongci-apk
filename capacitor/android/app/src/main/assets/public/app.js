/* 背诵挖空工坊 · 纯前端离线应用 */
'use strict';

const KEY = 'kongci_studio_v2';
const STOP = new Set(('a an the and or but of in on at to for with by from as is are was were be been being ' +
  'have has had do does did will would can could should may might must this that these those it its ' +
  'they their them he she his her we our you your i me my who which what when where how why not no ' +
  'so than then too very just only also more most some any each every all both few many much such own ' +
  'same other another into over under out up down about after before during through between among ' +
  'against while because if unless although since').split(' '));
const ZH_STOP = new Set(('的 了 着 过 在 是 和 与 或 而 及 对 把 被 从 向 为 以 其 这 那 也 都 就 还 更 很 不 无 有 等 ' +
  '并 且 但 却 将 会 要 让 使 给 由 于 中 上 下 里 外 前 后 又 再 及 其 各 每 该 此 所 并 且').split(' '));

const BUILTIN = [
  {
    title: '情绪评判与心理健康', unit: 'U3', lang: 'bi',
    zh: '在上个月发表的一项研究中，研究人员发现，那些习惯性地将负面情绪（如悲伤、恐惧和愤怒）视为不好或不当的人，比起那些通常积极地或中立地看待自己的负面情绪的人，更容易出现焦虑和抑郁症状，对生活的满足感也更低。',
    en: 'In a study published last month, researchers found that people who habitually judge negative feelings – such as sadness, fear, and anger – as bad or inappropriate have more anxiety and depression symptoms, and feel less satisfied with their lives than people who generally perceive their negative emotions in a positive or neutral light.',
    hints: [
      ['published last month', '上个月发表（过去分词作后置定语）'],
      ['habitually', '习惯性地'],
      ['judge', '评判、把……看作'],
      ['such as sadness, fear, and anger', '如悲伤、恐惧和愤怒'],
      ['as bad or inappropriate', '视为不好或不当（judge A as B）'],
      ['anxiety and depression symptoms', '焦虑和抑郁症状'],
      ['less satisfied with their lives', '对生活满足感更低'],
      ['perceive', '看待、感知'],
      ['in a positive or neutral light', '以积极或中立的眼光（in a ... light）']
    ]
  },
  {
    title: '德胜村新貌', unit: 'U4', lang: 'bi',
    zh: '在河北省西北部，在连绵的山丘和如画的风景间，坐落着德胜村。这是一个生态宜居的新农村，房屋排列整齐，道路宽敞，广场维护得当。这个村庄曾经处于贫困线以下，而近几年它经历了翻天覆地的变化，成为脱贫攻坚举措改变民生的一个鼓舞人心的典范。',
    en: 'In the northwest of Hebei Province, among rolling hills and picturesque landscapes, lies Desheng Village. It is an eco-friendly and livable new village with neatly arranged houses, wide roads, and a well-maintained square. Once below the poverty line, this village has undergone a remarkable transformation in recent years, and has become an inspiring example of how poverty alleviation initiatives can change people’s lives.',
    hints: [
      ['northwest', '西北部'],
      ['rolling hills and picturesque landscapes', '连绵的山丘和如画的风景'],
      ['lies Desheng Village', '坐落着德胜村（地点状语前置，lies 倒装）'],
      ['eco-friendly and livable', '生态宜居'],
      ['neatly arranged houses', '房屋排列整齐'],
      ['wide roads', '道路宽敞'],
      ['well-maintained square', '广场维护得当'],
      ['below the poverty line', '处于贫困线以下'],
      ['undergone a remarkable transformation', '经历了翻天覆地的变化'],
      ['inspiring example', '鼓舞人心的典范'],
      ['poverty alleviation initiatives', '脱贫攻坚举措']
    ]
  },
  {
    title: '时尚态度', unit: 'U5', lang: 'bi',
    zh: '时尚应该是有趣的。我们选择时尚不仅仅是因为其他人都在穿某种衣服。每个人身上都有不同的特点，而发挥一个人的特点和优势有助于驾驭某种造型。大胆地去尝试各种造型并没有什么不对；有时候不管你觉得某套造型看起来多么可笑，可能恰恰只有你才能成功驾驭它。',
    en: 'Fashion should be fun, something we choose to do not just because everybody else is wearing certain clothes. Everybody has a distinct feature about them, and enhancing one’s best features and assets helps to pull off certain looks. There’s nothing wrong with being bold and experimenting with various looks; sometimes no matter how ridiculous you think it looks, you might just be the person to pull it off.',
    hints: [
      ['Fashion should be fun', '时尚应该是有趣的'],
      ['not just because', '不仅仅因为'],
      ['wearing certain clothes', '穿某种衣服'],
      ['a distinct feature', '不同的特点、独特之处'],
      ['enhancing one’s best features and assets', '发挥一个人的特点和优势'],
      ['pull off certain looks', '驾驭某种造型（pull off）'],
      ['nothing wrong with being bold', '大胆一些没什么不对'],
      ['experimenting with various looks', '尝试各种造型'],
      ['no matter how ridiculous', '不管看起来多么可笑'],
      ['you might just be the person to pull it off', '也许恰恰只有你能成功驾驭它']
    ]
  },
  {
    title: '多重职业选择', unit: 'U6', lang: 'bi',
    zh: '选择从事多重职业对我来说一直是一个持续的挑战。我陷入了两难的抉择：是接受一所知名大学的终身教职，还是进入行业迎接新挑战。选定一个方向很难，甚至令我恐惧，因为我一直害怕错失另一条路可能提供的机会。幸运的是，我有几位非常好的导师，他们在我的职业旅程中引导着我。',
    en: 'The decision to pursue multiple careers has been an ongoing challenge for me. I have struggled with the decision of whether to take a tenure-track position at a prestigious university or join the industry for new challenges. It’s difficult and even frightening to choose one direction, as I have a constant fear of missing out on opportunities that the other path may provide. Fortunately, I have had fantastic mentors who have guided me throughout my career journey.',
    hints: [
      ['pursue multiple careers', '从事多重职业'],
      ['an ongoing challenge', '一个持续的挑战'],
      ['struggled with', '挣扎于、陷入两难'],
      ['whether to take a tenure-track position', '是否接受终身教职（tenure-track）'],
      ['a prestigious university', '一所知名大学'],
      ['join the industry for new challenges', '进入行业迎接新挑战'],
      ['difficult and even frightening', '很难甚至令人生畏'],
      ['a constant fear of missing out on opportunities', '一直害怕错失机会（fear of missing out）'],
      ['the other path may provide', '另一条路可能提供的'],
      ['Fortunately', '幸运的是'],
      ['fantastic mentors', '非常好的导师'],
      ['guided me throughout my career journey', '在我的职业旅程中引导我']
    ]
  }
];

function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function norm(s) { return String(s).trim().toLowerCase().replace(/[’‘`]/g, "'").replace(/[^\p{L}\p{N}]/gu, ''); }
function detectLang(s) { return ((String(s || '').match(/[\u4e00-\u9fff]/g) || []).length / Math.max(1, String(s || '').length)) > 0.25 ? 'zh' : 'en'; }
function passageLang(p) { return p.lang || (p.zh && p.en ? 'bi' : detectLang(p.en || p.zh)); }
function targetText(p) { return passageLang(p) === 'zh' ? (p.zh || '') : (p.en || ''); }
function initials(text, lang) {
  if (lang === 'zh') return (text.match(/[\u4e00-\u9fff]/g) || []).slice(0, 1).join('') + '…';
  const words = (text.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g) || []).map(w => w[0].toLowerCase() + '.');
  if (!words.length) return '';
  return words.length > 4 ? words.slice(0, 3).join(' ') + ' …' : words.join(' ');
}
function unitCount(text, lang) { return lang === 'zh' ? (text.match(/[\u4e00-\u9fff]/g) || []).length : (text.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g) || []).length; }
function unitName(lang) { return lang === 'zh' ? '字' : '词'; }
function metaText(text, lang) { return `${initials(text, lang) || '—'} · ${unitCount(text, lang)} ${unitName(lang)}`; }
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove('show'), 2600);
}
function builtinPassages() {
  return BUILTIN.map(b => {
    const blanks = [];
    let pos = 0;
    for (const [text, hint] of b.hints) {
      const i = b.en.indexOf(text, pos);
      if (i >= 0) { blanks.push({ start: i, end: i + text.length, hint }); pos = i + text.length; }
    }
    return { id: uid(), title: b.title, unit: b.unit, lang: 'bi', zh: b.zh, en: b.en, blanks };
  });
}
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      const old = localStorage.getItem('kongci_studio_v1');
      if (old) {
        const d = JSON.parse(old);
        if (d && Array.isArray(d.passages)) {
          d.passages = d.passages.map(p => ({ ...p, lang: passageLang(p) }));
          return d;
        }
      }
      return null;
    }
    const d = JSON.parse(raw);
    if (!d || !Array.isArray(d.passages)) return null;
    return d;
  } catch (e) { return null; }
}
let S = load() || {
  passages: builtinPassages(), activeId: null, tab: 'study',
  study: { scheme: 'custom', mode: 'input', showZh: true, showHint: true, showIni: true },
  edit: { pending: null, density: 40, selMode: 'word' },
  import: { pairs: [], checked: [] }
};
if (!S.study) S.study = { scheme: 'custom', mode: 'input', showZh: true, showHint: true, showIni: true };
if (!S.edit) S.edit = { pending: null, density: 40, selMode: 'word' };
if (!S.edit.selMode) S.edit.selMode = 'word';
if (!S.import) S.import = { pairs: [], checked: [] };
if (!S.activeId || !S.passages.some(p => p.id === S.activeId)) S.activeId = S.passages[0] ? S.passages[0].id : null;
let TB_COLLAPSED = true;
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('保存失败：本地存储空间不足'); } }
function active() { return S.passages.find(p => p.id === S.activeId) || null; }

/* ---------- 分词与挖空 ---------- */
function enTokens(text) {
  const re = /[A-Za-z]+(?:['’-][A-Za-z]+)*|\s+|[^\sA-Za-z]+/g;
  return Array.from(text.matchAll(re), m => ({
    text: m[0], start: m.index, end: m.index + m[0].length, word: /[A-Za-z]/.test(m[0])
  }));
}
function zhTokens(text) {
  const out = [];
  const re = /[\u4e00-\u9fff]+|[^\u4e00-\u9fff]+/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    const s = m[0], base = m.index;
    if (!/[\u4e00-\u9fff]/.test(s)) {
      for (let i = 0; i < s.length; i++) out.push({ text: s[i], start: base + i, end: base + i + 1, word: false });
      continue;
    }
    let buf = '', bufStart = base;
    const flush = () => {
      if (!buf) return;
      let i = 0;
      while (i < buf.length) {
        const len = buf.length - i > 3 ? 2 : buf.length - i;
        out.push({ text: buf.slice(i, i + len), start: bufStart + i, end: bufStart + i + len, word: true });
        i += len;
      }
      buf = '';
    };
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (ZH_STOP.has(ch)) { flush(); out.push({ text: ch, start: base + i, end: base + i + 1, word: true }); }
      else { if (!buf) bufStart = base + i; buf += ch; }
    }
    flush();
  }
  return out;
}
function tokensOf(text, lang) { return (lang || detectLang(text)) === 'zh' ? zhTokens(text) : enTokens(text); }
function suggestBlanks(text, density, lang) {
  const L = lang || detectLang(text);
  const all = tokensOf(text, L);
  const cand = all.filter(t => t.word && (L === 'zh' ? t.text.length >= 2 && !ZH_STOP.has(t.text) : t.text.length >= 4 && !STOP.has(t.text.toLowerCase())));
  if (!cand.length) return [];
  const n = Math.min(cand.length, Math.max(1, Math.round(cand.length * density / 100)));
  const step = cand.length / n;
  const picked = [];
  for (let i = 0; i < n; i++) picked.push(cand[Math.min(cand.length - 1, Math.floor((i + 0.5) * step))]);
  const gapMax = L === 'zh' ? 2 : 14, spanMax = L === 'zh' ? 14 : 48, maxUnits = 3;
  const merged = [];
  for (const p of picked) {
    const last = merged[merged.length - 1];
    if (last) {
      const gap = text.slice(last.end, p.start);
      const span = text.slice(last.start, p.end);
      if (gap.length <= gapMax && !/[.!?;:，。；：！？\n]/.test(gap) &&
          unitCount(span, L) <= maxUnits && span.length <= spanMax) { last.end = p.end; continue; }
    }
    merged.push({ start: p.start, end: p.end, hint: '' });
  }
  return merged;
}
function reciteBlanks(p) {
  const L = passageLang(p), text = targetText(p);
  if (L === 'bi') {
    const sents = (text.match(/[^.!?]+[.!?]?/g) || []).map(s => s.trim()).filter(Boolean);
    const clauses = [];
    for (const s of sents) {
      if (s.length <= 115) { clauses.push(s); continue; }
      const cs = s.split(/,\s+/);
      let buf = '';
      for (const c of cs) {
        if (buf && buf.length + c.length > 95) { clauses.push(buf + ','); buf = c; }
        else buf = buf ? buf + ', ' + c : c;
      }
      if (buf) clauses.push(buf);
    }
    const blanks = [];
    let pos = 0;
    for (const s of clauses) {
      const i = text.indexOf(s, pos);
      if (i < 0) continue;
      const wm = s.match(/^\s*[A-Za-z]+(?:['’-][A-Za-z]+)*/);
      const anchor = wm ? wm[0].length : 0;
      if (anchor < s.length) blanks.push({ start: i + anchor, end: i + s.length, hint: p.zh || '看中文默写此分句' });
      pos = i + s.length;
    }
    return blanks;
  }
  // 纯中文 / 纯英文：按句末标点切分，保留句首一字或一词，提示给首字串
  const parts = text.split(/(?<=[。！？!?；;])/).map(s => s.trim()).filter(Boolean);
  const blanks = [];
  let pos = 0;
  for (const s of parts) {
    const i = text.indexOf(s, pos);
    if (i < 0) continue;
    const anchor = L === 'zh' ? 1 : ((s.match(/^[A-Za-z]+(?:['’-][A-Za-z]+)*/) || [''])[0].length);
    if (anchor < s.length) blanks.push({ start: i + anchor, end: i + s.length, hint: L === 'zh' ? (s[0] + '…（按首字默写）') : (s.slice(0, 3) + '…（默写此句）') });
    pos = i + s.length;
  }
  return blanks;
}
function buildParts(text, blanks) {
  const sorted = [...blanks].sort((a, b) => a.start - b.start);
  const parts = [];
  let pos = 0;
  for (const b of sorted) {
    if (b.start < pos || b.end > text.length || b.end <= b.start) continue;
    if (b.start > pos) parts.push({ anchor: true, text: text.slice(pos, b.start) });
    parts.push({ anchor: false, text: text.slice(b.start, b.end), hint: b.hint || '' });
    pos = b.end;
  }
  if (pos < text.length) parts.push({ anchor: true, text: text.slice(pos) });
  return parts;
}
function sortedBlanks(p) { return [...(p.blanks || [])].sort((a, b) => a.start - b.start); }
function addBlank(p, start, end) {
  const clean = sortedBlanks(p).filter(b => b.end <= start || b.start >= end);
  p.blanks = [...clean, { start, end, hint: '' }].sort((a, b) => a.start - b.start);
  save();
}
function langLabel(lang) { return { bi: '中英', zh: '纯中文', en: '纯英文' }[lang] || '中英'; }

/* ---------- 文件导入与中英配对 ---------- */
function isZh(s) { return ((s.match(/[\u4e00-\u9fff]/g) || []).length / Math.max(1, s.length)) > 0.25; }
function parseBilingual(text) {
  const normText = String(text || '').replace(/\r/g, '');
  const rawParas = normText.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);
  const blocks = [];
  for (const para of rawParas) {
    const lines = para.split(/\n/).map(s => s.trim()).filter(Boolean);
    if (lines.length <= 1) { blocks.push(para); continue; }
    let buf = '', lang = null;
    for (const ln of lines) {
      if (/^\d{1,3}[.、)]?$/.test(ln)) { if (buf) { blocks.push(buf); buf = ''; lang = null; } continue; }
      const l = isZh(ln) ? 'zh' : (/[A-Za-z]{2,}/.test(ln) ? 'en' : 'other');
      if (buf && lang && l !== lang && l !== 'other') {
        blocks.push(buf); buf = ln; lang = l;
      } else {
        buf = buf ? (lang === 'zh' && l === 'zh' ? buf + ln : buf.replace(/[\s,]+$/, '') + ' ' + ln) : ln;
        if (l !== 'other') lang = l;
      }
    }
    if (buf) blocks.push(buf);
  }
  const paras = blocks.map(p => p.replace(/[ \t]{2,}/g, ' ').trim())
    .filter(p => !/^\d{1,3}$/.test(p));
  const cleanZh = s => s.replace(/^\s*\d+[.、)]\s*/, '')
    .replace(/([\u4e00-\u9fff])\s+([\u4e00-\u9fff])/g, '$1$2')
    .replace(/([\u4e00-\u9fff])\s+([，。、；：（）])/g, '$1$2')
    .replace(/([，。、；：（）])\s+([\u4e00-\u9fff])/g, '$1$2');
  const cleanEn = s => s.replace(/^\s*\d+[.、)]\s*/, '').replace(/\s+([,.!?;:])/g, '$1');
  const junk = /Directions:|Section [A-C]|points\)|考试时间|出题范围|注意事项|考试题型|复习提醒/;
  const goodZh = s => s.length >= 25 && /[。！？]$/.test(s) && !junk.test(s);
  const goodEn = s => s.length >= 60 && /[.!?]["']?$/.test(s) && (s.match(/[A-Za-z]+/g) || []).length >= 10 && !junk.test(s);
  const pairs = [], zhOnly = [];
  for (let i = 0; i < paras.length; i++) {
    const zh = cleanZh(paras[i]);
    if (!isZh(zh) || !goodZh(zh)) continue;
    let en = '', enIdx = -1;
    for (let j = i + 1; j < Math.min(i + 4, paras.length); j++) {
      if (isZh(paras[j])) break;
      const cand = cleanEn(paras[j]);
      if (goodEn(cand)) { en = cand; enIdx = j; break; }
    }
    if (enIdx > i && en.length / zh.length >= 1.2 && en.length / zh.length <= 8) {
      pairs.push({ lang: 'bi', title: zh.slice(0, 14), zh, en });
      i = enIdx;
    } else {
      zhOnly.push({ lang: 'zh', title: zh.slice(0, 14), zh, en: '' });
    }
  }
  return { pairs, zhOnly };
}
async function extractPdf(file) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'vendor/pdf.worker.min.js';
  const data = new Uint8Array(await file.arrayBuffer());
  const pdf = await pdfjsLib.getDocument({ data }).promise;
  const lines = [];
  for (let n = 1; n <= pdf.numPages; n++) {
    const page = await pdf.getPage(n);
    const tc = await page.getTextContent();
    const items = tc.items.filter(it => it.str && it.str.trim());
    items.sort((a, b) => (Math.round(b.transform[5]) - Math.round(a.transform[5])) || (a.transform[4] - b.transform[4]));
    let row = [], lastY = null;
    for (const it of items) {
      const y = Math.round(it.transform[5]);
      if (lastY !== null && Math.abs(y - lastY) > 4) { lines.push(row.map(x => x.str).join(' ').trim()); row = []; }
      row.push(it); lastY = y;
    }
    if (row.length) lines.push(row.map(x => x.str).join(' ').trim());
  }
  return lines.filter(Boolean).join('\n');
}
async function extractDocx(file) {
  if (!window.mammoth) throw new Error('Word 解析库未加载');
  const res = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
  return res.value || '';
}
async function handleFile(file) {
  if (!file) return;
  const name = file.name.toLowerCase();
  toast('正在解析 ' + file.name + ' …');
  try {
    let text = '';
    if (name.endsWith('.pdf')) text = await extractPdf(file);
    else if (name.endsWith('.docx')) text = await extractDocx(file);
    else if (name.endsWith('.txt') || name.endsWith('.md')) text = await file.text();
    else { toast('仅支持 PDF、DOCX、TXT、MD（旧版 .doc 请先另存为 .docx）'); return; }
    const res = parseBilingual(text);
    S.import.pairs = [...res.pairs.map(x => ({ ...x, key: 'b' + Math.random().toString(36).slice(2, 8) })),
      ...res.zhOnly.map(x => ({ ...x, key: 'z' + Math.random().toString(36).slice(2, 8) }))];
    S.import.checked = S.import.pairs.map(x => x.key);
    save(); render();
    toast(`识别到 ${res.pairs.length} 组中英对照、${res.zhOnly.length} 段纯中文`);
  } catch (e) { toast('解析失败：' + (e.message || e)); }
}
function download(filename, content, mime) {
  const blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function exportMarkdown(p) {
  const L = passageLang(p), text = targetText(p), blanks = sortedBlanks(p);
  let line = '', bno = 0;
  for (const part of buildParts(text, blanks)) {
    if (part.anchor) line += part.text;
    else {
      bno++;
      const hint = [part.hint, `${unitCount(part.text, L)} ${unitName(L)}`, initials(part.text, L)].filter(Boolean).join('｜');
      line += `______[${bno}: ${hint}]______`;
    }
  }
  const md = [
    '# ' + p.title, '',
    p.zh ? '**中文**：' + p.zh : '',
    p.en ? '**英文**：' + p.en : '', '',
    '**填空练习**：', '', line.trim(), '',
    '## 参考答案', '',
    ...blanks.map((b, i) => `${i + 1}. \`${text.slice(b.start, b.end)}\`${b.hint ? ' — ' + b.hint : ''}`),
    '', '## 原文（未修改）', '', text
  ].filter((x, i) => !(i === 2 && !x)).join('\n');
  download(p.title.replace(/[\\/:*?"<>|]/g, '_') + '-填空卷.md', md, 'text/markdown;charset=utf-8');
  toast('已导出填空卷');
}

/* ---------- 视图渲染 ---------- */
function optionsBar() {
  return `<div class="row">
    <button class="btn" data-act="exportJson">备份数据</button>
    <button class="btn" data-act="importJson">恢复备份</button>
    <span class="hintline">数据保存在本机浏览器，换设备可用备份文件迁移</span>
  </div>`;
}
function renderStudy() {
  const p = active();
  if (!p) return '<div class="card"><div class="empty">段落库为空，先去「导入」添加段落</div></div>';
  const L = passageLang(p), text = targetText(p);
  const scheme = S.study.scheme, mode = S.study.mode;
  const schemeName = { custom: '自定义挖空', lite: '轻量挖空', heavy: '高强度挖空', zh: L === 'bi' ? '看中文默写' : '看首字默写' }[scheme];
  const blanks = scheme === 'custom' ? sortedBlanks(p) :
    scheme === 'lite' ? suggestBlanks(text, 35, L) :
    scheme === 'heavy' ? suggestBlanks(text, 75, L) :
    reciteBlanks(p);
  const parts = buildParts(text, blanks);
  let n = 0;
  const body = parts.map(x => {
    if (x.anchor) return esc(x.text);
    n++;
    const bits = [];
    if (S.study.showHint && x.hint) bits.push(esc(x.hint));
    if (S.study.showIni) bits.push(`<span class="ini">${esc(metaText(x.text, L))}</span>`);
    const hintHtml = bits.length ? `<span class="hint">${bits.join(' · ')}</span>` : '';
    let ctrl;
    if (mode === 'input') {
      const isLong = scheme === 'zh';
      const tag = isLong ? 'textarea' : 'input';
      const factor = L === 'zh' ? 1.5 : 0.62;
      const w = isLong ? '' : `width:min(100%,${Math.max(7, Math.min(34, Math.round(x.text.length * factor) + 2))}ch)`;
      ctrl = `<${tag} class="fill" data-ans="${esc(x.text)}" ${tag === 'input' ? 'type="text" placeholder=""' : 'placeholder="默写此段"'} style="${w}" autocomplete="off" spellcheck="false"></${tag}>`;
    } else {
      ctrl = `<button type="button" class="reveal-box" data-act="reveal" data-ans="${esc(x.text)}" style="min-width:${Math.max(8, Math.min(30, Math.round(x.text.length * 0.55)))}ch">${' '.repeat(Math.min(18, Math.max(6, x.text.length)))}</button>`;
    }
    const ansHtml = mode === 'input' ? `<span class="ans">答案：${esc(x.text)}</span>` : '';
    return `<span class="blank">${ctrl}${hintHtml}${ansHtml}</span>`;
  }).join('');

  return `
  <div class="toolbar ${TB_COLLAPSED ? 'collapsed' : ''}" id="toolbar">
    <div class="tb-bar" data-act="toggleToolbar" title="点击展开或收起设置">
      <span class="tb-summary">${esc(p.title)} · ${schemeName}</span>
      <span class="tb-mini" id="tbMini">0 / ${n} 空已正确</span>
      <button class="tb-toggle ghost" data-act="check" type="button">核对</button>
      <button class="tb-toggle" data-act="toggleToolbar" type="button">设置 <span class="chev">▾</span></button>
    </div>
    <div class="tb-panel">
      <div class="row"><span class="tb-label">背诵段落</span>
        <select data-opt="passage" style="width:auto;flex:1;min-width:130px">${S.passages.map(x => `<option value="${x.id}" ${x.id === p.id ? 'selected' : ''}>${esc(x.title)}（${langLabel(passageLang(x))}）</option>`).join('')}</select>
        <button class="btn" data-act="gotoEdit">编辑挖空</button>
      </div>
      <div class="row"><span class="tb-label">挖空方案</span>
        <div class="seg">${[['custom', '自定义'], ['lite', '轻量'], ['heavy', '高强度'], ['zh', L === 'bi' ? '看中文默写' : '看首字默写']].map(([k, v]) => `<button data-opt="scheme" data-val="${k}" class="${scheme === k ? 'on' : ''}">${v}</button>`).join('')}</div>
      </div>
      <div class="row"><span class="tb-label">作答方式</span>
        <div class="seg"><button data-opt="mode" data-val="input" class="${mode === 'input' ? 'on' : ''}">输入填空</button><button data-opt="mode" data-val="reveal" class="${mode === 'reveal' ? 'on' : ''}">点击揭示</button></div>
      </div>
      <div class="row"><span class="tb-label">显示</span>
        ${L === 'bi' ? `<label class="chk"><input type="checkbox" data-opt="showZh" ${S.study.showZh ? 'checked' : ''}> 中文译文</label>` : ''}
        <label class="chk"><input type="checkbox" data-opt="showHint" ${S.study.showHint ? 'checked' : ''}> 语义提示</label>
        <label class="chk"><input type="checkbox" data-opt="showIni" ${S.study.showIni ? 'checked' : ''}> ${L === 'zh' ? '首字 / 字数' : '首字母 / 词数'}</label>
      </div>
      <div class="row"><span class="tb-label">操作</span>
        <button class="btn primary" data-act="check">核对全部</button>
        <button class="btn" data-act="showAns">显示/隐藏答案</button>
        <button class="btn" data-act="clear">清空重来</button>
        <button class="btn" data-act="exportMd">导出填空卷</button>
        <button class="btn" onclick="window.print()">打印</button>
      </div>
    </div>
  </div>
  <div class="card">
    <h2>${esc(p.title)} <span class="pill">${langLabel(L)}</span>${p.unit ? `<span class="pill">${esc(p.unit)}</span>` : ''} <small>${schemeName} · ${n} 空</small></h2>
    ${L === 'bi' && S.study.showZh ? `<p class="zh">${esc(p.zh)}</p>` : ''}
    <div class="en ${L === 'zh' ? 'zh-text' : ''}" id="studyEn">${body}</div>
    <div class="progress"><div id="bar"></div></div>
    <div class="card-foot row" style="justify-content:space-between;margin-top:8px">
      <span class="hintline" id="ptxt">0 / ${n} 空已正确</span>
      <span class="hintline">判分忽略大小写与标点</span>
    </div>
  </div>`;
}
function renderEdit() {
  const p = active();
  if (!p) return '<div class="card"><div class="empty">段落库为空，先去「导入」添加段落</div></div>';
  const L = passageLang(p), text = targetText(p);
  const toks = tokensOf(text, L), bs = sortedBlanks(p);
  const inBlank = i => bs.some(b => toks[i].start >= b.start && toks[i].end <= b.end);
  let htmlTokens = '';
  toks.forEach((t, i) => {
    if (!/\S/.test(t.text)) { htmlTokens += esc(t.text); return; }
    const cls = inBlank(i) ? 'tok blanked' : (S.edit.pending === i ? 'tok pending' : 'tok');
    htmlTokens += `<span class="${cls}" data-act="tok" data-i="${i}" title="点击挖空或取消">${esc(t.text)}</span>`;
  });
  const list = bs.length ? bs.map((b, i) => {
    const ans = text.slice(b.start, b.end);
    return `<div class="item"><span class="num">${i + 1}</span>
      <span class="ans">${esc(ans)}</span>
      <input class="hint-in" type="text" data-hint-idx="${i}" value="${esc(b.hint || '')}" placeholder="${L === 'zh' ? '填写首字或语境提示（可选）' : '填写中文语义提示（可选）'}">
      <span class="meta">${metaText(ans, L)}</span>
      <button class="btn danger" data-act="delBlank" data-idx="${i}">移除</button></div>`;
  }).join('') : '<div class="empty">还没有挖空。点选文字添加，或用「自动建议挖空」</div>';

  const fields = L === 'bi'
    ? `<div class="field"><label>中文译文</label><textarea data-zh-id="${p.id}" rows="3">${esc(p.zh)}</textarea></div>
       <div class="field"><label>英文原文（改动后需重设挖空）</label><textarea data-en-id="${p.id}" rows="4">${esc(p.en)}</textarea></div>`
    : L === 'zh'
      ? `<div class="field"><label>中文原文（改动后需重设挖空）</label><textarea data-zh-id="${p.id}" rows="5">${esc(p.zh)}</textarea></div>`
      : `<div class="field"><label>英文原文（改动后需重设挖空）</label><textarea data-en-id="${p.id}" rows="5">${esc(p.en)}</textarea></div>`;
  const modeTip = S.edit.selMode === 'word'
    ? '单词模式：单击一个词/词组即挖空，点已挖空处取消'
    : '短语模式：先点起点、再点终点框选一段，点已挖空处取消';

  return `<div class="card">
    <h2>挖空编辑 <span class="pill">${langLabel(L)}</span> <small>原文一字不改，只用区间标记挖空</small></h2>
    <div class="row">
      <select data-opt="passage" style="width:auto;flex:1;min-width:150px">${S.passages.map(x => `<option value="${x.id}" ${x.id === p.id ? 'selected' : ''}>${esc(x.title)}（${langLabel(passageLang(x))}）</option>`).join('')}</select>
      <button class="btn" data-act="gotoStudy">去背诵</button>
    </div>
    <div class="field"><label>标题</label><input type="text" data-title-id="${p.id}" value="${esc(p.title)}"></div>
    ${fields}
  </div>
  <div class="card">
    <h2>点选挖空 <small>${modeTip}</small></h2>
    <div class="row" style="margin-bottom:10px">
      <span class="hintline" style="font-weight:700">选词方式</span>
      <div class="seg">
        <button data-opt="selMode" data-val="word" class="${S.edit.selMode === 'word' ? 'on' : ''}">单击挖一个词</button>
        <button data-opt="selMode" data-val="phrase" class="${S.edit.selMode === 'phrase' ? 'on' : ''}">两点框选短语</button>
      </div>
    </div>
    <div class="tokens ${L === 'zh' ? 'zh-text' : ''}">${htmlTokens}</div>
    <div class="row" style="margin-top:12px">
      <span class="hintline">自动挖空密度</span>
      <input type="range" min="15" max="80" step="5" value="${S.edit.density}" data-opt="density" style="width:120px">
      <span class="hintline" id="densVal">${S.edit.density}%</span>
      <button class="btn primary" data-act="autoBlanks">自动建议挖空</button>
      <button class="btn" data-act="clearBlanks">清空挖空</button>
      <span class="pill">${bs.length} 个空</span>
    </div>
    <div class="blanks-list"><h2 style="margin-top:16px">提示词清单</h2>${list}</div>
  </div>`;
}
function renderLibrary() {
  const items = S.passages.map(p => `<div class="list-item">
    <div class="row" style="justify-content:space-between;align-items:flex-start">
      <div style="flex:1;min-width:0">
        <div class="t">${esc(p.title)} <span class="pill">${langLabel(passageLang(p))}</span>${p.unit ? `<span class="pill">${esc(p.unit)}</span>` : ''}</div>
        <div class="d">${esc(targetText(p))}</div>
        <div class="hintline">${(p.blanks || []).length} 个自定义挖空</div>
      </div>
      <div class="row" style="flex:none">
        <button class="btn" data-act="studyOne" data-id="${p.id}">背诵</button>
        <button class="btn" data-act="editOne" data-id="${p.id}">编辑</button>
        <button class="btn danger" data-act="delPassage" data-id="${p.id}">删除</button>
      </div>
    </div></div>`).join('');
  return `<div class="card">
    <h2>段落库 <small>共 ${S.passages.length} 段</small></h2>
    ${items || '<div class="empty">暂无段落</div>'}
    ${optionsBar()}
  </div>`;
}
function renderImport() {
  const pairs = S.import.pairs || [];
  const preview = pairs.length ? pairs.map((x, i) => `<div class="list-item">
    <div class="row" style="align-items:flex-start">
      <input type="checkbox" data-imp-key="${esc(x.key)}" ${S.import.checked.includes(x.key) ? 'checked' : ''} style="width:auto;margin-top:5px">
      <div style="flex:1;min-width:0">
        <div class="row" style="margin:0 0 4px"><span class="pill">${langLabel(x.lang)}</span>
          <input type="text" data-imp-title="${esc(x.key)}" value="${esc(x.title)}" placeholder="标题" style="flex:1;min-width:120px"></div>
        <div class="hintline" style="margin-top:4px">${x.zh ? '中：' + esc(x.zh.slice(0, 60)) + '…' : ''}</div>
        ${x.en ? `<div class="hintline">英：${esc(x.en.slice(0, 80))}…</div>` : ''}
      </div>
    </div></div>`).join('') : '';
  return `<div class="card">
    <h2>上传文件自动提取 <small>支持 PDF / DOCX / TXT / MD，自动区分中英对照与纯中文</small></h2>
    <div class="drop" id="dropZone" data-act="pickFile">点击选择文件，或把文件拖到这里<br><span class="hintline">自动配对中英相邻段落；未配对的中文段落会作为纯中文候选</span></div>
    <input type="file" id="fileInput" accept=".pdf,.docx,.txt,.md" style="display:none">
    ${preview ? `<h2 style="margin-top:18px">识别结果 <small>勾选要导入的段落</small></h2>
      ${preview}<div class="row"><button class="btn primary" data-act="doImport">导入选中（${S.import.checked.length}）</button>
      <button class="btn" data-act="clearImport">清空识别结果</button></div>` : ''}
  </div>
  <div class="card">
    <h2>手动粘贴段落 <small>中英都填＝对照，只填中文＝纯中文，只填英文＝纯英文</small></h2>
    <div class="field"><label>标题</label><input type="text" id="manTitle" placeholder="如：Unit 3 段落 1"></div>
    <div class="field"><label>中文（可留空）</label><textarea id="manZh" rows="3" placeholder="粘贴中文段落"></textarea></div>
    <div class="field"><label>英文（可留空）</label><textarea id="manEn" rows="4" placeholder="粘贴英文段落"></textarea></div>
    <button class="btn primary" data-act="addPair">加入段落库</button>
  </div>${optionsBar()}`;
}
function updateProgress() {
  const study = document.getElementById('studyEn');
  if (!study) return;
  let total = 0, done = 0;
  study.querySelectorAll('.fill').forEach(el => {
    total++;
    const v = el.value.trim();
    if (v && norm(v) === norm(el.dataset.ans)) el.classList.add('correct');
    else el.classList.remove('correct');
    if (el.classList.contains('correct')) done++;
  });
  study.querySelectorAll('.reveal-box').forEach(el => { total++; if (el.classList.contains('opened')) done++; });
  const bar = document.getElementById('bar'), ptxt = document.getElementById('ptxt'), mini = document.getElementById('tbMini');
  if (bar) bar.style.width = (total ? done / total * 100 : 0) + '%';
  if (ptxt) ptxt.textContent = `${done} / ${total} 空已正确`;
  if (mini) mini.textContent = `${done} / ${total} 空已正确`;
}
function render() {
  document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === S.tab));
  const main = document.getElementById('main');
  main.innerHTML = S.tab === 'study' ? renderStudy() :
    S.tab === 'edit' ? renderEdit() :
    S.tab === 'library' ? renderLibrary() : renderImport();
  updateProgress();
}

/* ---------- 事件 ---------- */
function checkStudy() {
  const study = document.getElementById('studyEn');
  if (!study) return;
  study.querySelectorAll('.fill').forEach(el => {
    const v = el.value.trim();
    const ok = v !== '' && norm(v) === norm(el.dataset.ans);
    el.classList.toggle('correct', ok);
    el.classList.toggle('wrong', v !== '' && !ok);
    el.closest('.blank').classList.remove('show-ans');
  });
  study.querySelectorAll('.reveal-box').forEach(el => {
    el.classList.add('opened'); el.textContent = el.dataset.ans;
    el.closest('.blank').classList.add('show-ans');
  });
  updateProgress();
}
function toggleAns() {
  const study = document.getElementById('studyEn');
  if (!study) return;
  const boxes = study.querySelectorAll('.reveal-box');
  if (boxes.length) {
    const open = !Array.from(boxes).every(b => b.classList.contains('opened'));
    boxes.forEach(b => {
      b.classList.toggle('opened', open);
      b.textContent = open ? b.dataset.ans : ' '.repeat(Math.min(18, Math.max(6, b.dataset.ans.length)));
      b.closest('.blank').classList.toggle('show-ans', open);
    });
    updateProgress();
    return;
  }
  study.querySelectorAll('.blank').forEach(b => b.classList.toggle('show-ans'));
}
function clearStudy() {
  const study = document.getElementById('studyEn');
  if (!study) return;
  study.querySelectorAll('.fill').forEach(el => { el.value = ''; el.classList.remove('correct', 'wrong'); el.closest('.blank').classList.remove('show-ans'); });
  study.querySelectorAll('.reveal-box').forEach(el => {
    el.classList.remove('opened'); el.textContent = ' '.repeat(Math.min(18, Math.max(6, el.dataset.ans.length)));
    el.closest('.blank').classList.remove('show-ans');
  });
  updateProgress();
}
function handleTok(i) {
  const p = active(); if (!p) return;
  const L = passageLang(p), text = targetText(p);
  const toks = tokensOf(text, L), bs = sortedBlanks(p);
  const hit = bs.find(b => toks[i].start >= b.start && toks[i].end <= b.end);
  if (hit) { p.blanks = bs.filter(b => b !== hit); S.edit.pending = null; save(); render(); return; }
  if (!toks[i].word) { toast('请点选文字词句'); return; }
  if (S.edit.selMode === 'word') {
    addBlank(p, toks[i].start, toks[i].end);
    S.edit.pending = null; render(); return;
  }
  if (S.edit.pending === null) { S.edit.pending = i; render(); return; }
  if (S.edit.pending === i) { S.edit.pending = null; render(); return; }
  const a = Math.min(S.edit.pending, i), b = Math.max(S.edit.pending, i);
  const wA = toks.slice(a, b + 1).find(t => t.word), wB = toks.slice(a, b + 1).reverse().find(t => t.word);
  if (wA && wB) addBlank(p, wA.start, wB.end);
  S.edit.pending = null; render();
}
document.addEventListener('click', e => {
  const optBtn = e.target.closest('button[data-opt="scheme"], button[data-opt="mode"], button[data-opt="selMode"]');
  if (optBtn) {
    const k = optBtn.dataset.opt, v = optBtn.dataset.val;
    if (k === 'selMode') { S.edit.selMode = v; S.edit.pending = null; }
    else S.study[k] = v;
    save(); render(); return;
  }
  const t = e.target.closest('[data-act]');
  if (!t) return;
  const act = t.dataset.act, p = active();
  if (act === 'toggleToolbar') {
    if (e.target.closest('button[data-act="check"]')) return;
    TB_COLLAPSED = !TB_COLLAPSED;
    document.getElementById('toolbar').classList.toggle('collapsed', TB_COLLAPSED);
    return;
  }
  switch (act) {
    case 'check': e.stopPropagation(); checkStudy(); break;
    case 'showAns': toggleAns(); break;
    case 'clear': clearStudy(); break;
    case 'reveal': {
      const open = t.classList.toggle('opened');
      t.textContent = open ? t.dataset.ans : ' '.repeat(Math.min(18, Math.max(6, t.dataset.ans.length)));
      t.closest('.blank').classList.toggle('show-ans', open);
      updateProgress(); break;
    }
    case 'gotoEdit': S.tab = 'edit'; S.edit.pending = null; render(); break;
    case 'gotoStudy': S.tab = 'study'; render(); break;
    case 'tok': handleTok(Number(t.dataset.i)); break;
    case 'autoBlanks':
      if (p) {
        const L = passageLang(p), text = targetText(p);
        p.blanks = suggestBlanks(text, S.edit.density, L);
        S.edit.pending = null; save(); render(); toast('已生成 ' + p.blanks.length + ' 个建议挖空');
      }
      break;
    case 'clearBlanks': if (p) { p.blanks = []; S.edit.pending = null; save(); render(); } break;
    case 'delBlank':
      if (p) { p.blanks = sortedBlanks(p).filter((_, i) => i !== Number(t.dataset.idx)); save(); render(); }
      break;
    case 'studyOne': S.activeId = t.dataset.id; S.tab = 'study'; save(); render(); break;
    case 'editOne': S.activeId = t.dataset.id; S.tab = 'edit'; S.edit.pending = null; save(); render(); break;
    case 'delPassage':
      if (confirm('确定删除这段吗？')) {
        S.passages = S.passages.filter(x => x.id !== t.dataset.id);
        if (S.activeId === t.dataset.id) S.activeId = S.passages[0] ? S.passages[0].id : null;
        save(); render(); toast('已删除');
      }
      break;
    case 'pickFile': document.getElementById('fileInput').click(); break;
    case 'doImport': {
      let count = 0;
      for (const x of S.import.pairs) {
        if (!S.import.checked.includes(x.key)) continue;
        if (!x.zh && !x.en) continue;
        const lang = x.zh && x.en ? 'bi' : (x.zh ? 'zh' : 'en');
        S.passages.push({ id: uid(), title: (x.title || (x.zh || x.en).slice(0, 14)).trim(), unit: '', lang, zh: x.zh || '', en: x.en || '', blanks: [] });
        count++;
      }
      save(); render(); toast('已导入 ' + count + ' 段，可到「挖空编辑」设置挖空'); break;
    }
    case 'clearImport': S.import.pairs = []; S.import.checked = []; save(); render(); break;
    case 'addPair': {
      const title = document.getElementById('manTitle').value.trim();
      const zh = document.getElementById('manZh').value.trim();
      const en = document.getElementById('manEn').value.trim();
      if (!zh && !en) { toast('中文或英文至少填写一项'); return; }
      const lang = zh && en ? 'bi' : (zh ? 'zh' : 'en');
      const np = { id: uid(), title: title || (zh || en).slice(0, 14), unit: '', lang, zh, en, blanks: [] };
      S.passages.push(np); S.activeId = np.id; save(); render(); toast('已加入段落库'); break;
    }
    case 'exportMd': if (p) exportMarkdown(p); break;
    case 'exportJson':
      download('背诵挖空工坊-备份.json', JSON.stringify(S.passages, null, 2), 'application/json;charset=utf-8');
      toast('已导出段落备份'); break;
    case 'importJson': document.getElementById('backupInput').click(); break;
  }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.classList.contains('fill')) {
    const v = t.value.trim();
    t.classList.toggle('correct', v !== '' && norm(v) === norm(t.dataset.ans));
    t.classList.remove('wrong');
    updateProgress(); return;
  }
  if (t.dataset.hintIdx !== undefined) {
    const p = active(); if (!p) return;
    const bs = sortedBlanks(p); const idx = Number(t.dataset.hintIdx);
    if (bs[idx]) { bs[idx].hint = t.value; save(); } return;
  }
  if (t.dataset.titleId) {
    const p = S.passages.find(x => x.id === t.dataset.titleId);
    if (p) { p.title = t.value; save(); } return;
  }
  if (t.dataset.zhId) {
    const p = S.passages.find(x => x.id === t.dataset.zhId);
    if (p && p.zh !== t.value) { p.zh = t.value; if (passageLang(p) !== 'bi') p.blanks = []; save(); } return;
  }
  if (t.dataset.enId) {
    const p = S.passages.find(x => x.id === t.dataset.enId);
    if (p && p.en !== t.value) { p.en = t.value; if (passageLang(p) !== 'bi') p.blanks = []; save(); } return;
  }
  if (t.dataset.opt === 'density') {
    S.edit.density = Number(t.value);
    const el = document.getElementById('densVal'); if (el) el.textContent = t.value + '%';
    save(); return;
  }
});
document.addEventListener('change', async e => {
  const t = e.target;
  if (t.id === 'fileInput') { await handleFile(t.files[0]); t.value = ''; return; }
  if (t.id === 'backupInput') {
    const f = t.files[0]; if (!f) return;
    try {
      const arr = JSON.parse(await f.text());
      if (!Array.isArray(arr)) throw new Error('格式不正确');
      S.passages = arr.map(p => ({ ...p, lang: passageLang(p) }));
      S.activeId = arr[0] ? arr[0].id : null; save(); render(); toast('已恢复 ' + arr.length + ' 段');
    } catch (err) { toast('备份文件无效：' + err.message); }
    t.value = ''; return;
  }
  if (t.dataset.opt === 'passage') { S.activeId = t.value; S.edit.pending = null; save(); render(); return; }
  if (t.dataset.opt === 'selMode') { S.edit.selMode = t.dataset.val; S.edit.pending = null; save(); render(); return; }
  if (t.dataset.impKey !== undefined) {
    const k = t.dataset.impKey;
    S.import.checked = t.checked ? [...new Set([...S.import.checked, k])] : S.import.checked.filter(x => x !== k);
    save(); render(); return;
  }
  if (t.dataset.impTitle !== undefined) {
    const item = S.import.pairs.find(x => x.key === t.dataset.impTitle);
    if (item) { item.title = t.value; save(); } return;
  }
  if (t.dataset.opt && t.type === 'checkbox') { S.study[t.dataset.opt] = t.checked; save(); render(); return; }
  if (t.dataset.opt === 'scheme' || t.dataset.opt === 'mode') { S.study[t.dataset.opt] = t.dataset.val; save(); render(); }
});
document.addEventListener('dragover', e => { const z = e.target.closest('#dropZone'); if (z) { e.preventDefault(); z.classList.add('over'); } });
document.addEventListener('dragleave', e => { const z = e.target.closest('#dropZone'); if (z) z.classList.remove('over'); });
document.addEventListener('drop', e => {
  const z = e.target.closest('#dropZone');
  if (z) { e.preventDefault(); z.classList.remove('over'); handleFile(e.dataTransfer.files[0]); }
});
document.getElementById('tabs').addEventListener('click', e => {
  const b = e.target.closest('[data-tab]');
  if (b) { S.tab = b.dataset.tab; S.edit.pending = null; save(); render(); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && S.edit.pending !== null) { S.edit.pending = null; render(); }
});
const _q = new URLSearchParams(location.search);
const _qTab = _q.get('tab');
if (_qTab && ['study', 'edit', 'library', 'import'].includes(_qTab)) S.tab = _qTab;
if (_q.get('tb') === 'open') TB_COLLAPSED = false;
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
render();
