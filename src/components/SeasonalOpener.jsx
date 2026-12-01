import { useEffect, useRef, useState } from 'react'
import { customColorOf } from '../lib/themes'
import GiftBox3D from './GiftBox3D'

const CHRISTMAS_TREE_COLOR = '#176B45'
const CHRISTMAS_GIFT_BOX_COLOR = '#C92F20'

const EVENT_NAMES = {
  christmas: 'Christmas tree',
  halloween: 'pumpkin',
  valentines: 'heart',
  new_year: 'fireworks',
  anniversary: 'anniversary rings',
}

const GIFT_PALETTES = {
  christmas: { box: '#C92F20', ribbon: '#F7C531' },
  halloween: { box: '#6A3F86', ribbon: '#F28C28' },
  valentines: { box: '#C92F52', ribbon: '#FFE5E8' },
  new_year: { box: '#174970', ribbon: '#F7C531' },
  anniversary: { box: '#C98B57', ribbon: '#F7D983' },
}

const CHRISTMAS_ORNAMENTS = [
  [28, 43], [72, 49], [20, 61], [58, 65], [34, 75], [81, 72],
]

const CHRISTMAS_LIGHTS = [
  [48, 23, '#FFD34E'], [39, 31, '#55D6FF'], [59, 34, '#FF5B63'],
  [31, 42, '#FFE66D'], [51, 42, '#65F0A5'], [69, 46, '#FF6BD6'],
  [25, 55, '#55D6FF'], [43, 53, '#FF5B63'], [62, 57, '#FFD34E'], [76, 59, '#65F0A5'],
  [19, 69, '#FF6BD6'], [36, 67, '#FFE66D'], [55, 69, '#55D6FF'], [72, 72, '#FF5B63'],
  [29, 81, '#65F0A5'], [48, 79, '#FF6BD6'], [65, 82, '#FFD34E'],
]

const FIREWORK_BURSTS = [
  { x: 58, y: 30, size: 76, rays: 32, color: '#FFD36B', delay: '1.02s', depth: 24 },
  { x: 23, y: 50, size: 42, rays: 20, color: '#FF718E', delay: '1.38s', depth: -8 },
  { x: 80, y: 48, size: 44, rays: 22, color: '#6BE5FF', delay: '1.72s', depth: 10 },
]

function NewYearFireworks({ className = '', isOpening }) {
  return (
    <div className={`new-year-scene ${className} ${isOpening ? 'is-launching' : ''}`} aria-hidden="true">
      <div className="new-year-sky-glow" />
      <div className="firework-launcher">
        <span className="firework-stick" />
        <span className="firework-rocket">
          <span className="firework-rocket-band" />
        </span>
        <span className="firework-fuse" />
        <span className="firework-fuse-spark" />
      </div>
      {FIREWORK_BURSTS.map((burst) => (
        <div
          key={burst.color}
          className="firework-burst"
          style={{
            '--burst-x': `${burst.x}%`,
            '--burst-y': `${burst.y}%`,
            '--burst-size': `${burst.size}%`,
            '--burst-color': burst.color,
            '--burst-delay': burst.delay,
            '--burst-depth': `${burst.depth}px`,
          }}
        >
          <span className="firework-core" />
          <span className="firework-ring" />
          {Array.from({ length: burst.rays }, (_, index) => {
            const angle = (360 / burst.rays) * index
            const length = 58 + ((index * 17 + burst.rays) % 43)
            return (
              <span
                key={index}
                className="firework-ray"
                style={{
                  '--ray-angle': `${angle}deg`,
                  '--ray-length': `${length}%`,
                }}
              />
            )
          })}
        </div>
      ))}
      <span className="firework-star firework-star--one" />
      <span className="firework-star firework-star--two" />
      <span className="firework-star firework-star--three" />
      <span className="firework-star firework-star--four" />
    </div>
  )
}

function ChristmasLightString() {
  const [glowingColor, setGlowingColor] = useState(null)

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined

    let startTimer
    let endTimer
    let active = true
    let previousColor = null
    const pulse = () => {
      startTimer = window.setTimeout(() => {
        if (!active) return
        const colors = [...new Set(CHRISTMAS_LIGHTS.map(([, , color]) => color))]
        const availableColors = colors.filter((color) => color !== previousColor)
        const nextColor = availableColors[Math.floor(Math.random() * availableColors.length)]
        previousColor = nextColor
        setGlowingColor(nextColor)
        endTimer = window.setTimeout(() => {
          if (!active) return
          setGlowingColor(null)
          pulse()
        }, 420)
      }, 900 + Math.random() * 1800)
    }

    pulse()
    return () => {
      active = false
      window.clearTimeout(startTimer)
      window.clearTimeout(endTimer)
    }
  }, [])

  return (
    <div className="christmas-light-string">
      {CHRISTMAS_LIGHTS.map(([left, top, color]) => (
        <span
          key={`${left}-${top}`}
          className={`christmas-light ${glowingColor === color ? 'is-glowing' : ''}`}
          style={{
            '--bulb-x': `${left}%`,
            '--bulb-y': `${top}%`,
            '--light-color': color,
          }}
        />
      ))}
    </div>
  )
}

function SeasonalMark({ theme, className = '', treeColor, giftBoxColor, isOpening, renderGift = false }) {
  if (theme === 'christmas') {
    if (!renderGift) {
      return (
        <svg viewBox="0 0 100 110" className={className} aria-hidden="true">
          <path d="m50 5 7 14 15 2-11 11 3 15-14-7-14 7 3-15-11-11 15-2z" fill="#F7C531" />
          <path d="M50 24 33 47h10L25 67h15L20 89h60L60 67h15L57 47h10z" fill={treeColor || CHRISTMAS_TREE_COLOR} stroke="#14142B" strokeWidth="3" strokeLinejoin="round" />
          <path d="M43 89v15h14V89" fill="#8C542E" stroke="#14142B" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="43" cy="57" r="3.5" fill="#E05170" />
          <circle cx="60" cy="73" r="3.5" fill="#F7C531" />
          <circle cx="39" cy="84" r="3.5" fill="#55D6FF" />
        </svg>
      )
    }

    return (
      <div className={`christmas-scene ${className}`} style={{ '--christmas-tree': treeColor }} aria-hidden="true">
        <div className="christmas-floor" />
        <div className="christmas-tree-rig">
          <div className="christmas-tree-visual">
            <div className="christmas-star">
              <span />
            </div>
            <div className="christmas-trunk" />
            <div className="christmas-layer christmas-layer--1" />
            <div className="christmas-layer christmas-layer--2" />
            <div className="christmas-layer christmas-layer--3" />
            <div className="christmas-layer christmas-layer--4" />
            <div className="christmas-layer christmas-layer--5" />
            <svg className="christmas-garlands" viewBox="0 0 100 100" aria-hidden="true">
              <path d="M38 30C48 43 56 43 68 48" />
              <path d="M24 47C34 58 58 58 82 68" />
              <path d="M16 67C30 78 62 79 86 85" />
            </svg>
            {CHRISTMAS_ORNAMENTS.map(([left, top], index) => (
              <span
                key={`${left}-${top}`}
                className="christmas-bulb"
                style={{
                  '--bulb-x': `${left}%`,
                  '--bulb-y': `${top}%`,
                  '--bulb-delay': `${index * -0.12}s`,
                }}
              />
            ))}
            <ChristmasLightString />
          </div>
          {renderGift && (
            <div className="seasonal-gift seasonal-gift--3d">
              <GiftBox3D
                gift="flower"
                size="var(--gift-size)"
                live
                open={isOpening}
                theme="christmas"
                color={giftBoxColor}
              />
            </div>
          )}
        </div>
      </div>
    )
  }
  if (theme === 'halloween') {
    return (
      <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
        <path d="M50 19c-6-12 5-16 13-13-2 7-5 12-13 13z" fill="#176B45" stroke="#14142B" strokeWidth="3" />
        <path d="M50 26c-10-12-34-4-38 19-5 30 14 43 38 41 24 2 43-11 38-41-4-23-28-31-38-19z" fill="#F28C28" stroke="#14142B" strokeWidth="3" />
        <path d="M23 39c-7 18-3 33 8 41M42 27c-7 18-7 40 0 57m16-57c7 18 7 40 0 57m17-45c7 18 3 33-8 41" fill="none" stroke="#C96C16" strokeWidth="3" />
        <path d="M33 53l12 5-11 6zm34 0l-12 5 11 6zM40 72h20l-10 9z" fill="#14142B" />
      </svg>
    )
  }
  if (theme === 'valentines') {
    return (
      <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
        <path d="M50 86S12 63 12 37c0-23 29-29 38-8 9-21 38-15 38 8 0 26-38 49-38 49z" fill="#E05170" stroke="#14142B" strokeWidth="3" strokeLinejoin="round" />
        <path d="M50 67c-7-8-16-12-16-19 0-9 12-11 16-2 4-9 16-7 16 2 0 7-9 11-16 19z" fill="#FFE5E8" />
        <path d="M50 15v13m-7-6h14" stroke="#F7C531" strokeWidth="4" strokeLinecap="round" />
      </svg>
    )
  }
  if (theme === 'anniversary') {
    return (
      <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
        <circle cx="39" cy="53" r="22" fill="none" stroke="#C98B57" strokeWidth="8" />
        <circle cx="61" cy="53" r="22" fill="none" stroke="#D6A94B" strokeWidth="8" />
        <path d="M50 18v12m-6-6h12" stroke="#C92F52" strokeWidth="4" strokeLinecap="round" />
      </svg>
    )
  }
  if (theme === 'new_year' && renderGift) {
    return <NewYearFireworks className={className} isOpening={isOpening} />
  }
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d="M50 50L50 12m0 38l25-28m-25 28l38 1M50 50l26 27M50 50l-1 38M50 50L24 77M50 50L12 49m38 1L25 24" stroke="#F7C531" strokeWidth="5" strokeLinecap="round" />
      <circle cx="50" cy="12" r="6" fill="#E05170" /><circle cx="75" cy="22" r="6" fill="#F28C28" /><circle cx="88" cy="51" r="6" fill="#E05170" /><circle cx="76" cy="77" r="6" fill="#F7C531" /><circle cx="49" cy="88" r="6" fill="#E05170" /><circle cx="24" cy="77" r="6" fill="#F28C28" /><circle cx="12" cy="49" r="6" fill="#E05170" /><circle cx="25" cy="24" r="6" fill="#F7C531" />
    </svg>
  )
}

export function EventMark({ theme, className = '', treeColor }) {
  return <SeasonalMark theme={theme} className={className} treeColor={treeColor} />
}

export default function SeasonalOpener({
  theme,
  title,
  letterText,
  step,
  onActivate,
  className = '',
  treeColor: customTreeColor,
  giftBoxColor: customGiftBoxColor,
}) {
  const [shakeEnabled, setShakeEnabled] = useState(false)
  const [message, setMessage] = useState('')
  const [shakeCount, setShakeCount] = useState(0)
  const lastShake = useRef(Number.NEGATIVE_INFINITY)
  const aboveThreshold = useRef(false)
  const name = EVENT_NAMES[theme] || 'event icon'
  const giftPalette = GIFT_PALETTES[theme] || GIFT_PALETTES.christmas
  const treeColor = customColorOf(customTreeColor) || CHRISTMAS_TREE_COLOR
  const giftBoxColor = customColorOf(customGiftBoxColor) || giftPalette.box

  useEffect(() => {
    if (!shakeEnabled) return undefined
    const onMotion = (event) => {
      if (step > 0) return
      const { x, y, z } = event.accelerationIncludingGravity || {}
      if (![x, y, z].every(Number.isFinite)) return
      const strength = Math.hypot(x, y, z)
      if (strength <= 18) {
        aboveThreshold.current = false
        return
      }
      if (aboveThreshold.current) return
      aboveThreshold.current = true

      const now = Date.now()
      if (now - lastShake.current >= 300) {
        lastShake.current = now
        const nextCount = shakeCount + 1
        setShakeCount(nextCount)
        if (nextCount === 3) {
          setMessage('Three shakes detected. Opening your letter…')
          onActivate()
        } else {
          const remaining = 3 - nextCount
          setMessage(`${nextCount} of 3 shakes. Shake ${remaining} more ${remaining === 1 ? 'time' : 'times'} to open.`)
        }
      }
    }
    window.addEventListener('devicemotion', onMotion)
    return () => window.removeEventListener('devicemotion', onMotion)
  }, [onActivate, shakeCount, shakeEnabled, step])

  async function enableShake() {
    const motion = window.DeviceMotionEvent
    if (!motion) {
      setMessage('Shake is not available here. Tap the illustration to open the letter.')
      return
    }
    try {
      if (typeof motion.requestPermission === 'function') {
        const permission = await motion.requestPermission()
        if (permission !== 'granted') throw new Error('Motion permission was not granted.')
      }
      setShakeEnabled(true)
      setMessage(theme === 'new_year'
        ? 'Shake enabled. Shake your phone 3 times to launch, or tap to light the fuse.'
        : `Shake enabled. Shake your phone 3 times to open, or tap the ${name}.`)
    } catch (error) {
      setMessage('Shake could not be enabled. Tap the illustration to open the letter.')
    }
  }

  return (
    <div className={`seasonal-opener ${theme === 'christmas' ? 'seasonal-opener--christmas' : ''} ${theme === 'new_year' ? 'seasonal-opener--new-year' : ''} ${className} ${step > 0 ? 'is-opening' : ''}`}>
      <div className="seasonal-letter" aria-hidden="true">
        <span>A letter for you</span>
        <strong>{title}</strong>
        {letterText && <p>{letterText}</p>}
      </div>
      {theme !== 'christmas' && theme !== 'new_year' && (
        <svg className="seasonal-gift" viewBox="0 0 80 80" aria-hidden="true">
          <path d="M14 34h52v38H14z" fill={giftBoxColor} stroke="#14142B" strokeWidth="3" />
          <path d="M35 34v38m-21-26h52" stroke={giftPalette.ribbon} strokeWidth="7" />
          <path d="M40 33C18 27 19 9 31 12c8 2 9 15 9 21zm0 0c22-6 21-24 9-21-8 2-9 15-9 21z" fill={giftPalette.ribbon} stroke="#14142B" strokeWidth="3" />
        </svg>
      )}
      <button
        type="button"
        className="seasonal-trigger"
        onClick={onActivate}
        disabled={step > 0}
        aria-label={
          step > 0
            ? theme === 'new_year' ? 'Fireworks launching; opening the letter' : 'Opening the letter'
            : theme === 'new_year' ? 'Tap to light the fuse and launch the fireworks' : `Tap the ${name} to open the letter`
        }
      >
        <SeasonalMark
          theme={theme}
          className="seasonal-mark"
          treeColor={treeColor}
          giftBoxColor={giftBoxColor}
          isOpening={step > 0}
          renderGift
        />
      </button>
      <p className="mt-4 text-lg font-bold" aria-live="polite">
        {step === 0
          ? theme === 'new_year' ? 'Tap to light the fuse' : `Tap the ${name} to open the letter`
          : theme === 'new_year' ? 'Fireworks! Opening your letter…' : 'Opening your letter…'}
      </p>
      {step === 0 && !shakeEnabled && (
        <button type="button" className="btn-ghost btn-sm mt-3" onClick={enableShake}>
          {theme === 'new_year' ? 'Enable shake to launch' : 'Enable shake to open'}
        </button>
      )}
      {message && <p className="mt-2 text-sm font-semibold" role="status">{message}</p>}
    </div>
  )
}
