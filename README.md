# TASK MANAGER

A simple and interactive Task Manager application built using jQuery.
This project demonstrates DOM manipulation, event handling, dynamic element creation, and task management operations using jQuery.

---

# Project Overview

The TASK MANAGER project allows users to manage daily tasks dynamically without refreshing the page.

Users can:

* Add tasks
* Edit existing tasks
* Mark tasks as completed
* Remove tasks from the list

The project is designed for beginners who want practical experience with jQuery concepts such as event handling, selectors, DOM traversal, and dynamic UI updates.

---

# What the Application Does

The application provides a minimal task management interface where users can interact with tasks in real time.

### Functionalities

* Add a new task
* Highlight input field on focus
* Remove highlight on blur
* Mark tasks as completed
* Edit task text dynamically
* Delete tasks instantly
* Mouse hover cursor interaction

---

# Features

* Dynamic task creation
* Real-time DOM updates
* Task completion toggle
* Task editing functionality
* Task removal functionality
* Event delegation using `.on()`
* Interactive UI behavior
* Beginner-friendly implementation
* Lightweight frontend-only project

---

# Key Files

| File                | Description                                  |
| ------------------- | -------------------------------------------- |
| `index.html`        | Main structure of the application            |
| `js/taskManager.js` | Contains all jQuery logic and event handling |
| `README.md`         | Project documentation                        |

---

# Data Flow

The application follows a simple frontend interaction flow:

1. User enters a task in the input field
2. User clicks the **Add Task** button
3. jQuery dynamically appends a new task item to the DOM
4. Users can interact with tasks using edit, remove, and complete actions
5. UI updates immediately without page reload

---

# DOM Manipulation Methods Used

This project demonstrates several important jQuery methods:

| Method          | Purpose                         |
| --------------- | ------------------------------- |
| `append()`      | Add new tasks dynamically       |
| `val()`         | Read and clear input values     |
| `text()`        | Get and update task text        |
| `addClass()`    | Add highlight class             |
| `removeClass()` | Remove highlight class          |
| `toggleClass()` | Toggle completed task style     |
| `parent()`      | Remove task item                |
| `siblings()`    | Access task text during editing |
| `css()`         | Change cursor style dynamically |

---

# Event Handling Used

| Event          | Purpose                               |
| -------------- | ------------------------------------- |
| `click()`      | Add, edit, remove, and complete tasks |
| `focus()`      | Highlight input field                 |
| `blur()`       | Remove input highlight                |
| `mouseenter()` | Show pointer cursor                   |
| `on()`         | Event delegation for dynamic elements |

---

# API Surface

This project does not use any external APIs or backend services.

All operations are performed directly in the browser using jQuery.

---

# Authentication

No authentication system is implemented because this is a frontend learning project.

---

# Environment Variables

No environment variables are required.

---

# Setup Instructions

## Clone the Repository

```bash id="y9jq21"
git clone <repository-url>
```

## Open the Project

Navigate to the project folder and open:

```bash id="f8ks20"
index.html
```

in any modern browser.

---

# Build Commands

No build tools or package managers are required.

The project runs directly in the browser.

---

# Folder Structure

```plaintext id="xk21pq"
TASK MANAGER/
│
├── index.html
├── README.md
│
└── js/
    └── taskManager.js
```

---

# Styling Details

The project uses simple CSS styles for visual interaction.

### CSS Classes

| Class           | Purpose                                        |
| --------------- | ---------------------------------------------- |
| `.highlight`    | Highlights input field on focus                |
| `.completed`    | Adds strike-through effect for completed tasks |
| `.removeButton` | Styles remove button                           |
| `.editButton`   | Styles edit button                             |

---

# Code Analysis

## Strengths

### 1. Proper jQuery Initialization

You correctly wrapped the code inside:

```javascript id="d2m1as"
$(document).ready(function () {})
```

This ensures the DOM loads completely before executing scripts.

---

### 2. Event Delegation

You correctly used:

```javascript id="z7ps11"
$('#taskList').on('click', '.removeButton', function () {})
```

This is important because dynamically created elements do not work properly with direct event binding.

---

### 3. Reusable jQuery Object

Good practice:

```javascript id="m2js90"
var $taskText = $(this).siblings('.taskText')
```

Using `$` indicates a jQuery object and improves readability.

---

### 4. Dynamic DOM Manipulation

You dynamically create task elements using:

```javascript id="q1ls55"
append()
```

This demonstrates practical frontend interaction skills.

---

### 5. User Experience Improvements

You added:

* Focus highlighting
* Hover cursor interaction
* Immediate UI updates

These improve usability.

---

# Tech Stack

## Frontend

* HTML5
* CSS3
* JavaScript
* jQuery

---

# Learning Outcomes

By building this project, learners will understand:

* jQuery basics
* Event handling
* DOM manipulation
* Dynamic element creation
* Event delegation
* UI interaction handling
* CSS class manipulation
* jQuery traversal methods

---

# Author

**Logesh**

MERN Stack Developer and Computer Science Graduate passionate about JavaScript, frontend development, and building interactive web applications.
