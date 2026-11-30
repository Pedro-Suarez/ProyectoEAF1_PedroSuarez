import { GameObjects, Math as pMath } from 'phaser';
import * as Phaser from 'phaser';

const {Sprite} = GameObjects;

export class PuertaLateral extends Sprite {
    constructor(scene, x, y, colisionSuelo, jugador) {
        super(scene, x, y, 'puertaLateral');
        this.scene = scene;
        this.capaColisionSuelo = colisionSuelo;
        this.marshColision = jugador;

        this.scene.add.existing(this);
        this.scene.physics.add.existing(this, true);

        this.setOrigin(0.5, 1);
        this.setDepth(0);
        this.body.setSize(10, 32);
        this.body.setOffset(10, -16);
        this.flipX = true;

        this.reproduciendoAnimacionErrorPuertaL = false;

        // Colisión con el suelo y el jugador.
        this.scene.physics.add.collider(this, this.floor);
        this.scene.physics.add.collider(this, this.marshColision);

        this.detectorPuertaL = this.scene.add.zone(this.x - 13, this.y - 12, 24, 24); // Crear detector de área para el jugador.
        this.scene.physics.add.existing(this.detectorPuertaL, true);

        this.puertaLAbierta = false;
        this.contactoPuertaL = false;

        this.scene.physics.add.overlap(this.marshColision, this.detectorPuertaL, () => {
            console.log("Hay contacto!!");
            this.contactoPuertaL = true; 
        });

        this.anims.play('cerrada'); // Aparece reproduciendo la animación de 'cerrada'.

        //// CAJA INDICADORA DE PAGO DE MONEDAS  
        this.indicadorIconoTarjeta = this.scene.add.sprite(this.x - 6, this.y - 47, 'colecionables', 1);
        this.indicadorIconoTarjeta.setDepth(11);
        this.indicadorIconoTarjeta.setVisible(false);

        this.cajaIndicadorTarjeta = this.scene.add.rectangle(this.indicadorIconoTarjeta.x, this.indicadorIconoTarjeta.y, this.indicadorIconoTarjeta.width + 2, this.indicadorIconoTarjeta.height + 2, 0x0F2025);
        this.cajaIndicadorTarjeta.setStrokeStyle(1, 0x717B6A, 1);
        this.cajaIndicadorTarjeta.setDepth(10);
        this.cajaIndicadorTarjeta.setVisible(false);

        this.cajaIndicadorInteraccion = this.scene.add.rectangle(this.cajaIndicadorTarjeta.x, this.cajaIndicadorTarjeta.y + 16, 12, 10, 0x0F2025);
        this.cajaIndicadorInteraccion.setStrokeStyle(1, 0x717B6A, 1);
        this.cajaIndicadorInteraccion.setDepth(10);
        this.cajaIndicadorInteraccion.setVisible(false);

        this.cursorIndicadorInteraccion = this.scene.add.sprite(this.cajaIndicadorInteraccion.x, this.cajaIndicadorInteraccion.y, 'cursor');
        this.cursorIndicadorInteraccion.setDepth(11);
        this.cursorIndicadorInteraccion.setVisible(false);
        this.cursorIndicadorInteraccion.anims.play('animacionCursor', false);

        this.simboloIndicadorInteraccion = this.scene.add.sprite(this.cajaIndicadorTarjeta.x, this.cajaIndicadorTarjeta.y, 'cruzCirculo');
        this.simboloIndicadorInteraccion.setDepth(11);
        this.simboloIndicadorInteraccion.setVisible(false);
        this.simboloIndicadorInteraccion.anims.play('cruz', false);

        this.sonidoPuertaLateralTarjetaUtilizada = this.scene.sound.add('sonidoPuertaLateralTarjetaUtilizada');
        this.sonidoPuertaLateralAccesoDenegado = this.scene.sound.add('sonidoPuertaLateralAccesoDenegado');

        this.teclaInteraccionPuertaLateral = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Z); // Detección de la tecla de interacción/confirmación.
    }

    mostrarIndicadorTarjeta() {
        this.indicadorIconoTarjeta.setVisible(true);
        this.cajaIndicadorTarjeta.setVisible(true);
        this.cajaIndicadorInteraccion.setVisible(true);
        this.cursorIndicadorInteraccion.setVisible(true);
    }

    quitarIndicadorTarjeta() {
        this.indicadorIconoTarjeta.setVisible(false);
        this.cajaIndicadorTarjeta.setVisible(false);
        this.cajaIndicadorInteraccion.setVisible(false);
        this.cursorIndicadorInteraccion.setVisible(false);
        this.simboloIndicadorInteraccion.setVisible(false);
    }

    update() {
        if (this.contactoPuertaL) {
            if (!this.puertaLAbierta && !this.reproduciendoAnimacionErrorPuertaL) {
                this.mostrarIndicadorTarjeta();
            }
        } else {
            this.quitarIndicadorTarjeta();
        }

        if ((Phaser.Input.Keyboard.JustDown(this.teclaInteraccionPuertaLateral))) {
            if (this.puertaLAbierta) return; // Si la puerta ya se está abriendo o ya está abierta, se ignora todo el contenido de la condición.

            console.log("¡TECLA Z DETECTADA!");

            if (this.contactoPuertaL) {
                if (!this.scene.tarjetaEnInventario) { // El jugador tiene la tarjeta en el inventario.
                    if (!this.reproduciendoAnimacionErrorPuertaL) {
                        console.log("Espera, no tienes la tarjeta!");

                        this.reproduciendoAnimacionErrorPuertaL = true;
                        this.indicadorIconoTarjeta.setVisible(false);
                        this.simboloIndicadorInteraccion.setVisible(true);
                        this.simboloIndicadorInteraccion.play('cruz', true);

                        this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

                        this.sonidoPuertaLateralAccesoDenegado.setDetune(this.cambioAleatorioPitchSonidos);
                        this.sonidoPuertaLateralAccesoDenegado.setVolume(0.9);
                        this.sonidoPuertaLateralAccesoDenegado.play();

                        this.anims.play('accesoDenegado', false); // Reproducir animación de 'accesoDenegado'.

                        this.scene.time.delayedCall(1800, () => {
                            this.anims.play('cerrada', false);
                            this.simboloIndicadorInteraccion.setVisible(false);
                            this.indicadorIconoTarjeta.setVisible(true);

                            this.reproduciendoAnimacionErrorPuertaL = false;
                        });
                    }
                } else { // El jugador tiene todas las monedas necesarias.
                    // Si el jugador introduce las monedas necesarias, la puerta se abre.
                    console.log("Puerta abierta, adelante!");

                    var escenaIU = this.scene.scene.get('InterfazDeUsuario');

                    escenaIU.hacerInvisibleInventarioTarjeta();
                    this.scene.tarjetaEnInventario = false;

                    this.puertaLAbierta = true;

                    this.indicadorIconoTarjeta.setVisible(false);
                    this.cajaIndicadorInteraccion.setVisible(false);
                    this.cursorIndicadorInteraccion.setVisible(false);
                    this.simboloIndicadorInteraccion.setVisible(true);
                    this.simboloIndicadorInteraccion.play('circulo', true);

                    this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

                    this.sonidoPuertaLateralTarjetaUtilizada.setDetune(this.cambioAleatorioPitchSonidos);
                    this.sonidoPuertaLateralTarjetaUtilizada.setVolume(0.7);
                    this.sonidoPuertaLateralTarjetaUtilizada.play();

                    this.anims.play('tarjetaUtilizada', false); // Reproducir animación de 'insuficiente'.

                    this.scene.time.delayedCall(500, () => {
                        this.scene.tweens.add ({
                            targets: [this.cajaIndicadorTarjeta, this.simboloIndicadorInteraccion],
                            alpha: 0,
                            duration: 800,
                            repeat: 0,
                            ease: 'Quad.easeOut',
                            onComplete: () => {
                                this.anims.play('abrir', false); // Reproducir animación de 'desactivada'.
                                this.once('animationcomplete-abrir', () => { // Cuando la puerta se termine de abrir, el jugador será capaz de avanzar.
                                    this.body.enable = false;
                                });
                            }
                        }); // Efecto 'FADE IN' para el mensaje, una vez realizado el pago de monedas.
                    });
                }
            }
        }

        this.contactoPuertaL = false;
    }
}