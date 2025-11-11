import axios from 'axios';

export async function fetchAddressByCep(cep){
  try {
    const clean = cep.replace(/\D/g, '');
    if (clean.length !== 8) throw new Error('CEP inválido');
    const res = await axios.get(`https://viacep.com.br/ws/${clean}/json/`);
    if (res.data && !res.data.erro) {
      return {
        logradouro: res.data.logradouro || '',
        bairro: res.data.bairro || '',
        cidade: res.data.localidade || '',
        uf: res.data.uf || ''
      };
    } else {
      throw new Error('CEP não encontrado');
    }
  } catch (e) {
    throw e;
  }
}
  