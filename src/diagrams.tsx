const C = "var(--cobalt)";
const INK = "var(--ink)";

export function ProvidersDiagram() {
  const providers = ["openai", "anthropic", "gemini"];
  return (
    <svg viewBox="0 0 320 150" role="img" aria-label="Three LLM providers routed through one interface">
      {providers.map((name, i) => {
        const y = 28 + i * 47;
        return (
          <g key={name}>
            <path d={`M92 ${y} C 140 ${y}, 140 75, 182 75`} fill="none" stroke={C} strokeWidth="1.5" strokeDasharray={i === 1 ? "0" : "4 4"} />
            <rect x="8" y={y - 13} width="84" height="26" rx="13" fill="var(--paper)" stroke={INK} strokeWidth="1.2" />
            <text x="50" y={y + 4} textAnchor="middle" fontSize="11" fontFamily="var(--mono)" fill={INK}>{name}</text>
          </g>
        );
      })}
      <circle cx="200" cy="75" r="20" fill={C} />
      <circle cx="200" cy="75" r="30" fill="none" stroke={C} strokeWidth="1" strokeDasharray="2 4" />
      <line x1="230" y1="75" x2="262" y2="75" stroke={INK} strokeWidth="1.5" />
      <rect x="262" y="61" width="50" height="28" rx="6" fill={INK} />
      <text x="287" y="79" textAnchor="middle" fontSize="11" fontFamily="var(--mono)" fill="var(--paper)">app</text>
    </svg>
  );
}




export function ChannelsDiagram() {
  const channels = ["whatsapp +56 9 1111", "whatsapp +56 9 2222", "instagram @project"];
  return (
    <svg viewBox="0 0 360 150" role="img" aria-label="Several WhatsApp numbers and Instagram routed through one channel router">
      {channels.map((name, i) => {
        const y = 28 + i * 47;
        return (
          <g key={name}>
            <rect x="4" y={y - 13} width="150" height="26" rx="13" fill="var(--paper)" stroke={INK} strokeWidth="1.2" />
            <text x="79" y={y + 4} textAnchor="middle" fontSize="10" fontFamily="var(--mono)" fill={INK}>{name}</text>
            <path d={`M154 ${y} C 190 ${y}, 190 75, 222 75`} fill="none" stroke={C} strokeWidth="1.5" />
          </g>
        );
      })}
      <rect x="222" y="57" width="72" height="36" rx="18" fill={C} />
      <text x="258" y="79" textAnchor="middle" fontSize="10" fontFamily="var(--mono)" fill="var(--paper)">router</text>
      <line x1="294" y1="75" x2="318" y2="75" stroke={INK} strokeWidth="1.5" />
      <rect x="318" y="57" width="36" height="36" rx="8" fill={INK} />
      <path d="M327 70 h18 M327 76 h12 M327 82 h15" stroke="var(--paper)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

