import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { TOOLS, CATEGORIES } from '../utils/tools.js'
import AdBanner from '../components/AdBanner.jsx'

export default function Home() {
  const [search, setSearch] = useState('')
  const [activeCat, setActiveCat] = useState('All')

  useEffect(() => { document.title = 'QuickTools — Free Online Utilities' }, [])

  const filtered = TOOLS.filter(t => {
    const matchCat = activeCat === 'All' || t.category === activeCat
    const q = search.toLowerCase()
    const matchSearch = !q || t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q) || t.keywords.some(k => k.includes(q))
    return matchCat && matchSearch
  })

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="text-center pt-4 pb-2">
        <h1 className="text-3xl font-semibold text-gray-900 tracking-tight">Everyday tools,<br />instantly ready</h1>
        <p className="mt-3 text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
          Free browser-based utilities for text, numbers, security, and development. No sign-up. No data sent anywhere.
        </p>
        <div className="relative mt-6 max-w-md mx-auto">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-base">🔍</span>
          <input
            type="search"
            className="w-full rounded-2xl border border-gray-200 bg-white pl-10 pr-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 shadow-sm"
            placeholder="Search tools…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 flex-wrap">
        {['All', ...CATEGORIES].map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCat(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              activeCat === cat
                ? 'bg-brand-500 text-white'
                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            {cat}
          </button>
        ))}
        <span className="ml-auto text-xs text-gray-400 self-center">{filtered.length} tool{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      {/* Tool grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">🔍</p>
          <p className="text-sm">No tools match "{search}"</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(tool => (
            <Link
              key={tool.id}
              to={tool.path}
              className="group bg-white rounded-2xl border border-gray-100 p-5 hover:border-gray-200 hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-2xl">{tool.icon}</span>
                {tool.popular && (
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-amber-50 text-amber-700">Popular</span>
                )}
              </div>
              <h2 className="font-semibold text-gray-900 text-sm group-hover:text-brand-600 transition-colors">{tool.name}</h2>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">{tool.description}</p>
              <div className="mt-3 flex items-center gap-1.5">
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">{tool.category}</span>
              </div>
            </Link>
          ))}
        </div>
      )}

      <AdBanner size="leaderboard" className="mt-8" />
    </div>
  )
}
