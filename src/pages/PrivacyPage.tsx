import { Fragment } from 'react';
import policy from '../content/privacy.md?raw';
import { inlineText, parseMarkdown, type Block, type Inline } from '../lib/markdown';
import { useReveal } from '../lib/hooks';
import PageHead from '../components/PageHead';
import Footer from '../components/Footer';
import { useScrollMotion } from '../lib/motion';

/**
 * The policy is a verbatim copy of docs/PRIVACY.md from the app repository.
 * Only the "Draft for review" note above the first section is left out here.
 */
function published(blocks: Block[]) {
  const firstSection = blocks.findIndex((b) => b.type === 'h2');
  return blocks.filter(
    (b, i) =>
      !(
        b.type === 'quote' &&
        (firstSection === -1 || i < firstSection) &&
        inlineText(b.inline).startsWith('Draft for review')
      ),
  );
}

const BLOCKS = published(parseMarkdown(policy));
const SPLIT = BLOCKS.findIndex((b) => b.type === 'h2');
const HEAD = SPLIT === -1 ? BLOCKS : BLOCKS.slice(0, SPLIT);
const BODY = SPLIT === -1 ? [] : BLOCKS.slice(SPLIT);

function Text({ inline }: { inline: Inline[] }) {
  return (
    <>
      {inline.map((part, i) => {
        if (part.kind === 'strong') return <strong key={i}>{part.text}</strong>;
        if (part.kind === 'placeholder')
          return (
            <mark key={i} className="legal__todo" title="To be filled in">
              {part.text}
            </mark>
          );
        return <Fragment key={i}>{part.text}</Fragment>;
      })}
    </>
  );
}

function render(block: Block, key: number) {
  switch (block.type) {
    case 'h1':
      return null; // The page title is drawn by the header below.
    case 'h2':
      return (
        <h2 key={key} className="display display--m legal__h2">
          {block.text}
        </h2>
      );
    case 'p':
      return (
        <p key={key}>
          <Text inline={block.inline} />
        </p>
      );
    case 'quote':
      return (
        <blockquote key={key}>
          <Text inline={block.inline} />
        </blockquote>
      );
    case 'ul':
      return (
        <ul key={key}>
          {block.items.map((item, i) => (
            <li key={i}>
              <Text inline={item} />
            </li>
          ))}
        </ul>
      );
  }
}

/** "FourSets privacy policy" → "Privacy policy": the wordmark above already says FourSets. */
function heading(title: Block | undefined) {
  const text = title?.type === 'h1' ? title.text.replace(/^FourSets\s+/i, '') : 'privacy policy';
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export default function PrivacyPage() {
  useScrollMotion('footer');
  const { ref, className } = useReveal<HTMLDivElement>(0.05);
  const title = HEAD.find((b) => b.type === 'h1');

  return (
    <>
      <PageHead />
      <main className="page">
        <article className="shell legal">
          <div ref={ref} className={`legal__head ${className}`}>
            <p className="eyebrow line">Legal</p>
            <h1 className="display display--l">
              <span className="mask-line">
                <span className="line" style={{ '--i': 1 } as React.CSSProperties}>
                  {heading(title)}
                </span>
              </span>
            </h1>
            <div className="legal__meta line" style={{ '--i': 2 } as React.CSSProperties}>
              {HEAD.map(render)}
            </div>
          </div>

          <div className="legal__body">{BODY.map(render)}</div>
        </article>
      </main>
      <Footer home={false} />
    </>
  );
}
