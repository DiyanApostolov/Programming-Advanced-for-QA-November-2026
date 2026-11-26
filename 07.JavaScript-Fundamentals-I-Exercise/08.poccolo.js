function solve(array){
    let parkingLot = []

    for (const carInfo of array) {
        let direction = carInfo.split(', ')[0]
        let carNumber = carInfo.split(', ')[1]

        if (direction === 'IN'){
            if(!parkingLot.includes(carNumber)){
                parkingLot.push(carNumber)
            }
        } else if (direction === 'OUT') {
            let carIndex = parkingLot.indexOf(carNumber)

            if (carIndex != -1){
                parkingLot.splice(carIndex, 1)
            }
        }
    }

    if (parkingLot.length === 0){
        console.log("Parking Lot is Empty")
    } else {
        for (const carNumber of parkingLot.sort()) {
            console.log(carNumber)
        }
    }
}

solve(['IN, CA2844AA',
'IN, CA1234TA',
'OUT, CA2844AA',
'IN, CA9999TT',
'IN, CA2866HI',
'OUT, CA1234TA',
'IN, CA2844AA',
'OUT, CA2866HI',
'IN, B9876HH',
'IN, CA2822UU']
)