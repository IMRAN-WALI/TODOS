import { useState, useEffect } from "react";

export const useTodoLogic = () => {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("boot-todos");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("boot-todos", JSON.stringify(todos));
  }, [todos]);

  const mainTasks = todos.filter((t) => !t.parentId);
  const completedTasks = mainTasks.filter((t) => t.completed).length;
  const progress =
    mainTasks.length > 0
      ? Math.round((completedTasks / mainTasks.length) * 100)
      : 0;

  const addTodo = (task, date, parentId) => {
    const newTodo = {
      id: Date.now(),
      text: task,
      date: date || "No Date",
      completed: false,
      parentId: parentId,
    };
    setTodos([...todos, newTodo]);
  };

  // NAYA FEATURE: Edit/Update Logic
  const updateTodo = (id, newText, newDate) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, text: newText, date: newDate } : t
      )
    );
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id && t.parentId !== id));
  };

  return {
    todos,
    mainTasks,
    completedTasks,
    progress,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
  };
};
