'use client'
import { useState } from 'react'
const ERAS = ['1920s','1930s','1940s','1950s','1960s','1970s','1980s','1990s','2000s','2010s','2020s']
const COUNTRIES = ['US','UK','JP','FR','BR','DE','MX','IN','AU','KR']
export default function Home() {
  const [era, setEra] = useState('1950s')
  const [country, setCountry] = useState('US')
  const [tracks, setTracks] = useState<any[]>([])
  const [currentTrack, setCurrentTrack] = useState<any>(null)
  const [playing, setPlaying] = useState(false)
  const fetchMusic = async () => {
    const res = await fetch(`/api/music?era=${era}&country=${country}`)
    const data = await res.json()
    setTracks(data.tracks || [])
  }
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">Radiooooo</h1>
        <p className="text-gray-400 mb-8">Music time machine - travel through eras</p>
        <div className="grid grid-cols-2 gap-6 mb-8">
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">Select Era</label>
            <div className="flex flex-wrap gap-2">
              {ERAS.map(e => (
                <button key={e} onClick={() => setEra(e)} className={`px-4 py-2 rounded-lg transition-all ${era === e ? 'bg-purple-600 text-white' : 'bg-white/10 text-gray-300 hover:bg-white/20'}`}>{e}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">Select Country</label>
            <div className="flex flex-wrap gap-2">
              {COUNTRIES.map(c => (
                <button key={c} onClick={() => setCountry(c)} className={`px-4 py-2 rounded-lg transition-all ${country === c ? 'bg-pink-600 text-white' : 'bg-white/10 text-gray-300 hover:bg-white/20'}`}>{c}</button>
              ))}
            </div>
          </div>
        </div>
        <button onClick={fetchMusic} className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition mb-8">Discover Music</button>
        {tracks.length > 0 && (
          <div className="space-y-3">
            {tracks.map((t) => (
              <div key={t.id} className="bg-white/10 backdrop-blur rounded-xl p-4 flex items-center justify-between hover:bg-white/20 transition cursor-pointer" onClick={() => { setCurrentTrack(t); setPlaying(true) }}>
                <div><h3 className="font-semibold">{t.title}</h3><p className="text-gray-400 text-sm">{t.artist} - {t.era} - {t.country}</p></div>
                <span className="text-2xl">{playing && currentTrack?.id === t.id ? '⏸' : '▶'}</span>
              </div>
            ))}
          </div>
        )}
        {currentTrack && (
          <div className="fixed bottom-0 left-0 right-0 bg-black/80 backdrop-blur p-4">
            <div className="max-w-4xl mx-auto flex items-center justify-between">
              <div><p className="font-semibold">{currentTrack.title}</p><p className="text-gray-400 text-sm">{currentTrack.artist}</p></div>
              <button onClick={() => setPlaying(!playing)} className="text-3xl">{playing ? '⏸' : '▶'}</button>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
