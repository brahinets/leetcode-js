import { sortItems } from '../script'

function isValidOrdering(
    itemCount: number,
    group: number[],
    beforeItems: number[][],
    result: number[]
): boolean {
    if (result.length !== itemCount) {
        return false
    }

    const positions: Map<number, number> = new Map<number, number>()
    for (let position: number = 0; position < result.length; position++) {
        positions.set(result[position], position)
    }

    for (let item: number = 0; item < itemCount; item++) {
        for (const previous of beforeItems[item]) {
            const previousPosition: number | undefined = positions.get(previous)
            const itemPosition: number | undefined = positions.get(item)

            if (previousPosition === undefined || itemPosition === undefined) {
                return false
            }

            if (previousPosition >= itemPosition) {
                return false
            }
        }
    }

    const lastPositionByGroup: Map<number, number> = new Map<number, number>()
    for (let position: number = 0; position < result.length; position++) {
        const currentGroup: number = group[result[position]]
        const previousPosition: number | undefined = lastPositionByGroup.get(currentGroup)

        if (previousPosition !== undefined && previousPosition !== position - 1) {
            return false
        }

        lastPositionByGroup.set(currentGroup, position)
    }

    return true
}

describe('1203. Sort Items by Groups Respecting Dependencies', (): void => {
    it('orders grouped and ungrouped items with dependencies', (): void => {
        const itemCount: number = 8
        const groupCount: number = 2
        const group: number[] = [-1, -1, 1, 0, 0, 1, 0, -1]
        const beforeItems: number[][] = [[], [6], [5], [6], [3, 6], [], [], []]

        const result: number[] = sortItems(itemCount, groupCount, group, beforeItems)

        expect(isValidOrdering(itemCount, group, beforeItems, result))
            .toBe(true)
    })

    it('detects a cycle between items of different groups', (): void => {
        const itemCount: number = 8
        const groupCount: number = 2
        const group: number[] = [-1, -1, 1, 0, 0, 1, 0, -1]
        const beforeItems: number[][] = [[], [6], [5], [6], [3], [], [4], []]

        const result: number[] = sortItems(itemCount, groupCount, group, beforeItems)

        expect(result)
            .toEqual([])
    })

    it('handles a single item with a single group', (): void => {
        const itemCount: number = 1
        const groupCount: number = 1
        const group: number[] = [0]
        const beforeItems: number[][] = [[]]

        const result: number[] = sortItems(itemCount, groupCount, group, beforeItems)

        expect(result)
            .toEqual([0])
    })

    it('orders items when every item belongs to its own group', (): void => {
        const itemCount: number = 4
        const groupCount: number = 4
        const group: number[] = [0, 1, 2, 3]
        const beforeItems: number[][] = [[], [0], [1], [2]]

        const result: number[] = sortItems(itemCount, groupCount, group, beforeItems)

        expect(result)
            .toEqual([0, 1, 2, 3])
    })

    it('assigns adjacent positions to ungrouped items with no dependencies', (): void => {
        const itemCount: number = 5
        const groupCount: number = 1
        const group: number[] = [-1, -1, -1, -1, 0]
        const beforeItems: number[][] = [[], [], [], [], []]

        const result: number[] = sortItems(itemCount, groupCount, group, beforeItems)

        expect(isValidOrdering(itemCount, group, beforeItems, result))
            .toBe(true)
    })

    it('keeps items of one group together while respecting cross-group dependencies', (): void => {
        const itemCount: number = 6
        const groupCount: number = 3
        const group: number[] = [0, 0, 1, 1, 2, 2]
        const beforeItems: number[][] = [[], [], [0], [2, 1], [3], [4]]

        const result: number[] = sortItems(itemCount, groupCount, group, beforeItems)

        expect(isValidOrdering(itemCount, group, beforeItems, result))
            .toBe(true)
    })

    it('detects a cycle inside a single group', (): void => {
        const itemCount: number = 3
        const groupCount: number = 1
        const group: number[] = [0, 0, 0]
        const beforeItems: number[][] = [[1], [2], [0]]

        const result: number[] = sortItems(itemCount, groupCount, group, beforeItems)

        expect(result)
            .toEqual([])
    })

    it('handles a chain of ungrouped items with duplicate before entries across items', (): void => {
        const itemCount: number = 5
        const groupCount: number = 2
        const group: number[] = [-1, 0, 0, 1, 1]
        const beforeItems: number[][] = [[], [0], [0], [1, 2], [1, 2]]

        const result: number[] = sortItems(itemCount, groupCount, group, beforeItems)

        expect(isValidOrdering(itemCount, group, beforeItems, result))
            .toBe(true)
    })
})
