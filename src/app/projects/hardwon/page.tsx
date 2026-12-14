import Image from 'next/image'
import { Project, Story, Architecture } from '../Project'
export const metadata = {
  title: 'Hardwon | Drew Russell',
  description:
    'How I built a triathlon coach with Devin that adapts training and controls my equipment.',
}
export default function Hardwon() {
  return (
    <Project
      slug="hardwon"
      category="Adaptive training · Built with Devin"
      summary="I had a date for my triathlon and no idea how to train for it. I used Devin to build a coach that adjusts my plan based on the workouts I finish and loads the next session on my treadmill or bike trainer."
      shots={[
        [
          'structured-valid-swim.png',
          'Swim',
          'I can see each set, how long to rest, and when to check my stroke count. iOS simulator with sample data.',
        ],
        [
          'structured-bike.png',
          'Bike',
          'The warmup, main effort, and cooldown each have a cadence target. iOS simulator with sample data.',
        ],
        [
          'structured-run.png',
          'Run',
          'On easy runs, I can see my heart rate limit and when to slow down or walk. iOS simulator with sample data.',
        ],
        [
          'race-comparison.png',
          'Progress',
          'Am I fast enough for the 20-mile bike leg? The dots show outdoor speed, the bars show distance, and the dashed line marks the race target. Native iOS preview with sample data.',
        ],
      ]}
    >
      <Story
        label="01 / Training logic"
        heading="The hard part was keeping easy days easy."
      >
        <p>
          On days I felt good, I’d turn an easy run into a hard one. I wanted to
          keep about 80% of my training easy and 20% hard, even as my fitness
          changed or I missed a workout.
        </p>
        <p>
          An LLM writes and revises my plan using my workout history, nutrition,
          and race milestones. Hardwon also pulls relevant passages from more
          than 300 training references I keep in Cloudflare. If I make it 12
          minutes into a 30-minute run, those 12 minutes are what the model
          counts when it plans my next workout.
        </p>
        <p>
          I wrote a separate, deterministic validator to enforce the training
          rules. If the LLM schedules too much hard work, the validator corrects
          the plan or rejects it without another model call.
        </p>
      </Story>
      <section className="mb-12 rounded-3xl bg-[#102e29] p-6 text-white sm:p-10 lg:p-14">
        <div className="font-mono text-xs tracking-widest text-emerald-200">
          POST-RIDE COACHING · iOS SIMULATOR
        </div>
        <h2 className="mt-4 text-[clamp(32px,3.3vw,46px)]">
          Why did I stop after 40 minutes?
        </h2>
        <p className="mt-5 max-w-3xl leading-7 text-emerald-50">
          My watch records how long I rode. Only I know whether I ran out of
          time or finished with energy to spare. To see how that changed the
          advice I got, I ran the same ride through the simulator twice and
          changed only my answer.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {[
            ['time-constraint', 'I ran out of time'],
            ['reserve', 'I finished the planned work and had more left'],
          ].map(([id, answer]) => (
            <a
              key={id}
              className="block aspect-[1.84] overflow-hidden rounded-2xl"
              href={'/projects/hardwon/ride-finish-' + id + '.png'}
            >
              <Image
                width={1320}
                height={2868}
                className="w-full -translate-y-[35%]"
                src={'/projects/hardwon/ride-finish-' + id + '.png'}
                alt={'Ride finish feedback: ' + answer + '. Open full screen.'}
              />
            </a>
          ))}
        </div>
        <p className="mt-5 text-sm text-emerald-100">
          Sample ride · Select either screen to see the full workout assessment.
        </p>
      </section>
      <Architecture
        rows={[
          [
            'Plan',
            [
              'Apple Health, nutrition & milestones',
              'LLM + retrieved training references',
              'Deterministic validator',
            ],
          ],
          [
            'Cloud',
            [
              'iPhone requests a workout',
              'Cloudflare Workers & Workflows',
              'D1 stores job state for reconnects',
            ],
          ],
          [
            'Run',
            [
              'Apple Watch heart rate',
              'iPhone & local Linux relay',
              'Android console on NordicTrack X24',
            ],
          ],
          [
            'Ride',
            [
              'Workout power targets',
              'Linux cycling console',
              'KICKR trainer via Bluetooth FTMS',
            ],
          ],
        ]}
      />
      <section id="hardware" className="mt-16 mb-8 md:mt-20">
        <div className="font-mono text-xs font-semibold tracking-widest text-[var(--ink)]">
          02 / HARDWARE
        </div>
        <h2 className="mt-4 mb-4 text-[clamp(32px,3.3vw,46px)]">
          From the training plan to my basement.
        </h2>
        <div className="copy mb-8 max-w-3xl">
          <p>
            I wanted to walk downstairs and start training. Hardwon loads the
            workout, shows me how I’m doing against the day’s targets on a
            display I built, and logs my progress automatically.
          </p>
          <p>
            On an easy run, the treadmill slows down if my Apple Watch shows my
            heart rate staying above the limit in my plan. On the bike, I can
            change how fast I pedal and the KICKR trainer adjusts resistance to
            keep me at the target power for each interval.
          </p>
        </div>
        <div className="grid items-start gap-7 md:grid-cols-[1.18fr_1fr] md:gap-10">
          <figure>
            <a href="/projects/hardwon/console-simulated-render.png">
              <Image
                width={2400}
                height={1500}
                src="/projects/hardwon/console-simulated-render.png"
                alt="Treadmill console mockup with simulated speed, incline and a heart rate of 136 bpm"
                className="w-full rounded-2xl"
              />
            </a>
            <figcaption className="mt-3 text-sm text-zinc-600">
              <b>Treadmill UI mockup</b> · Simulated readings
            </figcaption>
            <h3 className="mt-6 text-2xl font-semibold tracking-tight">
              Getting my treadmill to follow the plan.
            </h3>
            <div className="copy mt-4">
              <p>
                There was no public documentation for controlling my NordicTrack
                X24. I reverse-engineered how its Android console talks to the
                treadmill, then tested it on the machine until Hardwon could
                reliably drive my workouts.
              </p>
              <p>
                I also had to account for my watch dropping out mid-run. On an
                easy run, the console holds the current speed briefly to give
                the watch time to reconnect. If I’m still getting no readings,
                the console slows the belt to a walk and requests a pause. That
                works offline, and I can take over with the treadmill’s physical
                controls at any time.
              </p>
            </div>
          </figure>
          <figure>
            <a href="/projects/hardwon/setup.jpg">
              <Image
                width={2880}
                height={3840}
                src="/projects/hardwon/setup.jpg"
                alt="My Canyon bike beside the treadmill, facing the Hardwon display in my basement"
                className="aspect-[4/5] w-full rounded-2xl object-cover object-[center_45%]"
              />
            </a>
            <figcaption className="mt-3 text-sm text-zinc-600">
              <b>My bike setup</b> · Photo by Drew Russell
            </figcaption>
            <div className="copy mt-5">
              <p>
                The Linux console sends each interval’s power target to my KICKR
                indoor bike trainer over Bluetooth. In this photo the trainer is
                connected, and the console is waiting for my phone.
              </p>
            </div>
          </figure>
        </div>
      </section>
      <div className="grid items-center gap-7 rounded-3xl bg-[#102e29] p-7 text-white md:grid-cols-[.85fr_1.15fr] md:p-12">
        <div>
          <div className="font-mono text-xs tracking-widest text-emerald-200">
            03 / WORKING WITH DEVIN
          </div>
          <h2 className="mt-5 text-4xl">Picking up where I left off.</h2>
        </div>
        <div>
          <p className="leading-7 text-emerald-50">
            I work on Hardwon in the evenings. I started with Codex. A change to
            the iPhone app could mean more work on the watch, the consoles, or
            the cloud services. By the time I sat down the next evening, I’d
            lost track of what was still open. With{' '}
            <a
              className="underline underline-offset-4"
              href="https://devin.ai/bots"
            >
              Devin Bots
            </a>{' '}
            I could send a task over iMessage as soon as I thought of it and
            come home to a change I could test on the equipment.
          </p>
          <p className="mt-5 leading-7 text-emerald-50">
            I used Devin Fusion to plan and review changes and SWE-2.1 to
            implement them. Of the 216 pull requests merged into the main branch
            over 20 days, 169 came from Devin branches.
          </p>
        </div>
      </div>
      <Story label="04 / Verification" heading="Where was my season summary?">
        <p>
          In my career, I learned to give Sales Engineers room to decide how to
          solve a problem. It took me a while to do the same with Devin. I’d
          been spelling out every step when I could have spent that time
          deciding how I’d verify the result.
        </p>
        <p>
          I wanted to see my progress next to today’s workout. During review, I
          learned that the season summary only existed in a developer preview.
          The next change put it on the Today screen and connected it to my
          training data. Seeing my own numbers there was the{' '}
          <a href="https://cognition.com/blog/testing-development">
            evidence I wanted from the pull request
          </a>
          .
        </p>
        <a href="/blog/triathlon-coaching-with-devin/">
          Read my full Hardwon field notes ↗
        </a>
      </Story>
    </Project>
  )
}
