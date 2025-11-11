import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity, Text, Alert } from 'react-native';
import { getUsers, saveUsers } from '../services/storage';
import UserItem from '../components/UserItem';

export default function ListUsers({ navigation }){
  const [users, setUsers] = useState([]);

  async function load(){
    const all = await getUsers();
    setUsers(all);
  }

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', load);
    load();
    return unsubscribe;
  }, [navigation]);

  function handleAdd(){
    navigation.navigate('UserForm', { mode: 'create' });
  }

  function handleEdit(user){
    navigation.navigate('UserForm', { mode: 'edit', user });
  }

  function handleDelete(user){
    Alert.alert(
      'Confirmação',
      `Excluir ${user.nome}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Excluir', style: 'destructive', onPress: async () => {
            const filtered = users.filter(u => u.id !== user.id);
            setUsers(filtered);
            await saveUsers(filtered);
          }
        }
      ]
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={users}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <UserItem user={item} onEdit={handleEdit} onDelete={handleDelete} />
        )}
        ListEmptyComponent={() => (
          <Text style={styles.emptyText}>Nenhum usuário cadastrado</Text>
        )}
      />
      <TouchableOpacity style={styles.fab} onPress={handleAdd}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, backgroundColor:'#ffe6f2', padding:8 },
  fab:{
    position:'absolute',
    right:20,
    bottom:30,
    backgroundColor:'#ad1457',
    width:60,
    height:60,
    borderRadius:30,
    justifyContent:'center',
    alignItems:'center',
    elevation:6
  },
  fabText:{ color:'#fff', fontSize:32, lineHeight:32 },
  emptyText:{ textAlign:'center', marginTop:20, color:'#880e4f' }
});
