import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { stickers } from '../utils/sectionMeta.js'

export default function NotFound() {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '80vh',
      padding: '2rem',
    }}>
      <div className="comic-page" style={{
        position: 'relative',
        maxWidth: '520px',
        padding: 'clamp(1.75rem, 5vw, 3rem)',
        textAlign: 'center',
        background: 'var(--card)',
      }}>
        <img src={stickers.burst} alt="" aria-hidden="true" className="sticker"
          style={{ width: '110px', right: '-36px', top: '-40px', '--r': '12deg' }} />
        <span className="chip chip--orange" style={{ marginBottom: '1.25rem' }}>404 — Not found</span>
        <h1 className="banner banner--pop" style={{
          fontSize: 'clamp(2.2rem, 8vw, 3.6rem)',
          color: 'var(--ink)',
          margin: '1rem 0 1.25rem',
        }}>
          Page not<br />found
        </h1>
        <p style={{ fontSize: '1rem', color: 'var(--gray-600)', margin: '0 auto 2rem', maxWidth: '360px', lineHeight: 1.7 }}>
          This page doesn't exist — yet. The blockchain is immutable, but this URL might just be wrong.
        </p>
        <Link to="/" className="nw-btn nw-btn--orange">
          Back to numawiki
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  )
}
