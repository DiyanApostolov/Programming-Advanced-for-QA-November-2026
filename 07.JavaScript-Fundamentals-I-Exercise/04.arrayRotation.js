function solve(inputArray, rotations){
    for (let i = 0; i < rotations; i++) {
        // tae first element and remove it from array
        let firstElement = inputArray.shift()

        // add first element to the end
        inputArray.push(firstElement)
    }

    console.log(inputArray.join(' '))
}

solve([51, 47, 32, 61, 21], 2)