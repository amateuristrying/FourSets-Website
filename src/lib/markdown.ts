/**
 * A deliberately small Markdown reader for the legal pages (`src/content/*.md`).
 *
 * It understands what those documents use and nothing more: `#`/`##` headings,
 * paragraphs, `- ` lists (with indented continuation lines), `> ` quotes and
 * `**bold**`. Text in [square brackets] is returned as a placeholder so pages
 * can highlight fields that still need filling in.
 *
 * It returns data, not HTML, so the page renders it as React elements and
 * nothing is injected as markup.
 */

export type Inline =
  | { kind: 'text'; text: string }
  | { kind: 'strong'; text: string }
  | { kind: 'placeholder'; text: string };

export type Block =
  | { type: 'h1'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'p'; inline: Inline[] }
  | { type: 'ul'; items: Inline[][] }
  | { type: 'quote'; inline: Inline[] };

const INLINE = /\*\*(.+?)\*\*|\[([^\]]+)\]/g;

export function parseInline(source: string): Inline[] {
  const out: Inline[] = [];
  let last = 0;
  for (const m of source.matchAll(INLINE)) {
    const at = m.index ?? 0;
    if (at > last) out.push({ kind: 'text', text: source.slice(last, at) });
    if (m[1] !== undefined) out.push({ kind: 'strong', text: m[1] });
    else out.push({ kind: 'placeholder', text: `[${m[2]}]` });
    last = at + m[0].length;
  }
  if (last < source.length) out.push({ kind: 'text', text: source.slice(last) });
  return out;
}

export function parseMarkdown(source: string): Block[] {
  const blocks: Block[] = [];
  let para: string[] = [];
  let quote: string[] = [];
  let items: string[] | null = null;

  const flush = () => {
    if (para.length) blocks.push({ type: 'p', inline: parseInline(para.join(' ')) });
    if (quote.length) blocks.push({ type: 'quote', inline: parseInline(quote.join(' ')) });
    if (items) blocks.push({ type: 'ul', items: items.map(parseInline) });
    para = [];
    quote = [];
    items = null;
  };

  for (const raw of source.replace(/\r\n?/g, '\n').split('\n')) {
    const line = raw.trimEnd();
    const text = line.trim();

    if (!text) {
      flush();
    } else if (text.startsWith('## ')) {
      flush();
      blocks.push({ type: 'h2', text: text.slice(3).trim() });
    } else if (text.startsWith('# ')) {
      flush();
      blocks.push({ type: 'h1', text: text.slice(2).trim() });
    } else if (text.startsWith('>')) {
      if (!quote.length) flush();
      quote.push(text.replace(/^>\s?/, ''));
    } else if (text.startsWith('- ')) {
      if (!items) flush();
      items = items ?? [];
      items.push(text.slice(2));
    } else if (items && /^\s/.test(line)) {
      // Indented continuation of the previous list item.
      items[items.length - 1] += ` ${text}`;
    } else {
      // A line that opens with a bold label ("**Contact:** …") starts its own
      // paragraph, so a stack of labelled fields doesn't run together.
      if (para.length && text.startsWith('**')) flush();
      if (items || quote.length) flush();
      para.push(text);
    }
  }
  flush();
  return blocks;
}

export function inlineText(inline: Inline[]) {
  return inline.map((i) => i.text).join('');
}

/** Every [bracketed] field still waiting to be filled in, in reading order, without repeats. */
export function placeholders(blocks: Block[]) {
  const found = new Set<string>();
  const scan = (inline: Inline[]) =>
    inline.forEach((i) => i.kind === 'placeholder' && found.add(i.text));
  for (const b of blocks) {
    if (b.type === 'p' || b.type === 'quote') scan(b.inline);
    if (b.type === 'ul') b.items.forEach(scan);
  }
  return [...found];
}
