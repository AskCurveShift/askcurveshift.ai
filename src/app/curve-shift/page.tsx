import Link from 'next/link'
import Image from 'next/image'
import '../projects/showcase.css'

export const metadata = {
  title: 'Curve Shift AI | Product',
  description:
    'Bring specialist knowledge into sales conversations, keep guidance current and surface recurring product requests.',
}
const steps = [
  [
    'Sellers',
    'What should I ask next?',
    'A buyer wants proof that a recovery restored the right permissions. Curve Shift suggests a test the seller can propose immediately. Choose one application and two users. One should regain access. The other should still be denied.',
    'The seller sees a short answer and its confidence rating first. Supporting detail follows on the same card. Routine conversation stays quiet.',
    'live-coaching',
    'A suggested recovery test during a simulated call',
  ],
  [
    'Specialists',
    'Which answers have gone stale?',
    'Product changes move faster than training. Curve Shift compares recorded specialist conversations with the reference library and flags conflicting answers for review.',
    'A reviewer sees both sources side by side. Once they approve a correction, the platform updates the library and checks that the next search returns the new guidance.',
    'review',
    'Expert review of conflicting guidance with sample call excerpts',
  ],
  [
    'Product leaders',
    'Is this one request or a pattern?',
    'A feature request in a single meeting is easy to miss. Curve Shift groups requests across conversations so product leaders can see which needs keep coming up.',
    'Teams can compare recurring requests with competitor mentions and decide what to investigate with the field.',
    'product-intelligence',
    'Product requests and competitive signals from sample conversations',
  ],
]
export default function Product() {
  return (
    <main className="showcase mx-auto max-w-[1248px] px-5 sm:px-12">
      <header className="flex items-center justify-between border-b border-zinc-200 py-5">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Image src="/brand/dr-monogram.svg" alt="" width={36} height={32} />
          Drew Russell
        </Link>
        <a
          className="text-sm font-medium text-emerald-800"
          href="/projects/curve-shift/"
        >
          Technical walkthrough ↗
        </a>
      </header>
      <section className="pt-12 pb-9 md:pt-20">
        <div className="mb-5 flex items-center gap-3 font-mono text-sm tracking-widest text-emerald-800 uppercase">
          <span className="h-px w-9 bg-current" />
          Curve Shift AI
        </div>
        <h1 className="max-w-5xl text-[clamp(42px,6.1vw,86px)]">
          Give every seller access to your best specialists.
        </h1>
        <p className="mt-6 max-w-3xl text-xl leading-relaxed tracking-tight text-zinc-600">
          Curve Shift turns what experts say on calls into guidance a seller can
          use while the buyer is still asking questions. Every conversation can
          also reveal where the playbook or the product needs work.
        </p>
        <nav className="mt-8 flex flex-wrap gap-2">
          {steps.map(([role], i) => (
            <a
              key={role}
              className="rounded-full border border-emerald-900/20 px-4 py-2 text-sm font-medium text-emerald-950 hover:bg-emerald-100"
              href={'#view-' + i}
            >
              {role} ↓
            </a>
          ))}
        </nav>
      </section>
      {steps.map(([role, title, body, detail, file, alt], i) => (
        <section
          key={role}
          id={'view-' + i}
          className={
            i === 0
              ? 'mb-12 flex flex-col-reverse gap-7 rounded-3xl bg-[#103d32] p-5 text-white md:p-12'
              : 'grid items-center gap-8 border-t border-zinc-200 py-14 lg:grid-cols-[2fr_3fr] lg:gap-14'
          }
        >
          <div
            className={
              i === 0 ? 'grid gap-6 lg:grid-cols-[1fr_1.3fr]' : 'grid gap-5'
            }
          >
            <div>
              <div className="mb-4 font-mono text-xs tracking-widest uppercase">
                0{i + 1} / {role}
              </div>
              <h2 className="text-[clamp(35px,3.6vw,52px)]">{title}</h2>
            </div>
            <div
              className={
                'space-y-4 text-lg leading-relaxed ' +
                (i === 0 ? 'text-emerald-50' : 'text-zinc-600')
              }
            >
              <p>{body}</p>
              <p>{detail}</p>
            </div>
          </div>
          <a
            className="block min-w-0"
            href={'/projects/curve-shift/' + file + '.png'}
          >
            <Image
              src={'/projects/curve-shift/' + file + '.png'}
              width={i === 1 ? 2560 : 2720}
              height={i === 1 ? 1960 : 1680}
              alt={alt}
              priority={i === 0}
              className="w-full rounded-xl border border-black/10 shadow-lg"
            />
            <span className="mt-4 block text-sm">
              Sample data · Open full screen ↗
            </span>
          </a>
        </section>
      ))}
      <section className="mb-16 rounded-3xl bg-[#eff7f4] p-8 md:p-14">
        <h2 className="text-4xl">How I tested the full workflow</h2>
        <p className="my-6 max-w-3xl text-lg leading-relaxed">
          I built the production-ready platform with Codex. I replayed simulated
          conversations at the pace of real calls to test when to offer
          guidance, when to stay quiet and what happens when an answer arrives
          late. Testing used simulations only.
        </p>
        <a
          className="font-semibold text-emerald-800"
          href="/projects/curve-shift/"
        >
          Explore the architecture and timing tests ↗
        </a>
      </section>
    </main>
  )
}
