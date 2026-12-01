class Vehicle {
    constructor(type, model, parts, fuel){
        this.type = type
        this.model = model
        this.parts = {
            engine: parts.engine,
            power: parts.power,
            quality: parts.engine * parts.power
        }
        this.fuel = fuel
    }
    
    drive(fuelLoss){
        this.fuel -= fuelLoss
    }
}

let parts = { engine: 6, power: 100 };
let vehicle = new Vehicle('Ford', 'Focus', parts, 50)

console.log(vehicle.fuel);
vehicle.drive(10);
console.log(vehicle.fuel);

console.log(vehicle.parts.quality)


// •	type – a string
// •	model – a string
// •	parts – an object that contains:
// o	engine – number (quality of the engine)
// o	power – number
// o	quality – engine * power
// •	fuel – a number
// •	drive – a function that receives fuel loss and decreases the fuel of the vehicle by that number
