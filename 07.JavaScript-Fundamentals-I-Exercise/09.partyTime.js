function solve(array){
    let guestList = []

    while(array[0] !== 'PARTY'){
        let guestId = array.shift()
        guestList.push(guestId)
    }

    // remove 'PARTY' string from the array
    array.shift()

    for (const commingGuest of array) {
        if (guestList.includes(commingGuest)){
            let guestIndex = guestList.indexOf(commingGuest)

            guestList.splice(guestIndex, 1)
        }
    }

    let vipGuests = guestList.filter(guest => !isNaN(guest[0]))
    let regularGuests = guestList.filter(guest => isNaN(guest[0]))

    console.log(guestList.length)
    console.log(vipGuests.join('\n'))
    console.log(regularGuests.join('\n'))
}

solve(['7IK9Yo0h',
'9NoBUajQ',
'Ce8vwPmE',
'SVQXQCbc',
'tSzE5t0p',
'42kdsjhf',
'PARTY',
'9NoBUajQ',
'Ce8vwPmE',
'SVQXQCbc'
])