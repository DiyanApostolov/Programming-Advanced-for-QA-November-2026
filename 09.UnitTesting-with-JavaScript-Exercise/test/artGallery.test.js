import { artGallery } from "../artGallery.js"
import { expect } from "chai"

describe('artGallery', () => {
    describe('test addArtwork', () => {
        it('should throw an error if title is not a string', () => {
            expect(() => artGallery.addArtwork(7, '50 x 70', 'Picasso')).to.throw("Invalid Information!")
        })
        it('should throw an error if artist is not a string', () => {
            expect(() => artGallery.addArtwork('title', '50 x 70', 5)).to.throw("Invalid Information!")
        })
        it('should throw an error if dimension is not in valid format', () => {
            expect(() => artGallery.addArtwork('title', '50x 70', 'Picasso')).to.throw("Invalid Dimensions!")
        })
        it('should throw an error if artist is not allowed', () => {
            expect(() => artGallery.addArtwork('title', '50 x 70', 'Pesho')).to.throw("This artist is not allowed in the gallery!")
        })
        it('should return proper message if all parameters are valid', () => {
            let expectedMessage = "Artwork added successfully: 'Weeping Woman' by Picasso with dimensions 60 x 90."
            expect(artGallery.addArtwork('Weeping Woman', '60 x 90', 'Picasso')).to.equal(expectedMessage)
        })
    })
    describe('test calculateCosts', () => {
        it('should throw an error if any parameter are not valid', () => {
            //check first parameter is a number
            expect(() => artGallery.calculateCosts('300', 100, true)).to.throw("Invalid Information!")
            //check second parameter is a number
            expect(() => artGallery.calculateCosts(300, '100', true)).to.throw("Invalid Information!")
            //check first parameter is a positive number
            expect(() => artGallery.calculateCosts(-300, 100, true)).to.throw("Invalid Information!")
            //check second parameter is positive number
            expect(() => artGallery.calculateCosts(300, -100, true)).to.throw("Invalid Information!")
            //check third parameter is a boolean
            expect(() => artGallery.calculateCosts(300, 100, 'blabla')).to.throw("Invalid Information!")
        })
        it('correct calculations with a sponsor', ()=> {
            let expectedMessage = "Exhibition and insurance costs are 360$, reduced by 10% with the help of a donation from your sponsor."
            expect(artGallery.calculateCosts(300, 100, true)).to.equal(expectedMessage)
        })
        it('correct calculations without a sponsor', ()=> {
            let expectedMessage = "Exhibition and insurance costs are 400$."
            expect(artGallery.calculateCosts(300, 100, false)).to.equal(expectedMessage)
        })
    })
    describe('test organizeExhibits', () => {
        it('should throw an error if any parameter are not valid', () => {
            //check first parameter is a number
            expect(() => artGallery.organizeExhibits('pet', 20)).to.throw("Invalid Information!")
            //check second parameter is a number
            expect(() => artGallery.organizeExhibits(7, 'ten')).to.throw("Invalid Information!")
            //check first parameter is a positive number
            expect(() => artGallery.organizeExhibits(-7, 20)).to.throw("Invalid Information!")
            //check second parameter is a positive number
            expect(() => artGallery.organizeExhibits(7, -10)).to.throw("Invalid Information!")
        })
        it('should return proper message if artworksPerSpace is lower than five', () => {
            let expectedMessage = "There are only 4 artworks in each display space, you can add more artworks."
            expect(artGallery.organizeExhibits(17, 4)).to.equal(expectedMessage)
        })
        it('should return proper message if artworksPerSpace is greater or equal to five', () => {
            // equal to five
            let expectedMessageEqualFive = "You have 3 display spaces with 5 artworks in each space."
            expect(artGallery.organizeExhibits(16, 3)).to.equal(expectedMessageEqualFive)
            // greater than five
            let expectedMessageGreaterThanFive = "You have 5 display spaces with 7 artworks in each space."
            expect(artGallery.organizeExhibits(37, 5)).to.equal(expectedMessageGreaterThanFive)
        })
    })
})