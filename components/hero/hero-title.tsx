export function HeroTitle() {
  return (
    <div className="hero-title-layers">
      <h1 className="hero-heading" id="hero-title" data-text-reveal="replay">
        <span className="hero-name" aria-hidden="true">
          {[..."CHERIAN"].map((letter, i) => <span className="hero-letter" key={i}>{letter}</span>)}
        </span>
        <span className="sr-only">Cherian Biju</span>
      </h1>
    </div>
  );
}
