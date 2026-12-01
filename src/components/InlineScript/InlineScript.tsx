/**
 * A script that runs while the browser parses the server HTML (before the first paint), e.g. the theme script.
 * It renders as `text/javascript` on the server and `text/plain` on the client, so React doesn't warn about
 * rendering a <script> and never runs it twice. See Next's "Preventing flash before hydration" guide.
 * Static code only: never interpolate user data into `html`.
 */
export default function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
