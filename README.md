# Arduino ADKeyboard – MakeCode micro:bit V2

MakeCode extension for the Arduino ADKeyboard 5-button
analog directional keypad for BBC micro:bit V2.

The module uses a resistor ladder, allowing five buttons
to be connected using only one analog input pin.

![Arduino ADKeyboard](arduinoADKeyboard.jpg)

## Features

- Five directional and function buttons
- Single analog input pin
- Configurable analog input
- Button pressed events
- Button held events
- Button released events
- Current button state
- Raw ADC value reading
- Button press duration measurement
- Configurable hold time
- Automatic software debouncing (30 ms)
- Background button monitoring
- English and Polish MakeCode blocks
- MakeCode Blocks, JavaScript and Python support

## Button mapping

| Button | Function | ADC value | ADC range |
|--------|----------|-----------|-----------|
| SW1 | Left | 0 | 0–72 |
| SW2 | Forward | 144 | 73–235 |
| SW3 | Backward | 327 | 236–415 |
| SW4 | Right | 504 | 416–622 |
| SW5 | Extra | 740 | 623–878 |
| None | Released | 1017 | 879–1023 |

ADC values were measured using BBC micro:bit V2
with the module powered from the micro:bit 3V output.

## Wiring

| Arduino ADKeyboard | micro:bit V2 |
|--------------------|--------------|
| VCC | 3V |
| GND | GND |
| OUT | P0 |

Other available analog input pins can also be selected
during initialization.

When P0 is selected, the extension automatically
disables audio output on the edge connector.

Do not connect a 5V analog signal directly to the
micro:bit input.

## Default settings

| Parameter | Default value |
|-----------|---------------|
| Analog input | P0 |
| Hold time | 1000 ms |
| Debounce time | 30 ms |
| Polling interval | 5 ms |

The hold event is generated only once during each
continuous button press.

The hold time configuration block is available
in the More section.

## Available functions

| Function | Description |
|----------|-------------|
| init(pin) | Initialize the keypad |
| onPressed(key, handler) | Button pressed event |
| onHeld(key, handler) | Button held event |
| onReleased(key, handler) | Button released event |
| isPressed(key) | Check button state |
| readKey() | Read current button |
| readADC() | Read raw ADC value |
| pressDuration() | Read press duration in milliseconds |
| setHoldTime(ms) | Set button hold time |

## JavaScript example

```typescript
adkeyboard.init(AnalogPin.P0)

adkeyboard.onPressed(ADKey.Left, function () {
    basic.showArrow(ArrowNames.West)
})

adkeyboard.onPressed(ADKey.Forward, function () {
    basic.showArrow(ArrowNames.North)
})

adkeyboard.onPressed(ADKey.Backward, function () {
    basic.showArrow(ArrowNames.South)
})

adkeyboard.onPressed(ADKey.Right, function () {
    basic.showArrow(ArrowNames.East)
})

adkeyboard.onPressed(ADKey.Extra, function () {
    basic.showIcon(IconNames.Heart)
})
```

## MakeCode Python example

```python
adkeyboard.init(AnalogPin.P0)

def on_left():
    basic.show_arrow(ArrowNames.WEST)

def on_forward():
    basic.show_arrow(ArrowNames.NORTH)

def on_backward():
    basic.show_arrow(ArrowNames.SOUTH)

def on_right():
    basic.show_arrow(ArrowNames.EAST)

def on_extra():
    basic.show_icon(IconNames.HEART)

adkeyboard.on_pressed(ADKey.LEFT, on_left)
adkeyboard.on_pressed(ADKey.FORWARD, on_forward)
adkeyboard.on_pressed(ADKey.BACKWARD, on_backward)
adkeyboard.on_pressed(ADKey.RIGHT, on_right)
adkeyboard.on_pressed(ADKey.EXTRA, on_extra)
```

## Installation

1. Open Microsoft MakeCode for micro:bit.
2. Create a new project.
3. Open Extensions.
4. Search using the GitHub repository URL:

https://github.com/pawelkasprowicz/pxt-arduino-adkeyboard

5. Add the extension to your project.

## Polish description

Biblioteka do obsługi analogowej klawiatury kierunkowej
Arduino ADKeyboard za pomocą BBC micro:bit V2.

Moduł umożliwia obsługę pięciu przycisków za pomocą
jednego wejścia analogowego.

Biblioteka obsługuje zdarzenia naciśnięcia,
przytrzymania i zwolnienia przycisku.

Dostępny jest również odczyt aktualnego przycisku,
wartości ADC oraz czasu naciśnięcia.

Nazwy bloków dostępne są w języku angielskim
i polskim.

## Limitations

The module is designed for single-button operation.
Simultaneous button presses are not supported.

ADC values may vary slightly between hardware modules.

## Hardware testing

Tested on BBC micro:bit V2 with Arduino ADKeyboard.

All five buttons were successfully tested for:

- Short press
- Long press
- Button release
- Press duration measurement
- ADC reading stability

## Author

Paweł Kasprowicz

## Supported targets

- BBC micro:bit V2

## Supported editors

- Microsoft MakeCode Blocks
- Microsoft MakeCode JavaScript
- Microsoft MakeCode Python

## Metadata

* for PXT/microbit

<script src="https://makecode.com/gh-pages-embed.js"></script>
<script>
makeCodeRender("{{ site.makecode.home_url }}",
"{{ site.github.owner_name }}/{{ site.github.repository_name }}");
</script>