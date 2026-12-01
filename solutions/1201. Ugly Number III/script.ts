export { nthUglyNumber }

const MAXIMUM_UGLY_NUMBER_VALUE: number = 2_000_000_000
const MAXIMUM_SAFE_DIVISOR: number = Number.MAX_SAFE_INTEGER

function nthUglyNumber(
    n: number,
    a: number,
    b: number,
    c: number
): number {
    let low: number = 1
    let high: number = MAXIMUM_UGLY_NUMBER_VALUE

    while (low < high) {
        const middle: number = Math.floor((low + high) / 2)

        if (countOfUglyNumbersUpToValue(middle, a, b, c) >= n) {
            high = middle
        } else {
            low = middle + 1
        }
    }

    return low
}

function countOfUglyNumbersUpToValue(
    value: number,
    a: number,
    b: number,
    c: number
): number {
    const leastCommonMultipleAb: number = leastCommonMultiple(a, b)
    const leastCommonMultipleAc: number = leastCommonMultiple(a, c)
    const leastCommonMultipleBc: number = leastCommonMultiple(b, c)
    const leastCommonMultipleAbc: number =
        leastCommonMultiple(leastCommonMultipleAb, c)

    return (
        countOfDivisibleNumbers(value, a) +
        countOfDivisibleNumbers(value, b) +
        countOfDivisibleNumbers(value, c) -
        countOfDivisibleNumbers(value, leastCommonMultipleAb) -
        countOfDivisibleNumbers(value, leastCommonMultipleAc) -
        countOfDivisibleNumbers(value, leastCommonMultipleBc) +
        countOfDivisibleNumbers(value, leastCommonMultipleAbc)
    )
}

function countOfDivisibleNumbers(value: number, divisor: number): number {
    if (divisor > value) {
        return 0
    }

    return Math.floor(value / divisor)
}

function leastCommonMultiple(first: number, second: number): number {
    if (!Number.isFinite(first) || !Number.isFinite(second)) {
        return Infinity
    }

    const greatestCommonDivisor: number = greatestCommonDivisorOf(first, second)
    const reducedFirst: number = first / greatestCommonDivisor

    if (reducedFirst > MAXIMUM_SAFE_DIVISOR / second) {
        return Infinity
    }

    return reducedFirst * second
}

function greatestCommonDivisorOf(first: number, second: number): number {
    let remainderFirst: number = first
    let remainderSecond: number = second

    while (remainderSecond !== 0) {
        const remainder: number = remainderFirst % remainderSecond

        remainderFirst = remainderSecond
        remainderSecond = remainder
    }

    return remainderFirst
}
