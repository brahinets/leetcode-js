export { bulbSwitch }

function bulbSwitch(n: number): number {
    let on: number = 0
    for (let j: number = 0; j < n; j++) {
        if (isOn(j + 1)) {
            on++
        }
    }

    return on
}

function isOn(bulb: number): boolean {
    return Math.floor(Math.sqrt(bulb)) * Math.floor(Math.sqrt(bulb)) === bulb
}
