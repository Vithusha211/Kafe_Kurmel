import React from "react";
import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";
import colors from "../../../theme/colors";

type Props = TextInputProps & {
  label?: string;
  error?: string;
  leftElement?: React.ReactNode;
  rightElement?: React.ReactNode;
};

export default function CustomInput({ label, error, leftElement, rightElement, style, ...props }: Props) {
  return (
    <View style={styles.wrapper}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={[styles.shell, error && styles.errorShell]}>
        {leftElement}
        <TextInput
          placeholderTextColor={colors.placeholder}
          style={[styles.input, style]}
          {...props}
        />
        {rightElement}
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { width: "100%", gap: 8 },
  label: { color: colors.text, fontSize: 14, fontWeight: "500" },
  shell: { minHeight: 50, borderRadius: 18, backgroundColor: colors.surface, paddingHorizontal: 18, flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "transparent" },
  errorShell: { borderColor: colors.red },
  input: { flex: 1, color: colors.text, fontSize: 13, paddingVertical: 10 },
  errorText: { color: colors.red, fontSize: 11 },
});
