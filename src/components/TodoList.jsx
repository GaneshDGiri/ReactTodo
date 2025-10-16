import React, { useState } from 'react';
import './TodoList.css';

function TodoList() {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState('');
    const [editTaskId, setEditTaskId] = useState(null); // To track which task is being edited
    const [editTaskText, setEditTaskText] = useState(''); // To hold the edited text

    // Add task
    const addTask = () => {
        if (newTask.trim() !== '') {
            const newId = Date.now();
            setTasks([...tasks, { id: newId, text: newTask.trim(), isCompleted: false }]);
            setNewTask('');
        }
    };

    // Delete task
    const deleteTask = (taskId) => {
        setTasks(tasks.filter(task => task.id !== taskId));
    };

    // Toggle completion
    const toggleComplete = (taskId) => {
        setTasks(
            tasks.map(task =>
                task.id === taskId ? { ...task, isCompleted: !task.isCompleted } : task
            )
        );
    };

    // Start editing a task
    const startEditTask = (task) => {
        setEditTaskId(task.id);
        setEditTaskText(task.text);
    };

    // Save edited task
    const updateTask = (taskId) => {
        setTasks(
            tasks.map(task =>
                task.id === taskId ? { ...task, text: editTaskText } : task
            )
        );
        setEditTaskId(null);
        setEditTaskText('');
    };

    // Handle Enter key for adding new task
    const handleKeyDown = (event) => {
        if (event.key === 'Enter') {
            if (editTaskId !== null) {
                updateTask(editTaskId);
            } else {
                addTask();
            }
        }
    };

    return (
        <div className="todo-container">
            <h1>Simple To-Do List</h1>

            <div className="input-section">
                <input
                    type="text"
                    placeholder="Add a new task..."
                    value={editTaskId !== null ? editTaskText : newTask}
                    onChange={(e) => {
                        editTaskId !== null ? setEditTaskText(e.target.value) : setNewTask(e.target.value);
                    }}
                    onKeyDown={handleKeyDown}
                />
                {editTaskId !== null ? (
                    <button onClick={() => updateTask(editTaskId)}>Update</button>
                ) : (
                    <button onClick={addTask}>Add Task</button>
                )}
            </div>

            <ul className="task-list">
                {tasks.map(task => (
                    <li
                        key={task.id}
                        className={`task-item ${task.isCompleted ? 'completed' : ''}`}
                    >
                        <span
                            onClick={() => toggleComplete(task.id)}
                            className="task-text"
                            style={{ textDecoration: task.isCompleted ? 'line-through' : 'none' }}
                        >
                            {task.text}
                        </span>

                        <div>
                            <button onClick={() => startEditTask(task)} className="update-btn">
                                ✏️ Edit
                            </button>
                            <button onClick={() => deleteTask(task.id)} className="delete-btn">
                                🗑️ Delete
                            </button>
                        </div>
                    </li>
                ))}
            </ul>

            {tasks.length === 0 && <p className="empty-message">Your list is clear! Add some tasks.</p>}
        </div>
    );
}

export default TodoList;

           