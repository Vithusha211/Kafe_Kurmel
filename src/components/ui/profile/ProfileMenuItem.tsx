import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import colors from "../../../theme/colors";

type Props = {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  onPress?: () => void;
  danger?: boolean;
  rightText?: string;
};

export default function ProfileMenuItem({ title, subtitle, icon, onPress, danger = false, rightText = "›" }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.row}>
      <View style={styles.iconBox}>
        {icon ?? <Text style={[styles.defaultIcon, danger && styles.danger]}>•</Text>}
      </View>
      <View style={styles.content}>
        <Text style={[styles.title, danger && styles.danger]}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      <Text style={[styles.arrow, danger && styles.danger]}>{rightText}</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  row: { minHeight: 46, borderRadius: 10, backgroundColor: colors.surface, paddingHorizontal: 12, paddingVertical: 8, flexDirection: "row", alignItems: "center", gap: 10 },
  iconBox: { width: 22, alignItems: "center", justifyContent: "center" },
  defaultIcon: { color: colors.primary, fontSize: 21 },
  content: { flex: 1 },
  title: { color: colors.text, fontSize: 11, fontWeight: "500" },
  subtitle: { color: colors.textSecondary, fontSize: 10, marginTop: 2 },
  arrow: { color: colors.textSecondary, fontSize: 20 },
  danger: { color: colors.red },
});
