function solve(inputArray){
    class Town {
        constructor(townName, lat, long){
            this.name = townName
            this.latitude = Number(lat)
            this.longitude = Number(long)
        }

        printInfo(){
            return `{ town: '${this.name}', latitude: '${this.latitude.toFixed(2)}', longitude: '${this.longitude.toFixed(2)}' }`
        }
    }

    for (const input of inputArray) {
        let [townName, townLatitude, townLongitude] = input.split(' | ')

        let newCity = new Town(townName, townLatitude, townLongitude)

        console.log(newCity.printInfo())
    }
}

solve(['Sofia | 42.696552 | 23.32601',
'Beijing | 39.913818 | 116.363625']
)