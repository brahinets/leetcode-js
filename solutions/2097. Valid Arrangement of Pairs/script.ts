export { validArrangement }

function validArrangement(pairs: number[][]): number[][] {
    const adjacency: Map<number, number[]> = new Map<number, number[]>()
    const netDegree: Map<number, number> = new Map<number, number>()

    for (const [start, end] of pairs) {
        if (!adjacency.has(start)) {
            adjacency.set(start, [])
        }

        adjacency.get(start)!.push(end)
        netDegree.set(start, (netDegree.get(start) || 0) + 1)
        netDegree.set(end, (netDegree.get(end) || 0) - 1)
    }

    const startNode: number = findStartNode(pairs, netDegree)

    const eulerPath: number[] = findEulerianPath(adjacency, startNode)

    return constructResultPairs(eulerPath)
}

function findStartNode(
    pairs: number[][],
    netDegree: Map<number, number>
): number {
    for (const [node, degree] of netDegree) {
        if (degree === 1) {
            return node
        }
    }

    return pairs[0][0]
}

function findEulerianPath(
    adjacency: Map<number, number[]>,
    startNode: number
): number[] {
    const edgeIndex: Map<number, number> = new Map()
    const nodeStack: number[] = [startNode]
    const path: number[] = []

    while (nodeStack.length > 0) {
        const node: number = nodeStack[nodeStack.length - 1]
        const neighbors: number[] = adjacency.get(node) ?? []
        const index: number = edgeIndex.get(node) ?? 0

        if (index < neighbors.length) {
            edgeIndex.set(node, index + 1)
            nodeStack.push(neighbors[index])
        } else {
            path.push(node)
            nodeStack.pop()
        }
    }

    return path.reverse()
}

function constructResultPairs(path: number[]): number[][] {
    const result: number[][] = []

    for (let i: number = 1; i < path.length; i++) {
        result.push([path[i - 1], path[i]])
    }

    return result
}
