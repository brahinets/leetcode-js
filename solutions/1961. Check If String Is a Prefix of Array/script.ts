export { isPrefixString }

function isPrefixString(s: string, words: string[]): boolean {
    let prefix: string = ''

    for (const word of words) {
        prefix += word

        if (prefix.length >= s.length) {
            return prefix === s
        }
    }

    return false
}
