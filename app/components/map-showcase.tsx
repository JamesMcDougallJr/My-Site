'use client'

import { useId, useState } from 'react'

const MIN_YEAR = 1000
const MAX_YEAR = 2000

// Decorative pins for the illustration. They are not real events: the live
// map holds those, and this preview only shows how browsing by year feels.
const pins: { x: number; y: number; year: number }[] = [
  { x: 118, y: 41, year: 1066 },
  { x: 302, y: 33, year: 1215 },
  { x: 448, y: 68, year: 1271 },
  { x: 334, y: 104, year: 1347 },
  { x: 196, y: 140, year: 1492 },
  { x: 404, y: 26, year: 1520 },
  { x: 268, y: 64, year: 1648 },
  { x: 146, y: 86, year: 1776 },
  { x: 488, y: 117, year: 1815 },
  { x: 98, y: 66, year: 1863 },
  { x: 362, y: 157, year: 1885 },
  { x: 252, y: 20, year: 1914 },
  { x: 430, y: 96, year: 1945 },
  { x: 178, y: 52, year: 1969 },
  { x: 318, y: 79, year: 1989 },
]

// A soft field of dots stands in for land, so the drawing reads as a map.
const dots: { x: number; y: number }[] = []
for (let row = 0; row < 11; row++) {
  for (let col = 0; col < 30; col++) {
    const x = 20 + col * 19
    const y = 22 + row * 16
    const wave = Math.sin(col * 0.55 + row * 0.3) + Math.cos(row * 0.8 - col * 0.2)
    if (wave > -0.2) dots.push({ x, y })
  }
}

export function MapShowcase({
  mapUrl,
  yearsUrl,
}: {
  mapUrl: string
  yearsUrl: string
}): JSX.Element {
  const [year, setYear] = useState(1900)
  const sliderId = useId()
  const shown = pins.filter((pin) => pin.year <= year).length

  return (
    <section className="mb-12 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 overflow-hidden">
      <div className="p-6 pb-0">
        <p className="text-sm font-medium text-amber-600 dark:text-amber-400 mb-1">
          Side project
        </p>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Historical Map
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mt-2 max-w-2xl">
          A map of historical events that you can explore by place and by
          time. Compare two dates side by side, browse a page for each decade
          and century, or find history near where you are.
        </p>
      </div>

      <div className="px-6 pt-4">
        <svg
          viewBox="0 0 600 200"
          className="w-full h-auto rounded-xl bg-slate-900"
          role="img"
          aria-label={`Illustration of the map with ${shown} pins showing up to the year ${year}`}
        >
          {dots.map((dot) => (
            <circle
              key={`${dot.x}-${dot.y}`}
              cx={dot.x}
              cy={dot.y}
              r={2}
              className="fill-slate-700"
            />
          ))}
          {pins.map((pin) => {
            const visible = pin.year <= year
            return (
              <g
                key={pin.year}
                style={{
                  opacity: visible ? 1 : 0,
                  transition: 'opacity 300ms ease',
                }}
              >
                <circle
                  cx={pin.x}
                  cy={pin.y}
                  r={10}
                  className="fill-amber-400/20"
                />
                <circle
                  cx={pin.x}
                  cy={pin.y}
                  r={4}
                  className="fill-amber-400"
                />
              </g>
            )
          })}
          <text
            x={580}
            y={188}
            textAnchor="end"
            className="fill-slate-300 font-mono"
            fontSize={24}
          >
            {year}
          </text>
        </svg>
        <label
          htmlFor={sliderId}
          className="block text-sm text-slate-600 dark:text-slate-400 mt-4"
        >
          Drag to move through time
        </label>
        <input
          id={sliderId}
          type="range"
          min={MIN_YEAR}
          max={MAX_YEAR}
          step={1}
          value={year}
          onChange={(event) => setYear(Number(event.target.value))}
          className="w-full accent-amber-500"
        />
        <div className="flex justify-between text-xs text-slate-500 dark:text-slate-500">
          <span>{MIN_YEAR}</span>
          <span>{MAX_YEAR}</span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-500 mt-2">
          This is an illustration. The live map has the real events.
        </p>
      </div>

      <div className="flex flex-wrap gap-3 p-6 text-sm font-medium">
        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-900 transition-colors"
        >
          Open the map
        </a>
        <a
          href={yearsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
        >
          Browse by year
        </a>
        <a
          href="/projects/historical-map"
          className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
        >
          How it&apos;s built →
        </a>
      </div>
    </section>
  )
}
