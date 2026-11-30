import { GameObjects, Math as pMath } from 'phaser';
import * as Phaser from 'phaser';

const {Sprite} = GameObjects;

export class PuertaFinal extends Sprite {
    constructor(scene, x, y, colisionSuelo, jugador) {
        super(scene, x, y, 'puertaFinal');
        this.scene = scene;
        this.capaColisionSuelo = colisionSuelo;
        this.marshColision = jugador;

        this.scene.add.existing(this);
        this.scene.physics.add.existing(this);

        this.setOrigin(0.5, 1);
        this.setDepth(0);

        // Colisión con el suelo.
        this.scene.physics.add.collider(this, this.capaColisionSuelo);

        this.mostrandoMensajePuertaBloqueada = false;

        this.CentroX = this.scene.cameras.main.width / 2;
        this.CentroY = this.scene.cameras.main.height / 2;

        //// ANIMACIONES DE LA PUERTA FINAL
        this.anims.create({
            key: 'cerrada',
            frames: [ { key: 'puertaFinal', frame: 0 } ],
            frameRate: 20
        });

        this.anims.create({
            key: 'abierta',
            frames: [ { key: 'puertaFinal', frame: 10 } ],
            frameRate: 1
        });

        this.anims.create({
            key: 'quitarSeguro',
            frames: this.anims.generateFrameNumbers('puertaFinal', { start: 0, end: 4 }),
            frameRate: 8,
            repeat: 0
        });

        this.anims.create({
            key: 'abrir',
            frames: this.anims.generateFrameNumbers('puertaFinal', { start: 4, end: 10 }),
            frameRate: 8
        });

        this.anims.create({
            key: 'cerrar',
            frames: this.anims.generateFrameNumbers('puertaFinal', { start: 10, end: 4 }),
            frameRate: 8
        });

        this.anims.create({
            key: 'ponerSeguro',
            frames: this.anims.generateFrameNumbers('puertaFinal', { start: 4, end: 0 }),
            frameRate: 8
        });
        ////

        this.anims.play('cerrada'); // Aparece reproduciendo la animación de 'cerrada'.
    }



    abrirPuerta() {
        this.anims.play('quitarSeguro', false); // Animación de abrir la puerta final.
        this.once('animationcomplete-quitarSeguro', () => { // Comprueba si la animación de 'quitarSeguro' se ha reproducido una vez.
            this.scene.time.delayedCall(250, () => { // 250 ms de delay antes de abrir la puerta final.
               this.anims.play('abrir', false); // Animación de abrir la puerta final.
            });
        });
    }

    cerrarPuerta() {
        this.anims.play('cerrar', false); // Animación de cerrar la puerta final.
        this.once('animationcomplete-cerrar', () => { // Comprueba si la animación de 'cerrar' se ha reproducido una vez.
            this.scene.time.delayedCall(250, () => { // 250 ms de delay antes de poner el seguro de la puerta final.
               this.anims.play('ponerSeguro', false); // Animación de poner el seguro de la puerta final.
            });
        });
    }

    puertaCerrada() {
        if (this.mostrandoMensajePuertaBloqueada) return;

        this.mostrandoMensajePuertaBloqueada = true;

        //// CAJA INDICADORA DE COLECCIONABLE CONSEGUIDO.
        this.textoPuertaCerrada = this.scene.add.bitmapText(this.CentroX, this.CentroY + 60, 'kubasta', 'La puerta está bloqueada.', 8);
        this.textoPuertaCerrada.setOrigin(0.5);
        this.textoPuertaCerrada.setDepth(10);
        this.textoPuertaCerrada.setVisible(true);
        this.textoPuertaCerrada.setScrollFactor(0);
        
        this.cajaPuertaCerrada = this.scene.add.rectangle(this.CentroX, this.textoPuertaCerrada.y, this.textoPuertaCerrada.width + 31, this.textoPuertaCerrada.height + 10, 0x0F2025);
        this.cajaPuertaCerrada.setStrokeStyle(1, 0x717B6A, 1);
        this.cajaPuertaCerrada.setOrigin(0.5);
        this.cajaPuertaCerrada.setDepth(9);
        this.cajaPuertaCerrada.setVisible(true);
        this.cajaPuertaCerrada.setScrollFactor(0);
        ////

        this.scene.time.delayedCall(3500, () => { // 3500ms donde el mensaje es visible.
            this.textoPuertaCerrada.setVisible(false);
            this.cajaPuertaCerrada.setVisible(false);

            this.mostrandoMensajePuertaBloqueada = false;
        });
    }

    update() {
        //
    }
}