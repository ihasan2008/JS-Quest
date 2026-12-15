// P002 — Attempt #1
// Status: PASSED (5/5) · 1ms
// Timestamp: 2026-12-06T17:15:59.234Z

function formatGreeting(name) {
  // Trim whitespace and handle empty names
  const cleaned = name.trim();
  const target = cleaned.length > 0 ? cleaned : 'Learner';
  return `Hello, ${target}!`;
}

formatGreeting(" Ayesha ");
formatGreeting(" ");
