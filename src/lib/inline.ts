/**
 * A very small inline markup for long-form content:
 * `**bold**`, `[anchor](route:pricing)` for a page of this site by route id,
 * and `[anchor](https://…)` or `[anchor](/path)` for any other address.
 */
export type InlinePart =
  | { kind: "text"; text: string }
  | { kind: "strong"; text: string }
  | { kind: "link"; text: string; route?: string; href?: string };

const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

export function parseInline(source: string): InlinePart[] {
  const parts: InlinePart[] = [];
  let last = 0;

  for (const match of source.matchAll(TOKEN)) {
    const at = match.index ?? 0;
    if (at > last) parts.push({ kind: "text", text: source.slice(last, at) });
    if (match[1] !== undefined) {
      parts.push({ kind: "strong", text: match[1] });
    } else {
      const text = match[2] ?? "";
      const target = match[3] ?? "";
      parts.push(
        target.startsWith("route:")
          ? { kind: "link", text, route: target.slice("route:".length) }
          : { kind: "link", text, href: target },
      );
    }
    last = at + match[0].length;
  }

  if (last < source.length) parts.push({ kind: "text", text: source.slice(last) });
  return parts;
}

/** The text without markup, for word counts and structured data. */
export function plainText(source: string) {
  return parseInline(source)
    .map((part) => part.text)
    .join("");
}
