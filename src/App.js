import "./App.css"
import { Container } from "react-bootstrap";
import Fridge from "./components/devices/Fridge";
// import Phone from './components/devices/Phone';


function App() {

  return (
    <Container>
      <Fridge header="Fridge"/>
      {/* <Phone header="Phone"/> */}
    </Container>
  );
}

export default App;
