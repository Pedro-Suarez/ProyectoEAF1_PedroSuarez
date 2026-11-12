import { Scene } from 'phaser';

import * as Phaser from 'phaser';

export class PantallaPausa extends Scene
{
    constructor ()
    {
        super('PantallaPausa');
    }

    preload ()
    {
        this.load.setPath('assets');

        // Cargar la fuente bitmap.
        this.load.bitmapFont('kubasta', 'videojuego/fonts/Kubasta.png', 'videojuego/fonts/Kubasta.xml');

        // Cargar efectos de sonido.
        this.load.audio('sonidoOpcionHover', 'videojuego/sounds/ui/ui_opcionHover.mp3');
        this.load.audio('sonidoOpcionSeleccionar', 'videojuego/sounds/ui/ui_opcionSeleccionar.mp3');
        this.load.audio('sonidoOpcionCancelar', 'videojuego/sounds/ui/ui_opcionCancelar.mp3');
    }

    create ()
    {
        this.anchoCamara = this.cameras.main.width;
        this.altoCamara = this.cameras.main.height;

        this.opcionSeleccionada = 0;
        this.opcionSalirSeleccionada = 0;
        
        // Detección de ciertas teclas del teclado.
        this.teclasTeclado = this.input.keyboard.createCursorKeys();
        this.teclasTeclado.w = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
        this.teclasTeclado.s = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.teclasTeclado.enter = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER);
        this.teclasTeclado.esc = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);
        this.teclasTeclado.z = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Z);

        // Efectos de sonido.
        this.sonidoOpcionHover = this.sound.add('sonidoOpcionHover');
        this.sonidoOpcionSeleccionar = this.sound.add('sonidoOpcionSeleccionar');
        this.sonidoOpcionCancelar = this.sound.add('sonidoOpcionCancelar');

        this.fondoNegro = this.add.graphics();
        this.fondoNegro.fillStyle(0x001512, 0.6);
        this.fondoNegro.fillRect(0, 0, this.anchoCamara, this.altoCamara);

        //Título JUEGO PAUSADO.
        this.textoJuegoPausado = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 191, 'kubasta', 'JUEGO PAUSADO', 48).setOrigin(0.5);
        this.textoJuegoPausado.setTint(0x1FC037);
        this.textoJuegoPausado.setDepth(4);

        this.textoConfirmarVolverTitulo01 = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 226, 'kubasta', 'ESTAS SEGURO DE QUERER VOLVER', 48).setOrigin(0.5);
        this.textoConfirmarVolverTitulo01.setTint(0x1FC037);
        this.textoConfirmarVolverTitulo01.setDepth(4);
        this.textoConfirmarVolverTitulo01.setVisible(false);

        this.textoConfirmarVolverTitulo02 = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 160, 'kubasta', 'A LA PANTALLA DE TITULO?', 48).setOrigin(0.5);
        this.textoConfirmarVolverTitulo02.setTint(0x1FC037);
        this.textoConfirmarVolverTitulo02.setDepth(4);
        this.textoConfirmarVolverTitulo02.setVisible(false);

        // Opción CONTINUAR PARTIDA
        this.textoContinuarPartida = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 86, 'kubasta', 'CONTINUAR PARTIDA', 40).setOrigin(0.5);
        this.textoContinuarPartida.setTint(0xDFE5E1);
        this.textoContinuarPartida.setDepth(2);

        this.cajaContinuarPartida = this.add.rectangle(this.anchoCamara/2, this.textoContinuarPartida.y, this.textoContinuarPartida.width + 144, 76, 0x0F2025);
        this.cajaContinuarPartida.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaContinuarPartida.setOrigin(0.5);
        //Rectángulo que permite la interacción.
        this.cajaContinuarPartida.setInteractive();
        this.cajaContinuarPartida.setDepth(1);

        // Opción OPCIONES.
        this.textoOpciones = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2, 'kubasta', 'OPCIONES', 40).setOrigin(0.5);
        this.textoOpciones.setTint(0xDFE5E1);
        this.textoOpciones.setDepth(2);

        this.cajaOpciones = this.add.rectangle(this.anchoCamara/2, this.textoOpciones.y, this.textoContinuarPartida.width + 144, 76, 0x0F2025);
        this.cajaOpciones.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaOpciones.setOrigin(0.5);
        //Rectángulo que permite la interacción.
        this.cajaOpciones.setInteractive();
        this.cajaOpciones.setDepth(1);

        // Opción VOLVER AL TÍTULO.
        this.textoVolverAlTitulo = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 + 86, 'kubasta', 'VOLVER AL TITULO', 40).setOrigin(0.5);
        this.textoVolverAlTitulo.setTint(0xDFE5E1);
        this.textoVolverAlTitulo.setDepth(2);

        this.cajaVolverAlTitulo = this.add.rectangle(this.anchoCamara/2, this.textoVolverAlTitulo.y, this.textoContinuarPartida.width + 144, 76, 0x0F2025);
        this.cajaVolverAlTitulo.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaVolverAlTitulo.setOrigin(0.5);
        //Rectángulo que permite la interacción.
        this.cajaVolverAlTitulo.setInteractive();
        this.cajaVolverAlTitulo.setDepth(1);

        // Opción SI
        this.textoSi = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 43, 'kubasta', 'SI', 40).setOrigin(0.5);
        this.textoSi.setTint(0xDFE5E1);
        this.textoSi.setDepth(2);
        this.textoSi.setVisible(false);

        this.cajaSi = this.add.rectangle(this.anchoCamara/2, this.textoSi.y, this.textoSi.width + 144, 76, 0x0F2025);
        this.cajaSi.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaSi.setOrigin(0.5);
        //Rectángulo que permite la interacción.
        this.cajaSi.setInteractive();
        this.cajaSi.setDepth(1);
        this.cajaSi.setVisible(false);

        // Opción NO
        this.textoNo = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 + 43, 'kubasta', 'NO', 40).setOrigin(0.5);
        this.textoNo.setTint(0xDFE5E1);
        this.textoNo.setDepth(2);
        this.textoNo.setVisible(false);

        this.cajaNo = this.add.rectangle(this.anchoCamara/2, this.textoNo.y, this.textoNo.width + 144, 76, 0x0F2025);
        this.cajaNo.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaNo.setOrigin(0.5);
        //Rectángulo que permite la interacción.
        this.cajaNo.setInteractive();
        this.cajaNo.setDepth(1);
        this.cajaNo.setVisible(false);

        // Línea HOVER.
        this.lineaHover = this.add.rectangle(this.anchoCamara/2 - 2, this.textoContinuarPartida.y + 22, this.textoContinuarPartida.width - 5, 2, 0xDFE5E1);
        this.lineaHover.setDepth(3);
        this.lineaHover.setOrigin(0.5);
    }

    update (time, delta)
    {
        if (!this.desactivarOpcionesPausa) {
            //Subir.
            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.up) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.w)) {
                this.opcionSeleccionada -= 1;
                this.sound.play('sonidoOpcionHover', {
                    volume: 0.8,
                });
            }
            
            //Bajar.
            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.down) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.s)) {
                this.opcionSeleccionada += 1;
                this.sound.play('sonidoOpcionHover', {
                    volume: 0.8,
                });
            }
            
            //Saltar a la última opción.
            if (this.opcionSeleccionada < 0) {
                this.opcionSeleccionada = 2;
            }
            
            //Saltar a la primera opción.
            if (this.opcionSeleccionada > 2) {
                this.opcionSeleccionada = 0;
            }
            
            //Cambiar posición de la línea de Hover.
            if (this.opcionSeleccionada == 0) {
                this.lineaHover.x = this.anchoCamara/2 - 2;
                this.lineaHover.y = this.textoContinuarPartida.y + 22;
                this.lineaHover.width = this.textoContinuarPartida.width - 5;
            } else if (this.opcionSeleccionada == 1) {
                this.lineaHover.x = this.anchoCamara/2 + 107;
                this.lineaHover.y = this.textoContinuarPartida.y + 108;
                this.lineaHover.width = this.textoOpciones.width - 4;
            } else if (this.opcionSeleccionada == 2) {
                this.lineaHover.x = this.anchoCamara/2 + 10;
                this.lineaHover.y = this.textoContinuarPartida.y + 194;
                this.lineaHover.width = this.textoVolverAlTitulo.width - 5;
            }
            
            //El jugador presiona 'Z' o 'ENTER'. Dependiendo de la opción seleccionada, se cambia a una determinada escena.
            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.enter) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.z)) {
                this.sound.play('sonidoOpcionSeleccionar', {
                    volume: 0.8,
                });
                        
                if (this.opcionSeleccionada == 0) {
                    var escenaJuego = this.scene.get('Game'); // **

                    if (escenaJuego.musicaAmbienteAleatoria) {
                        escenaJuego.musicaAmbienteAleatoria.setVolume(0.9);
                    }

                    this.scene.resume('Game');
                    this.scene.stop();
                } else if (this.opcionSeleccionada == 1) {
                    //
                } else if (this.opcionSeleccionada == 2) {
                    this.textoJuegoPausado.setVisible(false);
                    this.textoContinuarPartida.setVisible(false);
                    this.cajaContinuarPartida.setVisible(false);
                    this.textoOpciones.setVisible(false);
                    this.cajaOpciones.setVisible(false);
                    this.textoVolverAlTitulo.setVisible(false);
                    this.cajaVolverAlTitulo.setVisible(false);

                    this.textoConfirmarVolverTitulo01.setVisible(true);
                    this.textoConfirmarVolverTitulo02.setVisible(true);
                    this.textoSi.setVisible(true);
                    this.cajaSi.setVisible(true);
                    this.textoNo.setVisible(true);
                    this.cajaNo.setVisible(true);
                    this.opcionSalirSeleccionada = 0;
                    this.desactivarOpcionesPausa = true;
                }
            }

            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.esc)) {
                var escenaJuego = this.scene.get('Game');

                this.sound.play('sonidoOpcionCancelar', {
                    volume: 0.8,
                });

                if (escenaJuego.musicaAmbienteAleatoria) {
                    escenaJuego.musicaAmbienteAleatoria.setVolume(0.9);
                }

                this.scene.resume('Game');
                this.scene.stop();
            }
        } else {
            //Subir.
            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.up) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.w)) {
                this.opcionSalirSeleccionada -= 1;
                this.sound.play('sonidoOpcionHover', {
                    volume: 0.8,
                });
            }
            
            //Bajar.
            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.down) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.s)) {
                this.opcionSalirSeleccionada += 1;
                this.sound.play('sonidoOpcionHover', {
                    volume: 0.8,
                });
            }
            
            //Saltar a la última opción.
            if (this.opcionSalirSeleccionada < 0) {
                this.opcionSalirSeleccionada = 1;
            }
            
            //Saltar a la primera opción.
            if (this.opcionSalirSeleccionada > 1) {
                this.opcionSalirSeleccionada = 0;
            }
            
            //Cambiar posición de la línea de Hover.
            if (this.opcionSalirSeleccionada == 0) {
                this.lineaHover.x = this.anchoCamara/2 + 181;
                this.lineaHover.y = this.textoSi.y + 22;
                this.lineaHover.width = this.textoSi.width - 5;
            } else if (this.opcionSalirSeleccionada == 1) {
                this.lineaHover.x = this.anchoCamara/2 + 181;
                this.lineaHover.y = this.textoNo.y + 22;
                this.lineaHover.width = this.textoNo.width - 4;
            }
            
            //El jugador presiona 'Z' o 'ENTER'. Dependiendo de la opción seleccionada, se cambia a una determinada escena.
            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.enter) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.z)) {
                this.sound.play('sonidoOpcionSeleccionar', {
                    volume: 0.8,
                });
                        
                if (this.opcionSalirSeleccionada == 0) {
                    var escenaJuego = this.scene.get('Game'); // **

                    //Efecto Fade Out de transición y música.
                    this.tweens.add({
                        targets: escenaJuego.musicaAmbienteAleatoria,
                        volume: 0,
                        duration: 1000
                    });
                    
                    this.cameras.main.fadeOut(1000, 0, 0, 0);
                    this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, (cam, effect) => {
                        this.scene.stop('Game');
                        this.scene.stop('InterfazDeUsuario');
                        this.time.delayedCall(2000, () => {
                            this.scene.stop('InterfazDeUsuario');
                            this.scene.start('PantallaTitulo');
                        });
                    });
                } else if (this.opcionSalirSeleccionada == 1) {
                    this.textoJuegoPausado.setVisible(true);
                    this.textoContinuarPartida.setVisible(true);
                    this.cajaContinuarPartida.setVisible(true);
                    this.textoOpciones.setVisible(true);
                    this.cajaOpciones.setVisible(true);
                    this.textoVolverAlTitulo.setVisible(true);
                    this.cajaVolverAlTitulo.setVisible(true);

                    this.textoConfirmarVolverTitulo01.setVisible(false);
                    this.textoConfirmarVolverTitulo02.setVisible(false);
                    this.textoSi.setVisible(false);
                    this.cajaSi.setVisible(false);
                    this.textoNo.setVisible(false);
                    this.cajaNo.setVisible(false);
                    this.opcionSalirSeleccionada = 0;
                    this.opcionSeleccionada = 2;
                    this.desactivarOpcionesPausa = false;
                }
            }

            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.esc)) {
                this.sound.play('sonidoOpcionCancelar', {
                    volume: 0.8,
                });

                this.textoJuegoPausado.setVisible(true);
                this.textoContinuarPartida.setVisible(true);
                this.cajaContinuarPartida.setVisible(true);
                this.textoOpciones.setVisible(true);
                this.cajaOpciones.setVisible(true);
                this.textoVolverAlTitulo.setVisible(true);
                this.cajaVolverAlTitulo.setVisible(true);

                this.textoConfirmarVolverTitulo01.setVisible(false);
                this.textoConfirmarVolverTitulo02.setVisible(false);
                this.textoSi.setVisible(false);
                this.cajaSi.setVisible(false);
                this.textoNo.setVisible(false);
                this.cajaNo.setVisible(false);
                this.opcionSalirSeleccionada = 0;
                this.opcionSeleccionada = 2;
                this.desactivarOpcionesPausa = false;
            }
        }
    }
}