import { countPyramids } from '../script'

describe('2088. Count Fertile Pyramids in a Land', (): void => {
    it('two overlapping pyramids on two rows #1', (): void => {
        expect(countPyramids([[0, 1, 1, 0], [1, 1, 1, 1]]))
            .toBe(2)
    })

    it('one pyramid and one inverse pyramid share the same fertile block #2', (): void => {
        expect(countPyramids([[1, 1, 1], [1, 1, 1]]))
            .toBe(2)
    })

    it('irregular fertile land holds both orientations #3', (): void => {
        expect(countPyramids([
            [1, 1, 1, 1, 0],
            [1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1],
            [0, 1, 0, 0, 1]
        ]))
            .toBe(13)
    })

    it('single fertile cell is too small for any plot', (): void => {
        expect(countPyramids([[1]]))
            .toBe(0)
    })

    it('single barren cell holds no plots', (): void => {
        expect(countPyramids([[0]]))
            .toBe(0)
    })

    it('completely barren land holds no plots', (): void => {
        expect(countPyramids([[0, 0], [0, 0]]))
            .toBe(0)
    })

    it('single row of fertile cells cannot fit a height of two', (): void => {
        expect(countPyramids([[1, 1, 1, 1]]))
            .toBe(0)
    })

    it('single column of fertile cells spills outside the grid', (): void => {
        expect(countPyramids([[1], [1], [1]]))
            .toBe(0)
    })

    it('three by three fertile block holds two plots per orientation', (): void => {
        expect(countPyramids([[1, 1, 1], [1, 1, 1], [1, 1, 1]]))
            .toBe(4)
    })

    it('barren corner blocks the downward plot but allows one inverse plot', (): void => {
        expect(countPyramids([[1, 1, 1], [1, 1, 0]]))
            .toBe(1)
    })

    it('three row fertile band counts nested plots in both orientations', (): void => {
        expect(countPyramids([[1, 1, 1, 1, 1], [1, 1, 1, 1, 1], [1, 1, 1, 1, 1]]))
            .toBe(14)
    })

    it('five by five fertile field counts every nested plot', (): void => {
        expect(countPyramids([
            [1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1]
        ]))
            .toBe(30)
    })
})
