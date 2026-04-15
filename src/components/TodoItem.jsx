/*import { MdDelete } from "react-icons/md";

function TodoItem({todoName,todoDate,todoItemId,onDelClick}) {

    return (
        <div className="container">
            <div className="row arow">
                <div className="col-6">{todoName}</div>
                <div className="col-4">{todoDate}</div>
                <div className="col-2"><button type="button" className="btn btn-danger bbtn abtn" onClick = { () => onDelClick(todoItemId) } >Delete <MdDelete size="17px" /></button></div>
            </div>
        </div>
    );

}
export default TodoItem;*/

// using context API
import { MdDelete } from "react-icons/md";

import { todoItemsContext } from '../store/todoItemsStore.jsx';
import { useContext } from "react";

function TodoItem({todoName,todoDate,todoId}) {
    const { delItem } = useContext(todoItemsContext);

    return (
        <div className="container">
            <div className="row arow">
                <div className="col-6">{todoName}</div>
                <div className="col-4">{todoDate}</div>
                <div className="col-2"><button type="button" className="btn btn-danger bbtn abtn" onClick = { () => delItem(todoId) } >Delete <MdDelete size="17px" /></button></div>
            </div>
        </div>
    );

}

export default TodoItem;