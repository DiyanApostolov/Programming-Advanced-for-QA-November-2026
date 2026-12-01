function solve(inputArray){
    let movies = [] // array for movies as objects

    for (const movieInfo of inputArray) {
        if (movieInfo.startsWith('addMovie')){
            let movieName = movieInfo.substring(9)

            movies.push({name: movieName})
        } else if (movieInfo.includes('directedBy')){
            let [movieName, directorName] = movieInfo.split(' directedBy ')

            // take object by refence
            let movie = movies.find(m => m.name === movieName)

            // if movie is find => true
            // if movie is not find (undefined) => false
            if (movie){
                movie.director = directorName
            }
        } else if (movieInfo.includes('onDate')){
            let [movieName, movieDate] = movieInfo.split(' onDate ')

            let movie = movies.find(m => m.name === movieName)

            if (movie){
                movie.date = movieDate
            }
        }
    }

    for (const movie of movies) {
        // if not find director property => false
        // if not find date property => false
        if (movie.director && movie.date){
            console.log(JSON.stringify(movie))
        }
    }
}

solve([
'addMovie Fast and Furious',
'addMovie Godfather',
'addMovie Matrix',
'Inception directedBy Christopher Nolan',
'Godfather directedBy Francis Ford Coppola',
'Godfather onDate 29.07.2018',
'Fast and Furious onDate 30.07.2018',
'Batman onDate 01.08.2018',
'Fast and Furious directedBy Rob Cohen'
]
)