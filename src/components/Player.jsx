import { use } from "react";
import { useState } from "react";

export default function Player({ intialName, symbol, isActive, onChangeName }) {

    const [playerName,setPlayerName] = useState(intialName);
    const [isEditing, setIsEditing] = useState(false);

    function handleEditClick() {
        setIsEditing((editing)=> !editing);
        if(isEditing){

            onChangeName(symbol,playerName)
        }
    }

    function handleChange(e){
        setPlayerName(e.target.value)
    }

    let editablePlayerName = <span className="player-name">{playerName}</span>;
    // let btnCaption = 'Edit';

    if(isEditing === true){
        editablePlayerName = <input type="text" value={playerName} onChange={handleChange} required/>
        // let btnCaption = 'Save';
    }

    return (
        <li className={isActive ? 'active' : 'undefined'}>
            <span className="player">
                {editablePlayerName}
                <span className="player-symbol">{symbol}</span>
            </span>
            <button onClick={handleEditClick}>{isEditing ? 'Save' : 'Edit'}</button>
        </li>
    );
}