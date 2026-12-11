import {
  BookQuizSession,
  BookSessionWinner,
  DailyWazifaItem,
  MonthlyIsaleSawabDua,
  PublishedQAItem,
  QuizCertificate,
  QuizParticipant,
  ScreenId,
  WazifaPartKey,
  WelfareFundEntry,
} from '../types/app';
import { isSupabaseConfigured, supabase, supabaseAdmin } from './supabase';

export function getTodayIndiaDate(): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

export function buildDeepShareUrl(type: string, id: string, section = ''): string {
  if (typeof window === 'undefined') return '';
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}#share=${encodeURIComponent(`${type}:${id}:${section}`)}`;
}

export function openWhatsAppShare(
  title: string,
  details: string,
  shareType?: string,
  shareId?: string,
  shareSection = ''
): void {
  const link =
    shareType && shareId ? buildDeepShareUrl(shareType, shareId, shareSection) : window.location.href;
  const text = [title, details, link].filter(Boolean).join('\n\n');
  const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
  window.open(waUrl, '_blank', 'noopener,noreferrer');
}

export function parseShareHash(rawHash: string): {
  screen: ScreenId | null;
  type: string;
  id: string;
  section: string;
} | null {
  if (!rawHash || !rawHash.startsWith('#share=')) return null;
  try {
    const decoded = decodeURIComponent(rawHash.slice(7));
    const [type = '', id = '', section = ''] = decoded.split(':');
    if (!type) return null;
    if (type === 'quiz' || type === 'nextlesson') return { screen: 'daily-quiz', type, id, section };
    if (type === 'wazifa' || type === 'dua') return { screen: 'daily-wazifa', type, id, section };
    if (type === 'qa') return { screen: 'ask-question', type, id, section };
    if (type === 'welfare') return { screen: 'welfare', type, id, section };
    if (type === 'certificate') return { screen: 'awards', type, id, section };
    if (type === 'book') return { screen: 'book-detail', type, id, section };
    if (type === 'article') return { screen: 'article-detail', type, id, section };
    if (type === 'poetry') return { screen: 'poetry-reading', type, id, section };
    if (type === 'audio') return { screen: 'audio-player', type, id, section };
    return { screen: 'home', type, id, section };
  } catch {
    return null;
  }
}

function escapeHtml(val: unknown): string {
  return String(val ?? '').replace(/[&<>"']/g, (ch) => {
    const map: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return map[ch] || ch;
  });
}

/**
 * Generates self-contained A4 landscape printable/PDF Certificate of Merit
 * inspired by the reference website's official bilingual certificate output.
 */
export function openPrintableCertificate(
  cert: QuizCertificate,
  foundationName = 'Faizan-e-Raza Foundation'
): boolean {
  const win = window.open('', '_blank');
  if (!win) return false;

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Certificate of Merit - ${escapeHtml(cert.participantName)}</title>
  <style>
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: #EFF5EF;
      font-family: Georgia, 'Times New Roman', serif;
      color: #14513D;
    }
    .toolbar {
      display: flex;
      justify-content: center;
      gap: 10px;
      flex-wrap: wrap;
      padding: 14px;
    }
    .toolbar button {
      border: 0;
      border-radius: 10px;
      padding: 11px 20px;
      background: #14513D;
      color: #fff;
      font-weight: 700;
      cursor: pointer;
      font-size: 14px;
    }
    .toolbar .close { background: #64748b; }
    .hint {
      text-align: center;
      color: #475569;
      font: 13px system-ui, -apple-system, sans-serif;
      margin: 0 12px 12px;
    }
    .sheet {
      position: relative;
      width: min(96vw, 1080px);
      aspect-ratio: 16 / 9;
      margin: 0 auto 24px;
      background: #FAFAF6;
      border: 14px solid #14513D;
      outline: 3px solid #C6A568;
      outline-offset: -22px;
      padding: 36px 52px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      text-align: center;
      box-shadow: 0 20px 50px rgba(20, 81, 61, 0.16);
    }
    .corner {
      position: absolute;
      width: 44px;
      height: 44px;
      border: 3px solid #C6A568;
    }
    .tl { top: 26px; left: 26px; border-right: 0; border-bottom: 0; }
    .tr { top: 26px; right: 26px; border-left: 0; border-bottom: 0; }
    .bl { bottom: 26px; left: 26px; border-right: 0; border-top: 0; }
    .br { bottom: 26px; right: 26px; border-left: 0; border-top: 0; }
    .eyebrow {
      font-size: 13px;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      color: #8A6B2F;
      font-weight: 700;
      margin: 0 0 6px;
    }
    .org {
      font-size: clamp(22px, 3vw, 34px);
      font-weight: 700;
      color: #14513D;
      margin: 0;
    }
    .subtitle {
      font-size: 15px;
      color: #648B68;
      margin: 6px 0 0;
    }
    .recipient-block {
      margin: 10px 0;
    }
    .presented-to {
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: 0.14em;
      color: #78847C;
      margin-bottom: 8px;
    }
    .recipient-names {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 18px;
      flex-wrap: wrap;
      border-bottom: 2px solid #C6A568;
      padding-bottom: 10px;
      margin: 0 auto;
      max-width: 82%;
    }
    .name-en {
      font-size: clamp(22px, 3vw, 34px);
      font-weight: 700;
      color: #14513D;
    }
    .name-ur {
      font-size: clamp(22px, 2.8vw, 32px);
      font-weight: 700;
      color: #111827;
      direction: rtl;
    }
    .recognition {
      font-size: 14px;
      color: #26352D;
      margin: 12px auto 0;
      max-width: 78%;
      line-height: 1.5;
    }
    .meta-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
      padding-top: 14px;
      border-top: 1px solid #D9E2DA;
    }
    .meta-box {
      background: #FFFFFF;
      border: 1px solid #C6A568;
      border-radius: 8px;
      padding: 8px 10px;
    }
    .meta-label {
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: #78847C;
      font-family: system-ui, sans-serif;
    }
    .meta-value {
      font-size: clamp(12px, 1.4vw, 16px);
      font-weight: 700;
      color: #14513D;
      margin-top: 4px;
      word-break: break-word;
    }
    @page { size: A4 landscape; margin: 0; }
    @media print {
      html, body { width: 297mm; height: 210mm; background: #FAFAF6; }
      .toolbar, .hint { display: none !important; }
      .sheet {
        width: 285mm;
        height: 196mm;
        margin: 7mm auto;
        box-shadow: none;
        break-inside: avoid;
        print-color-adjust: exact;
        -webkit-print-color-adjust: exact;
      }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <button type="button" onclick="window.print()">Download / Print Certificate (Save as PDF)</button>
    <button type="button" class="close" onclick="window.close()">Close</button>
  </div>
  <p class="hint">Choose A4 Landscape and enable Background Graphics when saving as PDF.</p>
  <main class="sheet">
    <div class="corner tl"></div>
    <div class="corner tr"></div>
    <div class="corner bl"></div>
    <div class="corner br"></div>
    <header>
      <p class="eyebrow">Certificate of Merit &amp; Achievement</p>
      <h1 class="org">${escapeHtml(foundationName)}</h1>
      <p class="subtitle">Educational, Literary &amp; Islamic Study Circle Recognition</p>
    </header>
    <section class="recipient-block">
      <div class="presented-to">Proudly Presented To</div>
      <div class="recipient-names">
        <span class="name-en">${escapeHtml(cert.participantName)}</span>
        ${cert.participantNameUr ? `<span class="name-ur">${escapeHtml(cert.participantNameUr)}</span>` : ''}
      </div>
      <p class="recognition">
        For exemplary dedication, consistent study participation, and meritorious performance in the Daily Islamic Study Quiz circle.
      </p>
    </section>
    <footer class="meta-grid">
      <div class="meta-box">
        <div class="meta-label">Rank / Position</div>
        <div class="meta-value">${escapeHtml(cert.rank)}</div>
      </div>
      <div class="meta-box">
        <div class="meta-label">Quiz Score</div>
        <div class="meta-value">${escapeHtml(cert.score)} / ${escapeHtml(cert.totalQuestions)}</div>
      </div>
      <div class="meta-box">
        <div class="meta-label">Study Book</div>
        <div class="meta-value">${escapeHtml(cert.bookName)}</div>
      </div>
      <div class="meta-box">
        <div class="meta-label">Issued Date</div>
        <div class="meta-value">${escapeHtml(cert.certificateDate)}</div>
      </div>
    </footer>
  </main>
</body>
</html>`;

  win.document.open();
  win.document.write(html);
  win.document.close();
  return true;
}

export async function uploadFoundationMediaFile(file: File, folder: string): Promise<string> {
  if (!isSupabaseConfigured) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
      reader.onerror = () => resolve('');
      reader.readAsDataURL(file);
    });
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const path = `${folder}/${Date.now()}-${safeName}`;
  const { error } = await supabaseAdmin.storage.from('foundation-media').upload(path, file, {
    upsert: false,
    contentType: file.type || 'application/octet-stream',
  });
  if (error) throw error;
  return supabase.storage.from('foundation-media').getPublicUrl(path).data.publicUrl;
}

export function calculateBookSessionTopWinners(
  session: BookQuizSession,
  participants: QuizParticipant[],
  sessionNumbersInBook: number[]
): BookSessionWinner[] {
  const relevant = participants.filter(
    (p) => sessionNumbersInBook.length === 0 || sessionNumbersInBook.includes(p.sessionNumber)
  );
  const byName = new Map<string, { name: string; correct: number; total: number }>();
  for (const p of relevant) {
    const key = p.name.trim().toLowerCase();
    const prev = byName.get(key) || { name: p.name, correct: 0, total: 0 };
    prev.total += 1;
    if (p.isCorrect) prev.correct += 1;
    byName.set(key, prev);
  }
  return Array.from(byName.values())
    .sort((a, b) => b.correct - a.correct || b.total - a.total || a.name.localeCompare(b.name))
    .slice(0, 10)
    .map((entry, idx) => ({
      id: `bw-${session.id}-${idx + 1}`,
      sessionId: session.id,
      rank: idx + 1,
      participantName: entry.name,
      bookTitle: session.bookTitle,
      correctAnswers: entry.correct,
      totalAnswers: entry.total,
      sessionEndedAt: session.endedAt || new Date().toISOString(),
    }));
}

export const WAZIFA_PARTS_META: {
  key: WazifaPartKey;
  label: string;
  field: keyof Pick<
    DailyWazifaItem,
    'duroodText' | 'astaghfirullahText' | 'ayatulKursiText' | 'subhanAllahiText'
  >;
  repeatCount: number;
}[] = [
  { key: 'durood', label: 'Durood Sharif', field: 'duroodText', repeatCount: 11 },
  { key: 'astaghfirullah', label: 'Astaghfirullah', field: 'astaghfirullahText', repeatCount: 11 },
  { key: 'ayatul_kursi', label: 'Ayatul Kursi', field: 'ayatulKursiText', repeatCount: 1 },
  {
    key: 'subhan_allahi',
    label: 'Subhan Allahi Wa Bihamdihi',
    field: 'subhanAllahiText',
    repeatCount: 3,
  },
];

// Suppress unused import lint if MonthlyIsaleSawabDua / PublishedQAItem / WelfareFundEntry referenced in AppContext
export type {
  DailyWazifaItem,
  MonthlyIsaleSawabDua,
  PublishedQAItem,
  WelfareFundEntry,
};
