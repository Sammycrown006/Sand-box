import { useState } from "react"

function ColorPicker() {

    const [color, setColor] = useState("#ffffff");

    const toggleColorChange = (event) => setColor(event.target.value)

    return(
        <div className="color-picker">
            <h1>Colour Picker</h1>
            <div className="color-div" style={{background: color}}>
                <p>Colour: {color}</p>
            </div>
            <input onChange={toggleColorChange} value={color} className="select-color" type="color" />
            <p>Select your Colour</p>
        </div>
    )
}

export default ColorPicker