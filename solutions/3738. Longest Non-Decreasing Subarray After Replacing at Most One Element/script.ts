import { arrayOfZeros } from '../../common/array-factories'

export { longestSubarray }

function longestSubarray(nums: number[]): number {
    const length: number = nums.length
    const endingAt: number[] = arrayOfZeros(length)
    const startingAt: number[] = arrayOfZeros(length)

    for (let index: number = 0; index < length; index++) {
        endingAt[index] = index > 0 && nums[index - 1] <= nums[index]
            ? endingAt[index - 1] + 1
            : 1
    }

    for (let index: number = length - 1; index >= 0; index--) {
        startingAt[index] = index < length - 1 &&
            nums[index] <= nums[index + 1]
            ? startingAt[index + 1] + 1
            : 1
    }

    let result: number = 1

    for (let index: number = 0; index < length; index++) {
        const before: number = index > 0 ? endingAt[index - 1] : 0
        const after: number = index < length - 1 ? startingAt[index + 1] : 0
        const canBridge: boolean = before > 0 && after > 0 &&
            nums[index - 1] <= nums[index + 1]

        result = Math.max(
            result,
            before + 1,
            after + 1,
            canBridge ? before + after + 1 : 0
        )
    }

    return result
}
