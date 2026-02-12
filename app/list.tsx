import Personagem from "@/components/personagens";
import { Image } from "expo-image";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";

export default function List() {
    const [personagens, setPersonagens] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    
    const fetchCharacters = async () => {
        try{
            const response = await fetch("https://dragonball-api.com/api/characters?page="+page)
            const data = await response.json();
            setPersonagens(oldValue => [...oldValue,...data.items]);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    const loadMore = () => {
        //console.log("bah")
        setPage(oldValue => oldValue+1);
    }

    useEffect(() => {
        if(page > 0 && page < 7){
            fetchCharacters();
        }
    }, [page]);

    return (
            <View style={s.screen}>

                <Text style={s.titulo}>Lista de Personagens</Text>
                <TextInput style={s.input} placeholder="Digite o valor" keyboardType="numeric" value={page.toString()} onChangeText={(value) => setPage(+value)} />
                {
                    loading ?
                    <View style={s.wrapImage}>
                        <Image source={require("@/assets/loading-image.gif")}/>
                    </View>
                    :
                    <FlatList
                    onEndReached={loadMore}
                    onEndReachedThreshold={0.5}
                    data={personagens}
                    renderItem={({ item }: any) => 
                        <Personagem item={item}/>
                    }
                />
            }
        </View>
    )
}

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
})