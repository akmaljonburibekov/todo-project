# Todo Project

A modern and responsive Todo application built with React and Vite. This project helps users manage daily tasks with a clean interface and persistent data storage.

## Features

- Add new tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as completed
- Filter tasks by All, Active, and Completed
- Display the number of active tasks
- Clear all completed tasks
- Display task creation time
- Save tasks using LocalStorage
- Keep tasks after refreshing the page
- Custom Hook for LocalStorage management
- Responsive user interface

## Technologies

- React
- JavaScript (ES6+)
- Vite
- CSS
- date-fns
- LocalStorage API

## Development Tools

- ESLint
- Prettier
- Husky
- lint-staged
- Git and GitHub

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/akmaljonburibekov/todo-project.git
```

### 2. Navigate to the project directory

```bash
cd todo-project
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Project Structure

```text
src/
├── components/
│   ├── NewTaskForm.jsx
│   ├── Task.jsx
│   ├── TaskList.jsx
│   └── Footer.jsx
├── hooks/
│   └── useLocalStorage.js
├── App.jsx
├── main.jsx
└── index.css
```

## Author

**Akmaljon Buribekov**

GitHub: [@akmaljonburibekov](https://github.com/akmaljonburibekov)

## License

This project is created for learning and portfolio purposes.