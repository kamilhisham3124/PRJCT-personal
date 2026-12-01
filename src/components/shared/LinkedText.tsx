import React from "react";
import { tokenizeEntityText } from "../../lib/utils/entityLinks";

export interface LinkedTextProps {
  text: string;
}

export function LinkedText({ text }: LinkedTextProps) {
  const segments = tokenizeEntityText(text);

  return (
    <>
      {segments.map((seg, idx) =>
        seg.entity ? (
          <a
            key={`${seg.entity.id}-${idx}`}
            href={seg.entity.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${seg.text}, official website (opens in a new tab)`}
            className="text-inherit no-underline py-0.5 -my-0.5 rounded-sm transition-colors hover:text-fg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
          >
            {seg.text}
          </a>
        ) : (
          <React.Fragment key={idx}>{seg.text}</React.Fragment>
        )
      )}
    </>
  );
}
