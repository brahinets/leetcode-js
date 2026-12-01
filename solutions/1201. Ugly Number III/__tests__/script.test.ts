import { nthUglyNumber } from '../script'

describe('1201. Ugly Number III', (): void => {
    it('finds third ugly number for divisors 2, 3 and 5', (): void => {
        const result: number = nthUglyNumber(3, 2, 3, 5)

        expect(result).toBe(4)
    })

    it('skips duplicates when divisors share common multiples', (): void => {
        const result: number = nthUglyNumber(4, 2, 3, 4)

        expect(result).toBe(6)
    })

    it('counts coprime divisors independently', (): void => {
        const result: number = nthUglyNumber(5, 2, 11, 13)

        expect(result).toBe(10)
    })

    it('finds the first ugly number as the smallest divisor when one is not ugly', (): void => {
        const result: number = nthUglyNumber(1, 2, 3, 5)

        expect(result).toBe(2)
    })

    it('finds the first ugly number when smallest divisor is greater than one', (): void => {
        const result: number = nthUglyNumber(1, 7, 11, 13)

        expect(result).toBe(7)
    })

    it('handles divisors that are multiples of each other', (): void => {
        const result: number = nthUglyNumber(6, 2, 4, 8)

        expect(result).toBe(12)
    })

    it('handles large n with large divisors', (): void => {
        const result: number = nthUglyNumber(1_000_000_000, 999_999_999, 2, 7)

        expect(result).toBe(1_749_999_998)
    })

    it('handles maximum constraint values with a huge product', (): void => {
        const result: number = nthUglyNumber(1_000_000_000, 1_000_000_000, 999_999_999, 999_999_998)

        expect(result).toBe(2_000_000_000)
    })
})
