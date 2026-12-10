// The belt loop from the logo: a bar with rounded loop ends that the photos hang from.
export default function HangBar() {
  return (
    <div className="hang__bar" aria-hidden="true">
      <svg viewBox="0 0 1000 22" preserveAspectRatio="none">
        <path d="M30 11 H970 a9 9 0 1 0 0.1 0 M30 11 a9 9 0 1 1 -0.1 0" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
