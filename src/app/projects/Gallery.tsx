'use client'
import Image from 'next/image'
import { useRef, useState, useEffect } from 'react'

export type Shot = [file: string, label: string, caption: string]
function Icon({ kind }: { kind: string }) {
  const paths: Record<string, string> = {
    next: 'M4 12h16m-7-7 7 7-7 7',
    prev: 'M20 12H4m7-7-7 7 7 7',
    open: 'M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6',
    close: 'M5 5l14 14M5 19 19 5',
  }
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={paths[kind]} />
    </svg>
  )
}
function Terrain({ run }: { run: boolean }) {
  return (
    <svg
      viewBox="0 0 1200 620"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full"
      aria-hidden="true"
    >
      {Array.from({ length: 60 }, (_, i) => (
        <path
          key={i}
          d={
            run
              ? 'M-20 130 Q90 160 196 62 C330 -60 394 322 585 266 S906 152 995 265 S1114 468 1230 397'
              : 'M-20 100 C230 92 240 530 640 278 S970 15 1230 256'
          }
          transform={`translate(0 ${i * 12 - 270}) rotate(${(i - 24) * 0.44} 610 320)`}
          fill="none"
          stroke="currentColor"
          strokeOpacity={i % 5 === 0 ? 0.35 : 0.17}
          strokeWidth={i % 5 === 0 ? 1.4 : 1}
        />
      ))}
    </svg>
  )
}
export function Gallery({ slug, shots }: { slug: string; shots: Shot[] }) {
  const [index, set] = useState(0)
  const [zoom, setZoom] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const [expanded, setExpanded] = useState(false)
  const run = slug === 'hardwon'
  const src = (n: number) => '/projects/' + slug + '/' + shots[n][0]
  const change = (n: number) => {
    set((n + shots.length) % shots.length)
    setZoom(false)
  }
  useEffect(() => {
    if (expanded) dialog.current?.showModal()
  }, [expanded])
  useEffect(() => {
    dialog.current?.querySelector('div')?.scrollTo(0, 0)
  }, [index, zoom])
  const title = shots[index][1]
  function controls() {
    return (
      <div className="flex items-center gap-2">
        <span className="mr-2 font-mono text-xs tabular-nums">
          0{index + 1} / 0{shots.length}
        </span>
        {[-1, 1].map((d) => (
          <button
            key={d}
            className="arrow"
            aria-label={d < 0 ? 'Previous screen' : 'Next screen'}
            onClick={() => change(index + d)}
          >
            <Icon kind={d < 0 ? 'prev' : 'next'} />
          </button>
        ))}
      </div>
    )
  }
  const selector = (
    <div
      className={
        run
          ? 'preview-bar'
          : 'mt-5 flex flex-wrap items-center justify-between gap-4'
      }
    >
      {run && (
        <span className="text-sm font-semibold">Choose an app preview</span>
      )}
      <div
        role="group"
        className="preview-tabs flex flex-wrap gap-1"
        aria-label="Select a screen"
      >
        {shots.map((shot, n) => (
          <button
            className="shot"
            key={shot[0]}
            onClick={() => change(n)}
            aria-pressed={n === index}
          >
            {shot[1]}
          </button>
        ))}
      </div>
      {controls()}
    </div>
  )
  return (
    <section
      aria-label="Product screenshots"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault()
          change(index + (e.key === 'ArrowLeft' ? -1 : 1))
        }
      }}
    >
      {run && selector}
      <div className="stage" data-shot={index}>
        <Terrain run={run} />
        {run ? (
          [
            (index + shots.length - 1) % shots.length,
            (index + 1) % shots.length,
            index,
          ].map((n, k) => (
            <button
              key={n}
              className={'device side' + k}
              aria-label={k === 2 ? 'Enlarge ' + title : 'Show ' + shots[n][1]}
              onClick={() => (k === 2 ? setExpanded(true) : change(n))}
            >
              <Image
                alt={shots[n][1]}
                src={src(n)}
                width={660}
                height={1434}
                loading="eager"
              />
              <span />
            </button>
          ))
        ) : (
          <button
            className="feature desktop"
            onClick={() => setExpanded(true)}
            aria-label={'Enlarge ' + title}
          >
            <Image
              src={src(index)}
              alt={title}
              width={1360}
              height={840}
              loading="eager"
            />
          </button>
        )}
        <button
          className="absolute top-4 right-4 z-10 rounded-full bg-black/55 p-3 text-white transition hover:bg-black/80"
          aria-label="Open full screenshot"
          onClick={() => setExpanded(true)}
        >
          <Icon kind="open" />
        </button>
      </div>
      {!run && selector}
      <p className="mt-4 max-w-3xl text-sm text-zinc-600" aria-live="polite">
        {shots[index][2]}
      </p>
      <dialog
        ref={dialog}
        className="viewer"
        aria-label="Full screenshot"
        onClose={() => {
          setExpanded(false)
          setZoom(false)
        }}
      >
        <div className="flex-1 overflow-auto" onClick={() => setZoom(!zoom)}>
          <Image
            width={1360}
            height={840}
            src={src(index)}
            alt={title}
            className={zoom ? 'enlarged' : 'contain'}
          />
        </div>
        <p aria-live="polite" className="px-5 pt-3 text-sm text-zinc-200">
          {shots[index][2]}
        </p>
        <footer className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
          <button onClick={() => setZoom(!zoom)}>
            {zoom ? 'Fit screen' : 'Zoom in +'}
          </button>
          {controls()}
          <button
            className="arrow"
            onClick={() => dialog.current?.close()}
            aria-label="Close viewer"
          >
            <Icon kind="close" />
          </button>
        </footer>
      </dialog>
    </section>
  )
}
