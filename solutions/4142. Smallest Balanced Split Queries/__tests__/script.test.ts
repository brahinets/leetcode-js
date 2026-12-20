import { balancedSplits } from '../script'

describe('4142. Smallest Balanced Split Queries', (): void => {
    it('finds smallest split for each queried letter range', (): void => {
        const s: string = 'abcba'
        const queries: string[] = ['ac', 'aa', 'bb', 'yz']

        const result: number[] = balancedSplits(s, queries)

        expect(result)
            .toEqual([-1, 0, 1, 0])
    })

    it('duplicate letters shift the smallest balanced split', (): void => {
        const s: string = 'aabbc'
        const queries: string[] = ['ac', 'ab', 'cc', 'dz']

        const result: number[] = balancedSplits(s, queries)

        expect(result)
            .toEqual([2, 1, -1, 0])
    })

    it('two element string with single occurrence letters', (): void => {
        const s: string = 'ab'
        const queries: string[] = ['ab', 'aa', 'yz']

        const result: number[] = balancedSplits(s, queries)

        expect(result)
            .toEqual([0, -1, 0])
    })

    it('repeated and missing letter ranges across three chars', (): void => {
        const s: string = 'abc'
        const queries: string[] = ['ac', 'ab', 'bc', 'ab', 'zz']

        const result: number[] = balancedSplits(s, queries)

        expect(result)
            .toEqual([-1, 0, 1, 0, 0])
    })

    it('middle only letter cannot balance at any split', (): void => {
        const s: string = 'aba'
        const queries: string[] = ['bb', 'aa']

        const result: number[] = balancedSplits(s, queries)

        expect(result)
            .toEqual([-1, 0])
    })

    it('letter present only once at the last index', (): void => {
        const s: string = 'ba'
        const queries: string[] = ['aa', 'ab']

        const result: number[] = balancedSplits(s, queries)

        expect(result)
            .toEqual([-1, 0])
    })

    it('maximum length input with repeated query', (): void => {
        const s: string = 'a'.repeat(100000)
        const queries: string[] = Array.from(
            { length: 100000 },
            (): string => 'aa'
        )
        const expected: number[] = Array.from(
            { length: 100000 },
            (): number => 0
        )

        const result: number[] = balancedSplits(s, queries)

        expect(result)
            .toEqual(expected)
    })
})
