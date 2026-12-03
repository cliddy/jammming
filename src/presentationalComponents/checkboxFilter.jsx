

//PC CheckboxFilter (uses object destructuring):
function CheckboxFilter({ handleCheckbox }) {
    //EH Wrapper Function (uses object destructuring):
    function handleSelect({ target }) {
        filterSelectValues = target.value;
        handleCheckbox(filterSelectValues);
    }

    return (
        <>
            <h2>Choose a Filter or a Combination of Filters</h2>
        </>
    );
}

export default CheckboxFilter;