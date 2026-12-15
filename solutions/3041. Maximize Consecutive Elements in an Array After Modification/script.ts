import { arrayOfZeros } from '../../common/array-factories'

export { maxSelectedElements }

function maxSelectedElements(nums: number[]): number {
    const sorted: number[] = [...nums]
        .sort((a: number, b: number): number => a - b)
    const lengths: number[] = arrayOfZeros(sorted[sorted.length - 1] + 2)
    let result: number = 1

    for (const value of sorted) {
        lengths[value + 1] = lengths[value] + 1
        lengths[value] = lengths[value - 1] + 1
        result = Math.max(result, lengths[value], lengths[value + 1])
    }

    return result
}
