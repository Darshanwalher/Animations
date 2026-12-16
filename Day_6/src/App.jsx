import { useGSAP } from '@gsap/react'
import React, { useRef } from 'react'
import gsap from 'gsap'

const App = () => {

  const boxRef = useRef(null)
  const containerRef = useRef(null)

  const { contextSafe } = useGSAP(() => {

    gsap.to(boxRef.current, {
      x: 800,
      duration: 2,
      rotate: 360,
      ease: 'power1.inOut',
    })
  }, {scope: containerRef.current,dependencies: [],revertOnUpdate: true})
  
  return (
    <div ref={containerRef}>
      <div className="box" ref={boxRef}>
        <button onClick={contextSafe(() => {
          gsap.to(boxRef.current, {
            x: 0,
            duration: 2,
            rotate: 0,
            ease: 'power1.inOut',
          })
        })}>
          Reset
        </button>
      </div>
    </div>
  )
}

export default App
