export { trafficSignal }

type Signal = 'Green' | 'Orange' | 'Red' | 'Invalid'

function trafficSignal(timer: number): Signal {
    if (timer === 0) {
        return 'Green'
    }

    if (timer === 30) {
        return 'Orange'
    }

    if (timer > 30 && timer <= 90) {
        return 'Red'
    }

    return 'Invalid'
}
