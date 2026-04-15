/*import AppName from './components/AppName';
import TodoItems from './components/TodoItems';
import AddTodo from './components/AddTodo';
import WelcomeMsg from './components/WelcomeMsg';
import './App.css';
import { useState } from "react";
import { todoItemsContext } from './store/todoItemsStore';

function App() {
  const initialTodoItems = [/*{name : "buy ghee", date : "2025-04-25"}, {name : "buy milk", date : "2025-04-24"}*/      /*];

  const [todoItems, setTodoItems] = useState(initialTodoItems);

  const handleNewItem = (itemName, itemDueDate) => {
    const newId = new Date().getTime();  // Generate a unique id using current timestamp
    const newItems = [...todoItems, { id: newId, name: itemName, date: itemDueDate }];
    setTodoItems(newItems); //first method

    /*setTodoItems((currVal) => [...currVal,{ name : itemName, date : itemDueDate}]);*/ // third method --> we pass the method in the htmlForm of function to avoid misbehaviours

    /*setTodoItems((currVal) => {
      const newItems = [...currVal, { name : itemName, date : itemDueDate}];
      return newItems;
    });*/ //second method to pass
  /*}

  const handleDelItem = (todoItemId) => {
    const newTodoItems = todoItems.filter((item) => item.id !== todoItemId);
    setTodoItems(newTodoItems);
  }

  return (
    <center className='todo-container'>
      <AppName />
      <AddTodo onNewItem={handleNewItem} />
      <WelcomeMsg todoItems={todoItems} />
      <TodoItems todoItems={todoItems} onDelClick={handleDelItem} />
    </center>

  );
}
export default App;*/

/*
// using context API
import AppName from './components/AppName';
import TodoItems from './components/TodoItems';
import AddTodo from './components/AddTodo';
import WelcomeMsg from './components/WelcomeMsg';
import './App.css';
import { useState } from "react";
import { todoItemsContext } from './store/todoItemsStore';

function App() {
  const initialTodoItems = [];

  const [todoItems, setTodoItems] = useState(initialTodoItems);

  const addNewItem = (itemName, itemDueDate) => {
    const newId = new Date().getTime();  // Generate a unique id using current timestamp
    const newItems = [...todoItems, { id: newId, name: itemName, date: itemDueDate }];
    setTodoItems(newItems);
  }

  const delItem = (todoItemId) => {
    const newTodoItems = todoItems.filter((item) => item.id !== todoItemId);
    setTodoItems(newTodoItems);
  }

  return (
    <todoItemsContext.Provider value={{ todoItems: todoItems, addNewItem: addNewItem, delItem: delItem }}>
      <center className='todo-container'>
        <AppName />
        <AddTodo />
        <WelcomeMsg />
        <TodoItems />
      </center>
    </todoItemsContext.Provider>
  );
}
export default App;*/

/*
//using Reducer
import AppName from './components/AppName';
import TodoItems from './components/TodoItems';
import AddTodo from './components/AddTodo';
import WelcomeMsg from './components/WelcomeMsg';
import './App.css';
import { useReducer } from "react";
import { todoItemsContext } from './store/todoItemsStore';

const todoItemsReducer = (currTodoItems,action) => {
  let newTodoItems = currTodoItems;
  if (action.type === "NEW_ITEM") {
    const newId = new Date().getTime();  // Generate a unique id using current timestamp
    return [...currTodoItems, { id: newId, name: action.payload.itemName, date: action.payload.itemDueDate }];
  } else if (action.type === "DELETE_ITEM") {
    return currTodoItems.filter((item) => item.id !== action.payload.todoItemId);
  }
  return currTodoItems; // return unchanged state htmlFor any unhandled action type
}

function App() {
  const [todoItems, dispatchTodoItems] = useReducer(todoItemsReducer, []);

  const addNewItem = (itemName, itemDueDate) => {
    const newItemAction = {
      type : "NEW_ITEM",
      payload : {
        itemName : itemName,
        itemDueDate : itemDueDate
      } // payload will be returned to currTodoItems in todoItemsReducer function i think
    };
    dispatchTodoItems(newItemAction);
  }

  const delItem = (todoItemId) => {
    const deleteItemAction = {
      type : "DELETE_ITEM",
      payload : {
        todoItemId : todoItemId,
      }
    };
    dispatchTodoItems(deleteItemAction);
  }

  return (
    <todoItemsContext.Provider value={{ todoItems: todoItems, addNewItem: addNewItem, delItem: delItem }}>
      <center className='todo-container'>
        <AppName />
        <AddTodo />
        <WelcomeMsg />
        <TodoItems />
      </center>
    </todoItemsContext.Provider>
  );
}
export default App;*/

//this is context API+reducer and making the app.jsx code cleaner by passing the props as children to todoItemsContextProvider fn(similar to Container)
import AppName from './components/AppName';
import TodoItems from './components/TodoItems';
import AddTodo from './components/AddTodo';
import WelcomeMsg from './components/WelcomeMsg';
import './App.css';
import TodoItemsContextProvider from './store/todoItemsStore';

function App() {
  return (
    <TodoItemsContextProvider>
      <center className='todo-container'>
        <AppName />
        <AddTodo />
        <WelcomeMsg />
        <TodoItems />
      </center>
    </TodoItemsContextProvider>
  );
}
export default App;


