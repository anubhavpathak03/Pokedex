import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Text, View, ScrollView, Image, StyleSheet, Pressable } from "react-native";

interface Pokemon {
  name: string,
  image: string,
  imageBackup: string,
  types: PokemonTypes[]
}

interface PokemonTypes {
  type: {
    name: string,
    url: string,
  }
}


const colorByType = {
  grass: "#78C850",     // green
  fire: "#F08030",      // orange
  water: "#6890F0",     // blue
  bug: "#A8B820",       // olive green
  normal: "#A8A878",    // gray-beige
  poison: "#A040A0",    // purple
  electric: "#F8D030",  // yellow
  ground: "#E0C068",    // sand
  fairy: "#EE99AC",     // pink
  fighting: "#C03028",  // red
  psychic: "#F85888",   // magenta
  rock: "#B8A038",      // rock brown
  ghost: "#705898",     // dark purple
  ice: "#98D8D8",       // ice blue
  dragon: "#7038F8",    // violet
  dark: "#705848",      // dark brown
  steel: "#B8B8D0",     // steel gray
  flying: "#A890F0",    // lavender
}




export default function Index() {
  const [pokemonData, setPokemonData] = useState<Pokemon[]>([]);

  // console.log(JSON.stringify(pokemonData[0], null, 2));


  async function fetchPokemonData() {
    try {
      const response = await fetch("https://pokeapi.co/api/v2/pokemon/?limit=30");
      const data = await response.json();

      const detailedOfPokemon = await Promise.all(
        data.results.map(async function(pokemon: any) {
          const res = await fetch(pokemon.url);
          const details = await res.json();
          return {
            name: pokemon.name,
            image: details.sprites.front_default,
            imageBackup: details.sprites.back_default, 
            types: details.types
          }
        })
      )
      // console.log(detailedOfPokemon);
      setPokemonData(detailedOfPokemon);
    } catch (error) {
      throw new Error(`Error while fetching: ${error}`);
    }
  }

  // a hook which runs when component is mount
  useEffect(() => {
    // fetch pokemon\
    fetchPokemonData();
  }, [])



  return (
    <ScrollView
      contentContainerStyle={{
        gap: 16,
        padding: 16,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#e0deb1"
      }}
    >
      {pokemonData.map((pokemon) => (
        <Link 
          key={pokemon.name} 
          href={{
            pathname: "/details", 
            params: {name: pokemon.name}
          }}
        >
          <View  
            style={[
              styles.container, 
              {
                // @ts-ignore
                backgroundColor: colorByType[pokemon.types[0].type.name] + 80
              }
            ]}
          >
            <Text style={styles.pokemonName}>{pokemon.name}</Text>
            <Text style={styles.pokemonType}>{pokemon.types[0].type.name}</Text>
            <View style={styles.images}>
              <Image 
                source={{uri: pokemon.image}}
                style={{width: 150, height: 150}}
              />
              <View style={styles.line}></View>
              <Image 
                source={{uri: pokemon.imageBackup}}
                style={{width: 150, height: 150}}
              />
            </View>
          </View>
        </Link>
      ))}
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  images: {
    flexDirection: "row",
  },
  line: {
    position: "absolute",
    top: "10%",              
    left: "70%",             
    transform: "translateX(-60%)",
    width: 2,
    height: "80%",           
    borderLeftWidth: 2,
    borderStyle: "dashed",   
    borderColor: "#1a1a1a",
  },
  pokemonName: {
    fontSize: 25,
    fontWeight: "bold",
    textTransform: "uppercase"
  },
  pokemonType: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#535353"
  }
})

