# Redux Toolkit

A simple Counter Application built using **React.js** and **Redux Toolkit** to demonstrate centralized state management. The application implements increment, decrement, and reset functionality using Redux Toolkit's modern approach to managing global state.

## Overview

The primary goal of this project is to learn and implement **Redux Toolkit**, the official and recommended approach for managing global state in React applications. It covers essential Redux Toolkit concepts such as `configureStore`, `createSlice`, reducers, actions, `Provider`, `useSelector`, and `useDispatch`. A Counter application is used as a simple use case to demonstrate how centralized state management works in a React application.

## Features

- Increment Counter
- Decrement Counter
- Reset Counter
- Centralized State Management
- Redux Toolkit Integration
- Clean Code Structure

## Technologies Used

- React.js
- JavaScript (ES6+)
- Redux Toolkit
- React Redux
- CSS3
- Vite


# Implementation Steps

### Step 1: Install Dependencies

```bash
npm install @reduxjs/toolkit react-redux
```

### Step 2: Create Redux Store

Create a **store.js** file inside the **app** folder.

```
src/
 └── app/
      └── store.js
```

Configure the Redux Store using `configureStore()` and register the counter reducer.

### Step 3: Create Redux Slice

Create a **reduxCounterSlice.js** file.

```
src/
 └── features/
      └── reduxCounter/
            └── reduxCounterSlice.js
```

Inside the slice:

- Create the initial state.
- Implement reducers:
  - Increment
  - Decrement
  - Reset
- Export actions and reducer.

### Step 4: Configure Provider

Open **main.jsx**.

Wrap the application with the Redux `<Provider>` and pass the store.

```
<Provider store={store}>
    <App />
</Provider>
```

### Step 5: Create ReduxCounter Component

Create

```
src/
 └── components/
      └── ReduxCounter.jsx
```

Inside this component:

- Read state using `useSelector()`
- Dispatch actions using `useDispatch()`
- Display counter value
- Implement:
  - Increment Button
  - Decrement Button
  - Reset Button

### Step 6: Render Component

Import the component inside **App.jsx**

```
<ReduxCounter />
```

## Redux Toolkit Concepts Used

- configureStore()
- createSlice()
- Reducers
- Actions
- Redux Store
- Provider
- useSelector()
- useDispatch()

## Learning Outcomes

This project helped me understand:

- Redux Toolkit Architecture
- Centralized State Management
- Creating Redux Store
- Creating Redux Slices
- Dispatching Actions
- Updating Global State
- Reading State using useSelector()
- Managing State using useDispatch()

## Author

**Raghavendra Karingu**

React.js Frontend Developer


⭐ If you found this project helpful, consider giving it a Star!
