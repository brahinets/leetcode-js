import { longestGoodSubsequence } from '../script'

describe('4141. Longest Subsequence With Prime Differences II', (): void => {
    it('chains prime value differences in increasing order', (): void => {
        const nums: number[] = [1, 4, 6, 10]

        const result: number = longestGoodSubsequence(nums)

        expect(result)
            .toBe(3)
    })

    it('chains prime differences across non-monotonic values', (): void => {
        const nums: number[] = [1, 4, 10, 9, 6]

        const result: number = longestGoodSubsequence(nums)

        expect(result)
            .toBe(4)
    })

    it('all values equal leaves a single element subsequence', (): void => {
        const nums: number[] = [5, 5, 5, 5]

        const result: number = longestGoodSubsequence(nums)

        expect(result)
            .toBe(1)
    })

    it('two elements with non-prime difference', (): void => {
        const nums: number[] = [1, 5]

        const result: number = longestGoodSubsequence(nums)

        expect(result)
            .toBe(1)
    })

    it('two elements with difference of two', (): void => {
        const nums: number[] = [1, 3]

        const result: number = longestGoodSubsequence(nums)

        expect(result)
            .toBe(2)
    })

    it('consecutive values only connect across a gap of two', (): void => {
        const nums: number[] = [1, 2, 3]

        const result: number = longestGoodSubsequence(nums)

        expect(result)
            .toBe(2)
    })

    it('even values connect through repeated difference two', (): void => {
        const nums: number[] = [1, 3, 5, 7]

        const result: number = longestGoodSubsequence(nums)

        expect(result)
            .toBe(4)
    })

    it('largest composite difference below value limit', (): void => {
        const nums: number[] = [1, 10000000]

        const result: number = longestGoodSubsequence(nums)

        expect(result)
            .toBe(1)
    })

    it('largest prime difference below value limit', (): void => {
        const nums: number[] = [1, 9999992]

        const result: number = longestGoodSubsequence(nums)

        expect(result)
            .toBe(2)
    })

    it('maximum array length with prime step of two', (): void => {
        const nums: number[] = Array.from(
            { length: 1000 },
            (_: unknown, index: number): number => index * 2 + 1
        )

        const result: number = longestGoodSubsequence(nums)

        expect(result)
            .toBe(1000)
    })
})
