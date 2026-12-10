export { arrayChange }

function arrayChange(nums: number[], operations: number[][]): number[] {
    const indexByValue: Map<number, number> = new Map<number, number>()

    for (let index: number = 0; index < nums.length; index++) {
        indexByValue.set(nums[index], index)
    }

    for (const [oldValue, newValue] of operations) {
        const index: number = indexByValue.get(oldValue) as number

        nums[index] = newValue
        indexByValue.set(newValue, index)
    }

    return nums
}
