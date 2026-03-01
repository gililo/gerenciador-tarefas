import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase";

// Nome da coleção no Firestore
const COLLECTION = "tarefas";

// Retorna a referência da coleção ordenada por data de criação
const tarefasRef = () =>
  query(collection(db, COLLECTION), orderBy("criadaEm", "desc"));

// Escuta mudanças em tempo real no Firestore.
// onSnapshot dispara o callback toda vez que os dados mudam.
// Retorna uma função para cancelar a escuta (usado no useEffect).
export function escutarTarefas(callback) {
  return onSnapshot(tarefasRef(), (snapshot) => {
    const tarefas = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    callback(tarefas);
  });
}

// Adiciona uma nova tarefa no Firestore
export async function adicionarTarefa(texto, vencimento) {
  await addDoc(collection(db, COLLECTION), {
    texto,
    concluida: false,
    // vencimento é opcional — salva null se não for informado
    vencimento: vencimento || null,
    // serverTimestamp() usa o horário do servidor, não do cliente
    criadaEm: serverTimestamp(),
  });
}

// Alterna o estado de concluída/pendente de uma tarefa
export async function alternarTarefa(id, concluida) {
  await updateDoc(doc(db, COLLECTION, id), { concluida: !concluida });
}

// Deleta uma tarefa pelo ID
export async function deletarTarefa(id) {
  await deleteDoc(doc(db, COLLECTION, id));
}