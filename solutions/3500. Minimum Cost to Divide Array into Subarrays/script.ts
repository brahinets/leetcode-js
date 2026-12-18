import { arrayOfZeros } from '../../common/array-factories'

export { minimumCost }

function minimumCost(nums: number[], cost: number[], k: number): number {
    const length: number = nums.length
    const numsPrefix: number[] = arrayOfZeros(length + 1)
    const costPrefix: number[] = arrayOfZeros(length + 1)

    for (let index: number = 0; index < length; index++) {
        numsPrefix[index + 1] = numsPrefix[index] + nums[index]
        costPrefix[index + 1] = costPrefix[index] + cost[index]
    }

    const minimum: number[] = arrayOfZeros(length + 1).fill(Infinity)

    minimum[0] = 0

    for (let end: number = 1; end <= length; end++) {
        for (let start: number = 0; start < end; start++) {
            minimum[end] = Math.min(
                minimum[end],
                minimum[start] +
                    numsPrefix[end] * (costPrefix[end] - costPrefix[start]) +
                    k * (costPrefix[length] - costPrefix[start])
            )
        }
    }

    return minimum[length]
}
