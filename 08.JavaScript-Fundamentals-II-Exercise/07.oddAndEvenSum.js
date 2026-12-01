function solve(number){
    let oddsSum = 0
    let evensSum = 0

    // 1000435 => ['1', '0', '0', '0', '4', '3', '5']
    let digitsArray = number.toString().split('')

    for (let i = 0; i < digitsArray.length; i++) {
        const currentDigit = Number(digitsArray[i]);
        
        if (currentDigit % 2 === 0){
            evensSum += currentDigit
        } else {
            oddsSum += currentDigit
        }
    }

    console.log(`Odd sum = ${oddsSum}, Even sum = ${evensSum}`)
}

solve(1000435)