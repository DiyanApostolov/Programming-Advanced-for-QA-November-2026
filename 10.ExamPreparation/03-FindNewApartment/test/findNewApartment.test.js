import { findNewApartment } from '../findNewApartment.js'
import { describe } from 'mocha'
import { expect, assert } from 'chai'

describe('test_findNewApartment', () =>{
    describe('isGoodLocation', () => {
        it('should throw error on invalid input', () => {
            // test first parameter is a string
            expect(() => findNewApartment.isGoodLocation(7, true)).to.throw("Invalid input!")
            // test socond parameter is a boolean
            expect(() => findNewApartment.isGoodLocation('Sofia', 'ivalid')).to.throw("Invalid input!")
        });
        it('should return "This location is not suitable for you." if location is not valid', () => {
            let expectedMessage = "This location is not suitable for you."
            expect(findNewApartment.isGoodLocation('Burgas', true)).to.equal(expectedMessage)
        });
        it('should return "You can go on home tour!" if location is good and public transport is available', () => {
            let expectedMessage = "You can go on home tour!"
            expect(findNewApartment.isGoodLocation('Varna', true)).to.equal(expectedMessage)
        });
        it('should return "There is no public transport in area." if location is good but public transport is unavailable', () => {
            let expectedMessage = "There is no public transport in area."
            expect(findNewApartment.isGoodLocation('Plovdiv', false)).to.equal(expectedMessage)
        });
    }),
    describe('Test isLargeEnough', () => {
        it('Should return apartments that meet the wanted criteria for minimal square meters', () => {
            let apartments = [45, 100, 68, 50, 47, 80, 35, 40]
            let minimalSquareMeters = 50
            let expected = '100, 68, 50, 80'

            expect(findNewApartment.isLargeEnough(apartments, minimalSquareMeters)).to.equal(expected)
        });

        it('Should throw error on onvalid input', () => {
            let expectedMessage = "Invalid input!"
            // first parameter is not a array
            expect(() => findNewApartment.isLargeEnough('invalid', 50)).to.throw(expectedMessage)
            // second parameter is not a number
            expect(() => findNewApartment.isLargeEnough([10, 20, 30], 'invalid')).to.throw(expectedMessage)
            // first parameter is a empty array
            expect(() => findNewApartment.isLargeEnough([], 'invalid')).to.throw(expectedMessage)
        });
    }),
    describe('isItAffordable', () => {
        it('should throw an error on invalid input', () => {
            // first parameter is not a number
            expect(() => findNewApartment.isItAffordable('invalid', 100)).to.throw("Invalid input!")
            // first parameter is negative number
            expect(() => findNewApartment.isItAffordable(-10, 100)).to.throw("Invalid input!")
            // first parameter is zero
            expect(() => findNewApartment.isItAffordable(0, 100)).to.throw("Invalid input!")
            // second parameter is not a number
            expect(() => findNewApartment.isItAffordable(100, 'invalid')).to.throw("Invalid input!")
            // second parameter is negative number
            expect(() => findNewApartment.isItAffordable(100, -10)).to.throw("Invalid input!")
            // second parameter is zero
            expect(() => findNewApartment.isItAffordable(100, 0)).to.throw("Invalid input!")
        });
        it('should not be affordable if price is greater than budget', () => {
            let expectedMessage = "You don't have enough money for this house!"
            expect(findNewApartment.isItAffordable(100000, 80000)).to.equal(expectedMessage)
        });
        it('should be affordable if price is equal to or less than budget', () => {
            let expectedMessage = "You can afford this home!"
            // price equal to budget
            expect(findNewApartment.isItAffordable(50000, 50000)).to.equal(expectedMessage)
            // price lower than budget
            expect(findNewApartment.isItAffordable(50000, 70000)).to.equal(expectedMessage)
        });
    })
})


