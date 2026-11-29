import { friendRequests } from '../script'

describe('2076. Process Restricted Friend Requests', (): void => {
    it('friend made earlier creates an indirect restricted chain', (): void => {
        expect(
            friendRequests(3, [[0, 1]], [[0, 2], [2, 1]])
        ).toEqual([true, false])
    })

    it('friend still inherits restriction from earlier merge', (): void => {
        expect(
            friendRequests(3, [[0, 1]], [[1, 2], [0, 2]])
        ).toEqual([true, false])
    })

    it('chain of restrictions blocks only merging requests', (): void => {
        expect(
            friendRequests(
                5,
                [[0, 1], [1, 2], [2, 3]],
                [[0, 4], [1, 2], [3, 1], [3, 4]]
            )
        ).toEqual([true, false, true, false])
    })

    it('no restrictions allows every request', (): void => {
        expect(
            friendRequests(4, [], [[0, 3], [1, 2], [0, 1]])
        ).toEqual([true, true, true])
    })

    it('repeat request between direct friends succeeds', (): void => {
        expect(
            friendRequests(3, [], [[1, 2], [1, 2]])
        ).toEqual([true, true])
    })

    it('direct restriction rejects the request immediately', (): void => {
        expect(
            friendRequests(2, [[0, 1]], [[0, 1], [1, 0]])
        ).toEqual([false, false])
    })

    it('restriction inside a component spares unrelated merges', (): void => {
        expect(
            friendRequests(
                6,
                [[0, 1], [2, 3]],
                [[0, 1], [4, 5], [4, 2]]
            )
        ).toEqual([false, true, true])
    })

    it('merging two components bridged by a restriction fails', (): void => {
        expect(
            friendRequests(
                6,
                [[0, 5]],
                [[0, 2], [5, 3], [2, 3]]
            )
        ).toEqual([true, true, false])
    })
})
