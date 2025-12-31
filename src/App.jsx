import React, { useState } from "react";
import { useTodoLogic } from "./useTodoLogic";

function App() {
  const {
    todos,
    mainTasks,
    completedTasks,
    progress,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
  } = useTodoLogic();

  // States for Input
  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const [parentId, setParentId] = useState(null);

  // States for Editing
  const [editingId, setEditingId] = useState(null);
  const [editTask, setEditTask] = useState("");
  const [editDate, setEditDate] = useState("");

  const handleSubmission = (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    addTodo(task, date, parentId);
    setTask("");
    setDate("");
    setParentId(null);
  };

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditTask(todo.text);
    setEditDate(todo.date);
  };

  const saveEdit = () => {
    updateTodo(editingId, editTask, editDate);
    setEditingId(null);
  };

  return (
    <div className="container-fluid py-4">
      <div className="full-screen-wrapper">
        <div className="todo-header text-center mb-4">
          <h1>TODOS</h1>
        </div>

        {/* Stats Section */}
        <div className="row g-4 mb-4">
          <div className="col-md-4">
            <div className="card stat-card p-4 shadow-sm text-center border-2">
              <h5 className="text-primary small fw-bold">Total</h5>
              <h2 className="display-5 fw-bold">{mainTasks.length}</h2>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card stat-card p-4 shadow-sm text-center border-2">
              <h5 className="text-success small fw-bold">Completed</h5>
              <h2 className="display-5 fw-bold">{completedTasks}</h2>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card stat-card p-4 shadow-sm text-center border-2">
              <h5 className="text-info small fw-bold">Progress</h5>
              <h2 className="display-5 fw-bold">{progress}%</h2>
            </div>
          </div>
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSubmission}
          className="row g-3 mb-4 justify-content-center"
        >
          <div className="col-lg-6">
            <input
              type="text"
              className="form-control form-control-lg border-primary"
              placeholder={parentId ? "Adding subtask..." : "Add task..."}
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />
          </div>
          <div className="col-lg-3">
            <input
              type="date"
              className="form-control form-control-lg border-primary"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div className="col-lg-2 d-grid">
            <button className="btn btn-primary btn-lg shadow">Add</button>
          </div>
        </form>

        {/* List Section */}
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th className="py-3 px-4 w-50">TASK</th>
                <th>DUE DATE</th>
                <th>STATUS</th>
                <th className="text-end px-4">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {mainTasks.map((item) => (
                <React.Fragment key={item.id}>
                  <tr>
                    <td className="px-4">
                      {editingId === item.id ? (
                        <input
                          className="form-control"
                          value={editTask}
                          onChange={(e) => setEditTask(e.target.value)}
                        />
                      ) : (
                        <span
                          className={
                            item.completed
                              ? "text-decoration-line-through text-muted"
                              : "fw-bold"
                          }
                        >
                          {item.text}
                        </span>
                      )}
                    </td>
                    <td>
                      {editingId === item.id ? (
                        <input
                          type="date"
                          className="form-control"
                          value={editDate}
                          onChange={(e) => setEditDate(e.target.value)}
                        />
                      ) : (
                        item.date
                      )}
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          item.completed ? "bg-success" : "bg-warning text-dark"
                        }`}
                      >
                        {item.completed ? "Done" : "Pending"}
                      </span>
                    </td>
                    <td className="text-end px-4">
                      {editingId === item.id ? (
                        <button
                          className="btn btn-sm btn-dark me-2"
                          onClick={saveEdit}
                        >
                          Save
                        </button>
                      ) : (
                        <>
                          <button
                            className="btn btn-sm btn-outline-info me-2"
                            onClick={() => setParentId(item.id)}
                          >
                            + Sub
                          </button>
                          <button
                            className="btn btn-sm btn-outline-secondary me-2"
                            onClick={() => startEdit(item)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-sm btn-success me-2"
                            onClick={() => toggleTodo(item.id)}
                          >
                            ✓
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => deleteTodo(item.id)}
                          >
                            🗑
                          </button>
                        </>
                      )}
                    </td>
                  </tr>

                  {/* Subtasks */}
                  {todos
                    .filter((s) => s.parentId === item.id)
                    .map((sub) => (
                      <tr key={sub.id} className="subtask-row">
                        <td className="ps-5">
                          {editingId === sub.id ? (
                            <input
                              className="form-control"
                              value={editTask}
                              onChange={(e) => setEditTask(e.target.value)}
                            />
                          ) : (
                            `↳ ${sub.text}`
                          )}
                        </td>
                        <td className="small">
                          {editingId === sub.id ? (
                            <input
                              type="date"
                              className="form-control"
                              value={editDate}
                              onChange={(e) => setEditDate(e.target.value)}
                            />
                          ) : (
                            sub.date
                          )}
                        </td>
                        <td>
                          <span className="badge bg-light text-dark border">
                            Sub
                          </span>
                        </td>
                        <td className="text-end px-4">
                          {editingId === sub.id ? (
                            <button
                              className="btn btn-sm btn-dark me-2"
                              onClick={saveEdit}
                            >
                              Save
                            </button>
                          ) : (
                            <>
                              <button
                                className="btn btn-sm text-secondary me-2"
                                onClick={() => startEdit(sub)}
                              >
                                Edit
                              </button>
                              <button
                                className="btn btn-sm text-success me-2"
                                onClick={() => toggleTodo(sub.id)}
                              >
                                ✓
                              </button>
                              <button
                                className="btn btn-sm text-danger"
                                onClick={() => deleteTodo(sub.id)}
                              >
                                🗑
                              </button>
                            </>
                          )}
                        </td>
                      </tr>
                    ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;
