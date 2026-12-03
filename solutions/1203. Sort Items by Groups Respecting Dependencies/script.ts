import { arrayOfZeros } from '../../common/array-factories'

export { sortItems }

function sortItems(
    itemCount: number,
    groupCount: number,
    group: number[],
    beforeItems: number[][]
): number[] {
    const assignedGroup: number[] = [...group]
    let totalGroups: number = groupCount

    for (let item: number = 0; item < itemCount; item++) {
        if (assignedGroup[item] === -1) {
            assignedGroup[item] = totalGroups
            totalGroups++
        }
    }

    const itemNeighbours: number[][] = []
    const itemIndegree: number[] = arrayOfZeros(itemCount)
    const groupNeighbours: number[][] = []
    const groupIndegree: number[] = arrayOfZeros(totalGroups)
    const predecessorGroups: Map<number, Set<number>> = new Map<number, Set<number>>()

    for (let item: number = 0; item < itemCount; item++) {
        itemNeighbours.push([])
    }
    for (let currentGroup: number = 0; currentGroup < totalGroups; currentGroup++) {
        groupNeighbours.push([])
    }

    for (let item: number = 0; item < itemCount; item++) {
        for (const previous of beforeItems[item]) {
            itemNeighbours[previous].push(item)
            itemIndegree[item]++

            const previousGroup: number = assignedGroup[previous]
            const currentGroup: number = assignedGroup[item]

            if (previousGroup === currentGroup) {
                continue
            }

            let seenGroups: Set<number> | undefined = predecessorGroups.get(currentGroup)

            if (seenGroups === undefined) {
                seenGroups = new Set<number>()
                predecessorGroups.set(currentGroup, seenGroups)
            }

            if (!seenGroups.has(previousGroup)) {
                seenGroups.add(previousGroup)
                groupNeighbours[previousGroup].push(currentGroup)
                groupIndegree[currentGroup]++
            }
        }
    }

    const itemOrder: number[] = topologicalOrder(itemCount, itemNeighbours, itemIndegree)
    const groupOrder: number[] = topologicalOrder(totalGroups, groupNeighbours, groupIndegree)

    if (itemOrder.length === 0 || groupOrder.length === 0) {
        return []
    }

    const itemsByGroup: number[][] = []
    for (let currentGroup: number = 0; currentGroup < totalGroups; currentGroup++) {
        itemsByGroup.push([])
    }
    for (const item of itemOrder) {
        itemsByGroup[assignedGroup[item]].push(item)
    }

    const result: number[] = []
    for (const currentGroup of groupOrder) {
        for (const item of itemsByGroup[currentGroup]) {
            result.push(item)
        }
    }

    return result
}

function topologicalOrder(
    nodeCount: number,
    neighbours: number[][],
    indegree: number[]
): number[] {
    const queue: number[] = []

    for (let node: number = 0; node < nodeCount; node++) {
        if (indegree[node] === 0) {
            queue.push(node)
        }
    }

    const order: number[] = []
    let head: number = 0

    while (head < queue.length) {
        const node: number = queue[head]
        head++
        order.push(node)

        for (const next of neighbours[node]) {
            indegree[next]--
            if (indegree[next] === 0) {
                queue.push(next)
            }
        }
    }

    if (order.length < nodeCount) {
        return []
    }

    return order
}
