import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Home({ navigation }) {
  const [pessoasProximas, setPessoasProximas] = useState([]);

  useEffect(() => {
    const carregarPessoas = async () => {
      const pessoasSalvas = await AsyncStorage.getItem("pessoas");
      if (!pessoasSalvas) return;

      const listaPessoas = JSON.parse(pessoasSalvas);
      const hoje = new Date();
      const anoAtual = hoje.getFullYear();

      const proximosAniversarios = listaPessoas
        .map((pessoa) => {
          const [dia, mes] = pessoa.data.split("/").map(Number);
          let aniversario = new Date(anoAtual, mes - 1, dia);
          if (aniversario < hoje) aniversario.setFullYear(anoAtual + 1);

          return {
            ...pessoa,
            diasRestantes: Math.ceil((aniversario - hoje) / 86400000),
          };
        })
        .filter((pessoa) => pessoa.diasRestantes <= 30)
        .sort((a, b) => a.diasRestantes - b.diasRestantes);

      setPessoasProximas(proximosAniversarios);
    };

    carregarPessoas();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}> Próximos Aniversários</Text>
      {pessoasProximas.length > 0 ? (
        <FlatList
          data={pessoasProximas}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text style={styles.name}>{item.nome}</Text>
              <Text style={styles.date}>
                {item.data} - Faltam {item.diasRestantes} dias
              </Text>
            </View>
          )}
        />
      ) : (
        <Text style={styles.noData}>
          Nenhum aniversário nos próximos 30 dias
        </Text>
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Pessoas")}
      >
        <Text style={styles.buttonText}>Pessoas</Text>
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
    borderRadius: 8,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
  date: {
    fontSize: 16,
    color: "#666",
  },
  noData: {
    textAlign: "center",
    fontSize: 16,
    color: "#999",
    marginTop: 20,
  },
  button: {
    backgroundColor: "#6a0dad",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
