const B32 = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
export function encodeTime10(ms) {
  let t = ms, s = '';
  for (let i = 0; i < 10; i++) { s = B32[t % 32] + s; t = Math.floor(t / 32); }
  return s;
}
