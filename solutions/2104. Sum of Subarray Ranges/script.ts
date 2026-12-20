import { last } from '../../common/array-utils'

export { subArrayRanges }

type ExtremumCondition = (current: number, top: number) => boolean

function subArrayRanges(nums: number[]): number {
    return sumOfSubarrayMaximums(nums) - sumOfSubarrayMinimums(nums)
}

function sumOfSubarrayMaximums(nums: number[]): number {
    return sumOfSubarrayExtremums(
        nums,
        Infinity,
        (current: number, top: number): boolean => current >= top
    )
}

function sumOfSubarrayMinimums(nums: number[]): number {
    return sumOfSubarrayExtremums(
        nums,
        -Infinity,
        (current: number, top: number): boolean => current <= top
    )
}

function sumOfSubarrayExtremums(
    nums: number[],
    sentinel: number,
    shouldPop: ExtremumCondition
): number {
    const values: number[] = [...nums, sentinel]
    const stack: number[] = []
    let total: number = 0

    for (let index: number = 0; index < values.length; index++) {
        const current: number = values[index]

        while (stack.length > 0 &&
            shouldPop(current, values[last(stack)!])) {
            const extremumIndex: number = stack.pop()!
            const previousIndex: number = last(stack) ?? -1
            const count: number = (extremumIndex - previousIndex) *
                (index - extremumIndex)

            total += values[extremumIndex] * count
        }

        stack.push(index)
    }

    return total
}
