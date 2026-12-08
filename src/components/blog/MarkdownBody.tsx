import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/*
 * Renders the small Markdown subset used by blog posts:
 *   ## / ### headings, paragraphs, "- " bullet lists, "1. " numbered lists,
 *   **bold**, *italic*, [links](https://… or /path), and images on a line of
 *   their own: ![alt text](/blog/file.webp). Images must be files of this site
 *   (a path starting with "/") saved at 1600x900, like the cover.
 * Everything is built as React elements (never raw HTML), so post text cannot
 * inject markup. Anything else is shown as plain text.
 */

const IMAGE = /^!\[([^\]]+)\]\((\/[^/)\s][^)\s]*)\)$/;

const INLINE = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)\s]+\))/g;

function renderInline(text: string): ReactNode[] {
  return text.split(INLINE).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={index} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
    if (link) {
      const [, label, href] = link;
      const className = "font-medium text-primary underline underline-offset-2";
      if (href.startsWith("/") && !href.startsWith("//")) {
        return (
          <Link key={index} href={href} className={className}>
            {label}
          </Link>
        );
      }
      if (/^https:\/\//.test(href)) {
        return (
          <a
            key={index}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={className}
          >
            {label}
          </a>
        );
      }
      return label; // anything else (javascript:, mailto:, …) is shown as plain text
    }
    return part;
  });
}

export function MarkdownBody({ source }: { source: string }) {
  const blocks = source.trim().split(/\n{2,}/);
  return (
    <div className="space-y-5 text-lg leading-relaxed text-graphite">
      {blocks.map((block, index) => {
        const lines = block.split("\n");
        const first = lines[0];

        if (first.startsWith("### ")) {
          return (
            <h3 key={index} className="pt-2 text-xl font-semibold text-ink">
              {renderInline(first.slice(4))}
            </h3>
          );
        }
        if (first.startsWith("## ")) {
          return (
            <h2
              key={index}
              className="pt-6 font-display text-2xl leading-tight font-semibold text-ink md:text-3xl"
            >
              {renderInline(first.slice(3))}
            </h2>
          );
        }
        if (lines.every((line) => line.startsWith("- "))) {
          return (
            <ul key={index} className="list-disc space-y-2 pl-6">
              {lines.map((line, i) => (
                <li key={i}>{renderInline(line.slice(2))}</li>
              ))}
            </ul>
          );
        }
        if (lines.every((line) => /^\d+\. /.test(line))) {
          return (
            <ol key={index} className="list-decimal space-y-2 pl-6">
              {lines.map((line, i) => (
                <li key={i}>{renderInline(line.replace(/^\d+\. /, ""))}</li>
              ))}
            </ol>
          );
        }
        const image = lines.length === 1 ? IMAGE.exec(first.trim()) : null;
        if (image) {
          const [, alt, src] = image;
          return (
            <figure key={index} className="py-2">
              <Image
                src={src}
                alt={alt}
                width={1600}
                height={900}
                sizes="(min-width: 768px) 768px, 100vw"
                className="aspect-video w-full rounded-card object-cover"
              />
            </figure>
          );
        }
        return <p key={index}>{renderInline(lines.join(" "))}</p>;
      })}
    </div>
  );
}
