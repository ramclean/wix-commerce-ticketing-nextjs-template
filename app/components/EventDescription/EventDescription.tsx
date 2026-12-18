import { Fragment, ReactNode } from 'react';
import type { wixEventsV2 } from '@wix/events';

// Wix returns the current Ricos document alongside the legacy HTML field.
// The installed SDK's V3Event type predates the description property.
type RichNode = {
  type?: string;
  nodes?: RichNode[];
  headingData?: { level?: number };
  textData?: {
    text?: string;
    decorations?: {
      type?: string;
      linkData?: { link?: { url?: string; target?: string } };
    }[];
  };
};

function renderNode(node: RichNode, key: number): ReactNode {
  const children = node.nodes?.map(renderNode);
  switch (node.type) {
    case 'TEXT': {
      let content: ReactNode = node.textData?.text ?? '';
      for (const decoration of node.textData?.decorations ?? []) {
        if (decoration.type === 'BOLD') content = <strong>{content}</strong>;
        if (decoration.type === 'ITALIC') content = <em>{content}</em>;
        if (decoration.type === 'UNDERLINE') content = <u>{content}</u>;
        const link = decoration.linkData?.link;
        if (
          decoration.type === 'LINK' &&
          link?.url &&
          /^(https?:|mailto:|tel:)/i.test(link.url)
        ) {
          content = (
            <a
              href={link.url}
              target={link.target === 'BLANK' ? '_blank' : undefined}
              rel={link.target === 'BLANK' ? 'noopener noreferrer' : undefined}
            >
              {content}
            </a>
          );
        }
      }
      return <Fragment key={key}>{content}</Fragment>;
    }
    case 'PARAGRAPH':
      return <p key={key}>{children}</p>;
    case 'HEADING':
      return (
        <h3 key={key} className="font-bold">
          {children}
        </h3>
      );
    case 'BULLETED_LIST':
      return (
        <ul key={key} className="list-disc pl-6">
          {children}
        </ul>
      );
    case 'ORDERED_LIST':
      return (
        <ol key={key} className="list-decimal pl-6">
          {children}
        </ol>
      );
    case 'LIST_ITEM':
      return <li key={key}>{children}</li>;
    case 'BLOCKQUOTE':
      return (
        <blockquote key={key} className="border-l-2 pl-4">
          {children}
        </blockquote>
      );
    case 'DIVIDER':
      return <hr key={key} />;
    default:
      return <Fragment key={key}>{children}</Fragment>;
  }
}

function getDescription(event: wixEventsV2.V3Event) {
  return (
    event as wixEventsV2.V3Event & {
      description?: { nodes?: RichNode[] } | null;
    }
  ).description;
}

export function hasEventDescription(event: wixEventsV2.V3Event) {
  const hasText = (node: RichNode): boolean =>
    !!node.textData?.text?.trim() || !!node.nodes?.some(hasText);
  return !!getDescription(event)?.nodes?.some(hasText);
}

export function EventDescription({ event }: { event: wixEventsV2.V3Event }) {
  const description = getDescription(event);

  if (description?.nodes && hasEventDescription(event)) {
    return (
      <div className="event-description whitespace-pre-wrap break-words [&_a]:underline [&_a]:underline-offset-2 [&_p]:mb-4">
        {description.nodes.map(renderNode)}
      </div>
    );
  }

  return (
    <p className="text-sm opacity-75">No event description available yet.</p>
  );
}
