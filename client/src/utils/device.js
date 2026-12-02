export const deviceId = () => {
  let i = localStorage.getItem('opt_dev');
  if (!i) { i = crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2); localStorage.setItem('opt_dev', i); }
  return i;
};
export const deviceInfo = async () => {
  const n = navigator, c = n.connection || {}; let bat;
  try { bat = Math.round((await n.getBattery()).level * 100); } catch { /* no disponible */ }
  return { id: deviceId(), ua: n.userAgent, plat: n.userAgentData?.platform || n.platform, lang: n.language, scr: screen.width + 'x' + screen.height, tz: Intl.DateTimeFormat().resolvedOptions().timeZone, cores: n.hardwareConcurrency, ram: n.deviceMemory, net: c.effectiveType, online: n.onLine, bat };
};
export const getPosition = () => new Promise(r => navigator.geolocation
  ? navigator.geolocation.getCurrentPosition(p => r(p.coords), () => r(null), { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 })
  : r(null));
