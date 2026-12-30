namespace SpriteKind {
    export const Block = SpriteKind.create()
    export const Tree = SpriteKind.create()
    export const Mob = SpriteKind.create()
}

let facing = 1
let selectedSlot = 0
let invDirt = 8
let invStone = 4
let invWood = 4
let invDiamond = 0

// Sky, 10 Hearts & Visible Score
scene.setBackgroundColor(9)
info.setLife(10)
info.setScore(0)
info.changeScoreBy(1)
info.changeScoreBy(-1)

// 16x16 Block Textures
let grassImg = img`
    7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7
    7 6 7 7 6 7 7 6 7 7 6 7 7 6 7 7
    7 7 7 6 7 7 7 7 7 6 7 7 7 7 7 6
    e 7 e e 7 e e e 7 e e 7 e e 7 e
    e e e e e e d e e e e e e d e e
    e d e e e e e e e d e e e e e e
    e e e e d e e e e e e e d e e e
    e e e e e e e e d e e e e e e d
    e e d e e e e e e e e d e e e e
    e e e e e d e e e e e e e d e e
    e d e e e e e e d e e e e e e e
    e e e e e e e e e e d e e e d e
    e e e d e e d e e e e e e e e e
    e e e e e e e e e d e e d e e e
    e d e e d e e e e e e e e e d e
    e e e e e e e d e e e d e e e e
`

let stoneImg = img`
    b b b b b b b b b b b b b b b b
    b c c c b b b b b c c c b b b b
    b b b b b c c b b b b b b c c b
    c c b b b b b b c c b b b b b b
    b b b c c c b b b b b c c c b b
    b b b b b b b c c b b b b b b b
    b c c b b b b b b b b c c b b c
    b b b b c c c b b b b b b b b b
    c c b b b b b b c c c b b b c c
    b b b c c b b b b b b b c c b b
    b b b b b b c c b b b b b b b b
    b c c c b b b b b c c b b b c c
    b b b b b c c b b b b b c c b b
    c c b b b b b b c c b b b b b b
    b b b c c c b b b b b c c c b b
    b b b b b b b c c b b b b b b b
`

let plankImg = img`
    4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4
    4 e 4 4 4 e 4 4 4 e 4 4 4 e 4 4
    e e e e e e e e e e e e e e e e
    4 4 4 e 4 4 4 4 e 4 4 4 4 e 4 4
    4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4
    e e e e e e e e e e e e e e e e
    4 e 4 4 4 e 4 4 4 e 4 4 4 e 4 4
    4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4
    e e e e e e e e e e e e e e e e
    4 4 4 e 4 4 4 4 e 4 4 4 4 e 4 4
    4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4
    e e e e e e e e e e e e e e e e
    4 e 4 4 4 e 4 4 4 e 4 4 4 e 4 4
    4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4
    e e e e e e e e e e e e e e e e
    4 4 4 e 4 4 4 4 e 4 4 4 4 e 4 4
`

let diamondOreImg = img`
    b b b b b b b b b b b b b b b b
    b c c b b b b b b b b b c c b b
    b c 9 c b b b c c b b c 9 c b b
    b b c b b b c 9 9 c b b c b b b
    b b b b b b b c c b b b b b b b
    b b c c b b b b b b b b c c b b
    b c 9 9 c b b b b b b c 9 9 c b
    b b c c b b b b c c b b c c b b
    b b b b b b b c 9 9 c b b b b b
    b c c b b b b b c c b b b b b b
    b c 9 c b b b b b b b b c c b b
    b b c b b b c c b b b c 9 c b b
    b b b b b c 9 9 c b b b c b b b
    b b b b b b c c b b b b b b b b
    b b c c b b b b b b b c c b b b
    b b b b b b b b b b b b b b b b
`

let woodImg = img`
    . . 7 7 7 7 7 7 7 7 7 7 7 7 . .
    . 7 6 7 7 6 7 7 6 7 7 6 7 7 6 .
    7 7 7 6 7 7 7 7 7 6 7 7 7 7 7 6
    7 6 7 7 7 6 7 7 6 7 7 7 6 7 7 7
    . 7 7 6 7 7 7 7 7 7 6 7 7 7 7 .
    . . . . . e d e e d e . . . . .
    . . . . . e e d e e e . . . . .
    . . . . . e d e e d e . . . . .
    . . . . . e e d e e e . . . . .
    . . . . . e d e e d e . . . . .
    . . . . . e e d e e e . . . . .
    . . . . . e d e e d e . . . . .
    . . . . . e e d e e e . . . . .
    . . . . . e d e e d e . . . . .
    . . . . . e e d e e e . . . . .
    . . . . . e d e e d e . . . . .
`

// Generate wide 24-column scrolling Minecraft world (384px wide)
for (let col = 0; col < 24; col++) {
    let xPos = col * 16 + 8
    // Surface Grass (type 1)
    let g = sprites.create(grassImg, SpriteKind.Block)
    g.setPosition(xPos, 88)
    g.z = 1

    // Stone Layer (type 2)
    let s = sprites.create(stoneImg, SpriteKind.Block)
    s.setPosition(xPos, 104)
    s.z = 2

    // Deep Diamond / Stone Layer (type 4 = Diamond, 2 = Stone)
    let isDiamond = Math.percentChance(30)
    let d = sprites.create(isDiamond ? diamondOreImg : stoneImg, SpriteKind.Block)
    d.setPosition(xPos, 120)
    d.z = isDiamond ? 4 : 2

    // Surface Oak Trees
    if (col > 2 && Math.percentChance(30)) {
        let tree = sprites.create(woodImg, SpriteKind.Tree)
        tree.setPosition(xPos, 72)
    }
}

// Steve Player Sprite
let steve = sprites.create(img`
    . . . . e e e e e e e e . . . .
    . . . . e e e e e e e e . . . .
    . . . . d d d d d d d d . . . .
    . . . . d 8 d d d d 8 d . . . .
    . . . . d d d 4 4 d d d . . . .
    . . . . d d 4 4 4 4 d d . . . .
    . . 9 9 9 9 9 9 9 9 9 9 9 9 . .
    . . d d 9 9 9 9 9 9 9 9 d d . .
    . . d d 9 9 9 9 9 9 9 9 d d . .
    . . d d 9 9 9 9 9 9 9 9 d d . .
    . . . . 8 8 8 8 8 8 8 8 . . . .
    . . . . 8 8 8 . . 8 8 8 . . . .
    . . . . 8 8 8 . . 8 8 8 . . . .
    . . . . 8 8 8 . . 8 8 8 . . . .
    . . . . f f f . . f f f . . . .
    . . . . f f f . . f f f . . . .
`, SpriteKind.Player)
steve.setPosition(32, 60)
controller.moveSprite(steve, 85, 0)
steve.ay = 340
scene.cameraFollowSprite(steve)
steve.sayText("A:MINE/HIT B:BUILD DOWN:SLOT", 2200)

// Full 4-sided solid block physics + world borders
game.onUpdate(function () {
    if (controller.left.isPressed()) facing = -1
    if (controller.right.isPressed()) facing = 1

    steve.x = Math.clamp(8, 376, steve.x)
    if (steve.bottom > 128) {
        steve.bottom = 128
        steve.vy = 0
    }

    for (let blk of sprites.allOfKind(SpriteKind.Block)) {
        if (steve.overlapsWith(blk)) {
            if (steve.vy >= 0 && steve.bottom <= blk.top + 7) {
                steve.bottom = blk.top
                steve.vy = 0
            } else if (steve.vy < 0 && steve.top >= blk.bottom - 7) {
                steve.top = blk.bottom
                steve.vy = 0
            } else if (steve.x < blk.x) {
                steve.right = blk.left
            } else {
                steve.left = blk.right
            }
        }
    }
})

// Up Arrow: Jump
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    if (steve.vy == 0) {
        steve.vy = -170
        music.jumpUp.play()
    }
})

// Down Arrow: Cycle Hotbar Slot
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    selectedSlot = (selectedSlot + 1) % 4
    if (selectedSlot == 0) steve.sayText("DIRT: " + invDirt, 800)
    if (selectedSlot == 1) steve.sayText("STONE: " + invStone, 800)
    if (selectedSlot == 2) steve.sayText("PLANKS: " + invWood, 800)
    if (selectedSlot == 3) steve.sayText("DIAMOND: " + invDiamond, 800)
})

// Button A: Attack Mobs with Sword OR Mine Blocks/Trees
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    // 1. Check Sword Attack against Mobs first
    for (let mob of sprites.allOfKind(SpriteKind.Mob)) {
        if (Math.abs(steve.x - mob.x) <= 22 && Math.abs(steve.y - mob.y) <= 18) {
            mob.destroy(effects.fire, 200)
            music.smallCrash.play()
            info.changeScoreBy(15)
            steve.sayText("MOB SLAIN! +15", 700)
            return
        }
    }
    // 2. Chop Tree -> gives 2 Wood Planks
    for (let tree of sprites.allOfKind(SpriteKind.Tree)) {
        if (Math.abs(steve.x - tree.x) <= 18 && Math.abs(steve.y - tree.y) <= 18) {
            tree.destroy(effects.ashes, 150)
            music.smallCrash.play()
            invWood += 2
            info.changeScoreBy(4)
            steve.sayText("+2 PLANKS (" + invWood + ")", 800)
            return
        }
    }
    // 3. Mine Block -> adds to matching inventory slot
    for (let blk of sprites.allOfKind(SpriteKind.Block)) {
        if (Math.abs(steve.x - blk.x) <= 18 && Math.abs(steve.y - blk.y) <= 18) {
            let bType = blk.z
            blk.destroy(bType == 4 ? effects.confetti : effects.ashes, 150)
            music.smallCrash.play()
            if (bType == 1) {
                invDirt += 1
                info.changeScoreBy(2)
                steve.sayText("+1 DIRT (" + invDirt + ")", 700)
            } else if (bType == 2) {
                invStone += 1
                info.changeScoreBy(5)
                steve.sayText("+1 STONE (" + invStone + ")", 700)
            } else if (bType == 3) {
                invWood += 1
                info.changeScoreBy(3)
                steve.sayText("+1 PLANK (" + invWood + ")", 700)
            } else if (bType == 4) {
                invDiamond += 1
                info.changeScoreBy(25)
                steve.sayText("+1 DIAMOND (" + invDiamond + ")", 800)
            }
            return
        }
    }
})

// Button B: Place Selected Hotbar Block onto 16x16 Grid
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    let placeX = Math.round((steve.x + facing * 16 - 8) / 16) * 16 + 8
    let placeY = Math.round((steve.y - 8) / 16) * 16 + 8
    placeX = Math.clamp(8, 376, placeX)
    placeY = Math.clamp(24, 120, placeY)

    // Prevent placing on top of existing block or Steve
    for (let blk of sprites.allOfKind(SpriteKind.Block)) {
        if (blk.x == placeX && blk.y == placeY) return
    }

    if (selectedSlot == 0 && invDirt > 0) {
        invDirt += -1
        let b = sprites.create(grassImg, SpriteKind.Block)
        b.setPosition(placeX, placeY)
        b.z = 1
        music.baDing.play()
    } else if (selectedSlot == 1 && invStone > 0) {
        invStone += -1
        let b = sprites.create(stoneImg, SpriteKind.Block)
        b.setPosition(placeX, placeY)
        b.z = 2
        music.baDing.play()
    } else if (selectedSlot == 2 && invWood > 0) {
        invWood += -1
        let b = sprites.create(plankImg, SpriteKind.Block)
        b.setPosition(placeX, placeY)
        b.z = 3
        music.baDing.play()
    } else if (selectedSlot == 3 && invDiamond > 0) {
        invDiamond += -1
        let b = sprites.create(diamondOreImg, SpriteKind.Block)
        b.setPosition(placeX, placeY)
        b.z = 4
        music.baDing.play()
    } else {
        steve.sayText("EMPTY SLOT!", 600)
    }
})

// Spawn Creepers & Zombies across the scrolling world
game.onUpdateInterval(6500, function () {
    let mob = sprites.create(img`
        . . . . 7 7 7 7 7 7 7 7 . . . .
        . . . . 7 6 7 7 7 7 6 7 . . . .
        . . . . 7 f f 7 7 f f 7 . . . .
        . . . . 7 f f 7 7 f f 7 . . . .
        . . . . 7 7 7 f f 7 7 7 . . . .
        . . . . 7 7 f f f f 7 7 . . . .
        . . . . 7 7 f . . f 7 7 . . . .
        . . . . . 7 6 7 7 6 7 . . . . .
        . . . . . 7 7 6 6 7 7 . . . . .
        . . . . . 7 6 7 7 6 7 . . . . .
        . . . . 7 7 7 . . 7 7 7 . . . .
        . . . . 7 f 7 . . 7 f 7 . . . .
    `, SpriteKind.Mob)
    mob.setPosition(Math.clamp(16, 368, steve.x + (randint(0, 1) == 0 ? -90 : 90)), 68)
    mob.follow(steve, 26)
})

sprites.onOverlap(SpriteKind.Player, SpriteKind.Mob, function (sprite, mob) {
    mob.destroy(effects.fire, 250)
    scene.cameraShake(5, 250)
    music.bigCrash.play()
    info.changeLifeBy(-1)
})
