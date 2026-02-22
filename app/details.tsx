import { Stack } from "expo-router";
import { useLocalSearchParams } from 'expo-router/build/hooks';
import React, { useEffect, useState } from 'react';
import { FlatList, Image, ScrollView, StyleSheet, Text, View } from 'react-native';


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





const Details = () => {
  const [pokemonData, setPokemonData] = useState<any>({});
  const params = useLocalSearchParams();
  console.log(params.name);

  async function fetchPokemonData(name: string) {
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
      const data = await response.json();
      // console.log(JSON.stringify(data, null, 2));

      setPokemonData(data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    // fetch data of particular pokemon
    if(params?.name) {
      const name = Array.isArray(params.name) ? params.name[0] : params.name;
      fetchPokemonData(name);
    }
  }, [params.name]);


  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor:
            pokemonData.types && pokemonData.types[0]
              ? colorByType[
                  String(pokemonData?.types?.[0].type.name) as keyof typeof colorByType
                ] + "80"
              : "#fff"
      }}
    >
      <Stack.Screen
        options={{
          title: params.name as string
        }}
      />


      <ScrollView
        contentContainerStyle={{
          gap: 16,
          padding: 16,
          justifyContent: "center",
          alignItems: "center", 
        }}
      >
        {/* Showing Image */}
        {pokemonData.sprites && (
          <View style={{display: "flex", flexDirection: "row"}}>
            <Image
              source={{ uri: pokemonData.sprites.front_default }}
              style={{ width: 120, height: 120 }}
            />
            <Image
              source={{ uri: pokemonData.sprites.back_default }}
              style={{ width: 120, height: 120 }}
            />
          </View>
        )}

        {/* Showing Abilities */}
        <Text 
          style={{
            fontWeight: 'bold', 
            fontSize: 18,
            fontStyle:"italic",
            backgroundColor: "#1a1a1a",
            color: "#fff",
            padding: 20,
            borderRadius: 20
          }}
        >
          Abilities:
        </Text>

        {pokemonData.abilities && 
          pokemonData.abilities.map((item: any, idx: number) => (
            <Text 
              key={idx} 
              style={{
                fontSize: 18
                
              }}
            >
              {item.ability.name}
            </Text>
          ))
        }

        {/* Showing Moves */}
        <Text 
          style={{ 
            fontWeight: 'bold', 
            fontSize: 18,
            fontStyle:"italic",
            backgroundColor: "#1a1a1a",
            color: "#fff",
            padding: 20,
            borderRadius: 20
          }}
        >
          Moves:
        </Text>

        {pokemonData.moves && (
          <View 
            style={{ 
              width: "100%", 
              flexDirection: "row", 
              flexWrap: "wrap" 
            }}
          >
            {pokemonData.moves.slice(0, 10).map((item: any, idx: number) => (
              <View
                key={item.move.name + idx}
                style={{
                  width: "50%",          // 👈 2 columns (same as numColumns={2})
                  padding: 4,
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    fontSize: 18,
                    padding: 8,
                    borderRadius: 8,
                    textAlign: "center",
                  }}
                >
                  {item.move.name}
                </Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </ScrollView>
  )
}

export default Details

const styles = StyleSheet.create({})