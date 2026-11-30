import { GameObjects, Math as pMath } from 'phaser';
import * as Phaser from 'phaser';

const {Sprite} = GameObjects;

export class Palanca extends Sprite {
    constructor(scene, x, y, floor, jugador, palancaActivada, idPalanca) {
        super(scene, x, y, 'palanca');
        this.scene = scene;
        this.floor = floor;
        this.marshColision = jugador;
        this.palancaActivada = palancaActivada;
        this.palancaIdPalanca = idPalanca;

        this.posicionXInicial = this.x;
        this.posicionYInicial = this.y;

        this.setOrigin(0.5, 1);
        this.setDepth(0);

        this.scene.add.existing(this);

        this.detectorJugador = this.scene.add.zone(this.x, this.y - this.width/2, 45, 45); // Crear detector de área para el jugador.
        this.scene.physics.add.existing(this.detectorJugador, true);

        this.contactoPalanca = false;

        this.scene.physics.add.overlap(this.marshColision, this.detectorJugador, () => { 
            console.log("Hay contacto!!");
            this.contactoPalanca = true; 
            // this.abrirCofre();
        });

        //// ANIMACIONES DE LA PALANCA
        this.anims.create({
            key: 'activada',
            frames: [ { key: 'palanca', frame: 0 } ],
            frameRate: 20
        });

        this.anims.create({
            key: 'desactivada',
            frames: [ { key: 'palanca', frame: 1 } ],
            frameRate: 20
        });
        ////

        if (this.palancaActivada) { // ¿La palanca está activada?
            this.palancaON(); // SÍ.
        } else {
            this.palancaOFF(); // NO.
        }

        this.cajaIndicadorInteraccion = this.scene.add.rectangle(this.x + 5, this.y - 24, 12, 10, 0x0F2025);
        this.cajaIndicadorInteraccion.setStrokeStyle(1, 0x717B6A, 1);
        this.cajaIndicadorInteraccion.setDepth(10);
        this.cajaIndicadorInteraccion.setVisible(true);

        this.cursorIndicadorInteraccion = this.scene.add.sprite(this.cajaIndicadorInteraccion.x, this.cajaIndicadorInteraccion.y, 'cursor');
        this.cursorIndicadorInteraccion.setDepth(11);
        this.cursorIndicadorInteraccion.setVisible(true);
        this.cursorIndicadorInteraccion.anims.play('animacionCursor', false);

        this.teclaInteraccionPalanca = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.C); // Detección de la tecla de interacción/confirmación.
    }

    palancaON() {
        this.palancaActivada = true;
        this.anims.play('activada', true);
    }

    palancaOFF() {
        this.palancaActivada = false;
        this.anims.play('desactivada', true);
    }

    mostrarIndicadorInteraccion() {
        this.cajaIndicadorInteraccion.setVisible(true);
        this.cursorIndicadorInteraccion.setVisible(true);
    }

    quitarIndicadorInteraccion() {
        this.cajaIndicadorInteraccion.setVisible(false);
        this.cursorIndicadorInteraccion.setVisible(false);
    }

    update() {
        if (this.contactoPalanca && !this.scene.jugadorDañado && !this.scene.jugadorRodando && !this.scene.jugadorCayendo && !this.scene.jugadorSaltando) {
                this.mostrarIndicadorInteraccion(); // Se hace visible el indicador que avisa al jugador que puede interaccionar con el cofre.
        } else {
            this.quitarIndicadorInteraccion(); // Se quita el indicador que avisa al jugador que puede interaccionar con el cofre.
        }

        if (this.contactoPalanca) { // El jugador se encuentra dentro de la zona de interacción del cofre.
            if ((Phaser.Input.Keyboard.JustDown(this.teclaInteraccionPalanca)) && !this.scene.jugadorDañado && !this.scene.jugadorRodando && !this.scene.jugadorCayendo && !this.scene.jugadorSaltando) {  
                if (this.palancaIdPalanca == 0) {
                    this.scene.moverPlataformaEstatica(this.palancaIdPalanca);
                }

                this.scene.cambiarEstadoLaser(this.palancaIdPalanca);

                if (this.palancaActivada) {
                    this.palancaOFF();
                } else {
                    this.palancaON();
                }
            }
        }
        
        this.contactoPalanca = false;
    }
}