class Level1 extends Phaser.Scene {
    constructor() {
        super("Level1");

        this.my = {sprite: {}, text: {}};
  }

    preload() {
        this.load.setPath("./assets/");

        //load images
        this.load.image("Bullet", "Bullet.png");
        this.load.image("Bomb", "Bomb.png");
        this.load.image("EnemyShip", "Enemy_Ship.png");
        this.load.image("Ship", "Ship.png");
        this.load.image("Meteor1", "Meteor1.png");
        this.load.image("Meteor2", "Meteor2.png");
        this.load.image("SpaceStation1", "SpaceStation1.png");
        this.load.image("SpaceStation2", "SpaceStation2.png");
        this.load.image("SpaceStation3", "SpaceStation3.png");

        this.load.bitmapFont("Text", "KennyRocketSquare_0.png", "KennyRocketSquare.fnt");

        //Audio Loading
        this.load.audio("explosion", "explosionCrunch_000.ogg");
        this.load.audio("shoot", "laserSmall_000.ogg");

    }

    create() {
        let my = this.my;

        this.InitialValues();

        //Create Ship
        my.sprite.ship = this.add.sprite(game.config.width/2, game.config.height - 200, "Ship");
        my.sprite.ship.setScale(0.75);

        //Create Base
        my.sprite.base1 = this.add.sprite(200, game.config.height - 60, "SpaceStation1");
        my.sprite.base1.setScale(2);

        my.sprite.base2 = this.add.sprite(game.config.width/2, game.config.height + 90, "SpaceStation2");
        my.sprite.base2.setScale(1.8);
        

        my.sprite.base3 = this.add.sprite(1100, game.config.height - 50, "SpaceStation3");
        my.sprite.base3.setScale(2);

        //create base list
        my.sprite.bases = [
            my.sprite.base1,
            my.sprite.base2,
            my.sprite.base3
        ];

        //Create key presses
        this.left = this.input.keyboard.addKey("A");
        this.right = this.input.keyboard.addKey("D");
        this.space = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);


        //create display text
        this.live_text = this.add.bitmapText(1200, 30, 'Text', "Lives: 3", 20).setOrigin(0.5);

        this.score_text = this.add.bitmapText(1200, 70, 'Text', "Score: 0", 20).setOrigin(0.5);

        
        //set highscore to 0 by default
        if (this.registry.get('highScore') === undefined) {
            this.registry.set('highScore', 0);
        }

        this.update_display();
        this.spawnWave1();
    }

    update(time, delta) {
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



//------Collision Detection----------------------------------------------------------------------------------------
        //check for Bomb Collision with Bases
        for(let bomb of my.sprite.bomb){
            for(let base of my.sprite.bases){
                if (base?.active && this.collides(base, bomb)) {
                    base.destroy();
                    bomb.destroy();

                    this.lives--;

                    this.sound.play("explosion", { 
                        volume: 1 
                    });

                    this.update_display();
                }
            }
        }

        //Check for Meteor Collision with Bases
        for(let meteor of my.sprite.meteor){
            for(let base of my.sprite.bases){
                if (base?.active && this.collides(base, meteor)) {
                    base.destroy();
                    meteor.destroy();

                    this.lives--;
                    
                    this.sound.play("explosion", { 
                        volume: 1 
                    });

                    this.enemiesDestroyed++;

                    this.update_display();
                }
            }
        }

        //Check for Meteor Split A Collision with Bases
        for(let meteor of my.sprite.meteor_splitA){
            for(let base of my.sprite.bases){
                if (base?.active && this.collides(base, meteor)) {
                    base.destroy();
                    meteor.destroy();

                    this.lives--;
                    
                    this.sound.play("explosion", { 
                        volume: 1 
                    });

                    this.enemiesDestroyed++;
                    this.update_display();
                }
            }
        }

        //Check for Meteor Split B Collision with Bases
        for(let meteor of my.sprite.meteor_splitB){
            for(let base of my.sprite.bases){
                if (base?.active && this.collides(base, meteor)) {
                    base.destroy();
                    meteor.destroy();

                    this.lives--;
                    
                    this.sound.play("explosion", { 
                        volume: 1 
                    });

                    this.enemiesDestroyed++;
                    this.update_display();
                }
            }
        }



        //Check for Bullet Collision with Bombs
        for(let bullet of my.sprite.bullet){
            for(let bomb of my.sprite.bomb){
                if (this.collides(bullet, bomb)){
                    bullet.destroy();
                    bomb.destroy();
                    this.sound.play("explosion", {
                        volume: 0.5
                    });
                }
            }
        }

        //Check for bullet Collision with enemyship
        for(let bullet of my.sprite.bullet){
            for(let ship of my.sprite.enemyships){
                if(this.collides(bullet, ship)){
                    ship.destroy();
                    bullet.destroy();
                    this.score += 100;
                    this.sound.play("explosion", {
                        volume: 1
                    });

                    this.enemiesDestroyed++;
                    this.update_display();
                    break;
                }
            }
        }

        //Check for bullet Collision with Meteor
        for (let bullet of my.sprite.bullet){
            for(let meteor of my.sprite.meteor){
                if(meteor.y > 0 && this.collides(meteor, bullet)){
                    
                    //Split meteor into two meteors
                    my.sprite.meteor_splitA.push(this.add.sprite(
                        meteor.x, meteor.y + (meteor.displayHeight/2), "Meteor2").setScale(0.5)
                    );
                    my.sprite.meteor_splitB.push(this.add.sprite(
                        meteor.x, meteor.y + (meteor.displayHeight/2), "Meteor2").setScale(0.5)
                    );

                    //destroy meteor
                    meteor.destroy();

                    //destroy bullet
                    bullet.destroy();

                    this.score += 50;

                    this.sound.play("explosion", {
                        volume: 0.5
                    });
                    
                    //reduce amount of enemies
                    this.enemiesDestroyed++;

                    //increase amount of enemies for split meteors
                    this.enemiesSpawned += 2

                    this.update_display();

                    break;
                }
            }
        }

        //Check for bullet Collision with Split Meteors
        for (let bullet of my.sprite.bullet){
            for(let meteor of my.sprite.meteor_splitA){
                if(this.collides(meteor, bullet)){
                    
                    //destroy meteor
                    meteor.destroy();

                    //destroy bullet
                    bullet.destroy();

                    this.score += 25;

                    this.sound.play("explosion", {
                        volume: 0.4
                    });
                    this.update_display();

                    this.enemiesDestroyed++;
                    break;
                }
            }
        }

        for (let bullet of my.sprite.bullet){
            for(let meteor of my.sprite.meteor_splitB){
                if(this.collides(meteor, bullet)){
                    
                    //destroy meteor
                    meteor.destroy();

                    //destroy bullet
                    bullet.destroy();

                    this.score += 25;

                    this.sound.play("explosion", {
                        volume: 0.5
                    });

                    this.update_display();

                    this.enemiesDestroyed++;

                    break;
                }
            }
        }

//------Check for bullet being fired------------------------------------------------------------------------
    if (this.space.isDown) {
        if (time > this.lastShotTime + this.shootCooldown) {

            if (this.my.sprite.bullet.length < this.maxBullets) {

                const bullet = this.add.sprite(
                    this.my.sprite.ship.x,
                    this.my.sprite.ship.y - (this.my.sprite.ship.displayHeight / 2),
                    "Bullet"
                );

                this.my.sprite.bullet.push(bullet);

                this.lastShotTime = time;
            }
        }
    }

    //remove enemies that go off screen
    for (let meteor of my.sprite.meteor) {
        if (meteor.y > game.config.height + 100) {
            meteor.destroy();
            this.enemiesDestroyed++;
        }
    }

    for (let ship of my.sprite.enemyships) {
        if (ship.x > game.config.width + 100) {
            ship.destroy();
            this.enemiesDestroyed++;
        }
    }

        //elimate bullet object if they leave the screen
        my.sprite.bullet = my.sprite.bullet.filter((bullet) => bullet.y > -(bullet.displayHeight/2));

        //eliminate bomb objects if they leave the screen
        my.sprite.bomb = my.sprite.bomb.filter((bomb) => bomb.y > -(bomb.displayHeight/2));

        //filter deleted objects from lists
        my.sprite.bullet = my.sprite.bullet.filter(bullet => bullet.active);
        my.sprite.bomb = my.sprite.bomb.filter(bomb => bomb.active);
        my.sprite.enemyships = my.sprite.enemyships.filter(enemyships => enemyships.active);
        my.sprite.meteor = my.sprite.meteor.filter(meteor => meteor.active);
        my.sprite.meteor_splitA = my.sprite.meteor_splitA.filter(meteor_splitA => meteor_splitA.active);
        my.sprite.meteor_splitB = my.sprite.meteor_splitB.filter(meteor_splitB => meteor_splitB.active);
        my.sprite.bases = my.sprite.bases.filter(base => base.active);

//------Make objects move-------------------------------------------------------------------------------------
        
        //Make the Bullets move
        for (let bullet of my.sprite.bullet) {
            bullet.y -= this.bulletSpeed * dt;
        }

         //make enemy ship drop bombs
        for(let ship of my.sprite.enemyships){
            if(this.counter % 60 == 0){
                my.sprite.bomb.push(this.add.sprite(
                    ship.x, ship.y + (ship.displayHeight/2), "Bomb").setScale(2).setAngle(180)
                );
            }
        }

        //Make any Enemy Bombs Move
        for (let bomb of my.sprite.bomb){
            bomb.y += this.bombSpeed * dt;
        }

        //Make Meteors Move
        for (let meteor of my.sprite.meteor){
            meteor.y += this.meteorSpeed * dt;
        }

        //Make Split Meteors Move
        for (let meteor of my.sprite.meteor_splitA){
            meteor.y += this.meteorSpeed * dt;
            meteor.x -= (this.meteorSpeed/2) * dt
        }

        for (let meteor of my.sprite.meteor_splitB){
            meteor.y += this.meteorSpeed * dt;
            meteor.x += (this.meteorSpeed/2) * dt;
        }

        //move any existing enemy ships
        for(let ship of my.sprite.enemyships){
            ship.x += this.enemyshipSpeed * dt;
        }
    
       this.counter++;

        //check if lives is zero
        if(this.lives <= 0){

            this.saveHighScore();

            this.scene.start("LossScreen");
        }
    
        //start next wave
        if ( this.waveInProgress && this.enemiesDestroyed >= this.enemiesSpawned) {
            this.waveInProgress = false;
            this.startNextWave();
        }

    }


    //collision detection function
    collides(a, b) {
        if (!a || !b) return false;
        if (!a.active || !b.active) return false;

        if (Math.abs(a.x - b.x) > (a.displayWidth/2 + b.displayWidth/2)) return false;
        if (Math.abs(a.y - b.y) > (a.displayHeight/2 + b.displayHeight/2)) return false;
        return true;
    }

    //Update Lives and Score
    update_display(){
        //display lives and score
        this.live_text.setText('Lives: ' + this.lives);
        this.score_text.setText('Score: ' + this.score);

    }

    InitialValues(){
        this.my.sprite.bullet = [];
        this.my.sprite.bomb = [];
        this.my.sprite.meteor = [];
        this.my.sprite.enemyships = [];
        this.my.sprite.meteor_splitA = [];
        this.my.sprite.meteor_splitB = [];

        this.maxBullets = 10;

        this.score = 0;
        this.lives = 3;

        this.wave = 1;

        this.enemiesSpawned = 0;
        this.enemiesDestroyed = 0;
        this.wavecounter = 1;
        this.waveInProgress = false;
        
        this.counter = 0;
        this.lastShotTime = 0;
        this.shootCooldown = 500;

        //create speed variables
        this.playerSpeed = 500;
        this.bulletSpeed = 300;
        this.bombSpeed = 150;
        this.enemyshipSpeed = 100;
        this.meteorSpeed = 100;
    }

    saveHighScore() {
        let high = parseInt(localStorage.getItem('highScore')) || 0;
        if (this.score > high) {

        localStorage.setItem('highScore', this.score);
        
        this.registry.set('highScore', this.score); // keep registry in sync too
    }
    }


    //Waves-------------------------------------------------------------------------------------
    startNextWave(){
        this.enemiesSpawned = 0;
        this.enemiesDestroyed = 0;
        if(this.wavecounter == 1){
            this.spawnWave1();
        }
        else if(this.wavecounter == 2){
            this.spawnWave2();
        }
        else if(this.wavecounter == 3){
            this.spawnWave3();
        }
        else if(this.wavecounter > 3){

            this.saveHighScore();

            this.scene.start("LevelComplete");
        }
    }

    spawnWave1(){
        let my = this.my
        console.log("spawnWave1 running");
        this.waveInProgress = true;
        this.enemiesSpawned += 10;


        let lanes = [game.config.width * 0.25, game.config.width * 0.5, game.config.width * 0.75];

        // staggered spawning pattern
        let delay = 200;

        for (let i = 0; i < 10; i++) {
            let lane = lanes[i % lanes.length];

            let meteor = this.add.sprite(
                lane,
                -i * 300, 
                "Meteor1"
            );

            meteor.setScale(0.8);
            my.sprite.meteor.push(meteor);
        }

            this.wavecounter++;
        }

    spawnWave2(){
        let my = this.my;
        console.log("spawnWave2 running");
        this.waveInProgress = true;
        this.enemiesSpawned += 6;
        

        let lanes = [ game.config.width * 0.3, game.config.width * 0.5, game.config.width * 0.7];

        for (let i = 0; i < 5; i++) {

            this.time.delayedCall(i * 800, () => {

                let meteor = this.add.sprite(
                    lanes[i % lanes.length],
                    -100,
                    "Meteor1"
                );

                meteor.setScale(0.8);

                my.sprite.meteor.push(meteor);

            });
        }
        this.time.delayedCall(8000, () => {

            let ship = this.add.sprite(
                -50,
                200,
                "EnemyShip"
            ).setScale(0.9);

            my.sprite.enemyships.push(ship);


        });

        this.wavecounter++;
    }
        
    spawnWave3(){
        let my = this.my;
        console.log("spawnWave3 running");
        this.waveInProgress = true;
        this.enemiesSpawned += 9;

        let ship = this.add.sprite(
            -50,
            120,
            "EnemyShip"
        ).setScale(0.75);

        my.sprite.enemyships.push(ship);

        this.time.delayedCall(2000, () => {

            let lanes = [ game.config.width * 0.25, game.config.width * 0.5, game.config.width * 0.75 ];

            for (let i = 0; i < 8; i++) {

                let lane = lanes[i % lanes.length];

                let meteor = this.add.sprite(
                    lane,
                    -i * 250,
                    "Meteor1"
                );

                meteor.setScale(0.8);

                my.sprite.meteor.push(meteor);

            }

        });

        this.wavecounter++;
        }
}