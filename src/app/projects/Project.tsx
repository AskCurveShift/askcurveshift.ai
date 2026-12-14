import Image from 'next/image'
import { site } from '@/lib/site'
import { Gallery, type Shot } from './Gallery'
import './showcase.css'
const titles = { hardwon: 'Hardwon', 'curve-shift': 'Curve Shift AI' }
type ProjectName = keyof typeof titles
const eyebrow =
  'font-mono text-[11px] leading-5 tracking-[.12em] font-semibold uppercase text-[var(--ink)]'
export function Story({
  label,
  heading,
  children,
}: {
  label: string
  heading: string
  children: React.ReactNode
}) {
  return (
    <section className="grid items-start gap-7 py-14 md:grid-cols-[.88fr_1.12fr] md:gap-16 md:py-20">
      <div>
        <div className={eyebrow}>{label}</div>
        <h2 className="mt-4 text-[clamp(32px,3.3vw,46px)]">{heading}</h2>
      </div>
      <div className="copy">{children}</div>
    </section>
  )
}
export function Architecture({
  rows,
}: {
  rows: [string, [string, string, string]][]
}) {
  return (
    <section className="rounded-3xl bg-[#f1f6f4] p-6 sm:p-10 lg:p-14">
      <div className={eyebrow}>Architecture</div>
      <h2 className="mt-3 mb-9 text-[clamp(32px,3.3vw,46px)]">How it works</h2>
      {rows.map(([key, steps]) => (
        <div
          key={key}
          className="grid gap-3 border-t border-[#ccdad6] py-5 last:pb-0 sm:grid-cols-[1fr_4fr] sm:items-center"
        >
          <h3 className="font-semibold">{key}</h3>
          <ol className="grid gap-7 sm:grid-cols-3">
            {steps.map((step, i) => (
              <li
                key={step}
                className="relative flex items-center justify-center rounded-xl border border-[#d4e2dd] bg-white p-3 text-center text-[14px] leading-5 font-medium text-zinc-800"
              >
                {step}
                {i < 2 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-full left-1/2 flex h-7 w-7 -translate-x-1/2 rotate-90 items-center justify-center text-xl text-emerald-700 sm:top-1/2 sm:left-full sm:translate-x-0 sm:-translate-y-1/2 sm:rotate-0"
                  >
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      ))}
    </section>
  )
}
export function Project({
  slug,
  category,
  summary,
  shots,
  children,
}: {
  slug: ProjectName
  category: string
  summary: string
  shots: Shot[]
  children: React.ReactNode
}) {
  const other = slug === 'hardwon' ? 'curve-shift' : 'hardwon'
  return (
    <div className={'showcase ' + slug}>
      <div className="mx-auto max-w-[1264px] px-5 sm:px-10 lg:px-16">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 py-5 sm:grid sm:grid-cols-[1fr_auto_1fr]">
          <a
            href="/about/"
            className="flex items-center gap-2 text-lg font-bold tracking-tight"
          >
            <Image src="/brand/dr-monogram.svg" width={37} height={32} alt="" />
            Drew Russell
          </a>
          <nav
            aria-label="Projects"
            className="order-last flex w-full rounded-full bg-zinc-100 p-1 text-sm font-semibold sm:order-none"
          >
            {(['hardwon', 'curve-shift'] as const).map((name) => (
              <a
                key={name}
                className="flex-1 rounded-full px-5 py-1.5 text-center whitespace-nowrap text-zinc-600 hover:text-black aria-[current]:bg-white aria-[current]:text-zinc-950 aria-[current]:shadow-sm"
                aria-current={name === slug ? 'page' : undefined}
                href={'/projects/' + name + '/'}
              >
                {titles[name]}
              </a>
            ))}
          </nav>
          <a
            className="justify-self-end text-sm font-semibold hover:text-emerald-700"
            href={site.linkedin}
          >
            LinkedIn ↗
          </a>
        </header>
        <main>
          <section className="grid items-end gap-6 pt-10 pb-8 md:grid-cols-[1.04fr_1fr] md:gap-10 md:pt-16 md:pb-11">
            <div>
              <div className={'flex items-center gap-3 ' + eyebrow}>
                <span className="h-px w-7 bg-current" />
                {category}
              </div>
              <h1 className="mt-4 text-[clamp(54px,7.1vw,100px)]">
                {titles[slug]}
                <span className="text-[#10977b]">.</span>
              </h1>
            </div>
            <p className="max-w-[32rem] text-[clamp(18px,1.55vw,22px)] leading-[1.48] tracking-[-.025em] text-zinc-700">
              {summary}
            </p>
          </section>
          <Gallery slug={slug} shots={shots} />
          <div className="mt-14 md:mt-20">{children}</div>
        </main>
        <footer className="border-t border-zinc-200 py-10">
          <a
            className="group flex items-center justify-between"
            href={'/projects/' + other + '/'}
          >
            <div>
              <div className={eyebrow}>Next project</div>
              <div className="mt-2 text-3xl font-semibold tracking-tight sm:text-5xl">
                {titles[other]}
              </div>
            </div>
            <span className="text-4xl transition group-hover:translate-x-1">
              →
            </span>
          </a>
        </footer>
      </div>
    </div>
  )
}
