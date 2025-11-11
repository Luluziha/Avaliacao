import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function UserItem({ user, onEdit, onDelete }){
  return (
    <View style={styles.container}>
      <View style={{flex:1}}>
        <Text style={styles.name}>{user.nome}</Text>
        <Text style={styles.text}>{user.telefone} • {user.cpf}</Text>
        <Text style={styles.text}>{user.cep} — {user.logradouro} • {user.bairro}</Text>
        <Text style={styles.text}>{user.cidade} / {user.uf}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.btnEdit} onPress={() => onEdit(user)}>
          <Text style={styles.btnText}>Editar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnDel} onPress={() => onDelete(user)}>
          <Text style={styles.btnText}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ 
    flexDirection:'row', 
    padding:12, 
    borderBottomWidth:1, 
    borderColor:'#f8bbd0', 
    backgroundColor:'#fff0f5', 
    borderRadius:8,
    marginBottom:8
  },
  name:{ fontWeight:'bold', marginBottom:4, color:'#ad1457' },
  text:{ color:'#4a4a4a' },
  actions:{ justifyContent:'center', marginLeft:8 },
  btnEdit:{ 
    padding:8, 
    borderRadius:6, 
    backgroundColor:'#ad1457', 
    marginBottom:6 
  },
  btnDel:{ 
    padding:8, 
    borderRadius:6, 
    backgroundColor:'#d81b60' 
  },
  btnText:{ color:'#fff' }
});
