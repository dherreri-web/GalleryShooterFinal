class LevelComplete extends Phaser.Scene {
    constructor() {
        super("LevelComplete");
    }
    preload(){
        this.load.setPath("./assets/");
        this.load.bitmapFont("Text", "KennyRocketSquare_0.png", "KennyRocketSquare.fnt");
    }

    create(){

        let title = this.add.bitmapText(640, 150, 'Text', "You Won!!", 50).setOrigin(0.5);
        let highscore = this.add.bitmapText(640, 400, 'Text', "Highscore", 32).setOrigin(0.5).setInteractive({ useHandCursor: true });
        let controls = this.add.bitmapText(640, 300, 'Text', "Controls", 32).setOrigin(0.5).setInteractive({ useHandCursor: true });
        let start = this.add.bitmapText(640, 500, 'Text', "Play Again!", 32).setOrigin(0.5).setInteractive({ useHandCursor: true });

        highscore.on('pointerdown', () => {
            console.log("Highscore");
            this.scene.start("Highscore")
        });

        controls.on('pointerdown', () => {
            console.log("Controls");
            this.scene.start("Controls")
        });

        start.on('pointerdown', () => {
            console.log("Start");
            this.scene.start("Level1");
        });
    }

    update(){
        
    }

}
