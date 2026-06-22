import { useState } from 'react'
import ToolPage from '../../components/ToolPage.jsx'
import { useCopy } from '../../hooks/useCopy.js'

function fmt(n) {
  if (isNaN(n) || !isFinite(n)) return '—'
  return Number(n.toFixed(6)).toLocaleString(undefined, { maximumFractionDigits: 6 })
}

function CalcCard({ title, description, inputs, result, onCopy, copied }) {
  return (
    <div className="card space-y-3">
      <div>
        <p className="font-medium text-sm text-gray-800">{title}</p>
        <p className="text-xs text-gray-400 mt-0.5">{description}</p>
      </div>
      <div className="flex flex-wrap gap-2 items-center">
        {inputs}
      </div>
      {result !== null && (
        <div className="flex items-center gap-3 bg-brand-50 rounded-xl px-4 py-3">
          <span className="font-semibold text-brand-700 text-lg flex-1">{result}</span>
          <button className="copy-btn" onClick={onCopy}>{copied ? '✓' : 'Copy'}</button>
        </div>
      )}
    </div>
  )
}

function NumInput({ value, onChange, placeholder }) {
  return (
    <input
      type="number" value={value} onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-28 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-300 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
    />
  )
}

export default function PercentageCalculator() {
  const { copy, isCopied } = useCopy()

  // 1. X% of Y
  const [p1, setP1] = useState('20')
  const [v1, setV1] = useState('500')
  const r1 = fmt((parseFloat(p1) / 100) * parseFloat(v1))

  // 2. X is what % of Y
  const [x2, setX2] = useState('75')
  const [y2, setY2] = useState('300')
  const r2 = fmt((parseFloat(x2) / parseFloat(y2)) * 100) + (isNaN(parseFloat(x2) / parseFloat(y2)) ? '' : '%')

  // 3. % increase/decrease
  const [from3, setFrom3] = useState('80')
  const [to3, setTo3] = useState('100')
  const diff3 = ((parseFloat(to3) - parseFloat(from3)) / parseFloat(from3)) * 100
  const r3 = isFinite(diff3) ? `${diff3 >= 0 ? '+' : ''}${fmt(diff3)}%` : '—'

  // 4. Add % to number
  const [base4, setBase4] = useState('200')
  const [pct4, setPct4] = useState('15')
  const r4 = fmt(parseFloat(base4) * (1 + parseFloat(pct4) / 100))

  // 5. Subtract % from number
  const [base5, setBase5] = useState('200')
  const [pct5, setPct5] = useState('15')
  const r5 = fmt(parseFloat(base5) * (1 - parseFloat(pct5) / 100))

  // 6. Original value before % increase
  const [final6, setFinal6] = useState('115')
  const [pct6, setPct6] = useState('15')
  const r6 = fmt(parseFloat(final6) / (1 + parseFloat(pct6) / 100))

  return (
    <ToolPage
      title="Percentage Calculator"
      description="Six percentage calculators covering the most common use cases. Results update instantly."
    >
      <div className="grid gap-4">
        <CalcCard
          title="What is X% of Y?"
          description="e.g. What is 20% of 500?"
          inputs={<><NumInput value={p1} onChange={setP1} placeholder="%" /><span className="text-gray-400 text-sm">% of</span><NumInput value={v1} onChange={setV1} placeholder="value" /></>}
          result={r1}
          onCopy={() => copy(r1, 'r1')}
          copied={isCopied('r1')}
        />
        <CalcCard
          title="X is what % of Y?"
          description="e.g. 75 is what % of 300?"
          inputs={<><NumInput value={x2} onChange={setX2} placeholder="X" /><span className="text-gray-400 text-sm">is what % of</span><NumInput value={y2} onChange={setY2} placeholder="Y" /></>}
          result={r2}
          onCopy={() => copy(r2, 'r2')}
          copied={isCopied('r2')}
        />
        <CalcCard
          title="Percentage change"
          description="Increase or decrease from one value to another"
          inputs={<><span className="text-gray-400 text-sm">From</span><NumInput value={from3} onChange={setFrom3} placeholder="from" /><span className="text-gray-400 text-sm">to</span><NumInput value={to3} onChange={setTo3} placeholder="to" /></>}
          result={r3}
          onCopy={() => copy(r3, 'r3')}
          copied={isCopied('r3')}
        />
        <CalcCard
          title="Add a percentage"
          description="e.g. Price + VAT / tip"
          inputs={<><NumInput value={base4} onChange={setBase4} placeholder="value" /><span className="text-gray-400 text-sm">+</span><NumInput value={pct4} onChange={setPct4} placeholder="%" /><span className="text-gray-400 text-sm">%</span></>}
          result={r4}
          onCopy={() => copy(r4, 'r4')}
          copied={isCopied('r4')}
        />
        <CalcCard
          title="Subtract a percentage"
          description="e.g. Price after discount"
          inputs={<><NumInput value={base5} onChange={setBase5} placeholder="value" /><span className="text-gray-400 text-sm">−</span><NumInput value={pct5} onChange={setPct5} placeholder="%" /><span className="text-gray-400 text-sm">%</span></>}
          result={r5}
          onCopy={() => copy(r5, 'r5')}
          copied={isCopied('r5')}
        />
        <CalcCard
          title="Reverse percentage"
          description="Original value before a % increase was applied"
          inputs={<><span className="text-gray-400 text-sm">Final value</span><NumInput value={final6} onChange={setFinal6} placeholder="final" /><span className="text-gray-400 text-sm">after</span><NumInput value={pct6} onChange={setPct6} placeholder="%" /><span className="text-gray-400 text-sm">% increase</span></>}
          result={r6}
          onCopy={() => copy(r6, 'r6')}
          copied={isCopied('r6')}
        />
      </div>
    </ToolPage>
  )
}
