import { analyzeArray } from "../arrayAnalyzer.js";
import { expect } from "chai";

describe('test_analyzeArray', () => {
    it('should return undefined is input parameter is not a array', () => {
        expect(analyzeArray(42)).to.be.undefined
    })
    it('should return undefined is input parameter is empty array', () => {
        expect(analyzeArray([])).to.be.undefined
    })
    it('should return undefined if any of elements is not a number', () => {
        expect(analyzeArray([7, 13, 5, 'pet', 42])).to.be.undefined
    })
    it('shoud return correct object if input parameter is a array with numbers', () => {
        // Arrange
        let inputArray = [ 7, 13, -6, 20, 3, -10 ]
        // Act
        let result = analyzeArray(inputArray)
        // Assert
        expect(result.min).to.equal(-10)
        expect(result.max).to.equal(20)
        expect(result.length).to.equal(6)
    })
    it('shoud return correct object if input parameter is a array with single element', () => {
        // Arrange
        let inputArray = [ 7 ]
        // Act
        let result = analyzeArray(inputArray)
        // Assert
        expect(result.min).to.equal(7)
        expect(result.max).to.equal(7)
        expect(result.length).to.equal(1)
    })
    it('shoud return correct object if input parameter is a array with equal elements', () => {
        // Arrange
        let inputArray = [ 13, 13, 13, 13, 13 ]
        // Act
        let result = analyzeArray(inputArray)
        // Assert
        expect(result.min).to.equal(13)
        expect(result.max).to.equal(13)
        expect(result.length).to.equal(5)
    })
})