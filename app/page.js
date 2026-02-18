'use client'

import React, { useEffect, useState } from 'react'

const Todo = () => {
  const [todos, settodos] = useState([])
  const [input, setinput] = useState("")


  useEffect(() => {
    const storedTodo = localStorage.getItem("todos")

    if (storedTodo) {
      settodos(JSON.parse(storedTodo))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])



  function addTodo() {
    if (input.trim() === "") return

    const newTodo = {
      id: Date.now(),
      task: input,
      completed: false
    }

    settodos([...todos, newTodo])
    setinput("")
  }

  function delTodo(id) {
    settodos(todos.filter((todo) => todo.id !== id))
  }

  function markTodo(id) {

    settodos(todos.map((todo) =>
      todo.id == id
        ? { ...todo, completed: !todo.completed }
        : { ...todo, completed: false }
    ))

  }

  const total = todos.length
  const completedTodo = todos.filter((todo) => todo.completed).length
  const pending = total - completedTodo

  return (
    <div>
      <h1>My Todo's</h1>
      <div>
        <p>Total Task: {total}</p>
        <p>Completed Task: {completedTodo}</p>
        <p>Pending Task: {pending}</p>
      </div>
      <div>
        <input type="text" value={input} onChange={(e) => setinput(e.target.value)} />
        <button onClick={addTodo}>Add</button>
      </div>
      <div>
        <ul>
          {todos.map((todo) =>
            <li>
              <input type="checkbox" checked={todo.completed} onChange={() => markTodo(todo.id)} />
              <span>{todo.task}</span>
              <span><button onClick={() => delTodo(todo.id)}>Delete</button></span>
            </li>
          )}
        </ul>
      </div>
    </div>
  )
}

export default Todo