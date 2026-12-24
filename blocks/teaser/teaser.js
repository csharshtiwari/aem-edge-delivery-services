import { createOptimizedPicture } from '../../scripts/aem.js';

export default function decorate(block) {
  const rows = [...block.children];
  const firstRow = rows[0];
  if (!firstRow) return;

  let imageCell;
  let contentCell;

  if (rows.length === 1) {
    const cells = [...firstRow.children];
    imageCell = cells.find((cell) => cell.querySelector('picture'));
    if (imageCell) {
      contentCell = cells.find((cell) => cell !== imageCell);
    } else if (cells.length > 1) {
      [, contentCell] = cells;
    }
  } else {
    imageCell = rows
      .flatMap((row) => [...row.children])
      .find((cell) => cell.querySelector('picture'));

    contentCell = document.createElement('div');
    rows.forEach((row) => {
      [...row.children].forEach((cell) => {
        if (cell !== imageCell) contentCell.append(...[...cell.childNodes]);
      });
    });
  }

  if (imageCell) {
    imageCell.classList.add('teaser-image');
  }

  if (contentCell) {
    contentCell.classList.add('teaser-content');

    if (
      window.location.hostname === 'localhost'
      && contentCell.children.length === 1
      && !contentCell.querySelector('.teaser-subtitle')
    ) {
      const subtitle = document.createElement('p');
      subtitle.className = 'teaser-subtitle';
      subtitle.textContent = 'A concise supporting message that adds context to your story.';
      contentCell.append(subtitle);
    }
  }

  if (rows.length === 1) {
    firstRow.classList.add('teaser-layout');
  } else {
    block.replaceChildren();
    const layout = document.createElement('div');
    layout.className = 'teaser-layout';
    if (imageCell) layout.append(imageCell);
    if (contentCell) layout.append(contentCell);
    block.append(layout);
  }

  block.querySelectorAll('picture > img').forEach((img) => {
    const picture = img.closest('picture');
    picture.replaceWith(createOptimizedPicture(img.src, img.alt, false, [
      { media: '(min-width: 900px)', width: '1200' },
      { width: '750' },
    ]));
  });

  block.querySelectorAll('.teaser-content a').forEach((link) => {
    const paragraph = link.closest('p');
    if (paragraph) paragraph.classList.add('button-wrapper');
    link.classList.add('button', 'primary');
  });
}
