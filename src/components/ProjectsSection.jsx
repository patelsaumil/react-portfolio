import { useEffect, useState } from 'react'
import { api } from '../api/api'

const fallback = [
  { title:'Word Guess Game', description:'JS word game with DOM & regex', technologies:['JavaScript','DOM','Regex'] },
  { title:'Mood Recipe App', description:'TheMealDB + localStorage', technologies:['JavaScript','API','localStorage'] },
  { title:'Museum Locator',  description:'ASP.NET MVC + SQL Server', technologies:['ASP.NET','SQL Server','Bootstrap'] },
]

export default function ProjectsSection(){
  const [items, setItems] = useState(fallback)

  useEffect(()=>{
    api.getProjects().then(arr=>{
      if(Array.isArray(arr) && arr.length){
        const norm = arr.map(p => ({
          title: p.title || p.name || 'Project',
          description: p.description || '',
          technologies: Array.isArray(p.technologies) ? p.technologies : [],
          url: p.url, github: p.github
        }))
        setItems(norm)
      }
    }).catch(()=>{})
  },[])

  return (
    <section id="projects" className="section">
      <h2 className="section-title">Featured Projects</h2>

      <div className="projects-grid">
        {items.map((p, i)=>(
          <div key={i} className="card project-card">
            <h3>{p.title}</h3>
            {p.description && <p>{p.description}</p>}
            {p.technologies?.length ? (
              <div className="tags">
                {p.technologies.map((t, idx)=>(
                  <span key={idx} className="tag">{t}</span>
                ))}
              </div>
            ) : null}
            {(p.url || p.github) && (
              <div style={{ marginTop: 12, display:'flex', gap:12 }}>
                {p.url && <a href={p.url} target="_blank" rel="noreferrer">Demo</a>}
                {p.github && <a href={p.github} target="_blank" rel="noreferrer">GitHub</a>}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
