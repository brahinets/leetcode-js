import { arrayOf } from '../../common/array-factories'

export { longestGoodSubsequence }

function longestGoodSubsequence(nums: number[]): number {
    const maximumDifference: number = Math.max(...nums) - Math.min(...nums)
    const isPrime: Uint8Array = buildPrimalityTable(maximumDifference)
    const longestEndingAt: number[] = arrayOf<number>(1, nums.length)
    let longest: number = 1

    for (let index: number = 0; index < nums.length; index++) {
        for (let previous: number = 0; previous < index; previous++) {
            const difference: number =
                Math.abs(nums[index] - nums[previous])

            if (isPrime[difference] === 0) {
                continue
            }

            longestEndingAt[index] = Math.max(
                longestEndingAt[index],
                longestEndingAt[previous] + 1
            )
        }

        longest = Math.max(longest, longestEndingAt[index])
    }

    return longest
}

function buildPrimalityTable(limit: number): Uint8Array {
    const isPrime: Uint8Array = new Uint8Array(limit + 1)
    isPrime.fill(1)

    isPrime[0] = 0

    if (limit >= 1) {
        isPrime[1] = 0
    }

    for (
        let candidate: number = 2;
        candidate * candidate <= limit;
        candidate++
    ) {
        if (isPrime[candidate] === 0) {
            continue
        }

        for (
            let multiple: number = candidate * candidate;
            multiple <= limit;
            multiple += candidate
        ) {
            isPrime[multiple] = 0
        }
    }

    return isPrime
}
