import type { CSSProperties, ReactNode } from "react";
import portfolioHero from "../assets/generated/hero-portfolio.webp";
import aboutHero from "../assets/generated/hero-about-workshop.webp";
import { Header } from "./Header";
import "./Hero.css";

interface HeroProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  description: string;
  variant?: "home" | "about";
  children: ReactNode;
}

export function Hero({
  eyebrow,
  title,
  subtitle,
  description,
  variant = "home",
  children,
}: HeroProps) {
  const image = variant === "about" ? aboutHero : portfolioHero;
  const heroStyle = {
    "--hero-image": `url("${image}")`,
  } as CSSProperties;

  return (
    <section
      className={`hero ${variant === "about" ? "hero--about" : "hero--home"}`}
      style={heroStyle}
    >
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-inner">
        <Header />
        <div className="hero-content">
          <div className="eyebrow hero-eyebrow">{eyebrow}</div>
          <h1>{title}</h1>
          {subtitle ? <p className="hero-subtitle">{subtitle}</p> : null}
          {description.split("\n").map((paragraph) => (
            <p className="hero-description" key={paragraph}>
              {paragraph}
            </p>
          ))}
          {children && <div className="actions">{children}</div>}
        </div>
      </div>
      <div className="hero-bottom-fade" aria-hidden="true" />
    </section>
  );
}
