import { ABOUT_SUPPLY_CHAIN_IMAGE } from "../data/aboutAssets";

export function AboutVisual() {
  return (
    <figure className="about__figure">
      <img
        className="about__photo"
        src={ABOUT_SUPPLY_CHAIN_IMAGE}
        alt="Supply chain and global metals trade illustration"
        width={612}
        height={612}
        loading="lazy"
        decoding="async"
      />
    </figure>
  );
}