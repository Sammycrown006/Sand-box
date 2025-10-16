import PropTypes from "prop-types"

function Greet({name = "Guest", isLoggedIn = false}) {
   const loggedIn = {
    background: "rgb(39, 240, 39)",
    color: "white",
    padding: "10px",
    width: "80vw",
    margin: "10px auto",
    borderRadius: "6px",
    textAlign: "center"
   }
   const loggedOut = {
    background: "rgb(250, 10, 10)",
    color: "white",
    padding: "10px",
    width: "80vw",
    margin: "10px auto",
    borderRadius: "6px",
     textAlign: "center"
   }
     return (
        <div className="greet">
            {isLoggedIn ? <h1 style={loggedIn}>Welcome {name}</h1> :
                                <h1 style={loggedOut}>Please Log in</h1>}
            
        </div>
    ) 
   
}


export default Greet