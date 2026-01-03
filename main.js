const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 600 },
            debug: false
        }
    },
    scene: {
        preload,
        create,
        update
    }
};

new Phaser.Game(config);

let player;
let cursors;
let ground;
let star;

let score = 0;
let scoreText;

let moveSpeed = 200;
let jumpPower = 380;


function preload() {
    // 人物画像だけ読み込む
    this.load.image('player', 'player.png');
    this.load.image('star', 'star.png');
    this.load.image('bg', 'background.png');
    // ★ 効果音
    this.load.audio('getStar', 'getStar.wav');
}

let getStarSound;

function create() {
    // 背景
    //this.cameras.main.setBackgroundColor('#1d1d3a');
    this.add.image(400, 300, 'bg').setDepth(-1);

    // 効果音
    getStarSound = this.sound.add('getStar');

    // 地面
    ground = this.add.rectangle(400, 600, 800, 80, 0x666666);
    this.physics.add.existing(ground, true);

    // プレイヤー
    player = this.physics.add.sprite(400, 450, 'player');
    player.setCollideWorldBounds(true);
    this.physics.add.collider(player, ground);

    // 星
    star = this.physics.add.sprite(Phaser.Math.Between(50, 750), 0, 'star');
    star.setBounce(0.5);
    star.setCollideWorldBounds(true);

    // ★ スコアテキスト
    scoreText = this.add.text(16, 16, 'Score: 0', {
        fontSize: '24px',
        fill: '#080808ff'
    });

    // ★ 星取得判定
    this.physics.add.overlap(player, star, collectStar, null, this);
    cursors = this.input.keyboard.createCursorKeys();

    // 星と地面の衝突
    this.physics.add.collider(star, ground);

    // ★ プレイヤーと星の重なり判定
    this.physics.add.overlap(player, star, collectStar, null, this);
    cursors = this.input.keyboard.createCursorKeys();
}

function collectStar(player, star) {
    // 一旦非表示＆無効化
    star.disableBody(true, true);

　　getStarSound.play();

     // ★ スコア加算
    score += 1;
    scoreText.setText('Score: ' + score);

    // 少し待ってからランダム位置に再配置
    this.time.delayedCall(500, () => {
        star.enableBody(
            true,
            Phaser.Math.Between(50, 750), // Xランダム
            0,                            // 上から落とす
            true,
            true
        );
    });
}

function update() {
    if (cursors.left.isDown) {
        player.setVelocityX(-moveSpeed);
    } else if (cursors.right.isDown) {
        player.setVelocityX(moveSpeed);
    } else {
        player.setVelocityX(0);
    }

    if (cursors.up.isDown && player.body.blocked.down) {
        player.setVelocityY(-jumpPower);
    }
}


