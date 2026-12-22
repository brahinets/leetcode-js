import { minDeletion } from '../script'

describe('3545. Minimum Deletions for At Most K Distinct Characters', (): void => {
    it('removes one character to fit the limit', (): void => {
        const s: string = 'abc'
        const k: number = 2

        const result: number = minDeletion(s, k)

        expect(result)
            .toBe(1)
    })

    it('no deletions when distinct count equals limit', (): void => {
        const s: string = 'aabb'
        const k: number = 2

        const result: number = minDeletion(s, k)

        expect(result)
            .toBe(0)
    })

    it('removes the less frequent character', (): void => {
        const s: string = 'yyyzz'
        const k: number = 1

        const result: number = minDeletion(s, k)

        expect(result)
            .toBe(2)
    })

    it('limit larger than distinct count', (): void => {
        const s: string = 'a'
        const k: number = 16

        const result: number = minDeletion(s, k)

        expect(result)
            .toBe(0)
    })

    it('removes several rarest characters', (): void => {
        const s: string = 'aaaabbbcce'
        const k: number = 2

        const result: number = minDeletion(s, k)

        expect(result)
            .toBe(3)
    })

    it('all distinct characters with the smallest limit', (): void => {
        const s: string = 'abcdefghijklmnop'
        const k: number = 1

        const result: number = minDeletion(s, k)

        expect(result)
            .toBe(15)
    })
})
