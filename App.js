import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ListUsers from './src/screens/ListUsers';
import UserForm from './src/screens/UserForm';

//Luiza Gomes dos Santos

const Stack = createNativeStackNavigator();

export default function App(){
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="ListUsers">
        <Stack.Screen 
          name="ListUsers" 
          component={ListUsers} 
          options={{ title: 'Usuários', headerStyle:{backgroundColor:'#f8bbd0'}, headerTintColor:'#880e4f' }}
        />
        <Stack.Screen 
          name="UserForm" 
          component={UserForm} 
          options={{ title: 'Cadastrar / Editar', headerStyle:{backgroundColor:'#f8bbd0'}, headerTintColor:'#880e4f' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
