serial.redirectToUSB()
serial.setBaudRate(BaudRate.BaudRate115200)

function testButton(key: ADKey, name: string): void {

    adkeyboard.onPressed(key, function () {

        serial.writeLine(
            name + ": PRESSED | ADC: " +
            adkeyboard.readADC()
        )

        if (key == ADKey.Left) {
            basic.showArrow(ArrowNames.West)
        } else if (key == ADKey.Forward) {
            basic.showArrow(ArrowNames.North)
        } else if (key == ADKey.Backward) {
            basic.showArrow(ArrowNames.South)
        } else if (key == ADKey.Right) {
            basic.showArrow(ArrowNames.East)
        } else if (key == ADKey.Extra) {
            basic.showIcon(IconNames.Heart)
        }
    })

    adkeyboard.onHeld(key, function () {
        serial.writeLine(name + ": HELD")
    })

    adkeyboard.onReleased(key, function () {

        serial.writeLine(
            name + ": RELEASED | " +
            adkeyboard.pressDuration() + " ms"
        )

        basic.clearScreen()
    })
}

testButton(ADKey.Left, "LEFT")
testButton(ADKey.Forward, "FORWARD")
testButton(ADKey.Backward, "BACKWARD")
testButton(ADKey.Right, "RIGHT")
testButton(ADKey.Extra, "EXTRA")

adkeyboard.setHoldTime(1000)
adkeyboard.init(AnalogPin.P0)

serial.writeLine("==========================")
serial.writeLine("ARDUINO ADKEYBOARD TEST")
serial.writeLine("PIN: P0")
serial.writeLine("HOLD: 1000 ms")
serial.writeLine("DEBOUNCE: 30 ms")
serial.writeLine("==========================")
serial.writeLine("READY")

basic.showIcon(IconNames.Yes)