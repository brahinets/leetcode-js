import { maxSelectedElements } from '../script'

describe('3041. Maximize Consecutive Elements in an Array After Modification', (): void => {
    it('increasing some elements bridges gaps #1', (): void => {
        const nums: number[] = [2, 1, 5, 1, 1]

        const result: number = maxSelectedElements(nums)

        expect(result)
            .toBe(3)
    })

    it('no consecutive run can be formed #2', (): void => {
        const nums: number[] = [1, 4, 7, 10]

        const result: number = maxSelectedElements(nums)

        expect(result)
            .toBe(1)
    })

    it('single element', (): void => {
        const nums: number[] = [1]

        const result: number = maxSelectedElements(nums)

        expect(result)
            .toBe(1)
    })

    it('all elements equal allow only two values', (): void => {
        const nums: number[] = [5, 5, 5, 5]

        const result: number = maxSelectedElements(nums)

        expect(result)
            .toBe(2)
    })

    it('already consecutive elements', (): void => {
        const nums: number[] = [1, 2, 3, 4]

        const result: number = maxSelectedElements(nums)

        expect(result)
            .toBe(4)
    })

    it('maximum value does not overflow the table', (): void => {
        const nums: number[] = [1000000, 1000000]

        const result: number = maxSelectedElements(nums)

        expect(result)
            .toBe(2)
    })
})
