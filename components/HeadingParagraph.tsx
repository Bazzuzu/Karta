import type { ReactNode } from "react";

export type HeadingParagraphSize = "lg" | "md" | "sm";

interface HeadingParagraphProps {
  size?: HeadingParagraphSize;
  as?: "h1" | "h2" | "h3" | "h4";
  id?: string;
  tabIndex?: number;
  tags?: ReactNode;
  heading: ReactNode;
  paragraph?: ReactNode;
  className?: string;
}

const SIZE_STYLES: Record<
  HeadingParagraphSize,
  {
    root: string;
    tagsRow: string;
    heading: string;
    paragraph: string;
  }
> = {
  lg: {
    root: "gap-2",
    tagsRow: "gap-2",
    heading: "type-heading-lg",
    paragraph: "type-body-lg",
  },
  md: {
    root: "gap-1",
    tagsRow: "flex-wrap gap-2",
    heading: "type-heading-md",
    paragraph: "type-body-md",
  },
  sm: {
    root: "gap-0.5",
    tagsRow: "gap-2 pb-1",
    heading: "type-heading-sm",
    paragraph: "type-body-md",
  },
};

export function HeadingTag({
  size = "lg",
  children,
  className = "",
}: {
  size?: HeadingParagraphSize;
  children: ReactNode;
  className?: string;
}) {
  const padding =
    size === "lg"
      ? "px-3 py-1"
      : size === "md"
        ? "px-3 py-0.5"
        : "px-2 py-0.5";
  return (
    <span
      className={`type-label inline-flex items-center rounded-chip bg-text text-bg ${padding} ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Reusable Tag + Heading + Paragraph block synced with Figma component
 * "Heading & Paragraph" (node-id=4:26, sizes: LG / MD / SM).
 */
export default function HeadingParagraph({
  size = "lg",
  as: Tag = "h2",
  id,
  tabIndex,
  tags,
  heading,
  paragraph,
  className = "",
}: HeadingParagraphProps) {
  const s = SIZE_STYLES[size];
  return (
    <div className={`flex flex-col items-start ${s.root} ${className}`}>
      {tags && (
        <div className={`flex w-full items-start ${s.tagsRow}`}>{tags}</div>
      )}
      <Tag
        id={id}
        tabIndex={tabIndex}
        className={`w-full font-display text-text ${s.heading}`}
      >
        {heading}
      </Tag>
      {paragraph && (
        <p className={`w-full text-text ${s.paragraph}`}>{paragraph}</p>
      )}
    </div>
  );
}
