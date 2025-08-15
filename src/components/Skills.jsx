import { useEffect, useState } from 'react'
import { api } from '../api/api'
import useInViewFade from '../hooks/useInViewFade'
import { mergeSkills } from '../lib/merge'
import { staticSkills } from '../data/static'

const staticTiles = [
  { icon:'🌐', label:'HTML',     bg:'bg-orange-100' },
  { icon:'🎨', label:'CSS',      bg:'bg-blue-100' },
  { icon:'⚡', label:'JavaScript', bg:'bg-yellow-100' },
  { icon:'🐘', label:'PHP',      bg:'bg-purple-100' },
  { icon:'🔷', label:'ASP.NET',  bg:'bg-blue-100' },
  { icon:'🎯', label:'Figma',    bg:'bg-pink-100' },
  { icon:'🎨', label:'Adobe',    bg:'bg-red-100' },
  { icon:'⚛️', label:'React',    bg:'bg-green-100' },
  { icon:'🟢', label:'Node.js',  bg:'bg-green-100' },
  { icon:'🗄️', label:'SQL',     bg:'bg-gray-100' },
  { icon:'🔥', label:'Firebase', bg:'bg-orange-100' },
  { icon:'🐙', label:'Git',      bg:'bg-gray-100' },
]

export default function Skills(){
  useInViewFade()
  const [extra, setExtra] = useState([])

  useEffect(()=>{
    api.getSkills().then(d=>{
      const merged = mergeSkills(staticSkills, Array.isArray(d) ? d : [])
      const extraOnly = merged.filter(s => !staticTiles.find(t => t.label.toLowerCase() === (s.name||'').toLowerCase()))
      setExtra(extraOnly)
    }).catch(()=> setExtra([]))
  },[])

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-fade">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">Skills & Technologies</h2>
          <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-8 gap-6">
            {staticTiles.map((s)=>(
              <div key={s.label} className={`skill-icon ${s.bg} p-4 rounded-xl text-center`}>
                <div className="text-3xl mb-2">{s.icon}</div>
                <p className="text-sm font-semibold text-gray-700">{s.label}</p>
              </div>
            ))}
          </div>

          {extra.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-2 justify-center">
              {extra.map((s,idx)=>(
                <span key={s._id || s.name || idx}
                      className="px-3 py-1 rounded-full text-sm bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {s.name}{typeof s.percent==='number' ? ` • ${s.percent}%` : ''}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
