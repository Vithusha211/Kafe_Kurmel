import React from "react";
import { Pressable, StyleSheet, Text, View, ViewStyle } from "react-native";
import colors from "../../theme/colors";

type Props = {
  title: string;
  onBack?: () => void;
  rightElement?: React.ReactNode;
  backgroundColor?: string;
  titleColor?: string;
  style?: ViewStyle;
};

export default function AppHeader({
  title,
  onBack,
  rightElement,
  backgroundColor = colors.primary,
  titleColor = colors.white,
  style,
}: Props) {
  return (
    <View style={[styles.header, { backgroundColor }, style]}>
      <View style={styles.side}>
        {onBack ? (
          <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={onBack} hitSlop={12} style={styles.backButton}>
            <Text style={styles.backArrow}>‹</Text>
          </Pressable>
        ) : null}
      </View>
      <Text numberOfLines={1} style={[styles.title, { color: titleColor }]}>{title}</Text>
      <View style={[styles.side, styles.right]}>{rightElement}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: 76,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  side: { width: 38, alignItems: "flex-start", justifyContent: "center" },
  right: { alignItems: "flex-end" },
  backButton: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.22)",
    alignItems: "center", justifyContent: "center",
  },
  backArrow: { color: colors.white, fontSize: 31, lineHeight: 34, marginTop: -4 },
  title: { flex: 1, textAlign: "center", fontSize: 17, fontWeight: "500" },
});
