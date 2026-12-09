// Makes an older game release work as a public online server (STRIKE_OPEN=1): behind a hosting service's proxy,
// requests reach server.js from 127.0.0.1 with forwarding headers, which older releases treat as an invite-link
// tunnel and answer with "missing its invite key". Releases from v2.17.2 on support STRIKE_OPEN themselves, and
// then this script changes nothing.
import fs from 'node:fs';
const file = process.argv[2];
let s = fs.readFileSync(file, 'utf8');
if (s.includes('STRIKE_OPEN')) { console.log('server.js already supports STRIKE_OPEN'); process.exit(0); }
const swaps = [
  [/const isOwnPc = \(req\) => /, "const OPEN_SERVER = process.env.STRIKE_OPEN === '1';\nconst isOwnPc = (req) => !OPEN_SERVER && "],
  [/if \(viaTunnel\(req\)\) \{/, 'if (viaTunnel(req) && !OPEN_SERVER) {'],
  [/\(!viaTunnel\(req\) \|\| hasInvite\(req\)\)/, '(OPEN_SERVER || !viaTunnel(req) || hasInvite(req))'],
];
for (const [re, to] of swaps) {
  if (!re.test(s)) { console.error('open-patch: pattern not found: ' + re); process.exit(1); }
  s = s.replace(re, to);
}
fs.writeFileSync(file, s);
console.log('server.js patched for STRIKE_OPEN');
