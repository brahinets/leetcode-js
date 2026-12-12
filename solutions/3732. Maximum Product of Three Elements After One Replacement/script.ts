export { maximumProduct }

const VALUE_LIMIT: number = 100000

function maximumProduct(nums: number[]): number {
    let largestFirst: number = -Infinity
    let largestSecond: number = -Infinity
    let largestThird: number = -Infinity
    let smallestFirst: number = Infinity
    let smallestSecond: number = Infinity

    for (const value of nums) {
        if (value >= largestFirst) {
            largestThird = largestSecond
            largestSecond = largestFirst
            largestFirst = value
        } else if (value >= largestSecond) {
            largestThird = largestSecond
            largestSecond = value
        } else if (value >= largestThird) {
            largestThird = value
        }

        if (value <= smallestFirst) {
            smallestSecond = smallestFirst
            smallestFirst = value
        } else if (value < smallestSecond) {
            smallestSecond = value
        }
    }

    const tripleProductWithoutReplacement: number = Math.max(
        largestFirst * largestSecond * largestThird,
        smallestFirst * smallestSecond * largestFirst
    )
    const largestPairProduct: number = Math.max(
        smallestFirst * smallestSecond,
        largestFirst * largestSecond
    )
    const smallestPairProduct: number = Math.min(
        smallestFirst * smallestSecond,
        largestFirst * largestSecond,
        smallestFirst * largestFirst
    )

    return Math.max(
        tripleProductWithoutReplacement,
        VALUE_LIMIT * largestPairProduct,
        -VALUE_LIMIT * smallestPairProduct
    )
}
