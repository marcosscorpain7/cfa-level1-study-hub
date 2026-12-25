import React, { useMemo } from 'react';
import katex from 'katex';

export interface MathBlockProps {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

export function MathBlock({
  latex,
  displayMode = false,
  className = '',
}: MathBlockProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return latex;
    }
  }, [latex, displayMode]);

  if (displayMode) {
    return (
      <div
        className={`overflow-x-auto max-w-full py-1 ${className}`.trim()}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={`inline-block max-w-full align-baseline ${className}`.trim()}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

type Segment =
  | { type: 'text'; content: string }
  | { type: 'inline-math'; content: string }
  | { type: 'display-math'; content: string };

function isLikelyCurrencyInner(inner: string, nextCharAfterClose: string): boolean {
  if (!inner || inner.includes('\n')) return true;
  if (/^\s/.test(inner) || /\s$/.test(inner)) return true;
  // e.g. "$100-$200" or "$100/$200" where next char is a digit
  if (nextCharAfterClose && /\d/.test(nextCharAfterClose)) return true;
  // e.g. "$100 to $120" or "$1,000 and $2,500"
  if (/^\d[\d,.\s]*\s+[a-zA-Z]/.test(inner)) return true;
  // e.g. "$100+" followed by "$200" or bare "$100,"
  if (/^\d[\d,.]*[+\-*/,;:]?$/.test(inner) && !inner.includes('\\') && !/[a-zA-Z=^_{}]/.test(inner)) {
    // Pure number like "$1.96$" is allowed only if not immediately followed by currency word/digit,
    // while "$100," or "$1,000+" is currency.
    if (/[+,;:/-]$/.test(inner) || inner.includes(',')) return true;
  }
  return false;
}

function tokenizeInlineSegment(text: string): Segment[] {
  const segments: Segment[] = [];
  let i = 0;
  let buffer = '';

  const flushBuffer = () => {
    if (buffer.length > 0) {
      segments.push({ type: 'text', content: buffer });
      buffer = '';
    }
  };

  while (i < text.length) {
    const ch = text[i];

    // Escaped dollar sign \$
    if (ch === '\\' && text[i + 1] === '$') {
      buffer += '$';
      i += 2;
      continue;
    }

    if (ch === '$') {
      // Find next unescaped single '$' on the same line
      let closeIdx = -1;
      for (let j = i + 1; j < text.length; j++) {
        if (text[j] === '\n') break;
        if (text[j] === '\\' && text[j + 1] === '$') {
          j++;
          continue;
        }
        if (text[j] === '$') {
          closeIdx = j;
          break;
        }
      }

      if (closeIdx !== -1) {
        const inner = text.slice(i + 1, closeIdx);
        const nextChar = text[closeIdx + 1] ?? '';
        if (!isLikelyCurrencyInner(inner, nextChar)) {
          flushBuffer();
          segments.push({ type: 'inline-math', content: inner });
          i = closeIdx + 1;
          continue;
        }
      }
    }

    buffer += ch;
    i++;
  }

  flushBuffer();
  return segments;
}

function parseRichTextSegments(text: string): Segment[] {
  const segments: Segment[] = [];
  const displayRegex = /\$\$([\s\S]+?)\$\$/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = displayRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push(...tokenizeInlineSegment(text.slice(lastIndex, match.index)));
    }
    const expr = match[1].trim();
    if (expr) {
      segments.push({ type: 'display-math', content: expr });
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    segments.push(...tokenizeInlineSegment(text.slice(lastIndex)));
  }

  return segments;
}

function renderFormattedPlainText(text: string, keyPrefix: string): React.ReactNode {
  // Lightweight support for **bold** and `code` inside plain-text segments
  const parts = text.split(/(\*\*[^*\n]+\*\*|`[^`\n]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={`${keyPrefix}-b-${idx}`} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={`${keyPrefix}-c-${idx}`}
          className="px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[0.9em] font-mono"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={`${keyPrefix}-t-${idx}`}>{part}</React.Fragment>;
  });
}

export function RichText({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const segments = useMemo(() => parseRichTextSegments(text), [text]);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === 'display-math') {
          return <MathBlock key={`dm-${idx}`} latex={seg.content} displayMode />;
        }
        if (seg.type === 'inline-math') {
          return <MathBlock key={`im-${idx}`} latex={seg.content} displayMode={false} />;
        }
        return (
          <React.Fragment key={`txt-${idx}`}>
            {renderFormattedPlainText(seg.content, `seg-${idx}`)}
          </React.Fragment>
        );
      })}
    </span>
  );
}
