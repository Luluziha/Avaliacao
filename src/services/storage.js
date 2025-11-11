import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@meuapp_users';

export async function getUsers(){
  try {
    const json = await AsyncStorage.getItem(KEY);
    return json ? JSON.parse(json) : [];
  } catch (e) {
    console.error('Erro lendo usuários', e);
    return [];
  }
}

export async function saveUsers(users){
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(users));
  } catch (e) {
    console.error('Erro salvando usuários', e);
    throw e;
  }
}
