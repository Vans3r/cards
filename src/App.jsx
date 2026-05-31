import MyCard from './components/Card'; 
import { CardTitle, CardText, Button } from 'react-bootstrap';


function App() {
  return (
    <div>
      <MyCard imageSrc={'111'}>
        <CardTitle>Card title</CardTitle>
        <CardText>
          Some quick example text to build on the card title and make up the bulk of the card's content.
        </CardText>
        <Button variant="primary">Go somewhere</Button>
      </MyCard>

      <MyCard>
        <CardTitle>Another Card</CardTitle>
        <CardText>Another text here...</CardText>
        <Button variant="success">Click me</Button>
      </MyCard>

      <MyCard>
        <CardTitle>Another Card</CardTitle>
        <CardText>Another text here...</CardText>
      </MyCard>
    </div>

  );
}

export default App;
