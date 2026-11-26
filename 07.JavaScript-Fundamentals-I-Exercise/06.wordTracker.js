function solve(array){
    // take first element with sfiht and remove in from the array
    // split string by whitespace
    let wordsToTrack = array.shift().split(' ')

    // create new object for key value pair collection
    let output = {}

    for (const word of wordsToTrack) {
        // create new key in output collection with every word to track
        output[word] = 0
    }

    // check every word in input array
    for (const currentWord of array) {
        // check current word is a key in output collection
        if(currentWord in output){
            output[currentWord]++
        }
    }

    // create array with key-value pairs elements
    let outputArray = Object.entries(output)

    // sort array in descendinng order by value
    outputArray.sort((a,b) => b[1] - a[1])

    for (let [key, value] of outputArray) {
        console.log(`${key} - ${value}`)
    }
}

solve([
'this sentence', 
'In', 'this', 'sentence', 'you', 'have', 'to', 'count', 'the', 'occurrences', 'of', 'the', 'words', 'this', 'and', 'sentence', 'because', 'this', 'is', 'your', 'task'
]
)