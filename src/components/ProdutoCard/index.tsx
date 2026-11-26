import { Produto } from "@/types/Produto/produtoTypes";
import { Button, Text, View } from "react-native";
import { styles } from "./styles";

type Props = {
    product: Produto
    onDetails: (product: Produto) => void
}

export default function ProdutoCard({ product, onDetails }: Props) {

    return (

        <View style={styles.card}>

            <Text style={styles.title}>
                {product.name}
            </Text>

            <Text style={styles.description}>
                {product.description}
            </Text>

            {/* <Text style={styles.price}>
                R$ {product.price}
            </Text> */}

            {/* <Text>
                Quantidade: {product.quantity}
            </Text> */}

            <Text>
                Categoria: {product.category}
            </Text>

            <Button
                title="Ver Detalhes"
                onPress={() => onDetails(product)}
            />

        </View>

    );

}