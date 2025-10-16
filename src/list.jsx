import PropTypes from "prop-types"

function List({universe = [], category = "Category"}) {

    
    //fighters.sort((a, b) => a.name.localeCompare(b.name)) ALPHABETICAL SORTING

    //fighters.sort((a, b) => a.powerLevel - b.powerLevel) NUMERIC SORTING

    //const strongFighters = fighters.filter(fighter => fighter.powerLevel > 8000) 
    // TO FILTER STRONG FIGHTERS

    //const weakFighters = fighters.filter(fighter => fighter.powerLevel <   8000) 
    // TO FILTER WEAK FIGHTERS


    return (
        <>
        <div>
            <ul>
                <h3>{category}</h3>  
                <ul>{universe.map(UniverseFighter =>
                                           <li key={UniverseFighter.powerLevel}>
                                            <p>{UniverseFighter.name}</p>
                                            <p>{UniverseFighter.powerLevel}</p>
                                            <p>{UniverseFighter.specialAttack}</p>
                                         </li>
                                         )}</ul>                      
            </ul>
        </div>
        </>
    )
    
}

List.propTypes = {
        universe: PropTypes.arrayOf(PropTypes.shape({
            name: PropTypes.string,
            powerLevel: PropTypes.number,
            specialAttack: PropTypes.string
        })),
        category: PropTypes.string
    }

export default List