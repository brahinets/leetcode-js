import { countPairs } from '../script'

describe('4140. Count Pairs With Equal Digit Sum and Index Gap', (): void => {
    it('all elements share the same digit sum with gap of one', (): void => {
        const nums: number[] = [12, 21, 30, 3]
        const minimumGap: number = 1

        const result: number = countPairs(nums, minimumGap)

        expect(result)
            .toBe(6)
    })

    it('only the outer pair meets the required gap', (): void => {
        const nums: number[] = [13, 23, 5, 31]
        const minimumGap: number = 2

        const result: number = countPairs(nums, minimumGap)

        expect(result)
            .toBe(1)
    })

    it('single element array', (): void => {
        const nums: number[] = [5]
        const minimumGap: number = 1

        const result: number = countPairs(nums, minimumGap)

        expect(result)
            .toBe(0)
    })

    it('gap equal to array length leaves no valid pairs', (): void => {
        const nums: number[] = [11, 11, 11]
        const minimumGap: number = 3

        const result: number = countPairs(nums, minimumGap)

        expect(result)
            .toBe(0)
    })

    it('distinct digit sums produce no pairs', (): void => {
        const nums: number[] = [1, 2, 3, 4]
        const minimumGap: number = 1

        const result: number = countPairs(nums, minimumGap)

        expect(result)
            .toBe(0)
    })

    it('gap equal to length minus one allows only the endpoints', (): void => {
        const nums: number[] = [109, 7, 55, 19]
        const minimumGap: number = 3

        const result: number = countPairs(nums, minimumGap)

        expect(result)
            .toBe(1)
    })

    it('upper bound values at maximum digit sum', (): void => {
        const nums: number[] = [999999998, 999999989]
        const minimumGap: number = 1

        const result: number = countPairs(nums, minimumGap)

        expect(result)
            .toBe(1)
    })

    it('minimum and maximum value produce different digit sums', (): void => {
        const nums: number[] = [1000000000, 999999999]
        const minimumGap: number = 1

        const result: number = countPairs(nums, minimumGap)

        expect(result)
            .toBe(0)
    })

    it('maximum array length with identical digit sums', (): void => {
        const nums: number[] = Array.from(
            { length: 100000 },
            (_: unknown): number => 1
        )
        const minimumGap: number = 1

        const result: number = countPairs(nums, minimumGap)

        expect(result)
            .toBe(4999950000)
    })
})
