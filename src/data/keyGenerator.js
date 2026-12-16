let liKey = 0;
function keyGenerator() {
    const setKey = liKey;
    liKey += 1;
    return setKey;
}

//Export Default:
export default keyGenerator;