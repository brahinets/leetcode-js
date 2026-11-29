import { DisjointSetUnion } from '../../common/DisjointSetUnion'

export { friendRequests }

function friendRequests(
    countOfPeople: number,
    restrictions: number[][],
    requests: number[][]
): boolean[] {
    const dsu: DisjointSetUnion = new DisjointSetUnion(countOfPeople)
    const result: boolean[] = []

    for (const [requester, recipient] of requests) {
        const requesterRoot: number = dsu.find(requester)
        const recipientRoot: number = dsu.find(recipient)

        if (requesterRoot === recipientRoot) {
            result.push(true)

            continue
        }

        const isRestricted: boolean = restrictions.some(
            (restriction: number[]): boolean => {
                const firstRoot: number = dsu.find(restriction[0])
                const secondRoot: number = dsu.find(restriction[1])
                const crossesForward: boolean =
                    firstRoot === requesterRoot && secondRoot === recipientRoot
                const crossesBackward: boolean =
                    firstRoot === recipientRoot && secondRoot === requesterRoot

                return crossesForward || crossesBackward
            }
        )

        if (isRestricted) {
            result.push(false)
        } else {
            dsu.union(requester, recipient)
            result.push(true)
        }
    }

    return result
}
