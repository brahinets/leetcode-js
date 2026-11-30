import {Cashier} from "../script"

describe('1357. Apply Discount Every n Orders', (): void => {
    it('applies discount on every nth customer in a rotating schedule', (): void => {
        const cashier: Cashier = new Cashier(3, 50, [1, 2, 3, 4, 5, 6, 7], [100, 200, 300, 400, 300, 200, 100])

        expect(cashier.getBill([1, 2], [1, 2])).toBeCloseTo(500.0, 5)
        expect(cashier.getBill([3, 7], [10, 10])).toBeCloseTo(4000.0, 5)
        expect(cashier.getBill([1, 2, 3, 4, 5, 6, 7], [1, 1, 1, 1, 1, 1, 1])).toBeCloseTo(800.0, 5)
        expect(cashier.getBill([4], [10])).toBeCloseTo(4000.0, 5)
        expect(cashier.getBill([7, 3], [10, 10])).toBeCloseTo(4000.0, 5)
        expect(cashier.getBill([7, 5, 3, 1, 6, 4, 2], [10, 10, 10, 9, 9, 9, 7])).toBeCloseTo(7350.0, 5)
        expect(cashier.getBill([2, 3, 5], [5, 3, 2])).toBeCloseTo(2500.0, 5)
    })

    it('never applies discount when discount is zero', (): void => {
        const cashier: Cashier = new Cashier(1, 0, [10, 20], [50, 75])

        expect(cashier.getBill([10], [2])).toBeCloseTo(100.0, 5)
        expect(cashier.getBill([20], [4])).toBeCloseTo(300.0, 5)
    })

    it('applies full discount of one hundred percent', (): void => {
        const cashier: Cashier = new Cashier(1, 100, [5], [30])

        expect(cashier.getBill([5], [3])).toBeCloseTo(0.0, 5)
    })

    it('discounts every customer when n equals one', (): void => {
        const cashier: Cashier = new Cashier(1, 25, [1, 2], [10, 20])

        expect(cashier.getBill([1], [10])).toBeCloseTo(75.0, 5)
        expect(cashier.getBill([2], [10])).toBeCloseTo(150.0, 5)
    })

    it('handles a single product purchase', (): void => {
        const cashier: Cashier = new Cashier(10, 40, [100, 200], [999, 1])

        expect(cashier.getBill([200], [1000])).toBeCloseTo(1000.0, 5)
    })
})
