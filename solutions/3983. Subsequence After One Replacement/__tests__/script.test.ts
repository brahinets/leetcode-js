import { canMakeSubsequence } from '../script'

describe('3983. Subsequence After One Replacement', (): void => {
    it('one replacement bridges a gap in the middle #1', (): void => {
        expect(canMakeSubsequence('cat', 'chat'))
            .toBe(true)
    })

    it('order conflicts cannot be fixed by one replacement #2', (): void => {
        expect(canMakeSubsequence('plane', 'apple'))
            .toBe(false)
    })

    it('already a subsequence without any replacement', (): void => {
        expect(canMakeSubsequence('abc', 'xxaxxbxxc'))
            .toBe(true)
    })

    it('replacement is not needed when strings match directly', (): void => {
        expect(canMakeSubsequence('same', 'same'))
            .toBe(true)
    })

    it('replacement at the first character', (): void => {
        expect(canMakeSubsequence('dog', 'log'))
            .toBe(true)
    })

    it('replacement at the last character', (): void => {
        expect(canMakeSubsequence('dog', 'dot'))
            .toBe(true)
    })

    it('source longer than target can never be a subsequence', (): void => {
        expect(canMakeSubsequence('abcdef', 'abc'))
            .toBe(false)
    })

    it('two mismatches cannot both be repaired', (): void => {
        expect(canMakeSubsequence('axb', 'ayc'))
            .toBe(false)
    })

    it('single characters match with one replacement', (): void => {
        expect(canMakeSubsequence('a', 'z'))
            .toBe(true)
    })

    it('matching must preserve order after the replacement', (): void => {
        expect(canMakeSubsequence('ba', 'ab'))
            .toBe(false)
    })
})
