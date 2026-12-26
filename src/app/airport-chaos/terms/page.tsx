import Link from "next/link";
import { Deletion, pageInfo } from "../shared";

export const metadata = pageInfo("/terms", "Airport Chaos | Terms of Use", "US iOS terms for pilots, game rules, digital content and purchases.");

export default function Terms() {
  return <article>
    <h1>Airport Chaos Terms of Use</h1>
    <p>December 26, 2026 · US iPhone and iPad app</p>
    <p>Ecleva LLC operates Airport Chaos for US players aged 13 and older. If you are under 13, do not play. Minors should review these terms with a parent or guardian. Play only where allowed and with any required permission. See the <Link href="/airport-chaos/privacy">Privacy Notice</Link>.</p>
    <h2>Your pilot</h2>
    <p>Guest play is available. Losing a guest session can prevent recovery. Signing into an existing account can switch pilots. Choose a nickname without personal information. Protect your login and recovery details.</p>
    <h2>Fair play</h2>
    <p>Do not cheat, exploit bugs, disrupt the service or abuse others. We may restrict access when reasonably necessary to protect players, purchases or the game.</p>
    <h2>Optional purchases</h2>
    <p>Eligible signed-in players can buy Sky Tokens through Apple when available. Apple’s terms and family settings apply. Wait for any required approval. Tokens are credited after verification. See <Link href="/airport-chaos/support">purchase and refund help</Link>.</p>
    <p>Sky Tokens unlock eligible digital content. They are not cryptocurrency, cannot be transferred to others, have no cash redemption value and do not expire while the account remains valid, subject to applicable law. Permanent Firehawk unlocks belong to the associated pilot. Eligible historical direct purchases remain restorable after verification.</p>
    <p>Credits and Score cannot be exchanged or transferred for money. Sky Duel can put in-game Credits at stake. Check the entry before joining. Where available, optional video rewards require verification. A sponsor mailing list signup does not reserve space or take payment.</p>
    <h2>Changes and availability</h2>
    <p>Aircraft, missions, cities, balance and other features may change. Continuous, error-free service is not guaranteed. Nothing here limits rights that cannot legally be limited.</p>
    <Deletion />
  </article>;
}
