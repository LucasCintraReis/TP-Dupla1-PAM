import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity } from 'react-native';

import TelaPratos from './TelaPratos';
import TelaSobremesas from './TelaSobremesas';
import TelaBebidas from './TelaBebidas';
import TelaDetalhes from './TelaDetalhes';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Pratos') iconName = focused ? 'restaurant' : 'restaurant-outline';
          if (route.name === 'Sobremesas') iconName = focused ? 'ice-cream' : 'ice-cream-outline';
          if (route.name === 'Bebidas') iconName = focused ? 'beer' : 'beer-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: 'white',
        tabBarInactiveTintColor: '#888',
        tabBarStyle: { backgroundColor: '#CF0000' },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Pratos" component={TelaPratos} />
      <Tab.Screen name="Sobremesas" component={TelaSobremesas} />
      <Tab.Screen name="Bebidas" component={TelaBebidas} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen
          name="Detalhes"
          component={TelaDetalhes}
          options={({ navigation }) => ({
            headerShown: true,
            headerTitle: 'Detalhes do Item',
            headerTitleAlign: 'center',
            headerStyle: { backgroundColor: '#fff' },
            headerTintColor: '#CF0000',
            headerLeft: () => (
              <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginLeft: 16 }}>
                <Ionicons name="arrow-back" size={28} color="#CF0000" />
              </TouchableOpacity>
            ),
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}