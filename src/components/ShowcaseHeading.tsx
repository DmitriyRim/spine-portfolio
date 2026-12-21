import leafMark from "../assets/generated/leaf-heading-marker.webp";

interface ShowcaseHeadingProps {
  title: string;
  description: string;
  titleId?: string;
}

export function ShowcaseHeading({
  title,
  description,
  titleId,
}: ShowcaseHeadingProps) {
  return (
    <div className="showcase-head">
      <img className="showcase-leaf" src={leafMark} alt="" />
      <div>
        <h2 className="showcase-title" id={titleId}>
          {title}
        </h2>
        <p className="showcase-subtitle">{description}</p>
      </div>
    </div>
  );
}
