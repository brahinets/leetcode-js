import { secondHighest } from '../script'

describe('1796. Second Largest Digit in a String', (): void => {
    it('distinct digits scattered among letters', (): void => {
        expect(secondHighest('dfa12321afd')).toBe(2)
    })

    it('only one distinct digit repeated', (): void => {
        expect(secondHighest('abc1111')).toBe(-1)
    })

    it('no digits present', (): void => {
        expect(secondHighest('abc')).toBe(-1)
    })

    it('single character string with a digit', (): void => {
        expect(secondHighest('9')).toBe(-1)
    })

    it('single character string with a letter', (): void => {
        expect(secondHighest('z')).toBe(-1)
    })

    it('largest digit appears before the second largest', (): void => {
        expect(secondHighest('ck077')).toBe(0)
    })

    it('all ten digits present', (): void => {
        expect(secondHighest('abc0123456789xyz')).toBe(8)
    })
})
