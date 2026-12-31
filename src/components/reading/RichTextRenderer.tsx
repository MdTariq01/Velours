import React from 'react';
import type { JSONContent } from '@tiptap/react';
import { motion, useReducedMotion } from 'framer-motion';
import type { TypographyAnimationConfig } from '../../types/letter';

interface RichTextRendererProps {
  content: JSONContent | undefined;
  animationConfig?: TypographyAnimationConfig;
  replayKey?: number;
}

function renderMarks(text: string, marks?: JSONContent['marks'], key?: React.Key): React.ReactNode {
  if (!marks || marks.length === 0) return text;
  return marks.reduce<React.ReactNode>((acc, mark, idx) => {
    const k = `${key}-${idx}`;
    switch (mark.type) {
      case 'bold':
        return <strong key={k} className="font-semibold">{acc}</strong>;
      case 'italic':
        return <em key={k} className="italic">{acc}</em>;
      case 'underline':
        return <u key={k} className="underline underline-offset-4">{acc}</u>;
      case 'strike':
        return <s key={k} className="line-through opacity-75">{acc}</s>;
      default:
        return acc;
    }
  }, text);
}

function renderNode(node: JSONContent, index: number): React.ReactNode {
  const align = node.attrs?.textAlign as 'left' | 'center' | 'right' | 'justify' | undefined;
  const style: React.CSSProperties | undefined = align ? { textAlign: align } : undefined;

  switch (node.type) {
    case 'doc':
      return (
        <>
          {node.content?.map((child, i) => renderNode(child, i))}
        </>
      );
    case 'paragraph':
      return (
        <p key={index} style={style} className="min-h-[1em]">
          {node.content?.map((child, i) => renderNode(child, i))}
        </p>
      );
    case 'heading': {
      const level = (node.attrs?.level as number) || 2;
      const children = node.content?.map((child, i) => renderNode(child, i));
      if (level === 1) return <h1 key={index} style={style}>{children}</h1>;
      if (level === 3) return <h3 key={index} style={style}>{children}</h3>;
      return <h2 key={index} style={style}>{children}</h2>;
    }
    case 'bulletList':
      return (
        <ul key={index}>
          {node.content?.map((child, i) => renderNode(child, i))}
        </ul>
      );
    case 'orderedList':
      return (
        <ol key={index}>
          {node.content?.map((child, i) => renderNode(child, i))}
        </ol>
      );
    case 'listItem':
      return (
        <li key={index}>
          {node.content?.map((child, i) => renderNode(child, i))}
        </li>
      );
    case 'blockquote':
      return (
        <blockquote key={index}>
          {node.content?.map((child, i) => renderNode(child, i))}
        </blockquote>
      );
    case 'hardBreak':
      return <br key={index} />;
    case 'text':
      return renderMarks(node.text ?? '', node.marks, index);
    default:
      return node.content ? (
        <React.Fragment key={index}>
          {node.content.map((child, i) => renderNode(child, i))}
        </React.Fragment>
      ) : null;
  }
}

export const RichTextRenderer: React.FC<RichTextRendererProps> = ({
  content,
  animationConfig,
  replayKey = 0,
}) => {
  const prefersReducedMotion = useReducedMotion();
  if (!content) return null;

  const shouldAnimate =
    Boolean(animationConfig) &&
    animationConfig?.preset !== 'none' &&
    !prefersReducedMotion &&
    (animationConfig?.scope === 'all' || animationConfig?.scope === 'body');

  if (!shouldAnimate || !content.content) {
    return <div className="letter-prose">{renderNode(content, 0)}</div>;
  }

  const speedMult =
    animationConfig?.speed === 'slow' ? 1.5 : animationConfig?.speed === 'fast' ? 0.55 : 1;
  const baseDelay = (animationConfig?.startDelayMs || 0) / 1000 + 0.25;

  return (
    <div key={replayKey} className="letter-prose">
      {content.content.map((block, i) => (
        <motion.div
          key={`${replayKey}-${i}`}
          initial={{
            opacity: 0,
            y:
              animationConfig?.preset === 'soft-upward' ||
              animationConfig?.preset === 'line-by-line' ||
              animationConfig?.preset === 'handwriting'
                ? 10
                : 0,
            filter: animationConfig?.preset === 'blur-to-clear' ? 'blur(5px)' : 'blur(0px)',
          }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{
            duration: 0.55 * speedMult,
            delay: baseDelay + i * 0.18 * speedMult,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {renderNode(block, i)}
        </motion.div>
      ))}
    </div>
  );
};
