import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function Pessoas({ navigation }) {
  const [pessoas, setPessoas] = useState([]);

  useEffect(() => {
    const carregarPessoas = async () => {
      const dados = await AsyncStorage.getItem("pessoas");
      setPessoas(dados ? JSON.parse(dados) : []);
    };
    carregarPessoas();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}> Pessoas Salvas</Text>

      {pessoas.length === 0 ? (
        <Text style={styles.noData}>Nenhuma pessoa salva.</Text>
      ) : (
        <FlatList
          data={pessoas}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text style={styles.name}>{item.nome}</Text>
              <Text style={styles.date}> Nascimento: {item.data}</Text>
            </View>
          )}
        />
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("IncluirPessoas")}
      >
        <Text style={styles.buttonText}>Adicionar Pessoas</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Home")}
      >
        <Text style={styles.buttonText}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f3f3",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
    color: "#6a0dad",
  },
  item: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  date: {
    fontSize: 16,
    color: "#666",
  },
  noData: {
    textAlign: "center",
    fontSize: 16,
    color: "#999",
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#6a0dad",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
