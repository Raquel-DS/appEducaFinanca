import { Link } from "expo-router";
import {StyleSheet, Text, View} from "react-native";

export default function Screen() {
    return (

        <View style={styles.container}>
        <Link href="/tela3">Bem Vindo a pagina 3</Link>
        <Link href="/tela2">Voltar para Tela2</Link>
        <Link href="/">Voltar para Página Principal</Link>
        </View>
    );
}
const styles = StyleSheet.create({
    container:{
        flex:1,
        alignItems:"center",
        justifyContent:"center",
        backgroundColor:"orange",

    },
});