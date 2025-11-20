import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Contacts from "expo-contacts";

export default function IncluirPessoas({ navigation }) {
  const [nome, setNome] = useState("");
  const [data, setData] = useState("");

  const validarData = (data) => {
    const regex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
    return regex.test(data);
  };

  const formatarData = (text) => {
    let novoTexto = text.replace(/\D/g, "");

    if (novoTexto.length > 2) {
      novoTexto = `${novoTexto.slice(0, 2)}/${novoTexto.slice(2)}`;
    }
    if (novoTexto.length > 5) {
      novoTexto = `${novoTexto.slice(0, 5)}/${novoTexto.slice(5, 9)}`;
    }

    setData(novoTexto);
  };

  const handleInclui = async () => {
    if (!nome || !data) {
      Alert.alert("", "Preencha todos os campos");
      return;
    }

    const novaPessoa = { nome, data };
    try {
      const pessoasSalvas = await AsyncStorage.getItem("pessoas");
      let listaPessoas = pessoasSalvas ? JSON.parse(pessoasSalvas) : [];
      listaPessoas.push(novaPessoa);

      await AsyncStorage.setItem("pessoas", JSON.stringify(listaPessoas));
      Alert.alert("Sucesso!", "Pessoa adicionada com sucesso!");
      navigation.navigate("Pessoas");
    } catch (error) {
      Alert.alert(error);
    }
  };

  const selecionarContato = async () => {
    const { status } = await Contacts.requestPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permissão", "Permissão pra acessar os contatos");
      return;
    }

    const { data } = await Contacts.getContactsAsync({
      fields: [Contacts.Fields.Name],
    });

    if (data.length > 0) {
      const contatoSelecionado = await Contacts.presentContactPickerAsync();
      if (contatoSelecionado) {
        setNome(contatoSelecionado.name);
      }
    } else {
      Alert.alert("Nada aqui!", "Nenhum contato encontrado.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Adicionar Pessoa</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={styles.input}
        placeholder="Data de nascimento (DD/MM/AAAA)"
        value={data}
        onChangeText={formatarData}
        keyboardType="numeric"
        maxLength={10}
      />

      <TouchableOpacity style={styles.button} onPress={selecionarContato}>
        <Text style={styles.buttonText}>Contatos</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleInclui}>
        <Text style={styles.buttonText}>Adicionar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Pessoas")}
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
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
    color: "#6a0dad",
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 10,
    backgroundColor: "#fff",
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
