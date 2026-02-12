import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';

export default function Modal() {
    const local = useLocalSearchParams();
    const id = local.id;

    const [data, setData] = useState();
    const [loading, setLoading] = useState(true);

    const fetchCharacter = async () => {
      try {
        const response = await fetch(
          `https://dragonball-api.com/api/characters/${id}`,
        );
        const responseData = await response.json();
        setData(responseData);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      };
    };

    useEffect(() => {
      if(id) {
        fetchCharacter();
      }
    }, [id]);

    if (loading) {
      return <View style={s.wrapImage}>
                <Image source={require("@/assets/loading-image.gif")}/>
              </View>;
    };

  return (
    <View style={s.container}>
      <Text>{data?.description}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  wrapImage: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
