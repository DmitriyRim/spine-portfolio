import type { ReactNode } from "react";
import leafMark from "../assets/generated/leaf-heading-marker.webp";
import "./Panel.css";

interface PanelProps {
  eyebrow: string;
  title: string;
  children: ReactNode;
  className?: string;
}

export function Panel({
  eyebrow,
  title,
  children,
  className = "",
}: PanelProps) {
  return (
    <section className={`panel ${className}`.trim()}>
      <div className="panel-heading">
        <img className="panel-leaf" src={leafMark} alt="" />
        <div className="panel-heading-copy">
          <span className="sr-only">{eyebrow}</span>
          <h2>{title}</h2>
        </div>
        <span className="panel-rule" aria-hidden="true" />
      </div>
      {children}
    </section>
  );
}
