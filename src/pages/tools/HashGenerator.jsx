import { useState, useEffect } from 'react'
import ToolPage from '../../components/ToolPage.jsx'
import { useCopy } from '../../hooks/useCopy.js'

async function sha(algo, text) {
  const buf = await crypto.subtle.digest(algo, new TextEncoder().encode(text))
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('')
}

async function md5(text) {
  const s = [7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21]
  const K = Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) >>> 0)
  const bytes = new TextEncoder().encode(text)
  const msg = Array.from(bytes)
  msg.push(0x80)
  while (msg.length % 64 !== 56) msg.push(0)
  const bitLen = bytes.length * 8
  for (let i = 0; i < 8; i++) msg.push((bitLen / Math.pow(2, i * 8)) & 0xff)
  let [a, b, c, d] = [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476]
  for (let i = 0; i < msg.length; i += 64) {
    const M = Array.from({ length: 16 }, (_, j) => msg[i+j*4] | (msg[i+j*4+1] << 8) | (msg[i+j*4+2] << 16) | (msg[i+j*4+3] << 24))
    let [A, B, C, D] = [a, b, c, d]
    for (let j = 0; j < 64; j++) {
      let F, g
      if (j < 16) { F = (B & C) | (~B & D); g = j }
      else if (j < 32) { F = (D & B) | (~D & C); g = (5 * j + 1) % 16 }
      else if (j < 48) { F = B ^ C ^ D; g = (3 * j + 5) % 16 }
      else { F = C ^ (B | ~D); g = (7 * j) % 16 }
      F = (F + A + K[j] + M[g]) >>> 0
      A = D; D = C; C = B
      B = (B + ((F << s[j]) | (F >>> (32 - s[j])))) >>> 0
    }
    a = (a + A) >>> 0; b = (b + B) >>> 0; c = (c + C) >>> 0; d = (d + D) >>> 0
  }
  return [a, b, c, d].map(v => Array.from({ length: 4 }, (_, i) => ((v >>> (i * 8)) & 0xff).toString(16).padStart(2, '0')).join('')).join('')
}

const ALGOS = [
  { id: 'md5',    label: 'MD5',     bits: 128, chars: 32,  status: 'deprecated', statusColor: 'bg-red-50 text-red-600' },
  { id: 'sha1',   label: 'SHA-1',   bits: 160, chars: 40,  status: 'legacy',     statusColor: 'bg-amber-50 text-amber-700' },
  { id: 'sha256', label: 'SHA-256', bits: 256, chars: 64,  status: 'recommended',statusColor: 'bg-green-50 text-green-700' },
  { id: 'sha512', label: 'SHA-512', bits: 512, chars: 128, status: 'recommended',statusColor: 'bg-green-50 text-green-700' },
]

export default function HashGenerator() {
  const [text, setText] = useState('Hello, World!')
  const [hashes, setHashes] = useState({})
  const { copy, isCopied } = useCopy()

  useEffect(() => {
    if (!text) { setHashes({}); return }
    Promise.all([md5(text), sha('SHA-1', text), sha('SHA-256', text), sha('SHA-512', text)])
      .then(([h1, h2, h3, h4]) => setHashes({ md5: h1, sha1: h2, sha256: h3, sha512: h4 }))
  }, [text])

  return (
    <ToolPage
      title="Hash Generator"
      description="Generate cryptographic hashes from any text. Results update live as you type."
    >
      <div className="card space-y-3">
        <textarea
          className="tool-input min-h-24"
          placeholder="Enter text to hash…"
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <div className="flex gap-2 flex-wrap">
          {['Hello, World!', 'password123', 'The quick brown fox'].map(p => (
            <button key={p} className="text-xs px-3 py-1.5 rounded-full border border-gray-200 hover:bg-gray-50 text-gray-600 transition-colors" onClick={() => setText(p)}>
              {p}
            </button>
          ))}
          <button className="tool-btn ml-auto text-xs" onClick={() => setText('')}>Clear</button>
        </div>
      </div>

      <div className="space-y-3">
        {ALGOS.map(algo => {
          const hash = hashes[algo.id] || ''
          return (
            <div key={algo.id} className="card space-y-2">
              <div className="flex items-center gap-2">
                <span className="font-medium text-sm text-gray-800">{algo.label}</span>
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${algo.statusColor}`}>{algo.status}</span>
                <span className="text-xs text-gray-400 ml-auto">{algo.bits}-bit · {algo.chars} chars</span>
              </div>
              <div className="result-box min-h-[40px]">
                {hash || <span className="text-gray-300 not-italic font-sans">—</span>}
              </div>
              <button
                className="copy-btn"
                onClick={() => copy(hash, algo.id)}
                disabled={!hash}
              >
                {isCopied(algo.id) ? '✓ Copied!' : 'Copy'}
              </button>
            </div>
          )
        })}
      </div>
    </ToolPage>
  )
}
