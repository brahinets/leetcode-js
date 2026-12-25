import { flipLights } from '../script'

describe('672. Bulb Switcher II', (): void => {
    it('single bulb with one press', (): void => {
        const n: number = 1
        const presses: number = 1

        const result: number = flipLights(n, presses)

        expect(result)
            .toBe(2)
    })

    it('two bulbs with one press', (): void => {
        const n: number = 2
        const presses: number = 1

        const result: number = flipLights(n, presses)

        expect(result)
            .toBe(3)
    })

    it('three bulbs with one press', (): void => {
        const n: number = 3
        const presses: number = 1

        const result: number = flipLights(n, presses)

        expect(result)
            .toBe(4)
    })

    it('no presses leaves every bulb on', (): void => {
        const n: number = 1000
        const presses: number = 0

        const result: number = flipLights(n, presses)

        expect(result)
            .toBe(1)
    })

    it('single bulb with many presses', (): void => {
        const n: number = 1
        const presses: number = 1000

        const result: number = flipLights(n, presses)

        expect(result)
            .toBe(2)
    })

    it('two bulbs with two presses', (): void => {
        const n: number = 2
        const presses: number = 2

        const result: number = flipLights(n, presses)

        expect(result)
            .toBe(4)
    })

    it('three bulbs with two presses', (): void => {
        const n: number = 3
        const presses: number = 2

        const result: number = flipLights(n, presses)

        expect(result)
            .toBe(7)
    })

    it('three bulbs with three presses reach every status', (): void => {
        const n: number = 3
        const presses: number = 3

        const result: number = flipLights(n, presses)

        expect(result)
            .toBe(8)
    })

    it('maximum bulbs and presses', (): void => {
        const n: number = 1000
        const presses: number = 1000

        const result: number = flipLights(n, presses)

        expect(result)
            .toBe(8)
    })
})
