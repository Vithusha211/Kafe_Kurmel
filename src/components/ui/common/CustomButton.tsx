import React from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, ViewStyle, TextStyle } from "react-native";
import colors from "../../../theme/colors";

type Props = {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "outline" | "danger";
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
};

export default function CustomButton({
  title, onPress, variant = "primary", loading = false, disabled = false,
  fullWidth = true, style, textStyle,
}: Props) {
  const outlined = variant === "outline";
  const bg = variant === "primary" ? colors.primary :
    variant === "secondary" ? colors.primarySoft :
    variant === "danger" ? colors.red : colors.white;
  const fg = variant === "secondary" || outlined ? colors.primary : colors.white;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: bg, borderColor: outlined ? colors.primary : bg, borderWidth: outlined ? 1 : 0 },
        fullWidth && styles.fullWidth,
        (disabled || loading) && styles.disabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}
    >
      {loading ? <ActivityIndicator color={fg} /> : <Text style={[styles.text, { color: fg }, textStyle]}>{title}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { minHeight: 50, borderRadius: 28, paddingHorizontal: 22, alignItems: "center", justifyContent: "center" },
  fullWidth: { width: "100%" },
  text: { fontSize: 14, fontWeight: "600" },
  disabled: { opacity: 0.48 },
  pressed: { opacity: 0.82 },
});
