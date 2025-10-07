"use client";

import React, { useState, useEffect } from "react";
import styles from "./TodoApp.module.css";

interface Task {
	id: number;
	title: string;
	description: string;
	completed: boolean;
	createdAt: Date;
}

type FilterStatus = "all" | "active" | "completed";

const TodoApp: React.FC = () => {
	const [tasks, setTasks] = useState<Task[]>([]);
	const [newTask, setNewTask] = useState({ title: "", description: "" });
	const [editingTask, setEditingTask] = useState<Task | null>(null);
	const [filter, setFilter] = useState<FilterStatus>("all");
	const [nextId, setNextId] = useState(1);

	// Load tasks from localStorage on component mount
	useEffect(() => {
		const savedTasks = localStorage.getItem("todo-tasks");
		const savedNextId = localStorage.getItem("todo-next-id");

		if (savedTasks) {
			const parsedTasks = JSON.parse(savedTasks).map((task: any) => ({
				...task,
				createdAt: new Date(task.createdAt),
			}));
			setTasks(parsedTasks);
		}

		if (savedNextId) {
			setNextId(parseInt(savedNextId, 10));
		}
	}, []);

	// Save tasks to localStorage whenever tasks change
	useEffect(() => {
		localStorage.setItem("todo-tasks", JSON.stringify(tasks));
		localStorage.setItem("todo-next-id", nextId.toString());
	}, [tasks, nextId]);

	const addTask = (e: React.FormEvent) => {
		e.preventDefault();
		if (newTask.title.trim()) {
			const task: Task = {
				id: nextId,
				title: newTask.title.trim(),
				description: newTask.description.trim(),
				completed: false,
				createdAt: new Date(),
			};
			setTasks([...tasks, task]);
			setNextId(nextId + 1);
			setNewTask({ title: "", description: "" });
		}
	};

	const updateTask = (e: React.FormEvent) => {
		e.preventDefault();
		if (editingTask && editingTask.title.trim()) {
			setTasks(
				tasks.map((task) =>
					task.id === editingTask.id
						? {
								...editingTask,
								title: editingTask.title.trim(),
								description: editingTask.description.trim(),
						  }
						: task
				)
			);
			setEditingTask(null);
		}
	};

	const deleteTask = (id: number) => {
		setTasks(tasks.filter((task) => task.id !== id));
	};

	const toggleTask = (id: number) => {
		setTasks(
			tasks.map((task) =>
				task.id === id ? { ...task, completed: !task.completed } : task
			)
		);
	};

	const startEditing = (task: Task) => {
		setEditingTask({ ...task });
	};

	const cancelEditing = () => {
		setEditingTask(null);
	};

	const filteredTasks = tasks.filter((task) => {
		switch (filter) {
			case "active":
				return !task.completed;
			case "completed":
				return task.completed;
			default:
				return true;
		}
	});

	const completedCount = tasks.filter((task) => task.completed).length;
	const activeCount = tasks.length - completedCount;

	return (
		<div className={styles.container}>
			<header className={styles.header}>
				<h1 className={styles.title}>Todo App</h1>
				<div className={styles.stats}>
					<span className={styles.stat}>Total: {tasks.length}</span>
					<span className={styles.stat}>Active: {activeCount}</span>
					<span className={styles.stat}>Completed: {completedCount}</span>
				</div>
			</header>

			<div className={styles.filters}>
				<button
					className={`${styles.filterBtn} ${
						filter === "all" ? styles.active : ""
					}`}
					onClick={() => setFilter("all")}
				>
					All
				</button>
				<button
					className={`${styles.filterBtn} ${
						filter === "active" ? styles.active : ""
					}`}
					onClick={() => setFilter("active")}
				>
					Active
				</button>
				<button
					className={`${styles.filterBtn} ${
						filter === "completed" ? styles.active : ""
					}`}
					onClick={() => setFilter("completed")}
				>
					Completed
				</button>
			</div>

			<form onSubmit={addTask} className={styles.addForm}>
				<div className={styles.inputGroup}>
					<input
						type="text"
						placeholder="Add a new task..."
						value={newTask.title}
						onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
						className={styles.titleInput}
						required
					/>
					<textarea
						placeholder="Description (optional)"
						value={newTask.description}
						onChange={(e) =>
							setNewTask({ ...newTask, description: e.target.value })
						}
						className={styles.descriptionInput}
						rows={2}
					/>
				</div>
				<button type="submit" className={styles.addBtn}>
					Add Task
				</button>
			</form>

			<div className={styles.taskList}>
				{filteredTasks.length === 0 ? (
					<div className={styles.emptyState}>
						{filter === "all"
							? "No tasks yet. Add one above!"
							: filter === "active"
							? "No active tasks!"
							: "No completed tasks!"}
					</div>
				) : (
					filteredTasks.map((task) => (
						<div
							key={task.id}
							className={`${styles.task} ${
								task.completed ? styles.completed : ""
							}`}
						>
							{editingTask && editingTask.id === task.id ? (
								<form onSubmit={updateTask} className={styles.editForm}>
									<div className={styles.inputGroup}>
										<input
											type="text"
											value={editingTask.title}
											onChange={(e) =>
												setEditingTask({
													...editingTask,
													title: e.target.value,
												})
											}
											className={styles.titleInput}
											required
										/>
										<textarea
											value={editingTask.description}
											onChange={(e) =>
												setEditingTask({
													...editingTask,
													description: e.target.value,
												})
											}
											className={styles.descriptionInput}
											rows={2}
										/>
									</div>
									<div className={styles.editActions}>
										<button type="submit" className={styles.saveBtn}>
											Save
										</button>
										<button
											type="button"
											onClick={cancelEditing}
											className={styles.cancelBtn}
										>
											Cancel
										</button>
									</div>
								</form>
							) : (
								<>
									<div className={styles.taskContent}>
										<div className={styles.taskHeader}>
											<h3 className={styles.taskTitle}>{task.title}</h3>
											<div className={styles.taskActions}>
												<button
													onClick={() => startEditing(task)}
													className={styles.editBtn}
													title="Edit task"
												>
													✏️
												</button>
												<button
													onClick={() => deleteTask(task.id)}
													className={styles.deleteBtn}
													title="Delete task"
												>
													🗑️
												</button>
											</div>
										</div>
										{task.description && (
											<p className={styles.taskDescription}>
												{task.description}
											</p>
										)}
										<div className={styles.taskMeta}>
											<span className={styles.taskDate}>
												Created: {task.createdAt.toLocaleDateString()}
											</span>
										</div>
									</div>
									<button
										onClick={() => toggleTask(task.id)}
										className={`${styles.completeBtn} ${
											task.completed ? styles.completed : ""
										}`}
										title={
											task.completed ? "Mark as incomplete" : "Mark as complete"
										}
									>
										{task.completed ? "✓" : "○"}
									</button>
								</>
							)}
						</div>
					))
				)}
			</div>
		</div>
	);
};

export default TodoApp;
