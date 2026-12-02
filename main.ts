serial.redirectToUSB()
serial.setBaudRate(BaudRate.BaudRate115200)

adkeyboard.setHoldTime(1000)

// SW1 - LEWO

adkeyboard.onPressed(ADKey.Left, function () {
    serial.writeLine("LEWO: NACISNIETO | ADC: " + adkeyboard.readADC())
})

adkeyboard.onHeld(ADKey.Left, function () {
    serial.writeLine("LEWO: PRZYTRZYMANO")
})

adkeyboard.onReleased(ADKey.Left, function () {
    serial.writeLine("LEWO: ZWOLNIONO | " + adkeyboard.pressDuration() + " ms")
})

// SW2 - PRZOD

adkeyboard.onPressed(ADKey.Forward, function () {
    serial.writeLine("PRZOD: NACISNIETO | ADC: " + adkeyboard.readADC())
})

adkeyboard.onHeld(ADKey.Forward, function () {
    serial.writeLine("PRZOD: PRZYTRZYMANO")
})

adkeyboard.onReleased(ADKey.Forward, function () {
    serial.writeLine("PRZOD: ZWOLNIONO | " + adkeyboard.pressDuration() + " ms")
})

// SW3 - TYL

adkeyboard.onPressed(ADKey.Backward, function () {
    serial.writeLine("TYL: NACISNIETO | ADC: " + adkeyboard.readADC())
})

adkeyboard.onHeld(ADKey.Backward, function () {
    serial.writeLine("TYL: PRZYTRZYMANO")
})

adkeyboard.onReleased(ADKey.Backward, function () {
    serial.writeLine("TYL: ZWOLNIONO | " + adkeyboard.pressDuration() + " ms")
})

// SW4 - PRAWO

adkeyboard.onPressed(ADKey.Right, function () {
    serial.writeLine("PRAWO: NACISNIETO | ADC: " + adkeyboard.readADC())
})

adkeyboard.onHeld(ADKey.Right, function () {
    serial.writeLine("PRAWO: PRZYTRZYMANO")
})

adkeyboard.onReleased(ADKey.Right, function () {
    serial.writeLine("PRAWO: ZWOLNIONO | " + adkeyboard.pressDuration() + " ms")
})

// SW5 - DODATKOWY

adkeyboard.onPressed(ADKey.Extra, function () {
    serial.writeLine("DODATKOWY: NACISNIETO | ADC: " + adkeyboard.readADC())
})

adkeyboard.onHeld(ADKey.Extra, function () {
    serial.writeLine("DODATKOWY: PRZYTRZYMANO")
})

adkeyboard.onReleased(ADKey.Extra, function () {
    serial.writeLine("DODATKOWY: ZWOLNIONO | " + adkeyboard.pressDuration() + " ms")
})

// INICJALIZACJA

adkeyboard.init(AnalogPin.P0)

serial.writeLine("==========================")
serial.writeLine("ARDUINO ADKEYBOARD")
serial.writeLine("TEST BIBLIOTEKI v0.1")
serial.writeLine("==========================")
serial.writeLine("Wejscie: P0")
serial.writeLine("HOLD: 1000 ms")
serial.writeLine("DEBOUNCE: 30 ms")
serial.writeLine("==========================")
serial.writeLine("GOTOWY DO TESTOW")