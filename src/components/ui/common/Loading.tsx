import React from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import colors from "../../../theme/colors";

type Props = { message?: string; fullScreen?: boolean };

export default function Loading({ message = "Please wait...", fullScreen = false }: Props) {
  return (
    <View style={[styles.container, fullScreen && styles.full]}>
      <ActivityIndicator size="large" color={colors.primary} />
      {!!message && <Text style={styles.message}>{message}</Text>}
    </View>
  );
}
const styles = StyleSheet.create({
  container: { alignItems: "center", justifyContent: "center", padding: 24, gap: 10 },
  full: { flex: 1, backgroundColor: colors.background },
  message: { color: colors.textSecondary, fontSize: 12 },
});
