// P002: Clean Greeting Formatter
// Difficulty: Easy · Solved via JS Quest

function formatGreeting(name) {
  // Trim whitespace and handle empty names
  const cleaned = name.trim();
  const target = cleaned.length > 0 ? cleaned : 'Learner';
  return `Hello, ${target}!`;
}

formatGreeting(" Ayesha ");
formatGreeting(" ");
