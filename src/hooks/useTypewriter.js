import { useEffect, useState } from 'react'

export default function useTypewriter(words, typing=100, deleting=50, pause=2000, startDelay=500){
  const [text, setText] = useState('')
  const [i, setI] = useState(0)  // word index
  const [n, setN] = useState(0)  // char count
  const [del, setDel] = useState(false)

  useEffect(()=>{
    if(!words?.length) return
    const current = words[i] || ''
    let delay = del ? deleting : typing
    if(n === 0 && !del) delay = startDelay
    if(n === current.length && !del) delay = pause

    const t = setTimeout(()=>{
      if(del){
        setText(current.slice(0, n-1))
        setN(n-1)
        if(n-1 <= 0){ setDel(false); setI((i+1) % words.length) }
      }else{
        setText(current.slice(0, n+1))
        setN(n+1)
        if(n+1 === current.length){ setDel(true) }
      }
    }, delay)

    return ()=> clearTimeout(t)
  }, [words, i, n, del, typing, deleting, pause, startDelay])

  return text
}
