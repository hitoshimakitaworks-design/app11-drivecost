'use client'
import { useState } from 'react'
import { useI18n } from '@/lib/i18n'
import { MapPin, ExternalLink } from 'lucide-react'

function formatYen(value: number): string {
  return `¥${Math.round(value).toLocaleString()}`
}

export default function Home() {
  const { t, lang } = useI18n()
  const [distance, setDistance] = useState('')
  const [fuelEconomy, setFuelEconomy] = useState('')
  const [gasPrice, setGasPrice] = useState('175')
  const [toll, setToll] = useState('')
  const [fromPlace, setFromPlace] = useState('')
  const [toPlace, setToPlace] = useState('')

  const dist = parseFloat(distance) || 0
  const fe = parseFloat(fuelEconomy) || 0
  const gp = parseFloat(gasPrice) || 0
  const tollFee = parseFloat(toll) || 0

  const gasCost = fe > 0 ? (dist / fe) * gp : 0
  const totalCost = gasCost + tollFee
  const costPerKm = dist > 0 ? totalCost / dist : 0
  const hasResult = dist > 0 && fe > 0 && gp > 0

  const openMaps = () => {
    const from = encodeURIComponent(fromPlace.trim() || (lang === 'ja' ? '出発地' : 'Start'))
    const to = encodeURIComponent(toPlace.trim() || (lang === 'ja' ? '目的地' : 'Destination'))
    window.open(`https://www.google.com/maps/dir/${from}/${to}`, '_blank')
  }

  return (
    <main className="max-w-lg mx-auto px-4 py-8">
      <div className="mb-6 text-center">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">{t.appName}</h1>
        <p className="text-base text-gray-500">{t.tagline}</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-5 mb-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              {lang === 'ja' ? '距離（km）' : 'Distance (km)'}
            </label>
            <input type="number" min={0} step="0.1"
              placeholder={lang === 'ja' ? '例: 150' : 'e.g. 150'}
              value={distance} onChange={e => setDistance(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-base" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              {lang === 'ja' ? '燃費（km/L）' : 'Fuel economy (km/L)'}
            </label>
            <input type="number" min={0} step="0.1"
              placeholder={lang === 'ja' ? '例: 15' : 'e.g. 15'}
              value={fuelEconomy} onChange={e => setFuelEconomy(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-base" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              {lang === 'ja' ? 'ガソリン代（¥/L）' : 'Gas price (¥/L)'}
            </label>
            <input type="number" min={0} step="1"
              value={gasPrice} onChange={e => setGasPrice(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-base" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              {lang === 'ja' ? '有料道路代（¥）任意' : 'Toll fee (¥) optional'}
            </label>
            <input type="number" min={0} step="10" placeholder="0"
              value={toll} onChange={e => setToll(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-base" />
          </div>
        </div>
      </div>

      {hasResult && (
        <div className="bg-blue-50 rounded-xl border border-blue-200 p-5 mb-4">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div>
              <p className="text-xs text-gray-500 mb-1">{lang === 'ja' ? 'ガソリン代' : 'Gas cost'}</p>
              <p className="text-xl font-bold text-gray-800">{formatYen(gasCost)}</p>
            </div>
            <div className="border-x border-blue-200">
              <p className="text-xs text-gray-500 mb-1">{lang === 'ja' ? '合計費用' : 'Total cost'}</p>
              <p className="text-xl font-bold text-blue-600">{formatYen(totalCost)}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">{lang === 'ja' ? '1kmあたり' : 'Per km'}</p>
              <p className="text-xl font-bold text-gray-800">{formatYen(costPerKm)}</p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <p className="text-sm font-medium text-gray-600 mb-3 flex items-center gap-2">
          <MapPin size={15} className="text-green-600" />
          {lang === 'ja' ? 'Googleマップで経路確認（任意）' : 'Open route in Google Maps (optional)'}
        </p>
        <div className="space-y-2 mb-3">
          <input type="text"
            placeholder={lang === 'ja' ? '出発地（例: 東京駅）' : 'From (e.g. Tokyo Station)'}
            value={fromPlace} onChange={e => setFromPlace(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-base" />
          <input type="text"
            placeholder={lang === 'ja' ? '目的地（例: 大阪駅）' : 'To (e.g. Osaka Station)'}
            value={toPlace} onChange={e => setToPlace(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-base" />
        </div>
        <button onClick={openMaps}
          className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-medium py-3 rounded-xl transition-colors min-h-[44px]">
          <ExternalLink size={16} />
          {lang === 'ja' ? 'Googleマップで開く' : 'Open in Google Maps'}
        </button>
      </div>
    </main>
  )
}
