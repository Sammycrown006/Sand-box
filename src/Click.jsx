import Image from "./assets/react.svg"

function Button() {

    let count = 0
    const handleClick = (name) => {
        count++
        if (count < 5) {
            console.log(`${name} you clicked me ${count} time(s)`)
        } else if (count >= 5 && count < 10) {
            console.log(`${name} Stop it`)
        } else {
            console.log(`${name} you've clicked me ${count} times and i won't play with you again`)
        }
    };

    const handleClick2 = (e) => e.target.textContent = "BROO!!!";

    const handleClickTurn = (e) => {
        e.target.style.transform = "scale(2)";
        e.target.style.margin = "10px 20px";
        e.target.style.transition = "1s ease";

    }

    return (
        <>
        <div className="btn-excercise">
        <button onClick={() => handleClick("Sammy")}>B1 for parameter</button>
        <button onClick={(e) => handleClick2(e)}>B2 for event</button>
        <img src={Image} alt="react-logo" onClick={handleClickTurn} />
        </div>
        </>

    )
}

export default Button