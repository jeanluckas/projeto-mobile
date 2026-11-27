
import { useEffect, useState } from "react";
import { Button, FlatList, StyleSheet, Text, TextInput, Alert, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Stack } from "expo-router";

const API = "https://6b0a1059ad1cde8121139ea5.mockapi.io/api/v1/criaturas";

export default function CriaturasApi() {
    const [lista, setLista] = useState([]);
    const [nome, setNome] = useState("");
    const [habitat, setHabitat] = useState("");
    const [perigo, setPerigo] = useState("");
    const [poder, setPoder] = useState("");
    const [idEditando, setIdEditando] = useState(0);


    // GET: busca a lista de criaturas na API.
    async function carregar() {
        const resposta = await fetch(API);
        const dados = await resposta.json();
        setLista(dados);
    }

    // POST: cadastra uma criatura na API.
    async function salvar() {
        //If para ver se tem campo vazio
        if (!nome.trim() || !habitat.trim() || !perigo.trim()) {
            Alert.alert("Atenção", "Preencha todos os campos!");
            return;
        }
        //If para ver se o poder ta entre 1 e 5
        if (Number(poder) < 1 || Number(poder) > 5) {
            Alert.alert("Atenção", "O poder deve ser um número inteiro entre 1 e 5!");
            return;
        }

        if (idEditando === 0) {
            await fetch(API, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    nome: nome,
                    habitat: habitat,
                    perigo: perigo,
                    poder: poder,
                }),
            });
        } else {
            await fetch(API + "/" + idEditando, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    nome: nome,
                    habitat: habitat,
                    perigo: perigo,
                    poder: poder,
                }),
            });
            setIdEditando(0);
        }

        setNome("");
        setHabitat("");
        setPerigo("");
        setPoder("");

        // Atualiza a lista após cadastrar.
        carregar();
    }

    async function excluir(id) {
        await fetch(`${API}/${id}`, {
            method: "DELETE",
        });
        carregar();
    }

    async function editar(item) {
        setIdEditando(item.id);
        setNome(item.nome);
        setHabitat(item.habitat);
        setPerigo(item.perigo);
        setPoder(item.poder);
    }

    useEffect(() => {
        carregar();
    }, []);

    return (
        <SafeAreaView style={styles.tela} edges={["bottom"]}>
            <Stack.Screen options={{ title: "Minhas Criaturas" }} />

            <Text style={styles.tituloCampos}>Nome da criatura</Text>
            <TextInput
                style={styles.campo}
                value={nome}
                onChangeText={setNome}
            />

            <Text style={styles.tituloCampos}>Habitat</Text>
            <TextInput
                style={styles.campo}
                value={habitat}
                onChangeText={setHabitat}
            />

            <Text style={styles.tituloCampos}>Perigo (1 - 5)</Text>
            <TextInput
                style={styles.campo}
                value={perigo}
                onChangeText={setPerigo}
                keyboardType="numeric"

            />

            <Text style={styles.tituloCampos}>Poder (opcional)</Text>
            <TextInput
                style={styles.campo}
                value={poder}
                onChangeText={setPoder}
            />

            <Button title="Salvar criatura" onPress={salvar} />

            <FlatList
                style={styles.lista}
                data={lista}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.listinha}>
                        <View style={styles.infoItens}>
                            <Text style={styles.item}>Nome: {item.nome}</Text>
                            <Text style={styles.item}>Habitat: {item.habitat}</Text>
                            <Text style={styles.item}>Perigo: {item.perigo}</Text>
                            <Text style={styles.item}>Poder: {item.poder}</Text>
                        </View>

                        <View style={styles.botoes}>
                            <Button title="Excluir" onPress={() => excluir(item.id)} />
                            <Button title="Editar" onPress={() => editar(item)} />
                        </View>
                    </View>

                )}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    tela: {
        flex: 1,
        backgroundColor: "#101827",
        paddingHorizontal: 18,
        paddingTop: 20,
    },

    campo: {
        borderWidth: 1,
        borderColor: "#475569",
        borderRadius: 12,
        padding: 13,
        fontSize: 16,
        color: "#F8FAFC",
        marginBottom: 16,
        backgroundColor: "#1E293B",
    },

    lista: {
        flex: 1,
        marginTop: 20,
    },

    listinha: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 14,
        backgroundColor: "#1E293B",
        padding: 15,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#B38B45",
    },

    infoItens: {
        flexDirection: "column",
        flex: 1,
    },

    item: {
        fontSize: 15,
        color: "#E2E8F0",
        marginBottom: 8,
    },

    botoes: {
        flexDirection: "column",
        gap: 10,
        width: 110,
    },

    tituloCampos: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#D6B56D",
        marginBottom: 7,
    }
});
