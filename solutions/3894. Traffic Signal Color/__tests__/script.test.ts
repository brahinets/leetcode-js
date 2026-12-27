import { trafficSignal } from '../script'

describe('3894. Traffic Signal Color', (): void => {
    it('timer inside the red interval', (): void => {
        const timer: number = 60

        const result: string = trafficSignal(timer)

        expect(result)
            .toBe('Red')
    })

    it('timer matching no rule', (): void => {
        const timer: number = 5

        const result: string = trafficSignal(timer)

        expect(result)
            .toBe('Invalid')
    })

    it('expired timer shows green', (): void => {
        const timer: number = 0

        const result: string = trafficSignal(timer)

        expect(result)
            .toBe('Green')
    })

    it('timer just above zero', (): void => {
        const timer: number = 1

        const result: string = trafficSignal(timer)

        expect(result)
            .toBe('Invalid')
    })

    it('timer just below the orange mark', (): void => {
        const timer: number = 29

        const result: string = trafficSignal(timer)

        expect(result)
            .toBe('Invalid')
    })

    it('timer exactly at the orange mark', (): void => {
        const timer: number = 30

        const result: string = trafficSignal(timer)

        expect(result)
            .toBe('Orange')
    })

    it('lower edge of the red interval', (): void => {
        const timer: number = 31

        const result: string = trafficSignal(timer)

        expect(result)
            .toBe('Red')
    })

    it('upper edge of the red interval', (): void => {
        const timer: number = 90

        const result: string = trafficSignal(timer)

        expect(result)
            .toBe('Red')
    })

    it('timer just past the red interval', (): void => {
        const timer: number = 91

        const result: string = trafficSignal(timer)

        expect(result)
            .toBe('Invalid')
    })

    it('largest allowed timer', (): void => {
        const timer: number = 1000

        const result: string = trafficSignal(timer)

        expect(result)
            .toBe('Invalid')
    })
})
