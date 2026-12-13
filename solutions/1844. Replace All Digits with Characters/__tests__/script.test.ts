import { replaceDigits } from '../script'

describe('1844. Replace All Digits with Characters', (): void => {
    it('replaces each digit with the character shifted from the previous letter', (): void => {
        const result: string = replaceDigits('a1c1e1')

        expect(result).toBe('abcdef')
    })

    it('handles shifts of more than one position between letters', (): void => {
        const result: string = replaceDigits('a1b2c3d4e')

        expect(result).toBe('abbdcfdhe')
    })

    it('keeps the string unchanged when it contains only a single letter', (): void => {
        const result: string = replaceDigits('a')

        expect(result).toBe('a')
    })

    it('keeps digits equal to zero from shifting the preceding letter', (): void => {
        const result: string = replaceDigits('x0y0')

        expect(result).toBe('xxyy')
    })

    it('shifts by the maximum digit without exceeding the lowercase range', (): void => {
        const result: string = replaceDigits('a9')

        expect(result).toBe('aj')
    })
})
