/*// src/services/firebaseUsers.js
import { db } from "./firebaseConfig";
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  updateDoc
} from "firebase/firestore";

const usersCollection = collection(db, "users");

// 🔹 Buscar todos os usuários do Firestore
export async function getUsers() {
  const snapshot = await getDocs(usersCollection);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}

// 🔹 Adicionar um novo usuário
export async function addUser(user) {
  await addDoc(usersCollection, user);
}

// 🔹 Atualizar um usuário existente
export async function updateUser(id, user) {
  const userDoc = doc(db, "users", id);
  await updateDoc(userDoc, user);
}

// 🔹 Deletar um usuário
export async function deleteUser(id) {
  const userDoc = doc(db, "users", id);
  await deleteDoc(userDoc);*/
//deu errado
