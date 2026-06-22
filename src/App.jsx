import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import WordCounter from './pages/tools/WordCounter.jsx'
import CaseConverter from './pages/tools/CaseConverter.jsx'
import HashGenerator from './pages/tools/HashGenerator.jsx'
import PasswordGenerator from './pages/tools/PasswordGenerator.jsx'
import JsonFormatter from './pages/tools/JsonFormatter.jsx'
import PercentageCalculator from './pages/tools/PercentageCalculator.jsx'
import CurrencyConverter from './pages/tools/CurrencyConverter.jsx'
import MeasurementConverter from './pages/tools/MeasurementConverter.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="tools/word-counter"         element={<WordCounter />} />
          <Route path="tools/case-converter"        element={<CaseConverter />} />
          <Route path="tools/hash-generator"        element={<HashGenerator />} />
          <Route path="tools/password-generator"    element={<PasswordGenerator />} />
          <Route path="tools/json-formatter"        element={<JsonFormatter />} />
          <Route path="tools/percentage-calculator"  element={<PercentageCalculator />} />
          <Route path="tools/currency-converter"     element={<CurrencyConverter />} />
          <Route path="tools/measurement-converter"  element={<MeasurementConverter />} />
          <Route path="*" element={
            <div className="text-center py-24">
              <p className="text-5xl mb-4">🔧</p>
              <h1 className="text-xl font-semibold text-gray-800">Page not found</h1>
              <a href="/" className="mt-4 inline-block text-sm text-brand-600 hover:underline">← Back to tools</a>
            </div>
          } />
        </Route>
      </Routes>
      <Analytics />
    </BrowserRouter>
  )
}
