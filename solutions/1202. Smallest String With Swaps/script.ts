import { DisjointSetUnion } from '../../common/DisjointSetUnion'

export { smallestStringWithSwaps }

function smallestStringWithSwaps(input: string, pairs: number[][]): string {
    const length: number = input.length
    const disjointSetUnion: DisjointSetUnion = new DisjointSetUnion(length)

    for (const [firstIndex, secondIndex] of pairs) {
        disjointSetUnion.union(firstIndex, secondIndex)
    }

    const indicesByRoot = new Map<number, number[]>()
    for (let index = 0; index < length; index++) {
        const root: number = disjointSetUnion.find(index)
        const component: number[] | undefined = indicesByRoot.get(root)

        if (component === undefined) {
            indicesByRoot.set(root, [index])
        } else {
            component.push(index)
        }
    }

    const characters: string[] = input.split('')
    for (const component of indicesByRoot.values()) {
        const sortedIndices: number[] =
            [...component].sort((first, second) => first - second)
        const sortedCharacters: string[] = sortedIndices
            .map((index: number): string => input[index])
            .sort()

        for (let position = 0; position < sortedIndices.length; position++) {
            characters[sortedIndices[position]] = sortedCharacters[position]
        }
    }

    return characters.join('')
}
