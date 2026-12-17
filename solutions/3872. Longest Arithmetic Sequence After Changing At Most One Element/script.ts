import { arrayOfZeros } from '../../common/array-factories'

export { longestArithmetic }

function longestArithmetic(nums: number[]): number {
    const length: number = nums.length
    const endingAt: number[] = arrayOfZeros(length)
    const startingAt: number[] = arrayOfZeros(length)

    for (let index: number = 0; index < length; index++) {
        endingAt[index] = index < 2 ? index + 1
            : nums[index] - nums[index - 1] ===
                nums[index - 1] - nums[index - 2]
                ? endingAt[index - 1] + 1
                : 2
    }

    for (let index: number = length - 1; index >= 0; index--) {
        startingAt[index] = index > length - 3 ? length - index
            : nums[index + 1] - nums[index] ===
                nums[index + 2] - nums[index + 1]
                ? startingAt[index + 1] + 1
                : 2
    }

    let result: number = 0

    for (let index: number = 0; index < length; index++) {
        result = Math.max(
            result,
            Math.min(length, endingAt[index] + 1),
            Math.min(length, startingAt[index] + 1)
        )
    }

    for (let index: number = 1; index < length - 1; index++) {
        const span: number = nums[index + 1] - nums[index - 1]

        if (span % 2 !== 0) {
            continue
        }

        const difference: number = span / 2
        const before: number = index > 1 &&
            nums[index - 1] - nums[index - 2] === difference
            ? endingAt[index - 1]
            : 1
        const after: number = index < length - 2 &&
            nums[index + 2] - nums[index + 1] === difference
            ? startingAt[index + 1]
            : 1

        result = Math.max(result, before + 1 + after)
    }

    return result
}
