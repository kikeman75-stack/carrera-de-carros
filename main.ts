// Colisión
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    game.over(false)
})
let enemy: Sprite = null
scene.setBackgroundColor(7)
let mySprite = sprites.create(img`
    . . . . . 2 2 2 2 . . . . . 
    . . . . 2 2 2 2 2 2 . . . . 
    . . . 2 2 1 1 1 1 2 2 . . . 
    . . . 2 2 1 1 1 1 2 2 . . . 
    . . . 2 2 1 1 1 1 2 2 . . . 
    . . . 2 2 1 1 1 1 2 2 . . . 
    . . . 2 2 2 2 2 2 2 2 . . . 
    . . . . 2 2 . . 2 2 . . . . 
    . . . . 2 2 . . 2 2 . . . . 
    . . . . 2 2 . . 2 2 . . . . 
    `, SpriteKind.Player)
controller.moveSprite(mySprite)
mySprite.setStayInScreen(true)
// Generar obstáculos
game.onUpdateInterval(1000, function () {
    enemy = sprites.create(img`
        . . . . 5 5 5 5 . . . . . 
        . . . 5 5 5 5 5 5 . . . . 
        . . 5 5 9 9 9 9 5 5 . . . 
        . . 5 5 9 9 9 9 5 5 . . . 
        . . 5 5 9 9 9 9 5 5 . . . 
        . . 5 5 5 5 5 5 5 5 . . . 
        . . . 5 5 . . 5 5 . . . . 
        . . . 5 5 . . 5 5 . . . . 
        . . . 5 5 . . 5 5 . . . . 
        `, SpriteKind.Enemy)
    enemy.setPosition(randint(20, 140), 0)
    enemy.vy = 50
})
