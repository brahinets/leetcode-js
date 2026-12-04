export {firstMatchingIndex}

function firstMatchingIndex(input: string): number {
    const length: number = input.length
    const middleIndex: number = Math.floor((length - 1) / 2)

    for (let index: number = 0; index <= middleIndex; index++) {
        if (input[index] === input[length - index - 1]) {
            return index
        }
    }

    return -1
}
