/*import AddTodo from './AddTodo';
import TodoItem from './TodoItem';
import styles from "./TodoItems.module.css"

const TodoItems = ({ todoItems, onDelClick }) => {
    return (
        <div className={styles['items-container']}>
            {todoItems.map((item) => <TodoItem  key={item.id} todoName={item.name} todoDate={item.date} todoItemId={item.id} onDelClick={onDelClick} />)}
        </div>
    );
}
export default TodoItems;*/

// using context API
import { todoItemsContext } from '../store/todoItemsStore.jsx';
import { useContext } from "react";

import TodoItem from './TodoItem';
import styles from "./TodoItems.module.css"

const TodoItems = () => {

    /*const contextObj = useContext(todoItemsContext);
    const todoItems = contextObj.todoItems;*/ //this is general method
    const { todoItems } = useContext(todoItemsContext); //this is destructuring

    return (
        <div className={styles['items-container']}>
            {todoItems.map((item) => <TodoItem  key={item.id} todoName={item.name} todoDate={item.date} todoId={item.id} />)}
        </div>
    );
}

export default TodoItems;

