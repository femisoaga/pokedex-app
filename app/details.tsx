import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { formatPokemonLabel, getPokemonTypeColors } from "@/constants/pokemon";

interface PokemonDetails {
  abilities: {
    ability: {
      name: string;
    };
  }[];
  base_experience: number;
  height: number;
  id: number;
  name: string;
  sprites: {
    front_default: string | null;
    other?: {
      "official-artwork"?: {
        front_default: string | null;
      };
    };
  };
  stats: {
    base_stat: number;
    stat: {
      name: string;
    };
  }[];
  types: {
    type: {
      name: string;
    };
  }[];
  weight: number;
}

export default function Index() {
  const [pokemonDetails, setPokemonDetails] = useState<PokemonDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const params = useLocalSearchParams();
  const pokemonName =
    typeof params.name === "string" ? params.name : params.name?.[0] ?? "";

  useEffect(() => {
    if (!pokemonName) {
      return;
    }

    fetchPokemonByName(pokemonName);
  }, [pokemonName]);

  async function fetchPokemonByName(name: string | string[]) {
    try {
      setIsLoading(true);

      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
      const details = await res.json();

      setPokemonDetails(details);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }

  const primaryType = pokemonDetails?.types[0]?.type.name;
  const typeColors = getPokemonTypeColors(primaryType);
  const artwork =
    pokemonDetails?.sprites.other?.["official-artwork"]?.front_default ??
    pokemonDetails?.sprites.front_default;

  return (
    <>
      <Stack.Screen options={{ title: formatPokemonLabel(pokemonName) }} />
      <ScrollView
        contentContainerStyle={styles.content}
        style={styles.screen}
      >
        {isLoading ? (
          <View style={styles.loadingState}>
            <ActivityIndicator size="large" color={typeColors.border} />
          </View>
        ) : pokemonDetails ? (
          <>
            <View
              style={[
                styles.heroCard,
                {
                  backgroundColor: typeColors.background,
                  borderColor: typeColors.border,
                },
              ]}
            >
              <View
                style={[
                  styles.heroOrb,
                  {
                    backgroundColor: typeColors.badge,
                  },
                ]}
              />
              <Text style={[styles.dexNumber, { color: typeColors.text }]}>
                #{String(pokemonDetails.id).padStart(3, "0")}
              </Text>
              {artwork ? (
                <Image source={{ uri: artwork }} style={styles.heroImage} />
              ) : null}
              <Text style={styles.heroName}>
                {formatPokemonLabel(pokemonDetails.name)}
              </Text>
              <View style={styles.typesRow}>
                {pokemonDetails.types.map(({ type }) => {
                  const chipColors = getPokemonTypeColors(type.name);

                  return (
                    <Text
                      key={type.name}
                      style={[
                        styles.typeChip,
                        {
                          backgroundColor: chipColors.badge,
                          color: chipColors.text,
                        },
                      ]}
                    >
                      {formatPokemonLabel(type.name)}
                    </Text>
                  );
                })}
              </View>
            </View>

            <View style={styles.factsRow}>
              <View style={styles.factCard}>
                <Text style={styles.factLabel}>Height</Text>
                <Text style={styles.factValue}>
                  {(pokemonDetails.height / 10).toFixed(1)} m
                </Text>
              </View>
              <View style={styles.factCard}>
                <Text style={styles.factLabel}>Weight</Text>
                <Text style={styles.factValue}>
                  {(pokemonDetails.weight / 10).toFixed(1)} kg
                </Text>
              </View>
              <View style={styles.factCard}>
                <Text style={styles.factLabel}>Base XP</Text>
                <Text style={styles.factValue}>{pokemonDetails.base_experience}</Text>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Abilities</Text>
              <View style={styles.pillRow}>
                {pokemonDetails.abilities.map(({ ability }) => (
                  <Text key={ability.name} style={styles.abilityPill}>
                    {formatPokemonLabel(ability.name)}
                  </Text>
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Base Stats</Text>
              <View style={styles.statsList}>
                {pokemonDetails.stats.map(({ base_stat, stat }) => (
                  <View key={stat.name} style={styles.statItem}>
                    <View style={styles.statHeader}>
                      <Text style={styles.statName}>
                        {formatPokemonLabel(stat.name)}
                      </Text>
                      <Text style={[styles.statValue, { color: typeColors.text }]}>
                        {base_stat}
                      </Text>
                    </View>
                    <View style={styles.statTrack}>
                      <View
                        style={[
                          styles.statFill,
                          {
                            backgroundColor: typeColors.border,
                            width: `${Math.min((base_stat / 150) * 100, 100)}%`,
                          },
                        ]}
                      />
                    </View>
                  </View>
                ))}
              </View>
            </View>
          </>
        ) : (
          <View style={styles.loadingState}>
            <Text style={styles.emptyText}>Could not load this Pokemon.</Text>
          </View>
        )}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: "#FCFCFD",
  },
  content: {
    gap: 20,
    padding: 20,
  },
  loadingState: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 360,
  },
  heroCard: {
    alignItems: "center",
    borderRadius: 32,
    borderWidth: 2,
    overflow: "hidden",
    paddingBottom: 24,
    paddingHorizontal: 20,
    paddingTop: 18,
    position: "relative",
  },
  heroOrb: {
    borderRadius: 999,
    height: 260,
    opacity: 0.6,
    position: "absolute",
    top: -60,
    width: 260,
  },
  dexNumber: {
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
  heroImage: {
    height: 220,
    marginTop: 8,
    width: 220,
  },
  heroName: {
    color: "#18181B",
    fontSize: 34,
    fontWeight: "800",
    textAlign: "center",
  },
  typesRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    justifyContent: "center",
    marginTop: 12,
  },
  typeChip: {
    borderRadius: 999,
    fontSize: 14,
    fontWeight: "700",
    overflow: "hidden",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  factsRow: {
    flexDirection: "row",
    gap: 12,
  },
  factCard: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E4E4E7",
    borderRadius: 20,
    borderWidth: 1,
    flex: 1,
    padding: 14,
  },
  factLabel: {
    color: "#71717A",
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  factValue: {
    color: "#18181B",
    fontSize: 18,
    fontWeight: "800",
    marginTop: 8,
  },
  section: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E4E4E7",
    borderRadius: 24,
    borderWidth: 1,
    padding: 18,
  },
  sectionTitle: {
    color: "#18181B",
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 14,
  },
  pillRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  abilityPill: {
    backgroundColor: "#F4F4F5",
    borderRadius: 999,
    color: "#27272A",
    fontSize: 14,
    fontWeight: "700",
    overflow: "hidden",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  statsList: {
    gap: 14,
  },
  statItem: {
    gap: 8,
  },
  statHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  statName: {
    color: "#3F3F46",
    fontSize: 15,
    fontWeight: "600",
  },
  statValue: {
    fontSize: 18,
    fontWeight: "800",
  },
  statTrack: {
    backgroundColor: "#E4E4E7",
    borderRadius: 999,
    height: 10,
    overflow: "hidden",
  },
  statFill: {
    borderRadius: 999,
    height: "100%",
  },
  emptyText: {
    color: "#52525B",
    fontSize: 16,
    fontWeight: "600",
  },
});
