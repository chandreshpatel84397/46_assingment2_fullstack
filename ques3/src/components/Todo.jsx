import { useState } from "react";

function Todo() {

    const [task, setTask] = useState("");
    const [todos, setTodos] = useState([]);

    const addTodo = () => {

        if (task.trim() === "") {
            return;
        }

        const newTodo = {
            id: Date.now(),
            text: task,
            completed: false
        };

        setTodos([...todos, newTodo]);
        setTask("");
    };

    const deleteTodo = (id) => {

        setTodos(
            todos.filter((todo) => todo.id !== id)
        );
    };

    const completeTodo = (id) => {

        setTodos(
            todos.map((todo) =>
                todo.id === id
                    ? {
                        ...todo,
                        completed: !todo.completed
                    }
                    : todo
            )
        );
    };

    return (

        <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center">

            <div className="card shadow p-4" style={{ width: "500px" }}>

                <h1 className="text-center mb-4">
                    To Do App
                </h1>

                <div className="input-group mb-4">

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Enter a task"
                        value={task}
                        onChange={(e) => setTask(e.target.value)}
                    />

                    <button
                        className="btn btn-primary"
                        onClick={addTodo}
                    >
                        Add
                    </button>

                </div>

                <ul className="list-group">

                    {todos.map((todo) => (

                        <li
                            key={todo.id}
                            className="list-group-item d-flex justify-content-between align-items-center"
                        >

                            <span
                                onClick={() => completeTodo(todo.id)}
                                style={{
                                    cursor: "pointer",
                                    textDecoration: todo.completed
                                        ? "line-through"
                                        : "none"
                                }}
                            >
                                {todo.text}
                            </span>

                            <button
                                className="btn btn-danger btn-sm"
                                onClick={() => deleteTodo(todo.id)}
                            >
                                Delete
                            </button>

                        </li>

                    ))}

                </ul>

            </div>

        </div>
    );
}

export default Todo;