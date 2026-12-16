import { longestSubarray } from '../script'

describe('3738. Longest Non-Decreasing Subarray After Replacing at Most One Element', (): void => {
    it('replacing a dip extends the run #1', (): void => {
        const nums: number[] = [1, 2, 3, 1, 2]

        const result: number = longestSubarray(nums)

        expect(result)
            .toBe(4)
    })

    it('all elements equal #2', (): void => {
        const nums: number[] = [2, 2, 2, 2, 2]

        const result: number = longestSubarray(nums)

        expect(result)
            .toBe(5)
    })

    it('single element', (): void => {
        const nums: number[] = [7]

        const result: number = longestSubarray(nums)

        expect(result)
            .toBe(1)
    })

    it('replacement bridges two runs into one', (): void => {
        const nums: number[] = [1, 2, 9, 3, 4]

        const result: number = longestSubarray(nums)

        expect(result)
            .toBe(5)
    })

    it('strictly decreasing array', (): void => {
        const nums: number[] = [5, 4, 3, 2, 1]

        const result: number = longestSubarray(nums)

        expect(result)
            .toBe(2)
    })

    it('runs cannot be bridged because of a value gap', (): void => {
        const nums: number[] = [1, 5, 5, 2, 2]

        const result: number = longestSubarray(nums)

        expect(result)
            .toBe(4)
    })

    it('replacing the first element extends the run', (): void => {
        const nums: number[] = [10, 1, 2, 3]

        const result: number = longestSubarray(nums)

        expect(result)
            .toBe(4)
    })

    it('negative values', (): void => {
        const nums: number[] = [-1000000000, 1000000000, -5, -4]

        const result: number = longestSubarray(nums)

        expect(result)
            .toBe(4)
    })
})
