import { useEffect, useState } from 'react'
import { api } from '../api/api'
import useInViewFade from '../hooks/useInViewFade'
import { mergeProjects } from '../lib/merge'
import { staticProjects } from '../data/static'

export default function Experience(){
  useInViewFade()
  const [items, setItems] = useState(staticProjects)

  useEffect(()=>{
    api.getProjects()
      .then(d => setItems(mergeProjects(staticProjects, d)))
      .catch(()=> setItems(staticProjects))
  },[])

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-fade">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">Featured Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {items.map((p,i)=>(
              <div key={p._id || p.slug || p.title || i} className="bg-gray-50 rounded-2xl p-6 card-hover">
                <div className="bg-gradient-to-br from-purple-400 to-indigo-500 rounded-xl h-32 mb-4 flex items-center justify-center overflow-hidden">
                  {/* If you have real images, replace with <img src={p.imageUrl} .../> */}
                  <div className="text-white text-3xl font-bold opacity-90">{(p.title||'P').charAt(0)}</div>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">{p.title}</h3>
                {p.description && <p className="text-gray-600 mb-4 text-sm">{p.description}</p>}
                <div className="flex flex-wrap gap-2">
                  {(p.technologies||[]).map((t,idx)=>(
                    <span key={idx} className="bg-blue-50 text-blue-800 px-2 py-1 rounded text-xs border border-blue-200">{t}</span>
                  ))}
                </div>
                {(p.url || p.github) && (
                  <div className="mt-4 flex gap-3">
                    {p.url && <a className="text-indigo-600 hover:underline" href={p.url} target="_blank" rel="noreferrer">Demo</a>}
                    {p.github && <a className="text-indigo-600 hover:underline" href={p.github} target="_blank" rel="noreferrer">GitHub</a>}
                  </div>
                )}
              </div>
            ))}

            {/* Extra slot as in your HTML */}
            <div className="bg-gray-50 rounded-2xl p-6 card-hover border-2 border-dashed border-gray-300">
              <div className="bg-gradient-to-br from-gray-300 to-gray-400 rounded-xl h-32 mb-4 flex items-center justify-center text-white text-3xl">➕</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">More Projects Coming</h3>
              <p className="text-gray-600 mb-4 text-sm">Working on exciting new projects showcasing innovative solutions and cutting-edge technologies.</p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs">In Progress</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
