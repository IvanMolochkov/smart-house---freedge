import { useState } from "react"
import { v4 as uuid } from "uuid"
import { Row, Col, FormControl, Button } from "react-bootstrap"
import './AddToDo.css'

function AddTodo({ todo, setToDo }) {

    const [value, setValue] = useState("")

    function saveToDo() {
        if (value) {
            setToDo(
                [...todo, {
                    id: uuid(),
                    title: value,
                    status: true
                }]
            )
            setValue("")
        }
    }


    return (
        <Row>
            <Col className="addToDoForm">
                <FormControl placeholder="Введите задачу" value={value} onChange={(e) => setValue(e.target.value)} />
                <Button onClick={saveToDo} className="btn">Сохранить</Button>
            </Col>
        </Row>
    )
}

export default AddTodo