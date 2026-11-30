import { Scene } from 'phaser';

import * as Phaser from 'phaser';

export class PantallaOpciones extends Scene
{
    constructor ()
    {
        super('PantallaOpciones');
    }

    preload ()
    {
        //
    }

    init(data) {
        this.escenaActual = data.escenaActual;
        this.enEscenaJuego = data.enEscenaJuego;
        this.cualEscenaJuego = data.cualEscenaJuego;
    }

    create ()
    {
        // Efectos de sonido.
        this.sonidoOpcionHover = this.sound.add('sonidoOpcionHover');
        this.sonidoOpcionSeleccionar = this.sound.add('sonidoOpcionSeleccionar');
        this.sonidoOpcionCancelar = this.sound.add('sonidoOpcionCancelar');

        this.anchoCamara = this.cameras.main.width;
        this.altoCamara = this.cameras.main.height;

        this.opcionSeleccionada = 0;
        this.permitirMovimientoMenuOpciones = true;

        this.opcionVisualesSeleccionada = 0;
        this.permitirMovimientoMenuVisuales = false;
        this.valorTPEscogido = this.registry.get('valorTemblorPantalla') ?? true; // Importante para después.
        this.valorEEEscogido = this.registry.get('valorEfectosEspeciales') ?? true; // Importante para después.
        this.valorPSEscogido = this.registry.get('valorParticulasSangre') ?? true; // Importante para después.
        this.valorParSprEscogido = this.registry.get('valorParpadeoSprites') ?? true; // Importante para después.

        this.opcionAudioSeleccionada = 0;
        this.permitirMovimientoMenuAudio = false;
        this.valorAudioGeneralEscogido = this.registry.get('valorAudioGeneral') ?? 1; // Importante para después.
        this.valorSFXMusEscogido = this.registry.get('valorSonidoMusica') ?? true; // Importante para después.
        this.valorSFXProtaEscogido = this.registry.get('valorSonidoProtagonista') ?? true; // Importante para después.
        this.valorSFXEnemigosEscogido = this.registry.get('valorSonidoEnemigos') ?? true; // Importante para después.
        this.valorSFXArmaEscogido = this.registry.get('valorSonidoArma') ?? true; // Importante para después.

        this.opcionTrucosSeleccionada = 0;
        this.permitirMovimientoMenuTrucos = false;
        this.valorMunInfEscogido = this.registry.get('valorMunicionInfinita') ?? false; // Importante para después.
        this.valorStaInfEscogido = this.registry.get('valorStaminaInfinita') ?? false; // Importante para después.
        this.valorInvencibilidadEscogido = this.registry.get('valorInvencibilidad') ?? false; // Importante para después.

        this.opcionVolverSeleccionada = 0;

        this.seccionActual = 0;

        this.teclasTeclado = this.input.keyboard.createCursorKeys();
        this.teclasTeclado.w = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
        this.teclasTeclado.a = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.teclasTeclado.s = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.teclasTeclado.d = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
        this.teclasTeclado.z = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Z);
        this.teclasTeclado.e = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
        this.teclasTeclado.esc = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);

        this.fondoNegro = this.add.graphics();
        this.fondoNegro.fillStyle(0x001512, 1);
        this.fondoNegro.fillRect(0, 0, this.anchoCamara, this.altoCamara);
        this.fondoNegro.setDepth(-2);

        //// MENÚ OPCIONES
        this.textoTituloCreditos = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 145, 'kubasta', 'OPCIONES', 48).setOrigin(0.5);
        this.textoTituloCreditos.setTint(0x1FC037);
    
        this.cajaVisuales = this.add.graphics();
        this.cajaAudio = this.add.graphics();
        this.cajaTrucos = this.add.graphics();
        
        //// Opción VISUALES.
        this.textoVisuales = this.add.bitmapText(640, 362, 'kubasta', 'VISUALES', 40).setOrigin(0.5);
        this.textoVisuales.setTint(0xDFE5E1);
        this.cajaVisuales.fillStyle(0x0F2025, 1);
        this.cajaVisuales.fillRect(427, this.textoVisuales.y - this.textoVisuales.height/2, 425, 76);
        this.cajaVisuales.lineStyle(2, 0x717B6A, 1);
        this.cajaVisuales.strokeRect(427, this.textoVisuales.y - this.textoVisuales.height/2, 425, 76);
        //Rectángulo que permite la interacción.
        this.cajaVisuales.setInteractive(new Phaser.Geom.Rectangle(427, this.textoVisuales.y - this.textoVisuales.height/2, 425, 76), Phaser.Geom.Rectangle.Contains);

        this.cajaVisuales.on('pointerover', function(){
            if (this.cajaVisuales.alpha == 0) return;

            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
            this.opcionSeleccionada = 0;
            this.opcionVolverSeleccionada = 0;
        }, this);

        this.cajaVisuales.on('pointerdown', function(){
            if (this.cajaVisuales.alpha == 0) return;

            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            this.opcionSeleccionada = 0;

            this.ocultarMenuOpciones();
            this.mostrarMenuVisuales();
        }, this);
        
        /// OPCIONES VISUALES
        /// TEMBLOR DE PANTALLA
        this.textoTemblorPantalla = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 50, 'kubasta', 'Temblor de pantalla', 24).setOrigin(1, 0.5);
        this.textoTemblorPantalla.setTint(0xDFE5E1);
        this.textoTemblorPantalla.alpha = 0;

        // ACTIVAR/DESACTIVAR TEMBLOR DE PANTALLA
        this.textoOFFTP = this.add.bitmapText(this.textoTemblorPantalla.x + 128, this.textoTemblorPantalla.y, 'kubasta', 'OFF', 40).setOrigin(0.5);
        this.textoOFFTP.setTint(0xDFE5E1);
        this.textoOFFTP.setDepth(2);
        this.textoOFFTP.alpha = 0;

        this.cajaOFFTP = this.add.rectangle(this.textoOFFTP.x, this.textoOFFTP.y, this.textoOFFTP.width + 16, this.textoOFFTP.height - 16, 0x0F2025).setInteractive();
        this.cajaOFFTP.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaOFFTP.setOrigin(0.5);
        this.cajaOFFTP.setDepth(1);
        this.cajaOFFTP.alpha = 0;

        this.cajaOFFTP.on('pointerover', function(){
            if (this.cajaOFFTP.alpha == 0) return;

            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
            this.opcionVisualesSeleccionada = 0;
        }, this);

        this.cajaOFFTP.on('pointerdown', function(){
            if (this.cajaOFFTP.alpha == 0 || !this.valorTPEscogido) return;

            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            this.opcionVisualesSeleccionada = 0;

            this.cambiarValoresOpcionesVisuales();
        }, this);

        this.textoONTP = this.add.bitmapText(this.textoOFFTP.x + 112, this.textoOFFTP.y, 'kubasta', 'ON', 40).setOrigin(0.5);
        this.textoONTP.setDepth(2);
        this.textoONTP.setTint(0xDFE5E1);
        this.textoONTP.alpha = 0;

        this.cajaONTP = this.add.rectangle(this.textoONTP.x, this.textoONTP.y, this.textoOFFTP.width + 16, this.textoONTP.height - 16, 0x0F2025).setInteractive();
        this.cajaONTP.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaONTP.setOrigin(0.5);
        this.cajaONTP.setDepth(1);
        this.cajaONTP.alpha = 0;

        this.cajaONTP.on('pointerover', function(){
            if (this.cajaONTP.alpha == 0) return;

            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
            this.opcionVisualesSeleccionada = 0;
        }, this);

        this.cajaONTP.on('pointerdown', function(){
            if (this.cajaONTP.alpha == 0 || this.valorTPEscogido) return;

            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            this.opcionVisualesSeleccionada = 0;

            this.cambiarValoresOpcionesVisuales();
        }, this);
        //
        ///

        /// EFECTOS ESPECIALES
        this.textoEfectosEspeciales = this.add.bitmapText(this.anchoCamara/2, this.textoTemblorPantalla.y + 68, 'kubasta', 'Efectos especiales (VFX)', 24).setOrigin(1, 0.5);
        this.textoEfectosEspeciales.setTint(0xDFE5E1);
        this.textoEfectosEspeciales.alpha = 0;

        // ACTIVAR/DESACTIVAR EFECTOS ESPECIALES
        this.textoOFFEE = this.add.bitmapText(this.textoEfectosEspeciales.x + 128, this.textoEfectosEspeciales.y, 'kubasta', 'OFF', 40).setOrigin(0.5);
        this.textoOFFEE.setTint(0xDFE5E1);
        this.textoOFFEE.setDepth(2);
        this.textoOFFEE.alpha = 0;

        this.cajaOFFEE = this.add.rectangle(this.textoOFFEE.x, this.textoOFFEE.y, this.textoOFFEE.width + 16, this.textoOFFEE.height - 16, 0x0F2025).setInteractive();
        this.cajaOFFEE.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaOFFEE.setOrigin(0.5);
        this.cajaOFFEE.setDepth(1);
        this.cajaOFFEE.alpha = 0;

        this.cajaOFFEE.on('pointerover', function(){
            if (this.cajaOFFEE.alpha == 0) return;

            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
            this.opcionVisualesSeleccionada = 1;
        }, this);

        this.cajaOFFEE.on('pointerdown', function(){
            if (this.cajaOFFEE.alpha == 0 || !this.valorEEEscogido) return;

            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            this.opcionVisualesSeleccionada = 1;

            this.cambiarValoresOpcionesVisuales();
        }, this);

        this.textoONEE = this.add.bitmapText(this.textoOFFEE.x + 112, this.textoOFFEE.y, 'kubasta', 'ON', 40).setOrigin(0.5);
        this.textoONEE.setTint(0xDFE5E1);
        this.textoONEE.setDepth(2);
        this.textoONEE.alpha = 0;

        this.cajaONEE = this.add.rectangle(this.textoONEE.x, this.textoONEE.y, this.textoOFFEE.width + 16, this.textoONEE.height - 16, 0x0F2025).setInteractive();
        this.cajaONEE.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaONEE.setOrigin(0.5);
        this.cajaONEE.setDepth(1);
        this.cajaONEE.alpha = 0;
        
        this.cajaONEE.on('pointerover', function(){
            if (this.cajaONEE.alpha == 0) return;

            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
            this.opcionVisualesSeleccionada = 1;
        }, this);

        this.cajaONEE.on('pointerdown', function(){
            if (this.cajaONEE.alpha == 0 || this.valorEEEscogido) return;

            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            this.opcionVisualesSeleccionada = 1;

            this.cambiarValoresOpcionesVisuales();
        }, this);
        //
        ///

        /// PARTÍCULAS DE SANGRE
        this.textoParticulasSangre = this.add.bitmapText(this.anchoCamara/2, this.textoEfectosEspeciales.y + 68, 'kubasta', 'Partículas de sangre', 24).setOrigin(1, 0.5);
        this.textoParticulasSangre.setTint(0xDFE5E1);
        this.textoParticulasSangre.alpha = 0;

        // ACTIVAR/DESACTIVAR PARTÍCULAS DE SANGRE
        this.textoOFFPS = this.add.bitmapText(this.textoParticulasSangre.x + 128, this.textoParticulasSangre.y, 'kubasta', 'OFF', 40).setOrigin(0.5);
        this.textoOFFPS.setTint(0xDFE5E1);
        this.textoOFFPS.setDepth(2);
        this.textoOFFPS.alpha = 0;

        this.cajaOFFPS = this.add.rectangle(this.textoOFFPS.x, this.textoOFFPS.y, this.textoOFFPS.width + 16, this.textoOFFPS.height - 16, 0x0F2025).setInteractive();
        this.cajaOFFPS.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaOFFPS.setOrigin(0.5);
        this.cajaOFFPS.setDepth(1);
        this.cajaOFFPS.alpha = 0;

        this.cajaOFFPS.on('pointerover', function(){
            if (this.cajaOFFPS.alpha == 0) return;

            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });

            this.opcionVisualesSeleccionada = 2;
        }, this);

        this.cajaOFFPS.on('pointerdown', function(){
            if (this.cajaOFFPS.alpha == 0 || !this.valorPSEscogido) return;

            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            this.opcionVisualesSeleccionada = 2;

            this.cambiarValoresOpcionesVisuales();
        }, this);

        this.textoONPS = this.add.bitmapText(this.textoOFFPS.x + 112, this.textoOFFPS.y, 'kubasta', 'ON', 40).setOrigin(0.5);
        this.textoONPS.setTint(0xDFE5E1);
        this.textoONPS.setDepth(2);
        this.textoONPS.alpha = 0;

        this.cajaONPS = this.add.rectangle(this.textoONPS.x, this.textoONPS.y, this.textoOFFPS.width + 16, this.textoONPS.height - 16, 0x0F2025).setInteractive();
        this.cajaONPS.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaONPS.setOrigin(0.5);
        this.cajaONPS.setDepth(1);
        this.cajaONPS.alpha = 0;

        this.cajaONPS.on('pointerover', function(){
            if (this.cajaONPS.alpha == 0) return;

            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
            this.opcionVisualesSeleccionada = 2;
        }, this);

        this.cajaONPS.on('pointerdown', function(){
            if (this.cajaONPS.alpha == 0 || this.valorPSEscogido) return;

            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            this.opcionVisualesSeleccionada = 2;

            this.cambiarValoresOpcionesVisuales();
        }, this);
        //
        ///

        /// PARPADEO DE SPRITES
        this.textoParpadeoSprites = this.add.bitmapText(this.anchoCamara/2, this.textoParticulasSangre.y + 68, 'kubasta', 'Parpadeo de sprites', 24).setOrigin(1, 0.5);
        this.textoParpadeoSprites.setTint(0xDFE5E1);
        this.textoParpadeoSprites.alpha = 0;

        // ACTIVAR/DESACTIVAR PARTÍCULAS DE SANGRE
        this.textoOFFParSpr = this.add.bitmapText(this.textoParpadeoSprites.x + 128, this.textoParpadeoSprites.y, 'kubasta', 'OFF', 40).setOrigin(0.5);
        this.textoOFFParSpr.setTint(0xDFE5E1);
        this.textoOFFParSpr.setDepth(2);
        this.textoOFFParSpr.alpha = 0;

        this.cajaOFFParSpr = this.add.rectangle(this.textoOFFParSpr.x, this.textoOFFParSpr.y, this.textoOFFParSpr.width + 16, this.textoOFFParSpr.height - 16, 0x0F2025).setInteractive();
        this.cajaOFFParSpr.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaOFFParSpr.setOrigin(0.5);
        this.cajaOFFParSpr.setDepth(1);
        this.cajaOFFParSpr.alpha = 0;

        this.cajaOFFParSpr.on('pointerover', function(){
            if (this.cajaOFFParSpr.alpha == 0) return;

            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
            this.opcionVisualesSeleccionada = 3;
        }, this);

        this.cajaOFFParSpr.on('pointerdown', function(){
            if (this.cajaOFFParSpr.alpha == 0 || !this.valorParSprEscogido) return;

            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            this.opcionVisualesSeleccionada = 3;

            this.cambiarValoresOpcionesVisuales();
        }, this);

        this.textoONParSpr = this.add.bitmapText(this.textoOFFParSpr.x + 112, this.textoOFFParSpr.y, 'kubasta', 'ON', 40).setOrigin(0.5);
        this.textoONParSpr.setTint(0xDFE5E1);
        this.textoONParSpr.setDepth(2);
        this.textoONParSpr.alpha = 0;

        this.cajaONParSpr = this.add.rectangle(this.textoONParSpr.x, this.textoONParSpr.y, this.textoOFFParSpr.width + 16, this.textoONParSpr.height - 16, 0x0F2025).setInteractive();
        this.cajaONParSpr.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaONParSpr.setOrigin(0.5);
        this.cajaONParSpr.setDepth(1);
        this.cajaONParSpr.alpha = 0;

        this.cajaONParSpr.on('pointerover', function(){
            if (this.cajaONParSpr.alpha == 0) return;

            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
            this.opcionVisualesSeleccionada = 3;
        }, this);

        this.cajaONPS.on('pointerdown', function(){
            if (this.cajaONPS.alpha == 0 || this.valorPSEscogido) return;

            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            this.opcionVisualesSeleccionada = 3;

            this.cambiarValoresOpcionesVisuales();
        }, this);
        //
        ///
        ////
        
        //// Opción AUDIO.
        this.textoAudio = this.add.bitmapText(640, 448, 'kubasta', 'AUDIO', 40).setOrigin(0.5);
        this.textoAudio.setTint(0xDFE5E1);
        this.cajaAudio.fillStyle(0x0F2025, 1);
        this.cajaAudio.fillRect(427, this.textoAudio.y - this.textoAudio.height/2, 425, 76);
        this.cajaAudio.lineStyle(2, 0x717B6A, 1);
        this.cajaAudio.strokeRect(427, this.textoAudio.y - this.textoAudio.height/2, 425, 76);
        //Rectángulo que permite la interacción.
        this.cajaAudio.setInteractive(new Phaser.Geom.Rectangle(427, this.textoAudio.y - this.textoAudio.height/2, 425, 76), Phaser.Geom.Rectangle.Contains);

        this.cajaAudio.on('pointerover', function(){
            if (this.cajaAudio.alpha == 0) return;

            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
            this.opcionSeleccionada = 1;
            this.opcionVolverSeleccionada = 0;
        }, this);

        this.cajaAudio.on('pointerdown', function(){
            if (this.cajaAudio.alpha == 0) return;

            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            this.opcionSeleccionada = 1;

            this.ocultarMenuOpciones();
            this.mostrarMenuAudio();
        }, this);

        /// OPCIONES AUDIO
        /// AUDIO GENERAL
        this.textoAudioGeneral = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 50, 'kubasta', 'Audio general', 24).setOrigin(1, 0.5);
        this.textoAudioGeneral.setTint(0xDFE5E1);
        this.textoAudioGeneral.alpha = 0;

        // SUBIR/BAJAR AUDIO GENERAL
        this.cuadradoVolumenActivo = this.add.rectangle(this.textoAudioGeneral.x + 92, this.textoAudioGeneral.y, 20, 20, 0x1FC037);
        this.cuadradoVolumenActivo.setDepth(2);
        this.cuadradoVolumenActivo.alpha = 0;
        this.cuadradoVolumen00 = this.add.rectangle(this.cuadradoVolumenActivo.x, this.cuadradoVolumenActivo.y, 10, 10, 0xDFE5E1);
        this.cuadradoVolumen00.setDepth(1);
        this.cuadradoVolumen00.alpha = 0;
        this.cuadradoVolumen01 = this.add.rectangle(this.cuadradoVolumen00.x + 26, this.cuadradoVolumenActivo.y, 10, 10, 0xDFE5E1);
        this.cuadradoVolumen01.setDepth(1);
        this.cuadradoVolumen01.alpha = 0;
        this.cuadradoVolumen02 = this.add.rectangle(this.cuadradoVolumen01.x + 26, this.cuadradoVolumenActivo.y, 10, 10, 0xDFE5E1);
        this.cuadradoVolumen02.setDepth(1);
        this.cuadradoVolumen02.alpha = 0;
        this.cuadradoVolumen03 = this.add.rectangle(this.cuadradoVolumen02.x + 26, this.cuadradoVolumenActivo.y, 10, 10, 0xDFE5E1);
        this.cuadradoVolumen03.setDepth(1);
        this.cuadradoVolumen03.alpha = 0;
        this.cuadradoVolumen04 = this.add.rectangle(this.cuadradoVolumen03.x + 26, this.cuadradoVolumenActivo.y, 10, 10, 0xDFE5E1);
        this.cuadradoVolumen04.setDepth(1);
        this.cuadradoVolumen04.alpha = 0;
        this.cuadradoVolumen05 = this.add.rectangle(this.cuadradoVolumen04.x + 26, this.cuadradoVolumenActivo.y, 10, 10, 0xDFE5E1);
        this.cuadradoVolumen05.setDepth(1);
        this.cuadradoVolumen05.alpha = 0;
        this.cuadradoVolumen06 = this.add.rectangle(this.cuadradoVolumen05.x + 26, this.cuadradoVolumenActivo.y, 10, 10, 0xDFE5E1);
        this.cuadradoVolumen06.setDepth(1);
        this.cuadradoVolumen06.alpha = 0;
        this.cuadradoVolumen07 = this.add.rectangle(this.cuadradoVolumen06.x + 26, this.cuadradoVolumenActivo.y, 10, 10, 0xDFE5E1);
        this.cuadradoVolumen07.setDepth(1);
        this.cuadradoVolumen07.alpha = 0;
        this.cuadradoVolumen08 = this.add.rectangle(this.cuadradoVolumen07.x + 26, this.cuadradoVolumenActivo.y, 10, 10, 0xDFE5E1);
        this.cuadradoVolumen08.setDepth(1);
        this.cuadradoVolumen08.alpha = 0;
        this.cuadradoVolumen09 = this.add.rectangle(this.cuadradoVolumen08.x + 26, this.cuadradoVolumenActivo.y, 10, 10, 0xDFE5E1);
        this.cuadradoVolumen09.setDepth(1);
        this.cuadradoVolumen09.alpha = 0;
        this.cuadradoVolumen10 = this.add.rectangle(this.cuadradoVolumen09.x + 26, this.cuadradoVolumenActivo.y, 10, 10, 0xDFE5E1);
        this.cuadradoVolumen10.setDepth(1);
        this.cuadradoVolumen10.alpha = 0;

        this.cuadradoVolumenActivo.setPosition(this.cuadradoVolumen10.x, this.cuadradoVolumen10.y);

        this.cursorIzquierda = this.add.sprite(this.cuadradoVolumen00.x - 32, this.cuadradoVolumen00.y, 'cursorH');
        this.cursorIzquierda.setFlipX(true);
        this.cursorIzquierda.setScale(2);
        this.cursorIzquierda.anims.play('animacionCursorH', false);
        this.cursorIzquierda.alpha = 0;

        this.cursorDerecha = this.add.sprite(this.cuadradoVolumen10.x + 32, this.cuadradoVolumen10.y, 'cursorH');
        this.cursorDerecha.setScale(2);
        this.cursorDerecha.anims.play('animacionCursorH', false);
        this.cursorDerecha.alpha = 0;
        //
        ///

        /// SONIDOS MUSICA
        this.textoSFXMusica = this.add.bitmapText(this.anchoCamara/2, this.textoAudioGeneral.y + 68, 'kubasta', 'Música de fondo', 24).setOrigin(1, 0.5);
        this.textoSFXMusica.setTint(0xDFE5E1);
        this.textoSFXMusica.alpha = 0;

        // ACTIVAR/DESACTIVAR SONIDOS MUSICA
        this.textoOFFSFXMusica = this.add.bitmapText(this.textoSFXMusica.x + 128, this.textoSFXMusica.y, 'kubasta', 'OFF', 40).setOrigin(0.5);
        this.textoOFFSFXMusica.setTint(0xDFE5E1);
        this.textoOFFSFXMusica.setDepth(2);
        this.textoOFFSFXMusica.alpha = 0;

        this.cajaOFFSFXMusica = this.add.rectangle(this.textoOFFSFXMusica.x, this.textoOFFSFXMusica.y, this.textoOFFSFXMusica.width + 16, this.textoOFFSFXMusica.height - 16, 0x0F2025).setInteractive();
        this.cajaOFFSFXMusica.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaOFFSFXMusica.setOrigin(0.5);
        this.cajaOFFSFXMusica.setDepth(1);
        this.cajaOFFSFXMusica.alpha = 0;

        this.textoONSFXMusica = this.add.bitmapText(this.cajaOFFSFXMusica.x + 112, this.cajaOFFSFXMusica.y, 'kubasta', 'ON', 40).setOrigin(0.5);
        this.textoONSFXMusica.setDepth(2);
        this.textoONSFXMusica.setTint(0xDFE5E1);
        this.textoONSFXMusica.alpha = 0;

        this.cajaONSFXMusica = this.add.rectangle(this.textoONSFXMusica.x, this.textoONSFXMusica.y, this.textoOFFSFXMusica.width + 16, this.textoONSFXMusica.height - 16, 0x0F2025).setInteractive();
        this.cajaONSFXMusica.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaONSFXMusica.setOrigin(0.5);
        this.cajaONSFXMusica.setDepth(1);
        this.cajaONSFXMusica.alpha = 0;
        ///

        /// SONIDOS PROTAGONISTA
        this.textoSFXProta = this.add.bitmapText(this.anchoCamara/2, this.textoSFXMusica.y + 68, 'kubasta', 'Sonidos Marsh', 24).setOrigin(1, 0.5);
        this.textoSFXProta.setTint(0xDFE5E1);
        this.textoSFXProta.alpha = 0;

        // ACTIVAR/DESACTIVAR SONIDOS PROTAGONISTA
        this.textoOFFSFXProta = this.add.bitmapText(this.textoSFXProta.x + 128, this.textoSFXProta.y, 'kubasta', 'OFF', 40).setOrigin(0.5);
        this.textoOFFSFXProta.setTint(0xDFE5E1);
        this.textoOFFSFXProta.setDepth(2);
        this.textoOFFSFXProta.alpha = 0;

        this.cajaOFFSFXProta = this.add.rectangle(this.textoOFFSFXProta.x, this.textoOFFSFXProta.y, this.textoOFFSFXProta.width + 16, this.textoOFFSFXProta.height - 16, 0x0F2025).setInteractive();
        this.cajaOFFSFXProta.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaOFFSFXProta.setOrigin(0.5);
        this.cajaOFFSFXProta.setDepth(1);
        this.cajaOFFSFXProta.alpha = 0;

        this.textoONSFXProta = this.add.bitmapText(this.textoOFFSFXProta.x + 112, this.textoOFFSFXProta.y, 'kubasta', 'ON', 40).setOrigin(0.5);
        this.textoONSFXProta.setDepth(2);
        this.textoONSFXProta.setTint(0xDFE5E1);
        this.textoONSFXProta.alpha = 0;

        this.cajaONSFXProta = this.add.rectangle(this.textoONSFXProta.x, this.textoONSFXProta.y, this.textoOFFSFXProta.width + 16, this.textoONSFXProta.height - 16, 0x0F2025).setInteractive();
        this.cajaONSFXProta.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaONSFXProta.setOrigin(0.5);
        this.cajaONSFXProta.setDepth(1);
        this.cajaONSFXProta.alpha = 0;
        //
        ///

        /// SONIDOS ENEMIGOS
        this.textoSFXEnemigos = this.add.bitmapText(this.anchoCamara/2, this.textoSFXProta.y + 68, 'kubasta', 'Sonidos enemigos', 24).setOrigin(1, 0.5);
        this.textoSFXEnemigos.setTint(0xDFE5E1);
        this.textoSFXEnemigos.alpha = 0;

        // ACTIVAR/DESACTIVAR SONIDOS PROTAGONISTA
        this.textoOFFSFXEnemigos = this.add.bitmapText(this.textoSFXEnemigos.x + 128, this.textoSFXEnemigos.y, 'kubasta', 'OFF', 40).setOrigin(0.5);
        this.textoOFFSFXEnemigos.setTint(0xDFE5E1);
        this.textoOFFSFXEnemigos.setDepth(2);
        this.textoOFFSFXEnemigos.alpha = 0;

        this.cajaOFFSFXEnemigos = this.add.rectangle(this.textoOFFSFXEnemigos.x, this.textoOFFSFXEnemigos.y, this.textoOFFSFXEnemigos.width + 16, this.textoOFFSFXEnemigos.height - 16, 0x0F2025).setInteractive();
        this.cajaOFFSFXEnemigos.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaOFFSFXEnemigos.setOrigin(0.5);
        this.cajaOFFSFXEnemigos.setDepth(1);
        this.cajaOFFSFXEnemigos.alpha = 0;

        this.textoONSFXEnemigos = this.add.bitmapText(this.cajaOFFSFXEnemigos.x + 112, this.cajaOFFSFXEnemigos.y, 'kubasta', 'ON', 40).setOrigin(0.5);
        this.textoONSFXEnemigos.setDepth(2);
        this.textoONSFXEnemigos.setTint(0xDFE5E1);
        this.textoONSFXEnemigos.alpha = 0;

        this.cajaONSFXEnemigos = this.add.rectangle(this.textoONSFXEnemigos.x, this.textoONSFXEnemigos.y, this.textoOFFSFXEnemigos.width + 16, this.textoONSFXEnemigos.height - 16, 0x0F2025).setInteractive();
        this.cajaONSFXEnemigos.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaONSFXEnemigos.setOrigin(0.5);
        this.cajaONSFXEnemigos.setDepth(1);
        this.cajaONSFXEnemigos.alpha = 0;
        ///

        /// SONIDOS ARMA
        this.textoSFXArma = this.add.bitmapText(this.anchoCamara/2, this.textoSFXEnemigos.y + 68, 'kubasta', 'Sonidos arma', 24).setOrigin(1, 0.5);
        this.textoSFXArma.setTint(0xDFE5E1);
        this.textoSFXArma.alpha = 0;

        // ACTIVAR/DESACTIVAR SONIDOS ARMA
        this.textoOFFSFXArma = this.add.bitmapText(this.textoSFXArma.x + 128, this.textoSFXArma.y, 'kubasta', 'OFF', 40).setOrigin(0.5);
        this.textoOFFSFXArma.setTint(0xDFE5E1);
        this.textoOFFSFXArma.setDepth(2);
        this.textoOFFSFXArma.alpha = 0;

        this.cajaOFFSFXArma = this.add.rectangle(this.textoOFFSFXArma.x, this.textoOFFSFXArma.y, this.textoOFFSFXArma.width + 16, this.textoOFFSFXArma.height - 16, 0x0F2025).setInteractive();
        this.cajaOFFSFXArma.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaOFFSFXArma.setOrigin(0.5);
        this.cajaOFFSFXArma.setDepth(1);
        this.cajaOFFSFXArma.alpha = 0;

        this.textoONSFXArma = this.add.bitmapText(this.cajaOFFSFXArma.x + 112, this.cajaOFFSFXArma.y, 'kubasta', 'ON', 40).setOrigin(0.5);
        this.textoONSFXArma.setDepth(2);
        this.textoONSFXArma.setTint(0xDFE5E1);
        this.textoONSFXArma.alpha = 0;

        this.cajaONSFXArma = this.add.rectangle(this.textoONSFXArma.x, this.textoONSFXArma.y, this.textoOFFSFXArma.width + 16, this.textoONSFXArma.height - 16, 0x0F2025).setInteractive();
        this.cajaONSFXArma.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaONSFXArma.setOrigin(0.5);
        this.cajaONSFXArma.setDepth(1);
        this.cajaONSFXArma.alpha = 0;
        ///
        ////
        
        //// Opción TRUCOS.
        this.textoTrucos = this.add.bitmapText(640, 534, 'kubasta', 'TRUCOS', 40).setOrigin(0.5);
        this.textoTrucos.setTint(0xDFE5E1);
        this.cajaTrucos.fillStyle(0x0F2025, 1);
        this.cajaTrucos.fillRect(427, this.textoTrucos.y - this.textoTrucos.height/2, 425, 76);
        this.cajaTrucos.lineStyle(2, 0x717B6A, 1);
        this.cajaTrucos.strokeRect(427, this.textoTrucos.y - this.textoTrucos.height/2, 425, 76);
        //Rectángulo que permite la interacción.
        this.cajaTrucos.setInteractive(new Phaser.Geom.Rectangle(427, this.textoTrucos.y - this.textoTrucos.height/2, 425, 76), Phaser.Geom.Rectangle.Contains);

        this.cajaTrucos.on('pointerover', function(){
            if (this.cajaTrucos.alpha == 0) return;

            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
            this.opcionSeleccionada = 2;
            this.opcionVolverSeleccionada = 0;
        }, this);

        this.cajaTrucos.on('pointerdown', function(){
            if (this.cajaTrucos.alpha == 0) return;

            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            this.opcionSeleccionada = 2;

            this.ocultarMenuOpciones();
            this.mostrarMenuTrucos();
        }, this);

        /// OPCIONES TRUCOS
        /// MUNICIÓN INFINITA
        this.textoMunicionInfinita = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 50, 'kubasta', 'Munición infinita', 24).setOrigin(1, 0.5);
        this.textoMunicionInfinita.setTint(0xDFE5E1);
        this.textoMunicionInfinita.alpha = 0;

        // ACTIVAR/DESACTIVAR MUNICIÓN INFINITA
        this.textoOFFMunInf = this.add.bitmapText(this.textoMunicionInfinita.x + 128, this.textoMunicionInfinita.y, 'kubasta', 'OFF', 40).setOrigin(0.5);
        this.textoOFFMunInf.setTint(0xDFE5E1);
        this.textoOFFMunInf.setDepth(2);
        this.textoOFFMunInf.alpha = 0;

        this.cajaOFFMunInf = this.add.rectangle(this.textoOFFMunInf.x, this.textoOFFMunInf.y, this.textoOFFMunInf.width + 16, this.textoOFFMunInf.height - 16, 0x0F2025).setInteractive();
        this.cajaOFFMunInf.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaOFFMunInf.setOrigin(0.5);
        this.cajaOFFMunInf.setDepth(1);
        this.cajaOFFMunInf.alpha = 0;

        this.textoONMunInf = this.add.bitmapText(this.textoOFFMunInf.x + 112, this.textoOFFMunInf.y, 'kubasta', 'ON', 40).setOrigin(0.5);
        this.textoONMunInf.setDepth(2);
        this.textoONMunInf.setTint(0xDFE5E1);
        this.textoONMunInf.alpha = 0;

        this.cajaONMunInf = this.add.rectangle(this.textoONMunInf.x, this.textoONMunInf.y, this.textoOFFMunInf.width + 16, this.textoONMunInf.height - 16, 0x0F2025).setInteractive();
        this.cajaONMunInf.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaONMunInf.setOrigin(0.5);
        this.cajaONMunInf.setDepth(1);
        this.cajaONMunInf.alpha = 0;
        //

        /// STAMINA INFINITA
        this.textoStaInf = this.add.bitmapText(this.anchoCamara/2, this.textoMunicionInfinita.y + 68, 'kubasta', 'Stamina infinita', 24).setOrigin(1, 0.5);
        this.textoStaInf.setTint(0xDFE5E1);
        this.textoStaInf.alpha = 0;

        // ACTIVAR/DESACTIVAR MUNICIÓN INFINITA
        this.textoOFFStaInf = this.add.bitmapText(this.textoStaInf.x + 128, this.textoStaInf.y, 'kubasta', 'OFF', 40).setOrigin(0.5);
        this.textoOFFStaInf.setTint(0xDFE5E1);
        this.textoOFFStaInf.setDepth(2);
        this.textoOFFStaInf.alpha = 0;

        this.cajaOFFStaInf = this.add.rectangle(this.textoOFFStaInf.x, this.textoOFFStaInf.y, this.textoOFFStaInf.width + 16, this.textoOFFStaInf.height - 16, 0x0F2025).setInteractive();
        this.cajaOFFStaInf.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaOFFStaInf.setOrigin(0.5);
        this.cajaOFFStaInf.setDepth(1);
        this.cajaOFFStaInf.alpha = 0;

        this.textoONStaInf = this.add.bitmapText(this.textoOFFStaInf.x + 112, this.textoOFFStaInf.y, 'kubasta', 'ON', 40).setOrigin(0.5);
        this.textoONStaInf.setDepth(2);
        this.textoONStaInf.setTint(0xDFE5E1);
        this.textoONStaInf.alpha = 0;

        this.cajaONStaInf = this.add.rectangle(this.textoONStaInf.x, this.textoONStaInf.y, this.textoOFFStaInf.width + 16, this.textoONStaInf.height - 16, 0x0F2025).setInteractive();
        this.cajaONStaInf.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaONStaInf.setOrigin(0.5);
        this.cajaONStaInf.setDepth(1);
        this.cajaONStaInf.alpha = 0;
        //
        ///

        /// INVENCIBILIDAD
        this.textoInvencibilidad = this.add.bitmapText(this.anchoCamara/2, this.textoStaInf.y + 68, 'kubasta', 'Invencibilidad', 24).setOrigin(1, 0.5);
        this.textoInvencibilidad.setTint(0xDFE5E1);
        this.textoInvencibilidad.alpha = 0;

        // ACTIVAR/DESACTIVAR MUNICIÓN INFINITA
        this.textoOFFInvencibilidad = this.add.bitmapText(this.textoInvencibilidad.x + 128, this.textoInvencibilidad.y, 'kubasta', 'OFF', 40).setOrigin(0.5);
        this.textoOFFInvencibilidad.setTint(0xDFE5E1);
        this.textoOFFInvencibilidad.setDepth(2);
        this.textoOFFInvencibilidad.alpha = 0;

        this.cajaOFFInvencibilidad = this.add.rectangle(this.textoOFFInvencibilidad.x, this.textoOFFInvencibilidad.y, this.textoOFFInvencibilidad.width + 16, this.textoOFFInvencibilidad.height - 16, 0x0F2025).setInteractive();
        this.cajaOFFInvencibilidad.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaOFFInvencibilidad.setOrigin(0.5);
        this.cajaOFFInvencibilidad.setDepth(1);
        this.cajaOFFInvencibilidad.alpha = 0;

        this.textoONInvencibilidad = this.add.bitmapText(this.textoOFFInvencibilidad.x + 112, this.textoOFFInvencibilidad.y, 'kubasta', 'ON', 40).setOrigin(0.5);
        this.textoONInvencibilidad.setDepth(2);
        this.textoONInvencibilidad.setTint(0xDFE5E1);
        this.textoONInvencibilidad.alpha = 0;

        this.cajaONInvencibilidad = this.add.rectangle(this.textoONInvencibilidad.x, this.textoONInvencibilidad.y, this.textoOFFInvencibilidad.width + 16, this.textoONInvencibilidad.height - 16, 0x0F2025).setInteractive();
        this.cajaONInvencibilidad.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaONInvencibilidad.setOrigin(0.5);
        this.cajaONInvencibilidad.setDepth(1);
        this.cajaONInvencibilidad.alpha = 0;
        //
        ///
        ////

        this.lineaHover = this.add.line(158, 46, 480, 337, 795, 337, 0xDFE5E1);
        this.lineaHover.setLineWidth(2);

        //// CAJA VOLVER
        this.textoVolver = this.add.bitmapText(this.anchoCamara/2 + 510, this.altoCamara/2 - 300, 'kubasta', 'VOLVER', 40).setOrigin(0.5);
        this.textoVolver.setTint(0xDFE5E1);

        this.cajaVolver = this.add.rectangle(this.textoVolver.x, this.textoVolver.y, this.textoVolver.width + 72, 76, 0x0F2025).setInteractive();
        this.cajaVolver.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaVolver.setOrigin(0.5);
        this.cajaVolver.setDepth(-1);

        this.cajaVolver.on('pointerover', function(){
            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });

            this.opcionVolverSeleccionada = 1;
        }, this);

        this.cajaVolver.on('pointerdown', function(){
            if (this.cajaVolver.alpha == 0) return;

            this.sound.play('sonidoOpcionCancelar', {
                volume: 0.8,
            });

            if (this.permitirMovimientoMenuOpciones) {
                this.actualizarValoresOpciones();

                this.scene.resume(this.escenaActual);
                this.scene.stop();
            } else {
                this.ocultarMenuAudio();
                this.ocultarMenuVisuales();
                this.ocultarMenuTrucos();
                this.mostrarMenuOpciones();
            }
        }, this);

        this.lineaHoverVolver = this.add.line(158, 46, 480, 337, 795, 337, 0xDFE5E1);
        this.lineaHoverVolver.setLineWidth(2);
        this.lineaHoverVolver.alpha = 0;

        this.lineaHoverVolver.setTo(1077, 35, 1220, 35);
        ////
    }

    actualizarValoresOpciones() {
        var escenaJuego = this.scene.get(this.cualEscenaJuego);

        if (!this.enEscenaJuego) return;

        // VISUALES
        console.log('VISUALES:');

        escenaJuego.valorTemblorPantalla = escenaJuego.registry.get('valorTemblorPantalla') ?? true;
        console.log(escenaJuego.valorTemblorPantalla);

        escenaJuego.valorEfectosEspeciales = escenaJuego.registry.get('valorEfectosEspeciales') ?? true;
        console.log(escenaJuego.valorEfectosEspeciales);

        escenaJuego.valorParticulasSangre = escenaJuego.registry.get('valorParticulasSangre') ?? true;
        console.log(escenaJuego.valorParticulasSangre);

        escenaJuego.valorParpadeoSprites = escenaJuego.registry.get('valorParpadeoSprites') ?? true;
        console.log(escenaJuego.valorParpadeoSprites);
        //

        // AUDIO
        console.log('AUDIO:');

        escenaJuego.valorMusicaFondo = escenaJuego.registry.get('valorSonidoMusica') ?? true;
        console.log(escenaJuego.valorMusicaFondo);

        escenaJuego.valorSonidosMarsh = escenaJuego.registry.get('valorSonidoProtagonista') ?? true;
        console.log(this.valorSonidosMarsh);

        escenaJuego.valorSonidosEnemigos = escenaJuego.registry.get('valorSonidoEnemigos') ?? true;
        console.log(escenaJuego.valorSonidosEnemigos);

        escenaJuego.valorSonidosArma = escenaJuego.registry.get('valorSonidoArma') ?? true;
        console.log(escenaJuego.valorSonidosArma);
        //

        // TRUCOS
        console.log('TRUCOS:');

        escenaJuego.valorMunicionInfinita = escenaJuego.registry.get('valorMunicionInfinita') ?? false;
        console.log(escenaJuego.valorMunicionInfinita);

        escenaJuego.valorStaminaInfinita = escenaJuego.registry.get('valorStaminaInfinita') ?? false;
        console.log(escenaJuego.valorStaminaInfinita);

        escenaJuego.valorInvencibilidad = escenaJuego.registry.get('valorInvencibilidad') ?? false;
        console.log(escenaJuego.valorInvencibilidad);
        //

        if (!escenaJuego.valorMunicionInfinita) {
            escenaJuego.registry.set('balas', "x" + escenaJuego.balasActuales + "/" + escenaJuego.balasMaximas); // Guardar la cantidad máxima de balas del arma en el Game Registry.
        } else {
            escenaJuego.registry.set('balas', "xINF"); // Se cambía el texto para avisar al jugador que se está recargando.
        }
    }

    mostrarMenuOpciones() {
        this.textoTituloCreditos.setText('OPCIONES');
        this.lineaHover.setTo(158, 46, 480, 337);

        this.permitirMovimientoMenuOpciones = true;

        this.textoVisuales.alpha = 1;
        this.cajaVisuales.alpha = 1;
        this.textoAudio.alpha = 1;
        this.cajaAudio.alpha = 1;
        this.textoTrucos.alpha = 1;
        this.cajaTrucos.alpha = 1;
    }

    ocultarMenuOpciones() {
        this.permitirMovimientoMenuOpciones = false;

        this.textoVisuales.alpha = 0;
        this.cajaVisuales.alpha = 0;
        this.textoAudio.alpha = 0;
        this.cajaAudio.alpha = 0;
        this.textoTrucos.alpha = 0;
        this.cajaTrucos.alpha = 0;
    }

    mostrarMenuVisuales() {
        this.textoTituloCreditos.setText('VISUALES');
        this.lineaHover.setTo(this.textoTemblorPantalla.x - this.textoTemblorPantalla.width, this.textoTemblorPantalla.y - 32, this.textoTemblorPantalla.x - 2, this.textoTemblorPantalla.y - 32);

        this.establecerValoresOpcionesVisuales();

        this.permitirMovimientoMenuVisuales = true;

        console.log(this.textoTemblorPantalla.width);
        console.log(this.textoTemblorPantalla.x, this.textoTemblorPantalla.y);

        this.textoTemblorPantalla.alpha = 1;
        this.textoOFFTP.alpha = 1;
        this.cajaOFFTP.alpha = 1;
        this.textoONTP.alpha = 1;
        this.cajaONTP.alpha = 1;
        this.textoEfectosEspeciales.alpha = 1;
        this.textoOFFEE.alpha = 1;
        this.cajaOFFEE.alpha = 1;
        this.textoONEE.alpha = 1;
        this.cajaONEE.alpha = 1;
        this.textoParticulasSangre.alpha = 1;
        this.textoOFFPS.alpha = 1;
        this.cajaOFFPS.alpha = 1;
        this.textoONPS.alpha = 1;
        this.cajaONPS.alpha = 1;
        this.textoParpadeoSprites.alpha = 1;
        this.textoOFFParSpr.alpha = 1;
        this.cajaOFFParSpr.alpha = 1;
        this.textoONParSpr.alpha = 1;
        this.cajaONParSpr.alpha = 1;
    }

    ocultarMenuVisuales() {
        this.permitirMovimientoMenuVisuales = false;
        
        this.textoTemblorPantalla.alpha = 0;
        this.textoOFFTP.alpha = 0;
        this.cajaOFFTP.alpha = 0;
        this.textoONTP.alpha = 0;
        this.cajaONTP.alpha = 0;
        this.textoEfectosEspeciales.alpha = 0;
        this.textoOFFEE.alpha = 0;
        this.cajaOFFEE.alpha = 0;
        this.textoONEE.alpha = 0;
        this.cajaONEE.alpha = 0;
        this.textoParticulasSangre.alpha = 0;
        this.textoOFFPS.alpha = 0;
        this.cajaOFFPS.alpha = 0;
        this.textoONPS.alpha = 0;
        this.cajaONPS.alpha = 0;
        this.textoParpadeoSprites.alpha = 0;
        this.textoOFFParSpr.alpha = 0;
        this.cajaOFFParSpr.alpha = 0;
        this.textoONParSpr.alpha = 0;
        this.cajaONParSpr.alpha = 0;
    }

    establecerValoresOpcionesVisuales() {
        // TEMBLOR DE PANTALLA
        if (this.valorTPEscogido) {
            // ON
            this.textoONTP.setTint(0xE5FF1F);
            this.textoOFFTP.setTint(0xDFE5E1);
        } else {
            // OFF
            this.textoONTP.setTint(0xDFE5E1);
            this.textoOFFTP.setTint(0xE5FF1F);
        }

        // EFECTOS ESPECIALES
        if (this.valorEEEscogido) {
            // ON
            this.textoONEE.setTint(0xE5FF1F);
            this.textoOFFEE.setTint(0xDFE5E1);
        } else {
            // OFF
            this.textoONEE.setTint(0xDFE5E1);
            this.textoOFFEE.setTint(0xE5FF1F);
        }

        // PARTÍCULAS DE SANGRE
        if (this.valorPSEscogido) {
            // ON
            this.textoONPS.setTint(0xE5FF1F);
            this.textoOFFPS.setTint(0xDFE5E1);
        } else {
            // OFF
            this.textoONPS.setTint(0xDFE5E1);
            this.textoOFFPS.setTint(0xE5FF1F);
        }

        // PARPADEO DE SPRITES
        if (this.valorParSprEscogido) {
            // ON
            this.textoONParSpr.setTint(0xE5FF1F);
            this.textoOFFParSpr.setTint(0xDFE5E1);
        } else {
            // OFF
            this.textoONParSpr.setTint(0xDFE5E1);
            this.textoOFFParSpr.setTint(0xE5FF1F);
        }
    }

    cambiarValoresOpcionesVisuales() {
        switch(this.opcionVisualesSeleccionada) {
            case 0:
                // TEMBLOR DE PANTALLA
                if (!this.valorTPEscogido) {
                    // ON
                    this.valorTPEscogido = true;
                    this.textoONTP.setTint(0xE5FF1F);
                    this.textoOFFTP.setTint(0xDFE5E1);
                } else {
                    // OFF
                    this.valorTPEscogido = false;
                    this.textoONTP.setTint(0xDFE5E1);
                    this.textoOFFTP.setTint(0xE5FF1F);
                }

                // Se guarda el valor nuevo escogido por el jugador para habilitar o inhabilitar el temblor de pantalla.
                this.registry.set('valorTemblorPantalla', this.valorTPEscogido);
                break;
            case 1:
                // EFECTOS ESPECIALES
                if (!this.valorEEEscogido) {
                    // ON
                    this.valorEEEscogido = true;
                    this.textoONEE.setTint(0xE5FF1F);
                    this.textoOFFEE.setTint(0xDFE5E1);
                } else {
                    // OFF
                    this.valorEEEscogido = false;
                    this.textoONEE.setTint(0xDFE5E1);
                    this.textoOFFEE.setTint(0xE5FF1F);
                }

                // Se guarda el valor nuevo escogido por el jugador para habilitar o inhabilitar los efectos especiales.
                this.registry.set('valorEfectosEspeciales', this.valorEEEscogido);
                break;
            case 2:
                // PARTÍCULAS DE SANGRE
                if (!this.valorPSEscogido) {
                    // ON
                    this.valorPSEscogido = true;
                    this.textoONPS.setTint(0xE5FF1F);
                    this.textoOFFPS.setTint(0xDFE5E1);
                } else {
                    // OFF
                    this.valorPSEscogido = false;
                    this.textoONPS.setTint(0xDFE5E1);
                    this.textoOFFPS.setTint(0xE5FF1F);
                }

                // Se guarda el valor nuevo escogido por el jugador para habilitar o inhabilitar las partículas de sangre.
                this.registry.set('valorParticulasSangre', this.valorPSEscogido);
                break;
            case 3:
                // PARPADEO DE SPRITES
                if (!this.valorParSprEscogido) {
                    // ON
                    this.valorParSprEscogido = true;
                    this.textoONParSpr.setTint(0xE5FF1F);
                    this.textoOFFParSpr.setTint(0xDFE5E1);
                } else {
                    // OFF
                    this.valorParSprEscogido = false;
                    this.textoONParSpr.setTint(0xDFE5E1);
                    this.textoOFFParSpr.setTint(0xE5FF1F);
                }

                // Se guarda el valor nuevo escogido por el jugador para habilitar o inhabilitar el parpadeo de sprites.
                this.registry.set('valorParpadeoSprites', this.valorParSprEscogido);
                break;
        }
    }


    mostrarMenuTrucos() {
        this.textoTituloCreditos.setText('TRUCOS');
        this.lineaHover.setTo(this.textoMunicionInfinita.x - this.textoMunicionInfinita.width, this.textoMunicionInfinita.y - 32, this.textoMunicionInfinita.x - 2, this.textoMunicionInfinita.y - 32);

        this.establecerValoresOpcionesTrucos();

        this.permitirMovimientoMenuTrucos = true;

        console.log(this.textoMunicionInfinita.width);
        console.log(this.textoMunicionInfinita.x, this.textoMunicionInfinita.y);

        this.textoMunicionInfinita.alpha = 1;
        this.textoOFFMunInf.alpha = 1;
        this.cajaOFFMunInf.alpha = 1;
        this.textoONMunInf.alpha = 1;
        this.cajaONMunInf.alpha = 1;

        this.textoStaInf.alpha = 1;
        this.textoOFFStaInf.alpha = 1;
        this.cajaOFFStaInf.alpha = 1;
        this.textoONStaInf.alpha = 1;
        this.cajaONStaInf.alpha = 1;

        this.textoInvencibilidad.alpha = 1;
        this.textoOFFInvencibilidad.alpha = 1;
        this.cajaOFFInvencibilidad.alpha = 1;
        this.textoONInvencibilidad.alpha = 1;
        this.cajaONInvencibilidad.alpha = 1;
    }

    ocultarMenuTrucos() {
        this.permitirMovimientoMenuTrucos = false;
        
        this.textoMunicionInfinita.alpha = 0;
        this.textoOFFMunInf.alpha = 0;
        this.cajaOFFMunInf.alpha = 0;
        this.textoONMunInf.alpha = 0;
        this.cajaONMunInf.alpha = 0;

        this.textoStaInf.alpha = 0;
        this.textoOFFStaInf.alpha = 0;
        this.cajaOFFStaInf.alpha = 0;
        this.textoONStaInf.alpha = 0;
        this.cajaONStaInf.alpha = 0;

        this.textoInvencibilidad.alpha = 0;
        this.textoOFFInvencibilidad.alpha = 0;
        this.cajaOFFInvencibilidad.alpha = 0;
        this.textoONInvencibilidad.alpha = 0;
        this.cajaONInvencibilidad.alpha = 0;
    }

    establecerValoresOpcionesTrucos() {
        // MUNICIÓN INFINITA
        if (this.valorMunInfEscogido) {
            // ON
            this.textoONMunInf.setTint(0xE5FF1F);
            this.textoOFFMunInf.setTint(0xDFE5E1);
        } else {
            // OFF
            this.textoONMunInf.setTint(0xDFE5E1);
            this.textoOFFMunInf.setTint(0xE5FF1F);
        }

        // STAMINA INFINITA
        if (this.valorStaInfEscogido) {
            // ON
            this.textoONStaInf.setTint(0xE5FF1F);
            this.textoOFFStaInf.setTint(0xDFE5E1);
        } else {
            // OFF
            this.textoONStaInf.setTint(0xDFE5E1);
            this.textoOFFStaInf.setTint(0xE5FF1F);
        }

        // INVENCIBILIDAD
        if (this.valorInvencibilidadEscogido) {
            // ON
            this.textoONInvencibilidad.setTint(0xE5FF1F);
            this.textoOFFInvencibilidad.setTint(0xDFE5E1);
        } else {
            // OFF
            this.textoONInvencibilidad.setTint(0xDFE5E1);
            this.textoOFFInvencibilidad.setTint(0xE5FF1F);
        }
    }

    cambiarValoresOpcionesTrucos() {
        switch(this.opcionTrucosSeleccionada) {
            case 0:
                // MUNICIÓN INFINITA
                if (!this.valorMunInfEscogido) {
                    // ON
                    this.valorMunInfEscogido = true;
                    this.textoONMunInf.setTint(0xE5FF1F);
                    this.textoOFFMunInf.setTint(0xDFE5E1);
                } else {
                    // OFF
                    this.valorMunInfEscogido = false;
                    this.textoONMunInf.setTint(0xDFE5E1);
                    this.textoOFFMunInf.setTint(0xE5FF1F);
                }

                // Se guarda el valor nuevo escogido por el jugador para habilitar o inhabilitar el temblor de pantalla.
                this.registry.set('valorMunicionInfinita', this.valorMunInfEscogido);
                break;
            case 1:
                // STAMINA INFINITA
                if (!this.valorStaInfEscogido) {
                    // ON
                    this.valorStaInfEscogido = true;
                    this.textoONStaInf.setTint(0xE5FF1F);
                    this.textoOFFStaInf.setTint(0xDFE5E1);
                } else {
                    // OFF
                    this.valorStaInfEscogido = false;
                    this.textoONStaInf.setTint(0xDFE5E1);
                    this.textoOFFStaInf.setTint(0xE5FF1F);
                }

                // Se guarda el valor nuevo escogido por el jugador para habilitar o inhabilitar los efectos especiales.
                this.registry.set('valorStaminaInfinita', this.valorStaInfEscogido);
                break;
            case 2:
                // PARTÍCULAS DE SANGRE
                if (!this.valorInvencibilidadEscogido) {
                    // ON
                    this.valorInvencibilidadEscogido = true;
                    this.textoONInvencibilidad.setTint(0xE5FF1F);
                    this.textoOFFInvencibilidad.setTint(0xDFE5E1);
                } else {
                    // OFF
                    this.valorInvencibilidadEscogido = false;
                    this.textoONInvencibilidad.setTint(0xDFE5E1);
                    this.textoOFFInvencibilidad.setTint(0xE5FF1F);
                }

                // Se guarda el valor nuevo escogido por el jugador para habilitar o inhabilitar las partículas de sangre.
                this.registry.set('valorInvencibilidad', this.valorInvencibilidadEscogido);
                break;
        }
    }

    mostrarMenuAudio() {
        this.textoTituloCreditos.setText('AUDIO');
        this.lineaHover.setTo(this.textoAudioGeneral.x - this.textoAudioGeneral.width, this.textoAudioGeneral.y - 32, this.textoAudioGeneral.x - 2, this.textoAudioGeneral.y - 32);

        this.establecerValoresOpcionesAudio();

        this.permitirMovimientoMenuAudio = true;

        this.textoAudioGeneral.alpha = 1;

        this.cuadradoVolumenActivo.alpha = 1;
        this.cuadradoVolumen00.alpha = 1;
        this.cuadradoVolumen01.alpha = 1;
        this.cuadradoVolumen02.alpha = 1;
        this.cuadradoVolumen03.alpha = 1;
        this.cuadradoVolumen04.alpha = 1;
        this.cuadradoVolumen05.alpha = 1;
        this.cuadradoVolumen06.alpha = 1;
        this.cuadradoVolumen07.alpha = 1;
        this.cuadradoVolumen08.alpha = 1;
        this.cuadradoVolumen09.alpha = 1;
        this.cuadradoVolumen10.alpha = 1;

        this.textoSFXMusica.alpha = 1;
        this.textoOFFSFXMusica.alpha = 1;
        this.cajaOFFSFXMusica.alpha = 1;
        this.textoONSFXMusica.alpha = 1;
        this.cajaONSFXMusica.alpha = 1;

        this.textoSFXProta.alpha = 1;
        this.textoOFFSFXProta.alpha = 1;
        this.cajaOFFSFXProta.alpha = 1;
        this.textoONSFXProta.alpha = 1;
        this.cajaONSFXProta.alpha = 1;

        this.textoSFXEnemigos.alpha = 1;
        this.textoOFFSFXEnemigos.alpha = 1;
        this.cajaOFFSFXEnemigos.alpha = 1;
        this.textoONSFXEnemigos.alpha = 1;
        this.cajaONSFXEnemigos.alpha = 1;

        this.textoSFXArma.alpha = 1;
        this.textoOFFSFXArma.alpha = 1;
        this.cajaOFFSFXArma.alpha = 1;
        this.textoONSFXArma.alpha = 1;
        this.cajaONSFXArma.alpha = 1;
    }

    ocultarMenuAudio() {
        this.permitirMovimientoMenuAudio = false;

        this.textoAudioGeneral.alpha = 0;

        this.cuadradoVolumenActivo.alpha = 0;
        this.cuadradoVolumen00.alpha = 0;
        this.cuadradoVolumen01.alpha = 0;
        this.cuadradoVolumen02.alpha = 0;
        this.cuadradoVolumen03.alpha = 0;
        this.cuadradoVolumen04.alpha = 0;
        this.cuadradoVolumen05.alpha = 0;
        this.cuadradoVolumen06.alpha = 0;
        this.cuadradoVolumen07.alpha = 0;
        this.cuadradoVolumen08.alpha = 0;
        this.cuadradoVolumen09.alpha = 0;
        this.cuadradoVolumen10.alpha = 0;

        this.textoSFXMusica.alpha = 0;
        this.textoOFFSFXMusica.alpha = 0;
        this.cajaOFFSFXMusica.alpha = 0;
        this.textoONSFXMusica.alpha = 0;
        this.cajaONSFXMusica.alpha = 0;

        this.textoSFXProta.alpha = 0;
        this.textoOFFSFXProta.alpha = 0;
        this.cajaOFFSFXProta.alpha = 0;
        this.textoONSFXProta.alpha = 0;
        this.cajaONSFXProta.alpha = 0;

        this.textoSFXEnemigos.alpha = 0;
        this.textoOFFSFXEnemigos.alpha = 0;
        this.cajaOFFSFXEnemigos.alpha = 0;
        this.textoONSFXEnemigos.alpha = 0;
        this.cajaONSFXEnemigos.alpha = 0;

        this.textoSFXArma.alpha = 0;
        this.textoOFFSFXArma.alpha = 0;
        this.cajaOFFSFXArma.alpha = 0;
        this.textoONSFXArma.alpha = 0;
        this.cajaONSFXArma.alpha = 0;
    }

    subirVolumenAudioGeneral() {
        if (this.valorAudioGeneralEscogido < 1) {
            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });

            this.cuadradoVolumenActivo.x += 26;

            this.sound.setVolume(this.valorAudioGeneralEscogido + 0.1);

            this.valorAudioGeneralEscogido += 0.1;

            // Se guarda el valor nuevo escogido por el jugador para subir el volumen del audio general.
            this.registry.set('valorAudioGeneral', this.valorAudioGeneralEscogido);
        }        
    }

    bajarVolumenAudioGeneral() {
        if (this.valorAudioGeneralEscogido > 0.1) {
            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });

            this.cuadradoVolumenActivo.x -= 26;

            this.sound.setVolume(this.valorAudioGeneralEscogido - 0.1);

            this.valorAudioGeneralEscogido -= 0.1;

            // Se guarda el valor nuevo escogido por el jugador para bajar el volumen del audio general.
            this.registry.set('valorAudioGeneral', this.valorAudioGeneralEscogido);
        }      
    }

    establecerValoresOpcionesAudio() {
        // MÚSICA
        if (this.valorSFXMusEscogido) {
            // ON
            this.textoONSFXMusica.setTint(0xE5FF1F);
            this.textoOFFSFXMusica.setTint(0xDFE5E1);
        } else {
            // OFF
            this.textoONSFXMusica.setTint(0xDFE5E1);
            this.textoOFFSFXMusica.setTint(0xE5FF1F);
        }

        // SONIDOS MARSH
        if (this.valorSFXProtaEscogido) {
            // ON
            this.textoONSFXProta.setTint(0xE5FF1F);
            this.textoOFFSFXProta.setTint(0xDFE5E1);
        } else {
            // OFF
            this.textoONSFXProta.setTint(0xDFE5E1);
            this.textoOFFSFXProta.setTint(0xE5FF1F);
        }

        // SONIDOS ENEMIGOS
        if (this.valorSFXEnemigosEscogido) {
            // ON
            this.textoONSFXEnemigos.setTint(0xE5FF1F);
            this.textoOFFSFXEnemigos.setTint(0xDFE5E1);
        } else {
            // OFF
            this.textoONSFXEnemigos.setTint(0xDFE5E1);
            this.textoOFFSFXEnemigos.setTint(0xE5FF1F);
        }

        // SONIDOS ARMA
        if (this.valorSFXArmaEscogido) {
            // ON
            this.textoONSFXArma.setTint(0xE5FF1F);
            this.textoOFFSFXArma.setTint(0xDFE5E1);
        } else {
            // OFF
            this.textoONSFXArma.setTint(0xDFE5E1);
            this.textoOFFSFXArma.setTint(0xE5FF1F);
        }
    }

    cambiarValoresOpcionesAudio() {
        switch(this.opcionAudioSeleccionada) {
            case 0:
                this.cambiarValorVolumenGeneral = true;
                this.permitirMovimientoMenuAudio = false;

                this.cursorIzquierda.alpha = 1;
                this.cursorDerecha.alpha = 1;
                break;
            case 1:
                var escenaJuego = this.scene.get(this.cualEscenaJuego);

                // MÚSICA
                if (!this.valorSFXMusEscogido) {
                    // ON
                    this.valorSFXMusEscogido = true;
                    this.textoONSFXMusica.setTint(0xE5FF1F);
                    this.textoOFFSFXMusica.setTint(0xDFE5E1);
                    if (escenaJuego == 'PantallaTitulo') {
                        escenaJuego.musicaPantallaTitulo.setVolume(0.9);
                    } else if (escenaJuego == 'Nivel1' || escenaJuego == 'Nivel2') {
                        escenaJuego.musicaAmbienteAleatoria.setVolume(0.9);
                    }
                } else {
                    // OFF
                    this.valorSFXMusEscogido = false;
                    this.textoONSFXMusica.setTint(0xDFE5E1);
                    this.textoOFFSFXMusica.setTint(0xE5FF1F);
                    if (escenaJuego == 'PantallaTitulo') {
                        escenaJuego.musicaPantallaTitulo.setVolume(0);
                    } else if (escenaJuego == 'Nivel1' || escenaJuego == 'Nivel2') {
                        escenaJuego.musicaAmbienteAleatoria.setVolume(0);
                    }
                }

                // Se guarda el valor nuevo escogido por el jugador para habilitar o inhabilitar el temblor de pantalla.
                this.registry.set('valorSonidoMusica', this.valorSFXMusEscogido);
                break;
            case 2:
                // SONIDO PROTAGONISTA
                if (!this.valorSFXProtaEscogido) {
                    // ON
                    this.valorSFXProtaEscogido = true;
                    this.textoONSFXProta.setTint(0xE5FF1F);
                    this.textoOFFSFXProta.setTint(0xDFE5E1);
                } else {
                    // OFF
                    this.valorSFXProtaEscogido = false;
                    this.textoONSFXProta.setTint(0xDFE5E1);
                    this.textoOFFSFXProta.setTint(0xE5FF1F);
                }

                // Se guarda el valor nuevo escogido por el jugador para habilitar o inhabilitar los efectos especiales.
                this.registry.set('valorSonidoProtagonista', this.valorSFXProtaEscogido);
                break;
            case 3:
                // SONIDOS ENEMIGOS
                if (!this.valorSFXEnemigosEscogido) {
                    // ON
                    this.valorSFXEnemigosEscogido = true;
                    this.textoONSFXEnemigos.setTint(0xE5FF1F);
                    this.textoOFFSFXEnemigos.setTint(0xDFE5E1);
                } else {
                    // OFF
                    this.valorSFXEnemigosEscogido = false;
                    this.textoONSFXEnemigos.setTint(0xDFE5E1);
                    this.textoOFFSFXEnemigos.setTint(0xE5FF1F);
                }

                // Se guarda el valor nuevo escogido por el jugador para habilitar o inhabilitar las partículas de sangre.
                this.registry.set('valorSonidoEnemigos', this.valorSFXEnemigosEscogido);
                break;
            case 4:
                // SONIDOS ARMA
                if (!this.valorSFXArmaEscogido) {
                    // ON
                    this.valorSFXArmaEscogido = true;
                    this.textoONSFXArma.setTint(0xE5FF1F);
                    this.textoOFFSFXArma.setTint(0xDFE5E1);
                } else {
                    // OFF
                    this.valorSFXArmaEscogido = false;
                    this.textoONSFXArma.setTint(0xDFE5E1);
                    this.textoOFFSFXArma.setTint(0xE5FF1F);
                }

                // Se guarda el valor nuevo escogido por el jugador para habilitar o inhabilitar las partículas de sangre.
                this.registry.set('valorSonidoArma', this.valorSFXArmaEscogido);
                break;
        }
    }

    update (time, delta)
    {
        if (!this.cambiarValorVolumenGeneral) {
            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.left) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.a)) {
                this.opcionVolverSeleccionada = 0;
                this.sound.play('sonidoOpcionHover', {
                    volume: 0.8,
                });
            }

            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.right) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.d)) {
                this.opcionVolverSeleccionada = 1;
                this.sound.play('sonidoOpcionHover', {
                    volume: 0.8,
                });
            }

            if (this.opcionVolverSeleccionada == 0) {
                this.lineaHover.alpha = 1;
                this.lineaHoverVolver.alpha = 0;
            } else {
                this.lineaHover.alpha = 0;
                this.lineaHoverVolver.alpha = 1;
            }
        } else {
            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.left) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.a)) {
                this.bajarVolumenAudioGeneral();
            }

            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.right) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.d)) {
                this.subirVolumenAudioGeneral();
            }

            //El jugador presiona 'Z' o 'E'.
            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.e) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.z)) {
                this.sound.play('sonidoOpcionSeleccionar', {
                    volume: 0.8,
                });
                
                this.cambiarValorVolumenGeneral = false;
                this.permitirMovimientoMenuAudio = true;

                this.cursorIzquierda.alpha = 0;
                this.cursorDerecha.alpha = 0;
            }

            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.esc)) {
                this.sound.play('sonidoOpcionCancelar', {
                    volume: 0.8,
                });

                this.cambiarValorVolumenGeneral = false;
                this.permitirMovimientoMenuAudio = true;

                this.cursorIzquierda.alpha = 0;
                this.cursorDerecha.alpha = 0;
            }
        }

        if (this.permitirMovimientoMenuOpciones) {
            if (this.opcionVolverSeleccionada == 0) {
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
                this.lineaHover.setTo(542, 337, 734, 337);
            } else if (this.opcionSeleccionada == 1) {
                this.lineaHover.setTo(578, 423, 698, 423);
            } else if (this.opcionSeleccionada == 2) {
                this.lineaHover.setTo(568, 508, 710, 508);
            }

            //El jugador presiona 'Z' o 'E'.
            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.e) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.z)) {
                this.sound.play('sonidoOpcionSeleccionar', {
                    volume: 0.8,
                });
                
                if (this.opcionVolverSeleccionada == 0) {
                        this.ocultarMenuOpciones();
                    if (this.opcionSeleccionada == 0) {
                        this.mostrarMenuVisuales();
                    } else if (this.opcionSeleccionada == 1) {
                        this.mostrarMenuAudio();
                        console.log(this.sound.volume);
                    } else if (this.opcionSeleccionada == 2) {
                        this.mostrarMenuTrucos();
                    }
                } else {
                    this.sound.play('sonidoOpcionCancelar', {
                        volume: 0.8,
                    });

                    this.actualizarValoresOpciones();

                    this.scene.resume(this.escenaActual);
                    this.scene.stop();
                }
            }

            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.esc)) {
                this.sound.play('sonidoOpcionCancelar', {
                    volume: 0.8,
                });

                this.actualizarValoresOpciones();

                this.scene.resume(this.escenaActual);
                this.scene.stop();
            }
        } else {
            if (this.permitirMovimientoMenuVisuales) {
                //Subir.
                if (this.opcionVolverSeleccionada == 0) {
                    if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.up) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.w)) {
                        this.opcionVisualesSeleccionada -= 1;
                        this.sound.play('sonidoOpcionHover', {
                            volume: 0.8,
                        });
                    }

                    //Bajar.
                    if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.down) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.s)) {
                        this.opcionVisualesSeleccionada += 1;
                        this.sound.play('sonidoOpcionHover', {
                            volume: 0.8,
                        });
                    }
                }

                //Saltar a la última opción.
                if (this.opcionVisualesSeleccionada < 0) {
                    this.opcionVisualesSeleccionada = 3;
                }

                //Saltar a la primera opción.
                if (this.opcionVisualesSeleccionada > 3) {
                    this.opcionVisualesSeleccionada = 0;
                }

                //Cambiar posición de la línea de Hover.
                if (this.opcionVisualesSeleccionada == 0) {
                    this.lineaHover.setTo(this.textoTemblorPantalla.x - this.textoTemblorPantalla.width, this.textoTemblorPantalla.y - 32, this.textoTemblorPantalla.x - 2, this.textoTemblorPantalla.y - 32);
                } else if (this.opcionVisualesSeleccionada == 1) {
                    this.lineaHover.setTo(this.textoEfectosEspeciales.x - this.textoEfectosEspeciales.width, this.textoEfectosEspeciales.y - 32, this.textoEfectosEspeciales.x - 2, this.textoEfectosEspeciales.y - 32);
                } else if (this.opcionVisualesSeleccionada == 2) {
                    this.lineaHover.setTo(this.textoParticulasSangre.x - this.textoParticulasSangre.width, this.textoParticulasSangre.y - 32, this.textoParticulasSangre.x - 2, this.textoParticulasSangre.y - 32);
                } else if (this.opcionVisualesSeleccionada == 3) {
                    this.lineaHover.setTo(this.textoParpadeoSprites.x - this.textoParpadeoSprites.width, this.textoParpadeoSprites.y - 32, this.textoParpadeoSprites.x - 2, this.textoParpadeoSprites.y - 32);
                }

                //El jugador presiona 'Z' o 'E'. Dependiendo de la opción seleccionada, se cambia a una determinada escena.
                if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.e) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.z)) {
                    this.sound.play('sonidoOpcionSeleccionar', {
                        volume: 0.8,
                    });

                    if (this.opcionVolverSeleccionada == 0) {
                        this.cambiarValoresOpcionesVisuales();
                    } else {
                        this.sound.play('sonidoOpcionCancelar', {
                            volume: 0.8,
                        });

                        this.ocultarMenuVisuales();
                        this.mostrarMenuOpciones();
                    }
                }

                if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.esc)) {
                    this.sound.play('sonidoOpcionCancelar', {
                        volume: 0.8,
                    });

                    this.ocultarMenuVisuales();
                    this.mostrarMenuOpciones();
                }   
            }

            if (this.permitirMovimientoMenuTrucos) {
                if (this.opcionVolverSeleccionada == 0) {
                    //Subir.
                    if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.up) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.w)) {
                        this.opcionTrucosSeleccionada -= 1;
                        this.sound.play('sonidoOpcionHover', {
                            volume: 0.8,
                        });
                    }

                    //Bajar.
                    if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.down) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.s)) {
                        this.opcionTrucosSeleccionada += 1;
                        this.sound.play('sonidoOpcionHover', {
                            volume: 0.8,
                        });
                    }
                }

                //Saltar a la última opción.
                if (this.opcionTrucosSeleccionada < 0) {
                    this.opcionTrucosSeleccionada = 2;
                }

                //Saltar a la primera opción.
                if (this.opcionTrucosSeleccionada > 2) {
                    this.opcionTrucosSeleccionada = 0;
                }

                //Cambiar posición de la línea de Hover.
                if (this.opcionTrucosSeleccionada == 0) {
                    this.lineaHover.setTo(this.textoMunicionInfinita.x - this.textoMunicionInfinita.width, this.textoMunicionInfinita.y - 32, this.textoMunicionInfinita.x - 2, this.textoMunicionInfinita.y - 32);
                } else if (this.opcionTrucosSeleccionada == 1) {
                    this.lineaHover.setTo(this.textoStaInf.x - this.textoStaInf.width, this.textoStaInf.y - 32, this.textoStaInf.x - 2, this.textoStaInf.y - 32);
                } else if (this.opcionTrucosSeleccionada == 2) {
                    this.lineaHover.setTo(this.textoInvencibilidad.x - this.textoInvencibilidad.width, this.textoInvencibilidad.y - 32, this.textoInvencibilidad.x - 2, this.textoInvencibilidad.y - 32);
                }

                //El jugador presiona 'Z' o 'E'. Dependiendo de la opción seleccionada, se cambia a una determinada escena.
                if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.e) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.z)) {
                    this.sound.play('sonidoOpcionSeleccionar', {
                        volume: 0.8,
                    });

                    if (this.opcionVolverSeleccionada == 0) {
                        this.cambiarValoresOpcionesTrucos();
                    } else {
                        this.sound.play('sonidoOpcionCancelar', {
                            volume: 0.8,
                        });

                        this.ocultarMenuTrucos();
                        this.mostrarMenuOpciones();
                    }
                }

                if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.esc)) {
                    this.sound.play('sonidoOpcionCancelar', {
                        volume: 0.8,
                    });

                    this.ocultarMenuTrucos();
                    this.mostrarMenuOpciones();
                }   
            }

            if (this.permitirMovimientoMenuAudio) {
                if (this.opcionVolverSeleccionada == 0) {
                    //Subir.
                    if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.up) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.w)) {
                        this.opcionAudioSeleccionada -= 1;
                        this.sound.play('sonidoOpcionHover', {
                            volume: 0.8,
                        });
                    }

                    //Bajar.
                    if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.down) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.s)) {
                        this.opcionAudioSeleccionada += 1;
                        this.sound.play('sonidoOpcionHover', {
                            volume: 0.8,
                        });
                    }
                }

                //Saltar a la última opción.
                if (this.opcionAudioSeleccionada < 0) {
                    this.opcionAudioSeleccionada = 4;
                }

                //Saltar a la primera opción.
                if (this.opcionAudioSeleccionada > 4) {
                    this.opcionAudioSeleccionada = 0;
                }

                //Cambiar posición de la línea de Hover.
                if (this.opcionAudioSeleccionada == 0) {
                    this.lineaHover.setTo(this.textoAudioGeneral.x - this.textoAudioGeneral.width, this.textoAudioGeneral.y - 32, this.textoAudioGeneral.x - 2, this.textoAudioGeneral.y - 32);
                } else if (this.opcionAudioSeleccionada == 1) {
                    this.lineaHover.setTo(this.textoSFXMusica.x - this.textoSFXMusica.width, this.textoSFXMusica.y - 32, this.textoSFXMusica.x - 2, this.textoSFXMusica.y - 32);
                } else if (this.opcionAudioSeleccionada == 2) {
                    this.lineaHover.setTo(this.textoSFXProta.x - this.textoSFXProta.width, this.textoSFXProta.y - 32, this.textoSFXProta.x - 2, this.textoSFXProta.y - 32);
                } else if (this.opcionAudioSeleccionada == 3) {
                    this.lineaHover.setTo(this.textoSFXEnemigos.x - this.textoSFXEnemigos.width, this.textoSFXEnemigos.y - 32, this.textoSFXEnemigos.x - 2, this.textoSFXEnemigos.y - 32);
                } else if (this.opcionAudioSeleccionada == 4) {
                    this.lineaHover.setTo(this.textoSFXArma.x - this.textoSFXArma.width, this.textoSFXArma.y - 32, this.textoSFXArma.x - 2, this.textoSFXArma.y - 32);
                }

                //El jugador presiona 'Z' o 'E'. Dependiendo de la opción seleccionada, se cambia a una determinada escena.
                if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.e) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.z)) {
                    this.sound.play('sonidoOpcionSeleccionar', {
                        volume: 0.8,
                    });

                    if (this.opcionVolverSeleccionada == 0) {
                        this.cambiarValoresOpcionesAudio();
                    } else {
                        this.sound.play('sonidoOpcionCancelar', {
                            volume: 0.8,
                        });

                        this.ocultarMenuAudio();
                        this.mostrarMenuOpciones();
                    }
                }

                if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.esc)) {
                    this.sound.play('sonidoOpcionCancelar', {
                        volume: 0.8,
                    });

                    this.ocultarMenuAudio();
                    this.mostrarMenuOpciones();
                }   
            }
        }
    }
}