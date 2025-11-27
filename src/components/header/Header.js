import './Header.css'
import { Row } from 'react-bootstrap'

function Header() {
    return (
        <Row>
            <div className='header'>
                <b>Smasnug</b><p>(smart house)</p>
            </div>
        </Row>
    )
}

export default Header