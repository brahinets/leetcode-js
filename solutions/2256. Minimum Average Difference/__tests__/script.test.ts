import { minimumAverageDifference } from '../script'

describe('2256. Minimum Average Difference', (): void => {
    it('multiple indices with equal averages #1', (): void => {
        expect(minimumAverageDifference([2, 5, 3, 9, 5, 3])).toBe(3)
    })

    it('single element', (): void => {
        expect(minimumAverageDifference([0])).toBe(0)
    })

    it('smallest index wins on tie', (): void => {
        expect(minimumAverageDifference([1, 1])).toBe(0)
    })

    it('all zeros', (): void => {
        expect(minimumAverageDifference([0, 0, 0, 0])).toBe(0)
    })

    it('strictly increasing values', (): void => {
        expect(minimumAverageDifference([1, 2, 3, 4, 5])).toBe(0)
    })

    it('large values near constraint upper bound', (): void => {
        expect(minimumAverageDifference([100000, 100000, 100000])).toBe(0)
    })

    it('decreasing values', (): void => {
        expect(minimumAverageDifference([5, 4, 3, 2, 1])).toBe(1)
    })

    it('two elements with distinct values', (): void => {
        expect(minimumAverageDifference([4, 0])).toBe(1)
    })
})
