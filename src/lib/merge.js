const kProject = p => (p.slug || p._id || p.title || '').toString().trim().toLowerCase()
const kSkill   = s => (s.name || s._id || '').toString().trim().toLowerCase()

export function mergeProjects(staticArr=[], dynamicArr=[]){
  const map = new Map()
  ;[...staticArr, ...dynamicArr].forEach(p=>{
    const k = kProject(p) || Math.random().toString(36).slice(2)
    if(!map.has(k)) map.set(k, p)
  })
  return Array.from(map.values())
}

export function mergeSkills(staticArr=[], dynamicArr=[]){
  const map = new Map()
  ;[...staticArr, ...dynamicArr].forEach(s=>{
    const k = kSkill(s) || Math.random().toString(36).slice(2)
    if(!map.has(k)) map.set(k, s)
  })
  return Array.from(map.values())
}
