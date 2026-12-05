export interface TextRun {
  text: string;
  italic?: boolean;
  bold?: boolean;
  underline?: boolean;
  isBreak?: boolean;
}

export function parseInlineRuns(raw: string): TextRun[] {
  const tokenRegex = /(<\/?(?:em|i|strong|b|u)>|<br\s*\/?>)/gi;
  const parts = raw.split(tokenRegex);
  const runs: TextRun[] = [];
  let italic = false;
  let bold = false;
  let underline = false;

  for (const part of parts) {
    if (!part) continue;
    const lower = part.toLowerCase();
    if (lower === '<em>' || lower === '<i>') {
      italic = true;
    } else if (lower === '</em>' || lower === '</i>') {
      italic = false;
    } else if (lower === '<strong>' || lower === '<b>') {
      bold = true;
    } else if (lower === '</strong>' || lower === '</b>') {
      bold = false;
    } else if (lower === '<u>') {
      underline = true;
    } else if (lower === '</u>') {
      underline = false;
    } else if (/^<br\s*\/?>$/.test(lower)) {
      runs.push({ text: '', isBreak: true });
    } else {
      runs.push({ text: part, italic, bold, underline });
    }
  }
  return runs;
}

export function getPlainTextFromRuns(runs: TextRun[]): string {
  return runs.map((r) => (r.isBreak ? '' : r.text)).join('');
}

function normalizeCharForMatch(ch: string): string {
  if (ch === '’' || ch === '‘') return "'";
  if (ch === '“' || ch === '”') return '"';
  if (ch === '–' || ch === '—') return '-';
  return ch.toLowerCase();
}

export function findNormalizedEvidenceRanges(
  plainText: string,
  evidenceList: string[]
): Array<{ start: number; end: number }> {
  if (!evidenceList.length || !plainText) return [];
  let normStr = '';
  const idxMap: number[] = [];
  let lastWasSpace = false;

  for (let i = 0; i < plainText.length; i++) {
    const ch = plainText[i];
    if (/\s/.test(ch)) {
      if (!lastWasSpace && normStr.length > 0) {
        normStr += ' ';
        idxMap.push(i);
        lastWasSpace = true;
      }
    } else {
      normStr += normalizeCharForMatch(ch);
      idxMap.push(i);
      lastWasSpace = false;
    }
  }

  const ranges: Array<{ start: number; end: number }> = [];
  for (const ev of evidenceList) {
    const cleanEv = ev
      .replace(/<[^>]+>/g, '')
      .replace(/[’‘]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/[–—]/g, '-')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
    if (!cleanEv) continue;

    let searchFrom = 0;
    while (searchFrom < normStr.length) {
      const idx = normStr.indexOf(cleanEv, searchFrom);
      if (idx === -1) break;
      const rawStart = idxMap[idx];
      const lastNormPos = idx + cleanEv.length - 1;
      const rawEnd = (idxMap[lastNormPos] ?? rawStart) + 1;
      ranges.push({ start: rawStart, end: rawEnd });
      searchFrom = idx + cleanEv.length;
    }
  }
  return ranges;
}
