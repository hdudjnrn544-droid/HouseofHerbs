export default function BrutalistButton({
  children,
  secondLine,
  className = "",
  type = "button",
  ...props
}) {
  return (
    <button className={`brutalist-button ${className}`.trim()} type={type} {...props}>
      <span className="button-text">
        <span>{children}</span>
        <span>{secondLine}</span>
      </span>
    </button>
  );
}
