export default function SpaceScene() {
  return (
    <div className="space-scene" aria-hidden="true">
      <div className="star-layer stars-one" />
      <div className="star-layer stars-two" />
      <div className="nebula nebula-one" />
      <div className="nebula nebula-two" />
      <div className="planet planet-large"><span /></div>
      <div className="planet planet-small" />
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="earth-horizon" />
    </div>
  );
}