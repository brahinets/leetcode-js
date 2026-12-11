export { canMakeSubsequence }

function canMakeSubsequence(s: string, t: string): boolean {
    const sourceLength: number = s.length
    let matchedWithoutReplacement: number = 0
    let matchedWithReplacement: number = 0

    for (
        let targetIndex: number = 0;
        matchedWithReplacement < sourceLength && targetIndex < t.length;
        targetIndex++
    ) {
        if (s[matchedWithReplacement] === t[targetIndex]) {
            matchedWithReplacement++
        }

        matchedWithReplacement = Math.max(
            matchedWithReplacement,
            matchedWithoutReplacement + 1
        )

        if (s[matchedWithoutReplacement] === t[targetIndex]) {
            matchedWithoutReplacement++
        }
    }

    return matchedWithReplacement === sourceLength
}
