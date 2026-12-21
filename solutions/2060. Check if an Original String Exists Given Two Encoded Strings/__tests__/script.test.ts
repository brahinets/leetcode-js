import { possiblyEquals } from '../script'

describe('2060. Check if an Original String Exists Given Two Encoded Strings', (): void => {
    it('digits split differently on both sides', (): void => {
        const first: string = 'internationalization'
        const second: string = 'i18n'

        const result: boolean = possiblyEquals(first, second)

        expect(result)
            .toBe(true)
    })

    it('letters and digits interleaved', (): void => {
        const first: string = 'l123e'
        const second: string = '44'

        const result: boolean = possiblyEquals(first, second)

        expect(result)
            .toBe(true)
    })

    it('encoded lengths differ', (): void => {
        const first: string = 'a5b'
        const second: string = 'c5b'

        const result: boolean = possiblyEquals(first, second)

        expect(result)
            .toBe(false)
    })

    it('identical plain strings', (): void => {
        const first: string = 'abc'
        const second: string = 'abc'

        const result: boolean = possiblyEquals(first, second)

        expect(result)
            .toBe(true)
    })

    it('different plain strings of equal length', (): void => {
        const first: string = 'abc'
        const second: string = 'abd'

        const result: boolean = possiblyEquals(first, second)

        expect(result)
            .toBe(false)
    })

    it('single digit against single letter', (): void => {
        const first: string = '1'
        const second: string = 'z'

        const result: boolean = possiblyEquals(first, second)

        expect(result)
            .toBe(true)
    })

    it('different total lengths', (): void => {
        const first: string = '2'
        const second: string = '3'

        const result: boolean = possiblyEquals(first, second)

        expect(result)
            .toBe(false)
    })

    it('three digit number matches shorter digit groups', (): void => {
        const first: string = '112'
        const second: string = '1111'

        const result: boolean = possiblyEquals(first, second)

        expect(result)
            .toBe(true)
    })
})
