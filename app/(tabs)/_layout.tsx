import {Tabs} from 'expo-router';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function TabsLayout(){
    return(
        <Tabs screenOptions={{ headerShown: true}}>
            <Tabs.Screen name="index" options={{ title:'Inicio', tabBarIcon:({color, size})=>
            <Entypo name="shopping-cart" size={24} color="black"/>}}/>

            <Tabs.Screen name="usuario" options={{ title:'Usuário', tabBarIcon:({color, size})=>
            <Entypo name="user" size={24} color="black" />}}/>

            <Tabs.Screen name="dolar" options={{ title:'Dólar', tabBarIcon:({color, size})=>
           <FontAwesome name="usd" size={24} color="black" />}}/>

            <Tabs.Screen name="simuladorfinanceiro" options={{ title:'Financeiro', tabBarIcon:({color, size})=>
            <MaterialCommunityIcons name="finance" size={size} color="black"/>}}/>
        </Tabs>
    )
}