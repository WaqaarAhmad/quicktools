import { useState, useEffect, useCallback } from 'react'
import ToolPage from '../../components/ToolPage.jsx'
import { useCopy } from '../../hooks/useCopy.js'

// Popular currencies shown by default
const POPULAR = ['USD', 'EUR', 'GBP', 'JPY', 'PKR', 'AED', 'SAR', 'CAD', 'AUD', 'CNY', 'INR', 'CHF', 'SGD', 'MYR', 'TRY']

const CURRENCY_NAMES = {
  USD: 'US Dollar', EUR: 'Euro', GBP: 'British Pound', JPY: 'Japanese Yen',
  PKR: 'Pakistani Rupee', AED: 'UAE Dirham', SAR: 'Saudi Riyal',
  CAD: 'Canadian Dollar', AUD: 'Australian Dollar', CNY: 'Chinese Yuan',
  INR: 'Indian Rupee', CHF: 'Swiss Franc', SGD: 'Singapore Dollar',
  MYR: 'Malaysian Ringgit', TRY: 'Turkish Lira', KWD: 'Kuwaiti Dinar',
  QAR: 'Qatari Riyal', BHD: 'Bahraini Dinar', OMR: 'Omani Rial',
  EGP: 'Egyptian Pound', NGN: 'Nigerian Naira', ZAR: 'South African Rand',
  BRL: 'Brazilian Real', MXN: 'Mexican Peso', KRW: 'South Korean Won',
  THB: 'Thai Baht', IDR: 'Indonesian Rupiah', HKD: 'Hong Kong Dollar',
  NOK: 'Norwegian Krone', SEK: 'Swedish Krona', DKK: 'Danish Krone',
  NZD: 'New Zealand Dollar', RUB: 'Russian Ruble', PLN: 'Polish Zloty',
}

const FLAG = code => {
  const flags = { USD:'🇺🇸', EUR:'🇪🇺', GBP:'🇬🇧', JPY:'🇯🇵', PKR:'🇵🇰', AED:'🇦🇪', SAR:'🇸🇦', CAD:'🇨🇦', AUD:'🇦🇺', CNY:'🇨🇳', INR:'🇮🇳', CHF:'🇨🇭', SGD:'🇸🇬', MYR:'🇲🇾', TRY:'🇹🇷', KWD:'🇰🇼', QAR:'🇶🇦', BHD:'🇧🇭', OMR:'🇴🇲', EGP:'🇪🇬', NGN:'🇳🇬', ZAR:'🇿🇦', BRL:'🇧🇷', MXN:'🇲🇽', KRW:'🇰🇷', THB:'🇹🇭', IDR:'🇮🇩', HKD:'🇭🇰', NOK:'🇳🇴', SEK:'🇸🇪', DKK:'🇩🇰', NZD:'🇳🇿', RUB:'🇷🇺', PLN:'🇵🇱' }
  return flags[code] || '🏳️'
}

export default function CurrencyConverter() {
  const [rates, setRates] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [lastUpdated, setLastUpdated] = useState('')
  const [amount, setAmount] = useState('1')
  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('PKR')
  const [search, setSearch] = useState('')
  const { copy, isCopied } = useCopy()

  useEffect(() => {
    fetch('https://api.exchangerate-api.com/v4/latest/USD')
      .then(r => r.json())
      .then(data => {
        setRates(data.rates)
        setLastUpdated(new Date(data.time_last_updated * 1000).toLocaleString())
        setLoading(false)
      })
      .catch(() => {
        setError('Could not fetch live rates. Please check your connection.')
        setLoading(false)
      })
  }, [])

  const convert = useCallback((amt, f, t) => {
    if (!rates || !amt || isNaN(amt)) return ''
    const inUSD = parseFloat(amt) / rates[f]
    return (inUSD * rates[t]).toLocaleString(undefined, { maximumFractionDigits: 4 })
  }, [rates])

  const swap = () => { setFrom(to); setTo(from) }

  const allCurrencies = rates ? Object.keys(rates).sort() : []
  const displayed = allCurrencies.filter(c =>
    !search || c.includes(search.toUpperCase()) || (CURRENCY_NAMES[c] || '').toLowerCase().includes(search.toLowerCase())
  )

  const result = convert(amount, from, to)

  // Multi-currency grid (popular pairs)
  const multiResults = POPULAR.filter(c => c !== from && rates?.[c]).slice(0, 12)

  return (
    <ToolPage
      title="Currency Converter"
      description="Live exchange rates updated daily. Convert between 160+ world currencies."
    >
      {loading && (
        <div className="card flex items-center justify-center py-12 gap-3">
          <div className="w-5 h-5 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm text-gray-500">Fetching live rates…</span>
        </div>
      )}

      {error && (
        <div className="card bg-red-50 border-red-100 text-red-600 text-sm py-4 text-center">{error}</div>
      )}

      {!loading && !error && rates && (
        <>
          {/* Main converter */}
          <div className="card space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
              {/* Amount */}
              <div className="flex-1 min-w-0">
                <label className="section-label">Amount</label>
                <input
                  type="number" value={amount} onChange={e => setAmount(e.target.value)}
                  className="tool-input !py-3 text-lg font-semibold"
                  placeholder="Enter amount"
                  min="0"
                />
              </div>

              {/* From */}
              <div className="w-full sm:w-44">
                <label className="section-label">From</label>
                <select value={from} onChange={e => setFrom(e.target.value)} className="tool-input !py-3 font-medium">
                  {allCurrencies.map(c => <option key={c} value={c}>{FLAG(c)} {c} — {CURRENCY_NAMES[c] || c}</option>)}
                </select>
              </div>

              {/* Swap */}
              <button onClick={swap} className="mt-5 p-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors text-lg self-end sm:self-auto">⇄</button>

              {/* To */}
              <div className="w-full sm:w-44">
                <label className="section-label">To</label>
                <select value={to} onChange={e => setTo(e.target.value)} className="tool-input !py-3 font-medium">
                  {allCurrencies.map(c => <option key={c} value={c}>{FLAG(c)} {c} — {CURRENCY_NAMES[c] || c}</option>)}
                </select>
              </div>
            </div>

            {/* Result */}
            <div className="bg-brand-50 rounded-2xl px-5 py-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-brand-600 font-medium mb-0.5">{amount || '0'} {from} =</p>
                <p className="text-3xl font-bold text-brand-700 tracking-tight">{result || '—'} <span className="text-xl font-semibold">{to}</span></p>
                <p className="text-xs text-brand-500 mt-1">1 {from} = {convert(1, from, to)} {to}</p>
              </div>
              <div className="text-right shrink-0">
                <button className="copy-btn" onClick={() => copy(result, 'main')}>{isCopied('main') ? '✓ Copied' : 'Copy'}</button>
              </div>
            </div>

            <p className="text-xs text-gray-400 text-center">Rates updated: {lastUpdated} · Source: exchangerate-api.com</p>
          </div>

          {/* Multi-currency grid */}
          <div className="card space-y-3">
            <div className="flex items-center justify-between">
              <p className="section-label mb-0">{amount || '1'} {from} in popular currencies</p>
              <input
                type="search" value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Filter currencies…"
                className="text-xs border border-gray-200 rounded-lg px-3 py-1.5 w-40 focus:outline-none focus:border-brand-500"
              />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {(search ? displayed : multiResults).filter(c => c !== from).map(c => (
                <div key={c} className="flex items-center justify-between bg-gray-50 rounded-xl px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{FLAG(c)}</span>
                    <div>
                      <p className="text-xs font-medium text-gray-700">{c}</p>
                      <p className="text-[10px] text-gray-400">{CURRENCY_NAMES[c] || ''}</p>
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-gray-800">{convert(amount || 1, from, c)}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </ToolPage>
  )
}
