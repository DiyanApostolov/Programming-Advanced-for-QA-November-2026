function solve(firstChar, secondChar){
    let startIndex = Math.min(firstChar.charCodeAt(), secondChar.charCodeAt())
    let endIndex = Math.max(firstChar.charCodeAt(), secondChar.charCodeAt())

    let output = []

    for (let i = startIndex + 1; i < endIndex; i++) {
        let currentChar = String.fromCharCode(i)
        output.push(currentChar)
    }

    console.log(output.join(' '))
}

solve('C',
'#'

)