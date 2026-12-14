import Image from 'next/image'
import { Project, Story, Architecture } from '../Project'
export const metadata = {
  title: 'Curve Shift AI | Drew Russell',
  description:
    'How I used Codex to build a real-time sales platform and tested its timing in simulated calls.',
}
export default function CurveShift() {
  return (
    <Project
      slug="curve-shift"
      category="Platform · Built with Codex"
      summary="Curve Shift is the project that gave askcurveshift.ai its name. I built it independently so sellers could draw on a specialist’s advice while they’re still on the call. It keeps that advice current and shows product teams which problems buyers keep raising."
      shots={[
        [
          'live-coaching.png',
          'Simulated call',
          'A buyer asks how to check access after a recovery. Curve Shift suggests a test with two users. Actual product UI with a scripted conversation and sample responses.',
        ],
        [
          'quick-take-skipped.png',
          'Late answer',
          'The quick answer took too long, so the seller sees only the detailed answer. Actual product UI with simulated timing.',
        ],
        [
          'review.png',
          'Expert review',
          'A reviewer can compare the playbook with what specialists said and approve a change. Actual product UI with illustrative call excerpts and scores.',
        ],
        [
          'product-intelligence.png',
          'Product signals',
          'Field leaders can compare recurring requests and competitor mentions. Actual product UI with sample data.',
        ],
      ]}
    >
      <Story
        label="01 / The field problem"
        heading="What happens two weeks after the Slack post?"
      >
        <p>
          An account team works out how to answer a tough customer question and
          shares it in Slack. Two weeks later, a seller in another region gets
          the same question. They may never have seen the post.
        </p>
        <p>
          I wanted that answer to show up while the buyer was asking the
          question. The trick was knowing when to stay quiet. If Curve Shift
          chimed in every time it recognized a topic, the seller would spend the
          call reading.
        </p>
        <p>
          In the simulated call above, the buyer asks how to check who has
          access after a recovery. Curve Shift gives the seller a test they can
          propose on the spot. Pick one application and two people, then check
          that the person who should have access can get in and the other can’t.
        </p>
        <a href="/curve-shift/">
          See the product for sellers, specialists, and product leaders ↗
        </a>
      </Story>
      <Architecture
        rows={[
          [
            'Listen',
            [
              'Zoom or Teams transcript',
              'Filter internal speakers & small talk',
              'Classify the buyer’s question',
            ],
          ],
          [
            'Respond',
            [
              'Call context + relevant documents via RAG',
              'Quick answer & detailed analysis in parallel',
              'One React card via WebSockets',
            ],
          ],
          [
            'Update',
            [
              'Expert calls & reference library',
              'Rank discrepancies for human review',
              'Apply approved edits & test retrieval',
            ],
          ],
        ]}
      />
      <Story
        label="02 / Timing"
        heading="Can a new seller use the answer in time?"
      >
        <p>
          I could glance at a suggestion and know what to say because I already
          knew the product. Someone in their first week might still be reading
          when the buyer asks a follow-up.
        </p>
        <p>
          I had timing data from real calls, but a chart couldn’t tell me how
          long a new seller needed to put an answer in their own words and still
          follow the conversation. So I built a simulator that replayed
          conversations at the same pace. That’s how I tested the full
          production-ready workflow.
        </p>
        <p>
          Two services generate a quick answer and a detailed explanation in
          parallel. Curve Shift skips the small talk. If the detailed answer
          gets there first, it stays on screen even if the short version comes
          in later.
        </p>
        <p>
          I wanted the quick answer on screen within three seconds. During
          review, Codex spotted that the clock didn’t start until we’d loaded
          the earlier part of the call. That lookup alone could take all three
          seconds. We moved the start of the timer ahead of the lookup and
          tested what happened when each service finished first.
        </p>
      </Story>
      <div className="grid items-center gap-8 overflow-hidden rounded-3xl bg-[#102e29] p-7 text-white md:grid-cols-[1fr_1.25fr] md:p-12">
        <div>
          <div className="font-mono text-xs tracking-widest text-emerald-200">
            03 / KNOWLEDGE QUALITY
          </div>
          <h2 className="my-5 text-4xl">
            How Curve Shift keeps sales guidance current.
          </h2>
          <p className="leading-7 text-emerald-50">
            Product specialists often know about a change before it makes it
            into the sales playbook. Curve Shift compares what they say on
            recorded calls with the guidance it gives sellers.
          </p>
          <p className="mt-4 leading-7 text-emerald-50">
            When the answers differ, a reviewer sees the buyer’s question, the
            specialist’s exact words, and the relevant passage from the playbook
            side by side. The score tells them how confident Curve Shift is that
            the answers conflict. The reviewer decides which one is right.
          </p>
          <p className="mt-4 leading-7 text-emerald-50">
            Once the reviewer approves an edit, Curve Shift updates the
            reference library and checks that the same question now brings up
            the revised guidance.
          </p>
        </div>
        <a
          href="/projects/curve-shift/review.png"
          aria-label="Open full review screenshot"
        >
          <Image
            width={2560}
            height={1960}
            src="/projects/curve-shift/review.png"
            alt="Review queue showing the documented and observed answers for recovery validation, using example data"
            loading="lazy"
            className="w-full rounded-xl"
          />
          <span className="mt-3 block text-sm text-emerald-100">
            View the review queue with sample data ↗
          </span>
        </a>
      </div>
      <Story
        label="04 / Engineering practice"
        heading="What if the quick answer never arrives?"
      >
        <p>
          By the time the detailed answer comes in, the buyer might be asking
          about something else. The seller needs to know which question it goes
          with.
        </p>
        <p>
          To check the fix, I replayed the question in the simulator with the
          quick answer missing. I watched the seller’s screen to make sure the
          detailed answer appeared exactly once, under the question that
          prompted it.
        </p>
      </Story>
    </Project>
  )
}
