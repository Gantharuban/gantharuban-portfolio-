export default function HeroCharacter({ className = '', variant = 'full' }) {
  const HERO_IMAGE = '/images/hero-character.png';

  return (
    <div className={`character-visual ${className} variant-${variant}`}>
      {/* Deep Charcoal Atmosphere with Only Subtle Restrained Crimson Contour Rim */}
      <div className="portrait-env-backdrop" aria-hidden="true">
        <div className="portrait-crimson-rim" />
      </div>

      {/* Seamless Natural Portrait (No Yellow/White Spotlight, No Box, No Corner Brackets) */}
      <div className="portrait-reveal-container">
        <img
          src={HERO_IMAGE}
          alt="Gantharuban S"
          className="character-portrait-img campaign-crop"
          loading="eager"
        />
      </div>

      {/* Deep Obsidian Falloff Blending Edges Into #100e0d */}
      <div className="portrait-overlay" aria-hidden="true" />
    </div>
  );
}
