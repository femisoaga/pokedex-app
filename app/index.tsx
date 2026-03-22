import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { formatPokemonLabel, getPokemonTypeColors } from "@/constants/pokemon";

interface Pokemon {
  name: string;
  image: string;
  imageBack: string;
  types: PokemonType[];
}
interface PokemonType {
  type: {
    name: string;
    url: string;
  };
}

export default function Index() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);

  useEffect(() => {
    fetchPokemons();
  }, []);

  async function fetchPokemons() {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon/?limit=10",
      );
      const data = await response.json();

      const detailedPokemons = await Promise.all(
        data.results.map(async (pokemon: any) => {
          const res = await fetch(pokemon.url);
          const details = await res.json();
          return {
            name: pokemon.name,
            image: details.sprites.front_default,
            imageBack: details.sprites.back_default,
            types: details.types,
          };
        }),
      );

      setPokemons(detailedPokemons);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.content} style={styles.screen}>
      {pokemons.map((pokemon) => {
        const primaryType = pokemon.types[0]?.type.name;
        const typeColors = getPokemonTypeColors(primaryType);

        return (
          <View
            key={pokemon.name}
            style={[
              styles.cardWrapper,
              {
                backgroundColor: typeColors.badge,
                borderColor: typeColors.border,
                shadowColor: typeColors.border,
              },
            ]}
          >
            <Link
              asChild
              href={{ pathname: "/details", params: { name: pokemon.name } }}
            >
              <Pressable
                style={({ pressed }) => [
                  styles.card,
                  {
                    backgroundColor: typeColors.background,
                    borderColor: typeColors.border,
                  },
                  pressed && styles.cardPressed,
                ]}
              >
                <View style={styles.cardContent}>
                  <Text style={styles.name}>{formatPokemonLabel(pokemon.name)}</Text>
                  <Text
                    style={[
                      styles.type,
                      {
                        backgroundColor: typeColors.badge,
                        color: typeColors.text,
                      },
                    ]}
                  >
                    {formatPokemonLabel(primaryType)}
                  </Text>

                  <View style={styles.imageRow}>
                    <Image source={{ uri: pokemon.image }} style={styles.image} />
                    <Image
                      source={{ uri: pokemon.imageBack }}
                      style={styles.image}
                    />
                  </View>
                </View>
              </Pressable>
            </Link>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: "#FCFCFD",
  },
  content: {
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  cardWrapper: {
    alignSelf: "center",
    borderRadius: 28,
    borderWidth: 1.5,
    elevation: 6,
    marginBottom: 22,
    maxWidth: 420,
    padding: 4,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.16,
    shadowRadius: 18,
    width: "100%",
  },
  card: {
    borderRadius: 24,
    borderWidth: 3,
    padding: 18,
    width: "100%",
  },
  cardPressed: {
    opacity: 0.96,
    transform: [{ scale: 0.99 }],
  },
  cardContent: {
    alignItems: "center",
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
  },
  type: {
    alignSelf: "center",
    borderRadius: 999,
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 8,
    overflow: "hidden",
    paddingHorizontal: 14,
    paddingVertical: 6,
    textAlign: "center",
    textTransform: "capitalize",
  },
  imageRow: {
    flexDirection: "row",
    gap: 8,
    justifyContent: "center",
    marginTop: 12,
    width: "100%",
  },
  image: {
    height: 140,
    width: 140,
  },
});
