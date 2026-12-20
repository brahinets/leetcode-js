import { subArrayRanges } from '../script'

describe('2104. Sum of Subarray Ranges', (): void => {
    it('strictly increasing array', (): void => {
        const nums: number[] = [1, 2, 3]

        const result: number = subArrayRanges(nums)

        expect(result)
            .toBe(4)
    })

    it('array with duplicate elements', (): void => {
        const nums: number[] = [1, 3, 3]

        const result: number = subArrayRanges(nums)

        expect(result)
            .toBe(4)
    })

    it('array with negative and positive values', (): void => {
        const nums: number[] = [4, -2, -3, 4, 1]

        const result: number = subArrayRanges(nums)

        expect(result)
            .toBe(59)
    })

    it('single element array', (): void => {
        const nums: number[] = [5]

        const result: number = subArrayRanges(nums)

        expect(result)
            .toBe(0)
    })

    it('all elements equal', (): void => {
        const nums: number[] = [7, 7, 7, 7]

        const result: number = subArrayRanges(nums)

        expect(result)
            .toBe(0)
    })

    it('strictly decreasing array', (): void => {
        const nums: number[] = [3, 2, 1]

        const result: number = subArrayRanges(nums)

        expect(result)
            .toBe(4)
    })

    it('two elements with opposite extremes', (): void => {
        const nums: number[] = [1000000000, -1000000000]

        const result: number = subArrayRanges(nums)

        expect(result)
            .toBe(2000000000)
    })

    it('alternating high and low values', (): void => {
        const nums: number[] = [1, 5, 2, 4]

        const result: number = subArrayRanges(nums)

        expect(result)
            .toBe(20)
    })
})
