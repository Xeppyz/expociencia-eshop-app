import { useState, useMemo } from "react";
import { View, Text } from "react-native";
import { map, uniq, flatMap } from "lodash";
import { fn } from "../../../utils";
import { EmptyState } from "../EmptyState";
import { ProductFilters } from "../ProductFilters";
import { Product } from "./Product";
import { styles } from "./GridProducts.styles";

function splitTags(tags) {
  return (tags || "")
    .split(",")
    .map((tag) => tag.trim().toLowerCase())
    .filter(Boolean);
}

function finalPrice(attributes) {
  return Number(fn.calcPrice(attributes.price, attributes.discount));
}

export function GridProducts(props) {
  const { title, products, filterable = false } = props;
  const [sort, setSort] = useState("recent");
  const [tag, setTag] = useState(null);
  const [onlyOffers, setOnlyOffers] = useState(false);

  const tags = useMemo(
    () => uniq(flatMap(products, (item) => splitTags(item.attributes.tags))),
    [products]
  );

  const visibleProducts = useMemo(() => {
    let list = [...(products || [])];

    if (tag) {
      list = list.filter((item) => splitTags(item.attributes.tags).includes(tag));
    }
    if (onlyOffers) {
      list = list.filter((item) => item.attributes.discount > 0);
    }
    if (sort === "priceAsc") {
      list.sort((a, b) => finalPrice(a.attributes) - finalPrice(b.attributes));
    }
    if (sort === "priceDesc") {
      list.sort((a, b) => finalPrice(b.attributes) - finalPrice(a.attributes));
    }
    return list;
  }, [products, sort, tag, onlyOffers]);

  const hasFilters = tag || onlyOffers || sort !== "recent";

  const clearFilters = () => {
    setSort("recent");
    setTag(null);
    setOnlyOffers(false);
  };

  return (
    <View style={styles.container}>
      {title && <Text style={styles.title}>{title}</Text>}

      {filterable && (
        <ProductFilters
          tags={tags}
          sort={sort}
          setSort={setSort}
          tag={tag}
          setTag={setTag}
          onlyOffers={onlyOffers}
          setOnlyOffers={setOnlyOffers}
          total={visibleProducts.length}
        />
      )}

      {visibleProducts.length === 0 && hasFilters ? (
        <EmptyState
          icon="filter-off-outline"
          title="Sin resultados"
          text="No hay productos con los filtros elegidos."
          actionLabel="Quitar filtros"
          onAction={clearFilters}
        />
      ) : (
        <View style={styles.gridContainer}>
          {map(visibleProducts, (item) => {
            const product = { ...item.attributes, id: item.id };

            return <Product key={product.id} product={product} />;
          })}
        </View>
      )}
    </View>
  );
}
