import React from "react";
import { Image, ImageSourcePropType, Pressable, StyleSheet, Text } from "react-native";
import colors from "../../../theme/colors";

type Props = { title: string; image: ImageSourcePropType; onPress?: () => void; selected?: boolean };

export default function CategoryItem({ title, image, onPress, selected = false }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.container}>
      <Image source={image} resizeMode="cover" style={[styles.image, selected && styles.selected]} />
      <Text numberOfLines={2} style={[styles.title, selected && styles.selectedTitle]}>{title}</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  container: { width: 112, alignItems: "center", gap: 7 },
  image: { width: 112, height: 112, borderRadius: 22, backgroundColor: colors.surface },
  selected: { borderWidth: 2, borderColor: colors.primary },
  title: { color: colors.text, fontSize: 13, lineHeight: 17, textAlign: "center", fontWeight: "500", minHeight: 34 },
  selectedTitle: { color: colors.primary, fontWeight: "700" },
});
