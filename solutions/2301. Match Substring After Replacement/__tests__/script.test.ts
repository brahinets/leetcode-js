import { matchReplacement } from '../script'

describe('2301. Match Substring After Replacement', (): void => {
    it('replacement makes substring match #1', (): void => {
        expect(matchReplacement('fool3e7bar', 'leet', [['e', '3'], ['t', '7'], ['t', '8']]))
            .toBe(true)
    })

    it('no replacement can produce the substring #2', (): void => {
        expect(matchReplacement('fooleetbar', 'f00l', [['o', '0']]))
            .toBe(false)
    })

    it('multiple replacements across the substring #3', (): void => {
        expect(matchReplacement(
            'Fool33tbaR',
            'leetd',
            [['e', '3'], ['t', '7'], ['t', '8'], ['d', 'b'], ['p', 'b']]
        )).toBe(true)
    })

    it('identical strings without mappings', (): void => {
        expect(matchReplacement('abc', 'abc', [])).toBe(true)
    })

    it('substring present but mappings do not help', (): void => {
        expect(matchReplacement('abcdef', 'xyz', [])).toBe(false)
    })

    it('mappings are directional and cannot be reversed', (): void => {
        expect(matchReplacement('aXc', 'abc', [['a', 'X']])).toBe(false)
    })

    it('single character strings', (): void => {
        expect(matchReplacement('z', 'a', [['a', 'z']])).toBe(true)
    })

    it('characters cannot be replaced more than once so chains fail', (): void => {
        expect(matchReplacement('ac', 'ab', [['a', 'c'], ['c', 'b']])).toBe(false)
    })

    it('case sensitive comparison', (): void => {
        expect(matchReplacement('ABC', 'abc', [])).toBe(false)
    })

    it('substring longer than matching window is rejected', (): void => {
        expect(matchReplacement('ab', 'abc', [['c', 'x']])).toBe(false)
    })

    it('mapping into a character absent from the string fails', (): void => {
        expect(matchReplacement('abcde', 'cx', [['c', 'x']])).toBe(false)
    })

    it('match found only at the very end of the string', (): void => {
        expect(matchReplacement('xxxab', 'ab', [])).toBe(true)
    })
})
