import React from "react";
import { Image, ImageSourcePropType, Pressable, StyleSheet, Text, View } from "react-native";
import colors from "../../../theme/colors";

type Props = {
  name: string;
  price: number;
  image: ImageSourcePropType;
  discount?: string;
  favorite?: boolean;
  onPress?: () => void;
  onFavoritePress?: () => void;
  onAddPress?: () => void;
};

export default function FeaturedCoffeeCard({ name, price, image, discount, favorite = false, onPress, onFavoritePress, onAddPress }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.imageBox}>
        <Image source={image} resizeMode="contain" style={styles.image} />
        {discount ? <View style={styles.discount}><Text style={styles.discountText}>{discount}</Text></View> : null}
        <Pressable onPress={onFavoritePress} style={[styles.heartBox, favorite && styles.heartActive]}>
          <Text style={[styles.heart, favorite && styles.heartWhite]}>{favorite ? "♥" : "♡"}</Text>
        </Pressable>
      </View>
      <Text numberOfLines={1} style={styles.name}>{name}</Text>
      <View style={styles.footer}>
        <Text style={styles.price}>€{price.toFixed(2)}</Text>
        {onAddPress ? <Pressable onPress={onAddPress} style={styles.add}><Text style={styles.addText}>+</Text></Pressable> : null}
      </View>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  card: { width: 170, padding: 8, borderRadius: 18, backgroundColor: colors.white, borderWidth: 1, borderColor: "#F0F0F0" },
  imageBox: { height: 138, borderRadius: 15, backgroundColor: "#F6F4F3", overflow: "hidden", alignItems: "center", justifyContent: "center" },
  image: { width: "100%", height: "100%" },
  discount: { position: "absolute", top: 0, left: 0, backgroundColor: colors.orange, paddingHorizontal: 7, paddingVertical: 5, borderBottomRightRadius: 11 },
  discountText: { color: colors.white, fontSize: 9, fontWeight: "600" },
  heartBox: { position: "absolute", right: 0, top: 0, width: 38, height: 38, borderBottomLeftRadius: 15, backgroundColor: colors.white, alignItems: "center", justifyContent: "center" },
  heartActive: { backgroundColor: colors.red },
  heart: { color: colors.textSecondary, fontSize: 23 },
  heartWhite: { color: colors.white },
  name: { color: colors.text, fontSize: 12, fontWeight: "600", marginTop: 8 },
  footer: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 7 },
  price: { color: colors.primary, fontSize: 12, fontWeight: "700" },
  add: { width: 25, height: 25, borderRadius: 13, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" },
  addText: { color: colors.white, fontSize: 20, lineHeight: 23 },
});
