import { View, Text, ScrollView } from "react-native";
import { Chip } from "react-native-paper";
import { map } from "lodash";
import { colors } from "../../../styles";
import { styles } from "./ProductFilters.styles";

const SORT_OPTIONS = [
  { key: "recent", label: "Recientes" },
  { key: "priceAsc", label: "Precio: menor a mayor" },
  { key: "priceDesc", label: "Precio: mayor a menor" },
];

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function ProductFilters(props) {
  const { tags, sort, setSort, tag, setTag, onlyOffers, setOnlyOffers, total } =
    props;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Ordenar por</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {map(SORT_OPTIONS, (option) => (
          <Chip
            key={option.key}
            style={[styles.chip, sort === option.key && styles.chipActive]}
            textStyle={sort === option.key ? styles.textActive : styles.text}
            selected={sort === option.key}
            selectedColor={colors.primary}
            showSelectedCheck={false}
            onPress={() => setSort(option.key)}
          >
            {option.label}
          </Chip>
        ))}
      </ScrollView>

      <Text style={styles.label}>Filtrar</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <Chip
          icon="tag-outline"
          style={[styles.chip, onlyOffers && styles.chipActive]}
          textStyle={onlyOffers ? styles.textActive : styles.text}
          selectedColor={colors.primary}
          onPress={() => setOnlyOffers(!onlyOffers)}
        >
          Ofertas
        </Chip>
        <Chip
          style={[styles.chip, !tag && styles.chipActive]}
          textStyle={!tag ? styles.textActive : styles.text}
          onPress={() => setTag(null)}
        >
          Todas
        </Chip>
        {map(tags, (item) => (
          <Chip
            key={item}
            style={[styles.chip, tag === item && styles.chipActive]}
            textStyle={tag === item ? styles.textActive : styles.text}
            onPress={() => setTag(tag === item ? null : item)}
          >
            {capitalize(item)}
          </Chip>
        ))}
      </ScrollView>

      <Text style={styles.total}>
        {total} {total === 1 ? "producto" : "productos"}
      </Text>
    </View>
  );
}
