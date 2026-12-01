import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import colors from "../../theme/colors";

export type TabKey = "home" | "favorites" | "cart" | "orders" | "account";
type Props = { activeTab: TabKey; onTabPress: (tab: TabKey) => void; cartCount?: number };

const tabs: { key: TabKey; label: string; icon: string }[] = [
  { key: "home", label: "Home", icon: "⌂" },
  { key: "favorites", label: "Favourites", icon: "♡" },
  { key: "cart", label: "Cart", icon: "▢" },
  { key: "orders", label: "Orders", icon: "▤" },
  { key: "account", label: "Account", icon: "♙" },
];

export default function BottomTabBar({ activeTab, onTabPress, cartCount = 0 }: Props) {
  return (
    <View style={styles.bar}>
      {tabs.map((tab) => {
        const active = activeTab === tab.key;
        const isCart = tab.key === "cart";
        return (
          <Pressable key={tab.key} onPress={() => onTabPress(tab.key)} style={styles.tab} accessibilityRole="button" accessibilityLabel={tab.label}>
            <View style={[styles.iconWrap, active && !isCart && styles.activeIcon, isCart && styles.cartIcon]}>
              <Text style={[styles.icon, (active || isCart) && styles.activeText]}>{tab.icon}</Text>
              {isCart && cartCount > 0 ? <View style={styles.badge}><Text style={styles.badgeText}>{cartCount > 9 ? "9+" : cartCount}</Text></View> : null}
            </View>
            {active && !isCart ? <Text style={styles.activeLabel}>{tab.label}</Text> : null}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    minHeight: 76, marginHorizontal: 20, marginBottom: 10, paddingHorizontal: 8,
    borderRadius: 28, backgroundColor: "rgba(255,255,255,0.97)",
    flexDirection: "row", alignItems: "center", justifyContent: "space-around",
    shadowColor: "#000", shadowOpacity: 0.12, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 8,
  },
  tab: { flex: 1, alignItems: "center", justifyContent: "center", minHeight: 60 },
  iconWrap: { width: 42, height: 42, alignItems: "center", justifyContent: "center", borderRadius: 14 },
  activeIcon: { backgroundColor: colors.primarySoft },
  cartIcon: { width: 58, height: 58, borderRadius: 20, backgroundColor: colors.primary, marginTop: -25, shadowColor: colors.primary, shadowOpacity: 0.22, shadowRadius: 8, elevation: 5 },
  icon: { color: colors.textSecondary, fontSize: 29, lineHeight: 34 },
  activeText: { color: colors.white },
  activeLabel: { color: colors.primary, fontSize: 9, marginTop: 1, fontWeight: "600" },
  badge: { position: "absolute", top: 5, right: 4, backgroundColor: colors.orange, minWidth: 14, height: 14, borderRadius: 7, alignItems: "center", justifyContent: "center" },
  badgeText: { color: colors.white, fontSize: 8, fontWeight: "700" },
});
