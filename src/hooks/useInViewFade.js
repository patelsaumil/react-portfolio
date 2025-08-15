import { useEffect } from 'react'

export default function useInViewFade(selector='.section-fade'){
  useEffect(()=>{
    const els = document.querySelectorAll(selector)
    if('IntersectionObserver' in window){
      const io = new IntersectionObserver(entries=>{
        entries.forEach(e=>{
          if(e.isIntersecting){
            e.target.classList.add('visible')
            io.unobserve(e.target)
          }
        })
      }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' })
      els.forEach(el => io.observe(el))
      return ()=> io.disconnect()
    } else {
      const onScroll = () => {
        const h = window.innerHeight
        els.forEach(el => {
          if(el.getBoundingClientRect().top < h - 120) el.classList.add('visible')
        })
      }
      onScroll()
      window.addEventListener('scroll', onScroll)
      return ()=> window.removeEventListener('scroll', onScroll)
    }
  }, [selector])
}
