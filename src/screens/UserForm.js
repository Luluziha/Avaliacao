import React, { useState, useEffect } from 'react';
import { View, TextInput, StyleSheet, ScrollView, TouchableOpacity, Text } from 'react-native';
import { fetchAddressByCep } from '../services/viacep';
import { getUsers, saveUsers } from '../services/storage';

function generateId(){ 
  return Date.now().toString(); 
}

export default function UserForm({ route, navigation }){
  const mode = route.params?.mode || 'create';
  const editingUser = route.params?.user;

  const [form, setForm] = useState({
    id: '',
    nome:'',
    telefone:'', 
    cpf:'', 
    cep:'',
    logradouro:'',
    bairro:'', 
    cidade:'', 
    uf:''
  });

  useEffect(() => {
    if (mode === 'edit' && editingUser) {
      setForm(editingUser);
    }
  }, []);

  function setField(field, value){
    setForm(prev => ({ ...prev, [field]: value }));
  }

  async function onCepChange(cep){
    setField('cep', cep);
    const only = cep.replace(/\D/g, '');
    if (only.length === 8){
      try {
        const addr = await fetchAddressByCep(only);
        setForm(prev => ({ ...prev, ...addr, cep: only }));
      } catch(e){
        window.alert(`CEP: ${e.message || 'Erro buscando CEP'}`);
      }
    }
  }

  async function handleSave(){
    if (!form.nome.trim()) return window.alert('Validação: Nome é obrigatório');
    if (!form.cpf.trim()) return window.alert('Validação: CPF é obrigatório');

    const users = await getUsers();

    if (mode === 'edit'){
      const updated = users.map(u => u.id === form.id ? form : u);
      await saveUsers(updated);
      window.alert('Sucesso: Usuário atualizado');
    } else {
      const id = generateId();
      const novo = { ...form, id };
      const updated = [novo, ...users];
      await saveUsers(updated);
      window.alert('Sucesso: Usuário cadastrado');
    }

    navigation.goBack();
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TextInput 
        placeholder="Nome completo" 
        value={form.nome} 
        onChangeText={t => setField('nome', t)} 
        style={styles.input} 
      />
      <TextInput 
        placeholder="Telefone" 
        value={form.telefone} 
        onChangeText={t => setField('telefone', t)} 
        style={styles.input} 
        keyboardType="phone-pad" 
      />
      <TextInput 
        placeholder="CPF" 
        value={form.cpf} 
        onChangeText={t => setField('cpf', t)} 
        style={styles.input} 
        keyboardType="numeric" 
      />
      <TextInput 
        placeholder="CEP" 
        value={form.cep} 
        onChangeText={t => onCepChange(t)} 
        style={styles.input} 
        keyboardType="numeric" 
      />
      <TextInput 
        placeholder="Logradouro" 
        value={form.logradouro} 
        onChangeText={t => setField('logradouro', t)} 
        style={styles.input} 
      />
      <TextInput 
        placeholder="Bairro" 
        value={form.bairro} 
        onChangeText={t => setField('bairro', t)} 
        style={styles.input} 
      />
      <TextInput 
        placeholder="Cidade" 
        value={form.cidade} 
        onChangeText={t => setField('cidade', t)} 
        style={styles.input} 
      />
      <TextInput 
        placeholder="UF" 
        value={form.uf} 
        onChangeText={t => setField('uf', t)} 
        style={styles.input} 
        maxLength={2} 
      />
      
      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>
          {mode === 'edit' ? 'Atualizar' : 'Salvar'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{ 
    padding:16, 
    backgroundColor:'#ffe6f2', 
    flexGrow:1 
  },
  input:{ 
    borderWidth:1, 
    borderColor:'#f48fb1', 
    backgroundColor:'#fff', 
    padding:10, 
    borderRadius:8, 
    marginBottom:10 
  },
  button:{
    backgroundColor:'#ad1457',
    borderRadius:10,
    paddingVertical:12,
    alignItems:'center',
    marginTop:10
  },
  buttonText:{
    color:'#fff',
    fontWeight:'bold',
    fontSize:16
  }
});
