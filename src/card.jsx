import dP from "./assets/react.svg"
import PropTypes from "prop-types"
import "./card.css"

function Card({name = "Guest", description = "Unemployed"}) {
    return (
        <div className="card">
            <img src={dP} alt="profile-pic" />
            <h1>{name}</h1>
            <p>{description}</p>
            <button>Meet</button>
        </div>
    )
}

 Card.propTypes = {
    name: PropTypes.string,
    description: PropTypes.number
}
export default Card