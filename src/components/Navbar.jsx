import { useState, useEffect } from 'react'

export default function Navbar(){
  const [open, setOpen] = useState(false)

  useEffect(()=>{
    const onResize = () => { if(window.innerWidth >= 768) setOpen(false) }
    window.addEventListener('resize', onResize)
    return ()=> window.removeEventListener('resize', onResize)
  },[])

  const Link = (href, label) => <a href={href}>{label}</a>

  return (
    <nav className="navbar">
      <div className="navbar-row">
        <div className="brand">
          <div className="brand-badge">SP</div>
          <span>Saumil Patel</span>
        </div>

        <div className="menu">
          {Link('#home','Home')}
          {Link('#about','About')}
          {Link('#services','Services')}
          {Link('#skills','Skills')}
          {Link('#projects','Projects')}
          {Link('#contact','Contact')}
        </div>

        <button className="menu-btn" onClick={()=> setOpen(o=>!o)} aria-label="Toggle Menu">
          ☰
        </button>
      </div>

      {open && (
        <div className="menu-mobile">
          {Link('#home','Home')}
          {Link('#about','About')}
          {Link('#services','Services')}
          {Link('#skills','Skills')}
          {Link('#projects','Projects')}
          {Link('#contact','Contact')}
        </div>
      )}
    </nav>
  )
}
