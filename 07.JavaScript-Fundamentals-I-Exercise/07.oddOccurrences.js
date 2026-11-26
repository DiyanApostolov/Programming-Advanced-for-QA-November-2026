function solve(text){
    let wordsArray = text.toLowerCase().split(' ')

    let wordsCollection = {}

    for (const word of wordsArray) {
        if(word in wordsCollection){
            wordsCollection[word]++
        } else {
            wordsCollection[word] = 1
        }
    }

    let output = []

    for (const key in wordsCollection) {
        const value = wordsCollection[key]
        
        if (value % 2 != 0){
            output.push(key)
        }
    }

    console.log(output.join(' '))
}

solve('Java C# Php PHP Java PhP 3 C# 3 1 5 C#')