import { GameObjects, Math as pMath } from 'phaser';

const {Sprite} = GameObjects;

export class Puercostuga extends Sprite {
    constructor(scene, x, y, floor) {
        super(scene, x, y, 'puercostuga');
        this.scene = scene;
        this.floor = floor;
        this.maxHp = 15;
        this.hp = 15;
        this.speed = 25;
        this.scene.add.existing(this);
        this.scene.physics.add.existing(this);

        //Hacer que la gravedad no afecte a los sprites.
        this.body.setAllowGravity(false);
        //Poner el origen de los sprites en el inferior centro.
        this.setOrigin(0.5, 1);

        //Añadir una colisión falsa con cada instancia.
        this.puercostugaColision = this.scene.add.sprite(x, y, 'puercostuga');
        this.scene.physics.add.existing(this.puercostugaColision);

        //Hacer que la gravedad afecte las colisiones falsas y volverlas invisibles.
        this.puercostugaColision.setOrigin(0.5, 1);
        this.puercostugaColision.body.setAllowGravity(true);
        this.puercostugaColision.setVisible(false);

        //Al aparecer, reproducen la animación de "Caminar".
        this.anims.play('puercostugaWalk', true);

        this.puercostugaColision.body.setVelocityX(this.speed);
    }

    update() {
        if (!this.puercostugaColision || !this.puercostugaColision.body) return;

        //Actualizar la posición de los sprites para que sigan a sus colisiones falsas.
        this.setPosition(this.puercostugaColision.x, this.puercostugaColision.y);

        const velocityX = this.puercostugaColision.body.velocity.x;
        const xPos = this.puercostugaColision.x;
        const yPos = this.puercostugaColision.y;

        ////MOVIMIENTO LADO A LADO.
        // 
        if (this.puercostugaColision.body.velocity.x < 0) {
            this.setFlipX(true);
        } else if (this.puercostugaColision.body.velocity.x > 0) {
            this.setFlipX(false);
        }

        //Detectar si llega al borde de la plataforma.
        let llegaAlBorde = false;
        if (this.floor) {
            const distanciaAdelante = velocityX > 0 ? 5 : -5;
            const tileDelante = this.floor.getTileAtWorldXY(xPos + distanciaAdelante, yPos + 4);
            llegaAlBorde = !tileDelante && this.puercostugaColision.body.blocked.down;
        }

        // Detectar si choca con una pared desde la izquierda para que se mueva hacia la derecha.
        if (this.puercostugaColision.body.blocked.left) {
            this.puercostugaColision.body.setVelocityX(this.speed);
            this.setFlipX(false);
        } 
        // Detectar si choca con una pared desde la derecha para que se mueva hacia la izquierda.
        else if (this.puercostugaColision.body.blocked.right) {
            this.puercostugaColision.body.setVelocityX(-this.speed);
            this.setFlipX(true);
        } 
        // Detectar si está cerca de un abismo para invertir su dirección.
        else if (llegaAlBorde) {
            const nuevaVel = velocityX > 0 ? -this.speed : this.speed;
            this.puercostugaColision.body.setVelocityX(nuevaVel);
            this.setFlipX(nuevaVel < 0);
        }
        ////////////////
    }

    // NUEVOS CAMBIOS!!!!!
    daño(cantidad) {
        if (this.hp <= 0) return;

        this.hp -= cantidad;
        console.log(this.hp);

        this.anims.play('puercostugaHit', false);

        if (this.hp <= 0) {
            this.muerto();
        }
    }

    muerto() {
        this.anims.play('puercostugaDeath', false);
    }
}