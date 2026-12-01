function solve(arr1, arr2){
    // empty ovject for KVP collection
    let store = {}

    for (let i = 0; i < arr1.length; i+=2) {
        const product = arr1[i];           // even index
        const quantity = Number(arr1[i+1]) // odd index

        // check if object has property (key) with product name
        if(store.hasOwnProperty(product)){
            store[product] += quantity // update quantity
        } else {
            store[product] = quantity  // new property (key)
        }
    }

    for (let i = 0; i < arr2.length; i+=2) {
        const product = arr2[i];           // even index
        const quantity = Number(arr2[i+1]) // odd index
        
        if(store.hasOwnProperty(product)){
            store[product] += quantity
        } else {
            store[product] = quantity
        }
    }

    for (const key in store) {
        console.log(`${key} -> ${store[key]}`)
    }
}

solve([
'Chips', '5', 'CocaCola', '9', 'Bananas', '14', 'Pasta', '4', 'Beer', '2'
],
[
'Flour', '44', 'Oil', '12', 'Pasta', '7', 'Tomatoes', '70', 'Bananas', '30'
]
)