export { secondHighest }

function secondHighest(s: string): number {
    let largestDigit: number = -1
    let secondLargestDigit: number = -1

    for (const character of s) {
        const digit: number = Number(character)
        if (Number.isNaN(digit)) {
            continue
        }

        if (digit > largestDigit) {
            secondLargestDigit = largestDigit
            largestDigit = digit
        } else if (digit < largestDigit && digit > secondLargestDigit) {
            secondLargestDigit = digit
        }
    }

    return secondLargestDigit
}
