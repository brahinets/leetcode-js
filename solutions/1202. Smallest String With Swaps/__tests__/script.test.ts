import { smallestStringWithSwaps } from '../script'

describe('1202. Smallest String With Swaps', (): void => {
    it('swaps characters within independent pairs', (): void => {
        const input: string = 'dcab'
        const pairs: number[][] = [[0, 3], [1, 2]]

        const result: string = smallestStringWithSwaps(input, pairs)

        expect(result)
            .toBe('bacd')
    })

    it('merges overlapping pairs into one connected component', (): void => {
        const input: string = 'dcab'
        const pairs: number[][] = [[0, 3], [1, 2], [0, 2]]

        const result: string = smallestStringWithSwaps(input, pairs)

        expect(result)
            .toBe('abcd')
    })

    it('connects all indices through a chain of pairs', (): void => {
        const input: string = 'cba'
        const pairs: number[][] = [[0, 1], [1, 2]]

        const result: string = smallestStringWithSwaps(input, pairs)

        expect(result)
            .toBe('abc')
    })

    it('keeps the string unchanged without any pairs', (): void => {
        const input: string = 'edbca'
        const pairs: number[][] = []

        const result: string = smallestStringWithSwaps(input, pairs)

        expect(result)
            .toBe('edbca')
    })

    it('handles a single character string', (): void => {
        const input: string = 'a'
        const pairs: number[][] = [[0, 0]]

        const result: string = smallestStringWithSwaps(input, pairs)

        expect(result)
            .toBe('a')
    })

    it('sorts a large component with repeated characters', (): void => {
        const input: string = 'cbaacb'
        const pairs: number[][] = [[0, 5], [1, 4], [2, 3], [1, 2]]

        const result: string = smallestStringWithSwaps(input, pairs)

        expect(result)
            .toBe('baabcc')
    })

    it('handles duplicate pairs without breaking components', (): void => {
        const input: string = 'dcab'
        const pairs: number[][] = [[0, 3], [0, 3], [1, 2]]

        const result: string = smallestStringWithSwaps(input, pairs)

        expect(result)
            .toBe('bacd')
    })
})
