import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Explorador{"\n"}Urbano</Text>

      <View style={styles.ondas}>
        <View style={styles.linha}></View>
        <View style={styles.linha}></View>
        <View style={styles.linha}></View>
      </View>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => router.push("/mapa")}
      >
        <Text style={styles.botaoTexto}>Explorar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F4F4F4",
  },

  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
  },

  ondas: {
    marginBottom: 40,
  },

  linha: {
    width: 80,
    height: 6,
    backgroundColor: "#333",
    margin: 4,
    borderRadius: 10,
  },

  botao: {
    backgroundColor: "#2F3542",
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 12,
  },

  botaoTexto: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
