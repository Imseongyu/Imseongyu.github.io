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
// Preserve links to sections from the original single-page homepage.
const legacyPages = {
  '#about': 'about.html',
  '#education': 'education.html',
  '#publications': 'publications.html',
  '#contact': 'contact.html'
};
const redirectLegacySection = () => {
  const file = window.location.pathname.split('/').pop();
  if (file !== '' && file !== 'index.html') return;
  const destination = legacyPages[window.location.hash];
  if (destination) window.location.replace(destination);
};
window.addEventListener('hashchange', redirectLegacySection);
redirectLegacySection();
