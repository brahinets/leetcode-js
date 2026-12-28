import { arrayOfZeros } from '../../common/array-factories'

export { minLights }

function minLights(lights: number[]): number {
    const litEnds: number[] = litEndsByStart(lights)
    let litEnd: number = 0
    let darkLength: number = 0
    let additionalBulbs: number = 0

    for (let position: number = 0; position < lights.length; position++) {
        litEnd = Math.max(litEnd, litEnds[position])
        darkLength = position < litEnd ? 0 : darkLength + 1

        if (darkLength % 3 === 1) {
            additionalBulbs++
        }
    }

    return additionalBulbs
}

function litEndsByStart(lights: number[]): number[] {
    const litEnds: number[] = arrayOfZeros(lights.length)

    lights.forEach((reach: number, position: number): void => {
        if (reach > 0) {
            const start: number = Math.max(0, position - reach)
            litEnds[start] = Math.max(litEnds[start], position + reach + 1)
        }
    })

    return litEnds
}
