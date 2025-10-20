import { useState, useEffect } from "react";
import { db } from "./firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  // CREATE
  const addTodo = async (e) => {
    e.preventDefault();
    if (input.trim() === "") {
      alert("Masukkan todo terlebih dahulu!");
      return;
    }

    try {
      await addDoc(collection(db, "todos"), {
        text: input.trim(),
        completed: false,
        timestamp: serverTimestamp(),
      });
      setInput("");
    } catch (error) {
      console.error("Gagal menambah todo:", error);
    }
  };

  // READ
  useEffect(() => {
    const q = query(collection(db, "todos"), orderBy("timestamp", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const todosArray = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setTodos(todosArray);
    });
    return () => unsubscribe();
  }, []);

  // UPDATE
  const toggleComplete = async (todo) => {
    const todoRef = doc(db, "todos", todo.id);
    await updateDoc(todoRef, { completed: !todo.completed });
  };

  // DELETE
  const deleteTodo = async (id) => {
    await deleteDoc(doc(db, "todos", id));
  };

  return (
    <div className="app-container">
      <div className="todo-card">
        <h1 className="title">🌿 Malf Todo</h1>
        <p className="subtitle">Kelola aktivitasmu dengan tenang dan fokus</p>

        <form onSubmit={addTodo} className="todo-form">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tulis todo baru..."
            className="todo-input"
          />
          <button type="submit" className="add-btn">
            Tambah
          </button>
        </form>

        <ul className="todo-list">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className={`todo-item ${todo.completed ? "completed" : ""}`}
            >
              <span
                onClick={() => toggleComplete(todo)}
                className="todo-text"
              >
                {todo.text}
              </span>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="delete-btn"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>

        {todos.length === 0 && (
          <p className="empty-msg">Belum ada todo — yuk mulai satu langkah.</p>
        )}
      </div>
    </div>
  );
}

export default App;
