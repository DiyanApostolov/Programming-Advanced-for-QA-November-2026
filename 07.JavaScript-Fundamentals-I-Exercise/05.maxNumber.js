function solve(arr){
    let output = []

    for (let i = 0; i < arr.length; i++) {
        const currentElement = arr[i];
        let isTopInteger = true

        for (let j = i + 1; j < arr.length; j++) {
            const nextRigthElement = arr[j];
            if (nextRigthElement >= currentElement){
                isTopInteger = false
                break
            }
        }

        if (isTopInteger){
            output.push(currentElement)
        }
    }

    console.log(output.join(' '))
}

solve([14, 24, 3, 19, 15, 17])