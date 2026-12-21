let dadoa = 0
input.onGesture(Gesture.Shake, function () {
    basic.showNumber(randint(1, 6))
})
input.onButtonPressed(Button.B, function () {
    dadoa = randint(1, 6)
    basic.showNumber(dadoa)
})
basic.forever(function () {
	
})
