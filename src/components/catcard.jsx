export default function CatCard({ name, image, price }) {
  return (
    <div className="cat-card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>Pris: {price} kr</p>
    </div>
  );
}
