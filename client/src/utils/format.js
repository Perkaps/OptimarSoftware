export const hm = t => new Date(t).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
export const clock = ms => { const s = Math.max(0, Math.floor(ms / 1000)), p = n => String(n).padStart(2, '0'); return `${p(Math.floor(s / 3600))}:${p(Math.floor(s % 3600 / 60))}:${p(s % 60)}`; };
