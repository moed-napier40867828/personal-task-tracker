/**
 * Personal Task Tracker
 * A small in-memory task manager for the Software Engineering Methods Lab 2.
 */

class TaskManager {
  constructor() {
    this.tasks = [];
    this.nextId = 1;
  }

  addTask(title) {
    if (typeof title !== "string" || title.trim() === "") {
      throw new Error("Task title cannot be empty.");
    }

const task = {
  id: this.nextId++,
  title: title.trim(),
  createdAt: new Date().toISOString(),
  completed: false
};

    this.tasks.push(task);
    return task;
  }

completeTask(id) {
  const task = this.findTask(id);
  if (!task) return false;

  task.completed = true;
  task.completedAt = new Date().toISOString();
  return true;
}

deleteTask(id) {
  const index = this.tasks.findIndex(task => task.id === Number(id));
  if (index === -1) return false;

  const deletedTask = this.tasks.splice(index, 1)[0];
  return deletedTask;
}

  getTasks() {
    return this.tasks.map(task => ({ ...task }));
  }

  findTask(id) {
    return this.tasks.find(task => task.id === Number(id));
  }
}

module.exports = TaskManager;
