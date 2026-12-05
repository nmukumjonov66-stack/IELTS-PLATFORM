import * as pdfjsLib from 'pdfjs-dist/build/pdf.mjs';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import mammoth from 'mammoth';
import { ArticleSourceType } from '../types/ielts';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export interface ParsedArticleDocument {
  title: string;
  subtitle: string;
  sourceType: ArticleSourceType;
  paragraphs: string[];
  wordCount: number;
  estimatedMins: number;
}

export function cleanAndSplitParagraphs(rawText: string): string[] {
  const normalized = rawText
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/\u00a0/g, ' ')
    .replace(/([a-z])-\n([a-z])/gi, '$1$2');

  const rawBlocks = normalized
    .split(/\n{2,}/)
    .map((block) =>
      block
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .join(' ')
        .replace(/\s{2,}/g, ' ')
        .trim()
    )
    .filter((b) => b.length > 0);

  if (rawBlocks.length > 1) {
    return rawBlocks.slice(0, 150);
  }

  // Fallback: split single-newline text when no double newlines exist
  const singleLines = normalized
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  if (singleLines.length > 1) {
    const grouped: string[] = [];
    let buffer = '';
    for (const line of singleLines) {
      buffer = buffer ? `${buffer} ${line}` : line;
      if (/[.!?]["”']?$/.test(line) && buffer.length >= 220) {
        grouped.push(buffer.trim());
        buffer = '';
      }
    }
    if (buffer.trim()) grouped.push(buffer.trim());
    return grouped.slice(0, 150);
  }

  return rawBlocks.length > 0 ? rawBlocks : [''];
}

export function splitIntoParagraphs(rawText: string): string[] {
  return cleanAndSplitParagraphs(rawText).filter((p) => p.length > 0);
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 1;
  return Math.max(1, trimmed.split(/\s+/).filter(Boolean).length);
}

export function estimateReadingMinutes(wordCount: number): number {
  return Math.max(1, Math.ceil(wordCount / 200));
}

export function computeWordMetrics(paragraphs: string[]): {
  wordCount: number;
  estimatedMins: number;
} {
  const wordCount = countWords(paragraphs.join(' '));
  const estimatedMins = estimateReadingMinutes(wordCount);
  return { wordCount, estimatedMins };
}

function inferTitleFromFilename(fileName: string): string {
  const base = fileName.replace(/\.(pdf|docx|txt|md)$/i, '');
  return base
    .replace(/[_-]+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim()
    .slice(0, 180) || 'Uploaded Article';
}

async function extractPdfText(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buffer) });
  const pdf = await loadingTask.promise;
  const pageTexts: string[] = [];

  for (let p = 1; p <= pdf.numPages; p++) {
    const page = await pdf.getPage(p);
    const content = await page.getTextContent();
    const lines: string[] = [];
    let currentLine = '';
    let lastY: number | null = null;

    for (const item of content.items) {
      if (!item || typeof item !== 'object' || !('str' in item)) continue;
      const textItem = item as { str: string; transform?: number[]; hasEOL?: boolean };
      const y = Array.isArray(textItem.transform) ? Math.round(textItem.transform[5] ?? 0) : null;

      if (lastY !== null && y !== null && Math.abs(y - lastY) > 14) {
        if (currentLine.trim()) lines.push(currentLine.trim());
        if (Math.abs(y - lastY) > 22) lines.push('');
        currentLine = textItem.str;
      } else {
        currentLine += (currentLine && !currentLine.endsWith(' ') && !textItem.str.startsWith(' ') ? ' ' : '') + textItem.str;
      }

      if (textItem.hasEOL) {
        if (currentLine.trim()) lines.push(currentLine.trim());
        currentLine = '';
      }
      if (y !== null) lastY = y;
    }

    if (currentLine.trim()) lines.push(currentLine.trim());
    pageTexts.push(lines.join('\n'));
  }

  return pageTexts.join('\n\n');
}

async function extractDocxText(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer: buffer });
  return result.value || '';
}

export async function parseUploadedArticleFile(file: File): Promise<ParsedArticleDocument> {
  const lower = file.name.toLowerCase();
  let sourceType: ArticleSourceType = 'txt';
  let rawText = '';

  if (lower.endsWith('.pdf')) {
    sourceType = 'pdf';
    rawText = await extractPdfText(file);
  } else if (lower.endsWith('.docx')) {
    sourceType = 'docx';
    rawText = await extractDocxText(file);
  } else if (lower.endsWith('.txt') || lower.endsWith('.md')) {
    sourceType = 'txt';
    rawText = await file.text();
  } else {
    throw new Error('Unsupported file format. Please upload a PDF, DOCX, or TXT file.');
  }

  const paragraphs = cleanAndSplitParagraphs(rawText).filter((p) => p.length > 0);
  if (paragraphs.length === 0) {
    throw new Error('No readable text could be extracted from this file. If it is a scanned PDF, try pasting the text manually.');
  }

  let title = inferTitleFromFilename(file.name);
  let bodyParagraphs = paragraphs;

  // If the first extracted paragraph looks like a short document title, promote it
  if (paragraphs.length > 1 && paragraphs[0].length <= 120 && !/[.!?]$/.test(paragraphs[0])) {
    title = paragraphs[0].slice(0, 180);
    bodyParagraphs = paragraphs.slice(1);
  }

  const finalParagraphs = bodyParagraphs.slice(0, 150);
  const { wordCount, estimatedMins } = computeWordMetrics(finalParagraphs);

  return {
    title,
    subtitle: `Imported from ${file.name} · ${wordCount.toLocaleString()} words`,
    sourceType,
    paragraphs: finalParagraphs,
    wordCount,
    estimatedMins,
  };
}
