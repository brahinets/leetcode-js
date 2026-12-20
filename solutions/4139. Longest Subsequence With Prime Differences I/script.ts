import { arrayOf } from '../../common/array-factories'

export { longestGoodSubsequence }

function longestGoodSubsequence(nums: number[]): number {
    const length: number = nums.length
    const isPrime: boolean[] = buildPrimalityTable(length)
    const longestEndingAt: number[] = arrayOf<number>(1, length)
    let longest: number = 1

    for (let index: number = 0; index < length; index++) {
        for (
            let previous: number = 0;
            previous < index;
            previous++
        ) {
            if (!isPrime[index - previous]) {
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

function buildPrimalityTable(limit: number): boolean[] {
    const isPrime: boolean[] = arrayOf<boolean>(true, limit + 1)

    isPrime[0] = false
    isPrime[1] = false

    for (
        let candidate: number = 2;
        candidate * candidate <= limit;
        candidate++
    ) {
        if (!isPrime[candidate]) {
            continue
        }

        for (
            let multiple: number = candidate * candidate;
            multiple <= limit;
            multiple += candidate
        ) {
            isPrime[multiple] = false
        }
    }

    return isPrime
}
