import { RootStackParamList } from "@/routes/navigationTypes";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Button, Text, View } from "react-native";

type Props = NativeStackScreenProps<
    RootStackParamList, 
    "Details"
>;

export default function Details({ navigation, route, }: Props) {

    const { name, description, price, quantity, category } = route.params;

    function handleGoBack() {
        navigation.goBack();
    }

    return (

        <View>
            
            <Text>{name}</Text>
            <Text>{description}</Text>
            <Text>{price.toLocaleString("pt-br", {style: "currency", currency: "BRL"})}</Text>
            <Text>{quantity}</Text>
            <Text>{category}</Text>

            <Button
                title="Voltar"
                onPress={handleGoBack}
            />

        </View>

    );

}