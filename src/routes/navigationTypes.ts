import { Produto } from "@/types/Produto/produtoTypes";

export type RootStackParamList = {
    Home: undefined;
    Register: undefined;
    Details: Produto;
};