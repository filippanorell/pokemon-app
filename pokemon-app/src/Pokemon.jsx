import React from "react";

export default function Pokemon({ data }) {
  if (!data) return null;

  const { name, sprites, types, weight, height } = data;
  // choose best available image
  const image =
    sprites?.other?.["official-artwork"]?.front_default ||
    sprites?.front_default ||
    "";

  return (
    <div className="pokemon-card">
      <h2 className="pokemon-name">{name}</h2>
      {image ? (
        <img className="pokemon-image" src={image} alt={name} />
      ) : (
        <div className="no-image">No image</div>
      )}

      <p>
        <strong>Types:</strong> {types.map((t) => t.type.name).join(", ")}
      </p>
      <p>
        <strong>Weight:</strong> {weight}
      </p>
      <p>
        <strong>Height:</strong> {height}
      </p>
    </div>
  );
}
