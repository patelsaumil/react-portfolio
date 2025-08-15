export default function Services(){
  const items = [
    { icon:'🎨', title:'Website Design', desc:'Clean, accessible, on-brand.' },
    { icon:'📱', title:'Web & Mobile Apps', desc:'Modern full-stack builds.' },
    { icon:'✨', title:'UX / UI', desc:'Usable flows & interfaces.' },
  ]

  return (
    <section id="services" className="section alt">
      <h2 className="section-title">Services</h2>
      <div className="grid">
        {items.map(s=>(
          <div key={s.title} className="card" style={{ textAlign:'center' }}>
            <div style={{ fontSize: 42, marginBottom: 8 }}>{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
