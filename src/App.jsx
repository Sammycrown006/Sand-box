import './App.css'
import Card from "./card.jsx"
import Greet from "./greeting.jsx"
import List from "./list.jsx"
import Button from './Click.jsx'
import Hook from "./Hook.jsx"
import Counter from "./counter.jsx"
import ColorPicker from './colorPicker.jsx'
import Cars from './Array-of-objects.jsx'

function App() {

  const universe11 = [
        {
            name: "Goku",
            powerLevel: 10000,
            specialAttack: "Kamahameha"
        }, 
        {
            name: "Vegeta",
            powerLevel: 9800,
            specialAttack: "Final Flash"
        }, 
        {
            name: "Gohan",
            powerLevel: 9500,
            specialAttack: "Kamahameha"
        },
        {
            name: "Picolo",
            powerLevel: 8500,
            specialAttack: "Special beam cannon"
        },
        {
            name: "Krillin",
            powerLevel: 3500,
            specialAttack: "Destructo disc"
        },
        {
            name: "Mater Roshi",
            powerLevel: 4500,
            specialAttack: "Kamahameha"
        },
        
        
    ];

    const universe12 = [
        {
            name: "Jiren",
            powerLevel: 11000,
            specialAttack: "Large red Bomb"
        }, 
        {
            name: "Top",
            powerLevel: 9800,
            specialAttack: "Hakai"
        }, 
        {
            name: "Dispo",
            powerLevel: 8500,
            specialAttack: "Special flash attack"
        },
        {
            name: "Heavy",
            powerLevel: 4600,
            specialAttack: "Quadripple weight"
        },
        {
            name: "Roller",
            powerLevel: 3100,
            specialAttack: "Turnado"
        },
        {
            name: "Vine",
            powerLevel: 3200,
            specialAttack: "Web attack"
        },
        
        
    ];

  return(
    <>
    <Cars />
    <ColorPicker />
    <Counter />
    <Hook />
    <Button />
     <div className="welcome">
      <Greet name="Adesokan Samuel" isLoggedIn={true}/>
    </div>
    <div className="fighters">
      {universe11.length > 0 && <List universe={universe11}category="Universe 11" />}
      {universe12.length > 0 && <List universe={universe12} category="Universe 12"/>}
      
    </div>
    <div className='card-box'>
      <Card name="Adesokan Samuel" description="Web developer & Graphic designer" />
      <Card name="Fopefoluwa Olotu" description="Scratch developer & Graphic designer" />
      <Card name="Abe Favour" description="Content Writer & Graphic designer" />
      <Card />
    </div>
    </>
  )
}

export default App
