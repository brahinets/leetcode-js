import { longestArithmetic } from '../script'

describe('3872. Longest Arithmetic Sequence After Changing At Most One Element', (): void => {
    it('replacing a middle element bridges two runs', (): void => {
        const nums: number[] = [9, 7, 5, 10, 1]

        const result: number = longestArithmetic(nums)

        expect(result)
            .toBe(5)
    })

    it('replacing the first element extends the run', (): void => {
        const nums: number[] = [1, 2, 6, 7]

        const result: number = longestArithmetic(nums)

        expect(result)
            .toBe(3)
    })

    it('already arithmetic array', (): void => {
        const nums: number[] = [1, 3, 5, 7, 9]

        const result: number = longestArithmetic(nums)

        expect(result)
            .toBe(5)
    })

    it('all elements equal', (): void => {
        const nums: number[] = [4, 4, 4, 4]

        const result: number = longestArithmetic(nums)

        expect(result)
            .toBe(4)
    })

    it('odd gap forbids bridging so only one side extends', (): void => {
        const nums: number[] = [1, 2, 4, 5]

        const result: number = longestArithmetic(nums)

        expect(result)
            .toBe(3)
    })

    it('replacing the last element extends the run', (): void => {
        const nums: number[] = [2, 4, 6, 20]

        const result: number = longestArithmetic(nums)

        expect(result)
            .toBe(4)
    })
})
