import { RootStackParamList } from "@/routes/navigationTypes";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Alert, Button, FlatList, Text, View } from "react-native";
import { useState, useEffect } from "react";
import { styles } from "./styles";
import ProdutoCard from "@/components/ProdutoCard";
import { Produto } from "@/types/Produto/produtoTypes";
import { productsStorage } from "@/storage/productsStorage";

type Props = NativeStackScreenProps<
    RootStackParamList, 
    "Home"
>;

export default function Home( { navigation }: Props ) {

    const [products, setProducts] = useState<Produto[]>([]);

    async function getProducts() {

        try {

            const response = await productsStorage.get();

            setProducts(response);

        } catch (error) {
            Alert.alert("Erro", "Não foi possível filtrar os itens.");
        }

    }

    function handleOpenRegister() {
        navigation.navigate("Register");
    }

    function handleOpenDetails(product: Produto) {
        navigation.navigate("Details", product);
    }
    
    useEffect(() => {
        getProducts();
    }, []);

    return (

        <View style={styles.container}>

            <Button
                title="Novo Produto"
                onPress={handleOpenRegister}
            />

            <FlatList
                style={{flex: 1}}
                data={products}
                keyExtractor={(product) => product.id}

                renderItem={({item}) => (
                    <ProdutoCard
                        // key={item.id}
                        product={item}
                        onDetails={() => handleOpenDetails(item)}
                    />
                )}

                // showsVerticalScrollIndicator={false}
            />

            {/* {

                (products.length == 0)
                ? <Text>Não há produtos cadastrados.</Text>
                : products.map((product) => (

                    <ProdutoCard
                        key={product.id}
                        product={product}
                    />

                ))
            } */}

        </View>

    )

}