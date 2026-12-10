import { arrayChange } from '../script'

describe('2295. Replace Elements in an Array', (): void => {
    it('sequence of replacements #1', (): void => {
        expect(arrayChange([1, 2, 4, 6], [[1, 3], [4, 7], [6, 1]]))
            .toEqual([3, 2, 7, 1])
    })

    it('replacement chained on the same position #2', (): void => {
        expect(arrayChange([1, 2], [[1, 3], [2, 1], [3, 2]]))
            .toEqual([2, 1])
    })

    it('single element replaced', (): void => {
        expect(arrayChange([5], [[5, 6]]))
            .toEqual([6])
    })

    it('value replaced repeatedly in a chain', (): void => {
        expect(arrayChange([1], [[1, 2], [2, 3], [3, 4]]))
            .toEqual([4])
    })

    it('large values within constraints', (): void => {
        expect(arrayChange([1000000, 1], [[1000000, 999999]]))
            .toEqual([999999, 1])
    })
})
