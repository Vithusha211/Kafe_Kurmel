import React from "react";
import { Image, ImageSourcePropType, Pressable, StyleSheet, Text, View } from "react-native";
import colors from "../../theme/colors";

export type ProductCardData = {
  id: string;
  name: string;
  price: number;
  image: ImageSourcePropType;
  oldPrice?: number;
  rating?: number;
  discount?: string;
};

type Props = {
  product: ProductCardData;
  onPress?: (product: ProductCardData) => void;
  onAdd?: (product: ProductCardData) => void;
  onFavorite?: (product: ProductCardData) => void;
  isFavorite?: boolean;
  currency?: string;
};

export default function ProductCard({ product, onPress, onAdd, onFavorite, isFavorite = false, currency = "€" }: Props) {
  return (
    <Pressable onPress={() => onPress?.(product)} style={styles.card}>
      <View style={styles.photoBox}>
        <Image source={product.image} style={styles.photo} resizeMode="contain" />
        {!!product.discount && <View style={styles.discount}><Text style={styles.discountText}>{product.discount}</Text></View>}
        {onFavorite && (
          <Pressable onPress={() => onFavorite(product)} hitSlop={8} style={styles.favorite}>
            <Text style={[styles.heart, isFavorite && styles.heartActive]}>{isFavorite ? "♥" : "♡"}</Text>
          </Pressable>
        )}
      </View>
      <Text numberOfLines={1} style={styles.name}>{product.name}</Text>
      <View style={styles.priceRow}>
        <View style={styles.priceGroup}>
          <Text style={styles.price}>{currency}{product.price.toFixed(2)}</Text>
          {typeof product.oldPrice === "number" && <Text style={styles.oldPrice}>{currency}{product.oldPrice.toFixed(2)}</Text>}
        </View>
        {typeof product.rating === "number" && <Text style={styles.rating}>★ {product.rating.toFixed(1)}</Text>}
      </View>
      {onAdd && (
        <Pressable onPress={() => onAdd(product)} style={styles.add}>
          <Text style={styles.addText}>+</Text>
        </Pressable>
      )}
    </Pressable>
  );
}
const styles = StyleSheet.create({
  card: { flex: 1, minWidth: 0, borderRadius: 18, backgroundColor: colors.white, padding: 8, borderWidth: 1, borderColor: "#F0F0F0" },
  photoBox: { height: 116, backgroundColor: "#F6F4F3", borderRadius: 14, overflow: "hidden", alignItems: "center", justifyContent: "center" },
  photo: { width: "100%", height: "100%" },
  discount: { position: "absolute", left: 0, top: 0, backgroundColor: colors.orange, borderBottomRightRadius: 12, paddingHorizontal: 7, paddingVertical: 5 },
  discountText: { color: colors.white, fontSize: 9, fontWeight: "600" },
  favorite: { position: "absolute", top: 0, right: 0, width: 34, height: 34, borderBottomLeftRadius: 14, backgroundColor: colors.white, alignItems: "center", justifyContent: "center" },
  heart: { color: colors.textSecondary, fontSize: 21 },
  heartActive: { color: colors.red },
  name: { color: colors.text, fontSize: 12, fontWeight: "600", marginTop: 8 },
  priceRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 5 },
  priceGroup: { flexDirection: "row", alignItems: "center", gap: 5 },
  price: { color: colors.primary, fontSize: 11, fontWeight: "700" },
  oldPrice: { color: colors.textSecondary, fontSize: 9, textDecorationLine: "line-through" },
  rating: { color: colors.orange, fontSize: 10 },
  add: { position: "absolute", right: 8, bottom: 8, width: 24, height: 24, borderRadius: 12, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" },
  addText: { color: colors.white, fontSize: 19, lineHeight: 22 },
});
