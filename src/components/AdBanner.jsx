// AdBanner — replace the placeholder div with your AdSense <ins> tag
// Sizes: 'leaderboard' (728×90), 'rectangle' (336×280), 'banner' (468×60)

export default function AdBanner({ size = 'rectangle', className = '' }) {
  const dims = {
    leaderboard: 'h-[90px] max-w-[728px]',
    rectangle:   'h-[280px] max-w-[336px]',
    banner:      'h-[60px]  max-w-[468px]',
  }

  return (
    <div className={`flex items-center justify-center mx-auto rounded-xl bg-gray-100 border border-dashed border-gray-200 ${dims[size]} w-full ${className}`}>
      <span className="text-xs text-gray-400 font-medium tracking-wide select-none">
        Advertisement
      </span>
      {/*
        ✅ Replace above div contents with your AdSense unit, e.g.:
        <ins className="adsbygoogle"
             style={{ display: 'block' }}
             data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
             data-ad-slot="XXXXXXXXXX"
             data-ad-format="auto"
             data-full-width-responsive="true" />
        <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
      */}
    </div>
  )
}
