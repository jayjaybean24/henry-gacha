namespace SpriteKind {
    export const hand = SpriteKind.create()
}
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (true) {
    	
    }
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let henry2 = 0
    if (henry3 == 0) {
        info.changeScoreBy(1)
    }
    if (henry3 == 1) {
        info.changeScoreBy(2)
    }
    if (henry3 == 2) {
        info.changeScoreBy(3)
    }
    if (henry3 == 3) {
        info.changeScoreBy(4)
    }
    if (henry3 == 4) {
        info.changeScoreBy(5)
    }
    if (henry3 == 5) {
        info.changeScoreBy(6)
    }
    if (henry3 == 6) {
        info.changeScoreBy(7)
    }
    if (henry2 == 0) {
        animation.runImageAnimation(
        henry,
        [img`
            . . . . . . . . . . . . 
            . . . . . . . . . . . . 
            . f f f f f f f f f f . 
            f 7 7 7 7 7 7 7 7 7 7 f 
            f 7 7 7 7 7 7 7 7 7 7 f 
            f 7 7 7 7 7 7 7 7 7 7 f 
            f 7 7 7 7 7 7 7 7 7 7 f 
            f 7 f 7 7 7 7 7 7 7 7 f 
            f 7 7 7 7 7 7 7 7 f 7 f 
            f 7 7 7 7 7 7 7 7 7 7 f 
            f 7 7 7 7 f f f 7 7 7 f 
            f 7 7 7 7 7 9 9 7 7 7 f 
            . f f 7 7 7 7 9 7 f f . 
            . . f 7 7 7 7 7 7 f . . 
            . . f 7 7 7 7 7 7 f . . 
            . . f 7 7 7 7 7 7 f . . 
            . f f 7 f . . f 7 f f . 
            . f 7 7 f . . f 7 7 f . 
            `],
        100,
        false
        )
        henry3 = 0
    }
    if (info.score() >= 20) {
        animation.runImageAnimation(
        henry,
        [img`
            . . . . . . . . . . . . 
            . . . . . . . . . . . . 
            . f f f f f f f f f f . 
            f 4 4 4 4 4 4 4 4 4 4 f 
            f 4 4 4 4 4 4 4 4 4 4 f 
            f 4 4 4 4 4 4 4 4 4 4 f 
            f 4 4 4 4 4 4 4 4 4 4 f 
            f 4 f 4 4 4 4 4 4 4 4 f 
            f 4 4 4 4 4 4 4 4 f 4 f 
            f 4 4 4 4 4 4 4 4 4 4 f 
            f 4 4 4 4 f f f 4 4 4 f 
            f 4 4 4 4 4 9 9 4 4 4 f 
            . f f 4 4 4 4 9 4 f f . 
            . . f 4 4 4 4 4 4 f . . 
            . . f 4 4 4 4 4 4 f . . 
            . . f 4 4 4 4 4 4 f . . 
            . f f 4 f . . f 4 f f . 
            . f 4 4 f . . f 4 4 f . 
            `],
        100,
        false
        )
        henry3 = 2
    }
    if (info.score() >= 10) {
        animation.runImageAnimation(
        henry,
        [img`
            . . . . . . . . . . . . 
            . . . . . . . . . . . . 
            . f f f f f f f f f f . 
            f 5 5 5 5 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 5 5 5 5 f 
            f 5 f 5 5 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 5 5 f 5 f 
            f 5 5 5 5 5 5 5 5 5 5 f 
            f 5 5 5 5 f f f 5 5 5 f 
            f 5 5 5 5 5 9 9 5 5 5 f 
            . f f 5 5 5 5 9 5 f f . 
            . . f 5 5 5 5 5 5 f . . 
            . . f 5 5 5 5 5 5 f . . 
            . . f 5 5 5 5 5 5 f . . 
            . f f 5 f . . f 5 f f . 
            . f 5 5 f . . f 5 5 f . 
            `],
        100,
        false
        )
        henry3 = 1
    }
    if (info.score() >= 100) {
        animation.runImageAnimation(
        henry,
        [img`
            . . . . . . . . . . . . 
            . . . . . . . . . . . . 
            . f f f f f f f f f f . 
            f a a a a a a a a a a f 
            f a 1 a a a a a a a a f 
            f a a a a a a a a a a f 
            f a a a a a a a a a a f 
            f a f a a a a a a a a f 
            f a a a a a a a a f a f 
            f a a a a a a a a a a f 
            f a a a a f f f a a a f 
            f a a a a a 9 9 a a a f 
            . f f a a a a 9 a f f . 
            . . f a a a a a a f . . 
            . . f a a a a a a f . . 
            . . 1 a a a a a a f . . 
            . f f a f . . f a f f . 
            . f a a f . . f a a f . 
            `,img`
            . . . . . . . . . . . . 
            . . . . . . . . . . . . 
            . f f f f f f f f f f . 
            f a 1 a a a a a a a a f 
            f 1 1 1 a a a a a a a f 
            f a 1 a a a a a a a a f 
            f a a a a a a a a a a f 
            f a f a a a a a a a a f 
            f a a a a a a a a f a f 
            f a a a a a a a a a a f 
            f a a a a f f f a a a f 
            f a a a a a 9 9 a a a f 
            . f f a a a a 9 a f f . 
            . . f a a a a a a f . . 
            . . f a a a a a a f . . 
            . . f a a a a a a f . . 
            . f f a f . . f a f f . 
            . f a a f . . f a a f . 
            `,img`
            . . . . . . . . . . . . 
            . . . . . . . . . . . . 
            . f f f f f f f f f f . 
            f a a a a a a a a a a f 
            f a 1 a a a a a a a a f 
            f a a a a a a a a a a f 
            f a a a a a a a a a a f 
            f a f a a a a a a a a f 
            f a a a a a a a a f a f 
            f a a a a a a a a a a f 
            f a a a a f f f a a a f 
            f a a a a a 9 9 a a a f 
            . f f a a a a 9 a f f . 
            . . f a a a a a a f 1 . 
            . . f a a a a a a f . . 
            . . f a a a a a a f . . 
            . f f a f . . f a f f . 
            . f a a f . . f a a f . 
            `,img`
            . . . . . . . . . . . . 
            . . . . . . . . . . . . 
            . f f f f f f f f f f . 
            f a a a a a a a a a a f 
            f a a a a a a a a a a f 
            f a a a a a a a a a a f 
            f a a a a a a a a a a f 
            f a f a a a a a a a a f 
            f a a a a a a a a f a f 
            f a a a a a a a a a a f 
            f a a a a f f f a a a f 
            f a a a a a 9 9 a a a f 
            . f f a a a a 9 a f 1 . 
            . . f a a a a a a 1 1 1 
            . . f a a a a a a f 1 . 
            . . f a a a a a a f . . 
            . f f a f . . f a f f . 
            . f a a f . . f a a f . 
            `,img`
            . . . . . . . . . . . . 
            . . . . . . . . . . . . 
            . f f f f f f f f f f . 
            f a a a a a a a a a a f 
            f a a a a a a a a a a f 
            f a a a a a a a a a a f 
            f a a a a a a a a a a f 
            f a f a a a a a a a a f 
            f a a a a a a a a f a f 
            f a a a a a a a a a a f 
            f a a a a f f f a a a f 
            f a a a a a 9 9 a a a f 
            . f f a a a a 9 a f f . 
            . . f a a a a a a f 1 . 
            . . f a a a a a a f . . 
            . . 1 a a a a a a f . . 
            . f f a f . . f a f f . 
            . f a a f . . f a a f . 
            `,img`
            . . . . . . . . . . . . 
            . . . . . . . . . . . . 
            . f f f f f f f f f f . 
            f a a a a a a a a a a f 
            f a a a a a a a a a a f 
            f a a a a a a a a a a f 
            f a a a a a a a a a a f 
            f a f a a a a a a a a f 
            f a a a a a a a a f a f 
            f a a a a a a a a a a f 
            f a a a a f f f a a a f 
            f a a a a a 9 9 a a a f 
            . f f a a a a 9 a f f . 
            . . f a a a a a a f 1 . 
            . . 1 a a a a a a f . . 
            . 1 1 1 a a a a a f . . 
            . f 1 a f . . f a f f . 
            . f a a f . . f a a f . 
            `],
        150,
        true
        )
        henry3 = 6
    }
    if (info.score() >= 60) {
        animation.runImageAnimation(
        henry,
        [img`
            . . . . . . . . . . . . 
            . . . . . . . . . . . . 
            . f f f f f f f f f f . 
            f 2 2 2 2 2 2 2 2 2 2 f 
            f 2 2 2 2 2 2 2 2 2 2 f 
            f 2 2 2 2 2 2 2 2 2 2 f 
            f 2 2 2 2 2 2 2 2 2 2 f 
            f 2 f 2 2 2 2 2 2 2 2 f 
            f 2 2 2 2 2 2 2 2 f 2 f 
            f 2 2 2 2 2 2 2 2 2 2 f 
            f 2 2 2 2 f f f 2 2 2 f 
            f 2 2 2 2 2 9 9 2 2 2 f 
            . f f 2 2 2 2 9 2 f f . 
            . . f 2 2 2 2 2 2 f . . 
            . . f 2 2 2 2 2 2 f . . 
            . . f 2 2 2 2 2 2 f . . 
            . f f 2 f . . f 2 f f . 
            . f 2 2 f . . f 2 2 f . 
            `],
        100,
        false
        )
        henry3 = 4
    }
    if (info.score() >= 80) {
        animation.runImageAnimation(
        henry,
        [img`
            . . . . . . . . . . . . 
            . . . . . . . . . . . . 
            . f f f f f f f f f f . 
            f 3 3 3 3 3 3 3 3 3 3 f 
            f 3 3 3 3 3 3 3 3 3 3 f 
            f 3 3 3 3 3 3 3 3 3 3 f 
            f 3 3 3 3 3 3 3 3 3 3 f 
            f 3 f 3 3 3 3 3 3 3 3 f 
            f 3 3 3 3 3 3 3 3 f 3 f 
            f 3 3 3 3 3 3 3 3 3 3 f 
            f 3 3 3 3 f f f 3 3 3 f 
            f 3 3 3 3 3 9 9 3 3 3 f 
            . f f 3 3 3 3 9 3 f f . 
            . . f 3 3 3 3 3 3 f . . 
            . . f 3 3 3 3 3 3 f . . 
            . . f 3 3 3 3 3 3 f . . 
            . f f 3 f . . f 3 f f . 
            . f 3 3 f . . f 3 3 f . 
            `],
        100,
        false
        )
        henry3 = 5
    }
    if (info.score() >= 40) {
        animation.runImageAnimation(
        henry,
        [img`
            . . . . . . . . . . . . 
            . . . . . . . . . . . . 
            . f f f f f f f f f f . 
            f 8 8 8 8 8 8 8 8 8 8 f 
            f 8 8 8 8 8 8 8 8 8 8 f 
            f 8 8 8 8 8 8 8 8 8 8 f 
            f 8 8 8 8 8 8 8 8 8 8 f 
            f 8 f 8 8 8 8 8 8 8 8 f 
            f 8 8 8 8 8 8 8 8 f 8 f 
            f 8 8 8 8 8 8 8 8 8 8 f 
            f 8 8 8 8 f f f 8 8 8 f 
            f 8 8 8 8 8 9 9 8 8 8 f 
            . f f 8 8 8 8 9 8 f f . 
            . . f 8 8 8 8 8 8 f . . 
            . . f 8 8 8 8 8 8 f . . 
            . . f 8 8 8 8 8 8 f . . 
            . f f 8 f . . f 8 f f . 
            . f 8 8 f . . f 8 8 f . 
            `],
        100,
        false
        )
        henry3 = 3
    }
})
let henry3 = 0
let henry: Sprite = null
let hand = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.hand)
henry = sprites.create(img`
    . . . . . . . . . . . . 
    . . . . . . . . . . . . 
    . f f f f f f f f f f . 
    f 7 7 7 7 7 7 7 7 7 7 f 
    f 7 7 7 7 7 7 7 7 7 7 f 
    f 7 7 7 7 7 7 7 7 7 7 f 
    f 7 7 7 7 7 7 7 7 7 7 f 
    f 7 f 7 7 7 7 7 7 7 7 f 
    f 7 7 7 7 7 7 7 7 f 7 f 
    f 7 7 7 7 7 7 7 7 7 7 f 
    f 7 7 7 7 f f f 7 7 7 f 
    f 7 7 7 7 7 9 9 7 7 7 f 
    . f f 7 7 7 7 9 7 f f . 
    . . f 7 7 7 7 7 7 f . . 
    . . f 7 7 7 7 7 7 f . . 
    . . f 7 7 7 7 7 7 f . . 
    . f f 7 f . . f 7 f f . 
    . f 7 7 f . . f 7 7 f . 
    `, SpriteKind.Player)
scaling.scaleToPercent(henry, 400, ScaleDirection.Uniformly, ScaleAnchor.Middle)
scene.setBackgroundImage(img`
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    `)
henry.setPosition(80, 62)
henry3 = 0
info.setScore(0)
let rebith = 0
