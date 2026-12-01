import React from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import colors from "../../../theme/colors";

type Props = {
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  onSubmitEditing?: () => void;
  compact?: boolean;
};

export default function SearchBar({ value, onChangeText, placeholder = "Search", onSubmitEditing, compact = false }: Props) {
  return (
    <View style={[styles.container, compact && styles.compact]}>
      <Text style={styles.searchIcon}>⌕</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.placeholder}
        returnKeyType="search"
        onSubmitEditing={onSubmitEditing}
        style={styles.input}
      />
      {value.length > 0 && (
        <Pressable onPress={() => onChangeText("")} hitSlop={8}>
          <Text style={styles.clear}>×</Text>
        </Pressable>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: { height: 56, width: "100%", borderRadius: 28, backgroundColor: colors.white, paddingHorizontal: 20, flexDirection: "row", alignItems: "center", gap: 10 },
  compact: { height: 42, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 14 },
  searchIcon: { color: colors.textSecondary, fontSize: 28, lineHeight: 32 },
  input: { flex: 1, color: colors.text, fontSize: 15, paddingVertical: 0 },
  clear: { color: colors.textSecondary, fontSize: 23 },
});
