/*import Container from "./Container";

const WelcomeMsg = ({ todoItems }) => {

    return (
        <>
            {todoItems.length === 0 && (
                <Container>
                    <p>Enjoy Your Day..!!</p>
                </Container>
            )}
        </>
    )
}
export default WelcomeMsg;*/

// using context API
import Container from "./Container";

import { todoItemsContext } from '../store/todoItemsStore.jsx';
import { useContext } from "react";

const WelcomeMsg = () => {
    /*const contextObj = useContext(todoItemsContext);
    const todoItems = contextObj.todoItems;*/ //this is general method
    const { todoItems } = useContext(todoItemsContext); //this is destructuring
    
    return (
        <>
            {todoItems.length === 0 && (
                <Container>
                    <p>Enjoy Your Day..!!</p>
                </Container>
            )}
        </>
    )
}

export default WelcomeMsg;