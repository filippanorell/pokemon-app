import React, { useEffect, useState } from "react";
import Pokemon from "./Pokemon";

const LIST_URL = "https://pokeapi.co/api/v2/pokemon?limit=151";

export default function PokemonApplication() {
  const [pokemonList, setPokemonList] = useState([]); // [{name, url}, ...]
  const [selected, setSelected] = useState("");
  const [pokemonData, setPokemonData] = useState(null);
  const [loadingList, setLoadingList] = useState(true);
  const [loadingPokemon, setLoadingPokemon] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // fetch the 151 pokemon list on mount
    async function fetchList() {
      try {
        setLoadingList(true);
        const res = await fetch(LIST_URL);
        if (!res.ok) throw new Error("Failed to fetch list");
        const data = await res.json();
        setPokemonList(data.results || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoadingList(false);
      }
    }
    fetchList();
  }, []);

  async function handleFetchPokemon() {
    if (!selected) return;
    setPokemonData(null);
    setError(null);
    setLoadingPokemon(true);
    try {
      // API accepts name or id
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${selected}`);
      if (!res.ok) throw new Error("Pokemon not found");
      const data = await res.json();
      setPokemonData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingPokemon(false);
    }
  }

  return (
    <div className="pokemon-app">
      <h1>Pokemon Application</h1>

      {error && <div className="error">Error: {error}</div>}

      {loadingList ? (
        <div>Loading list...</div>
      ) : (
        <div className="controls">
          <select
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            aria-label="Select a Pokemon"
          >
            <option value="">-- Select a Pokémon --</option>
            {pokemonList.map((p) => (
              <option key={p.name} value={p.name}>
                {p.name}
              </option>
            ))}
          </select>

          <button
            onClick={handleFetchPokemon}
            disabled={!selected || loadingPokemon}
          >
            {loadingPokemon ? "Loading..." : "Fetch Pokémon"}
          </button>
        </div>
      )}

      <div className="result">
        {pokemonData ? (
          <Pokemon data={pokemonData} />
        ) : (
          <div className="hint">
            Select a Pokémon and press the button to view details.
          </div>
        )}
      </div>
    </div>
  );
}
