import React from "react";
import { Image, ImageSourcePropType, Pressable, StyleSheet, ViewStyle } from "react-native";
import colors from "../../../theme/colors";

type Props = {
  image: ImageSourcePropType;
  onPress?: () => void;
  style?: ViewStyle;
};

export default function PromotionBanner({ image, onPress, style }: Props) {
  return (
    <Pressable onPress={onPress} style={[styles.container, style]}>
      <Image source={image} resizeMode="cover" style={styles.image} />
    </Pressable>
  );
}
const styles = StyleSheet.create({
  container: { width: "100%", height: 168, borderRadius: 24, overflow: "hidden", backgroundColor: colors.surface },
  image: { width: "100%", height: "100%" },
});
