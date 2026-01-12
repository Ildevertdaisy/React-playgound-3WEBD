
function PokeCard({ name, imageUrl }) {
  return (
    <div className="card">
      <img src={imageUrl} />
      <h2>{name}</h2>
    </div>
  );
}

export default PokeCard;