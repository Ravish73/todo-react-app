import { useState } from "react";
import "./App.css";

function App() {
  const [toDo, setToDo] = useState([]);
  const [Text, setText] = useState("");

  function AddToDo() {
    setToDo([...toDo, Text]);

    setText("");
  }

  function deleteTodo(indexValue) {
    const updatedTodos = toDo.filter((item, index) => index !== indexValue);

    setToDo(updatedTodos);
  }
  return (
    <div className="container">
      <h1 className="title">To do APP</h1>

      <div className="input-section">
        <input
          placeholder="Enter To DO"
          type="text"
          onChange={(e) => setText(e.target.value)}
        />

        <button onClick={AddToDo}>Add To</button>
      </div>

      <div className="todo-list">
        {toDo.map((item, index) => (
          <div className="todo-item" key={index}>
            <span>{item}</span>
            <button className="delete-btn" onClick={() => deleteTodo(index)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
