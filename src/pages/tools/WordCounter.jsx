import { useState, useMemo } from 'react'
import ToolPage from '../../components/ToolPage.jsx'
import { useCopy } from '../../hooks/useCopy.js'

const SAMPLE = 'The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs.'

function analyze(text) {
  if (!text.trim()) return { words: 0, chars: 0, charsNoSpace: 0, sentences: 0, paragraphs: 0, readTime: 0 }
  const words = text.trim().split(/\s+/).filter(Boolean).length
  const chars = text.length
  const charsNoSpace = text.replace(/\s/g, '').length
  const sentences = text.split(/[.!?]+/).filter(s => s.trim()).length
  const paragraphs = text.split(/\n\s*\n/).filter(p => p.trim()).length || 1
  const readTime = Math.ceil(words / 200)
  return { words, chars, charsNoSpace, sentences, paragraphs, readTime }
}

function StatCard({ label, value }) {
  return (
    <div className="bg-gray-50 rounded-xl p-4 text-center">
      <p className="text-2xl font-semibold text-gray-900">{value.toLocaleString()}</p>
      <p className="text-xs text-gray-500 mt-1">{label}</p>
    </div>
  )
}

export default function WordCounter() {
  const [text, setText] = useState(SAMPLE)
  const { copy, isCopied } = useCopy()
  const stats = useMemo(() => analyze(text), [text])

  return (
    <ToolPage
      title="Word Counter"
      description="Paste or type your text to count words, characters, sentences, and estimate reading time."
    >
      <div className="card space-y-4">
        <textarea
          className="tool-input min-h-48"
          placeholder="Start typing or paste your text here…"
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <div className="flex items-center gap-2 flex-wrap">
          <button className="tool-btn" onClick={() => setText(SAMPLE)}>Load sample</button>
          <button className="tool-btn" onClick={() => setText('')}>Clear</button>
          <button className="tool-btn ml-auto" onClick={() => copy(text)}>
            {isCopied() ? '✓ Copied' : 'Copy text'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <StatCard label="Words" value={stats.words} />
        <StatCard label="Characters" value={stats.chars} />
        <StatCard label="Chars (no spaces)" value={stats.charsNoSpace} />
        <StatCard label="Sentences" value={stats.sentences} />
        <StatCard label="Paragraphs" value={stats.paragraphs} />
        <StatCard label={`Min read (200 wpm)`} value={stats.readTime} />
      </div>

      {text.trim() && (
        <div className="card">
          <p className="section-label">Top words</p>
          <div className="flex flex-wrap gap-2">
            {Object.entries(
              text.toLowerCase().match(/\b[a-z]{3,}\b/g)?.reduce((acc, w) => {
                acc[w] = (acc[w] || 0) + 1; return acc
              }, {}) || {}
            )
              .sort((a, b) => b[1] - a[1])
              .slice(0, 12)
              .map(([word, count]) => (
                <span key={word} className="inline-flex items-center gap-1.5 rounded-lg bg-gray-50 border border-gray-100 px-3 py-1.5 text-sm">
                  <span className="text-gray-800">{word}</span>
                  <span className="text-xs text-gray-400">{count}</span>
                </span>
              ))}
          </div>
        </div>
      )}
    </ToolPage>
  )
}
