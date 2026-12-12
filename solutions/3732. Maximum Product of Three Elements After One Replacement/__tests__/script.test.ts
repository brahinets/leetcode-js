import { maximumProduct } from '../script'

describe('3732. Maximum Product of Three Elements After One Replacement', (): void => {
    it('replacing zero with the negative limit flips two signs #1', (): void => {
        expect(maximumProduct([-5, 7, 0]))
            .toBe(3500000)
    })

    it('replacing one negative keeps another negative for the product #2', (): void => {
        expect(maximumProduct([-4, -2, -1, -3]))
            .toBe(1200000)
    })

    it('a zero always remains in a three element array #3', (): void => {
        expect(maximumProduct([0, 10, 0]))
            .toBe(0)
    })

    it('replacing an element with its own value keeps the best triple', (): void => {
        expect(maximumProduct([1, 2, 3]))
            .toBe(100000 * 2 * 3)
    })

    it('two extreme negatives pair with the positive limit', (): void => {
        expect(maximumProduct([-100000, -100000, 5]))
            .toBe(100000 * 100000 * 100000)
    })

    it('all negative array replaces the largest with the positive limit', (): void => {
        expect(maximumProduct([-3, -2, -1]))
            .toBe(100000 * (-3) * (-2))
    })

    it('all positive array replaces an element outside the top pair', (): void => {
        expect(maximumProduct([1, 2, 3, 4]))
            .toBe(100000 * 4 * 3)
    })

    it('zeros force a zero product when they cannot all be replaced', (): void => {
        expect(maximumProduct([0, 0, 5]))
            .toBe(0)
    })

    it('mixed signs pair the most negative with the negative limit', (): void => {
        expect(maximumProduct([-7, 2, 3]))
            .toBe(100000 * (-7) * 3 * -1)
    })

    it('duplicates are tracked correctly across the extreme values', (): void => {
        expect(maximumProduct([5, 5, 5, 5]))
            .toBe(100000 * 5 * 5)
    })

    it('extreme boundary values combine with the replacement limit', (): void => {
        expect(maximumProduct([-100000, 100000, 1]))
            .toBe(-100000 * 100000 * -100000)
    })

    it('two large negatives beat a positive pair with the positive limit', (): void => {
        expect(maximumProduct([-50, -60, 3, 4]))
            .toBe(100000 * (-50) * (-60))
    })
})
