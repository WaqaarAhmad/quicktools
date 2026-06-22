import { useState } from 'react'
import ToolPage from '../../components/ToolPage.jsx'
import { useCopy } from '../../hooks/useCopy.js'

const SAMPLE = `{"name":"QuickTools","version":"1.0","tools":["word-counter","case-converter","hash-generator"],"meta":{"author":"You","free":true}}`

export default function JsonFormatter() {
  const [input, setInput] = useState(SAMPLE)
  const [indent, setIndent] = useState(2)
  const [error, setError] = useState('')
  const { copy, isCopied } = useCopy()

  function format() {
    try {
      const parsed = JSON.parse(input)
      setInput(JSON.stringify(parsed, null, indent))
      setError('')
    } catch (e) {
      setError(e.message)
    }
  }

  function minify() {
    try {
      setInput(JSON.stringify(JSON.parse(input)))
      setError('')
    } catch (e) {
      setError(e.message)
    }
  }

  function validate() {
    try {
      JSON.parse(input)
      setError('✓ Valid JSON')
    } catch (e) {
      setError(e.message)
    }
  }

  const isValid = (() => { try { JSON.parse(input); return true } catch { return false } })()

  return (
    <ToolPage
      title="JSON Formatter"
      description="Beautify, minify, and validate JSON. All processing happens in your browser."
    >
      <div className="card space-y-3">
        <div className="flex items-center gap-2 flex-wrap">
          <button className="tool-btn-primary" onClick={format}>Beautify</button>
          <button className="tool-btn" onClick={minify}>Minify</button>
          <button className="tool-btn" onClick={validate}>Validate</button>
          <div className="flex items-center gap-2 ml-auto">
            <label className="text-xs text-gray-500">Indent</label>
            <select value={indent} onChange={e => setIndent(Number(e.target.value))} className="text-sm border border-gray-200 rounded-lg px-2 py-1">
              <option value={2}>2 spaces</option>
              <option value={4}>4 spaces</option>
              <option value={1}>1 tab</option>
            </select>
          </div>
        </div>

        <textarea
          className="tool-input font-mono min-h-72 text-xs"
          placeholder="Paste your JSON here…"
          value={input}
          onChange={e => { setInput(e.target.value); setError('') }}
          spellCheck={false}
        />

        {error && (
          <p className={`text-sm px-3 py-2 rounded-lg ${error.startsWith('✓') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
            {error}
          </p>
        )}

        <div className="flex items-center gap-2">
          <span className={`text-xs px-2 py-1 rounded-full font-medium ${isValid ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-500'}`}>
            {isValid ? '✓ Valid JSON' : '✗ Invalid JSON'}
          </span>
          <span className="text-xs text-gray-400">{input.length.toLocaleString()} chars</span>
          <button className="copy-btn ml-auto" onClick={() => copy(input)}>
            {isCopied() ? '✓ Copied' : 'Copy'}
          </button>
          <button className="tool-btn text-xs" onClick={() => { setInput(SAMPLE); setError('') }}>Sample</button>
          <button className="tool-btn text-xs" onClick={() => { setInput(''); setError('') }}>Clear</button>
        </div>
      </div>
    </ToolPage>
  )
}
