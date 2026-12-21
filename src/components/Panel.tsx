import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import "./Panel.css";

interface PanelProps {
  eyebrow: string;
  title: string;
  icon: IconName;
  children: ReactNode;
  className?: string;
}

export function Panel({
  eyebrow,
  title,
  icon,
  children,
  className = "",
}: PanelProps) {
  return (
    <section className={`panel ${className}`.trim()}>
      <div className="panel-heading">
        <span className="panel-icon">
          <Icon name={icon} size={25} />
        </span>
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
