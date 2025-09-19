import Cars from "./Cars";

function getCars() {
    let arr = [];
    let arr1 = ['Octavio', 'Empala', 'Punto', 'Saturn', 'Lilac'];
    let arr2 = ['Skoda', 'Ambassador', 'Fiat', 'Toyota', 'Cadillac'];
    for (let i = 0; i < arr1.length; i++) {
        arr.push(new Cars(arr1[i], arr2[i]));
    }
    return arr;
}

export default getCars;
 