export { minimumAverageDifference }

function minimumAverageDifference(nums: number[]): number {
    const length: number = nums.length

    let totalSum: number = 0
    for (const num of nums) {
        totalSum += num
    }

    let bestIndex: number = 0
    let bestDifference: number = Number.MAX_SAFE_INTEGER
    let leftSum: number = 0

    for (let index: number = 0; index < length; index++) {
        leftSum += nums[index]
        const rightSum: number = totalSum - leftSum
        const leftAverage: number = Math.floor(leftSum / (index + 1))
        const rightCount: number = length - index - 1
        const rightAverage: number = rightCount === 0 ? 0 : Math.floor(rightSum / rightCount)
        const averageDifference: number = Math.abs(leftAverage - rightAverage)

        if (averageDifference < bestDifference) {
            bestDifference = averageDifference
            bestIndex = index
        }
    }

    return bestIndex
}
