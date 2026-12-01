import React from "react";
import { StyleSheet, Text, View } from "react-native";
import colors from "../../../theme/colors";
import CustomButton from "./CustomButton";

type Props = { title: string; description?: string; icon?: React.ReactNode; actionTitle?: string; onAction?: () => void };

export default function EmptyState({ title, description, icon, actionTitle, onAction }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.illustration}>{icon ?? <Text style={styles.cup}>☕</Text>}</View>
      <Text style={styles.title}>{title}</Text>
      {!!description && <Text style={styles.description}>{description}</Text>}
      {!!actionTitle && !!onAction && <CustomButton title={actionTitle} onPress={onAction} fullWidth={false} style={styles.action} />}
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, minHeight: 230, alignItems: "center", justifyContent: "center", padding: 26 },
  illustration: { width: 112, height: 112, alignItems: "center", justifyContent: "center", marginBottom: 14 },
  cup: { color: "#D9DEDE", fontSize: 58 },
  title: { color: colors.text, fontSize: 14, fontWeight: "600", textAlign: "center" },
  description: { color: colors.textSecondary, fontSize: 11, lineHeight: 16, textAlign: "center", marginTop: 7, maxWidth: 230 },
  action: { marginTop: 18 },
});
