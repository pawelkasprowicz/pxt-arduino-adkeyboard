enum ADKey {
    //% block="none"
    //% block.loc.pl="brak"
    None = 0,

    //% block="left"
    //% block.loc.pl="lewo"
    Left = 1,

    //% block="forward"
    //% block.loc.pl="przód"
    Forward = 2,

    //% block="backward"
    //% block.loc.pl="tył"
    Backward = 3,

    //% block="right"
    //% block.loc.pl="prawo"
    Right = 4,

    //% block="extra"
    //% block.loc.pl="dodatkowy"
    Extra = 5
}

//% color=#008C95 icon="\uf11b"
//% block="ADKeyboard"
namespace adkeyboard {

    let analogPin = AnalogPin.P0
    let initialized = false

    let currentKey = ADKey.None
    let candidateKey = ADKey.None

    let candidateTime = 0
    let pressTime = 0
    let lastDuration = 0

    let holdTime = 1000
    const debounceTime = 30

    let holdReported = false
    let adcValue = 1023

    const EVENT_SOURCE = 7800
    const PRESS_EVENT = 10
    const HOLD_EVENT = 20
    const RELEASE_EVENT = 30

    function decodeKey(adc: number): ADKey {

        if (adc <= 72) {
            return ADKey.Left
        }

        if (adc <= 235) {
            return ADKey.Forward
        }

        if (adc <= 415) {
            return ADKey.Backward
        }

        if (adc <= 622) {
            return ADKey.Right
        }

        if (adc <= 878) {
            return ADKey.Extra
        }

        return ADKey.None
    }

    function update(): void {

        adcValue = pins.analogReadPin(analogPin)

        let detectedKey = decodeKey(adcValue)
        let now = input.runningTime()

        // Debounce

        if (detectedKey != candidateKey) {
            candidateKey = detectedKey
            candidateTime = now
        }

        if (now - candidateTime < debounceTime) {
            return
        }

        // Button state changed

        if (candidateKey != currentKey) {

            let oldKey = currentKey

            if (oldKey != ADKey.None) {
                lastDuration = now - pressTime
            }

            currentKey = candidateKey
            holdReported = false

            if (currentKey != ADKey.None) {
                pressTime = now
            }

            // Release event

            if (oldKey != ADKey.None) {
                control.raiseEvent(
                    EVENT_SOURCE,
                    RELEASE_EVENT + oldKey
                )
            }

            // Press event

            if (currentKey != ADKey.None) {
                control.raiseEvent(
                    EVENT_SOURCE,
                    PRESS_EVENT + currentKey
                )
            }
        }

        // Hold event

        if (currentKey != ADKey.None && !holdReported) {

            if (now - pressTime >= holdTime) {

                holdReported = true

                control.raiseEvent(
                    EVENT_SOURCE,
                    HOLD_EVENT + currentKey
                )
            }
        }
    }

    /**
     * Initialize Arduino ADKeyboard.
     */
    //% block="initialize ADKeyboard on pin %pin"
    //% block.loc.pl="inicjalizuj ADKeyboard na pinie %pin"
    //% pin.defl=AnalogPin.P0
    //% weight=100
    export function init(pin: AnalogPin): void {

        analogPin = pin

        if (pin == AnalogPin.P0) {
            pins.setAudioPinEnabled(false)
        }

        currentKey = ADKey.None
        candidateKey = ADKey.None

        candidateTime = input.runningTime()
        pressTime = 0
        lastDuration = 0
        holdReported = false

        adcValue = pins.analogReadPin(analogPin)

        if (!initialized) {

            initialized = true

            control.inBackground(function () {

                while (true) {
                    update()
                    basic.pause(5)
                }
            })
        }
    }

    /**
     * Run code when a button is pressed.
     */
    //% block="on ADKeyboard button %key pressed"
    //% block.loc.pl="gdy przycisk ADKeyboard %key zostanie naciśnięty"
    //% key.defl=ADKey.Left
    //% weight=95
    export function onPressed(
        key: ADKey,
        handler: () => void
    ): void {

        control.onEvent(
            EVENT_SOURCE,
            PRESS_EVENT + key,
            handler
        )
    }

    /**
     * Run code when a button is held.
     */
    //% block="on ADKeyboard button %key held"
    //% block.loc.pl="gdy przycisk ADKeyboard %key zostanie przytrzymany"
    //% key.defl=ADKey.Left
    //% weight=94
    export function onHeld(
        key: ADKey,
        handler: () => void
    ): void {

        control.onEvent(
            EVENT_SOURCE,
            HOLD_EVENT + key,
            handler
        )
    }

    /**
     * Run code when a button is released.
     */
    //% block="on ADKeyboard button %key released"
    //% block.loc.pl="gdy przycisk ADKeyboard %key zostanie zwolniony"
    //% key.defl=ADKey.Left
    //% weight=93
    export function onReleased(
        key: ADKey,
        handler: () => void
    ): void {

        control.onEvent(
            EVENT_SOURCE,
            RELEASE_EVENT + key,
            handler
        )
    }

    /**
     * Check whether a button is pressed.
     */
    //% block="ADKeyboard button %key is pressed"
    //% block.loc.pl="przycisk ADKeyboard %key jest naciśnięty"
    //% key.defl=ADKey.Left
    //% weight=90
    export function isPressed(key: ADKey): boolean {

        return currentKey == key
    }

    /**
     * Read the currently pressed button.
     */
    //% block="ADKeyboard current button"
    //% block.loc.pl="aktualny przycisk ADKeyboard"
    //% weight=85
    export function readKey(): ADKey {

        return currentKey
    }

    /**
     * Read the raw analog ADC value.
     */
    //% block="ADKeyboard ADC value"
    //% block.loc.pl="wartość ADC klawiatury ADKeyboard"
    //% weight=80
    export function readADC(): number {

        return adcValue
    }

    /**
     * Read current or last button press duration.
     */
    //% block="ADKeyboard press duration (ms)"
    //% block.loc.pl="czas naciśnięcia ADKeyboard (ms)"
    //% weight=75
    export function pressDuration(): number {

        if (currentKey != ADKey.None) {
            return input.runningTime() - pressTime
        }

        return lastDuration
    }

    /**
     * Set button hold time.
     */
    //% block="set ADKeyboard hold time to %ms ms"
    //% block.loc.pl="ustaw czas przytrzymania ADKeyboard na %ms ms"
    //% ms.defl=1000
    //% ms.min=50 ms.max=10000
    //% weight=70
    //% advanced=true
    export function setHoldTime(ms: number): void {

        holdTime = Math.max(50, ms)
    }
}