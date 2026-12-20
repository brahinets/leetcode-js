import { longestGoodSubsequence } from '../script'

describe('4139. Longest Subsequence With Prime Differences I', (): void => {
    it('picks two elements separated by a prime index gap', (): void => {
        const nums: number[] = [5, 20, 11]

        const result: number = longestGoodSubsequence(nums)

        expect(result)
            .toBe(2)
    })

    it('chains gaps of three and two across the array', (): void => {
        const nums: number[] = [12, 5, 10, 13, 15, 6]

        const result: number = longestGoodSubsequence(nums)

        expect(result)
            .toBe(3)
    })

    it('two elements with non-prime gap', (): void => {
        const nums: number[] = [1, 2]

        const result: number = longestGoodSubsequence(nums)

        expect(result)
            .toBe(1)
    })

    it('three elements where only the outer pair is valid', (): void => {
        const nums: number[] = [1, 2, 3]

        const result: number = longestGoodSubsequence(nums)

        expect(result)
            .toBe(2)
    })

    it('five elements chained by gap of two', (): void => {
        const nums: number[] = [1, 2, 3, 4, 5]

        const result: number = longestGoodSubsequence(nums)

        expect(result)
            .toBe(3)
    })

    it('all elements equal still depend on index gaps only', (): void => {
        const nums: number[] = [7, 7, 7, 7, 7, 7, 7]

        const result: number = longestGoodSubsequence(nums)

        expect(result)
            .toBe(4)
    })

    it('maximum size array with distinct values', (): void => {
        const nums: number[] = Array.from(
            { length: 100 },
            (_: unknown, index: number): number => index + 1
        )

        const result: number = longestGoodSubsequence(nums)

        expect(result)
            .toBe(50)
    })
})
