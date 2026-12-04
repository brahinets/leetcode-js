import {describe, expect, it} from '@jest/globals'

import {firstMatchingIndex} from '../script'

describe('3884. First Matching Character From Both Ends', (): void => {
    it('finds the first matching pair before the middle', (): void => {
        const input: string = 'abcacbd'

        const result: number = firstMatchingIndex(input)

        expect(result)
            .toBe(1)
    })

    it('matches the coinciding middle character of an odd-length string', (): void => {
        const input: string = 'abc'

        const result: number = firstMatchingIndex(input)

        expect(result)
            .toBe(1)
    })

    it('gives no match when every pair of mirrored characters differs', (): void => {
        const input: string = 'abcdab'

        const result: number = firstMatchingIndex(input)

        expect(result)
            .toBe(-1)
    })

    it('matches the single character of a one-letter string', (): void => {
        const input: string = 'z'

        const result: number = firstMatchingIndex(input)

        expect(result)
            .toBe(0)
    })

    it('matches identical characters at the outermost pair', (): void => {
        const input: string = 'aba'

        const result: number = firstMatchingIndex(input)

        expect(result)
            .toBe(0)
    })

    it('gives no match for a two-letter string of distinct characters', (): void => {
        const input: string = 'ab'

        const result: number = firstMatchingIndex(input)

        expect(result)
            .toBe(-1)
    })
})
