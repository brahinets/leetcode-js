export { replaceDigits }

function replaceDigits(input: string): string {
    const characters: string[] = input.split('')

    for (let index: number = 1; index < characters.length; index += 2) {
        characters[index] = shift(characters[index - 1], Number(characters[index]))
    }

    return characters.join('')
}

function shift(character: string, offset: number): string {
    return String.fromCharCode(character.charCodeAt(0) + offset)
}
