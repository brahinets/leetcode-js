import { isPrefixString } from '../script'

describe('1961. Check If String Is a Prefix of Array', (): void => {
    it('string is formed by a prefix of words', (): void => {
        const s: string = 'iloveleetcode'
        const words: string[] = ['i', 'love', 'leetcode', 'apples']

        const result: boolean = isPrefixString(s, words)

        expect(result)
            .toBe(true)
    })

    it('string is not formed when matching words are not at the start', (): void => {
        const s: string = 'iloveleetcode'
        const words: string[] = ['apples', 'i', 'love', 'leetcode']

        const result: boolean = isPrefixString(s, words)

        expect(result)
            .toBe(false)
    })

    it('all words are concatenated into the string', (): void => {
        const s: string = 'abcd'
        const words: string[] = ['ab', 'cd']

        const result: boolean = isPrefixString(s, words)

        expect(result)
            .toBe(true)
    })

    it('concatenation stops before the string is complete', (): void => {
        const s: string = 'iloveleetcode'
        const words: string[] = ['i', 'love']

        const result: boolean = isPrefixString(s, words)

        expect(result)
            .toBe(false)
    })

    it('word overshoots the string length', (): void => {
        const s: string = 'iloveleetcode'
        const words: string[] = ['i', 'love', 'leetcodeextra']

        const result: boolean = isPrefixString(s, words)

        expect(result)
            .toBe(false)
    })

    it('first word is longer than the string', (): void => {
        const s: string = 'i'
        const words: string[] = ['ilove']

        const result: boolean = isPrefixString(s, words)

        expect(result)
            .toBe(false)
    })

    it('single word matches the string', (): void => {
        const s: string = 'abc'
        const words: string[] = ['abc']

        const result: boolean = isPrefixString(s, words)

        expect(result)
            .toBe(true)
    })

    it('prefix matches but the next character differs', (): void => {
        const s: string = 'abx'
        const words: string[] = ['ab', 'c']

        const result: boolean = isPrefixString(s, words)

        expect(result)
            .toBe(false)
    })
})
