'use client'

import Image from 'next/image'
import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Meme } from '@/sanity/lib/memes'

const ALL = 'All'

function MemeMedia({
  meme,
  large = false,
}: {
  meme: Meme
  large?: boolean
}): JSX.Element | null {
  if (meme.video) {
    return (
      <video
        src={meme.video.src}
        className={large ? 'max-h-[70vh] w-auto mx-auto' : 'w-full h-auto'}
        autoPlay
        loop
        muted
        playsInline
        controls={large}
        preload="metadata"
        aria-label={meme.caption}
      />
    )
  }
  if (meme.image) {
    const width = meme.image.width ?? 800
    const height = meme.image.height ?? 800
    return (
      <Image
        src={meme.image.src}
        alt={meme.image.alt}
        width={width}
        height={height}
        sizes={large ? '(max-width: 768px) 100vw, 768px' : '(max-width: 640px) 100vw, 320px'}
        className={
          large ? 'max-h-[70vh] w-auto h-auto mx-auto' : 'w-full h-auto'
        }
      />
    )
  }
  return null
}

function ToolBadge({ tool }: { tool: string }): JSX.Element {
  return (
    <span className="inline-block text-xs font-medium px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300">
      {tool}
    </span>
  )
}

export function MemeWall({ memes }: { memes: Meme[] }): JSX.Element {
  const [filter, setFilter] = useState<string>(ALL)
  const [openId, setOpenId] = useState<string | null>(null)

  // Filter buttons come from the tools on the memes, most used first.
  const tools = useMemo(() => {
    const counts = new Map<string, number>()
    for (const meme of memes) {
      if (meme.tool) counts.set(meme.tool, (counts.get(meme.tool) ?? 0) + 1)
    }
    return Array.from(counts.entries()).sort(
      (a, b) => b[1] - a[1] || a[0].localeCompare(b[0])
    )
  }, [memes])

  const shown = useMemo(
    () => (filter === ALL ? memes : memes.filter((m) => m.tool === filter)),
    [memes, filter]
  )

  const openIndex = shown.findIndex((m) => m._id === openId)
  const open = openIndex >= 0 ? shown[openIndex] : undefined

  const show = useCallback((id: string | null) => {
    setOpenId(id)
    // A link to one meme: /slop#<id>
    const url = id ? `#${id}` : window.location.pathname
    window.history.replaceState(null, '', url)
  }, [])

  // Open the meme named in the link, if any.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id && memes.some((m) => m._id === id)) setOpenId(id)
  }, [memes])

  useEffect(() => {
    if (!open) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') show(null)
      if (event.key === 'ArrowRight' && shown.length > 1) {
        show(shown[(openIndex + 1) % shown.length]!._id)
      }
      if (event.key === 'ArrowLeft' && shown.length > 1) {
        show(shown[(openIndex - 1 + shown.length) % shown.length]!._id)
      }
    }
    document.addEventListener('keydown', onKey)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
    }
  }, [open, openIndex, shown, show])

  if (memes.length === 0) {
    return (
      <div className="border border-dashed border-slate-300 dark:border-slate-700 rounded-lg p-10 text-center">
        <p className="text-2xl mb-2" aria-hidden="true">
          🤖
        </p>
        <p className="text-slate-600 dark:text-slate-400">
          The robots are still warming up. Check back soon.
        </p>
      </div>
    )
  }

  const chipClass = (active: boolean) =>
    `px-3 py-1 rounded-full text-sm border transition-colors duration-200 ${
      active
        ? 'bg-primary-color border-transparent text-white'
        : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-purple-400'
    }`

  return (
    <div>
      {tools.length > 1 && (
        <div
          className="flex flex-wrap gap-2 mb-6"
          role="group"
          aria-label="Filter by AI tool"
        >
          <button
            type="button"
            className={chipClass(filter === ALL)}
            aria-pressed={filter === ALL}
            onClick={() => setFilter(ALL)}
          >
            All ({memes.length})
          </button>
          {tools.map(([tool, count]) => (
            <button
              key={tool}
              type="button"
              className={chipClass(filter === tool)}
              aria-pressed={filter === tool}
              onClick={() => setFilter(tool)}
            >
              {tool} ({count})
            </button>
          ))}
        </div>
      )}

      <ul className="columns-1 sm:columns-2 gap-4">
        {shown.map((meme) => (
          <li key={meme._id} className="mb-4 break-inside-avoid">
            <button
              type="button"
              onClick={() => show(meme._id)}
              className="group block w-full text-left bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition duration-200"
            >
              <MemeMedia meme={meme} />
              <div className="p-3">
                <p className="text-sm text-slate-800 dark:text-slate-200 mb-2">
                  {meme.caption}
                </p>
                {meme.tool && <ToolBadge tool={meme.tool} />}
              </div>
            </button>
          </li>
        ))}
      </ul>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={open.caption}
          onClick={() => show(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-full overflow-y-auto bg-white dark:bg-slate-900 rounded-lg shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => show(null)}
              className="absolute top-2 right-2 z-10 w-9 h-9 rounded-full bg-black/60 text-white text-lg leading-none hover:bg-black/80"
              aria-label="Close"
            >
              ×
            </button>
            <div className="bg-slate-100 dark:bg-black">
              <MemeMedia meme={open} large />
            </div>
            <div className="p-5 space-y-3">
              <p className="text-lg text-slate-900 dark:text-slate-100">
                {open.caption}
              </p>
              {open.tool && <ToolBadge tool={open.tool} />}
              {open.prompt && (
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-1">
                    Prompt
                  </p>
                  <p className="text-sm font-mono whitespace-pre-wrap text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 rounded p-3">
                    {open.prompt}
                  </p>
                </div>
              )}
              {shown.length > 1 && (
                <div className="flex justify-between pt-2">
                  <button
                    type="button"
                    className={chipClass(false)}
                    onClick={() =>
                      show(
                        shown[(openIndex - 1 + shown.length) % shown.length]!
                          ._id
                      )
                    }
                  >
                    ← Previous
                  </button>
                  <button
                    type="button"
                    className={chipClass(false)}
                    onClick={() =>
                      show(shown[(openIndex + 1) % shown.length]!._id)
                    }
                  >
                    Next →
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
