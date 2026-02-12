import { Link, router } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Inicial() {

    return (
        <>
            <View style={s.wrapInicial}>
                <Text style={s.titulo}>
                    Consumo da API dos personagens do Dragon Ball
                </Text>
            </View>
            <View style={s.wrapInicial}>
                <Image style={s.img} source={require("@/assets/DBApi.webp")} alt="Logo" />
            </View>
            <View style={s.wrapInicial}>
                <TouchableOpacity style={s.btn} onPress={() => {
                    router.push("/list")
                }}>

                </TouchableOpacity>
            </View>

        </>
    );
}

const s = StyleSheet.create({
    wrapInicial: {
        flex: 1,
        alignItems: "center",
        paddingVertical: 20,
        justifyContent: "center",
    },

    titulo: {
        fontSize: 32,
        fontWeight: "bold",
        textAlign: "center",
        textShadowColor: "#e37e0abf",
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 10,
        color: "#f19326",
    },

    img: {
        width: "70%",
        height: 250,
    },

    btn: {
        backgroundColor: "#2168c5",
        paddingHorizontal: 30,
        paddingVertical: 10,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,

        elevation: 5,
    },

    btnText: {
        color: "#ffffff",
        fontSize: 22,
    },
});
