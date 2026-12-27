import type { Metadata } from "next";

export function pageInfo(path: string, title: string, description: string): Metadata {
  const url = "/airport-chaos" + path;
  const images = [{
    url: "/airport-chaos/airport-chaos-share-v6.jpg",
    width: 1200, height: 630,
    alt: "Airport Chaos – the Stealth Gray Firehawk flying above Brick Shore",
  }];
  return {
    title: { absolute: title }, description, alternates: { canonical: url },
    openGraph: { title, description, url, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function Contact() {
  return <a href="mailto:support@vadensoftware.com">support@vadensoftware.com</a>;
}

export function Deletion() {
  return <>
    <h2 id="account-deletion">Delete your account and data</h2>
    <p>Open <strong>Settings → Account → Request Account Deletion</strong>. Check your pilot name and choose <strong>Send Request</strong>. Sign in again with the same provider if asked. Guests need the original session. Your account usually remains active during review.</p>
    <p>Locked out? Email <Contact /> to request deletion or removal of specific data. We verify ownership before acting. A public pilot ID alone is insufficient. Never send passwords, recovery codes or payment details.</p>
    <p>Deletion ends sessions and removes sign-in links, public profile, progress, notification settings and linked analytics. You lose access to the pilot and unlocks. This does not request a refund. We retain limited records under internal IDs for purchases, balance history, refunds, disputes and fraud prevention. Earlier copies may remain in backups until expiry. Ask separately about support messages or mailing list entries.</p>
  </>;
}
