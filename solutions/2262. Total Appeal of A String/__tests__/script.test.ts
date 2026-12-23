import { appealSum } from '../script'

describe('2262. Total Appeal of A String', (): void => {
    it('counts repeated letters once per substring', (): void => {
        const text: string = 'abbca'

        const result: number = appealSum(text)

        expect(result)
            .toBe(28)
    })

    it('sums substring lengths when all letters are distinct', (): void => {
        const text: string = 'code'

        const result: number = appealSum(text)

        expect(result)
            .toBe(20)
    })

    it('handles a single character', (): void => {
        const text: string = 'z'

        const result: number = appealSum(text)

        expect(result)
            .toBe(1)
    })

    it('counts every substring once for one repeated letter', (): void => {
        const text: string = 'aaaa'

        const result: number = appealSum(text)

        expect(result)
            .toBe(10)
    })

    it('stays exact at the maximum length with all letters', (): void => {
        const alphabet: string = 'abcdefghijklmnopqrstuvwxyz'
        const text: string = alphabet.repeat(4000).slice(0, 100000)

        const result: number = appealSum(text)

        expect(result)
            .toBe(129968802600)
    })
})
