import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  TextInput, 
  FlatList, 
  SafeAreaView, 
  Platform 
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackNavigationProp } from '@react-navigation/native-stack';

// Define the "Windows" (Screens) available in our app
type RootStackParamList = {
  Home: undefined;
  Reminders: undefined;
  Create: undefined;
};

// Define the navigation prop type for our screens
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

// --- Screen 1: Home Dashboard ---
function HomeScreen({ navigation }: { navigation: NavigationProp }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.greeting}>Welcome Back!</Text>
        <Text style={styles.statsText}>You have 2 pending tasks for today.</Text>
      </View>

      <TouchableOpacity 
        style={styles.mainButton} 
        onPress={() => navigation.navigate('Reminders')}
      >
        <Text style={styles.buttonText}>View My Reminders</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.mainButton, { backgroundColor: '#34C759' }]} 
        onPress={() => navigation.navigate('Create')}
      >
        <Text style={styles.buttonText}>+ New Reminder</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

// --- Screen 2: Create Reminder ---
function CreateScreen({ navigation }: { navigation: NavigationProp }) {
  const [text, setText] = useState('');
  
  return (
    <View style={styles.container}>
      <Text style={styles.label}>What should I remind you about?</Text>
      <TextInput 
        style={styles.input} 
        placeholder="e.g. Drink water" 
        value={text}
        onChangeText={setText}
      />
      <TouchableOpacity 
        style={styles.mainButton} 
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>Save Reminder</Text>
      </TouchableOpacity>
    </View>
  );
}

// --- Screen 3: List View ---
function ListScreen() {
  const dummyData = [
    { id: '1', task: 'Buy Milk' }, 
    { id: '2', task: 'Call Mom' }
  ];

  return (
    <View style={styles.container}>
      <FlatList 
        data={dummyData}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text style={styles.itemText}>{item.task}</Text>
          </View>
        )}
      />
    </View>
  );
}

// --- Main Navigation Setup ---
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#007AFF' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Dashboard' }} />
        <Stack.Screen name="Reminders" component={ListScreen} />
        <Stack.Screen name="Create" component={CreateScreen} options={{ title: 'Add New' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F2F2F7', 
    padding: 20 
  },
  card: { 
    backgroundColor: '#FFF', 
    padding: 25, 
    borderRadius: 20, 
    marginBottom: 30, 
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, shadowOffset: { width: 0, height: 4 } },
      android: { elevation: 4 }
    })
  },
  greeting: { fontSize: 24, fontWeight: 'bold', color: '#1C1C1E' },
  statsText: { fontSize: 16, color: '#8E8E93', marginTop: 10 },
  mainButton: { 
    backgroundColor: '#007AFF', 
    padding: 18, 
    borderRadius: 15, 
    alignItems: 'center', 
    marginBottom: 15 
  },
  buttonText: { color: '#FFF', fontSize: 18, fontWeight: '600' },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 10, color: '#3A3A3C' },
  input: { 
    backgroundColor: '#FFF', 
    padding: 15, 
    borderRadius: 12, 
    fontSize: 16, 
    marginBottom: 20, 
    borderWidth: 1, 
    borderColor: '#D1D1D6' 
  },
  listItem: { 
    backgroundColor: '#FFF', 
    padding: 20, 
    borderRadius: 12, 
    marginBottom: 10 
  },
  itemText: { fontSize: 17, color: '#1C1C1E' }
});