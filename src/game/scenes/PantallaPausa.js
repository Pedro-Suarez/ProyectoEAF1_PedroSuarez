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
        //
    }

    init(data) {
        this.escenaActual = data.escenaActual;
        this.escenaNivel = data.escenaNivel;
    }

    create ()
    {
        this.anchoCamara = this.cameras.main.width;
        this.altoCamara = this.cameras.main.height;

        this.opcionSeleccionada = 0;
        this.opcionSalirSeleccionada = 0;
        this.efectoFadeInEnCurso = false;
        
        // Detección de ciertas teclas del teclado.
        this.teclasTeclado = this.input.keyboard.createCursorKeys();
        this.teclasTeclado.w = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
        this.teclasTeclado.s = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.teclasTeclado.e = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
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

        // Título ESTÁS SEGURO DE QUERER VOLVER A LA PANTALLA DE TITULO?
        this.textoConfirmarVolverTitulo01 = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 191, 'kubasta', 'ESTAS SEGURO DE QUERER VOLVER', 48).setOrigin(0.5);
        this.textoConfirmarVolverTitulo01.setTint(0x1FC037);
        this.textoConfirmarVolverTitulo01.setDepth(4);
        this.textoConfirmarVolverTitulo01.alpha = 0;

        this.textoConfirmarVolverTitulo02 = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 125, 'kubasta', 'A LA PANTALLA DE TITULO?', 48).setOrigin(0.5);
        this.textoConfirmarVolverTitulo02.setTint(0x1FC037);
        this.textoConfirmarVolverTitulo02.setDepth(4);
        this.textoConfirmarVolverTitulo02.alpha = 0;
        //

        // Un mensaje.
        this.textoMensajeAviso = this.add.bitmapText(this.anchoCamara/2, this.textoJuegoPausado.y + 136, 'kubasta', 'Perderás todo el progreso de este nivel.', 24).setOrigin(0.5);
        this.textoMensajeAviso.setTint(0xDF3F6F);
        this.textoMensajeAviso.setDepth(4);
        this.textoMensajeAviso.alpha = 0;
        //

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

        this.cajaContinuarPartida.on('pointerover', function(){
            if (this.cajaContinuarPartida.alpha == 0) return;

            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
            this.opcionSeleccionada = 0;
        }, this);

        this.cajaContinuarPartida.on('pointerdown', function(){
            if (this.cajaContinuarPartida.alpha == 0) return;

            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            this.opcionSeleccionada = 0;

            this.continuarNivel();
        }, this);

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

        this.cajaOpciones.on('pointerover', function(){
            if (this.cajaOpciones.alpha == 0) return;

            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
            this.opcionSeleccionada = 1;
        }, this);

        this.cajaOpciones.on('pointerdown', function(){
            if (this.cajaOpciones.alpha == 0) return;

            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            this.opcionSeleccionada = 1;

            this.accederPantallaOpciones();
        }, this);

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

        this.cajaVolverAlTitulo.on('pointerover', function(){
            if (this.cajaVolverAlTitulo.alpha == 0) return;

            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
            this.opcionSeleccionada = 2;
        }, this);

        this.cajaVolverAlTitulo.on('pointerdown', function(){
            if (this.cajaVolverAlTitulo.alpha == 0) return;

            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            this.opcionSeleccionada = 2;

            this.mostrarMenuSalir();
        }, this);

        // Opción SI
        this.textoSi = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 + 86, 'kubasta', 'SI', 40).setOrigin(0.5);
        this.textoSi.setTint(0xDFE5E1);
        this.textoSi.setDepth(2);
        this.textoSi.alpha = 0;

        this.cajaSi = this.add.rectangle(this.anchoCamara/2, this.textoSi.y, this.textoSi.width + 144, 76, 0x0F2025);
        this.cajaSi.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaSi.setOrigin(0.5);
        //Rectángulo que permite la interacción.
        this.cajaSi.setInteractive();
        this.cajaSi.setDepth(1);
        this.cajaSi.alpha = 0;

        this.cajaSi.on('pointerover', function(){
            if (this.cajaSi.alpha == 0) return;

            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
            this.opcionSalirSeleccionada = 0;
        }, this);

        this.cajaSi.on('pointerdown', function(){
            if (this.cajaSi.alpha == 0) return;

            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            this.opcionSalirSeleccionada = 0;

            this.volverPantallaTitulo();
        }, this);

        // Opción NO
        this.textoNo = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 + 172, 'kubasta', 'NO', 40).setOrigin(0.5);
        this.textoNo.setTint(0xDFE5E1);
        this.textoNo.setDepth(2);
        this.textoNo.alpha = 0;

        this.cajaNo = this.add.rectangle(this.anchoCamara/2, this.textoNo.y, this.textoNo.width + 144, 76, 0x0F2025);
        this.cajaNo.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaNo.setOrigin(0.5);
        //Rectángulo que permite la interacción.
        this.cajaNo.setInteractive();
        this.cajaNo.setDepth(1);
        this.cajaNo.alpha = 0;

        this.cajaNo.on('pointerover', function(){
            if (this.cajaNo.alpha == 0) return;

            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
            this.opcionSalirSeleccionada = 1;
        }, this);

        this.cajaNo.on('pointerdown', function(){
            if (this.cajaNo.alpha == 0) return;

            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            this.opcionSalirSeleccionada = 1;

            this.esconderMenuSalir();
        }, this);

        // Línea HOVER.
        this.lineaHover = this.add.rectangle(this.anchoCamara/2 - 2, this.textoContinuarPartida.y + 22, this.textoContinuarPartida.width - 5, 2, 0xDFE5E1);
        this.lineaHover.setDepth(3);
        this.lineaHover.setOrigin(0.5);
    }

    mostrarMenuSalir() {
        this.textoJuegoPausado.alpha = 0;
        this.textoContinuarPartida.alpha = 0;
        this.cajaContinuarPartida.alpha = 0;
        this.textoOpciones.alpha = 0;
        this.cajaOpciones.alpha = 0;
        this.textoVolverAlTitulo.alpha = 0;
        this.cajaVolverAlTitulo.alpha = 0;

        this.textoConfirmarVolverTitulo01.alpha = 1;
        this.textoConfirmarVolverTitulo02.alpha = 1;
        this.textoMensajeAviso.alpha = 1;
        this.textoSi.alpha = 1;
        this.cajaSi.alpha = 1;
        this.textoNo.alpha = 1;
        this.cajaNo.alpha = 1;
        this.opcionSalirSeleccionada = 0;
        this.desactivarOpcionesPausa = true;
    }

    esconderMenuSalir() {
        this.textoJuegoPausado.alpha = 1;
        this.textoContinuarPartida.alpha = 1;
        this.cajaContinuarPartida.alpha = 1;
        this.textoOpciones.alpha = 1;
        this.cajaOpciones.alpha = 1;
        this.textoVolverAlTitulo.alpha = 1;
        this.cajaVolverAlTitulo.alpha = 1;

        this.textoConfirmarVolverTitulo01.alpha = 0;
        this.textoConfirmarVolverTitulo02.alpha = 0;
        this.textoMensajeAviso.alpha = 0;
        this.textoSi.alpha = 0;
        this.cajaSi.alpha = 0;
        this.textoNo.alpha = 0;
        this.cajaNo.alpha = 0;
        this.opcionSalirSeleccionada = 0;
        this.opcionSeleccionada = 2;
        this.desactivarOpcionesPausa = false;
    }

    continuarNivel() {
        var escenaJuego = this.scene.get(this.escenaActual); // **

        if (escenaJuego.musicaAmbienteAleatoria) {
            escenaJuego.musicaAmbienteAleatoria.setVolume(0.9);
        }

        this.scene.resume(this.escenaActual);
        this.scene.stop();
    }

    accederPantallaOpciones() {
        this.scene.pause();
        this.scene.launch('PantallaOpciones', { escenaActual: 'PantallaPausa', enEscenaJuego: true, cualEscenaJuego: this.escenaActual });
        this.scene.bringToTop('PantallaOpciones');
    }

    volverPantallaTitulo() {
        var escenaJuego = this.scene.get(this.escenaActual); // **

        //Efecto Fade Out de transición y música.
        this.tweens.add({
            targets: escenaJuego.musicaAmbienteAleatoria,
            volume: 0,
            duration: 1000
        });
        
        this.cameras.main.fadeOut(1000, 0, 0, 0);
        this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, (cam, effect) => {
            this.registry.remove(['monedas', 'puntaje', 'balas', 'controlVida', 'controlStamina']);
            this.scene.stop(this.escenaActual);
            this.scene.stop('InterfazDeUsuario');
            this.time.delayedCall(2000, () => {
                this.scene.start('PantallaTitulo');
            });
        });
    }

    update (time, delta)
    {
        if (!this.scene.isActive() || !this.lineaHover) return;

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
            
            //El jugador presiona 'Z' o 'E'. Dependiendo de la opción seleccionada, se cambia a una determinada escena.
            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.e) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.z)) {
                if (this.efectoFadeInEnCurso) return;

                this.sound.play('sonidoOpcionSeleccionar', {
                    volume: 0.8,
                });
                        
                if (this.opcionSeleccionada == 0) {
                    this.continuarNivel();
                } else if (this.opcionSeleccionada == 1) {
                    this.accederPantallaOpciones();
                } else if (this.opcionSeleccionada == 2) {
                    this.mostrarMenuSalir();
                }
            }

            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.esc)) {
                if (this.efectoFadeInEnCurso) return;

                this.sound.play('sonidoOpcionCancelar', {
                    volume: 0.8,
                });

                this.continuarNivel();
            }
        } else {
            //Subir.
            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.up) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.w)) {
                if (this.efectoFadeInEnCurso) return;
                
                this.opcionSalirSeleccionada -= 1;
                this.sound.play('sonidoOpcionHover', {
                    volume: 0.8,
                });
            }
            
            //Bajar.
            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.down) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.s)) {
                if (this.efectoFadeInEnCurso) return;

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
            
            //El jugador presiona 'Z' o 'E'. Dependiendo de la opción seleccionada, se cambia a una determinada escena.
            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.e) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.z)) {
                if (this.efectoFadeInEnCurso) return;

                this.efectoFadeInEnCurso = true;

                this.sound.play('sonidoOpcionSeleccionar', {
                    volume: 0.8,
                });
                        
                if (this.opcionSalirSeleccionada == 0) {
                    this.volverPantallaTitulo();
                } else if (this.opcionSalirSeleccionada == 1) {
                    this.esconderMenuSalir();
                }
            }

            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.esc)) {
                if (this.efectoFadeInEnCurso) return;

                this.sound.play('sonidoOpcionCancelar', {
                    volume: 0.8,
                });

                this.esconderMenuSalir();
            }
        }
    }
}