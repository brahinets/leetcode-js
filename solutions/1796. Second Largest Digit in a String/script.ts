export { secondHighest }

const ZERO_CHARACTER_CODE: number = 48
const NINE_CHARACTER_CODE: number = 57

function secondHighest(s: string): number {
    let largestDigit: number = -1
    let secondLargestDigit: number = -1

    for (let index: number = 0; index < s.length; index++) {
        const characterCode: number = s.charCodeAt(index)
        if (
            characterCode < ZERO_CHARACTER_CODE ||
            characterCode > NINE_CHARACTER_CODE
        ) {
            continue
        }

        const digit: number = characterCode - ZERO_CHARACTER_CODE

        if (digit > largestDigit) {
            secondLargestDigit = largestDigit
            largestDigit = digit
        } else if (digit < largestDigit && digit > secondLargestDigit) {
            secondLargestDigit = digit
        }
    }

    return secondLargestDigit
}
