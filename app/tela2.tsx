import { Link } from "expo-router";
import {StyleSheet, Text, View} from "react-native";

export default function Screen() {
    return (

        <View style={styles.container}>
       <Link href="/tela2">Bem vindo a página 2</Link>
        <Link href="/tela3"> Click aqui para ir para a tela3</Link>
        <Link href="/">Voltar para Página Principal</Link>
        </View>
    );
}
const styles = StyleSheet.create({
    container:{
        flex:1,
        alignItems:"center",
        justifyContent:"center",
        backgroundColor:"pink",

    },
});