import { GameObjects, Math as pMath } from 'phaser';
import * as Phaser from 'phaser';

const {Sprite} = GameObjects;

export class Plataforma extends Sprite {
    constructor(scene, x, y, colisionSuelo, jugador, plataformaActivada, plataformaMovimientoHorizontal, plataformaMovimientoVertical) {
        super(scene, x, y, 'plataforma');
        this.scene = scene;
        this.capaColisionSuelo = colisionSuelo;
        this.marshColision = jugador;
        this.plataformaActivada = plataformaActivada;
        this.plataformaMovimientoHorizontal = plataformaMovimientoHorizontal;
        this.plataformaMovimientoVertical = plataformaMovimientoVertical;

        this.setOrigin(0.5, 1);
        this.setDepth(1);

        this.scene.add.existing(this);
        this.scene.physics.add.existing(this, false);

        this.body.setAllowGravity(false);
        this.body.setImmovable(true);
        this.body.directControl = true;

        this.body.setSize(48, 8);
        this.body.setOffset(0, 0);

        this.posicionXInicial = this.x;
        this.posicionYInicial = this.y;

        this.scene.physics.add.collider(this.marshColision, this);

        if (this.plataformaActivada) { // ¿La plataforma está activa?
            this.plataformaEnMovimiento(); // SÍ, se mueve.
        } else {
            this.plataformaEstatica(); // NO, permanece estática.
        }
    }

    plataformaEnMovimiento() {
        console.log("PLATAFORMA EN MOVIMIENTO.");

        if (this.plataformaMovimientoHorizontal) {
            this.scene.tweens.add({
                targets: this,
                x: this.posicionXInicial + 100,
                ease: 'Linear',
                yoyo: true,
                repeat: -1,
                duration: 6000
            });
        } else if (this.plataformaMovimientoVertical) {
            this.scene.tweens.add({
                targets: this,
                y: this.posicionYInicial + 100,
                ease: 'Linear',
                yoyo: true,
                repeat: -1,
                duration: 6000
            }); 
        }

        this.anims.play('activada', true);
    }

    plataformaEstatica() {
        console.log("PLATAFORMA ESTÁTICA.");

        this.anims.play('desactivada', true);
    }

    update() {
        // Nada aquí.
    }
}