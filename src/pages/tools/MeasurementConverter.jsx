import { useState, useMemo } from 'react'
import ToolPage from '../../components/ToolPage.jsx'
import { useCopy } from '../../hooks/useCopy.js'

const CATEGORIES = {
  Length: {
    icon: '📏',
    base: 'meter',
    units: {
      kilometer:   { label: 'Kilometer',   symbol: 'km',   toBase: 1000 },
      meter:       { label: 'Meter',        symbol: 'm',    toBase: 1 },
      centimeter:  { label: 'Centimeter',   symbol: 'cm',   toBase: 0.01 },
      millimeter:  { label: 'Millimeter',   symbol: 'mm',   toBase: 0.001 },
      mile:        { label: 'Mile',         symbol: 'mi',   toBase: 1609.344 },
      yard:        { label: 'Yard',         symbol: 'yd',   toBase: 0.9144 },
      foot:        { label: 'Foot',         symbol: 'ft',   toBase: 0.3048 },
      inch:        { label: 'Inch',         symbol: 'in',   toBase: 0.0254 },
      nautical_mile: { label: 'Nautical Mile', symbol: 'nmi', toBase: 1852 },
    }
  },
  Weight: {
    icon: '⚖️',
    base: 'kilogram',
    units: {
      tonne:      { label: 'Tonne',       symbol: 't',    toBase: 1000 },
      kilogram:   { label: 'Kilogram',    symbol: 'kg',   toBase: 1 },
      gram:       { label: 'Gram',        symbol: 'g',    toBase: 0.001 },
      milligram:  { label: 'Milligram',   symbol: 'mg',   toBase: 0.000001 },
      pound:      { label: 'Pound',       symbol: 'lb',   toBase: 0.453592 },
      ounce:      { label: 'Ounce',       symbol: 'oz',   toBase: 0.0283495 },
      stone:      { label: 'Stone',       symbol: 'st',   toBase: 6.35029 },
    }
  },
  Temperature: {
    icon: '🌡️',
    base: 'celsius',
    units: {
      celsius:    { label: 'Celsius',    symbol: '°C' },
      fahrenheit: { label: 'Fahrenheit', symbol: '°F' },
      kelvin:     { label: 'Kelvin',     symbol: 'K'  },
    }
  },
  Area: {
    icon: '🗺️',
    base: 'square_meter',
    units: {
      square_kilometer: { label: 'Square Kilometer', symbol: 'km²',  toBase: 1e6 },
      square_meter:     { label: 'Square Meter',     symbol: 'm²',   toBase: 1 },
      square_centimeter:{ label: 'Square Centimeter',symbol: 'cm²',  toBase: 0.0001 },
      hectare:          { label: 'Hectare',          symbol: 'ha',   toBase: 10000 },
      acre:             { label: 'Acre',             symbol: 'ac',   toBase: 4046.86 },
      square_mile:      { label: 'Square Mile',      symbol: 'mi²',  toBase: 2589988.11 },
      square_yard:      { label: 'Square Yard',      symbol: 'yd²',  toBase: 0.836127 },
      square_foot:      { label: 'Square Foot',      symbol: 'ft²',  toBase: 0.092903 },
      square_inch:      { label: 'Square Inch',      symbol: 'in²',  toBase: 0.00064516 },
      marla:            { label: 'Marla',            symbol: 'marla',toBase: 25.2929 },
      kanal:            { label: 'Kanal',            symbol: 'kanal',toBase: 505.857 },
    }
  },
  Volume: {
    icon: '🧪',
    base: 'liter',
    units: {
      cubic_meter:  { label: 'Cubic Meter',  symbol: 'm³',  toBase: 1000 },
      liter:        { label: 'Liter',        symbol: 'L',   toBase: 1 },
      milliliter:   { label: 'Milliliter',   symbol: 'mL',  toBase: 0.001 },
      gallon_us:    { label: 'Gallon (US)',  symbol: 'gal', toBase: 3.78541 },
      gallon_uk:    { label: 'Gallon (UK)',  symbol: 'gal UK', toBase: 4.54609 },
      quart:        { label: 'Quart',        symbol: 'qt',  toBase: 0.946353 },
      pint:         { label: 'Pint',         symbol: 'pt',  toBase: 0.473176 },
      cup:          { label: 'Cup',          symbol: 'cup', toBase: 0.24 },
      fluid_ounce:  { label: 'Fluid Ounce', symbol: 'fl oz', toBase: 0.0295735 },
      tablespoon:   { label: 'Tablespoon',  symbol: 'tbsp', toBase: 0.0147868 },
      teaspoon:     { label: 'Teaspoon',    symbol: 'tsp',  toBase: 0.00492892 },
    }
  },
  Speed: {
    icon: '💨',
    base: 'mps',
    units: {
      mps:   { label: 'Meters/second',   symbol: 'm/s',  toBase: 1 },
      kph:   { label: 'Kilometers/hour', symbol: 'km/h', toBase: 0.277778 },
      mph:   { label: 'Miles/hour',      symbol: 'mph',  toBase: 0.44704 },
      knot:  { label: 'Knot',            symbol: 'kn',   toBase: 0.514444 },
      fps:   { label: 'Feet/second',     symbol: 'ft/s', toBase: 0.3048 },
    }
  },
  Data: {
    icon: '💾',
    base: 'byte',
    units: {
      bit:       { label: 'Bit',       symbol: 'b',   toBase: 0.125 },
      byte:      { label: 'Byte',      symbol: 'B',   toBase: 1 },
      kilobyte:  { label: 'Kilobyte',  symbol: 'KB',  toBase: 1024 },
      megabyte:  { label: 'Megabyte',  symbol: 'MB',  toBase: 1048576 },
      gigabyte:  { label: 'Gigabyte',  symbol: 'GB',  toBase: 1073741824 },
      terabyte:  { label: 'Terabyte',  symbol: 'TB',  toBase: 1099511627776 },
      petabyte:  { label: 'Petabyte',  symbol: 'PB',  toBase: 1.126e15 },
    }
  },
}

function convertTemp(value, from, to) {
  const v = parseFloat(value)
  if (isNaN(v)) return ''
  let celsius
  if (from === 'celsius')    celsius = v
  if (from === 'fahrenheit') celsius = (v - 32) * 5/9
  if (from === 'kelvin')     celsius = v - 273.15
  if (to === 'celsius')      return celsius
  if (to === 'fahrenheit')   return celsius * 9/5 + 32
  if (to === 'kelvin')       return celsius + 273.15
}

function convertUnit(value, from, to, units) {
  const v = parseFloat(value)
  if (isNaN(v)) return ''
  const inBase = v * units[from].toBase
  return inBase / units[to].toBase
}

function fmt(n) {
  if (n === '' || n === undefined) return ''
  const num = parseFloat(n)
  if (isNaN(num)) return ''
  if (Math.abs(num) >= 1e10 || (Math.abs(num) < 0.0001 && num !== 0)) return num.toExponential(4)
  return parseFloat(num.toPrecision(8)).toLocaleString(undefined, { maximumFractionDigits: 8 })
}

export default function MeasurementConverter() {
  const [activeCat, setActiveCat] = useState('Length')
  const [value, setValue] = useState('1')
  const [from, setFrom] = useState('meter')
  const [to, setTo] = useState('foot')
  const { copy, isCopied } = useCopy()

  const catData = CATEGORIES[activeCat]
  const units = catData.units
  const unitKeys = Object.keys(units)

  // When switching category, reset from/to to first two units
  const handleCatChange = cat => {
    setActiveCat(cat)
    const keys = Object.keys(CATEGORIES[cat].units)
    setFrom(keys[0])
    setTo(keys[1])
    setValue('1')
  }

  const result = useMemo(() => {
    if (!value || isNaN(parseFloat(value))) return ''
    if (activeCat === 'Temperature') return convertTemp(value, from, to)
    return convertUnit(value, from, to, units)
  }, [value, from, to, activeCat, units])

  // All-unit grid
  const allResults = useMemo(() => {
    return unitKeys.map(key => {
      let res
      if (activeCat === 'Temperature') res = convertTemp(value || 0, from, key)
      else res = convertUnit(value || 0, from, key, units)
      return { key, ...units[key], result: fmt(res) }
    })
  }, [value, from, activeCat, units, unitKeys])

  return (
    <ToolPage
      title="Measurement Converter"
      description="Convert length, weight, temperature, area, volume, speed, and data units."
    >
      {/* Category tabs */}
      <div className="flex gap-2 flex-wrap">
        {Object.entries(CATEGORIES).map(([cat, { icon }]) => (
          <button
            key={cat}
            onClick={() => handleCatChange(cat)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              activeCat === cat ? 'bg-brand-500 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            <span>{icon}</span> {cat}
          </button>
        ))}
      </div>

      {/* Converter */}
      <div className="card space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-end">
          <div className="flex-1 min-w-0">
            <label className="section-label">Value</label>
            <input
              type="number" value={value} onChange={e => setValue(e.target.value)}
              className="tool-input !py-3 text-lg font-semibold"
              placeholder="Enter value"
            />
          </div>
          <div className="w-full sm:w-48">
            <label className="section-label">From</label>
            <select value={from} onChange={e => setFrom(e.target.value)} className="tool-input !py-3">
              {unitKeys.map(k => <option key={k} value={k}>{units[k].label} ({units[k].symbol})</option>)}
            </select>
          </div>
          <button
            onClick={() => { setFrom(to); setTo(from) }}
            className="p-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors text-lg self-end"
          >⇄</button>
          <div className="w-full sm:w-48">
            <label className="section-label">To</label>
            <select value={to} onChange={e => setTo(e.target.value)} className="tool-input !py-3">
              {unitKeys.map(k => <option key={k} value={k}>{units[k].label} ({units[k].symbol})</option>)}
            </select>
          </div>
        </div>

        {/* Result */}
        <div className="bg-brand-50 rounded-2xl px-5 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-brand-600 font-medium mb-0.5">
              {value || '0'} {units[from]?.symbol} =
            </p>
            <p className="text-3xl font-bold text-brand-700 tracking-tight">
              {fmt(result) || '—'} <span className="text-xl font-semibold">{units[to]?.symbol}</span>
            </p>
          </div>
          <button className="copy-btn shrink-0" onClick={() => copy(fmt(result), 'main')}>
            {isCopied('main') ? '✓ Copied' : 'Copy'}
          </button>
        </div>
      </div>

      {/* All units grid */}
      <div className="card space-y-3">
        <p className="section-label">{value || '1'} {units[from]?.label} in all {activeCat.toLowerCase()} units</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {allResults.map(u => (
            <button
              key={u.key}
              onClick={() => copy(u.result, u.key)}
              className={`flex items-center justify-between bg-gray-50 hover:bg-gray-100 rounded-xl px-3 py-2.5 transition-colors text-left ${u.key === from ? 'ring-1 ring-brand-300' : ''}`}
            >
              <div>
                <p className="text-xs font-medium text-gray-700">{u.label}</p>
                <p className="text-[10px] text-gray-400">{u.symbol}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-800">{u.result}</p>
                {isCopied(u.key) && <p className="text-[10px] text-green-600">✓ copied</p>}
              </div>
            </button>
          ))}
        </div>
      </div>
    </ToolPage>
  )
}
