import { Icon, type IconName } from "./Icon";

interface ShowcaseHeadingProps {
  title: string;
  icon: IconName;
  description: string;
  titleId?: string;
}

export function ShowcaseHeading({
  title,
  icon,
  description,
  titleId,
}: ShowcaseHeadingProps) {
  return (
    <div className="showcase-head">
      <span className="showcase-icon">
        <Icon name={icon} size={38} />
      </span>
      <div>
        <h2 className="showcase-title" id={titleId}>
          {title}
        </h2>
        <p className="showcase-subtitle">{description}</p>
      </div>
    </div>
  );
}
