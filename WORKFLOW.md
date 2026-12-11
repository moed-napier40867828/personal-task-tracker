# Lab 2 GitHub workflow

Replace `<YOUR-GITHUB-USERNAME>` with your GitHub username and use the repository URL shown by GitHub.

## Part A – Repository setup
Create a **public** GitHub repository named `personal-task-tracker`. Do not initialise it with a README.

```bash
git init
git add .
git commit -m "Initial project setup"
git branch -M main
git remote add origin https://github.com/<YOUR-GITHUB-USERNAME>/personal-task-tracker.git
git push -u origin main
```

## Part B – Git Flow branches
```bash
git checkout -b develop
git push -u origin develop
git checkout -b release/v1.0
git push -u origin release/v1.0
git checkout develop
```

## Part C – Create these GitHub Issues
Create each issue through the repository's **Issues** tab. Assign each issue to yourself and apply the `feature` label (create the label if needed).

### Issue 1: Add new task
**User story:** As a user, I want to add tasks so that I can organise my work.

**Acceptance criteria:**
- The user can add a task with a title.
- The task receives a unique ID.
- The task starts with pending status.
- Empty titles are rejected.

### Issue 2: Mark task as completed
**User story:** As a user, I want to mark tasks as completed so that I can track my progress.

**Acceptance criteria:**
- The user can mark an existing task as completed.
- The task status changes to completed.
- A missing task is handled without crashing the application.

### Issue 3: Delete a task
**User story:** As a user, I want to delete tasks so that I can remove tasks I no longer need.

**Acceptance criteria:**
- The user can delete an existing task by ID.
- The deleted task no longer appears in the task list.
- A missing task is handled without crashing the application.

## Part D – Feature branches and commits
The lab asks for a separate feature branch for each issue. Start each branch from `develop`, implement that feature, commit, and push it.

The supplied `src/task-manager.js` contains the complete implementation. To demonstrate the requested incremental workflow, use the following practical approach:
1. Start from `develop`.
2. Create `feature/task-addition`, commit the initial project files (or the add-task implementation), and push.
3. Create a Pull Request into `develop` and merge it.
4. Repeat from the updated `develop` for `feature/task-completion`.
5. Repeat for `feature/delete-task`.

If you already pushed the complete implementation in Part A, do not pretend that later feature branches contain separate implementation work. Instead, make a small, meaningful improvement for each feature on its own branch, or reset/rebuild the commits with your tutor's approval.

Useful commands:
```bash
git checkout develop
git pull origin develop
git checkout -b feature/task-addition
# Make the relevant change, then:
git add .
git commit -m "Add task creation functionality"
git push -u origin feature/task-addition
```

After its Pull Request is merged:
```bash
git checkout develop
git pull origin develop
git branch -d feature/task-addition
git push origin --delete feature/task-addition
```

Repeat with `feature/task-completion` and `feature/delete-task`, using suitable commit messages.

## Part E – Pull Requests
For each feature branch:
- Open the repository on GitHub.
- Select **Compare & pull request**.
- Set the base branch to `develop` and the compare branch to the feature branch.
- Add a concise title and description.
- Link the related issue (for example, `Closes #1`).
- Create the Pull Request, review it, and merge it into `develop`.
- After merging, update local `develop` and delete the local and remote feature branch.

## Verification
Run:
```bash
npm test
git branch -a
git remote -v
```
Capture genuine screenshots of the results and GitHub pages for your report.
