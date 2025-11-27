import Header from '../header/Header';
import AddTodo from '../addToDo/AddToDo';
import TodoList from '../toDoList/ToDoList';
import { useState } from 'react';
import { Container } from 'react-bootstrap';

function Fridge({ header }) {
    const [fridgeToDo, setFridgeToDo] = useState([
        {
            id: 1,
            title: 'first todo',
            status: true,
        },
        {
            id: 2,
            title: 'second todo',
            status: true,
        },
        {
            id: 3,
            title: 'third todo',
            status: false,
        },
    ])

    return (
        <Container>
            <Header header={header} />
            <AddTodo todo={fridgeToDo} setToDo={setFridgeToDo} />
            <TodoList todo={fridgeToDo} setToDo={setFridgeToDo}/>
        </Container>
    );
}

export default Fridge;