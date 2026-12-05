import { resultingString } from '../script'

describe('3561. Resulting String After Adjacent Removals', (): void => {
    it('removes the leading adjacent pair and keeps the tail', (): void => {
        const input: string = 'abc'

        const result: string = resultingString(input)

        expect(result).toBe('c')
    })

    it('empties the string when every pair cascades into removals', (): void => {
        const input: string = 'adcb'

        const result: string = resultingString(input)

        expect(result).toBe('')
    })

    it('treats the alphabet as circular so a and z are removed together', (): void => {
        const input: string = 'zadb'

        const result: string = resultingString(input)

        expect(result).toBe('db')
    })

    it('keeps a single character untouched', (): void => {
        const input: string = 'q'

        const result: string = resultingString(input)

        expect(result).toBe('q')
    })

    it('keeps a string without any consecutive neighbouring characters', (): void => {
        const input: string = 'ace'

        const result: string = resultingString(input)

        expect(result).toBe('ace')
    })

    it('unwraps a fully descending chain of consecutive characters', (): void => {
        const input: string = 'dcba'

        const result: string = resultingString(input)

        expect(result).toBe('')
    })

    it('handles cascading removals across a wrap-around pair', (): void => {
        const input: string = 'az'

        const result: string = resultingString(input)

        expect(result).toBe('')
    })

    it('repeatedly eats doubled characters through the pairs that surround them', (): void => {
        const input: string = 'aabbcc'

        const result: string = resultingString(input)

        expect(result).toBe('cc')
    })
})
