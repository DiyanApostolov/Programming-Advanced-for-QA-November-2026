import { isOddOrEven } from '../isOddOrEven.js'
import { describe } from 'mocha'
import { expect } from 'chai'

describe('test_isOddOrEven', () => {
    it('should return undefined if input parameter is not a string', () => {
        // Arrange
        let input = 42

        // Act
        let result = isOddOrEven(input)

        // Assert
        expect(result).to.be.undefined
        expect(isOddOrEven([1, 2, 3])).to.be.undefined
        expect(isOddOrEven({})).to.be.undefined
        expect(isOddOrEven(null)).to.be.undefined
    })
    it('should return even if input parameter is string with even length', () => {
        // Arrange
        let input = 'Dido'
        let expected = 'even'

        // Act
        let result = isOddOrEven(input)

        // Assert
        expect(result).to.equal(expected)
    })
    it('should return even if input parameter is string with even length', () => {
        // Arrange
        let input = 'Pesho'
        let expected = 'odd'

        // Act
        let result = isOddOrEven(input)

        // Assert
        expect(result).to.equal(expected)
    })
})