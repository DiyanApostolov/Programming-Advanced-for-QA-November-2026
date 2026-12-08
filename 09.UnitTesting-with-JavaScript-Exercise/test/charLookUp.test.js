import { lookupChar } from '../charLookUp.js'
import { expect } from 'chai'

describe('test_lookupChar', () => {
    it('should return undefined is first parameter is not a string', () => {
        expect(lookupChar(42, 3)).to.be.undefined
    })
    it('should return undefined is second parameter is not a integer number', () => {
        expect(lookupChar('Hello', '3')).to.be.undefined
        expect(lookupChar('Hello', 3.14)).to.be.undefined
    })
    it('should return "Incorrect index" if index is not valid', () => {
        expect(lookupChar('Hello', -2)).to.equal("Incorrect index")
        expect(lookupChar('Hello', 5)).to.equal("Incorrect index")
        expect(lookupChar('Hello', 12)).to.equal("Incorrect index")
    })
    it('should return character at valid given idex', () => {
        expect(lookupChar('Pesho', 0)).to.equal('P')
        expect(lookupChar('Pesho', 3)).to.equal('h')
    })
})