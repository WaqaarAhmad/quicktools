import { NavLink, Link } from 'react-router-dom'
import { TOOLS, CATEGORIES } from '../utils/tools.js'

export default function Sidebar({ onClose }) {
  return (
    <aside className="flex flex-col h-full bg-white border-r border-gray-100 w-64 shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-4 border-b border-gray-100">
        <Link to="/" className="flex items-center gap-2.5" onClick={onClose}>
          <div className="w-7 h-7 rounded-lg bg-brand-500 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-white" />
          </div>
          <span className="font-semibold text-gray-900 tracking-tight">QuickTools</span>
        </Link>
        {onClose && (
          <button onClick={onClose} className="ml-auto text-gray-400 hover:text-gray-600 text-xl leading-none">×</button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-3">
        <NavLink
          to="/"
          end
          onClick={onClose}
          className={({ isActive }) =>
            `flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm mb-1 transition-colors ${
              isActive ? 'bg-brand-50 text-brand-700 font-medium' : 'text-gray-600 hover:bg-gray-50'
            }`
          }
        >
          <span className="text-base">🏠</span> Home
        </NavLink>

        {CATEGORIES.map(cat => (
          <div key={cat} className="mt-4">
            <p className="px-3 text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-1">
              {cat}
            </p>
            {TOOLS.filter(t => t.category === cat).map(tool => (
              <NavLink
                key={tool.id}
                to={tool.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors ${
                    isActive ? 'bg-brand-50 text-brand-700 font-medium' : 'text-gray-600 hover:bg-gray-50'
                  }`
                }
              >
                <span className="text-base w-5 text-center">{tool.icon}</span>
                <span className="truncate">{tool.name}</span>
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-gray-100">
        <p className="text-[11px] text-gray-400">© 2026 QuickTools · Free forever</p>
      </div>
    </aside>
  )
}
