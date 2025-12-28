import React, { useState } from "react";

export default function TodoPage() {
    const [tasks, setTasks] = useState([
        {
            title: "Go to the gym",
            due: "2025-12-28",
            duration: null,
            status: "pending", // pending | done | missed
        },
        {
            title: "Eat protein 20g",
            due: "2026-01-02",
            duration: null,
            status: "pending",
        },
        {
            title: "Read a book",
            due: "2026-01-03",
            duration: "1h",
            status: "pending",
        },
        {
            title: "Send CV",
            due: "2026-01-04",
            duration: "2h",
            status: "pending",
        },
        {
            title: "Build an app for the event",
            due: "2026-01-06",
            duration: "3h",
            status: "pending",
        },
    ]);

    const [newTask, setNewTask] = useState({
        title: "",
        due: "",
        duration: "",
    });

    const addTask = () => {
        if (!newTask.title || !newTask.due) return;

        setTasks((prev) => [
            ...prev,
            {
                title: newTask.title,
                due: newTask.due,
                duration: newTask.duration || null,
                status: "pending",
            },
        ]);

        setNewTask({ title: "", due: "", duration: "" });
    };

    const removeTask = (index) => {
        setTasks((prev) => prev.filter((_, i) => i !== index));
    };

    const toggleDone = (index) => {
        setTasks((prev) =>
            prev.map((task, i) =>
                i === index
                    ? { ...task, status: task.status === "done" ? "pending" : "done" }
                    : task
            )
        );
    };

    return (
        <div className="min-h-screen bg-gray-100 p-4 sm:p-6">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
                    My To‑Do List
                </h1>

                {/* Add task form */}
                <div className="bg-white rounded-2xl shadow-md p-4 mb-6 flex flex-col gap-3">
                    <input
                        type="text"
                        placeholder="Task title"
                        value={newTask.title}
                        onChange={(e) =>
                            setNewTask({ ...newTask, title: e.target.value })
                        }
                        className="border rounded-xl p-2"
                    />

                    <input
                        type="date"
                        value={newTask.due}
                        onChange={(e) =>
                            setNewTask({ ...newTask, due: e.target.value })
                        }
                        className="border rounded-xl p-2"
                    />

                    <input
                        type="text"
                        placeholder="Duration (optional, e.g. 2h)"
                        value={newTask.duration}
                        onChange={(e) =>
                            setNewTask({ ...newTask, duration: e.target.value })
                        }
                        className="border rounded-xl p-2"
                    />

                    <button
                        onClick={addTask}
                        className="bg-blue-600 text-white rounded-xl py-2 font-medium hover:bg-blue-700 transition"
                    >
                        + Add Task
                    </button>
                </div>

                {/* One card per line */}
                <div className="flex flex-col gap-4">
                    {Object.entries(
                        [...tasks]
                            .sort((a, b) => new Date(a.due).getTime() - new Date(b.due).getTime())
                            .reduce((groups, task) => {
                                if (!groups[task.due]) groups[task.due] = [];
                                groups[task.due].push(task);
                                return groups;
                            }, {})
                    ).map(([date, dayTasks]) => (
                        <div key={date} className="flex flex-col gap-3">
                            {/* Date separator */}
                            <h2 className="text-xl font-bold text-gray-800 mt-6 mb-2">
                                {date}
                            </h2>

                            {dayTasks.map((task, index) => {
                                const cardColor =
                                    task.status === "done"
                                        ? "bg-green-100 border-green-400"
                                        : task.status === "missed"
                                            ? "bg-red-100 border-red-400"
                                            : "bg-white border-gray-200";

                                return (
                                    <div
                                        key={index}
                                        className={`rounded-2xl shadow-md p-4 border ${cardColor}`}
                                    >
                                        <div className="flex justify-between items-start gap-4">
                                            <div className="flex-1">
                                                <h3 className="text-lg font-semibold">{task.title}</h3>
                                                {task.duration && (
                                                    <p className="text-lg font-semibold text-gray-600 mt-1">
                                                        {task.duration}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="flex flex-col gap-2 items-end">
                                                {task.status !== "missed" && (
                                                    <button
                                                        onClick={() => toggleDone(tasks.indexOf(task))}
                                                        className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                                                            task.status === "done"
                                                                ? "bg-gray-600 text-white hover:bg-gray-700"
                                                                : "bg-blue-600 text-white hover:bg-blue-700"
                                                        }`}
                                                    >
                                                        {task.status === "done" ? "Undo" : "Done"}
                                                    </button>
                                                )}

                                                <button
                                                    onClick={() => removeTask(tasks.indexOf(task))}
                                                    className="text-red-600 text-sm font-medium hover:underline"
                                                >
                                                    Remove
                                                </button>

                                                {task.status === "done" && (
                                                    <span className="text-green-700 font-semibold">
                            ✓ Completed
                          </span>
                                                )}

                                                {task.status === "missed" && (
                                                    <span className="text-red-700 font-semibold">
                            ✕ Missed
                          </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
