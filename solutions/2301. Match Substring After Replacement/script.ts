export { matchReplacement }

const CHARACTER_COUNT: number = 128

function matchReplacement(s: string, sub: string, mappings: string[][]): boolean {
    const canMatch: boolean[][] = buildMatchMatrix(mappings)
    const lastStart: number = s.length - sub.length

    for (let start: number = 0; start <= lastStart; start++) {
        if (matchesAtPosition(s, sub, canMatch, start)) {
            return true
        }
    }

    return false
}

function buildMatchMatrix(mappings: string[][]): boolean[][] {
    const canMatch: boolean[][] = []
    for (let code: number = 0; code < CHARACTER_COUNT; code++) {
        canMatch.push(new Array<boolean>(CHARACTER_COUNT).fill(false))
    }

    for (const mapping of mappings) {
        const oldCharacter: string = mapping[0]
        const newCharacter: string = mapping[1]
        canMatch[oldCharacter.charCodeAt(0)][newCharacter.charCodeAt(0)] = true
    }

    for (let code: number = 0; code < CHARACTER_COUNT; code++) {
        canMatch[code][code] = true
    }

    return canMatch
}

function matchesAtPosition(
    s: string,
    sub: string,
    canMatch: boolean[][],
    start: number
): boolean {
    for (let index: number = 0; index < sub.length; index++) {
        const sourceCode: number = sub.charCodeAt(index)
        const targetCode: number = s.charCodeAt(start + index)

        if (!canMatch[sourceCode][targetCode]) {
            return false
        }
    }

    return true
}
