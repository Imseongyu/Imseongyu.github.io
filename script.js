// The citation remains available in <details> without JavaScript or clipboard access.
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
const copyButton = document.getElementById('citation-copy');
copyButton?.addEventListener('click', async () => {
  const citation = document.getElementById('citation-text');
  const status = document.getElementById('citation-status');
  try {
    await navigator.clipboard.writeText(citation.textContent.trim());
    status.textContent = 'Citation copied.';
  } catch {
    citation.closest('details').open = true;
    status.textContent = 'Select the citation above to copy it manually.';
  }
});
{
  const links = [...document.querySelectorAll('nav a[href^="#"]')];
  const sections = [...document.querySelectorAll('main section[id]')];
  const updateNavigation = () => {
    const position = window.scrollY + 160;
    let current = sections[0];
    for (const section of sections) {
      if (section.offsetTop <= position) current = section;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1];
    }
    for (const link of links) {
      const active = link.hash === '#' + current.id;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };
  let scheduled = false;
  window.addEventListener('scroll', () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => { updateNavigation(); scheduled = false; });
  }, { passive: true });
  window.addEventListener('resize', updateNavigation);
  updateNavigation();
}
