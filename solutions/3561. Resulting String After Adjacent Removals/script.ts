export { resultingString }

function resultingString(s: string): string {
    const stack: string[] = []

    for (const character of s) {
        const topCharacter: string | undefined = stack[stack.length - 1]

        if (topCharacter !== undefined && areConsecutive(topCharacter, character)) {
            stack.pop()
        } else {
            stack.push(character)
        }
    }

    return stack.join('')
}

function areConsecutive(first: string, second: string): boolean {
    const difference: number = Math.abs(
        first.charCodeAt(0) - second.charCodeAt(0)
    )

    return difference === 1 || difference === 25
}
