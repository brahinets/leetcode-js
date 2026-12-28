import { arrayOfZeros } from '../../../common/array-factories'
import { minLights } from '../script'

describe('3964. Minimum Lights to Illuminate a Road', (): void => {
    it('road without any working bulb', (): void => {
        const lights: number[] = [0, 0, 0, 0]

        const result: number = minLights(lights)

        expect(result)
            .toBe(2)
    })

    it('one dark position left of a working bulb', (): void => {
        const lights: number[] = [0, 0, 0, 2, 0]

        const result: number = minLights(lights)

        expect(result)
            .toBe(1)
    })

    it('single unlit position', (): void => {
        const lights: number[] = [0]

        const result: number = minLights(lights)

        expect(result)
            .toBe(1)
    })

    it('single position with a working bulb', (): void => {
        const lights: number[] = [1]

        const result: number = minLights(lights)

        expect(result)
            .toBe(0)
    })

    it('dark stretch exactly as wide as one bulb', (): void => {
        const lights: number[] = [0, 0, 0]

        const result: number = minLights(lights)

        expect(result)
            .toBe(1)
    })

    it('working bulb reaching past both ends of the road', (): void => {
        const lights: number[] = [0, 3, 0]

        const result: number = minLights(lights)

        expect(result)
            .toBe(0)
    })

    it('dark stretches on both sides of a working bulb', (): void => {
        const lights: number[] = [0, 0, 0, 0, 1, 0, 0, 0, 0]

        const result: number = minLights(lights)

        // Positions 0..2 and 6..8 are dark, one additional bulb each
        expect(result)
            .toBe(2)
    })

    it('overlapping lights starting at different positions', (): void => {
        const lights: number[] = [0, 2, 0, 1, 0, 0, 0, 0]

        const result: number = minLights(lights)

        // Positions 0..4 are lit, so only 5..7 are dark
        expect(result)
            .toBe(1)
    })

    it('wider light starting at the same position wins', (): void => {
        const lights: number[] = [1, 0, 3, 0, 0, 0]

        const result: number = minLights(lights)

        // Both lights start at 0, the wider one ends at 5
        expect(result)
            .toBe(0)
    })

    it('longest allowed road without any working bulb', (): void => {
        const lights: number[] = arrayOfZeros(100000)

        const result: number = minLights(lights)

        // 100000 dark positions, three per additional bulb, rounded up
        expect(result)
            .toBe(33334)
    })
})
