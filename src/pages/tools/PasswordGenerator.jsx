import { useState, useCallback } from 'react'
import ToolPage from '../../components/ToolPage.jsx'
import { useCopy } from '../../hooks/useCopy.js'

const CHARS = {
  upper:   'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lower:   'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{}|;:,.<>?',
}

function generatePassword(length, opts) {
  let pool = ''
  if (opts.upper)   pool += CHARS.upper
  if (opts.lower)   pool += CHARS.lower
  if (opts.numbers) pool += CHARS.numbers
  if (opts.symbols) pool += CHARS.symbols
  if (!pool) pool = CHARS.lower
  const arr = new Uint32Array(length)
  crypto.getRandomValues(arr)
  return Array.from(arr).map(n => pool[n % pool.length]).join('')
}

function strength(pwd) {
  if (!pwd) return { label: '', score: 0, color: 'bg-gray-100' }
  let s = 0
  if (pwd.length >= 8)  s++
  if (pwd.length >= 14) s++
  if (/[A-Z]/.test(pwd)) s++
  if (/[0-9]/.test(pwd)) s++
  if (/[^A-Za-z0-9]/.test(pwd)) s++
  const levels = [
    { label: 'Very weak', color: 'bg-red-400' },
    { label: 'Weak',      color: 'bg-orange-400' },
    { label: 'Fair',      color: 'bg-amber-400' },
    { label: 'Good',      color: 'bg-lime-500' },
    { label: 'Strong',    color: 'bg-green-500' },
    { label: 'Very strong', color: 'bg-emerald-500' },
  ]
  return { ...levels[Math.min(s, 5)], score: s }
}

export default function PasswordGenerator() {
  const [length, setLength] = useState(16)
  const [opts, setOpts] = useState({ upper: true, lower: true, numbers: true, symbols: true })
  const [count, setCount] = useState(5)
  const [passwords, setPasswords] = useState(() =>
    Array.from({ length: 5 }, () => generatePassword(16, { upper: true, lower: true, numbers: true, symbols: true }))
  )
  const { copy, isCopied } = useCopy()

  const generate = useCallback(() => {
    setPasswords(Array.from({ length: count }, () => generatePassword(length, opts)))
  }, [length, opts, count])

  const toggle = key => setOpts(o => ({ ...o, [key]: !o[key] }))

  return (
    <ToolPage
      title="Password Generator"
      description="Generate strong, cryptographically random passwords. Nothing is stored or sent anywhere."
    >
      <div className="card space-y-5">
        {/* Length */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="section-label mb-0">Length</label>
            <span className="text-sm font-semibold text-brand-600">{length}</span>
          </div>
          <input
            type="range" min={6} max={64} step={1} value={length}
            onChange={e => setLength(Number(e.target.value))}
            className="w-full accent-brand-500"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>6</span><span>64</span>
          </div>
        </div>

        {/* Character sets */}
        <div>
          <p className="section-label">Character sets</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { key: 'upper',   label: 'Uppercase', example: 'A–Z' },
              { key: 'lower',   label: 'Lowercase',  example: 'a–z' },
              { key: 'numbers', label: 'Numbers',    example: '0–9' },
              { key: 'symbols', label: 'Symbols',    example: '!@#$' },
            ].map(({ key, label, example }) => (
              <label key={key} className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${opts[key] ? 'border-brand-500 bg-brand-50/40' : 'border-gray-100 hover:bg-gray-50'}`}>
                <input type="checkbox" checked={opts[key]} onChange={() => toggle(key)} className="accent-brand-500 w-4 h-4" />
                <span className="text-sm text-gray-700">{label}</span>
                <span className="text-xs text-gray-400 font-mono ml-auto">{example}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Count */}
        <div className="flex items-center gap-3">
          <label className="section-label mb-0 shrink-0">Generate</label>
          <select value={count} onChange={e => setCount(Number(e.target.value))} className="tool-input !py-1.5 !min-h-0 w-auto">
            {[1,3,5,10].map(n => <option key={n} value={n}>{n} password{n>1?'s':''}</option>)}
          </select>
          <button className="tool-btn-primary ml-auto" onClick={generate}>
            ↻ Generate
          </button>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-2">
        {passwords.map((pwd, i) => {
          const s = strength(pwd)
          return (
            <div key={i} className="card flex items-start gap-3">
              <div className="flex-1 min-w-0">
                <p className="font-mono text-sm text-gray-800 break-all leading-relaxed">{pwd}</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <div key={j} className={`h-1.5 w-6 rounded-full ${j < s.score ? s.color : 'bg-gray-100'}`} />
                    ))}
                  </div>
                  <span className="text-xs text-gray-400">{s.label}</span>
                </div>
              </div>
              <button className="copy-btn shrink-0" onClick={() => copy(pwd, `pwd-${i}`)}>
                {isCopied(`pwd-${i}`) ? '✓' : 'Copy'}
              </button>
            </div>
          )
        })}
      </div>
    </ToolPage>
  )
}
