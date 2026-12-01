
import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import colors from "../../theme/colors";

type Props = {
  children: React.ReactNode;
  scroll?: boolean;
  keyboardAvoiding?: boolean;
  backgroundColor?: string;
  contentContainerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
  edges?: ("top" | "right" | "bottom" | "left")[];
};

export default function ScreenContainer({
  children,
  scroll = false,
  keyboardAvoiding = false,
  backgroundColor = colors.background,
  contentContainerStyle,
  style,
  edges = ["top", "left", "right"],
}: Props) {
  const safeStyle = StyleSheet.flatten([
    styles.safe,
    { backgroundColor },
    style,
  ]);

  const contentStyle = StyleSheet.flatten([
    styles.content,
    contentContainerStyle,
  ]);

  const scrollStyle = StyleSheet.flatten([
    styles.scrollContent,
    contentContainerStyle,
  ]);

  const body = scroll ? (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={scrollStyle}
    >
      {children}
    </ScrollView>
  ) : (
    <View style={contentStyle}>
      {children}
    </View>
  );

  return (
    <SafeAreaView
      edges={edges}
      style={safeStyle as React.ComponentProps<typeof SafeAreaView>["style"]}
    >
      {keyboardAvoiding ? (
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          {body}
        </KeyboardAvoidingView>
      ) : (
        body
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },

  flex: {
    flex: 1,
  },

  content: {
    flex: 1,
    paddingHorizontal: 20,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
});
