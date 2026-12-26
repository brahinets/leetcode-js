import { toggleLightBulbs } from '../script'

describe('3842. Toggle Light Bulbs', (): void => {
    it('bulb toggled twice stays off while others stay on', (): void => {
        const bulbs: number[] = [10, 30, 20, 10]

        const result: number[] = toggleLightBulbs(bulbs)

        expect(result)
            .toEqual([20, 30])
    })

    it('no bulb is on after every toggle is reverted', (): void => {
        const bulbs: number[] = [100, 100]

        const result: number[] = toggleLightBulbs(bulbs)

        expect(result)
            .toEqual([])
    })

    it('single toggle switches the bulb on', (): void => {
        const bulbs: number[] = [1]

        const result: number[] = toggleLightBulbs(bulbs)

        expect(result)
            .toEqual([1])
    })

    it('bulb toggled an odd number of times stays on', (): void => {
        const bulbs: number[] = [5, 5, 5]

        const result: number[] = toggleLightBulbs(bulbs)

        expect(result)
            .toEqual([5])
    })

    it('bulbs are ordered numerically rather than lexicographically', (): void => {
        const bulbs: number[] = [100, 9, 20, 1]

        const result: number[] = toggleLightBulbs(bulbs)

        expect(result)
            .toEqual([1, 9, 20, 100])
    })
})
