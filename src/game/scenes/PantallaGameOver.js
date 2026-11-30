import { Scene } from 'phaser';

import * as Phaser from 'phaser';

export class PantallaGameOver extends Scene
{
    constructor ()
    {
        super('PantallaGameOver');

        this.puntaje = 0;
        this.cantidadMonedas = 0;
        this.cantidadRequeridaMonedas = 34;
        this.cantidadEnemigosDerrotados = 0;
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

        this.mensajesAleatorios = [
            'Haces esto por ellos, verdad?',
            'Siempre apuesta por el rojo.',
            'Eres como los demás, aunque intentes negarlo.',
            'No te cansas de morir, cierto?',
            'Cuál fue la última vez que sonreiste de forma genuina?',
            'Es esta la primera vez que lees este mensaje?',
            'Esta una pesadilla de la cual no vas a despertar.',
            'Viniste aquí por un único propósito. Lo puedo ver en tus ojos.'
        ];

        this.mensajeAleatorio = Phaser.Math.RND.pick(this.mensajesAleatorios); // Se escoge un valor aleatorio del array.

        this.fondoNegro = this.add.graphics();
        this.fondoNegro.fillStyle(0x001512, 1);
        this.fondoNegro.fillRect(0, 0, this.anchoCamara, this.altoCamara);

        // Título JUEGO PAUSADO.
        this.textoFinPartida = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 191, 'kubasta', 'FIN DE LA PARTIDA', 48).setOrigin(0.5);
        this.textoFinPartida.setTint(0x1FC037);
        this.textoFinPartida.setDepth(4);

        const monedasRecolectadas = this.registry.get('monedas') ?? 0;
        const puntosConseguidos = this.registry.get('puntaje') ?? 0;
        const enemigosDerrotados = this.registry.get('enemigosDerrotados') ?? 0;

        // Un mensaje.
        this.textoMensaje = this.add.bitmapText(this.anchoCamara/2, this.textoFinPartida.y + 56, 'kubasta', this.mensajeAleatorio, 24).setOrigin(0.5);
        this.textoMensaje.setTint(0xDF3F6F);
        this.textoMensaje.setDepth(4);
        this.textoMensaje.setVisible(true);

        //// ESTADÍSTICAS
        this.textoMonedasRecolectadas = this.add.bitmapText(this.textoMensaje.x, this.textoMensaje.y + 54, 'kubasta', 'MONEDAS RECOLECTADAS: x0/20', 20).setOrigin(0.5);
        this.textoMonedasRecolectadas.setTint(0xDFE5E1);
        this.textoMonedasRecolectadas.setDepth(4);
        this.textoMonedasRecolectadas.setVisible(true);

        this.textoPuntos = this.add.bitmapText(this.textoMonedasRecolectadas.x, this.textoMonedasRecolectadas.y + 40, 'kubasta', 'PUNTOS: 0', 20).setOrigin(0.5);
        this.textoPuntos.setTint(0xDFE5E1);
        this.textoPuntos.setDepth(4);
        this.textoPuntos.setVisible(true);

        this.textoEnemigosDerrotados = this.add.bitmapText(this.textoPuntos.x, this.textoPuntos.y + 40, 'kubasta', 'ENEMIGOS DERROTADOS: 0', 20).setOrigin(0.5);
        this.textoEnemigosDerrotados.setTint(0xDFE5E1);
        this.textoEnemigosDerrotados.setDepth(4);
        this.textoEnemigosDerrotados.setVisible(true);
        ////


        this.textoMonedasRecolectadas.setText('MONEDAS RECOLECTADAS: ' + 'x' + monedasRecolectadas + '/' + this.cantidadRequeridaMonedas);
        this.textoPuntos.setText('PUNTOS: ' + puntosConseguidos);
        this.textoEnemigosDerrotados.setText('ENEMIGOS DERROTADOS: ' + enemigosDerrotados);


        // Opción VOLVER A INTENTAR
        this.textoContinuarPartida = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 + 86, 'kubasta', 'VOLVER A INTENTAR', 40).setOrigin(0.5);
        this.textoContinuarPartida.setTint(0xDFE5E1);
        this.textoContinuarPartida.setDepth(2);

        this.cajaContinuarPartida = this.add.rectangle(this.anchoCamara/2, this.textoContinuarPartida.y, this.textoContinuarPartida.width + 144, 76, 0x0F2025);
        this.cajaContinuarPartida.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaContinuarPartida.setOrigin(0.5);
        //Rectángulo que permite la interacción.
        this.cajaContinuarPartida.setInteractive();
        this.cajaContinuarPartida.setDepth(1);

        // Opción VOLVER AL TÍTULO.
        this.textoVolverAlTitulo = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 + 172, 'kubasta', 'VOLVER AL TITULO', 40).setOrigin(0.5);
        this.textoVolverAlTitulo.setTint(0xDFE5E1);
        this.textoVolverAlTitulo.setDepth(2);

        this.cajaVolverAlTitulo = this.add.rectangle(this.anchoCamara/2, this.textoVolverAlTitulo.y, this.textoContinuarPartida.width + 144, 76, 0x0F2025);
        this.cajaVolverAlTitulo.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaVolverAlTitulo.setOrigin(0.5);
        //Rectángulo que permite la interacción.
        this.cajaVolverAlTitulo.setInteractive();
        this.cajaVolverAlTitulo.setDepth(1);

        // Título ESTÁS SEGURO DE QUERER VOLVER A LA PANTALLA DE TITULO?
        this.textoConfirmarVolverTitulo01 = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 191, 'kubasta', 'ESTAS SEGURO DE QUERER VOLVER', 48).setOrigin(0.5);
        this.textoConfirmarVolverTitulo01.setTint(0x1FC037);
        this.textoConfirmarVolverTitulo01.setDepth(4);
        this.textoConfirmarVolverTitulo01.setVisible(false);

        this.textoConfirmarVolverTitulo02 = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 125, 'kubasta', 'A LA PANTALLA DE TITULO?', 48).setOrigin(0.5);
        this.textoConfirmarVolverTitulo02.setTint(0x1FC037);
        this.textoConfirmarVolverTitulo02.setDepth(4);
        this.textoConfirmarVolverTitulo02.setVisible(false);
        //

        // Un mensaje.
        this.textoMensajeAviso = this.add.bitmapText(this.anchoCamara/2, this.textoFinPartida.y + 136, 'kubasta', 'Perderás todo el progreso de este nivel.', 24).setOrigin(0.5);
        this.textoMensajeAviso.setTint(0xDF3F6F);
        this.textoMensajeAviso.setDepth(4);
        this.textoMensajeAviso.setVisible(false);
        //

        // Opción SI
        this.textoSi = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 + 86, 'kubasta', 'SI', 40).setOrigin(0.5);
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
        this.textoNo = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 + 172, 'kubasta', 'NO', 40).setOrigin(0.5);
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

    nuevoIntentoNivel() {
        var escenaJuego = this.scene.get(this.escenaActual);

        this.efectoFadeInEnCurso = true;

        //Efecto Fade Out de transición y música.
        this.tweens.add({
            targets: escenaJuego.musicaPantallaGameOver,
            volume: 0,
            duration: 2500
        });
        
        this.cameras.main.fadeOut(1000, 0, 0, 0);
        this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, (cam, effect) => {
            this.registry.reset();
            this.time.delayedCall(1000, () => {
                this.scene.stop();
                this.scene.start(this.escenaActual);
            });
        });
    }

    mostrarMenuSalir() {
        this.textoFinPartida.setVisible(false);
        this.textoMensaje.setVisible(false);
        this.textoMonedasRecolectadas.setVisible(false);
        this.textoPuntos.setVisible(false);
        this.textoEnemigosDerrotados.setVisible(false);

        this.textoContinuarPartida.setVisible(false);
        this.cajaContinuarPartida.setVisible(false);
        this.textoVolverAlTitulo.setVisible(false);
        this.cajaVolverAlTitulo.setVisible(false);

        this.textoConfirmarVolverTitulo01.setVisible(true);
        this.textoConfirmarVolverTitulo02.setVisible(true);
        this.textoMensajeAviso.setVisible(true);
        this.textoSi.setVisible(true);
        this.cajaSi.setVisible(true);
        this.textoNo.setVisible(true);
        this.cajaNo.setVisible(true);
        this.opcionSalirSeleccionada = 0;
        desactivarOpcionesGameOver = true;
    }

    esconderMenuSalir() {
        this.textoFinPartida.setVisible(true);
        this.textoMensaje.setVisible(true);
        this.textoMonedasRecolectadas.setVisible(true);
        this.textoPuntos.setVisible(true);
        this.textoEnemigosDerrotados.setVisible(true);

        this.textoContinuarPartida.setVisible(true);
        this.cajaContinuarPartida.setVisible(true);
        this.textoVolverAlTitulo.setVisible(true);
        this.cajaVolverAlTitulo.setVisible(true);

        this.textoConfirmarVolverTitulo01.setVisible(false);
        this.textoConfirmarVolverTitulo02.setVisible(false);
        this.textoMensajeAviso.setVisible(false);
        this.textoSi.setVisible(false);
        this.cajaSi.setVisible(false);
        this.textoNo.setVisible(false);
        this.cajaNo.setVisible(false);
        this.opcionSalirSeleccionada = 0;
        this.opcionSeleccionada = 1;
        desactivarOpcionesGameOver = false;
    }

    volverPantallaTitulo() {
        var escenaNivel1 = this.scene.get('Nivel1');

        this.efectoFadeInEnCurso = true;

        //Efecto Fade Out de transición y música.
        this.tweens.add({
            targets: escenaNivel1.musicaPantallaGameOver,
            volume: 0,
            duration: 2500
        });
        
        this.cameras.main.fadeOut(2500, 0, 0, 0);
        this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, (cam, effect) => {
            this.registry.remove(['monedas', 'puntaje', 'balas', 'controlVida', 'controlStamina']);
            this.scene.stop('Nivel1');
            this.scene.stop('InterfazDeUsuario');
            this.time.delayedCall(2000, () => {
                this.scene.start('PantallaTitulo');
            });
        });
    }

    update (time, delta)
    {
        if (!this.desactivarOpcionesGameOver) {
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
                this.opcionSeleccionada = 1;
            }
            
            //Saltar a la primera opción.
            if (this.opcionSeleccionada > 1) {
                this.opcionSeleccionada = 0;
            }
            
            //Cambiar posición de la línea de Hover.
            if (this.opcionSeleccionada == 0) {
                this.lineaHover.x = this.anchoCamara/2 - 2;
                this.lineaHover.y = this.textoContinuarPartida.y + 22;
                this.lineaHover.width = this.textoContinuarPartida.width - 5;
            } else if (this.opcionSeleccionada == 1) {
                this.lineaHover.x = this.anchoCamara/2 + 10;
                this.lineaHover.y = this.textoContinuarPartida.y + 108;
                this.lineaHover.width = this.textoVolverAlTitulo.width - 5;
            }
            
            //El jugador presiona 'Z' o 'ENTER'. Dependiendo de la opción seleccionada, se cambia a una determinada escena.
            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.e) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.z)) {
                if (this.efectoFadeInEnCurso) return;

                this.sound.play('sonidoOpcionSeleccionar', {
                    volume: 0.8,
                });
                        
                if (this.opcionSeleccionada == 0) {
                    this.nuevoIntentoNivel();
                } else if (this.opcionSeleccionada == 1) {
                    this.mostrarMenuSalir();
                }
            }
        } else {
            if (this.efectoFadeInEnCurso) return;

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
            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.e) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.z)) {
                this.sound.play('sonidoOpcionSeleccionar', {
                    volume: 0.8,
                });
                        
                if (this.opcionSalirSeleccionada == 0) {
                    this.volverPantallaTitulo();
                } else if (this.opcionSalirSeleccionada == 1) {
                    this.ocultarMenuSalir();
                }
            }

            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.esc)) {
                this.sound.play('sonidoOpcionCancelar', {
                    volume: 0.8,
                });

                this.esconderMenuSalir();
            }
        }
    }
}