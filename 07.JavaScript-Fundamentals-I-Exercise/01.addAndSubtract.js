function solve(inputArray){
   let originalSum = 0
   let modifiedSum = 0

    for (let i = 0; i < inputArray.length; i++) {
        originalSum += inputArray[i]
        
        if (inputArray[i] % 2 === 0){
            inputArray[i] = inputArray[i] + i
        } else {
            inputArray[i] = inputArray[i] - i
        }
        
        modifiedSum += inputArray[i]
    }

    console.log(inputArray)
    console.log(originalSum)
    console.log(modifiedSum)
}

solve([5, 15, 23, 56, 35])
