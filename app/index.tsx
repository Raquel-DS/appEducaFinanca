import { Link } from "expo-router";
import {StyleSheet, Text, View} from "react-native";

export default function Screen() {
    return (

        <View style={styles.container}>
            <header>
            <h1 style= {{fontSize:'50px', color:'blue'}}> Aplicativo Financeiro</h1>
            </header>
            
         <Text style= {{fontSize:'50px', color:'purple'}}>Bem-vindo ao EducaFinança!</Text>
            <Link href="/tela2">Click Aqui para ir para Tela2.</Link>
            <Link href="/tela3">Click Aqui para ir para Tela3.</Link>
        </View>
    );
}
const styles = StyleSheet.create({
    container:{
        flex:1,
        alignItems:'left',
        justifyContent:'center',
        backgroundColor:'gray',
        margem:'0',
        pading:'0',

    },
});