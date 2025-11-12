import React from 'react';

function TodoItem({ todo }) {
  return (
    <div 
      style={{
        border: '1px solid #e7e2e2ff',
        padding: '15px',
        margin: '10px auto',
        width: '300px',
        borderRadius: '5px',
        backgroundColor: todo.completed ? '#2fa749ff' : '#d63542ff'
      }}
    >
      <h3>{todo.title}</h3>
      <p>Status: {todo.completed ? "Completed ✅" : "Pending ⏳"}</p>
    </div>
  );
}

export default TodoItem;