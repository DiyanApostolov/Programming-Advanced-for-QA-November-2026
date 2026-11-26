function solve(firstArray, secondArray){
    for (let i = 0; i < firstArray.length; i++) {
        let currentElement = firstArray[i];
        
        if(secondArray.includes(currentElement)){
            console.log(currentElement)
        }
    }
}

solve(['Hey', 'hello', 2, 4, 'Peter', 'e'],
['Petar', 10, 'hey', 4, 'hello', '2']
)