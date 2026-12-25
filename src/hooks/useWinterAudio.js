import { useCallback, useEffect, useRef } from 'react'

export function useWinterAudio() {
  const context = useRef(null)
  const nodes = useRef([])
  const stop = useCallback(() => {
    nodes.current.forEach(node => { try { node.stop?.() } catch {} })
    nodes.current = []
    if (context.current) {
      const ctx = context.current
      context.current = null
      ctx.close().catch(() => {})
    }
  }, [])
  const toggle = useCallback(async () => {
    if (context.current) return
    const AudioContext = window.AudioContext || window.webkitAudioContext
    if (!AudioContext) return
    const ctx = new AudioContext()
    context.current = ctx
    if (ctx.state === 'suspended') await ctx.resume()
    const master = ctx.createGain()
    master.gain.value = 0.022
    master.connect(ctx.destination)
    const notes = [130.81, 164.81, 196, 261.63]
    notes.forEach((frequency, index) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      const filter = ctx.createBiquadFilter()
      osc.type = index === 0 ? 'sine' : 'triangle'
      osc.frequency.value = frequency
      filter.type = 'lowpass'
      filter.frequency.value = 650
      gain.gain.value = index === 0 ? 0.22 : 0.075
      osc.connect(filter)
      filter.connect(gain)
      gain.connect(master)
      osc.start()
      nodes.current.push(osc)
    })
  }, [])
  useEffect(() => () => stop(), [stop])
  return { toggle, stop }
}
