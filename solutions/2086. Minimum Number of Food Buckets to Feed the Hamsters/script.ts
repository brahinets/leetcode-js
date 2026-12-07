export { minimumBuckets }

const HAMSTER: string = 'H'
const BUCKET: string = 'B'
const EMPTY: string = '.'

function minimumBuckets(hamsters: string): number {
    const positions: string[] = hamsters.split('')
    let bucketCount: number = 0

    for (let index: number = 0; index < positions.length; index++) {
        if (positions[index] !== HAMSTER) {
            continue
        }

        if (index > 0 && positions[index - 1] === BUCKET) {
            continue
        }

        if (index + 1 < positions.length && positions[index + 1] === EMPTY) {
            positions[index + 1] = BUCKET
        } else if (index > 0 && positions[index - 1] === EMPTY) {
            positions[index - 1] = BUCKET
        } else {
            return -1
        }

        bucketCount++
    }

    return bucketCount
}
