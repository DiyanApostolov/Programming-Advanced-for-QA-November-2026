import { mathEnforcer } from "../mathEnforcer.js";
import { assert } from "chai";

describe('test_mathEnforcer', () => {
    describe('test_addFive', () => {
        it('should return undefined if input parameter is not a number', () => {
            assert.equal(mathEnforcer.addFive('pet'), undefined)
        })
        it('shoud add five if input parameter is a number', () => {
            assert.equal(mathEnforcer.addFive(42), 47)
            assert.equal(mathEnforcer.addFive(-10), -5)
            assert.closeTo(mathEnforcer.addFive(5.57), 10.57, 0.01)
        })
    })
    describe('test_subtractTen', () => {
        it('should return undefined if input parameter is not a number', () => {
            assert.equal(mathEnforcer.subtractTen('tri'), undefined)
        })
        it('shoud subtract ten if input parameter is a number', () => {
            assert.equal(mathEnforcer.subtractTen(25), 15)
            assert.equal(mathEnforcer.subtractTen(-3), -13)
            assert.closeTo(mathEnforcer.subtractTen(13.3894756), 3.389, 0.001)
        })
    })
    describe('test_sum', () => {
        it('should return undefined if both parameters is not a number', () => {
            assert.equal(mathEnforcer.sum('pet', 5), undefined)
            assert.equal(mathEnforcer.sum(5, 'pet'), undefined)
        })
        it('shoud retur sum if input parameters is a number', () => {
            assert.equal(mathEnforcer.sum(5, 12), 17)
            assert.equal(mathEnforcer.sum(-5, 12), 7)
            assert.closeTo(mathEnforcer.sum(3.1455, 5.2876), 8.43, 0.01)
        })
    })
})