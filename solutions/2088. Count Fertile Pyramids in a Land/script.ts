export { countPyramids }

const BARREN: number = 0

function countPyramids(grid: number[][]): number {
    const downwardPlots: number = countPlotsWithApexOnTop(grid)
    const flippedGrid: number[][] = flipVertically(grid)
    const upwardPlots: number = countPlotsWithApexOnTop(flippedGrid)

    return downwardPlots + upwardPlots
}

function flipVertically(grid: number[][]): number[][] {
    return grid.slice().reverse()
}

function countPlotsWithApexOnTop(grid: number[][]): number {
    const rowCount: number = grid.length
    const columnCount: number = grid[0].length
    const heightsBelow: number[] = new Array<number>(columnCount + 2).fill(0)
    let totalPlots: number = 0

    for (let rowIndex: number = rowCount - 1; rowIndex >= 0; rowIndex -= 1) {
        const heightsCurrent: number[] = new Array<number>(columnCount + 2).fill(0)

        for (let columnIndex: number = 0; columnIndex < columnCount; columnIndex += 1) {
            if (grid[rowIndex][columnIndex] === BARREN) {
                continue
            }

            const maximumHeight: number = 1 + Math.min(
                heightsBelow[columnIndex],
                heightsBelow[columnIndex + 1],
                heightsBelow[columnIndex + 2]
            )

            heightsCurrent[columnIndex + 1] = maximumHeight
            totalPlots += maximumHeight - 1
        }

        for (let columnIndex: number = 0; columnIndex < columnCount + 2; columnIndex += 1) {
            heightsBelow[columnIndex] = heightsCurrent[columnIndex]
        }
    }

    return totalPlots
}
