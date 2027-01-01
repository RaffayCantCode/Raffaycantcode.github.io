export const achievements = [
  { id: 'COIN_OP', title: 'First Boot', hint: 'Browse the project archive or drop a coin.', points: 50 },
  { id: 'MEET_RIKO', title: 'Local Companion', hint: 'Open the Riko AI specification sheet.', points: 100 },
  { id: 'TERMINAL_HACKER', title: 'Shell Operator', hint: 'Execute a command inside the PVM terminal.', points: 75 },
  { id: 'ARCADE_PRO', title: '50-Point Run', hint: 'Score 50+ in Token Catch on the monitor.', points: 150 },
  { id: 'SKILL_INSPECTOR', title: 'Cross-Reference', hint: 'Select any tool in the stack matrix to filter work.', points: 50 },
  { id: 'KONAMI_LEGEND', title: 'Service Menu', hint: 'Konami sequence on keyboard (or 5× tap on top-left mark).', points: 300 },
];

export const achievementById = Object.fromEntries(achievements.map((a) => [a.id, a]));

export const themes = [
  { id: 'carbon', label: 'Matte Carbon', short: 'CARBON', mode: 'dark' },
  { id: 'field', label: 'Field Putty', short: 'FIELD', mode: 'light' },
];
