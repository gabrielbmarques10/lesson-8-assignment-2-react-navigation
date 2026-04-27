import * as React from 'react';
import { Text, View, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const contacts = [
  { id: '1', name: 'Gabriel Marques', phone: '(714) 555-1234', email: 'gabriel@email.com' },
  { id: '2', name: 'Mary Johnson', phone: '(714) 555-2222', email: 'mary@email.com' },
  { id: '3', name: 'Coach Smith', phone: '(714) 555-3333', email: 'coach@email.com' },
  { id: '4', name: 'Lucas Silva', phone: '(714) 555-4444', email: 'lucas@email.com' },
  { id: '5', name: 'Ana Souza', phone: '(714) 555-5555', email: 'ana@email.com' },
  { id: '6', name: 'John Miller', phone: '(714) 555-6666', email: 'john@email.com' },
  { id: '7', name: 'Pedro Costa', phone: '(714) 555-7777', email: 'pedro@email.com' },
  { id: '8', name: 'Julia Brown', phone: '(714) 555-8888', email: 'julia@email.com' },
];

function ContactListScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Contacts</Text>

      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('ContactDetail', { contact: item })}
          >
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.phone}>{item.phone}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

function ContactDetailScreen({ route, navigation }) {
  const { contact } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{contact.name}</Text>
      <View style={styles.detailBox}>
        <Text style={styles.detailText}>Phone: {contact.phone}</Text>
        <Text style={styles.detailText}>Email: {contact.email}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
        <Text style={styles.buttonText}>Go Back</Text>
      </TouchableOpacity>
    </View>
  );
}

function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <Text style={styles.paragraph}>This screen represents the second tab of the app.</Text>
      <Text style={styles.paragraph}>The app uses React Navigation with Stack and Tab navigation.</Text>
    </View>
  );
}

function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About App</Text>
      <Text style={styles.paragraph}>
        This is a multi-screen React Native app built with Expo and React Navigation.
      </Text>
    </View>
  );
}

function ContactsStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#1F4E79' },
        headerTintColor: '#fff',
      }}
    >
      <Stack.Screen
        name="ContactList"
        component={ContactListScreen}
        options={{ title: 'Contacts' }}
      />
      <Stack.Screen
        name="ContactDetail"
        component={ContactDetailScreen}
        options={{ title: 'Contact Details' }}
      />
    </Stack.Navigator>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: route.name === 'About',
        tabBarActiveTintColor: '#1F4E79',
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === 'Contacts') {
            iconName = 'people';
          } else if (route.name === 'Settings') {
            iconName = 'settings';
          } else {
            iconName = 'information-circle';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Contacts" component={ContactsStack} options={{ headerShown: false }} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
      <Tab.Screen name="About" component={AboutScreen} options={{ title: 'About App' }} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <MainTabs />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F4F7FB',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#1F4E79',
  },
  card: {
    backgroundColor: '#fff',
    padding: 18,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D9E2EC',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  phone: {
    fontSize: 15,
    color: '#555',
    marginTop: 5,
  },
  detailBox: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  detailText: {
    fontSize: 18,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#1F4E79',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
  },
  paragraph: {
    fontSize: 17,
    marginBottom: 12,
    lineHeight: 24,
  },
});