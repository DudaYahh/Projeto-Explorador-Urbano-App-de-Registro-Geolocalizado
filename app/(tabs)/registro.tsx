import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Registro() {
  const { foto } = useLocalSearchParams();
  const router = useRouter();

  const [descricao, setDescricao] = useState("");

  function salvarRegistro() {
    alert("Registro salvo!");

    router.push("/mapa");
  }

  return (
    <View style={styles.container}>
      <Image source={{ uri: foto as string }} style={styles.imagem} />

      <TextInput
        placeholder="Descrição"
        style={styles.input}
        value={descricao}
        onChangeText={setDescricao}
      />

      <TouchableOpacity style={styles.botao} onPress={salvarRegistro}>
        <Text style={styles.botaoTexto}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },

  imagem: {
    width: 250,
    height: 250,
    borderRadius: 10,
    marginBottom: 20,
  },

  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },

  botao: {
    backgroundColor: "#2F3542",
    padding: 15,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
  },

  botaoTexto: {
    color: "#fff",
    fontWeight: "bold",
  },
});
