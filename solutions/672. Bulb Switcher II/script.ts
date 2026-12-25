export { flipLights }

const BUTTON_MASKS: readonly number[] = [0b111, 0b010, 0b101, 0b001]

function flipLights(n: number, presses: number): number {
    const visibleMask: number = (1 << Math.min(n, 3)) - 1
    const statuses: Set<number> = new Set<number>()

    for (let selection: number = 0; selection < 1 << 4; selection++) {
        let status: number = 0
        let selectedCount: number = 0

        for (let button: number = 0; button < BUTTON_MASKS.length; button++) {
            if (selection & (1 << button)) {
                status ^= BUTTON_MASKS[button]
                selectedCount++
            }
        }

        const unusedPresses: number = presses - selectedCount

        if (unusedPresses >= 0 && unusedPresses % 2 === 0) {
            statuses.add(status & visibleMask)
        }
    }

    return statuses.size
}
