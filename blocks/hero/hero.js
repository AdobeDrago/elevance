/**
 * hero — full-width photo with an overlaid welcome block.
 * Blue Medicare Advantage (grs-provider): as in the source's `.welcome_content`, the h1 sits
 * on the photo and the rest of the copy (paragraphs + CTA) goes in a white card below it.
 * @param {Element} block The hero block element
 */
export default function decorate(block) {
  if (!document.body.classList.contains('grs-provider')) return;
  const content = block.querySelector(':scope > div:last-child > div');
  const heading = content?.querySelector(':scope > h1');
  if (!heading) return;
  const copy = document.createElement('div');
  copy.className = 'hero-copy';
  copy.append(...[...content.children].filter((el) => el !== heading));
  content.append(copy);
}
