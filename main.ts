let steps = 0
let tracking = true

basic.showIcon(IconNames.Happy)
basic.pause(500)
basic.clearScreen()

input.onGesture(Gesture.Shake, function () {
    if (tracking) {
        steps += 1
        basic.showNumber(steps)
    }
})

input.onButtonPressed(Button.A, function () {
    tracking = !tracking
    if (tracking) {
        basic.showIcon(IconNames.Yes)
    } else {
        basic.showIcon(IconNames.No)
    }
    basic.pause(500)
    basic.clearScreen()
})

input.onButtonPressed(Button.B, function () {
    basic.showNumber(steps)
    basic.pause(1000)
    basic.clearScreen()
    music.playMelody("E E E E E E E G C D E F F F F F E E E E E D D E D G", 120)
})

input.onButtonPressed(Button.AB, function () {
    steps = 0
    basic.showIcon(IconNames.Diamond)
    basic.pause(500)
    basic.clearScreen()
})
