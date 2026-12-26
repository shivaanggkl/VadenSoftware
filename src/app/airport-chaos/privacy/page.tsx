import { Contact, Deletion, pageInfo } from "../shared";

export const metadata = pageInfo("/privacy", "Airport Chaos | Privacy Notice", "How Ecleva LLC handles game, sign-in and purchase data. Family help and account deletion.");

export default function Privacy() {
  return <article>
    <h1>Airport Chaos Privacy Notice</h1>
    <p>December 26, 2026 · US iPhone and iPad app</p>
    <p>Ecleva LLC operates Airport Chaos. Contact <Contact /> about privacy or <a href="#account-deletion">delete your account</a>. These information pages need no account and contain no advertising or tracking scripts. Our website host Vercel processes network and request information to serve and protect them.</p>
    <h2>Age and family controls</h2>
    <p>For ages 13 and older. If you are under 13, stop and ask a parent or guardian for help. The app checks eligibility on your device using available Apple age ranges and family restrictions or a local age choice where allowed. Sharing may be required in some regions. We do not ask for your date of birth or an ID document or send your age range to advertisers or the game server.</p>
    <p>Where supported, we check a coded Apple transaction reference against withdrawn approvals. Apple handles family requests. Missing required verification can prevent access. Parents may contact us to review, stop use or request removal of a child’s data. We verify authority first. Please do not send a child’s personal details, photos or documents.</p>
    <h2>Guest play and optional sign-in</h2>
    <p>Opening the game can create a pilot ID, server profile and session cookie. Guest sessions can last up to 365 days and signed-in sessions up to 30 days per issue. Your device may store settings, pilot information, scores, progress, invitations and recovery information.</p>
    <p>We use the verified Google or Apple account identifier to link or retrieve your pilot and restore access. We may receive your name, email and profile image URL for account and profile features. We store sign-in links with your profile. We do not sell player data. Google Sign-In may also process phone number, approximate location and account information for authentication and device identifiers and usage for analytics. See <a href="https://policies.google.com/privacy">Google’s privacy policy</a>.</p>
    <h2>Gameplay and purchases</h2>
    <p>We store activity, progress, balances, rewards, unlocks and purchase history. Other players may see your nickname, aircraft, in-game position, scores and rank. Challenges, rematches and invitations can connect pilots. We record referral codes, qualification and rewards. Keep private details out of your nickname.</p>
    <p>Apple handles app payments. We retain transaction references, receipts, recovery and refund records to deliver purchases, resolve disputes and prevent duplicates. Earlier purchases may include buyer email. We do not store card numbers.</p>
    <h2>Service providers and safety</h2>
    <p>Render hosts the game. We use AWS for backups and monitoring where configured. Servers process network addresses, times, connections and errors for security and reliability. Abuse and referral checks may use a protected identifier derived from your network address. Our email provider processes support requests.</p>
    <p>Optional game analytics and public push notifications are off. We still count errors, delays and game and payment totals. Older records may include notification preferences, device tokens and delivery history.</p>
    <h2>Advertising and choices</h2>
    <p>Live video ads are off for launch. The app includes Google Mobile Ads and consent tools. Where optional videos are available, we request non-personalized ads. Google tools may process device identifiers, approximate location, interactions, advertising data and diagnostics for consent, delivery, measurement and fraud prevention. We record reward attempts and settlements. See Settings → Help → More Support for available choices.</p>
    <p>A sponsor sign does not enroll you in email. Where offered, we record a separate opt-in with email, offer and time. Email us to withdraw. Public sponsor measurement is off.</p>
    <h2>Retention and your choices</h2>
    <p>Profiles have no automatic expiry. We periodically remove raw analytics events and inactive analytics sessions older than 180 days. Totals, security and support logs, payment, marketing, fraud and deletion records can last longer. Scheduled backups keep seven daily, four weekly and three monthly copies where enabled. Protected release copies and older versions can last longer.</p>
    <p>Email us for access, correction, deletion or review. We verify requests. Signed-in players can change a nickname in Pilot Profile → Edit Name → Save. You can request removal, including if under 18. Earlier copies may remain with others. We post material updates here with a new date and provide any other required notice or choice.</p>
    <Deletion />
  </article>;
}
