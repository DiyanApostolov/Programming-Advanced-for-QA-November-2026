function solve(array){
    for (const number of array) {
        let originalNumber = number.toString() 
        let reversedNumber = originalNumber.split('').reverse().join('')

        if (originalNumber === reversedNumber){
            console.log('true')
        } else {
            console.log('false')
        }
    }
}

// functional solution
function checkPalindrome(array){
    for (const number of array) {
        console.log(number == number.toString().split('').reverse().join(''))
    }
}

checkPalindrome([123,323,421,121, 500])