// Comic-style infographics embedded in article content via
// <figure data-nw="name"></figure>. Text lives in HTML/SVG so it uses the
// site fonts and follows the active language.
import { useLanguage } from '../../utils/LanguageContext.jsx'

const ART = '/wiki/images/comic/'
const K = 'var(--ink)'

function Caption({ children }) {
  return <figcaption className="comic-fig__caption">{children}</figcaption>
}

function HowBlockchainWorks({ pt }) {
  const steps = pt
    ? ['Você pede uma transação', 'A rede inteira fica sabendo', 'Os nós chegam a um consenso', 'Gravada para sempre']
    : ['You request a transaction', 'The whole network finds out', 'Nodes reach consensus', 'Recorded forever']
  const art = ['envelope', 'web2', 'consensus-mechanisms', 'blockchain']
  const tint = ['tint-orange', 'tint-purple', 'tint-green', 'tint-orange']
  return (
    <figure className="comic-fig">
      <div className="comic-strip">
        {steps.map((s, i) => (
          <div key={i} className={`comic-panel ${tint[i]}`}>
            <span className="comic-panel__num">{i + 1}</span>
            <img src={ART + art[i] + '.svg'} alt="" />
            <p className="comic-panel__text">{s}</p>
          </div>
        ))}
      </div>
      <Caption>{pt ? 'Como funciona uma blockchain — 4 etapas' : 'How a blockchain works — 4 steps'}</Caption>
    </figure>
  )
}

function WebEvolution({ pt }) {
  const years = [1980, 1990, 2000, 2010, 2020]
  const X = y => 70 + (y - 1980) * 6.4
  const pts = [
    { y: 1980, v: 50, l: pt ? 'Era do PC' : 'PC Era', c: 'var(--purple)' },
    { y: 1990, v: 110, l: 'Web 1.0', c: 'var(--purple)' },
    { y: 2000, v: 170, l: 'Web 2.0', c: 'var(--purple)' },
    { y: 2010, v: 188, l: 'Web 2.5', c: 'var(--purple)', below: true },
    { y: 2010, v: 232, l: 'Web 3.0', c: 'var(--orange)' },
    { y: 2020, v: 292, l: 'Web 4.0', c: 'var(--orange)' },
  ]
  const Y = v => 360 - v
  return (
    <figure className="comic-fig" style={{ margin: 0 }}>
      <div className="comic-panel" style={{ padding: '0.75rem' }}>
        <svg viewBox="0 0 400 400" style={{ width: '100%', display: 'block', fontFamily: 'Space Mono, monospace' }}>
          <defs>
            <marker id="nw-arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M0 0L10 5L0 10Z" fill="currentColor" />
            </marker>
          </defs>
          {years.map(y => (
            <g key={y}>
              <line x1={X(y)} y1="40" x2={X(y)} y2="360" stroke="var(--gray-300)" strokeWidth="2" strokeDasharray="3 6" />
              <text x={X(y)} y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--gray-500)">{y}</text>
            </g>
          ))}
          <g style={{ color: K }}>
            <line x1="40" y1="372" x2="40" y2="36" stroke={K} strokeWidth="4" markerEnd="url(#nw-arr)" />
            <line x1="28" y1="360" x2="392" y2="360" stroke={K} strokeWidth="4" markerEnd="url(#nw-arr)" />
          </g>
          <text x="216" y="388" textAnchor="middle" fontSize="13" fontWeight="700" fill={K}>{pt ? 'socialização' : 'socialization'}</text>
          <text x="22" y="200" textAnchor="middle" fontSize="13" fontWeight="700" fill={K} transform="rotate(-90 22 200)">{pt ? 'semântica' : 'semantics'}</text>
          <g style={{ color: 'var(--purple)' }}>
            <path d={`M44 356L${X(2000)} ${Y(170)}L${X(2010)} ${Y(188)}L370 ${Y(212)}`} stroke="var(--purple)" strokeWidth="4" strokeDasharray="8 7" fill="none" markerEnd="url(#nw-arr)" />
          </g>
          <g style={{ color: 'var(--orange)' }}>
            <path d={`M${X(2000)} ${Y(170)}L${X(2020)} ${Y(292)}L366 ${Y(330)}`} stroke="var(--orange)" strokeWidth="4" strokeDasharray="8 7" fill="none" markerEnd="url(#nw-arr)" />
          </g>
          <g fontSize="11" fontWeight="700" textAnchor="end">
            <text x="396" y="96" fill="var(--orange)">{pt ? 'evolução' : 'hypothetical'}</text>
            <text x="396" y="109" fill="var(--orange)">{pt ? 'hipotética' : 'evolution'}</text>
            <text x="396" y="128" fill="var(--purple-text)">{pt ? 'evolução' : 'real'}</text>
            <text x="396" y="141" fill="var(--purple-text)">{pt ? 'real' : 'evolution'}</text>
          </g>
          {pts.map(p => (
            <g key={p.l}>
              <circle cx={X(p.y)} cy={Y(p.v)} r="11" fill={p.c} stroke={K} strokeWidth="3.5" />
              <text x={X(p.y) + (p.below ? 14 : -16)} y={Y(p.v) + (p.below ? 24 : -6)} textAnchor={p.below ? 'start' : 'end'}
                fontSize="13" fontWeight="700" fill={K} fontFamily="Instrument Sans, sans-serif">{p.l}</text>
            </g>
          ))}
        </svg>
      </div>
    </figure>
  )
}

function SeedPhrase({ pt }) {
  const words = pt
    ? ['sala', 'livro', 'pedagogia', 'tablet', 'lousa', 'simulação', 'currículo', 'ementa', 'aula', 'código', 'notebook', 'virtual']
    : ['classroom', 'textbook', 'pedagogy', 'tablet', 'smartboard', 'simulation', 'curriculum', 'syllabus', 'lesson', 'coding', 'laptop', 'virtual']
  return (
    <figure className="comic-fig">
      <div className="seed-flow">
        <div className="comic-panel tint-orange seed-words">
          {words.map((w, i) => (
            <span key={w}><b>{i + 1}</b> {w}</span>
          ))}
        </div>
        <span className="seed-arrow" aria-hidden="true">➜</span>
        <div className="comic-panel tint-green seed-check">
          <img src={ART + 'icon-key.svg'} alt="" />
          <span className="label">{pt ? 'mesma conta' : 'same account'}</span>
        </div>
        <span className="seed-arrow" aria-hidden="true">➜</span>
        <div className="seed-wallets">
          {['tint-purple', 'tint-orange', 'tint-green'].map((t, i) => (
            <div key={i} className={`comic-panel ${t}`}>
              <img src={ART + ['platforms', 'icon-phone', 'hardware-wallets'][i] + '.svg'} alt="" />
              <span className="label">{pt ? ['computador', 'celular', 'hardware'][i] : ['computer', 'phone', 'hardware'][i]}</span>
            </div>
          ))}
        </div>
      </div>
      <Caption>{pt
        ? 'Frase-semente: as mesmas 12 palavras recuperam a mesma carteira em qualquer dispositivo'
        : 'Seed phrase: the same 12 words restore the same wallet on any device'}</Caption>
    </figure>
  )
}

function Fungibility({ pt }) {
  const cells = [
    { t: 'tint-orange', items: [['coin', pt ? 'criptomoedas' : 'cryptocurrencies']] },
    { t: 'tint-green', items: [['bars', pt ? 'ouro' : 'gold'], ['cash', pt ? 'dinheiro' : 'cash']] },
    { t: 'tint-purple', items: [['pixel', pt ? 'arte digital' : 'digital art'], ['www', pt ? 'domínio de site' : 'web domain']] },
    { t: 'tint-orange', items: [['frame', pt ? 'pintura' : 'painting'], ['house', pt ? 'imóvel' : 'real estate']] },
  ]
  return (
    <figure className="comic-fig" style={{ maxWidth: 560 }}>
      <div className="fung-grid">
        <span className="fung-y" style={{ gridRow: 1 }}>{pt ? 'Fungível' : 'Fungible'}</span>
        <span className="fung-y" style={{ gridRow: 2 }}>{pt ? 'Não fungível' : 'Non-fungible'}</span>
        {cells.map((c, i) => (
          <div key={i} className={`comic-panel ${c.t} fung-cell`} style={{ gridRow: i < 2 ? 1 : 2, gridColumn: (i % 2) + 2 }}>
            {c.items.map(([k, l]) => (
              <div key={k} className="fung-item"><MiniArt k={k} /><span className="label">{l}</span></div>
            ))}
          </div>
        ))}
        <span className="fung-x" style={{ gridColumn: 2 }}>{pt ? 'Intangível' : 'Intangible'}</span>
        <span className="fung-x" style={{ gridColumn: 3 }}>{pt ? 'Tangível' : 'Tangible'}</span>
      </div>
      <Caption>{pt ? 'O espectro entre fungível e não fungível, tangível e intangível' : 'The spectrum between fungible and non-fungible, tangible and intangible'}</Caption>
    </figure>
  )
}

const sw = { stroke: '#0a0a0a', strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' }
function MiniArt({ k }) {
  const box = { viewBox: '0 0 100 80', className: 'fung-art' }
  if (k === 'coin') return <img src={ART + 'crypto-wallets.svg'} alt="" className="fung-art" />
  if (k === 'bars') return (
    <svg {...box}><path d="M10 70L18 50H46L54 70Z" fill="#ee6f22" {...sw} /><path d="M46 70L54 50H82L90 70Z" fill="#ee6f22" {...sw} /><path d="M28 48L36 28H64L72 48Z" fill="#93FF78" {...sw} /><path d="M40 34H52" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></svg>
  )
  if (k === 'cash') return (
    <svg {...box}><rect x="18" y="14" width="70" height="40" rx="4" fill="#93FF78" {...sw} transform="rotate(-8 53 34)" /><rect x="10" y="26" width="70" height="40" rx="4" fill="#fffdf7" {...sw} /><circle cx="45" cy="46" r="10" fill="#93FF78" {...sw} /><path d="M18 34H28M62 58H72" {...sw} /></svg>
  )
  if (k === 'pixel') return (
    <svg {...box}>{[[0, '#ee6f22'], [1, '#93FF78'], [2, '#734578']].map(([r, f]) => <rect key={r} x="8" y={22 + r * 10} width="36" height="10" fill={f} />)}<rect x="40" y="18" width="46" height="40" rx="6" fill="#fffdf7" {...sw} /><rect x="50" y="30" width="7" height="7" fill="#0a0a0a" /><rect x="69" y="30" width="7" height="7" fill="#0a0a0a" /><path d="M56 46H70" {...sw} /><path d="M44 18L50 8L56 18M70 18L76 8L82 18" fill="#fffdf7" {...sw} /></svg>
  )
  if (k === 'www') return (
    <svg {...box}><rect x="6" y="16" width="88" height="52" rx="6" fill="#fffdf7" {...sw} /><path d="M6 30H94" {...sw} /><circle cx="15" cy="23" r="2.5" fill="#0a0a0a" /><circle cx="24" cy="23" r="2.5" fill="#0a0a0a" /><rect x="18" y="40" width="64" height="14" rx="7" fill="#734578" {...sw} /></svg>
  )
  if (k === 'frame') return <img src={ART + 'nfts.svg'} alt="" className="fung-art" />
  if (k === 'house') return (
    <svg viewBox="0 0 140 140" className="fung-art">{houseSvg('#ee6f22', '#734578')}</svg>
  )
  return null
}

function houseSvg(door, roof) {
  return (
    <g>
      <path d="M10 70L70 20L130 70Z" fill={roof} {...sw} />
      <rect x="22" y="66" width="96" height="70" fill="#fffdf7" {...sw} />
      <rect x="60" y="94" width="22" height="42" rx="3" fill={door} {...sw} />
      <rect x="32" y="82" width="20" height="20" rx="2" fill="#93FF78" {...sw} />
      <rect x="90" y="82" width="20" height="20" rx="2" fill="#93FF78" {...sw} />
      <rect x="94" y="26" width="14" height="26" fill="#fffdf7" {...sw} />
    </g>
  )
}

function DynamicNft({ pt }) {
  const L = pt
    ? { title: 'Metadados do dNFT da casa', addr: 'Endereço', hist: 'Manutenções', age: 'Idade', sales: 'Vendas anteriores', none: 'Nenhuma', y1: '1 ano', y16: '16 anos', door: 'Porta nova', roof: 'Telhado novo' }
    : { title: 'House dNFT metadata', addr: 'Address', hist: 'Maintenance history', age: 'Age', sales: 'Past sales', none: 'None', y1: '1 year', y16: '16 years', door: 'New door', roof: 'New roof' }
  const cards = [
    { year: 2022, door: '#ee6f22', roof: '#0a0a0a', tint: 'tint-orange', hist: [L.none], age: L.y1, sales: ['2021 / $400,000'] },
    { year: 2037, door: '#734578', roof: '#93FF78', tint: 'tint-green', hist: [`2027 / ${L.door}`, `2029 / ${L.roof}`], age: L.y16, sales: ['2021 / $400,000', '2025 / $450,000', '2027 / $500,000'] },
  ]
  return (
    <figure className="comic-fig">
      <div className="dnft-grid">
        {cards.map(c => (
          <div key={c.year} className={`comic-panel ${c.tint}`} style={{ padding: '1rem 1.1rem 1.2rem' }}>
            <p className="banner" style={{ fontSize: '1.6rem', color: 'var(--ink)', marginBottom: '0.5rem' }}>{c.year}</p>
            <svg viewBox="0 0 140 140" style={{ width: '62%', display: 'block', margin: '0 auto 0.75rem' }}>{houseSvg(c.door, c.roof)}</svg>
            <div className="dnft-meta">
              <p className="dnft-meta__title">{L.title}</p>
              <dl>
                <dt>{L.addr}</dt><dd>1001 Blockchain Rd.</dd>
                <dt>{L.hist}</dt><dd>{c.hist.map(h => <span key={h}>{h}</span>)}</dd>
                <dt>{L.age}</dt><dd>{c.age}</dd>
                <dt>{L.sales}</dt><dd>{c.sales.map(h => <span key={h}>{h}</span>)}</dd>
              </dl>
            </div>
          </div>
        ))}
      </div>
      <Caption>{pt ? 'Um imóvel como NFT dinâmico: os metadados mudam com o tempo' : 'A property as a dynamic NFT: metadata changes over time'}</Caption>
    </figure>
  )
}

const figures = {
  'how-blockchain-works': HowBlockchainWorks,
  'web-evolution': WebEvolution,
  'seed-phrase': SeedPhrase,
  fungibility: Fungibility,
  dnft: DynamicNft,
}

export default function NwFigure({ name }) {
  const { lang } = useLanguage()
  const F = figures[name]
  return F ? <F pt={lang === 'pt'} /> : null
}
