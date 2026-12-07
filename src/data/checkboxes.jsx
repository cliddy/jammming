//Step 15: Import State Hooks & Effect Hooks from React:
import { useState, useEffect } from 'react';

//Step 16:
//Presentational Component (PC) for checkboxes:
//Uses object destructuring (OD):
function Checkboxes({ filterBy, handle }) {
    //Step 17:
    //handle expects a string as an argumnet; however, Event Handlers are automatically passed Event Objects (event).
    //Before using handle, it needs to be wrapped in a new function (clickHandler) that takes an Event Object (event) as an argument.
    //Object Destructuring (OD) will be used to extract target from the Event Object (event).
    //Inside this clickHandler (the new function), nameOfCheckboxes (a const) will be set equal to target.value, making this const have a data type of string:
    //handle will be called inside clickHandler (the new function) with nameOfCheckboxes (a const) as its argument:
    function clickHandler({ target }) {
        const nameOfCheckboxes = target.value;
        handle(nameOfCheckboxes);
        //filterBy;
        //filterBy(nameOfCheckboxes);
    }


    /*
    //Step 25: Same as function from Step 17, but for filterBy:
    function displayFilters() {
        //const nameOfCheckboxes = target.value;
        //handle(nameOfCheckboxes);
        console.log(filterBy);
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
                <p>Using Filters: {filterBy}</p>
            </form>
        </>
    );
}

//Step 20: Default Export Checkboxes:
export default Checkboxes;