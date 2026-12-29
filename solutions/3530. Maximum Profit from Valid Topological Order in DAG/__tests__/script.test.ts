import { maxProfit } from '../script'

describe('3530. Maximum Profit from Valid Topological Order in DAG', (): void => {
    it('single dependency forces the order', (): void => {
        const edges: number[][] = [[0, 1]]
        const score: number[] = [2, 3]

        const result: number = maxProfit(2, edges, score)

        expect(result)
            .toBe(8)
    })

    it('common prerequisite leaves siblings free to be ordered by score', (): void => {
        const edges: number[][] = [[0, 1], [0, 2]]
        const score: number[] = [1, 6, 3]

        const result: number = maxProfit(3, edges, score)

        expect(result)
            .toBe(25)
    })

    it('single node', (): void => {
        const edges: number[][] = []
        const score: number[] = [100000]

        const result: number = maxProfit(1, edges, score)

        expect(result)
            .toBe(100000)
    })

    it('chain against ascending score order', (): void => {
        const edges: number[][] = [[0, 1], [1, 2]]
        const score: number[] = [3, 2, 1]

        const result: number = maxProfit(3, edges, score)

        expect(result)
            .toBe(10)
    })

    it('low score prerequisite unlocking a high score is taken first', (): void => {
        const edges: number[][] = [[0, 2]]
        const score: number[] = [1, 5, 10]

        const result: number = maxProfit(3, edges, score)

        // order 0, 1, 2: 1 * 1 + 5 * 2 + 10 * 3
        expect(result)
            .toBe(41)
    })

    it('maximum node count without edges', (): void => {
        const edges: number[][] = []
        const score: number[] = Array.from<unknown, number>(
            { length: 22 },
            (_value: unknown, index: number): number => index + 1
        )

        const result: number = maxProfit(22, edges, score)

        // ascending order gives the sum of squares from 1 to 22
        expect(result)
            .toBe(3795)
    })
})
