export default function decorate(block) {
  const layout = block.firstElementChild;
  if (layout) layout.classList.add('energy-hero-layout');
}
