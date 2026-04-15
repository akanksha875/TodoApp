/*import { useState } from "react";
import { IoIosAddCircleOutline } from "react-icons/io";

function AddTodo({onNewItem}) {

    const [todoName, setTodoName] = useState("");
    const [dueDate, setDueDate] = useState("");

    const handleNameChange = (event) => {
        setTodoName(event.target.value);
    }

    const handleDateChange = (event) => {
        setDueDate(event.target.value);
    }

    const handleAddBtn = () => {
        onNewItem(todoName, dueDate);
        setTodoName("");
        setDueDate("");
    }

    return (
        <div className="container ">
            <div className="row addrow">
                <div className="col-6"><input className="cbtn" type="text" placeholder="Enter Todo Here" value={todoName} onChange = {handleNameChange} /></div>
                <div className="col-4"><input type="date" value={dueDate} onChange = {handleDateChange} /></div>
                <div className="col-2"><button type="button" className="btn btn-success abtn" onClick = {handleAddBtn} >Add <IoIosAddCircleOutline size="20px" /> </button></div>
            </div>
        </div>
    );

}

export default AddTodo;*/
/*
//The above code including "htmlForm"
import { useState } from "react";
import { IoIosAddCircleOutline } from "react-icons/io";

function AddTodo({onNewItem}) {

    const [todoName, setTodoName] = useState("");
    const [dueDate, setDueDate] = useState("");

    const handleNameChange = (event) => {
        setTodoName(event.target.value);
    }

    const handleDateChange = (event) => {
        setDueDate(event.target.value);
    }

    const handleAddBtn = (event) => {
        event.preventDefault(); //the default action(i.e., onSubmit getting request to server) is prevented
        onNewItem(todoName, dueDate);
        setTodoName("");
        setDueDate("");
    }

    return (
        <div className="container ">
            <htmlForm className="row addrow" onSubmit = {handleAddBtn}>
                <div className="col-6"><input className="cbtn" type="text" placeholder="Enter Todo Here" value={todoName} onChange = {handleNameChange} /></div>
                <div className="col-4"><input type="date" value={dueDate} onChange = {handleDateChange} /></div>
                <div className="col-2"><button type="submit" className="btn btn-success abtn" >Add <IoIosAddCircleOutline size="20px" /> </button></div>
            </htmlForm>
        </div>
    );

}
export default AddTodo;
*/

/*
//using reference i.e., useRef();
import { useRef } from "react";
import { IoIosAddCircleOutline } from "react-icons/io";

function AddTodo({onNewItem}) {

    const todoNameElement = useRef();
    const todoDateElement = useRef();

    const handleAddBtn = (event) => {
        //event.preventDefault();
        const todoName=todoNameElement.current.value; //gives current value
        const dueDate=todoDateElement.current.value;
        todoNameElement.current.value="";
        todoDateElement.current.value="";
        onNewItem(todoName, dueDate);
    }

    return (
        <div className="container ">
            <div className="row addrow">
                <div className="col-6"><input className="cbtn" type="text" placeholder="Enter Todo Here" ref={todoNameElement} /></div>
                <div className="col-4"><input type="date" ref={todoDateElement} /></div>
                <div className="col-2"><button type="button" className="btn btn-success abtn" onClick = {handleAddBtn} >Add <IoIosAddCircleOutline size="20px" /> </button></div>
            </div>
        </div>
    );

}
export default AddTodo;*/

// using context API
import { useState } from "react";
import { IoIosAddCircleOutline } from "react-icons/io";

import { todoItemsContext } from '../store/todoItemsStore.jsx';
import { useContext } from "react";

function AddTodo({onNewItem}) {
    const { addNewItem } = useContext(todoItemsContext); //this is destructuring

    const [todoName, setTodoName] = useState("");
    const [dueDate, setDueDate] = useState("");

    const handleNameChange = (event) => {
        setTodoName(event.target.value);
    }

    const handleDateChange = (event) => {
        setDueDate(event.target.value);
    }

    const handleAddBtn = () => {
        addNewItem(todoName, dueDate);
        setTodoName("");
        setDueDate("");
    }

    return (
        <div className="container ">
            <div className="row addrow">
                <div className="col-6"><input className="cbtn" type="text" placeholder="Enter Todo Here" value={todoName} onChange = {handleNameChange} /></div>
                <div className="col-4"><input type="date" value={dueDate} onChange = {handleDateChange} /></div>
                <div className="col-2"><button type="button" className="btn btn-success abtn" onClick = {handleAddBtn} >Add <IoIosAddCircleOutline size="20px" /> </button></div>
            </div>
        </div>
    );

}

export default AddTodo;


