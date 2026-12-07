import Image from 'next/image'

export function TreadmillConsoleFigure() {
  return (
    <figure className="my-10 max-sm:-mx-6">
      <div className="overflow-hidden rounded-4xl bg-neutral-100">
        <Image
          src="/blog/triathlon-coaching-with-devin/treadmill-console.png"
          alt="The treadmill console during a structured interval workout, shown with simulated data: heart rate zone front and center, pace against plan, interval progress, and the note that the cap, not the athlete, is controlling the belt."
          width={2400}
          height={1500}
          className="w-full"
        />
      </div>
      <figcaption className="mt-4 text-center text-sm text-neutral-600">
        The treadmill console interface during a structured workout, rendered
        with simulated data. Heart rate zone is the hero; everything else is
        second row.
      </figcaption>
    </figure>
  )
}
