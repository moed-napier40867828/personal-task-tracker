const test = require("node:test");
const assert = require("node:assert/strict");
const TaskManager = require("../src/task-manager");

test("adds a task with a unique ID and pending status", () => {
  const manager = new TaskManager();
  const task = manager.addTask("Prepare lab report");

  assert.equal(task.id, 1);
  assert.equal(task.title, "Prepare lab report");
  assert.equal(task.completed, false);
});

test("rejects an empty task title", () => {
  const manager = new TaskManager();
  assert.throws(() => manager.addTask("   "), /cannot be empty/i);
});

test("marks an existing task as completed", () => {
  const manager = new TaskManager();
  const task = manager.addTask("Study Git");
  assert.equal(manager.completeTask(task.id), true);
  assert.equal(manager.getTasks()[0].completed, true);
});

test("returns false when completing a missing task", () => {
  const manager = new TaskManager();
  assert.equal(manager.completeTask(99), false);
});

test("deletes an existing task", () => {
  const manager = new TaskManager();
  const task = manager.addTask("Submit assignment");
  assert.equal(manager.deleteTask(task.id), true);
  assert.equal(manager.getTasks().length, 0);
});

test("returns false when deleting a missing task", () => {
  const manager = new TaskManager();
  assert.equal(manager.deleteTask(99), false);
});
