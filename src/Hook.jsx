import { useState } from "react"

function Hook() {

    const [name, setName] = useState("Guest")
    const toggleName = (event) => setName(event.target.value)

    const [quantity, setQuantity] = useState(1)
    const toggleQuantity = (event) => setQuantity(event.target.value)

    const [comment, setComment] = useState("")
    const toggleComment = (event) => setComment(event.target.value)

    const [shipping, setShipping] = useState("Delivery")
    const handleShippingChange = (event) => setShipping(event.target.value)


    const [payment, setPayment] = useState("Visa")
    const handlePaymentChange = (event) => setPayment(event.target.value)

    return(
        <div className="hook">
            <h1>Hook Testing Form</h1>

            <p>Name: {name}</p>
            <input type="text" value={name} onChange={toggleName}/>

            <p>Quantity: {quantity}</p>
            <input type="numeber" value={quantity} onChange={toggleQuantity}/>

            <p>Comment: {comment}</p>
            <textarea value={comment} onChange={toggleComment} 
            placeholder="Enter extra comment or description"/> 

            <p>Payment: {payment}</p>
            <select value={payment} onChange={handlePaymentChange}>
                <option>Select an option</option>
                <option value="Visa">Visa</option>
                <option value="Master-Card">Master-Card</option>
                <option value="Gift-Card">Gift-Card</option>
            </select>
            
            <p>Shipping {shipping}</p>
            <label><input type="radio" value="Pick-Up" 
            checked={shipping === "Pick-Up"} onChange={handleShippingChange}/>
             Pick-Up</label><br />
             <label><input type="radio" value="Delivery" 
             checked={shipping === "Delivery"} onChange={handleShippingChange}/>
             Delivery</label>
        </div>
    )
}

export  default  Hook