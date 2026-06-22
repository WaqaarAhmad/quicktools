import { useState } from 'react'
import ToolPage from '../../components/ToolPage.jsx'
import { useCopy } from '../../hooks/useCopy.js'

const CASES = [
  { id: 'upper',      label: 'UPPER CASE',        tag: 'Text',  fn: t => t.toUpperCase() },
  { id: 'lower',      label: 'lower case',         tag: 'Text',  fn: t => t.toLowerCase() },
  { id: 'title',      label: 'Title Case',         tag: 'Text',  fn: t => t.toLowerCase().replace(/\b\w/g, c => c.toUpperCase()) },
  { id: 'sentence',   label: 'Sentence case',      tag: 'Text',  fn: t => { const s = t.toLowerCase(); return s.charAt(0).toUpperCase() + s.slice(1) } },
  { id: 'camel',      label: 'camelCase',          tag: 'Dev',   fn: t => t.trim().toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase()) },
  { id: 'pascal',     label: 'PascalCase',         tag: 'Dev',   fn: t => { const c = t.trim().toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase()); return c.charAt(0).toUpperCase() + c.slice(1) } },
  { id: 'snake',      label: 'snake_case',         tag: 'Dev',   fn: t => t.trim().toLowerCase().replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '') },
  { id: 'screaming',  label: 'SCREAMING_SNAKE',    tag: 'Dev',   fn: t => t.trim().toUpperCase().replace(/[^A-Z0-9]+/g, '_').replace(/^_|_$/g, '') },
  { id: 'kebab',      label: 'kebab-case',         tag: 'Dev',   fn: t => t.trim().toLowerCase().replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '') },
  { id: 'dot',        label: 'dot.case',           tag: 'Data',  fn: t => t.trim().toLowerCase().replace(/[^a-zA-Z0-9]+/g, '.').replace(/^\.|\.$/g, '') },
  { id: 'path',       label: 'path/case',          tag: 'Data',  fn: t => t.trim().toLowerCase().replace(/[^a-zA-Z0-9]+/g, '/').replace(/^\/|\/$/g, '') },
  { id: 'alternating',label: 'aLtErNaTiNg',        tag: 'Fun',   fn: t => t.split('').map((c, i) => i % 2 === 0 ? c.toLowerCase() : c.toUpperCase()).join('') },
]

const TAG_COLORS = {
  Text: 'bg-teal-50 text-teal-700',
  Dev:  'bg-purple-50 text-purple-700',
  Data: 'bg-blue-50 text-blue-700',
  Fun:  'bg-pink-50 text-pink-700',
}

const PRESETS = ['user profile settings', 'Hello World Example', 'my-variable-name', 'API_BASE_URL']

export default function CaseConverter() {
  const [text, setText] = useState('The quick brown fox jumps over the lazy dog')
  const { copy, isCopied } = useCopy()

  return (
    <ToolPage
      title="Case Converter"
      description="Convert text to any case format. Click any result card to copy it."
    >
      <div className="card space-y-3">
        <textarea
          className="tool-input min-h-24"
          placeholder="Type or paste text here…"
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-gray-400">Try:</span>
          {PRESETS.map(p => (
            <button key={p} className="text-xs px-3 py-1.5 rounded-full border border-gray-200 hover:bg-gray-50 text-gray-600 transition-colors" onClick={() => setText(p)}>
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {CASES.map(c => {
          const result = text ? c.fn(text) : ''
          const copied = isCopied(c.id)
          return (
            <button
              key={c.id}
              onClick={() => copy(result, c.id)}
              className={`card text-left transition-all hover:border-gray-200 hover:shadow-sm active:scale-[0.99] ${copied ? 'border-brand-500 bg-brand-50/30' : ''}`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-gray-500">{c.label}</span>
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${TAG_COLORS[c.tag]}`}>{c.tag}</span>
              </div>
              <p className="font-mono text-sm text-gray-800 break-all leading-relaxed min-h-[20px]">
                {result || <span className="text-gray-300">—</span>}
              </p>
              <p className="text-[10px] text-gray-400 mt-2">
                {copied ? '✓ Copied!' : 'Click to copy'}
              </p>
            </button>
          )
        })}
      </div>
    </ToolPage>
  )
}
