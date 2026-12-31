'use client'

import { useId, useMemo, useState } from 'react'

const MIN_YEAR = -3000
const MAX_YEAR = 2025
// The preview always shows the same number of events, the ones closest to
// the chosen year, so no era looks emptier than another. Every era had plenty
// going on all over the world.
const SHOWN = 7

const WIDTH = 600
const HEIGHT = 200
const NORTH = 80
const SOUTH = -60

function toX(lon: number): number {
  return 10 + ((lon + 180) / 360) * (WIDTH - 20)
}

function toY(lat: number): number {
  return 10 + ((NORTH - lat) / (NORTH - SOUTH)) * (HEIGHT - 30)
}

function formatYear(year: number): string {
  if (year <= 0) return `${Math.max(1, -year)} BC`
  if (year < 1000) return `AD ${year}`
  return String(year)
}

type HistoryEvent = { year: number; lon: number; lat: number; label: string }

// A sample of well-known events from every part of the world. Years below 0
// are BC. Many early dates are approximate.
const events: HistoryEvent[] = [
  { year: -3100, lon: 31.2, lat: 29.8, label: 'Upper and Lower Egypt unite' },
  { year: -3000, lon: -1.8, lat: 51.2, label: 'Work begins on Stonehenge' },
  { year: -3000, lon: 120.0, lat: 30.4, label: 'Liangzhu culture builds walled towns' },
  { year: -2900, lon: 45.6, lat: 31.3, label: 'Sumerian city-states grow around Uruk' },
  { year: -2600, lon: -77.5, lat: -10.9, label: 'Caral, an early city in Peru, is built' },
  { year: -2560, lon: 31.1, lat: 30.0, label: 'The Great Pyramid of Giza is finished' },
  { year: -2500, lon: 68.1, lat: 27.3, label: 'Mohenjo-daro thrives in the Indus Valley' },
  { year: -2334, lon: 44.4, lat: 33.1, label: 'Sargon of Akkad builds an empire' },
  { year: -2100, lon: 46.1, lat: 31.0, label: 'The Ziggurat of Ur is built' },
  { year: -2000, lon: 25.2, lat: 35.3, label: 'Minoan palaces rise on Crete' },
  { year: -1900, lon: 112.7, lat: 34.7, label: 'Erlitou culture in the Yellow River valley' },
  { year: -1754, lon: 44.4, lat: 32.5, label: 'Hammurabi issues his law code' },
  { year: -1700, lon: -91.4, lat: 32.6, label: 'Earthworks built at Poverty Point' },
  { year: -1600, lon: 25.4, lat: 36.4, label: 'The Thera volcano erupts' },
  { year: -1600, lon: 113.6, lat: 34.7, label: 'The Shang dynasty begins' },
  { year: -1400, lon: -94.8, lat: 17.8, label: 'Olmec center at San Lorenzo' },
  { year: -1346, lon: 30.9, lat: 27.6, label: 'Akhenaten builds Amarna' },
  { year: -1300, lon: 150.5, lat: -3.5, label: 'Lapita seafarers settle the Bismarck Islands' },
  { year: -1274, lon: 36.5, lat: 34.6, label: 'Battle of Kadesh' },
  { year: -1180, lon: 26.2, lat: 40.0, label: 'Troy is destroyed' },
  { year: -1046, lon: 108.9, lat: 34.3, label: 'The Zhou overthrow the Shang' },
  { year: -1000, lon: 35.2, lat: 31.8, label: 'Jerusalem becomes a royal capital' },
  { year: -900, lon: -77.2, lat: -9.6, label: 'Chavín de Huántar flourishes' },
  { year: -814, lon: 10.3, lat: 36.9, label: 'Carthage is founded' },
  { year: -776, lon: 21.6, lat: 37.6, label: 'The first Olympic Games' },
  { year: -753, lon: 12.5, lat: 41.9, label: 'Rome is founded, by tradition' },
  { year: -747, lon: 31.8, lat: 18.5, label: 'Kushite kings from Napata rule Egypt' },
  { year: -612, lon: 43.2, lat: 36.4, label: 'Nineveh falls' },
  { year: -563, lon: 83.3, lat: 27.5, label: 'The Buddha is born at Lumbini' },
  { year: -551, lon: 117.0, lat: 35.6, label: 'Confucius is born' },
  { year: -539, lon: 44.4, lat: 32.5, label: 'Cyrus the Great takes Babylon' },
  { year: -500, lon: -96.8, lat: 17.0, label: 'Monte Albán is founded' },
  { year: -490, lon: 24.0, lat: 38.2, label: 'Battle of Marathon' },
  { year: -334, lon: 26.4, lat: 40.1, label: 'Alexander crosses into Asia' },
  { year: -322, lon: 85.1, lat: 25.6, label: 'The Maurya Empire is founded' },
  { year: -261, lon: 85.8, lat: 20.3, label: 'Ashoka wages the Kalinga War' },
  { year: -221, lon: 108.9, lat: 34.3, label: 'Qin Shi Huang unifies China' },
  { year: -218, lon: 7.0, lat: 45.0, label: 'Hannibal crosses the Alps' },
  { year: -130, lon: 94.7, lat: 40.1, label: 'The Silk Road opens past Dunhuang' },
  { year: -100, lon: -98.8, lat: 19.7, label: 'Teotihuacan begins to grow' },
  { year: -44, lon: 12.5, lat: 41.9, label: 'Julius Caesar is assassinated' },
  { year: 79, lon: 14.5, lat: 40.8, label: 'Vesuvius buries Pompeii' },
  { year: 100, lon: 38.7, lat: 14.1, label: 'The Kingdom of Aksum rises' },
  { year: 105, lon: 112.4, lat: 34.6, label: 'Cai Lun improves papermaking' },
  { year: 122, lon: -2.3, lat: 55.0, label: "Work begins on Hadrian's Wall" },
  { year: 150, lon: 29.9, lat: 31.2, label: 'Ptolemy writes the Almagest' },
  { year: 250, lon: -89.6, lat: 17.2, label: 'The Classic Maya era begins at Tikal' },
  { year: 320, lon: 85.1, lat: 25.6, label: 'The Gupta Empire is founded' },
  { year: 330, lon: 29.0, lat: 41.0, label: 'Constantinople is founded' },
  { year: 410, lon: 12.5, lat: 41.9, label: 'The Visigoths sack Rome' },
  { year: 500, lon: -68.7, lat: -16.6, label: 'Tiwanaku flourishes near Lake Titicaca' },
  { year: 537, lon: 29.0, lat: 41.0, label: 'The Hagia Sophia is finished' },
  { year: 570, lon: 39.8, lat: 21.4, label: 'Muhammad is born in Mecca' },
  { year: 605, lon: 119.0, lat: 32.5, label: "The Sui build China's Grand Canal" },
  { year: 622, lon: 39.6, lat: 24.5, label: 'The Hijra to Medina' },
  { year: 670, lon: 104.8, lat: -3.0, label: 'Srivijaya rises on Sumatra' },
  { year: 700, lon: -8.0, lat: 15.8, label: 'The Ghana Empire trades gold across the Sahara' },
  { year: 711, lon: -5.6, lat: 36.0, label: 'The Umayyads enter Iberia' },
  { year: 762, lon: 44.4, lat: 33.3, label: 'Baghdad is founded' },
  { year: 794, lon: 135.8, lat: 35.0, label: 'Kyoto becomes the capital of Japan' },
  { year: 800, lon: 6.1, lat: 50.8, label: 'Charlemagne is crowned emperor' },
  { year: 802, lon: 103.9, lat: 13.4, label: 'The Khmer Empire is founded' },
  { year: 862, lon: 31.3, lat: 58.5, label: 'Rurik comes to rule Novgorod' },
  { year: 900, lon: -108.0, lat: 36.1, label: 'Chaco Canyon becomes a great center' },
  { year: 960, lon: 114.3, lat: 34.8, label: 'The Song dynasty begins' },
  { year: 1000, lon: -55.5, lat: 51.6, label: 'Norse sailors reach Newfoundland' },
  { year: 1010, lon: 79.1, lat: 10.8, label: 'The Chola build the Thanjavur temple' },
  { year: 1050, lon: -90.1, lat: 38.7, label: 'Cahokia grows on the Mississippi' },
  { year: 1066, lon: 0.5, lat: 50.9, label: 'Battle of Hastings' },
  { year: 1088, lon: 11.3, lat: 44.5, label: 'The University of Bologna opens' },
  { year: 1150, lon: 103.9, lat: 13.4, label: 'Angkor Wat is finished' },
  { year: 1192, lon: 139.6, lat: 35.3, label: 'The Kamakura shogunate begins' },
  { year: 1206, lon: 108.0, lat: 48.0, label: 'Genghis Khan unites the Mongols' },
  { year: 1215, lon: -0.6, lat: 51.4, label: 'Magna Carta is sealed' },
  { year: 1235, lon: -8.4, lat: 11.4, label: 'Sundiata founds the Mali Empire' },
  { year: 1250, lon: 30.9, lat: -20.3, label: 'Great Zimbabwe is built' },
  { year: 1271, lon: 12.3, lat: 45.4, label: 'Marco Polo sets out from Venice' },
  { year: 1299, lon: 30.2, lat: 40.0, label: 'The Ottoman state is founded' },
  { year: 1324, lon: 31.2, lat: 30.0, label: 'Mansa Musa passes through Cairo' },
  { year: 1325, lon: -99.1, lat: 19.4, label: 'Tenochtitlan is founded' },
  { year: 1347, lon: 15.6, lat: 38.2, label: 'The Black Death reaches Europe' },
  { year: 1368, lon: 118.8, lat: 32.1, label: 'The Ming dynasty begins' },
  { year: 1405, lon: 75.8, lat: 11.3, label: 'Zheng He sails to India' },
  { year: 1438, lon: -72.0, lat: -13.5, label: 'Pachacuti expands the Inca Empire' },
  { year: 1450, lon: 8.3, lat: 50.0, label: 'Gutenberg prints with movable type' },
  { year: 1453, lon: 29.0, lat: 41.0, label: 'Constantinople falls to the Ottomans' },
  { year: 1492, lon: -74.5, lat: 24.0, label: 'Columbus reaches the Caribbean' },
  { year: 1493, lon: -3.0, lat: 16.8, label: 'Askia the Great rules Songhai' },
  { year: 1521, lon: 123.9, lat: 10.3, label: "Magellan's fleet reaches the Philippines" },
  { year: 1526, lon: 77.0, lat: 29.4, label: 'Babur founds the Mughal Empire' },
  { year: 1543, lon: 131.0, lat: 30.6, label: 'Portuguese traders reach Japan' },
  { year: 1600, lon: 136.5, lat: 35.4, label: 'Battle of Sekigahara' },
  { year: 1607, lon: -76.8, lat: 37.2, label: 'Jamestown is founded' },
  { year: 1618, lon: 14.4, lat: 50.1, label: "The Thirty Years' War begins" },
  { year: 1632, lon: 78.0, lat: 27.2, label: 'Work begins on the Taj Mahal' },
  { year: 1644, lon: 116.4, lat: 39.9, label: 'The Qing take Beijing' },
  { year: 1652, lon: 18.4, lat: -33.9, label: 'Cape Town is founded' },
  { year: 1687, lon: -0.1, lat: 51.5, label: "Newton's Principia is published" },
  { year: 1703, lon: 30.3, lat: 59.9, label: 'St. Petersburg is founded' },
  { year: 1770, lon: 151.2, lat: -34.0, label: 'Cook lands at Botany Bay' },
  { year: 1776, lon: -75.2, lat: 40.0, label: 'American Declaration of Independence' },
  { year: 1789, lon: 2.4, lat: 48.9, label: 'The French Revolution begins' },
  { year: 1804, lon: -72.3, lat: 18.5, label: 'Haiti wins independence' },
  { year: 1810, lon: -100.9, lat: 21.2, label: 'Mexico rises for independence' },
  { year: 1815, lon: 118.0, lat: -8.3, label: 'Mount Tambora erupts' },
  { year: 1824, lon: -74.1, lat: -13.0, label: 'Battle of Ayacucho frees Peru' },
  { year: 1839, lon: 113.3, lat: 23.1, label: 'The First Opium War begins' },
  { year: 1848, lon: -120.9, lat: 38.8, label: 'The California Gold Rush' },
  { year: 1857, lon: 77.7, lat: 29.0, label: 'The Indian Rebellion begins' },
  { year: 1868, lon: 139.7, lat: 35.7, label: 'The Meiji Restoration' },
  { year: 1869, lon: 32.3, lat: 30.6, label: 'The Suez Canal opens' },
  { year: 1884, lon: 13.4, lat: 52.5, label: 'The Berlin Conference' },
  { year: 1896, lon: 38.9, lat: 14.2, label: 'Ethiopia wins at Adwa' },
  { year: 1903, lon: -75.7, lat: 36.0, label: 'The Wright brothers fly' },
  { year: 1911, lon: 114.3, lat: 30.6, label: 'The Xinhai Revolution' },
  { year: 1914, lon: 18.4, lat: 43.9, label: 'Assassination in Sarajevo' },
  { year: 1917, lon: 30.3, lat: 59.9, label: 'The Russian Revolution' },
  { year: 1930, lon: 72.8, lat: 20.9, label: 'Gandhi leads the Salt March' },
  { year: 1945, lon: 132.5, lat: 34.4, label: 'Hiroshima is bombed' },
  { year: 1947, lon: 77.2, lat: 28.6, label: 'India becomes independent' },
  { year: 1957, lon: -0.2, lat: 5.6, label: 'Ghana becomes independent' },
  { year: 1969, lon: -80.6, lat: 28.6, label: 'Apollo 11 launches to the Moon' },
  { year: 1989, lon: 13.4, lat: 52.5, label: 'The Berlin Wall falls' },
  { year: 1994, lon: 28.0, lat: -26.2, label: "South Africa's first free election" },
  { year: 2004, lon: 95.3, lat: 3.3, label: 'The Indian Ocean tsunami' },
  { year: 2010, lon: 9.5, lat: 35.0, label: 'The Arab Spring begins in Tunisia' },
  { year: 2015, lon: 2.4, lat: 48.9, label: 'The Paris climate agreement' },
  { year: 2021, lon: -52.8, lat: 5.2, label: 'The James Webb telescope launches' },
]

// A rough outline of the continents, one cell for every 9 degrees.
const land = [
  '......######.####...........######......',
  '.#################...###################',
  '..########.##.#....#.##############..#..',
  '......########.....#################....',
  '......######.......#.###############....',
  '.......####........################.....',
  '........##.#......################......',
  '.........##.......########..#..###......',
  '...........###.....#######.....###......',
  '...........#####.....####......######...',
  '...........#####.....#####........##....',
  '............###......###.#......#####...',
  '............##........##........#####...',
  '............##.....................##..#',
  '............#.........................#.',
  '............#...........................',
]

const dots: { x: number; y: number }[] = []
land.forEach((line, row) => {
  const lat = NORTH - ((row + 0.5) * (NORTH - SOUTH)) / land.length
  line.split('').forEach((cell, col) => {
    if (cell !== '#') return
    const lon = -180 + (col + 0.5) * 9
    dots.push({ x: toX(lon), y: toY(lat) })
  })
})

function nearestEvents(year: number): number[] {
  return events
    .map((event, index) => ({ index, distance: Math.abs(event.year - year) }))
    .sort((a, b) => a.distance - b.distance || a.index - b.index)
    .slice(0, SHOWN)
    .map((entry) => entry.index)
}

export function MapShowcase({
  mapUrl,
  yearsUrl,
}: {
  mapUrl: string
  yearsUrl: string
}): JSX.Element {
  const [year, setYear] = useState(1000)
  const sliderId = useId()
  const shown = useMemo(() => nearestEvents(year), [year])
  const shownSet = useMemo(() => new Set(shown), [shown])
  const listed = useMemo(
    () =>
      shown
        .slice(0, 3)
        .map((index) => events[index])
        .filter((event): event is HistoryEvent => event !== undefined)
        .sort((a, b) => a.year - b.year),
    [shown]
  )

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
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="w-full h-auto rounded-xl bg-slate-900"
          role="img"
          aria-label={`Map of ${shown.length} events from around the world near ${formatYear(year)}`}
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
          {events.map((event, index) => {
            const visible = shownSet.has(index)
            return (
              <g
                key={`${event.year}-${event.label}`}
                style={{
                  opacity: visible ? 1 : 0,
                  transition: 'opacity 300ms ease',
                }}
              >
                <title>{`${formatYear(event.year)}: ${event.label}`}</title>
                <circle
                  cx={toX(event.lon)}
                  cy={toY(event.lat)}
                  r={10}
                  className="fill-amber-400/20"
                />
                <circle
                  cx={toX(event.lon)}
                  cy={toY(event.lat)}
                  r={4}
                  className="fill-amber-400"
                />
              </g>
            )
          })}
          <text
            x={20}
            y={188}
            className="fill-slate-300 font-mono"
            fontSize={24}
          >
            {formatYear(year)}
          </text>
        </svg>
        <ul
          className="mt-3 space-y-1 text-sm text-slate-600 dark:text-slate-400 min-h-[4.5rem]"
          aria-live="polite"
        >
          {listed.map((event) => (
            <li key={`${event.year}-${event.label}`}>
              <span className="font-mono text-amber-600 dark:text-amber-400">
                {formatYear(event.year)}
              </span>{' '}
              {event.label}
            </li>
          ))}
        </ul>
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
          step={5}
          value={year}
          onChange={(event) => setYear(Number(event.target.value))}
          className="w-full accent-amber-500"
        />
        <div className="flex justify-between text-xs text-slate-500 dark:text-slate-500">
          <span>{formatYear(MIN_YEAR)}</span>
          <span>{formatYear(MAX_YEAR)}</span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-500 mt-2">
          A small sample of real events from every era. Open the map to
          explore many more.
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
