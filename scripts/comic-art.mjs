// numawiki — comic-style vector art generator.
// Flat brand colours + thick black outline (comic book / "revista em quadrinhos").
// Run: node scripts/comic-art.mjs  →  writes public/images/comic/*.svg
import { writeFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images', 'comic')
mkdirSync(OUT, { recursive: true })

const K = '#0a0a0a'      // ink
const O = '#ee6f22'      // orange
const G = '#93FF78'      // green
const P = '#734578'      // purple
const C = '#fffdf7'      // paper
const W = '#ffffff'
const PT = '#ead9ec'     // purple tint
const OT = '#fde3d2'     // orange tint

const s = (w = 5) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`
const svg = (body, w = 200, h = 200) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none">${body}</svg>\n`
const sparkle = (x, y, r, fill = C, w = 4) =>
  `<path d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z" fill="${fill}" ${s(w)}/>`
const hl = (d, w = 5) => `<path d="${d}" stroke="${W}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`

function cube(cx, cy, r, top, left, right, w = 5) {
  const a = (r * 0.866).toFixed(1)
  return [
    `<path d="M${cx} ${cy - r}L${cx + +a} ${cy - r / 2}L${cx} ${cy}L${cx - a} ${cy - r / 2}Z" fill="${top}" ${s(w)}/>`,
    `<path d="M${cx - a} ${cy - r / 2}L${cx} ${cy}L${cx} ${cy + r}L${cx - a} ${cy + r / 2}Z" fill="${left}" ${s(w)}/>`,
    `<path d="M${cx} ${cy}L${cx + +a} ${cy - r / 2}L${cx + +a} ${cy + r / 2}L${cx} ${cy + r}Z" fill="${right}" ${s(w)}/>`,
  ].join('')
}

function gearPath(cx, cy, ro, ri, teeth) {
  const pts = []
  for (let i = 0; i < teeth * 4; i++) {
    const ang = (i / (teeth * 4)) * Math.PI * 2
    const r = (i % 4 < 2) ? ro : ri
    pts.push(`${(cx + Math.cos(ang) * r).toFixed(1)} ${(cy + Math.sin(ang) * r).toFixed(1)}`)
  }
  return `M${pts.join('L')}Z`
}

function burstPath(cx, cy, ro, ri, n) {
  const pts = []
  for (let i = 0; i < n * 2; i++) {
    const ang = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2
    const r = i % 2 ? ri : ro * (0.86 + 0.14 * ((i * 7) % 3) / 2)
    pts.push(`${(cx + Math.cos(ang) * r).toFixed(1)} ${(cy + Math.sin(ang) * r).toFixed(1)}`)
  }
  return `M${pts.join('L')}Z`
}

const coin = (x, y, r, fill = O) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${s()}/><circle cx="${x}" cy="${y}" r="${r * 0.68}" ${s(3.5)}/>` +
  sparkle(x, y, r * 0.42, C, 3)

// ─── Section illustrations (200×200) ─────────────────────────────────────────
const art = {}

art.intro = svg(`
<path d="M28 126A72 72 0 0 1 172 126H158A58 58 0 0 0 42 126Z" fill="${O}" ${s()}/>
<path d="M42 126A58 58 0 0 1 158 126H144A44 44 0 0 0 56 126Z" fill="${G}" ${s()}/>
<path d="M56 126A44 44 0 0 1 144 126H130A30 30 0 0 0 70 126Z" fill="${P}" ${s()}/>
<path d="M12 132V182Q58 170 100 190Q142 170 188 182V132Z" fill="${P}" ${s()}/>
<path d="M20 124Q60 110 100 130V182Q60 162 20 174Z" fill="${C}" ${s()}/>
<path d="M180 124Q140 110 100 130V182Q140 162 180 174Z" fill="${C}" ${s()}/>
<path d="M34 138Q58 131 84 141M34 152Q58 145 84 155M116 141Q142 131 166 138M116 155Q142 145 166 152" ${s(3.5)}/>
${sparkle(34, 48, 14, G)}${sparkle(170, 40, 11, C)}${sparkle(152, 78, 7, O)}`)

art.glossary = svg(`
<path d="M100 20V8M69 28L62 16M131 28L138 16M46 51L34 44M154 51L166 44" ${s(5)}/>
<path d="M70 122Q46 104 46 82A54 54 0 1 1 154 82Q154 104 130 122L128 142H72Z" fill="${G}" ${s()}/>
${hl('M68 72Q72 54 90 46', 7)}
<path d="M86 122V102Q100 86 114 102V122" ${s(4)}/>
<rect x="70" y="140" width="60" height="15" rx="5" fill="${P}" ${s()}/>
<rect x="75" y="155" width="50" height="13" rx="5" fill="${P}" ${s()}/>
<path d="M88 168H112L106 182H94Z" fill="${K}" ${s(4)}/>
${sparkle(168, 120, 10, O)}${sparkle(30, 110, 7, C)}`)

art['internet-generations'] = svg(`
<path d="M8 72H24M4 92H22M10 112H24" ${s(4)}/>
<rect x="30" y="34" width="142" height="116" rx="14" fill="${C}" ${s()}/>
<rect x="44" y="48" width="114" height="80" rx="8" fill="${P}" ${s()}/>
<rect x="56" y="58" width="90" height="58" rx="4" fill="${G}" ${s(4)}/>
<path d="M56 72H146" ${s(4)}/><circle cx="64" cy="65" r="2.5" fill="${K}"/><circle cx="72" cy="65" r="2.5" fill="${K}"/>
<rect x="64" y="80" width="34" height="26" rx="2" fill="${O}" ${s(3.5)}/>
<path d="M106 84H136M106 94H130M106 104H122" ${s(3.5)}/>
<path d="M120 96V124L127 117L133 129L139 126L133 114H142Z" fill="${C}" ${s(4)}/>
<circle cx="157" cy="139" r="5" fill="${O}" ${s(3)}/>
<path d="M82 150L74 172H128L120 150Z" fill="${O}" ${s()}/>
<rect x="54" y="170" width="94" height="13" rx="6" fill="${P}" ${s()}/>
${sparkle(176, 26, 11, G)}`)

art.blockchain = svg(`
<ellipse cx="70" cy="116" rx="11" ry="6" ${s(9)}/><ellipse cx="70" cy="116" rx="11" ry="6" stroke="${O}" stroke-width="3.5"/>
<ellipse cx="130" cy="116" rx="11" ry="6" ${s(9)}/><ellipse cx="130" cy="116" rx="11" ry="6" stroke="${O}" stroke-width="3.5"/>
${cube(40, 118, 30, C, O, P)}${cube(160, 118, 30, C, O, P)}${cube(100, 100, 32, G, O, P)}
${sparkle(100, 30, 13, C)}${sparkle(40, 58, 8, G)}${sparkle(166, 56, 9, O)}
<path d="M30 172H70M90 178H150" ${s(4)}/>`)

art['consensus-mechanisms'] = svg(`
<path d="M28 52L100 22L172 62L166 160L100 182L34 150Z" ${s(4)} stroke-dasharray="2 10"/>
<circle cx="100" cy="102" r="56" fill="${G}" ${s()}/>
<ellipse cx="100" cy="102" rx="24" ry="56" ${s(4)}/>
<path d="M44 102H156M52 76Q100 90 148 76M52 128Q100 114 148 128" ${s(4)}/>
${hl('M64 70Q72 56 86 50', 6)}
<circle cx="28" cy="52" r="11" fill="${O}" ${s()}/><circle cx="100" cy="22" r="11" fill="${P}" ${s()}/>
<circle cx="172" cy="62" r="11" fill="${O}" ${s()}/><circle cx="34" cy="150" r="11" fill="${P}" ${s()}/>
<circle cx="100" cy="182" r="11" fill="${O}" ${s()}/>
<circle cx="160" cy="156" r="22" fill="${P}" ${s()}/>
<path d="M149 156L157 164L171 148" stroke="${C}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`)

art.cryptography = svg(`
<path d="M64 96V70A36 36 0 0 1 136 70V96" stroke="${K}" stroke-width="24" stroke-linecap="round"/>
<path d="M64 96V70A36 36 0 0 1 136 70V96" stroke="${P}" stroke-width="13" stroke-linecap="round"/>
<rect x="40" y="90" width="120" height="94" rx="18" fill="${O}" ${s()}/>
<circle cx="100" cy="128" r="13" fill="${K}"/><path d="M93 132H107L111 158H89Z" fill="${K}"/>
${hl('M56 108V150', 6)}
<circle cx="56" cy="168" r="4" fill="${K}"/><circle cx="144" cy="168" r="4" fill="${K}"/><circle cx="144" cy="106" r="4" fill="${K}"/>
${sparkle(170, 40, 13, G)}${sparkle(28, 56, 8, C)}`)

art['crypto-wallets'] = svg(`
${coin(78, 54, 24, O)}${coin(120, 40, 24, G)}
<rect x="22" y="66" width="156" height="112" rx="18" fill="${P}" ${s()}/>
<rect x="34" y="78" width="132" height="88" rx="12" stroke="${C}" stroke-width="3" stroke-dasharray="7 7"/>
<rect x="118" y="100" width="70" height="44" rx="14" fill="${O}" ${s()}/>
<circle cx="140" cy="122" r="8" fill="${C}" ${s(4)}/>
${sparkle(30, 34, 10, C)}${sparkle(168, 32, 8, O)}`)

art.nfts = svg(`
<rect x="26" y="26" width="140" height="140" rx="6" fill="${O}" ${s()}/>
<rect x="44" y="44" width="104" height="104" fill="${C}" ${s()}/>
<circle cx="120" cy="76" r="15" fill="${G}" ${s(4)}/>
<path d="M44 148L80 96L106 128L122 110L148 148Z" fill="${P}" ${s(4)}/>
<path d="M26 26L44 44M166 26L148 44M26 166L44 148M166 166L148 148" ${s(4)}/>
<circle cx="160" cy="160" r="26" fill="${G}" ${s()}/>${sparkle(160, 160, 13, C, 3.5)}
${sparkle(180, 30, 11, G)}${sparkle(14, 112, 7, C)}`)

art.communities = svg(`
<rect x="16" y="28" width="104" height="66" rx="30" fill="${O}" ${s()}/>
<path d="M44 90L34 118L72 93" fill="${O}" ${s()}/><path d="M46 88L68 88" stroke="${O}" stroke-width="7"/>
<circle cx="48" cy="61" r="6" fill="${K}"/><circle cx="68" cy="61" r="6" fill="${K}"/><circle cx="88" cy="61" r="6" fill="${K}"/>
<rect x="82" y="76" width="104" height="66" rx="30" fill="${G}" ${s()}/>
<path d="M150 138L168 164L134 141" fill="${G}" ${s()}/><path d="M138 139L160 139" stroke="${G}" stroke-width="7"/>
<path d="M134 124C110 108 116 88 134 99C152 88 158 108 134 124Z" fill="${P}" ${s(4)}/>
<rect x="30" y="128" width="88" height="52" rx="24" fill="${P}" ${s()}/>
<path d="M50 148H98M50 162H84" stroke="${C}" stroke-width="5" stroke-linecap="round"/>
${sparkle(176, 34, 11, C)}`)

art.platforms = svg(`
<rect x="38" y="40" width="124" height="92" rx="10" fill="${C}" ${s()}/>
<rect x="50" y="52" width="100" height="68" rx="4" fill="${P}" ${s(4)}/>
<rect x="58" y="60" width="38" height="52" rx="4" fill="${O}" ${s(3.5)}/>
<rect x="104" y="60" width="38" height="22" rx="4" fill="${G}" ${s(3.5)}/>
<rect x="104" y="90" width="38" height="22" rx="4" fill="${C}" ${s(3.5)}/>
<circle cx="77" cy="80" r="8" fill="${C}" ${s(3)}/>
<path d="M20 132H180L190 152Q190 158 184 158H16Q10 158 10 152Z" fill="${O}" ${s()}/>
<path d="M84 132V138H116V132" ${s(4)}/>
${sparkle(176, 30, 12, G)}${sparkle(22, 50, 8, O)}`)

art.communication = svg(`
<path d="M62 82L148 40V160L62 118Z" fill="${O}" ${s()}/>
<rect x="34" y="76" width="32" height="48" rx="8" fill="${P}" ${s()}/>
<ellipse cx="148" cy="100" rx="14" ry="60" fill="${G}" ${s()}/>
<path d="M78 122L90 166H112L100 128" fill="${P}" ${s()}/>
${hl('M78 90L132 64', 6)}
<path d="M172 72Q182 100 172 128M186 56Q202 100 186 144" ${s(5)}/>
${sparkle(30, 40, 12, G)}${sparkle(40, 166, 8, C)}`)

art.references = svg(`
<rect x="26" y="142" width="148" height="32" rx="6" fill="${O}" ${s()}/>
<rect x="44" y="142" width="12" height="32" fill="${C}" ${s(4)}/>
<path d="M150 150H174M150 158H174M150 166H174" ${s(3)}/>
<rect x="38" y="110" width="130" height="32" rx="6" fill="${P}" ${s()}/>
<rect x="138" y="110" width="12" height="32" fill="${G}" ${s(4)}/>
<g transform="rotate(-6 100 94)"><rect x="30" y="78" width="134" height="32" rx="6" fill="${G}" ${s()}/>
<rect x="52" y="78" width="12" height="32" fill="${O}" ${s(4)}/><path d="M140 78V122L148 114L156 122V78" fill="${P}" ${s(4)}/></g>
${sparkle(100, 36, 14, C)}${sparkle(150, 44, 8, O)}${sparkle(50, 46, 8, G)}`)

// Numa avatar — vectorised from pfp2026.png (hair & eyes are the signature)
const HAIR = '#3b2252'
const DG = '#4fcf4f'
const eye = `<g>
<clipPath id="EYEID"><path d="M48 110C53 92 82 89 93 110C86 128 56 130 48 110Z"/></clipPath>
<path d="M48 110C53 92 82 89 93 110C86 128 56 130 48 110Z" fill="${W}"/>
<g clip-path="url(#EYEID)"><circle cx="71" cy="108" r="16.5" fill="${HAIR}"/></g>
<circle cx="76" cy="101" r="5" fill="${W}"/><circle cx="64.5" cy="101.5" r="2.4" fill="${W}"/>
<path d="M48 110C56 130 86 128 93 110" ${s(3)}/>
<path d="M44 108C51 87 84 85 95 108" ${s(6)}/>
<path d="M47 99L42 96M53 93L50 88M60 90L59 85" ${s(3.5)}/>
<path d="M56 125L55 130M64 127L64 132" ${s(3)}/>
</g>`
const strand = `<path d="M52 138C47 150 58 156 54 166C52 172 58 175 63 170" stroke="${K}" stroke-width="8" stroke-linecap="round" fill="none"/>
<path d="M52 138C47 150 58 156 54 166C52 172 58 175 63 170" stroke="${HAIR}" stroke-width="3.5" stroke-linecap="round" fill="none"/>`
const swirl = `<path d="M56 121C47 124 48 141 59 141C66 141 68 132 61 130C57 129 56 135 60 135" stroke="${HAIR}" stroke-width="4" stroke-linecap="round" fill="none"/>`
const ear = `<path d="M44 84L19 72C21 98 32 116 46 127Z" fill="${G}" ${s(4)}/><path d="M40 92L27 81C29 98 35 108 42 115Z" fill="${DG}"/>`
const mirror = x => `<g transform="translate(200 0) scale(-1 1)">${x}</g>`

art.about = svg(`
${ear}${mirror(ear)}
<path d="M38 150C34 120 33 86 39 66L35 55L46 58C56 39 75 29 92 28L89 21L100 26L109 20L108 28C126 30 144 40 154 58L165 55L161 66C167 86 166 120 162 150C161 158 166 163 170 168C161 169 154 162 152 154L148 140H52L48 154C46 162 39 169 30 168C34 163 39 158 38 150Z" fill="${HAIR}" ${s(4)}/>
<path d="M20 200Q28 180 76 177H124Q172 180 180 200Z" fill="${G}" ${s(4)}/>
<path d="M80 150V180H120V150Z" fill="${G}" ${s(4)}/>
<path d="M74 189Q100 196 126 189" stroke="${DG}" stroke-width="3" stroke-linecap="round" fill="none"/>
${strand}${mirror(strand)}
<path d="M50 76H150C154 100 152 120 146 134C136 154 119 164 100 164C81 164 64 154 54 134C48 120 46 100 50 76Z" fill="${G}" ${s(4)}/>
<path d="M78 161Q100 172 122 161V167Q100 177 78 167Z" fill="${DG}"/>
<path d="M50 82C70 76 130 76 150 82V88C130 81 70 81 50 88Z" fill="${DG}"/>
<path d="M46 88V60C59 42 79 35 100 35C121 35 141 42 154 60V88C141 76 124 71 100 71C76 71 59 76 46 88Z" fill="${HAIR}"/>
<path d="M47 87C59 76 76 71 100 71C124 71 141 76 153 87" ${s(4)}/>
<path d="M66 72L68 79L71 72M129 72L132 79L134 72" fill="${HAIR}" stroke="${HAIR}" stroke-width="1.5" stroke-linejoin="round"/>
${swirl}${mirror(swirl)}
<circle cx="57" cy="87" r="1.6" fill="${DG}"/><circle cx="61" cy="85.5" r="1.8" fill="${DG}"/><circle cx="65.5" cy="85.5" r="1.4" fill="${DG}"/>
<circle cx="143" cy="87" r="1.6" fill="${DG}"/><circle cx="139" cy="85.5" r="1.8" fill="${DG}"/><circle cx="134.5" cy="85.5" r="1.4" fill="${DG}"/>
<circle cx="90" cy="86" r="3.4" fill="${P}"/><circle cx="110" cy="86" r="3.4" fill="${P}"/>
${eye.replace(/EYEID/g, 'eyeL')}${mirror(eye.replace(/EYEID/g, 'eyeR'))}
<ellipse cx="70" cy="133" rx="7" ry="4" fill="${O}" opacity=".45"/><ellipse cx="130" cy="133" rx="7" ry="4" fill="${O}" opacity=".45"/>
<path d="M95 131Q100 134 105 131" stroke="${DG}" stroke-width="2.5" stroke-linecap="round" fill="none"/>
<path d="M83 141Q87 144 90 142Q95 137 100 140.5Q105 137 110 142Q113 144 117 141Q112 153 100 153Q88 153 83 141Z" fill="${P}" ${s(2.5)}/>
<circle cx="96.5" cy="157" r="1.3" fill="${DG}"/><circle cx="100" cy="158" r="1.6" fill="${DG}"/><circle cx="103.5" cy="157" r="1.3" fill="${DG}"/>
${sparkle(180, 30, 10, O)}`)

art.envelope = svg(`
<path d="M8 96H40M14 116H44M20 136H46" ${s(4)}/>
<rect x="50" y="66" width="130" height="90" rx="8" fill="${C}" ${s()}/>
<path d="M50 74L115 120L180 74" ${s()}/>
${coin(150, 60, 24, O)}
<circle cx="115" cy="136" r="12" fill="${P}" ${s(4)}/>
${sparkle(40, 50, 10, G)}`)

art.fallback = svg(`${sparkle(100, 100, 70, G, 6)}${sparkle(160, 40, 18, O)}${sparkle(40, 160, 14, C)}`)

// ─── Stickers / decoration ───────────────────────────────────────────────────
art.sparkle = svg(sparkle(50, 50, 44, G, 5), 100, 100)
art['sparkle-orange'] = svg(sparkle(50, 50, 44, O, 5), 100, 100)
art.bolt = svg(`<path d="M58 4L18 62H48L38 116L84 48H54Z" fill="${O}" ${s(5)}/>${hl('M52 18L34 50', 4)}`, 100, 120)
art.burst = svg(`<path d="${burstPath(100, 100, 96, 62, 14)}" fill="${O}" ${s(5)}/><path d="${burstPath(100, 100, 60, 40, 10)}" fill="${G}" ${s(4)}/>`)
art.cursor = svg(`<path d="M22 10V96L44 76L58 110L76 102L62 70H92Z" fill="${C}" ${s(6)}/>`, 110, 120)
art.heart = svg(`<path d="M50 88C10 62 8 32 28 22C40 16 48 24 50 32C52 24 60 16 72 22C92 32 90 62 50 88Z" fill="${P}" ${s(5)}/>${hl('M26 38Q28 30 36 28', 4)}`, 100, 100)
art.speed = svg(`<path d="M10 20H120M40 44H150M0 68H100M60 92H160" ${s(6)}/>`, 170, 110)

// ─── Callout icons (64×64) ───────────────────────────────────────────────────
const ic = {}
ic.info = svg(`<circle cx="32" cy="32" r="26" fill="${O}" ${s(3.5)}/><rect x="28.5" y="28" width="7" height="20" rx="3" fill="${K}"/><circle cx="32" cy="19" r="4" fill="${K}"/>`, 64, 64)
ic.concept = svg(`<path d="M32 4L60 32L32 60L4 32Z" fill="${P}" ${s(3.5)}/>${sparkle(32, 32, 13, C, 3)}`, 64, 64)
ic.warning = svg(`<path d="M32 6L60 56H4Z" fill="${G}" ${s(3.5)}/><rect x="28.5" y="22" width="7" height="20" rx="3" fill="${K}"/><circle cx="32" cy="48" r="4" fill="${K}"/>`, 64, 64)
ic.cloud = svg(`<path d="M16 50A11 11 0 0 1 14 28A15 15 0 0 1 42 22A12 12 0 0 1 50 50Z" fill="${C}" ${s(3.5)}/>${hl('M18 34Q20 28 26 27', 3)}<path d="M8 58H28M36 58H56" ${s(3)}/>`, 64, 64)
ic.gear = svg(`<path d="${gearPath(32, 32, 28, 21, 8)}" fill="${P}" ${s(3.5)}/><circle cx="32" cy="32" r="9" fill="${C}" ${s(3.5)}/>`, 64, 64)
ic.chain = svg(`<g transform="rotate(-40 32 32)"><rect x="4" y="24" width="30" height="16" rx="8" ${s(9)}/><rect x="4" y="24" width="30" height="16" rx="8" stroke="${O}" stroke-width="4"/><rect x="30" y="24" width="30" height="16" rx="8" ${s(9)}/><rect x="30" y="24" width="30" height="16" rx="8" stroke="${P}" stroke-width="4"/></g>`, 64, 64)
ic.globe = svg(`<circle cx="32" cy="32" r="26" fill="${G}" ${s(3.5)}/><ellipse cx="32" cy="32" rx="11" ry="26" ${s(3)}/><path d="M6 32H58M10 20Q32 26 54 20M10 44Q32 38 54 44" ${s(3)}/>`, 64, 64)
ic.money = svg(`<path d="M22 14H42L36 24Q56 34 54 50Q52 58 32 58Q12 58 10 50Q8 34 28 24Z" fill="${O}" ${s(3.5)}/><path d="M24 24H40" ${s(3.5)}/>${sparkle(32, 43, 9, C, 3)}`, 64, 64)
ic.clip = svg(`<path d="M40 16V44A9 9 0 0 1 22 44V14A6 6 0 0 1 34 14V42" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M40 16V44A9 9 0 0 1 22 44V14A6 6 0 0 1 34 14V42" stroke="${P}" stroke-width="4" stroke-linecap="round"/>`, 64, 64)
ic.antenna = svg(`<path d="M12 18A28 28 0 0 0 46 52Z" fill="${C}" ${s(3.5)}/><path d="M29 35L40 24" ${s(3.5)}/><circle cx="42" cy="22" r="4" fill="${O}" ${s(3)}/><path d="M24 48L18 60H38L32 48" fill="${P}" ${s(3.5)}/><path d="M48 12Q54 16 54 24M46 4Q60 8 62 22" ${s(3)}/>`, 64, 64)
ic.box = svg(cube(32, 34, 25, C, O, P, 3.5), 64, 64)
ic.phone = svg(`<rect x="16" y="4" width="32" height="56" rx="7" fill="${P}" ${s(3.5)}/><rect x="21" y="12" width="22" height="36" rx="2" fill="${G}" ${s(3)}/><circle cx="32" cy="54" r="2.5" fill="${C}"/>`, 64, 64)
ic.key = svg(`<circle cx="20" cy="24" r="14" fill="${O}" ${s(3.5)}/><circle cx="16" cy="20" r="4" fill="${C}" ${s(3)}/><path d="M30 34L56 58M46 48L52 42M52 54L58 48" ${s(7)}/><path d="M30 34L56 58" stroke="${O}" stroke-width="2.5" stroke-linecap="round"/>`, 64, 64)

// ─── Infographic assets used as <img> (no text) ──────────────────────────────
art.web1 = svg(`
<circle cx="100" cy="100" r="30" fill="${P}" ${s()}/>${sparkle(100, 100, 12, C, 3.5)}
${[[36, 36], [164, 36], [36, 164], [164, 164]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" fill="${C}" ${s()}/>`).join('')}
<path d="M58 58L74 74M142 58L126 74M58 142L74 126M142 142L126 126" ${s(6)}/>
<path d="M80 80L64 77L77 64ZM120 80L136 77L123 64ZM80 120L64 123L77 136ZM120 120L136 123L123 136Z" fill="${O}" ${s(3.5)}/>`)

art.web2 = svg(`
<path d="M30 60L76 44L100 96L56 120ZM76 44L140 30L150 88L100 96ZM100 96L150 88L168 140L118 160ZM56 120L100 96L118 160L60 170Z" ${s(4)}/>
${[[30, 60, P], [76, 44, O], [140, 30, P], [100, 96, O], [150, 88, O], [56, 120, O], [168, 140, P], [118, 160, O], [60, 170, P]].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="${f === P ? 13 : 10}" fill="${f}" ${s(4)}/>`).join('')}
${sparkle(178, 50, 9, G)}`)

art.web3 = svg(`
${cube(56, 128, 40, C, P, O)}${cube(144, 128, 40, C, P, O)}${cube(100, 74, 40, G, P, O)}
<ellipse cx="78" cy="104" rx="11" ry="6" ${s(9)}/><ellipse cx="78" cy="104" rx="11" ry="6" stroke="${O}" stroke-width="3.5"/>
<ellipse cx="122" cy="104" rx="11" ry="6" ${s(9)}/><ellipse cx="122" cy="104" rx="11" ry="6" stroke="${O}" stroke-width="3.5"/>
<ellipse cx="100" cy="150" rx="11" ry="6" ${s(9)}/><ellipse cx="100" cy="150" rx="11" ry="6" stroke="${O}" stroke-width="3.5"/>`)

art['hardware-wallets'] = svg(`
<path d="M30 40Q30 26 44 26H96Q110 26 110 40V120Q110 150 70 168Q30 150 30 120Z" fill="${O}" ${s()}/>
<rect x="44" y="44" width="52" height="56" rx="6" fill="${G}" ${s(4)}/>${hl('M52 54V70', 4)}
<g transform="rotate(-18 230 100)"><rect x="140" y="60" width="160" height="56" rx="14" fill="${P}" ${s()}/>
<rect x="160" y="74" width="80" height="28" rx="5" fill="${G}" ${s(4)}/><circle cx="272" cy="88" r="14" fill="${C}" ${s(4)}/>
<rect x="160" y="112" width="140" height="40" rx="14" fill="${O}" ${s()}/></g>
<rect x="330" y="30" width="80" height="140" rx="12" fill="${C}" ${s()}/>
<rect x="344" y="42" width="52" height="28" rx="4" fill="${P}" ${s(4)}/>
${[0, 1, 2, 3].map(r => [0, 1, 2].map(c => `<circle cx="${350 + c * 20}" cy="${88 + r * 20}" r="7" fill="${c === 1 && r === 3 ? O : G}" ${s(3)}/>`).join('')).join('')}
${sparkle(120, 30, 10, G)}${sparkle(318, 172, 8, O)}`, 420, 190)

ic.book = svg(`<path d="M6 14Q20 8 32 16V56Q20 48 6 54Z" fill="${C}" ${s(3.5)}/><path d="M58 14Q44 8 32 16V56Q44 48 58 54Z" fill="${O}" ${s(3.5)}/><path d="M12 24Q20 21 27 25M12 33Q20 30 27 34" ${s(2.5)}/>`, 64, 64)
ic.gamepad = svg(`<path d="M14 20H50Q60 20 61 34L62 46Q62 54 55 54Q50 54 46 46H18Q14 54 9 54Q2 54 2 46L3 34Q4 20 14 20Z" fill="${P}" ${s(3.5)}/><path d="M18 30V42M12 36H24" stroke="${C}" stroke-width="4" stroke-linecap="round"/><circle cx="44" cy="32" r="4" fill="${G}" ${s(2.5)}/><circle cx="52" cy="40" r="4" fill="${O}" ${s(2.5)}/>`, 64, 64)
ic.idcard = svg(`<rect x="4" y="12" width="56" height="40" rx="6" fill="${G}" ${s(3.5)}/><circle cx="20" cy="30" r="7" fill="${O}" ${s(3)}/><path d="M10 46Q20 36 30 46" fill="${O}" ${s(3)}/><path d="M36 26H52M36 34H52M36 42H46" ${s(3)}/>`, 64, 64)

for (const [k, v] of Object.entries(art)) writeFileSync(join(OUT, `${k}.svg`), v)
for (const [k, v] of Object.entries(ic)) writeFileSync(join(OUT, `icon-${k}.svg`), v)
console.log(`wrote ${Object.keys(art).length + Object.keys(ic).length} svgs → ${OUT}`)
