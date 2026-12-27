// Minimal progressive enhancement only — the page is fully usable with JS disabled.

// Keep the footer year current without needing a manual edit each January.
document.getElementById('year').textContent = new Date().getFullYear();
