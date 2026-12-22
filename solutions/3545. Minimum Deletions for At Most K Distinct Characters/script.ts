import { arrayOfZeros } from '../../common/array-factories'

export { minDeletion }

function minDeletion(s: string, k: number): number {
    const frequencies: number[] = arrayOfZeros(26)

    for (const character of s) {
        frequencies[character.charCodeAt(0) - 97]++
    }

    const sortedFrequencies: number[] = frequencies
        .filter((frequency: number): boolean => frequency > 0)
        .sort((first: number, second: number): number => first - second)
    const removedCount: number = Math.max(0, sortedFrequencies.length - k)

    return sortedFrequencies
        .slice(0, removedCount)
        .reduce((sum: number, frequency: number): number => sum + frequency, 0)
}
