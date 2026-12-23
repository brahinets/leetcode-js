import { arrayOf } from '../../common/array-factories'

export { appealSum }

function appealSum(text: string): number {
    const lastPositions: number[] = arrayOf<number>(-1, 26)
    let endingHereAppeal: number = 0
    let totalAppeal: number = 0

    for (let index: number = 0; index < text.length; index++) {
        const letter: number = text.charCodeAt(index) - 'a'.charCodeAt(0)

        endingHereAppeal += index - lastPositions[letter]
        totalAppeal += endingHereAppeal
        lastPositions[letter] = index
    }

    return totalAppeal
}
