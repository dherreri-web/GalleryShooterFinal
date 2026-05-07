
// game config
let config = {
    parent: 'phaser-game',
    type: Phaser.CANVAS,
    render: {
        pixelArt: true  // prevent pixel art from getting blurred when scaled
    },
    width: 1280,
    height: 850,
    scene: [StartScreen, Level1, Highscore, Controls, LossScreen, LevelComplete]
}


let my = {sprite: {}};

const game = new Phaser.Game(config);