export const colorByType: Record<
  string,
  {
    background: string;
    border: string;
    badge: string;
    text: string;
  }
> = {
  grass: {
    background: "#E8F8EC",
    border: "#78C850",
    badge: "#CFEFD8",
    text: "#2F6B2F",
  },
  fire: {
    background: "#FFF0E8",
    border: "#F08030",
    badge: "#FFD8C2",
    text: "#9C4200",
  },
  water: {
    background: "#EAF4FF",
    border: "#6890F0",
    badge: "#D4E6FF",
    text: "#1D4FA3",
  },
  bug: {
    background: "#F1F8E6",
    border: "#A8B820",
    badge: "#E0EEB8",
    text: "#5E6E12",
  },
  electric: {
    background: "#FFF9E3",
    border: "#F8D030",
    badge: "#FFEFAD",
    text: "#8C6A00",
  },
  poison: {
    background: "#F7EDFB",
    border: "#A040A0",
    badge: "#E9D3F4",
    text: "#6D2B6D",
  },
  normal: {
    background: "#F5F5F0",
    border: "#A8A878",
    badge: "#E7E7D8",
    text: "#5F5F3D",
  },
  flying: {
    background: "#F1F3FF",
    border: "#A890F0",
    badge: "#E0D9FF",
    text: "#5A49A3",
  },
  ground: {
    background: "#FBF4E8",
    border: "#E0C068",
    badge: "#F3E2BF",
    text: "#8C6A1D",
  },
  fairy: {
    background: "#FFF0F7",
    border: "#EE99AC",
    badge: "#FFD7E8",
    text: "#A34D66",
  },
  fighting: {
    background: "#FDECEC",
    border: "#C03028",
    badge: "#F7D0CE",
    text: "#7A1D18",
  },
  psychic: {
    background: "#FFF0F7",
    border: "#F85888",
    badge: "#FFD6E5",
    text: "#A32457",
  },
  rock: {
    background: "#F8F5E8",
    border: "#B8A038",
    badge: "#EBDDAB",
    text: "#74631E",
  },
  ice: {
    background: "#ECFCFC",
    border: "#98D8D8",
    badge: "#D4F2F2",
    text: "#2E7A7A",
  },
  dragon: {
    background: "#EEEDFF",
    border: "#7038F8",
    badge: "#DCD6FF",
    text: "#4320A6",
  },
  ghost: {
    background: "#F0EDF8",
    border: "#705898",
    badge: "#DED7EE",
    text: "#48356A",
  },
  dark: {
    background: "#EEEAE8",
    border: "#705848",
    badge: "#DDD3CE",
    text: "#43342B",
  },
  steel: {
    background: "#F1F4F5",
    border: "#B8B8D0",
    badge: "#DEE3E6",
    text: "#5B6570",
  },
};

export const defaultTypeColors = {
  background: "#F4F4F5",
  border: "#D4D4D8",
  badge: "#EAEAEA",
  text: "#3F3F46",
};

export function getPokemonTypeColors(typeName?: string) {
  if (!typeName) {
    return defaultTypeColors;
  }

  return colorByType[typeName] ?? defaultTypeColors;
}

export function formatPokemonLabel(value?: string) {
  if (!value) {
    return "";
  }

  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
