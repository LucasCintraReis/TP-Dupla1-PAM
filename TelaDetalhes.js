import { View, Text, Image, TouchableOpacity, StyleSheet, Alert, ScrollView, SafeAreaView } from 'react-native';

export default function TelaDetalhes({ route }) {
  const { item } = route.params;
  const formattedPrice = Number(item.price).toFixed(2);

  const handleAdd = () => {
    Alert.alert('Adicionado!', `${item.title} adicionado ao pedido!`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Image
          source={{ uri: item.imageUrl }}
          style={styles.bigImage}
          resizeMode="cover"
        />
        <View style={styles.info}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.price}>R$ {formattedPrice}</Text>
          <Text style={styles.section}>Descrição</Text>
          <Text style={styles.desc}>{item.description}</Text>
          <TouchableOpacity style={styles.button} onPress={handleAdd}>
            <Text style={styles.buttonText}>Adicionar ao pedido</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8' },
  scroll: { paddingBottom: 60 },
  bigImage: { width: '100%', height: 300 },
  info: { padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#222' },
  price: { fontSize: 26, fontWeight: 'bold', color: '#d32f2f', marginVertical: 16 },
  section: { fontSize: 18, fontWeight: '600', color: '#555', marginTop: 16 },
  desc: { fontSize: 16, color: '#666', lineHeight: 24 },
  button: {
    backgroundColor: '#d32f2f',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 32,
  },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});