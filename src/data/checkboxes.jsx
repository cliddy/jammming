//Step 15: Import State Hooks & Effect Hooks from React:
import { useState, useEffect } from 'react';

//Step 33: Import this file's styles from the appropriate CSS Module & store them in styles (Object):
import styles from '../styles/checkboxes.module.css';

//Step 16:
//Presentational Component (PC) for checkboxes:
//Uses object destructuring (OD):
function Checkboxes({ handleFilters, handleDisplay, display }) { //Attempt 2: Trying to display selected filters:{ handleDisplay, display }
    //Step 17:
    //handleFilters expects a string as an argumnet; however, Event Handlers are automatically passed Event Objects (event).
    //Before using handleFilters, it needs to be wrapped in a new function (clickHandler) that takes an Event Object (event) as an argument.
    //Object Destructuring (OD) will be used to extract target from the Event Object (event).
    //Inside clickHandler (Function), nameOfCheckboxes (Constant) will be set equal to target.value, making this const have a data type of string:
    //handleFilters (Prop) will be called inside clickHandler (Function) with nameOfCheckboxes (Constant) as its argument: 
    
    
    function clickHandler({ target }) {
        const nameOfCheckboxes = target.value;
        handleFilters(nameOfCheckboxes);
        //const filterNames = handleFilters(nameOfCheckboxes);
        //filterNames;
        //arrFiltNames.push(filterNames);
        handleDisplay(nameOfCheckboxes); //<--Attempt 2 & 3: Trying to display selected filters: Step 27, basically the same as Step 17.
        //console.log(nameOfCheckboxes);
        //filterBy;
        //filterBy(nameOfCheckboxes);
    }
    
    /*
    //Step 31:
    //const [nameArr, setNameArr] = useState([]);

    //const arrFiltNames = [];
    */

    /*
    //Step 25: Same as function from Step 17, but for filterBy:
    function displayFilters() {
        //const nameOfCheckboxes = target.value;
        //handle(nameOfCheckboxes);
        console.log(filterBy);
    }
    */

    /*
    //Step 28: Get element's id & display it as a selected filter:
    function selectedFilters({ target }) {
       
    }
    */

    /*
    //Step 29:
    const idNameArr = [];
   
    //Step 28: 
    function idDisplay({ target }) {
        const idName = target.id;
        idNameArr.push(idName);
    }
    */

    /*
    //Step 30: Runs clickHandler (Function) & idDisplay (Function):
    //Allows for one function (runFunctions) to be the value of onClick (Attribute) for the form (Element):
    function runFunctions() {
        clickHandler();
        idDisplay();
    }
    */


    //Step 18: JSX:
    return (
        <>
            {/*Step 19: Form for checkboxes: */}
            <form onClick={clickHandler}>
                {/*Step 22: checkboxes: */}
                <input id="song" type="checkbox" name="cheBox" value="songName"></input>
                <label htmlFor="song">Song Name</label>
                <br></br>
                <input id="artist" type="checkbox" name="cheBox" value="artistName"></input>
                <label htmlFor="artist">Artist's Name</label>
                <br></br>
                <input id="album" type="checkbox" name="cheBox" value="albumName"></input>
                <label htmlFor="album">Album Name</label>
                <br></br>
                <input id="genre" type="checkbox" name="cheBox" value="genreName"></input>
                <label htmlFor="genre">Genre Name</label>
                <br></br>
                <br></br>
                {/*Step 23: submit: */}
                <input type="submit" value="Search"></input>
                {/*Step 24: Display Search Filters: */}
                <p>Using Filters:</p> {/*{idNameArr}{filterBy}{display}{arrFiltNames}*/}
                {/*Step 34: styles (Object) is applied with the className Attribute; to access selectors (in this case <ul>), use dot notation: */}
                <ul className={styles.ul}>
                    {/*Step 32: .map() (Method) is used to render a list item for each selectedFilt (selected filter) from the Current State Array: */}
                    {display.map(selectedFilt => (
                        <li>{selectedFilt}</li>
                    ))}
                </ul>
                {/*Attempt 2 & 3: Trying to display selected filters: {display} */}
            </form>
        </>
    );
}

//Step 20: Default Export Checkboxes:
export default Checkboxes;