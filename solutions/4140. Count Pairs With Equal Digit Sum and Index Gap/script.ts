import { arrayOfZeros } from '../../common/array-factories'

export { countPairs }

const MAXIMUM_DIGIT_SUM: number = 81

function countPairs(nums: number[], minimumGap: number): number {
    const digitSumCounts: number[] = arrayOfZeros(MAXIMUM_DIGIT_SUM + 1)
    let pairs: number = 0

    for (let index: number = 0; index < nums.length; index++) {
        const eligibleIndex: number = index - minimumGap

        if (eligibleIndex >= 0) {
            const eligibleSum: number = digitSum(nums[eligibleIndex])
            digitSumCounts[eligibleSum]++
        }

        pairs += digitSumCounts[digitSum(nums[index])]
    }

    return pairs
}

function digitSum(value: number): number {
    let remaining: number = value
    let sum: number = 0

    while (remaining > 0) {
        sum += remaining % 10
        remaining = Math.floor(remaining / 10)
    }

    return sum
}
