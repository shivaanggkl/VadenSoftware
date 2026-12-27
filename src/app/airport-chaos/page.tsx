import Image from "next/image";
import Link from "next/link";
import { pageInfo } from "./shared";
import s from "./flight.module.css";

export const metadata = pageInfo("", "Airport Chaos | Coming Soon for iOS", "Explore Brick Shore and Sky Plains, fly missions and challenge another pilot in Airport Chaos, a flight game by Ecleva LLC.");

export default function AirportChaos() {
  return <>
    <section className={s.hero}>
      <h1><Image unoptimized priority src="/airport-chaos/airport-chaos-logo-transparent.avif" width={512} height={512} alt="Airport Chaos" /></h1>
      <p>Coming Soon for iOS</p>
    </section>
    <section className={s.intro}>
      <div>
        <h2>Pick your plane.<br />Find your flight.</h2>
        <p>Take the controls of a trainer, private jet, cargo plane or Firehawk fighter. Cruise above the skyline in Solo Free Fly, then race the clock or face another pilot in Sky Duel. Both pilots put game Credits on the line. The winner takes the pot.</p>
      </div>
      <Image unoptimized src="/airport-chaos/firehawk-stealth-gray-v6.avif" width={720} height={360} alt="Firehawk fighter in its default Stealth Gray finish" />
    </section>
    <section aria-label="Cities" className={s.cities}>
      <div>
        <Image unoptimized src="/airport-chaos/brick-shore-card.jpg" width={1280} height={1024} alt="Brick Shore" />
        <h2>Learn over the waterfront</h2>
        <p>Practice takeoffs, turns and landings in Brick Shore. Explore at your own pace without a mission timer.</p>
      </div>
      <div>
        <Image unoptimized src="/airport-chaos/sky-plains-card.jpg" width={920} height={736} alt="Sky Plains" />
        <h2>Chase down Dr. Boss</h2>
        <p>Fly through rings and hit moving targets across 27 Sky Plains missions. Look for five bonus Coin Hunts along the way.</p>
      </div>
    </section>
    <section className={s.details}>
      <h2>Before you fly</h2>
      <p>For US players aged 13 and older on iPhone and iPad. Free to play with optional purchases. Internet required, even for solo flights.</p>
      <p>Play as a guest or sign in with Apple or Google. We use your Google account ID to reconnect you to your stored pilot, progress and purchases. Your email, name and profile image may also be shared for account and profile features. See our <Link href="/airport-chaos/privacy">Privacy Notice</Link> and <Link href="/airport-chaos/terms">Terms of Use</Link>.</p>
    </section>
  </>;
}
