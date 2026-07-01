import DOMPurify from 'dompurify'

export function sanitizeHtml(html: string): string {
  if (import.meta.server) return html
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a', 'p', 'br', 'ul', 'ol', 'li', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'span', 'div', 'blockquote'],
    ALLOWED_ATTR: ['href', 'target', 'rel', 'class'],
  })
}
