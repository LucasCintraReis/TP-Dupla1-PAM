import { FlatList, StyleSheet, SafeAreaView, Text } from 'react-native';
import MenuItens from './components/MenuItens';

const pratos = [
  {
    id: '1',
    title: 'Strogonoff de frango',
    price: 30.90,
    description: 'Frango ao molho cremoso de creme de leite e champignon, com arroz e batata palha.',
    imageUrl: 'https://4.bp.blogspot.com/-9gFQoJ4IlAE/WyLSu9fqNhI/AAAAAAAAND0/3Ab_DDh-CO0e7D3VWiND0MrkFLGt5nT-ACLcBGAs/s1600/strogonoff-de-frango.jpg',
  },
  {
    id: '2',
    title: 'Feijoada completa',
    price: 33.90,
    description: 'Feijão preto com carnes, arroz, farofa, couve e torresmo.',
    imageUrl: 'https://gastronomiasdicas.com.br/wp-content/uploads/2021/07/typical-brazilian-dish-called-feijoada-2048x1367.jpg',
  },
  {
    id: '3',
    title: 'Filé à parmegiana',
    price: 28.90,
    description: 'Filé empanado com molho de tomate e queijo derretido, arroz e fritas.',
    imageUrl: 'https://img.saborosos.com.br/imagens/file-de-frango-a-parmegiana.jpg',
  },
  {
    id: '4',
    title: 'Bife grelhado acebolado',
    price: 25.00,
    description: 'Bife acebolado com arroz, feijão e farofa.',
    imageUrl: 'https://i.pinimg.com/originals/e7/c1/61/e7c161be9e5a9cc72cdd3d7836913112.jpg',
  },
  {
    id: '5',
    title: 'Filé de peixe à milanesa',
    price: 31.50,
    description: 'Peixe empanado com arroz e salada.',
    imageUrl: 'https://celeirodobrasil.com.br/wp-content/uploads/2018/04/1461345319-133185395.jpg',
  },
];

export default function TelaPratos() {
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={pratos}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <MenuItens {...item} />}
        ListHeaderComponent={<Text style={styles.header}>Nossos Pratos Principais</Text>}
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