/*
//this is normal context Api
import { createContext } from "react";

export const todoItemsContext = createContext({
    todoItems : [],
    addNewItem : () => {},
    delItem : () => {}
});*/

//this is context API+reducer and making the app.jsx code cleaner by passing the props as children to todoItemsContextProvider fn(similar to Container)
import { createContext } from "react";
import { useReducer } from "react";

export const todoItemsContext = createContext({
    todoItems: [],
    addNewItem: () => { },
    delItem: () => { }
});

//this reducer fn moved from app.jsx to here and placed outside since it is a pure fn
const todoItemsReducer = (currTodoItems, action) => {
    if (action.type === "NEW_ITEM") {
        const newId = new Date().getTime();  // Generate a unique id using current timestamp
        return [...currTodoItems, { id: newId, name: action.payload.itemName, date: action.payload.itemDueDate }];
    } else if (action.type === "DELETE_ITEM") {
        return currTodoItems.filter((item) => item.id !== action.payload.todoItemId);
    }
    return currTodoItems; // return unchanged state htmlFor any unhandled action type
}

const TodoItemsContextProvider = ({ children }) => {
    const [todoItems, dispatchTodoItems] = useReducer(todoItemsReducer, []);

    const addNewItem = (itemName, itemDueDate) => {
        const newItemAction = {
            type: "NEW_ITEM",
            payload: {
                itemName: itemName,
                itemDueDate: itemDueDate
            } // payload will be returned to currTodoItems in todoItemsReducer function i think
        };
        dispatchTodoItems(newItemAction);
    }

    const delItem = (todoItemId) => {
        const deleteItemAction = {
            type: "DELETE_ITEM",
            payload: {
                todoItemId: todoItemId,
            }
        };
        dispatchTodoItems(deleteItemAction);
    }

    return (
        <todoItemsContext.Provider value={{ todoItems: todoItems, addNewItem: addNewItem, delItem: delItem }} >
            {children}
        </todoItemsContext.Provider>
    )

}
export default TodoItemsContextProvider;