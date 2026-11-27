
import { Link, Stack } from "expo-router";
import { StyleSheet, Text, View, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  return (
    <SafeAreaView style={styles.tela} edges={["bottom"]}>
      <Stack.Screen options={{ title: "Painel" }} />

      <View style={styles.cartao}>
        <Text style={styles.cartaoTitulo}>✦ BESTIÁRIO ✦</Text>
        <Text style={styles.detalhe}>
          Explore, registre e descubra criaturas fantásticas.
        </Text>
        <Link href="/bestiario" style={styles.link}>
          Abrir Bestiário →
        </Link>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#111827",
    paddingHorizontal: 18,
    paddingTop: 20,
    justifyContent: "center",
  },

  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#80683D",
  },

  saudacao: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#D4AF65",
    fontFamily: "serif",
  },

  subtitulo: {
    fontSize: 14,
    color: "#E8DFC9",
    marginTop: 2,
  },

  cartao: {
    backgroundColor: "#252B38",
    borderRadius: 14,
    padding: 24,
    marginBottom: 14,
    gap: 12,
    borderWidth: 1,
    borderColor: "#80683D",
    alignSelf: "center",
    width: "100%",
  },

  cartaoTitulo: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#D4AF65",
    fontFamily: "serif",
    textAlign: "center",
    letterSpacing: 2,
  },

  detalhe: {
    fontSize: 15,
    color: "#E8DFC9",
    textAlign: "center",
    lineHeight: 23,
  },

  link: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#111827",
    backgroundColor: "#D4AF65",
    borderRadius: 8,
    padding: 13,
    marginTop: 8,
    textAlign: "center",
    overflow: "hidden",
  },
});
