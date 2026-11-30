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
        //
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
        this.partidaComenzada = false;

        //Detección de ciertas teclas del teclado.
        this.teclasTeclado = this.input.keyboard.createCursorKeys();
        this.teclasTeclado.w = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
        this.teclasTeclado.s = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.teclasTeclado.e = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
        this.teclasTeclado.z = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Z);

        var cajaNuevaPartida = this.add.graphics();
        var cajaComoJugar = this.add.graphics();
        var cajaOpciones = this.add.graphics();
        var cajaCreditos = this.add.graphics();

        //Opción NUEVA PARTIDA.
        var textoNuevaPartida = this.add.bitmapText(640, 362, 'kubasta', 'NUEVA PARTIDA', 40).setOrigin(0.5);
        textoNuevaPartida.setTint(0xDFE5E1);
        cajaNuevaPartida.fillStyle(0x0F2025, 1);
        cajaNuevaPartida.fillRect(427, textoNuevaPartida.y - textoNuevaPartida.height/2, 425, 76);
        cajaNuevaPartida.lineStyle(2, 0x717B6A, 1);
        cajaNuevaPartida.strokeRect(427, textoNuevaPartida.y - textoNuevaPartida.height/2, 425, 76);
        //Rectángulo que permite la interacción.
        cajaNuevaPartida.setInteractive(new Phaser.Geom.Rectangle(427, textoNuevaPartida.y - textoNuevaPartida.height/2, 425, 76), Phaser.Geom.Rectangle.Contains);

        //Opción COMO JUGAR.
        var textoComoJugar = this.add.bitmapText(640, 448, 'kubasta', 'COMO JUGAR', 40).setOrigin(0.5);
        textoComoJugar.setTint(0xDFE5E1);
        cajaComoJugar.fillStyle(0x0F2025, 1);
        cajaComoJugar.fillRect(427, textoComoJugar.y - textoComoJugar.height/2, 425, 76);
        cajaComoJugar.lineStyle(2, 0x717B6A, 1);
        cajaComoJugar.strokeRect(427, textoComoJugar.y - textoComoJugar.height/2, 425, 76);
        //Rectángulo que permite la interacción.
        cajaComoJugar.setInteractive(new Phaser.Geom.Rectangle(427, textoComoJugar.y - textoComoJugar.height/2, 425, 76), Phaser.Geom.Rectangle.Contains);

        //Opción OPCIONES.
        var textoOpciones = this.add.bitmapText(640, 534, 'kubasta', 'OPCIONES', 40).setOrigin(0.5);
        textoOpciones.setTint(0xDFE5E1);
        cajaOpciones.fillStyle(0x0F2025, 1);
        cajaOpciones.fillRect(427, textoOpciones.y - textoOpciones.height/2, 425, 76);
        cajaOpciones.lineStyle(2, 0x717B6A, 1);
        cajaOpciones.strokeRect(427, textoOpciones.y - textoOpciones.height/2, 425, 76);
        //Rectángulo que permite la interacción.
        cajaOpciones.setInteractive(new Phaser.Geom.Rectangle(427, textoOpciones.y - textoOpciones.height/2, 425, 76), Phaser.Geom.Rectangle.Contains);

        //Opción CRÉDITOS.
        var textoCreditos = this.add.bitmapText(640, 620, 'kubasta', 'CREDITOS', 40).setOrigin(0.5);
        textoCreditos.setTint(0xDFE5E1);
        cajaCreditos.fillStyle(0x0F2025, 1);
        cajaCreditos.fillRect(427, textoCreditos.y - textoCreditos.height/2, 425, 76);
        cajaCreditos.lineStyle(2, 0x717B6A, 1);
        cajaCreditos.strokeRect(427, textoCreditos.y - textoCreditos.height/2, 425, 76);
        //Rectángulo que permite la interacción.
        cajaCreditos.setInteractive(new Phaser.Geom.Rectangle(427, textoCreditos.y - textoCreditos.height/2, 425, 76), Phaser.Geom.Rectangle.Contains);

        var textoVersion = this.add.bitmapText(1194, 700, 'kubasta', 'VERSION DEMO', 20).setOrigin(0.5);
        textoVersion.alpha = 0.7;
        textoVersion.setTint(0xDFE5E1);

        this.lineaHover = this.add.line(158, 46, 480, 337, 795, 337, 0xDFE5E1);
        this.lineaHover.setLineWidth(2);
        this.lineaHover.setVisible(true);

        //// INTERACCIÓN DE OPCIONES CON EL MOUSE
        // POINTEROVER
        cajaNuevaPartida.on('pointerover', function(){
            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
            this.opcionSeleccionada = 0;
        }, this);
        
        cajaComoJugar.on('pointerover', function(){
            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
            this.opcionSeleccionada = 1;
        }, this);

        cajaOpciones.on('pointerover', function(){
            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
            this.opcionSeleccionada = 2;
        }, this);

        cajaCreditos.on('pointerover', function(){
            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
            this.opcionSeleccionada = 3;
        }, this);
        //

        // POINTERDOWN
        cajaNuevaPartida.on('pointerdown', function(){
            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            this.accederPantallaJuego();
        }, this);
        
        cajaComoJugar.on('pointerdown', function(){
            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            this.accederPantallaComoJugar();
        }, this);

        cajaOpciones.on('pointerdown', function(){
            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            this.accederPantallaOpciones();
        }, this);

        cajaCreditos.on('pointerdown', function(){
            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            this.accederPantallaCreditos();
        }, this);
        //
        ////
    }

    accederPantallaJuego() {
        this.partidaComenzada = true; // El jugador ha interactuado con la opción "NUEVA PARTIDA".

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
                this.scene.launch('PantallaIntroduccion');
            });
        });
    }

    accederPantallaComoJugar() {
        this.scene.pause();
        this.scene.launch('PantallaComoJugar', { escenaActual: 'PantallaTitulo' }); // Se pasa a la pantalla de pausa la información que especifica en qué escena se encuentra el jugador en ese mismo momento (en este caso, 'Game2').
    }

    accederPantallaOpciones() {
        this.scene.pause();
        this.scene.launch('PantallaOpciones', { escenaActual: 'PantallaTitulo', enEscenaJuego: false, cualEscenaJuego: 'PantallaTitulo' }); // Se pasa a la pantalla de opciones la información que especifica en qué escena se encuentra el jugador en ese mismo momento (en este caso, 'Game2').
    }

    accederPantallaCreditos() {
        this.scene.pause();
        this.scene.launch('PantallaCreditos', { escenaActual: 'PantallaTitulo' }); // Se pasa a la pantalla de pausa la información que especifica en qué escena se encuentra el jugador en ese mismo momento (en este caso, 'Game2').
    }

    update (time, delta)
    {
        //Subir.
        if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.up) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.w)) {
            if (this.partidaComenzada) return; // Si el jugador ya interactuó con la opción "NUEVA PARTIDA", cualquier otra interacción por parte de este mismo se ignorará.

            this.opcionSeleccionada -= 1;
            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
        }

        //Bajar.
        if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.down) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.s)) {
            if (this.partidaComenzada) return; // Si el jugador ya interactuó con la opción "NUEVA PARTIDA", cualquier otra interacción por parte de este mismo se ignorará.

            this.opcionSeleccionada += 1;
            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
        }

        //Saltar a la última opción.
        if (this.opcionSeleccionada < 0) {
            this.opcionSeleccionada = 3;
        }

        //Saltar a la primera opción.
        if (this.opcionSeleccionada > 3) {
            this.opcionSeleccionada = 0;
        }

        //Cambiar posición de la línea de Hover.
        if (this.opcionSeleccionada == 0) {
            this.lineaHover.setTo(480, 337, 795, 337);
        } else if (this.opcionSeleccionada == 1) {
            this.lineaHover.setTo(518, 423, 758, 423);
        } else if (this.opcionSeleccionada == 2) {
            this.lineaHover.setTo(541, 508, 733, 508);
        } else if (this.opcionSeleccionada == 3) {
            this.lineaHover.setTo(541, 595, 733, 595);
        }

        //El jugador presiona 'Z' o 'ENTER'. Dependiendo de la opción seleccionada, se cambia a una determinada escena.
        if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.e) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.z)) {
            if (this.partidaComenzada) return; // Si el jugador ya interactuó con la opción "NUEVA PARTIDA", cualquier otra interacción por parte de este mismo se ignorará.

            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            
            if (this.opcionSeleccionada == 0) {
                this.accederPantallaJuego();
            } else if (this.opcionSeleccionada == 1) {
                this.accederPantallaComoJugar();
            } else if (this.opcionSeleccionada == 2) {
                this.accederPantallaOpciones();
            } else if (this.opcionSeleccionada == 3) {
                this.accederPantallaCreditos();
            }
        }
    }
}