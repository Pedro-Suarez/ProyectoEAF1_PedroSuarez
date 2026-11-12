import { Scene } from 'phaser';

import * as Phaser from 'phaser';

export class PantallaTitulo extends Scene
{
    constructor ()
    {
        super('PantallaTitulo');
    }

    preload ()
    {
        this.load.setPath('assets');

        this.load.bitmapFont('kubasta', 'videojuego/fonts/Kubasta.png', 'videojuego/fonts/Kubasta.xml');
        this.load.image('icono', 'videojuego/sprites/IconoDefinitivoTransparente.png');

        // Cargar música.
        this.load.audio('musicaPantallaTitulo', 'videojuego/music/mus_pantallaTitulo.wav');

        // Cargar efectos de sonido.
        this.load.audio('sonidoOpcionHover', 'videojuego/sounds/ui/ui_opcionHover.mp3');
        this.load.audio('sonidoOpcionSeleccionar', 'videojuego/sounds/ui/ui_opcionSeleccionar.mp3');
        this.load.audio('sonidoOpcionCancelar', 'videojuego/sounds/ui/ui_opcionCancelar.mp3');
    }

    create ()
    {
        // Música.
        this.musicaPantallaTitulo = this.sound.add('musicaPantallaTitulo');

        this.musicaPantallaTitulo.setVolume(0);
        this.musicaPantallaTitulo.setLoop(true);
        this.musicaPantallaTitulo.play(); // Reproducir música de la pantalla de título.

        // Efectos de sonido.
        this.sonidoOpcionHover = this.sound.add('sonidoOpcionHover');
        this.sonidoOpcionSeleccionar = this.sound.add('sonidoOpcionSeleccionar');
        this.sonidoOpcionCancelar = this.sound.add('sonidoOpcionCancelar');

        //Efecto Fade In de la música.
        this.tweens.add({
            targets: this.musicaPantallaTitulo,
            volume: 0.9,
            duration: 2000
        });

        //Cambiar el color del fondo a #001512.
        this.cameras.main.setBackgroundColor('#001512');
        //Efecto Fade In.
        this.cameras.main.fadeIn(1000, 0, 0, 0);

        //Ícono del juego.
        this.add.image(640, 160, 'icono');

        this.opcionSeleccionada = 0;

        //Detección de ciertas teclas del teclado.
        this.teclasTeclado = this.input.keyboard.createCursorKeys();
        this.teclasTeclado.w = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
        this.teclasTeclado.s = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.teclasTeclado.enter = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER);
        this.teclasTeclado.z = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Z);

        var cajaNuevaPartida = this.add.graphics();
        var cajaContinuar = this.add.graphics();
        var cajaComoJugar = this.add.graphics();
        var cajaOpciones = this.add.graphics();
        var cajaCreditos = this.add.graphics();

        //Opción NUEVA PARTIDA.
        var textoNuevaPartida = this.add.bitmapText(640, 302, 'kubasta', 'NUEVA PARTIDA', 40).setOrigin(0.5);
        textoNuevaPartida.setTint(0xDFE5E1);
        cajaNuevaPartida.fillStyle(0x0F2025, 1);
        cajaNuevaPartida.fillRect(427, textoNuevaPartida.y - textoNuevaPartida.height/2, 425, 76);
        cajaNuevaPartida.lineStyle(2, 0x717B6A, 1);
        cajaNuevaPartida.strokeRect(427, textoNuevaPartida.y - textoNuevaPartida.height/2, 425, 76);
        //Rectángulo que permite la interacción.
        cajaNuevaPartida.setInteractive(new Phaser.Geom.Rectangle(427, textoNuevaPartida.y - textoNuevaPartida.height/2, 425, 76), Phaser.Geom.Rectangle.Contains);

        //Opción CONTINUAR.
        var textoContinuar = this.add.bitmapText(640, 388, 'kubasta', 'CONTINUAR', 40).setOrigin(0.5);
        textoContinuar.setTint(0xDFE5E1);
        cajaContinuar.fillStyle(0x0F2025, 1);
        cajaContinuar.fillRect(427, textoContinuar.y - textoContinuar.height/2, 425, 76);
        cajaContinuar.lineStyle(2, 0x717B6A, 1);
        cajaContinuar.strokeRect(427, textoContinuar.y - textoContinuar.height/2, 425, 76);
        //Rectángulo que permite la interacción.
        cajaContinuar.setInteractive(new Phaser.Geom.Rectangle(427, textoContinuar.y - textoContinuar.height/2, 425, 76), Phaser.Geom.Rectangle.Contains);

        //Opción COMO JUGAR.
        var textoComoJugar = this.add.bitmapText(640, 474, 'kubasta', 'COMO JUGAR', 40).setOrigin(0.5);
        textoComoJugar.setTint(0xDFE5E1);
        cajaComoJugar.fillStyle(0x0F2025, 1);
        cajaComoJugar.fillRect(427, textoComoJugar.y - textoComoJugar.height/2, 425, 76);
        cajaComoJugar.lineStyle(2, 0x717B6A, 1);
        cajaComoJugar.strokeRect(427, textoComoJugar.y - textoComoJugar.height/2, 425, 76);
        //Rectángulo que permite la interacción.
        cajaComoJugar.setInteractive(new Phaser.Geom.Rectangle(427, textoComoJugar.y - textoComoJugar.height/2, 425, 76), Phaser.Geom.Rectangle.Contains);

        //Opción OPCIONES.
        var textoOpciones = this.add.bitmapText(640, 560, 'kubasta', 'OPCIONES', 40).setOrigin(0.5);
        textoOpciones.setTint(0xDFE5E1);
        cajaOpciones.fillStyle(0x0F2025, 1);
        cajaOpciones.fillRect(427, textoOpciones.y - textoOpciones.height/2, 425, 76);
        cajaOpciones.lineStyle(2, 0x717B6A, 1);
        cajaOpciones.strokeRect(427, textoOpciones.y - textoOpciones.height/2, 425, 76);
        //Rectángulo que permite la interacción.
        cajaOpciones.setInteractive(new Phaser.Geom.Rectangle(427, textoOpciones.y - textoOpciones.height/2, 425, 76), Phaser.Geom.Rectangle.Contains);

        //Opción CRÉDITOS.
        var textoCreditos = this.add.bitmapText(640, 646, 'kubasta', 'CREDITOS', 40).setOrigin(0.5);
        textoCreditos.setTint(0xDFE5E1);
        cajaCreditos.fillStyle(0x0F2025, 1);
        cajaCreditos.fillRect(427, textoCreditos.y - textoCreditos.height/2, 425, 76);
        cajaCreditos.lineStyle(2, 0x717B6A, 1);
        cajaCreditos.strokeRect(427, textoCreditos.y - textoCreditos.height/2, 425, 76);
        //Rectángulo que permite la interacción.
        cajaCreditos.setInteractive(new Phaser.Geom.Rectangle(427, textoCreditos.y - textoCreditos.height/2, 425, 76), Phaser.Geom.Rectangle.Contains);

        this.lineaHover = this.add.line(158, -14, 480, 336, 795, 336, 0xDFE5E1);
        this.lineaHover.setLineWidth(2);
        this.lineaHover.setVisible(true);
    }

    update (time, delta)
    {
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
            this.opcionSeleccionada = 4;
        }

        //Saltar a la primera opción.
        if (this.opcionSeleccionada > 4) {
            this.opcionSeleccionada = 0;
        }

        //Cambiar posición de la línea de Hover.
        if (this.opcionSeleccionada == 0) {
            this.lineaHover.setTo(480, 337, 795, 337);
        } else if (this.opcionSeleccionada == 1) {
            this.lineaHover.setTo(530, 423, 747, 423);
        } else if (this.opcionSeleccionada == 2) {
            this.lineaHover.setTo(518, 508, 759, 508);
        } else if (this.opcionSeleccionada == 3) {
            this.lineaHover.setTo(541, 595, 733, 595);
        } else if (this.opcionSeleccionada == 4) {
            this.lineaHover.setTo(541, 682, 733, 682);
        }

        //El jugador presiona 'Z' o 'ENTER'. Dependiendo de la opción seleccionada, se cambia a una determinada escena.
        if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.enter) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.z)) {
            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            
            if (this.opcionSeleccionada == 0) {
                //Efecto Fade Out de transición y música.
                this.tweens.add({
                    targets: this.musicaPantallaTitulo,
                    volume: 0,
                    duration: 1000
                });

                this.cameras.main.fadeOut(1000, 0, 0, 0);
                this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, (cam, effect) => {
                    this.musicaPantallaTitulo.stop();
                    this.time.delayedCall(1000, () => {
                        this.scene.stop();
                        this.scene.start('Game');
                    });
                });
            } else if (this.opcionSeleccionada == 1) {
                //
            } else if (this.opcionSeleccionada == 2) {
                //
            } else if (this.opcionSeleccionada == 3) {
                //
            } else if (this.opcionSeleccionada == 4) {
                //
            }
        }
    }
}