import { useState, useEffect } from "react"
import './ToDoList.css'
import { Button, ButtonGroup, Row, Col } from "react-bootstrap"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faSave, faTrash, faEdit, faLock, faLockOpen } from "@fortawesome/free-solid-svg-icons"


function TodoList({ todo, setToDo }) {

    const [edit, setEdit] = useState(null)
    const [value, setValue] = useState("")
    const [filter, setFiltered] = useState(todo)

    function deleteToDo(id) {
        let newToDo = [...todo].filter(item => item.id !== id)
        setToDo(newToDo)
    }

    function editToDo(id, title) {
        setEdit(id)
        setValue(title)
    }

    function statusToDo(id) {
        let newToDo = [...todo].filter(item => {
            if (item.id === id) {
                item.status = !item.status
            }
            return item
        })
        setToDo(newToDo)
    }

    function saveToDo(id) {
        let newToDo = [...todo].map(item => {
            if (item.id === id) {
                item.title = value
            }
            return item
        })
        setEdit(null)
        setToDo(newToDo)
    }

    function FilterToDo(status) {
        if (status === 'all') {
            setFiltered(todo)
        } else {
            let newToDo = [...todo].filter(item => item.status === status)
            setFiltered(newToDo)
        }
    }

    useEffect(
        () => {
            setFiltered(todo)
        }, [todo]
    )

    


    return (
        <div>
            {
                filter.map(item => (
                    <div key={item.id} className="listitems">
                        {
                            edit === item.id ?
                                <div>
                                    <input value={value} onChange={(e) => setValue(e.target.value)} />
                                </div> :
                                <div>{item.title}</div>
                        }
                        {
                            edit === item.id ?
                                <div>
                                    <Button onClick={() => saveToDo(item.id)}><FontAwesomeIcon icon={faSave} /></Button>
                                </div> :
                                <div>
                                    <Button onClick={() => deleteToDo(item.id)}><FontAwesomeIcon icon={faTrash} /></Button>
                                    <Button onClick={() => editToDo(item.id, item.title)} className="btn"><FontAwesomeIcon icon={faEdit} /></Button>
                                    <Button onClick={() => statusToDo(item.id)} className="btn">{item.status ?  <FontAwesomeIcon icon={faLockOpen} /> :  <FontAwesomeIcon icon={faLock}/>} </Button>
                                    <div className={!item.status ? "close" : ""}>{item.title}</div>
                                </div>
                        }
                    </div>
                ))
            }
            <Row>
                <Col className="filter">
                    <ButtonGroup aria-label="Basix example" className="btns">
                        <Button variant="secondary" onClick={() => FilterToDo('all')}>Все</Button>
                        <Button variant="secondary" onClick={() => FilterToDo(true)}>Открытые</Button>
                        <Button variant="secondary" onClick={() => FilterToDo(false)}>Закрытые</Button>
                    </ButtonGroup>
                </Col>
            </Row>

        </div>
    )
}

export default TodoList