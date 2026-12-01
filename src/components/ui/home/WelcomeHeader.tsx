import React from "react";
import { Image, ImageSourcePropType, Pressable, StyleSheet, Text, View } from "react-native";
import colors from "../../../theme/colors";

type Props = {
  address: string;
  countryFlag?: ImageSourcePropType;
  onLocationPress?: () => void;
  onNotificationPress?: () => void;
};

export default function WelcomeHeader({ address, countryFlag, onLocationPress, onNotificationPress }: Props) {
  return (
    <View style={styles.container}>
      <Pressable onPress={onLocationPress} style={styles.location}>
        <Text style={styles.pin}>♧</Text>
        <View style={styles.locationText}>
          <Text style={styles.label}>Current location</Text>
          <Text numberOfLines={1} style={styles.address}>{address}</Text>
        </View>
      </Pressable>
      <View style={styles.actions}>
        {countryFlag ? <Image source={countryFlag} style={styles.flag} /> : null}
        <Pressable onPress={onNotificationPress} style={styles.notification}>
          <Text style={styles.bell}>♧</Text>
        </Pressable>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingTop: 12, paddingBottom: 22 },
  location: { flex: 1, flexDirection: "row", alignItems: "center", gap: 13, paddingRight: 8 },
  pin: { color: colors.white, fontSize: 29 },
  locationText: { flex: 1 },
  label: { color: colors.white, fontSize: 15, fontWeight: "500" },
  address: { color: colors.white, fontSize: 15, marginTop: 3 },
  actions: { flexDirection: "row", alignItems: "center", gap: 15 },
  flag: { width: 48, height: 30, borderRadius: 6 },
  notification: { width: 44, height: 44, borderRadius: 22, backgroundColor: "rgba(255,255,255,0.22)", alignItems: "center", justifyContent: "center" },
  bell: { color: colors.white, fontSize: 23 },
});
