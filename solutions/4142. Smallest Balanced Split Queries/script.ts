import { arrayOf } from '../../common/array-factories'

export { balancedSplits }

const ALPHABET_SIZE: number = 26

function balancedSplits(s: string, queries: string[]): number[] {
    const firstOccurrences: number[] = arrayOf<number>(-1, ALPHABET_SIZE)
    const lastOccurrences: number[] = arrayOf<number>(-1, ALPHABET_SIZE)

    for (let index: number = 0; index < s.length; index++) {
        const letter: number = s.charCodeAt(index) - 'a'.charCodeAt(0)

        if (firstOccurrences[letter] === -1) {
            firstOccurrences[letter] = index
        }

        lastOccurrences[letter] = index
    }

    const cachedAnswers: Map<string, number> = new Map<string, number>()
    const answers: number[] = []

    for (const query of queries) {
        const cachedAnswer: number | undefined = cachedAnswers.get(query)

        if (cachedAnswer !== undefined) {
            answers.push(cachedAnswer)
            continue
        }

        const answer: number = findSmallestBalancedSplit(
            query,
            firstOccurrences,
            lastOccurrences
        )
        cachedAnswers.set(query, answer)
        answers.push(answer)
    }

    return answers
}

function findSmallestBalancedSplit(
    query: string,
    firstOccurrences: readonly number[],
    lastOccurrences: readonly number[]
): number {
    const startLetter: number = query.charCodeAt(0) - 'a'.charCodeAt(0)
    const endLetter: number = query.charCodeAt(1) - 'a'.charCodeAt(0)
    const occurrenceEvents: number[] = []

    for (let letter: number = startLetter; letter <= endLetter; letter++) {
        if (firstOccurrences[letter] === -1) {
            continue
        }

        occurrenceEvents.push(
            firstOccurrences[letter],
            lastOccurrences[letter]
        )
    }

    const letterCount: number = occurrenceEvents.length / 2

    if (letterCount === 0) {
        return 0
    }

    occurrenceEvents.sort(
        (first: number, second: number): number => first - second
    )

    const splitIndex: number = occurrenceEvents[letterCount - 1]

    if (splitIndex === occurrenceEvents[letterCount]) {
        return -1
    }

    return splitIndex
}
