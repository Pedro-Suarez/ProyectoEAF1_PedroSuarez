import { Scene } from 'phaser';

import * as Phaser from 'phaser';

export class PantallaIntroduccion extends Scene
{
    constructor ()
    {
        super('PantallaIntroduccion');
    }

    preload ()
    {
        //
    }

    init(data) {
        this.escenaActual = data.escenaActual;
    }

    create ()
    {
        // Música ambiente de océano.
        this.musicaPantallaIntroduccion = this.sound.add('musicaPantallaIntroduccion', {
            volume: 0,
            detune: -1200,
            rate: 0.5,
            loop: true
        });

        // Efectos de sonido.
        this.sonidoOpcionHover = this.sound.add('sonidoOpcionHover');
        this.sonidoOpcionSeleccionar = this.sound.add('sonidoOpcionSeleccionar');
        this.sonidoOpcionCancelar = this.sound.add('sonidoOpcionCancelar');

        this.anchoCamara = this.cameras.main.width;
        this.altoCamara = this.cameras.main.height;

        this.mensajeActual = 1;
        this.saltarEscena = false;
        this.noPoderOmitir = false;

        // Detección de ciertas teclas del teclado.
        this.teclasTeclado = this.input.keyboard.createCursorKeys();
        this.teclasTeclado.e = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
        this.teclasTeclado.z = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Z);
        this.teclasTeclado.space = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

        this.fondoNegro = this.add.rectangle(this.anchoCamara/2, this.altoCamara/2, this.anchoCamara, this.altoCamara, 0x000000).setInteractive();
        this.fondoNegro.setDepth(-2);

        this.fondoBlanco = this.add.rectangle(this.anchoCamara/2, this.altoCamara/2, this.anchoCamara, this.altoCamara, 0xFFFFFF);
        this.fondoBlanco.setDepth(15);
        this.fondoBlanco.alpha = 0;

        //// LÍNEA MENSAJE 01
        this.textoMensaje01 = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2, 'kubasta', '. . .', 24).setOrigin(0.5);
        this.textoMensaje01.setTint(0xDF3F6F);
        this.textoMensaje01.alpha = 0;

        //// LÍNEA MENSAJE 02
        this.textoMensaje02 = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2, 'kubasta', 'Qué ven mis ojos? Otra alma errante.', 24).setOrigin(0.5);
        this.textoMensaje02.setTint(0xDF3F6F);
        this.textoMensaje02.alpha = 0;

        //// LÍNEA MENSAJE 03
        this.textoMensaje03 = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2, 'kubasta', 'Hacía mucho tiempo que nadie respondía a la llamada.', 24).setOrigin(0.5);
        this.textoMensaje03.setTint(0xDF3F6F);
        this.textoMensaje03.alpha = 0;

        //// LÍNEA MENSAJE 04
        this.textoMensaje04 = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2, 'kubasta', 'Permíteme ser sincero contigo, mi querido amigo.', 24).setOrigin(0.5);
        this.textoMensaje04.setTint(0xDF3F6F);
        this.textoMensaje04.alpha = 0;

        //// LÍNEA MENSAJE 05
        this.textoMensaje05 = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2, 'kubasta', 'Venir a este lugar fue un grave error.', 24).setOrigin(0.5);
        this.textoMensaje05.setTint(0xDF3F6F);
        this.textoMensaje05.alpha = 0;

        //// LÍNEA MENSAJE 06
        this.textoMensaje06 = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2, 'kubasta', 'Y tarde o temprano, entenderás el por qué.', 24).setOrigin(0.5);
        this.textoMensaje06.setTint(0xDF3F6F);
        this.textoMensaje06.alpha = 0;

        //// LÍNEA MENSAJE 07
        this.textoMensaje07 = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2, 'kubasta', 'Pero ahora, es momento de tomar acción.', 24).setOrigin(0.5);
        this.textoMensaje07.setTint(0xDF3F6F);
        this.textoMensaje07.alpha = 0;

        //// LÍNEA MENSAJE 08
        this.textoMensaje08 = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2, 'kubasta', 'Levántate.', 24).setOrigin(0.5);
        this.textoMensaje08.setTint(0xDF3F6F);
        this.textoMensaje08.alpha = 0;

        //// CURSOR PERMITIR INTERACCIÓN
        this.cursorIndicadorInteraccion = this.add.sprite(this.anchoCamara/2 - 4, this.textoMensaje01.y + 48, 'cursor');
        this.cursorIndicadorInteraccion.setScale(2);
        this.cursorIndicadorInteraccion.setDepth(11);
        this.cursorIndicadorInteraccion.setVisible(false);
        this.cursorIndicadorInteraccion.anims.play('animacionCursor', false);
        ////

        this.musicaPantallaIntroduccion.play();

        this.tweens.add({
            targets: this.musicaPantallaIntroduccion,
            volume: 0.9,
            duration: 5000
        });

        this.textoOmitir = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 335, 'kubasta', 'Pulsa la barra espaciadora o haz clic derecho para saltar la escena.', 24).setOrigin(0.5);
        this.textoOmitir.alpha = 0.7;

        this.fondoNegro.on('pointerdown', (pointer) => {
            if (this.saltarEscena || this.noPoderOmitir) return;

            if (pointer.rightButtonDown()) {
                this.saltarEscena = true;
                this.permitirInteraccion = false;
                this.esconderCursor();

                this.tweens.add({
                    targets: this.textoOmitir,
                    alpha: 0,
                    duration: 600,
                    onComplete: () => {
                        this.omitirCinematica();
                    }
                });
            } else if (pointer.leftButtonDown()) {
                if (this.permitirInteraccion) {
                    this.mensajeActual++;          
                    this.esconderCursor();  
                    this.siguienteTextoMensaje();
                } 
            }
        }, this);

        this.mostrarMensaje01();
    }

    mostrarCursor() {
        this.permitirInteraccion = true;
        this.cursorIndicadorInteraccion.setVisible(true);
    }

    esconderCursor() {
        this.permitirInteraccion = false;
        this.cursorIndicadorInteraccion.setVisible(false);
    }

    siguienteTextoMensaje() {
        switch(this.mensajeActual) {
            case 2:
                this.esconderMensaje01();
                break;
            case 3:
                this.esconderMensaje02();
                break;
            case 4:
                this.esconderMensaje03();
                break;
            case 5:
                this.esconderMensaje04();
                break;
            case 6:
                this.esconderMensaje05();
                break;
            case 7:
                this.esconderMensaje06();
                break;
            case 8:
                this.esconderMensaje07();
                break;
        }
        /*
        if (this.mensajeActual == 2) {
            this.esconderMensaje01();
        }
        if (this.mensajeActual == 3) {
            this.esconderMensaje02();
        }
        if (this.mensajeActual == 4) {
            this.esconderMensaje03();
        }
        if (this.mensajeActual == 5) {
            this.esconderMensaje04();
        }
        if (this.mensajeActual == 6) {
            this.esconderMensaje05();
        }
        if (this.mensajeActual == 7) {
            this.esconderMensaje06();
        }
        if (this.mensajeActual == 8) {
            this.esconderMensaje07();
        }
        */
    }

    mostrarMensaje01() {
        this.time.delayedCall(3000, () => {
            this.tweens.add({
                targets: this.textoMensaje01,
                alpha: 1,
                duration: 1350,
                onComplete: () => {
                    this.mostrarCursor();
                }
            });
        });
    }

    esconderMensaje01() {
        this.tweens.add({
            targets: this.textoMensaje01,
            alpha: 0,
            duration: 1350,
            onComplete: () => {
                this.mostrarMensaje02();
            }
        });
    }

    mostrarMensaje02() {
        this.tweens.add({
            targets: this.textoMensaje02,
            alpha: 1,
            duration: 1350,
            onComplete: () => {
                this.mostrarCursor();
            }
        });
    }

    esconderMensaje02() {
        this.tweens.add({
            targets: this.textoMensaje02,
            alpha: 0,
            duration: 1350,
            onComplete: () => {
                this.mostrarMensaje03();
            }
        });
    }

    mostrarMensaje03() {
        this.tweens.add({
            targets: this.textoMensaje03,
            alpha: 1,
            duration: 1350,
            onComplete: () => {
                this.mostrarCursor();
            }
        });
    }

    esconderMensaje03() {
        this.tweens.add({
            targets: this.textoMensaje03,
            alpha: 0,
            duration: 1350,
            onComplete: () => {
                this.mostrarMensaje04();
            }
        });
    }

    mostrarMensaje04() {
        this.tweens.add({
            targets: this.textoMensaje04,
            alpha: 1,
            duration: 1350,
            onComplete: () => {
                this.mostrarCursor();
            }
        });
    }

    esconderMensaje04() {
        this.tweens.add({
            targets: this.textoMensaje04,
            alpha: 0,
            duration: 1350,
            onComplete: () => {
                this.mostrarMensaje05();
            }
        });
    }

    mostrarMensaje05() {
        this.tweens.add({
            targets: this.textoMensaje05,
            alpha: 1,
            duration: 1350,
            onComplete: () => {
                this.mostrarCursor();
            }
        });
    }

    esconderMensaje05() {
        this.tweens.add({
            targets: this.textoMensaje05,
            alpha: 0,
            duration: 1350,
            onComplete: () => {
                this.mostrarMensaje06();
            }
        });
    }

    mostrarMensaje06() {
        this.tweens.add({
            targets: this.textoMensaje06,
            alpha: 1,
            duration: 1350,
            onComplete: () => {
                this.mostrarCursor();
            }
        });
    }

    esconderMensaje06() {
        this.tweens.add({
            targets: this.textoMensaje06,
            alpha: 0,
            duration: 1350,
            onComplete: () => {
                this.mostrarMensaje07();
            }
        });
    }

    mostrarMensaje07() {
        this.tweens.add({
            targets: this.textoMensaje07,
            alpha: 1,
            duration: 1350,
            onComplete: () => {
                this.mostrarCursor();
            }
        });
    }

    esconderMensaje07() {
        this.tweens.add({
            targets: this.textoMensaje07,
            alpha: 0,
            duration: 1350,
            onComplete: () => {
                this.mostrarMensaje08();
            }
        });
    }

    mostrarMensaje08() {
        this.tweens.add({
            targets: this.textoMensaje08,
            alpha: 1,
            duration: 1350,
            onComplete: () => {
                this.noPoderOmitir = true;

                this.registry.set('cinematicaOmitida', this.saltarEscena);

                this.tweens.add({
                    targets: this.textoOmitir,
                    alpha: 0,
                    duration: 1200,
                    onComplete: () => {
                        this.tweens.add({
                            targets: this.musicaPantallaIntroduccion,
                            detune: 4000,
                            volume: 1.8,
                            duration: 3500
                        });

                        this.tweens.add({
                            targets: this.fondoBlanco,
                            alpha: 1,
                            duration: 3000,
                            onComplete: () => {
                                this.time.delayedCall(500, () => {
                                    this.musicaPantallaIntroduccion.stop();
                                    this.scene.stop();
                                    this.scene.start('Nivel1');
                                });
                            }
                        });
                    }
                });
            }
        });
    }

    omitirCinematica() {
        this.tweens.killAll();

        this.registry.set('cinematicaOmitida', this.saltarEscena);

        this.cameras.main.fadeOut(1000, 0, 0, 0);
        this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, (cam, effect) => {
            this.time.delayedCall(300, () => {
                this.musicaPantallaIntroduccion.stop();
                this.scene.stop();
                this.scene.start('Nivel1');
            });
        });
    }

    update (time, delta)
    {
        if (this.permitirInteraccion) {
            //El jugador presiona 'Z' o 'ENTER'. Se pasa al siguiente mensaje.
            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.e) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.z)) {
                this.mensajeActual++;          
                this.esconderCursor();  
                this.siguienteTextoMensaje();
            }
        }

        if ((Phaser.Input.Keyboard.JustDown(this.teclasTeclado.space))) {
            if (this.saltarEscena || this.noPoderOmitir) return;

            this.saltarEscena = true;
            this.permitirInteraccion = false;
            this.esconderCursor();

            this.tweens.add({
                targets: this.textoOmitir,
                alpha: 0,
                duration: 600,
                onComplete: () => {
                    this.omitirCinematica();
                }
            });
        }
    }
}