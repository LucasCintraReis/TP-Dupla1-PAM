import { FlatList, StyleSheet, SafeAreaView, Text } from 'react-native';
import MenuItens from './components/MenuItens';

const sobremesas = [
  {
    id: '1',
    title: 'Bolo',
    price: 22.50,
    description: 'Fatia de bolo: Chocolate, Baunilha, Abacaxi, Cenoura ou Rum.',
    imageUrl: 'https://tse1.mm.bing.net/th/id/OIP.M51SBmBqkWYaFAVDPbmX1wHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    id: '2',
    title: 'Petit Gateau',
    price: 22.00,
    description: 'Bolo de chocolate quente com sorvete de baunilha.',
    imageUrl: 'https://tse3.mm.bing.net/th/id/OIP.LXJH1StdF0_JxmwQ4i4ixQHaE7?rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    id: '3',
    title: 'Brigadeiro',
    price: 5.50,
    description: 'Brigadeiro cremoso com granulado e raspas de chocolate.',
    imageUrl: 'https://th.bing.com/th/id/OIP.aPwdmVnjGW86_5BBGlPObgHaE8?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    id: '4',
    title: 'Brownie',
    price: 26.00,
    description: 'Brownie denso e úmido de chocolate.',
    imageUrl: 'https://tse4.mm.bing.net/th/id/OIP.i2u3qA78fcuLSAZGDKhI-gHaFS?rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    id: '5',
    title: 'Pudim de leite condensado',
    price: 19.90,
    description: 'Pudim cremoso com calda de caramelo.',
    imageUrl: 'https://s2.glbimg.com/K8OwZ9N2sE5DJltr-CALvxFBXNw=/0x0:633x391/984x0/smart/filters:strip_icc()/s.glbimg.com/po/rc/media/2015/09/22/10_19_02_409_Pudim.png',
  },
];

export default function TelaSobremesas() {
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={sobremesas}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <MenuItens {...item} />}
        ListHeaderComponent={<Text style={styles.header}>Nossas Sobremesas</Text>}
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