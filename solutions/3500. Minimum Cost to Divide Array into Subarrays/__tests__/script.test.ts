import { minimumCost } from '../script'

describe('3500. Minimum Cost to Divide Array into Subarrays', (): void => {
    it('splitting into two subarrays is cheapest', (): void => {
        const nums: number[] = [3, 1, 4]
        const cost: number[] = [4, 6, 6]
        const k: number = 1

        const result: number = minimumCost(nums, cost, k)

        expect(result)
            .toBe(110)
    })

    it('several subarrays with a large order penalty', (): void => {
        const nums: number[] = [4, 8, 5, 1, 14, 2, 2, 12, 1]
        const cost: number[] = [7, 2, 8, 4, 2, 2, 1, 1, 2]
        const k: number = 7

        const result: number = minimumCost(nums, cost, k)

        expect(result)
            .toBe(985)
    })

    it('single element', (): void => {
        const nums: number[] = [5]
        const cost: number[] = [3]
        const k: number = 2

        const result: number = minimumCost(nums, cost, k)

        expect(result)
            .toBe(21)
    })

    it('negative costs favor a single subarray', (): void => {
        const nums: number[] = [1, 2]
        const cost: number[] = [-1, -1]
        const k: number = 1

        const result: number = minimumCost(nums, cost, k)

        expect(result)
            .toBe(-8)
    })
})
