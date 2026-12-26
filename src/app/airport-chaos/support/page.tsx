import { Contact, Deletion, pageInfo } from "../shared";

export const metadata = pageInfo("/support", "Airport Chaos | Support", "Get help with pilot recovery, game access, Sky Tokens, refunds and account deletion.");

export default function Support() {
  return <article>
    <h1>Airport Chaos Support</h1>
    <p>Email Ecleva LLC at <Contact />. Tell us what happened, the device model, iOS version and any error message. Keep passwords, verification codes and payment details private.</p>
    <h2>Find your pilot</h2>
    <p>Use the same Apple or Google account you used before. If you play as a guest, keep the original app and session. Contact us before deleting the app or clearing its data.</p>
    <h2>Flight access</h2>
    <p>Check your internet connection and any Apple family approval requests. If all flight spots are taken, you can browse the menu and try again later.</p>
    <h2>Purchases and refunds</h2>
    <p>If a purchase is pending or missing, check the pilot and Apple purchase history before buying again. Wait for any family approval. For missing Tokens or a historical Firehawk unlock, contact us with the product and approximate date. Do not send receipts or recovery codes in your first message.</p>
    <p>Request Apple purchase refunds at <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>. Apple decides eligibility. Refunded content may be reversed.</p>
    <Deletion />
  </article>;
}
