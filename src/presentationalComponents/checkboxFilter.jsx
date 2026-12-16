

//PC CheckboxFilter (uses object destructuring):
function CheckboxFilter({ handleCheckbox }) {
    //EH Wrapper Function (uses object destructuring):
    function handleSelect({ target }) {
        const filterSelectValues = target.value;
        handleCheckbox((prev) => {
            //Check if filter is already selected:
            if (prev.includes(filterSelectValues)) {
                //Filter already selected filter out of state:
                return prev.filter(f => f !== filterSelectValues);
            } else {
                //Add the selected filter to state:
                return [filterSelectValues, ...prev];
            }
        });
    }

    return (
        <>
            <h2>Choose a Filter or a Combination of Filters</h2>
            <form>
                <input type="checkbox" id="songName" name="select" value="nameOfSong" onChange={handleSelect}></input>
                <label for="songName">Song Name</label>
                <br></br>
                <input type="checkbox" id="artistName" name="select" value="nameOfArtist" onChange={handleSelect}></input>
                <label for="artistName">Artist's Name</label>
                <br></br>
                <input type="checkbox" id="albumName" name="select" value="nameOfAlbum" onChange={handleSelect}></input>
                <label for="albumName">Album Name</label>
                <br></br>
                <input type="checkbox" id="genreName" name="select" value="nameOfGenre" onChange={handleSelect}></input>
                <label for="genreName">Genre Name</label>
            </form>
        </>
    );
}

export default CheckboxFilter;