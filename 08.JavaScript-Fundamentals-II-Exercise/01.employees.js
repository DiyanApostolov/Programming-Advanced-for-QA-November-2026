// solution with empty object

function solve(array){
    let person = {}

    for (const fullName of array) {
        person.name = fullName
        person.personalNumber = fullName.length

        console.log(`Name: ${person.name} -- Personal Number: ${person.personalNumber}` )
    }
}

// solution with class

function employee(array){
    class Employee {
        constructor(name, personalNumber){
            this.fullName = name
            this.personalNumber = personalNumber
        }

        printInfo(){
            return `Name: ${this.fullName} -- Personal Number: ${this.personalNumber}`
        }
    }

    for (const name of array) {
        let newEmployee = new Employee(name, name.length)

        console.log(newEmployee.printInfo())
    }
}

employee([
'Silas Butler',
'Adnaan Buckley',
'Juan Peterson',
'Brendan Villarreal'
]
)
