import { Text, ScrollView, View, StyleSheet, Image} from 'react-native';
import Entypo from '@expo/vector-icons/Entypo';
  
  export default function App() {
    return (
      <ScrollView>
        <View style={styles.container}>
          <View style={styles.banner}>
            <Text style={styles.bannertexto}>Loja Virtual Cursos</Text>
          </View>
          <View style={styles.promocao}>
            <Text style={styles.promocaotexto}>Educação Financeira</Text>
          </View>
          <View style={styles.container1}>
            <View style={styles.box1}>
              <Text style={styles.texto}>Conversão </Text>
              <Image source={{ uri: "https://media.istockphoto.com/id/1418914355/pt/foto/golden-coin-stack-currency-exchange-currency-money-icon-sign-or-symbol-business-and-financial.jpg?s=612x612&w=0&k=20&c=3s11Ghc51-1gaQro5nEok-_UyibNOlLRwDHaaKE5hEU=",
                }}
                style={styles.img}/>
            </View>
            <View style={styles.box2}>
              <Text style={styles.texto}>Educação Financeira </Text>
              <Image source={{
                  uri: 'https://media.istockphoto.com/id/1412266497/pt/foto/check-list-with-businessman-hands-holding-pencil-check-mark-pile-money-dollar-coins.jpg?s=2048x2048&w=is&k=20&c=U8r3p-_sIqJCXJ1YdBX8lXw7xwaByjkrBbtvaOJ3sGY=',
                }}
                style={styles.img}
              />
            </View>
            <View style={styles.box3}>
              <Text style={styles.texto}>Gestão de Finanças Pessoais </Text>
              <Image
                source={{uri: 'https://media.istockphoto.com/id/1458556084/pt/vetorial/3d-character-manage-finances-people-calculating-and-analyzing-personal-or-corporate-budget.jpg?s=2048x2048&w=is&k=20&c=nJGWzVVM_8hpYG4zQ2mPetDNqHq-vIrCLpbaWC8QmkM=',
                }}
                style={styles.img}
              />
            </View>
            <View style={styles.box4}>
              <Text style={styles.texto}>Planejamento Financeiro </Text>
              <Image
                source={{ uri: 'https://media.istockphoto.com/id/2148104135/pt/vetorial/3d-approved-credit-bill-payment-approved-concept-flat-vector-illustration.jpg?s=2048x2048&w=is&k=20&c=IBWGVjnwZ_CA8JvHjGgf21UrSbQxEDrEKYMu6lhlAyE=',
                }}
                style={styles.img}
              />
            </View>
            <View style={styles.box5}>
              <Text style={styles.texto}>Conjunto </Text>
              <Image
                source={{
                  uri: 'https://d2d7stu5fcdz3l.cloudfront.net/Custom/Content/Products/11/43/1143530_conjunto-de-prata-chuveiro-com-92-diamantes_z3_638527648885068646.webp',
                }}
                style={styles.img}
              />
            </View>
            <View style={styles.box6}>
              <Text style={styles.texto}>Aliança </Text>
              <Image
                source={{
                  uri: 'https://d2d7stu5fcdz3l.cloudfront.net/Custom/Content/Products/10/47/1047667_aliancas-de-ouro-lisa_z2_637044830932122892.webp',
                }}
                style={styles.img}
              />
            </View>
          </View>
          <View style={styles.container2}>
            <View style={styles.rodapé}>
              <Text style={styles.rodapetexto}>Rodapé </Text>
            </View>
          </View>
          </View>
      </ScrollView>
    );
  }
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'space-around',
      backgroundColor: 'lightgray',
    },
    banner: {
      backgroundColor: '#63B8FF',
      height: 50,
      justifyContent: 'flex-start',
      alignItems: 'center',
      margin: 5,
      paddingHorizontal: 10,
      borderRadius: 10,
      flexDirection: 'row',
    },
    promocao: {
      backgroundColor: '#63B8FF',
      height: 50,
      justifyContent: 'center',
      alignItems: 'center',
      margin: 5,
      borderRadius: 10,
    },
    container1: {
      height: 225,
      backgroundColor: '#63B8FF',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      flexWrap: 'wrap',
      margin: 5,
      padding: 8,
      gap: 8,
      borderRadius: 10,
    },
    container2: {
      backgroundColor: '#63B8FF',
      height: 100,
      justifyContent: 'center',
      alignItems: 'center',
      margin: 5,
      padding: 5,
      borderRadius: 10,
    },
    box1: {
      backgroundColor: 'white',
      width: '32%',
      height: 150,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 10,
    },
    box2: {
      backgroundColor: 'white',
      width: '32%',
      height: 150,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 10,
    },
    box3: {
      backgroundColor: 'white',
      width: '32%',
      height: 150,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 10,
    },
    box4: {
      backgroundColor: 'white',
      width: '32%',
      height: 150,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 10,
    },
    box5: {
      backgroundColor: 'white',
      width: '32%',
      height: 150,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 10,
    },
    box6: {
      backgroundColor: 'white',
      width: '32%',
      height: 150,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 10,
    },
    texto: {
      fontSize: 20,
      color: 'blue',
      fontFamily: 'verdana',
    },
    bannertexto: {
      fontSize: 30,
      color: 'white',
      fontFamily: 'verdana',
    },
    promocaotexto: {
      fontSize: 40,
      fontWeight: 'bold',
      color: 'white',
      fontFamily: 'arial narrow',
    },
    rodapetexto: {
      fontSize: 50,
      //fontWeight: 'italic',
      color: 'white',
      fontFamily: 'arial',
    },
    img: {
      width: '40%',
      height: '60%',
      resizeMode: 'cover',
    },
    logo: {
      width: '30%',
      height: '80%',
      resizeMode: 'contain',
      marginRight: 10,
    },
  });
  