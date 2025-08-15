import { useEffect, useState } from 'react'
import { api } from '../api/api'

const fallback = [
  { name: 'HTML', level: 95, icon: '🌐', color: '#fff7ed' },
  { name: 'CSS', level: 92, icon: '🎨', color: '#eff6ff' },
  { name: 'JavaScript', level: 90, icon: '⚡', color: '#fef9c3' },
  { name: 'React', level: 88, icon: '⚛️', color: '#ecfeff' },
  { name: 'Node.js', level: 86, icon: '🟢', color: '#ecfccb' },
]

export default function SkillsSection(){
  const [skills, setSkills] = useState(fallback)

  useEffect(()=>{
    api.getSkills().then(arr=>{
      if(Array.isArray(arr) && arr.length){
      
        const norm = arr.map(s => ({
          name: s.name || s.title || 'Skill',
          level: s.level ?? s.percent ?? '',
          icon:  s.icon || '🧩',
          color: s.color || ''
        }))
        setSkills(norm)
      }
    }).catch(()=>{})
  },[])

  return (
    <section id="skills" className="section alt">
      <h2 className="section-title">Skills & Technologies</h2>

      <div className="skills-grid">
        {skills.map((s, i) => (
          <div
            key={s.name + i}
            className="skill-card"
            style={{ '--tone': s.color || undefined }}
            data-color={s.color || undefined}
          >
            <div className="skill-icon">{s.icon || '🧩'}</div>
            <div className="skill-name">{s.name}</div>
            {s.level !== '' && <span className="skill-level">{s.level}%</span>}
          </div>
        ))}
      </div>
    </section>
  )
}
