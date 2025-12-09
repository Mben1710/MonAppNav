import React from 'react';
import { View, Text, Button } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const AppBar = () => (
  <View style={{
    height: 60,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center'
  }}>
    <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>
      Mon Application
    </Text>
  </View>
);



// ----------------------
// Navigators
// ----------------------
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// ----------------------
// Screens
// ----------------------
const HomeScreen = ({ navigation }) => (
  <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
    <Text>🏠 Écran d'accueil</Text>
    <Button
      title="Aller aux détails"
      onPress={() => navigation.navigate('Details', { id: 42 })}
    />
  </View>
);

const DetailsScreen = ({ route }) => (
  <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
    <Text>📄 Écran de détails</Text>
    {route.params && <Text>ID reçu : {route.params.id}</Text>}
  </View>
);

const SettingsScreen = () => (
  <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
    <Text>⚙️ Paramètres</Text>
  </View>
);

// ----------------------
// Stacks
// ----------------------
const HomeStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="Accueil" component={HomeScreen} />
    <Stack.Screen name="Details" component={DetailsScreen} />
  </Stack.Navigator>
);

// ----------------------
// Main App
// ----------------------
export default function App() {
  return (
    <NavigationContainer>
	<AppBar /> 
      <Tab.Navigator screenOptions={{ headerShown: false }}>
        <Tab.Screen name="Maison" component={HomeStack} />
        <Tab.Screen name="Paramètres" component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
