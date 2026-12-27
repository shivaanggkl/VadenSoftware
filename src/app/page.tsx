import type { Metadata } from "next";
import Link from "next/link";
import { ProductGrid } from "@/components/product-grid";
import { ButtonLink, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Independent Software Studio",
  description:
    "Vaden is an independent software studio creating focused digital products—from playful consumer experiences to useful software tools.",
  alternates: { canonical: "/" },
};

const productPrinciples = [
  ["01", "Clear purpose", "A product should know why it exists."],
  ["02", "Considered experience", "Every interaction should earn its place."],
  ["03", "Reliable foundation", "Good ideas need dependable engineering."],
] as const;

export default function Home() {
  return (
    <>
      <section className="hero-night relative overflow-hidden text-white">
        <div className="site-container relative py-14 sm:py-20">
          <Eyebrow inverse>Independent software studio · Texas</Eyebrow>
          <h1 className="home-hero-title">
            We build software
            <span className="hero-word block">people want to use.</span>
          </h1>
          <ProductGrid />
        </div>
      </section>

      <section className="product-philosophy">
        <div className="site-container">
          <p className="product-philosophy-label">How Vaden builds</p>
          <div className="product-philosophy-statement">
            <h2>
              Fewer features.
              <span>Better reasons.</span>
            </h2>
            <p>
              Focused digital products, shaped by thoughtful experience design and reliable engineering.
            </p>
          </div>
          <div className="product-principles">
            {productPrinciples.map(([number, title, text]) => (
              <article key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="company-note">
        <div className="site-container company-note-grid">
          <div className="company-note-brand" aria-hidden="true">
            <span>V</span>
            <p>Vaden</p>
          </div>
          <div className="company-note-main">
            <p>Vaden is the company behind the products.</p>
            <Link href="/about">About Vaden <span aria-hidden="true">↗</span></Link>
          </div>
          <p className="company-note-legal">
            Vaden Consultancy is an assumed name of Ecleva LLC, a Texas limited liability company.
          </p>
        </div>
      </section>

      <section className="home-final-cta">
        <div className="site-container home-final-cta-grid">
          <div>
            <Eyebrow inverse>Selected work</Eyebrow>
            <h2>See what we’re building.</h2>
          </div>
          <div>
            <p>Discover Airport Chaos and RETAKE Party.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/products">Explore products</ButtonLink>
              <a href="mailto:support@vadensoftware.com" className="home-final-email">Email Vaden ↗</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
