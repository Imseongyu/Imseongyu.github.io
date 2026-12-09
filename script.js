const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
const copyButton = document.getElementById('citation-copy');
if (copyButton) copyButton.hidden = false;
copyButton?.addEventListener('click', async () => {
  const citation = document.getElementById('citation-text');
  const status = document.getElementById('citation-status');
  try {
    await navigator.clipboard.writeText(citation.textContent.trim().replace(/\s+/g, ' '));
    status.textContent = 'Citation copied.';
  } catch {
    status.textContent = 'Select the citation above to copy it manually.';
  }
});
// Preserve the original publications link while Home retains the other sections.
const redirectLegacyPublications = () => {
  const file = window.location.pathname.split('/').pop();
  if ((file === '' || file === 'index.html') && window.location.hash === '#publications') {
    window.location.replace('publications.html');
  }
};
window.addEventListener('hashchange', redirectLegacyPublications);
redirectLegacyPublications();
