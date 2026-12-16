//Id Generator (Function):
let idNum = 0;
function generateId() {
    const assignId = idNum;
    idNum += 1;
    return assignId;
}

//Export as Default:
export default generateId;