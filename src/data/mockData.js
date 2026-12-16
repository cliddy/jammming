
//Step 4: Mock Data (for testing before adding in the API): 
//mockData (Object):
const mockData = {
        songName: ['sN1', 'sN2', 'sN3', 'sN4', 'sN5', 'sN6', 'sN7', 'sN8'], //Names of songs
    artistName: ['artN1', 'artN2', 'artN3', 'artN4', 'artN5', 'artN6', 'artN7', 'artN8'], //Names of artitsts
    albumName: ['albN1', 'albN2', 'albN3', 'albN4', 'albN5', 'albN6', 'albN7', 'albN8'], //The different albums by name
    genreName: ['Rock', 'Rap', 'Jazz', 'Pop', 'Blues', 'Classical', 'Alternative', 'Country'] //The different genres by name
};


/*
//Aternate Step 4: Mock Data (for testing before adding in the API): 
//mockData (an Array of Objects:):
const mockData = [
    {
        songName: ['sN1', 'sN2', 'sN3', 'sN4', 'sN5', 'sN6', 'sN7', 'sN8'], //Names of songs
        id: 'songName'
    },

    {
        artistName: ['artN1', 'artN2', 'artN3', 'artN4', 'artN5', 'artN6', 'artN7', 'artN8'], //Names of artitsts
        id: 'artistName'
    },

    {
        albumName: ['albN1', 'albN2', 'albN3', 'albN4', 'albN5', 'albN6', 'albN7', 'albN8'], //The different albums by name
        id: 'albumName'
    },

    {
        genreName: ['Rock', 'Rap', 'Jazz', 'Pop', 'Blues', 'Classical', 'Alternative', 'Country'], //The different genres by name
        id: 'genreName'
    }
];
*/


//Attempt 3: Trying to display selected filters:
//Array of mockData's String-Keyed Property Names:
const keyPropertyNames = [];

/*
//Attempt 3: Trying to display selected filters:
//.forEach() (Iteration Method (Iterator)) will push mockData's Key Property Names with Object.keys (Object Class Method) to keyPropertyNames (Array):
//[Interation Method (Iterator)]: A built-in JS Array Method.
for (let i = 0; i < mockData.length; i ++) {
    Object.keys(mockData[i]).forEach(keyName => {
        keyPropertyNames.push(keyName);
    });
}
*/

//Attempt 3: Trying to display selected filters:
//.forEach() (Iteration Method (Iterator)) will push mockData's Key Property Names with Object.keys (Object Class Method) to keyPropertyNames (Array):
//[Interation Method (Iterator)]: A built-in JS Array Method.
Object.keys(mockData).forEach(keyName => {
    keyPropertyNames.push(keyName);
});

//For testing in the terminal:
//console.log(Object.keys(mockData[0]));
console.log(Object.keys(mockData));
console.log(keyPropertyNames);

//Export mockData (Object) & keyPropertyNames (Array):
export {mockData, keyPropertyNames};