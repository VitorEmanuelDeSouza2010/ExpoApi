import { Image } from "expo-image";
import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Personagem({ item }) {
    return(
        <Link href={`/modal/${item.id}`} style={s.link}>
            <View style={s.personagem}>
                <Text>{item.name}</Text>
                <View style={s.imageContainer}>
                <Image source={{
                    uri: item.image }} contentFit="cover" style={s.image}
                    />
                </View>
            </View>
        </Link>
    )
};

const s = StyleSheet.create({
    screen: {
        flex: 1,
        alignItems: "center",
    },

    titulo: {
        fontSize: 32,
        alignSelf: "center",
        textAlign: "center",
    },

    wrapImage: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },

    loading:{
        width: 100,
        height: 100,
    },

    imageContainer: {
        width: 220,
        height: 500,
    },

    image: {
        flex: 1,
        width: "100%",
    },

    personagem: {
        borderColor: "black",
        borderWidth: 2,
        padding: 10,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 20,
        gap: 10,
    },

    input: {
        borderColor: "black",
        borderWidth: 1,
        marginVertical: 10,
    },

    link: {
    paddingTop: 20,
    fontSize: 20,
    },
});