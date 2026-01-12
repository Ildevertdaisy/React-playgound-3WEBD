import { useState, useEffect} from 'react'
import './App.css'
import PokeCard from './PokeCard';


function App() {

  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
      fetch("https://tyradex.vercel.app/api/v1/pokemon")
      .then((response) => response.json())
      .then(data => setPokemons(data))
      .catch((error) => {
         console.log(error)
      });

  }, []);

  return (
    <>
      <main>
        {pokemons.slice(0, 10).map((pokemon) => 
            <PokeCard
              name={pokemon.name.fr}
              imageUrl={pokemon.sprites.regular}
            />
        )}

      </main>
    </>
  );
}

export default App
