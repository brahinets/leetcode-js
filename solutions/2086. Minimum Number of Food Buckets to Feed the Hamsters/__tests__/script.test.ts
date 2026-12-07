import { minimumBuckets } from '../script'

describe('2086. Minimum Number of Food Buckets to Feed the Hamsters', (): void => {
    it('separated hamsters each need their own bucket', (): void => {
        expect(minimumBuckets('H..H')).toBe(2)
    })

    it('one bucket between two hamsters feeds both', (): void => {
        expect(minimumBuckets('.H.H.')).toBe(1)
    })

    it('hamster surrounded by hamsters cannot be fed', (): void => {
        expect(minimumBuckets('.HHH.')).toBe(-1)
    })

    it('single hamster with empty space gets one bucket', (): void => {
        expect(minimumBuckets('.H')).toBe(1)
    })

    it('single hamster without adjacent space is impossible', (): void => {
        expect(minimumBuckets('H')).toBe(-1)
    })

    it('adjacent hamsters at the start without left space are impossible', (): void => {
        expect(minimumBuckets('HH.')).toBe(-1)
    })

    it('alternating hamsters and spaces share buckets pairwise', (): void => {
        expect(minimumBuckets('H.H.H')).toBe(2)
    })

    it('no hamsters need no buckets', (): void => {
        expect(minimumBuckets('....')).toBe(0)
    })
})
