import { arrayOf, arrayOfZeros } from '../../common/array-factories'

export { maxProfit }

function maxProfit(n: number, edges: number[][], score: number[]): number {
    const prerequisites: number[] = arrayOfZeros(n)

    for (const [from, to] of edges) {
        prerequisites[to] |= 1 << from
    }

    const allNodes: number = (1 << n) - 1
    // -1 marks sets that no topological order can start with
    const profits: number[] = arrayOf<number>(-1, allNodes + 1)
    profits[0] = 0

    for (let processed: number = 0; processed < allNodes; processed++) {
        if (profits[processed] < 0) {
            continue
        }

        const position: number = countSetBits(processed) + 1

        for (let node: number = 0; node < n; node++) {
            const bit: number = 1 << node
            const isAvailable: boolean = (processed & bit) === 0
                && (processed & prerequisites[node]) === prerequisites[node]

            if (isAvailable) {
                profits[processed | bit] = Math.max(
                    profits[processed | bit],
                    profits[processed] + score[node] * position
                )
            }
        }
    }

    return profits[allNodes]
}

function countSetBits(mask: number): number {
    let count: number = 0

    for (let rest: number = mask; rest > 0; rest &= rest - 1) {
        count++
    }

    return count
}
