import { count } from '../../common/array-utils'

export { toggleLightBulbs }

function toggleLightBulbs(bulbs: number[]): number[] {
    return Array.from<[number, number]>(count<number>(bulbs))
        .filter(([, toggles]: [number, number]): boolean => toggles % 2 === 1)
        .map<number>(([bulb]: [number, number]): number => bulb)
        .sort((first: number, second: number): number => first - second)
}
