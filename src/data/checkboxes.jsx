//Step 15: Import State Hooks & Effect Hooks from React:
import { useState, useEffect } from 'react';

//Step 33: Import this file's styles from the appropriate CSS Module & store them in styles (Object):
import styles from '../styles/checkboxes.module.css';

//Step 16:
//Presentational Component (PC) for checkboxes:
//Uses object destructuring (OD): // removeFilters, removeDisplay 
function Checkboxes({ addFilters, removeFilters, addDisplay, removeDisplay, display, displayCurrStateFilters }) { //Attempt 2: Trying to display selected filters:{ addDisplay, display }
    //Step 17: 
    //addFilters expects a string as an argumnet; however, Event Handlers are automatically passed Event Objects (event).
    //Before using addFilters, it needs to be wrapped in a new function (clickHandler) that takes an Event Object (event) as an argument.
    //Object Destructuring (OD) will be used to extract target from the Event Object (event).
    //Inside clickHandler (Function), checkboxVal (Constant) will be set equal to target.value, making this Const have a data type of string:
    //addFilters (Prop) will be called inside clickHandler (Function) with checkboxVal (Constant) as its argument: 
    function clickHandler({ target }) {
        const checkboxVal = target.value;
        //checkboxId (Constant) is set equal to target.id:
        //const checkboxId = target.id;
        addFilters(checkboxVal); //Adds filters to the data being searched.
        addDisplay(checkboxVal); //Displays the checked filters that are used to search data. <--Attempt 2 & 3: Trying to display selected filters: Step 27, basically the same as Step 17.
        //removeFilters(checkboxVal); //Step 36: Removes filters from the data being searched.
            /*When the Prop above is used with addFilters(checkboxVal) (Prop calling a Constant as its argument), it appears that 
                1.) addFilters(checkboxVal) adds an array of data from mockData (Object) to filters (Current State Array)
                2.) removeFilters(checkboxVal) removes the just added array from filters (Current State Array)
                This results in filters (Current State Array) being empty.
            */ 
        removeDisplay(checkboxVal); //Step 38: Removes unchecked filters (filters that are no longer being used to search data) from the display.
        //const filterNames = addFilters(checkboxVal);
        //filterNames;
        //arrFiltNames.push(filterNames);
        //console.log(checkboxVal);
        //filterBy;
        //filterBy(checkboxVal);
    }

    useEffect(() => {
        const checkedbox = (filt) => {
            
        }
    });

    /*
    function handleUnchecked({ target }) {
        const checkboxVal = target.value;
        removeFilters(checkboxVal);
    }
    */    
    
    /*
    //Step 31:
    //const [nameArr, setNameArr] = useState([]);

    //const arrFiltNames = [];
    */

    /*
    //Step 25: Same as function from Step 17, but for filterBy:
    function displayFilters() {
        //const checkboxVal = target.value;
        //handle(checkboxVal);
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
            <form onClick={clickHandler}> {/*onChange={clickHandler} */}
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
                <ul className={styles.ul}> {/*onChange={clickHandler} */}
                    {/*Step 32: .map() (Method) is used to render a list item for each selectedFilt (selected filter) from disFilts (Current State Array): */}
                    {display.map(selectedFilt => (
                        <li key={selectedFilt}>{selectedFilt}</li>
                    ))}
                </ul>
                {/*Step 38: Display filters (Current State): */}
                <p>filters (Current State):</p> {/*{idNameArr}{filterBy}{display}{arrFiltNames}*/}
                {/*Step 39: styles (Object) is applied with the className Attribute; to access selectors (in this case <ul>), use dot notation: */}
                <ul className={styles.ul}> {/*onChange={clickHandler} */}
                    {/*Step 40: .map() (Method) is used to render a list item for each element from filters (Current State Array): */}
                    {displayCurrStateFilters.map(index => (
                        <li key={index}>{index}</li>
                    ))}
                </ul>
            </form>
        </>
    );
}

//Step 20: Default Export Checkboxes:
export default Checkboxes;