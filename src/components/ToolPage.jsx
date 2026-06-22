import { useEffect } from 'react'
import AdBanner from './AdBanner.jsx'

export default function ToolPage({ title, description, children }) {
  useEffect(() => {
    document.title = `${title} — QuickTools`
  }, [title])

  return (
    <div className="space-y-6">
      {/* Tool header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">{title}</h1>
        {description && (
          <p className="mt-1 text-sm text-gray-500 leading-relaxed">{description}</p>
        )}
      </div>

      {/* Tool content */}
      {children}

      {/* In-content ad */}
      <div className="pt-2">
        <AdBanner size="rectangle" />
      </div>
    </div>
  )
}
