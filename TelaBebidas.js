import { FlatList, StyleSheet, SafeAreaView, Text } from 'react-native';
import MenuItens from './components/MenuItens';

const bebidas = [
  {
    id: '1',
    title: 'Suco natural',
    price: 12.00,
    description: 'Suco gelado de 500ml: Abacaxi, Maracujá, Laranja, Goiaba, Limão, Uva ou Frutas Vermelhas.',
    imageUrl: 'https://th.bing.com/th/id/OIP.MqYN57huSgPxxDj8g4sLaQHaE8?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    id: '2',
    title: 'Refrigerante',
    price: 14.90,
    description: 'Lata, 600ml, 1L ou 2L: Coca-Cola, Pepsi, Sprite, Fanta, Guaraná.',
    imageUrl: 'https://tse4.mm.bing.net/th/id/OIP.ISl1KwHHFjb0YOlo5SkejQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    id: '3',
    title: 'Cervejas',
    price: 10.00,
    description: 'Latas ou garrafas 600ml: Skol, Brahma, Heineken.',
    imageUrl: 'https://tse3.mm.bing.net/th/id/OIP._X-6bBqgjOmtuwxLHJ8qsQHaE5?rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    id: '4',
    title: 'Refrigerante lata',
    price: 6.90,
    description: 'Lata 350ml: Coca-Cola, Pepsi, Sprite, Fanta, Guaraná.',
    imageUrl: 'https://tse3.mm.bing.net/th/id/OIP.1x3R5ykaOCrvqpb9WJPRTgAAAA?rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    id: '5',
    title: 'Água mineral',
    price: 3.50,
    description: 'Garrafa 600ml com ou sem gás.',
    imageUrl: 'https://tse3.mm.bing.net/th/id/OIP.bGlcJYIX3BNjMSkaktdOfgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
  },
];

export default function TelaBebidas() {
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={bebidas}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <MenuItens {...item} />}
        ListHeaderComponent={<Text style={styles.header}>Nossas Bebidas</Text>}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#CF0000' },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: 'white',
  },
});