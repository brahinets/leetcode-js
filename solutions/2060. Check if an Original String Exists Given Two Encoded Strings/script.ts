export { possiblyEquals }

const DIFFERENCE_OFFSET: number = 1000
const DIFFERENCE_RANGE: number = 2000
const MAXIMUM_DIGITS: number = 3

function possiblyEquals(first: string, second: string): boolean {
    const visited: Set<number> = new Set<number>()

    return canMatch(first, second, 0, 0, 0, visited)
}

function canMatch(
    first: string,
    second: string,
    firstIndex: number,
    secondIndex: number,
    difference: number,
    visited: Set<number>
): boolean {
    if (firstIndex === first.length && secondIndex === second.length) {
        return difference === 0
    }

    const key: number = (firstIndex * 41 + secondIndex) * DIFFERENCE_RANGE
        + difference + DIFFERENCE_OFFSET

    if (visited.has(key)) {
        return false
    }

    visited.add(key)

    if (difference === 0) {
        return canMatchBalanced(
            first, second, firstIndex, secondIndex, visited
        )
    }

    if (difference > 0) {
        return canAdvance(
            second, secondIndex, -1,
            (nextIndex: number, delta: number): boolean =>
                canMatch(first, second, firstIndex, nextIndex,
                    difference + delta, visited)
        )
    }

    return canAdvance(
        first, firstIndex, 1, (nextIndex: number, delta: number): boolean =>
            canMatch(first, second, nextIndex, secondIndex,
                difference + delta, visited)
    )
}

function canMatchBalanced(
    first: string,
    second: string,
    firstIndex: number,
    secondIndex: number,
    visited: Set<number>
): boolean {
    if (firstIndex < first.length && isDigit(first[firstIndex])) {
        return canAdvance(
            first, firstIndex, 1, (nextIndex: number, delta: number): boolean =>
                canMatch(first, second, nextIndex, secondIndex, delta, visited)
        )
    }

    if (secondIndex < second.length && isDigit(second[secondIndex])) {
        return canAdvance(
            second, secondIndex, -1,
            (nextIndex: number, delta: number): boolean =>
                canMatch(first, second, firstIndex, nextIndex, delta, visited)
        )
    }

    return firstIndex < first.length
        && secondIndex < second.length
        && first[firstIndex] === second[secondIndex]
        && canMatch(first, second, firstIndex + 1, secondIndex + 1, 0, visited)
}

function canAdvance(
    text: string,
    index: number,
    sign: number,
    next: (nextIndex: number, delta: number) => boolean
): boolean {
    if (index === text.length) {
        return false
    }

    if (!isDigit(text[index])) {
        return next(index + 1, sign)
    }

    let value: number = 0

    for (
        let length: number = 0;
        length < MAXIMUM_DIGITS
            && index + length < text.length
            && isDigit(text[index + length]);
        length++
    ) {
        value = value * 10 + Number(text[index + length])

        if (next(index + length + 1, sign * value)) {
            return true
        }
    }

    return false
}

function isDigit(character: string): boolean {
    return character >= '0' && character <= '9'
}
