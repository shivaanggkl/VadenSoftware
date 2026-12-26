import Link from "next/link";
import { Contact } from "./shared";
import styles from "./flight.module.css";

export default function GameLayout({ children }: { children: React.ReactNode }) {
  return <div className={styles.flight}>
    <nav aria-label="Airport Chaos">
      <Link href="/airport-chaos">Airport Chaos</Link>
      <Link href="/airport-chaos/privacy">Privacy</Link>
      <Link href="/airport-chaos/terms">Terms</Link>
      <Link href="/airport-chaos/support">Support</Link>
    </nav>
    {children}
    <div className={styles.end}>
      <p>Airport Chaos is operated by Ecleva LLC, doing business as Vaden Consultancy under the Vaden Software brand.</p>
      <Contact />
    </div>
  </div>;
}
