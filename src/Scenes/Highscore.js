class Highscore extends Phaser.Scene {
    constructor() {
        super("Highscore");
    }
    preload(){
        this.load.setPath("./assets/");
        this.load.bitmapFont("Text", "KennyRocketSquare_0.png", "KennyRocketSquare.fnt");
    }

    create(){  

        let HScore = this.registry.get('highScore') || parseInt(localStorage.getItem('highScore')) || 0;


        let title = this.add.bitmapText(640, 150, 'Text', "Highscore", 50).setOrigin(0.5);
        let score = this.add.bitmapText(640, 275, 'Text', HScore, 40).setOrigin(0.5);
        let back = this.add.bitmapText(640, 400, 'Text', "back", 32).setOrigin(0.5).setInteractive({ useHandCursor: true });

        back.on('pointerdown', () => {
            this.scene.start("StartScreen");
        });

    }

    update(){

    }

}