class Controls extends Phaser.Scene {
    constructor() {
        super("Controls");

        this.my = {sprite: {}, text: {}};
        this.my.sprite.bullet = [];
        this.maxBullets = 10;

        //add bullet cooldown
        this.shootCooldown = 500;
        this.lastShotTime = 0;


    }
    preload(){
        this.load.setPath("./assets/");
        this.load.bitmapFont("Text", "KennyRocketSquare_0.png", "KennyRocketSquare.fnt");
        this.load.image("Ship", "Ship.png");
        this.load.image("Bullet", "Bullet.png");

    }

    create(){
        let my = this.my

        //create text
        let title = this.add.bitmapText(640, 50, 'Text', "Controls", 50).setOrigin(0.5);
        let back = this.add.bitmapText(640, 800, 'Text', "Back", 32).setOrigin(0.5).setInteractive({ useHandCursor: true });
        let moveleft = this.add.bitmapText(320, 650, 'Text', "A to move Left", 20).setOrigin(0.5);
        let moveright = this.add.bitmapText(960, 650, 'Text', "D to move Right", 20).setOrigin(0.5);
        let shoot = this.add.bitmapText(640, 750, 'Text', "SPACE to shoot", 20).setOrigin(0.5);



        back.on('pointerdown', () => {
            this.scene.start("StartScreen");
        });

        //Create Ship
        my.sprite.ship = this.add.sprite(game.config.width/2, game.config.height - 200, "Ship");
        my.sprite.ship.setScale(0.75);

        //Create key presses
        this.left = this.input.keyboard.addKey("A");
        this.right = this.input.keyboard.addKey("D");
        this.space = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

        //create speed variables
        this.playerSpeed = 500;
        this.bulletSpeed = 300;



    }

    update(time, delta){
        let my = this.my
        let dt = delta / 1000;


//------player movement----------------------------------------------------------------------------------------------------
        if (this.left.isDown){
            if(my.sprite.ship.x > 30){
                my.sprite.ship.x -= this.playerSpeed * dt;
            }
        }
        if (this.right.isDown){
            if(my.sprite.ship.x < game.config.width - 30){
                my.sprite.ship.x += this.playerSpeed * dt;
            }
        }

//----------Bullets----------------------------------------------------------------------------------------------------------
        if (this.space.isDown && time > this.lastShotTime + this.shootCooldown){
            //check if cooldown has expired
            if(time > (this.lastShotTime + this.shootCooldown)){
                // Check if max bullets has been reached
                if (my.sprite.bullet.length < this.maxBullets) {
                    my.sprite.bullet.push(this.add.sprite(
                        my.sprite.ship.x, my.sprite.ship.y-(my.sprite.ship.displayHeight/2), "Bullet", 2)
                    );
                }
            }
            this.lastShotTime = time;
        }

        //elimate bullet object if they leave the screen
        my.sprite.bullet = my.sprite.bullet.filter((bullet) => bullet.y > -(bullet.displayHeight/2));

        //Make the Bullets move
        for (let bullet of my.sprite.bullet) {
            bullet.y -= this.bulletSpeed * dt;
        }
    }

}