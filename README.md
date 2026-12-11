# Personal Task Tracker

A small JavaScript task manager developed for ENI078112 Software Engineering Methods – Lab 2.

## Features
- Add a task with a non-empty title.
- Mark an existing task as completed.
- Delete an existing task.
- View the current task list through the `getTasks()` method.

## Requirements
- Node.js 18 or later (recommended).

## Run the tests
```bash
npm test
```

## Example usage
```javascript
const TaskManager = require("./src/task-manager");

const tracker = new TaskManager();
const task = tracker.addTask("Complete Lab 2");
tracker.completeTask(task.id);
console.log(tracker.getTasks());
tracker.deleteTask(task.id);
```

## Project note
Tasks are stored in memory. They are reset when the program exits; persistent database storage is outside the scope of this lab.
