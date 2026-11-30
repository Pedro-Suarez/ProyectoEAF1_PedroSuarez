import { Scene } from 'phaser';

import * as Phaser from 'phaser';

export class PantallaCarga extends Scene
{
    constructor ()
    {
        super('PantallaCarga');
    }

    preload ()
    {
        this.load.setPath('assets');

        //Cambiar el color del fondo a #001512.
        this.cameras.main.setBackgroundColor('#001512');

        var width = this.cameras.main.width;
        var height = this.cameras.main.height;

        var progressBar = this.add.graphics();
        var progressBox = this.add.graphics();
        
        progressBox.fillStyle(0x0F2025, 0);
        progressBox.fillRect(175, 318, 930, 78);
        progressBox.lineStyle(2, 0x717B6A, 1);
        progressBox.strokeRect(175, 318, 930, 78);
        
        var loadingText = this.make.text({
            x: width / 2,
            y: height / 2 - 130,
            text: 'CARGANDO ASSETS...',
            style: {
                font: '64px monospace',
                fill: '#1FC037'
            }
        });
        
        loadingText.setOrigin(0.5);
        
        var percentText = this.make.text({
            x: width / 2,
            y: height / 2 + 80,
            text: '0%',
            style: {
                font: '48px monospace',
                fill: '#1FC037'
            }
        });
        
        percentText.setOrigin(0.5);
        
        var assetText = this.make.text({
            x: width / 2,
            y: height / 2 + 140,
            text: '',
            style: {
                font: '24px monospace',
                fill: '#DFE5E1'
            }
        });
        
        assetText.setOrigin(0.5);
        
        this.load.on('progress', function (value) {
            percentText.setText(parseInt(value * 100) + '%');
            progressBar.clear();
            progressBar.fillStyle(0xDF3F6F, 1);
            progressBar.fillRect(187, 331, 906 * value, 54);
        });
        
        this.load.on('fileprogress', function (file) {
            assetText.setText(file.src);
        });
        
        this.load.on('complete', function () {
            assetText.setText('Carga de archivos completada!');
        });

        //// Poner aquí TODOS los assets a cargar.
        this.load.bitmapFont('kubasta', 'videojuego/fonts/Kubasta.png', 'videojuego/fonts/Kubasta.xml');

        this.load.image('icono', 'videojuego/sprites/spr_logotipoJuego.png');

        this.load.image('tileset1', 'videojuego/tilesets/tileset01.png');
        this.load.image('tileset2', 'videojuego/tilesets/tileset02.png');
        this.load.image('tilesetF1', 'videojuego/tilesets/tilesetFondo01.png');
        this.load.image('tilesetF2', 'videojuego/tilesets/tilesetFondo02.png');
        this.load.image('tilesetAnim', 'videojuego/tilesets/tilesetAnimaciones.png');
        this.load.tilemapTiledJSON('nivel1', 'videojuego/maps/nivel1.json');
        this.load.tilemapTiledJSON('nivel2', 'videojuego/maps/nivel2.json');

        this.load.spritesheet('teclasMovimiento', 'videojuego/sprites/teclas/teclasMovimiento.png', { frameWidth: 17, frameHeight: 16 });
        this.load.spritesheet('teclasDisparo', 'videojuego/sprites/teclas/teclasDisparo.png', { frameWidth: 17, frameHeight: 16 });
        this.load.spritesheet('teclaCorrer', 'videojuego/sprites/teclas/teclaSHIFT.png', { frameWidth: 44, frameHeight: 16 });
        this.load.spritesheet('teclaInteraccion', 'videojuego/sprites/teclas/teclaE.png', { frameWidth: 17, frameHeight: 16 });
        this.load.spritesheet('teclaDisparar', 'videojuego/sprites/teclas/teclaENTER.png', { frameWidth: 42, frameHeight: 31 });

        this.load.image('fondoEjemplo', 'videojuego/sprites/fotos/FondoEjemplo.png');
        this.load.image('fondoEjemplo01', 'videojuego/sprites/fotos/FondoEjemplo01.png');
        this.load.image('fondoEjemplo02', 'videojuego/sprites/fotos/FondoEjemplo02.png');
        this.load.image('fondoEjemplo05', 'videojuego/sprites/fotos/FondoEjemplo05.png');
        this.load.image('fondoEjemplo06', 'videojuego/sprites/fotos/FondoEjemplo06.png');

        this.load.atlas('marsh', 'videojuego/sprites/protagonista/Protagonista.png', 'videojuego/sprites/protagonista/Protagonista.json');
        this.load.atlas('marshArmado', 'videojuego/sprites/personajes/protagonista/ProtagonistaArmado.png', 'videojuego/sprites/personajes/protagonista/ProtagonistaArmado.json');
        this.load.image('marshColision', 'videojuego/sprites/personajes/protagonista/protaColision.png');

        this.load.image('laser', 'videojuego/vfx/vfx_laser.png');
        this.load.atlas('efectoDisparoLaser', 'videojuego/vfx/efectoDisparoLaser.png', 'videojuego/vfx/efectoDisparoLaser.json');
        this.load.atlas('impactoLaser', 'videojuego/vfx/impactoLaser.png', 'videojuego/vfx/impactoLaser.json');
        this.load.image('particulasSangre', 'videojuego/vfx/vfx_particulaSangre.png');

        this.load.atlas('puercostuga', 'videojuego/sprites/enemigos/puercostuga/Puercostuga.png', 'videojuego/sprites/enemigos/puercostuga/Puercostuga.json');
        this.load.atlas('garrarpion', 'videojuego/sprites/enemigos/garrarpion/Garrarpion.png', 'videojuego/sprites/enemigos/garrarpion/Garrarpion.json');

        this.load.image('moneda', 'videojuego/sprites/spr_moneda.png');
        this.load.spritesheet('contenedorVidaStamina', 'videojuego/ui/ui_contenedorVidaStamina.png', { frameWidth: 61, frameHeight: 18 });
        this.load.image('marshCabeza', 'videojuego/ui/ui_marshCabeza.png');
        this.load.image('arma', 'videojuego/ui/ui_arma.png');
        this.load.spritesheet('cursor', 'videojuego/ui/ui_cursor.png', { frameWidth: 8, frameHeight: 4 });
        this.load.spritesheet('cursorH', 'videojuego/ui/ui_cursorH.png', { frameWidth: 4, frameHeight: 8 });
        this.load.spritesheet('cruzCirculo', 'videojuego/ui/ui_cruzCirculo.png', { frameWidth: 10, frameHeight: 10 });

        this.load.spritesheet('colecionables', 'videojuego/sprites/spr_colecionables.png', { frameWidth: 16, frameHeight: 16 });

        this.load.spritesheet('laserMortal', 'videojuego/sprites/entidades/spr_laserVertical.png', { frameWidth: 13, frameHeight: 48 });
        this.load.spritesheet('puertaLateral', 'videojuego/sprites/entidades/spr_puertaLateral.png', { frameWidth: 20, frameHeight: 32 });
        this.load.spritesheet('puertaFinal', 'videojuego/sprites/entidades/spr_puertaSiguienteNivel.png', { frameWidth: 30, frameHeight: 39 });

        this.load.spritesheet('cofreGrande', 'videojuego/sprites/entidades/spr_cofreGrande.png', { frameWidth: 18, frameHeight: 15 });
        this.load.spritesheet('palanca', 'videojuego/sprites/entidades/spr_palanca.png', { frameWidth: 21, frameHeight: 18 });
        this.load.spritesheet('terminal', 'videojuego/sprites/entidades/spr_terminal.png', { frameWidth: 20, frameHeight: 29 });
        this.load.spritesheet('plataforma', 'videojuego/sprites/entidades/spr_plataforma.png', { frameWidth: 48, frameHeight: 16 });

        // Poner aquí TODA la música a cargar.
        this.load.audio('musicaPantallaTitulo', 'videojuego/music/mus_pantallaTitulo.mp3');
        this.load.audio('musicaPantallaIntroduccion', 'videojuego/music/mus_pantallaIntroduccion.mp3');
        this.load.audio('musicaAmbiente01', 'videojuego/music/mus_ambiente01.mp3');
        this.load.audio('musicaAmbiente02', 'videojuego/music/mus_ambiente02.mp3');
        this.load.audio('musicaPantallaGameOver', 'videojuego/music/mus_pantallaGameOver.mp3');

        // Poner aquí TODOS los efectos de sonido a cargar.
        //// JUGADOR
        this.load.audio('sonidoOpcionHover', 'videojuego/sounds/ui/ui_opcionHover.mp3');
        this.load.audio('sonidoOpcionSeleccionar', 'videojuego/sounds/ui/ui_opcionSeleccionar.mp3');
        this.load.audio('sonidoOpcionCancelar', 'videojuego/sounds/ui/ui_opcionCancelar.mp3');
        
        this.load.audio('sonidoJugadorPisadaMetal01', 'videojuego/sounds/protagonista/footsteps/sfx_jugadorPisadaMetal01.mp3');
        this.load.audio('sonidoJugadorPisadaMetal02', 'videojuego/sounds/protagonista/footsteps/sfx_jugadorPisadaMetal02.mp3');
        this.load.audio('sonidoJugadorPisadaMetal03', 'videojuego/sounds/protagonista/footsteps/sfx_jugadorPisadaMetal03.mp3');

        this.load.audio('sonidoJugadorSaltoRopa', 'videojuego/sounds/protagonista/sfx_jugadorSalto.mp3');
        this.load.audio('sonidoJugadorRodandoRopa', 'videojuego/sounds/protagonista/sfx_jugadorRodandoRopa.mp3');
        this.load.audio('sonidoJugadorRodandoWoosh', 'videojuego/sounds/protagonista/sfx_jugadorRodandoWoosh.mp3');
        this.load.audio('sonidoJugadorDañado', 'videojuego/sounds/protagonista/sfx_jugadorDañado.mp3');
        this.load.audio('sonidoJugadorDañadoSerio', 'videojuego/sounds/protagonista/sfx_jugadorDañadoSerio.mp3');
        this.load.audio('sonidoJugadorGolpeadoDebil', 'videojuego/sounds/protagonista/sfx_jugadorGolpeadoDebil.mp3');
        this.load.audio('sonidoJugadorGolpeadoFuerte', 'videojuego/sounds/protagonista/sfx_jugadorGolpeadoFuerte.mp3');
        this.load.audio('sonidoJugadorPinchos', 'videojuego/sounds/protagonista/sfx_jugadorPinchos.mp3');
        this.load.audio('sonidoJugadorMorir', 'videojuego/sounds/protagonista/sfx_jugadorMorir.mp3');
        ////

        //// ARMA
        this.load.audio('sonidoArmaEquipada', 'videojuego/sounds/arma/sfx_armaEquipada.mp3');
        this.load.audio('sonidoArmaProyectilDisparo', 'videojuego/sounds/arma/sfx_armaProyectilDisparo.mp3');
        this.load.audio('sonidoArmaProyectilDisparoFallo01', 'videojuego/sounds/arma/sfx_armaProyectilDisparoFallo01.mp3');
        this.load.audio('sonidoArmaProyectilDisparoFallo02', 'videojuego/sounds/arma/sfx_armaProyectilDisparoFallo02.mp3');
        this.load.audio('sonidoArmaProyectilDisparoFallo03', 'videojuego/sounds/arma/sfx_armaProyectilDisparoFallo03.mp3');
        this.load.audio('sonidoJugadorRecargando', 'videojuego/sounds/protagonista/sfx_jugadorRecargando.mp3');
        this.load.audio('sonidoJugadorRecargaLista', 'videojuego/sounds/protagonista/sfx_jugadorRecargaLista.mp3');
        this.load.audio('sonidoProyectilContacto', 'videojuego/sounds/arma/sfx_armaProyectilContacto.mp3');
        this.load.audio('sonidoDañoEnemigo', 'videojuego/sounds/arma/sfx_armaDañoDisparoEnemigo.mp3');
        ////

        //// COFRE
        this.load.audio('sonidoCofreGrandeAbrir', 'videojuego/sounds/entidades/cofreGrande/sfx_cofreGrandeAbrir.mp3');
        this.load.audio('sonidoCofreGrandeColeccionableArma', 'videojuego/sounds/entidades/cofreGrande/sfx_cofreGrandeColeccionableArma.mp3');
        this.load.audio('sonidoCofreGrandeColeccionableConseguido', 'videojuego/sounds/entidades/cofreGrande/sfx_cofreGrandeColeccionableConseguido.mp3');
        ////

        //// PUERTA LATERAL
        this.load.audio('sonidoPuertaLateralTarjetaUtilizada', 'videojuego/sounds/entidades/puertaLateral/sfx_puertaLateralTarjetaUtilizada.mp3');
        this.load.audio('sonidoPuertaLateralAccesoDenegado', 'videojuego/sounds/entidades/puertaLateral/sfx_puertaLateralAccesoDenegado.mp3');
        ////
        
        //// TERMINAL
        this.load.audio('sonidoTerminalEncender', 'videojuego/sounds/entidades/terminal/sfx_terminalEncender.mp3');
        this.load.audio('sonidoTerminalApagar', 'videojuego/sounds/entidades/terminal/sfx_terminalApagar.mp3');
        this.load.audio('sonidoTerminalInsuficiente', 'videojuego/sounds/entidades/terminal/sfx_terminalInsuficiente.mp3');
        this.load.audio('sonidoTerminalPagoAceptado', 'videojuego/sounds/entidades/terminal/sfx_terminalPagoAceptado.mp3');
        ////

        //// MONEDA
        this.load.audio('sonidoRecogerMoneda', 'videojuego/sounds/sfx_recogerMoneda.mp3');
        ////

        //// GARRARPIÓN
        this.load.audio('sonidoGarrarpionMorir', 'videojuego/sounds/garrarpion/sfx_garrarpionMorir.mp3');
        this.load.audio('sonidoGarrarpionDañado01', 'videojuego/sounds/garrarpion/sfx_garrarpionDañado01.mp3');
        this.load.audio('sonidoGarrarpionDañado02', 'videojuego/sounds/garrarpion/sfx_garrarpionDañado02.mp3');
        this.load.audio('sonidoGarrarpionDañado03', 'videojuego/sounds/garrarpion/sfx_garrarpionDañado03.mp3');
        ////

        //// PUERCOSTUGA
        this.load.audio('sonidoPuercostugaMorir', 'videojuego/sounds/puercostuga/sfx_puercostugaMorir.mp3');
        this.load.audio('sonidoPuercostugaDañada01', 'videojuego/sounds/puercostuga/sfx_puercostugaDañada01.mp3');
        this.load.audio('sonidoPuercostugaDañada02', 'videojuego/sounds/puercostuga/sfx_puercostugaDañada02.mp3');
        ////
    }

    create ()
    {
        this.time.delayedCall(350, () => {
        //Efecto Fade Out.
        this.cameras.main.fadeOut(800, 0, 0, 0);
            this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, (cam, effect) => {
                this.time.delayedCall(1000, () => {
                    this.scene.start('PantallaTitulo');
                });
            });
        });

        this.anims.create({
            key: 'animacionCursorH',
            frames: this.anims.generateFrameNumbers('cursorH', { start: 0, end: 1 }),
            frameRate: 4,
            repeat: -1
        });

        //// ANIMACIÓN DEL CURSOR
        this.anims.create({
            key: 'animacionCursor',
            frames: this.anims.generateFrameNumbers('cursor', { start: 0, end: 1 }),
            frameRate: 4,
            repeat: -1
        });
        ////

        /// ANIMACIONES PROTAGONISTA INTRODUCCIÓN
        this.anims.create({
            key: 'desmayado',
            frames: this.anims.generateFrameNames('marsh', {
                prefix: 'protagonistaDead-',
                suffix: '.png',
                start: 3,
                end: 3
            }),
            frameRate: 1,
            repeat: 0
        });

        this.anims.create({
            key: 'recuperando',
            frames: this.anims.generateFrameNames('marsh', {
                prefix: 'protagonistaRoll-',
                suffix: '.png',
                start: 5,
                end: 5
            }),
            frameRate: 1,
            repeat: 0
        });
        ///

        /// ANIMACIONES PROTAGONISTA SIN ARMA.
        this.anims.create({
            key: 'idle',
            frames: this.anims.generateFrameNames('marsh', {
                prefix: 'protagonistaIdle-',
                suffix: '.png',
                start: 0,
                end: 5,
                zeroPad: 0
            }),
            frameRate: 4,
            repeat: 1
        });

        this.anims.create({
            key: 'walk',
            frames: this.anims.generateFrameNames('marsh', {
                prefix: 'protagonistaWalk-',
                suffix: '.png',
                start: 0,
                end: 7,
                zeroPad: 0
            }),
            frameRate: 8,
            repeat: 1
        });

        this.anims.create({
            key: 'run',
            frames: this.anims.generateFrameNames('marsh', {
                prefix: 'protagonistaRun-',
                suffix: '.png',
                start: 0,
                end: 7,
                zeroPad: 0
            }),
            frameRate: 8,
            repeat: 1
        });

        this.anims.create({
            key: 'jump',
            frames: this.anims.generateFrameNames('marsh', {
                prefix: 'protagonistaJump-',
                suffix: '.png',
                start: 2,
                end: 2,
                zeroPad: 0
            }),
            frameRate: 8,
            repeat: -1
        });

        this.anims.create({
            key: 'fall',
            frames: this.anims.generateFrameNames('marsh', {
                prefix: 'protagonistaFall-',
                suffix: '.png',
                start: 0,
                end: 0,
                zeroPad: 0
            }),
            frameRate: 8,
            repeat: -1
        });

        this.anims.create({
            key: 'roll',
            frames: this.anims.generateFrameNames('marsh', {
                prefix: 'protagonistaRoll-',
                suffix: '.png',
                start: 0,
                end: 5,
                zeroPad: 0
            }),
            frameRate: 10,
            repeat: 0
        });

        this.anims.create({
            key: 'hit',
            frames: this.anims.generateFrameNames('marsh', {
                prefix: 'protagonistaHit-',
                suffix: '.png',
                start: 0,
                end: 0
            }),
            frameRate: 1,
        });

        this.anims.create({
            key: 'death',
            frames: this.anims.generateFrameNames('marsh', {
                prefix: 'protagonistaDead-',
                suffix: '.png',
                start: 0,
                end: 3,
                zeroPad: 0
            }),
            frameRate: 6,
            repeat: 0
        });
        ///////////

        /// ANIMACIONES PROTAGONISTA ARMADO.
        this.anims.create({
            key: 'idleArmado',
            frames: this.anims.generateFrameNames('marshArmado', {
                prefix: 'protagonistaArmadoIdle-',
                suffix: '.png',
                start: 0,
                end: 5,
                zeroPad: 0
            }),
            frameRate: 4,
            repeat: 1
        });

        this.anims.create({
            key: 'walkArmado',
            frames: this.anims.generateFrameNames('marshArmado', {
                prefix: 'protagonistaArmadoWalk-',
                suffix: '.png',
                start: 0,
                end: 7,
                zeroPad: 0
            }),
            frameRate: 8,
            repeat: 1
        });

        this.anims.create({
            key: 'runArmado',
            frames: this.anims.generateFrameNames('marshArmado', {
                prefix: 'protagonistaArmadoRun-',
                suffix: '.png',
                start: 0,
                end: 7,
                zeroPad: 0
            }),
            frameRate: 8,
            repeat: 1
        });

        this.anims.create({
            key: 'jumpArmado',
            frames: this.anims.generateFrameNames('marshArmado', {
                prefix: 'protagonistaArmadoJump-',
                suffix: '.png',
                start: 2,
                end: 2,
                zeroPad: 0
            }),
            frameRate: 8,
            repeat: -1
        });

        this.anims.create({
            key: 'fallArmado',
            frames: this.anims.generateFrameNames('marshArmado', {
                prefix: 'protagonistaArmadoFall-',
                suffix: '.png',
                start: 0,
                end: 0,
                zeroPad: 0
            }),
            frameRate: 8,
            repeat: -1
        });

        this.anims.create({
            key: 'hitArmado',
            frames: this.anims.generateFrameNames('marshArmado', {
                prefix: 'protagonistaArmadoHit-',
                suffix: '.png',
                start: 0,
                end: 1,
                zeroPad: 0
            }),
            frameRate: 2,
            repeat: 1
        });
        ///////////

        //// ANIMACIONES ENEMIGOS
        // PUERCOSTUGA
        this.anims.create({
            key: 'puercostugaWalk',
            frames: this.anims.generateFrameNames('puercostuga', {
                prefix: 'PuercostugaWalk-',
                suffix: '.png',
                start: 0,
                end: 3,
                zeroPad: 0
            }),
            frameRate: 4,
            repeat: -1
        });

        this.anims.create({
            key: 'puercostugaHit',
            frames: this.anims.generateFrameNames('puercostuga', {
                prefix: 'PuercostugaHit-',
                suffix: '.png',
                start: 0,
                end: 0,
                zeroPad: 0
            }),
            frameRate: 6,
            repeat: 0
        });

        this.anims.create({
            key: 'puercostugaDeath',
            frames: this.anims.generateFrameNames('puercostuga', {
                prefix: 'PuercostugaDeath-',
                suffix: '.png',
                start: 0,
                end: 5,
                zeroPad: 0
            }),
            frameRate: 8,
            repeat: 0
        });

        // GARRARPIÓN
        this.anims.create({
            key: 'GarrarpionIdle',
            frames: this.anims.generateFrameNames('garrarpion', {
                prefix: 'GarrarpionIdle-',
                suffix: '.png',
                start: 0,
                end: 3,
                zeroPad: 0
            }),
            frameRate: 4,
            repeat: -1
        });

        this.anims.create({
            key: 'GarrarpionWalk',
            frames: this.anims.generateFrameNames('garrarpion', {
                prefix: 'GarrarpionWalk-',
                suffix: '.png',
                start: 0,
                end: 3,
                zeroPad: 0
            }),
            frameRate: 4,
            repeat: -1
        });

        this.anims.create({
            key: 'GarrarpionHit',
            frames: this.anims.generateFrameNames('garrarpion', {
                prefix: 'GarrarpionHit-',
                suffix: '.png',
                start: 0,
                end: 0,
                zeroPad: 0
            }),
            frameRate: 6,
            repeat: 0
        });

        this.anims.create({
            key: 'GarrarpionAttack',
            frames: this.anims.generateFrameNames('garrarpion', {
                prefix: 'GarrarpionAttack-',
                suffix: '.png',
                start: 0,
                end: 5,
                zeroPad: 0
            }),
            frameRate: 6,
            repeat: 0
        });

        this.anims.create({
            key: 'GarrarpionDeath',
            frames: this.anims.generateFrameNames('garrarpion', {
                prefix: 'GarrarpionDeath-',
                suffix: '.png',
                start: 0,
                end: 3,
                zeroPad: 0
            }),
            frameRate: 6,
            repeat: 0
        });
        ///////////

        //// ANIMACIONES EFECTOS ESPECIALES
        // EFECTO DISPARO LASER
        this.anims.create({
            key: 'efectoDisparoLaser',
            frames: this.anims.generateFrameNames('efectoDisparoLaser', {
                prefix: 'efectoDisparoLaser-',
                suffix: '.png',
                start: 0,
                end: 3,
                zeroPad: 0
            }),
            frameRate: 24,
            repeat: 0
        });
        // EFECTO IMPACTO LASER
        this.anims.create({
            key: 'impactoLaser',
            frames: this.anims.generateFrameNames('impactoLaser', {
                prefix: 'impactoLaser-',
                suffix: '.png',
                start: 0,
                end: 8,
                zeroPad: 0
            }),
            frameRate: 24,
            repeat: 0
        });
        ///////////

        //// ANIMACIONES FLECHAS MOVIMIENTO
        this.anims.create({
            key: 'flechaARRIBA',
            frames: this.anims.generateFrameNumbers('teclasMovimiento', { start: 12, end: 13 }),
            frameRate: 2,
            repeat: -1
        });
        this.anims.create({
            key: 'flechaIZQUIERDA',
            frames: this.anims.generateFrameNumbers('teclasMovimiento', { start: 4, end: 5 }),
            frameRate: 2,
            repeat: -1
        });
        this.anims.create({
            key: 'flechaABAJO',
            frames: this.anims.generateFrameNumbers('teclasMovimiento', { start: 0, end: 1 }),
            frameRate: 2,
            repeat: -1
        });
        this.anims.create({
            key: 'flechaDERECHA',
            frames: this.anims.generateFrameNumbers('teclasMovimiento', { start: 8, end: 9 }),
            frameRate: 2,
            repeat: -1
        });
        ////
        
        //// ANIMACIONES TECLAS MOVIMIENTO
        this.anims.create({
            key: 'teclaW',
            frames: this.anims.generateFrameNumbers('teclasMovimiento', { start: 14, end: 15 }),
            frameRate: 2,
            repeat: -1
        });
        this.anims.create({
            key: 'teclaA',
            frames: this.anims.generateFrameNumbers('teclasMovimiento', { start: 6, end: 7 }),
            frameRate: 2,
            repeat: -1
        });
        this.anims.create({
            key: 'teclaS',
            frames: this.anims.generateFrameNumbers('teclasMovimiento', { start: 2, end: 3 }),
            frameRate: 2,
            repeat: -1
        });
        this.anims.create({
            key: 'teclaD',
            frames: this.anims.generateFrameNumbers('teclasMovimiento', { start: 10, end: 11 }),
            frameRate: 2,
            repeat: -1
        });
        ////

        //// ANIMACIONES OTRAS TECLAS
        this.anims.create({
            key: 'teclaE',
            frames: this.anims.generateFrameNumbers('teclaInteraccion', { start: 0, end: 1 }),
            frameRate: 2,
            repeat: -1
        });
        this.anims.create({
            key: 'teclaSHIFT',
            frames: this.anims.generateFrameNumbers('teclaCorrer', { start: 0, end: 1 }),
            frameRate: 2,
            repeat: -1
        });
        this.anims.create({
            key: 'teclaP',
            frames: this.anims.generateFrameNumbers('teclasDisparo', { start: 0, end: 1 }),
            frameRate: 2,
            repeat: -1
        });
        this.anims.create({
            key: 'teclaZ',
            frames: this.anims.generateFrameNumbers('teclasDisparo', { start: 2, end: 3 }),
            frameRate: 2,
            repeat: -1
        });
        ////

        //// ANIMACIONES DE LA PUERTA LATERAL
        this.anims.create({
            key: 'cerrada',
            frames: [ { key: 'puertaLateral', frame: 0 } ],
            frameRate: 20
        });

        this.anims.create({
            key: 'accesoDenegado',
            frames: this.anims.generateFrameNumbers('puertaLateral', { start: 1, end: 4 }),
            frameRate: 8,
            repeat: -1
        });

        this.anims.create({
            key: 'tarjetaUtilizada',
            frames: this.anims.generateFrameNumbers('puertaLateral', { start: 5, end: 8 }),
            frameRate: 8,
            repeat: 1
        });

        this.anims.create({
            key: 'abrir',
            frames: this.anims.generateFrameNumbers('puertaLateral', { start: 9, end: 15 }),
            frameRate: 8
        });
        ////

        //// CRUZ O CIRCULO
        this.anims.create({
            key: 'cruz',
            frames: [ { key: 'cruzCirculo', frame: 0 } ],
            frameRate: 20
        });

        this.anims.create({
            key: 'circulo',
            frames: [ { key: 'cruzCirculo', frame: 1 } ],
            frameRate: 20
        });
        ////

        //// ANIMACIONES EJEMPLO PROTAGONISTA SIN ARMA.
        this.anims.create({
            key: 'idleEjemplo',
            frames: this.anims.generateFrameNames('marsh', {
                prefix: 'protagonistaIdle-',
                suffix: '.png',
                start: 0,
                end: 0,
            }),
            frameRate: 1,
            repeat: 0
        });

        this.anims.create({
            key: 'walkEjemplo',
            frames: this.anims.generateFrameNames('marsh', {
                prefix: 'protagonistaWalk-',
                suffix: '.png',
                start: 7,
                end: 7
            }),
            frameRate: 1,
            repeat: 0
        });

        this.anims.create({
            key: 'runEjemplo',
            frames: this.anims.generateFrameNames('marsh', {
                prefix: 'protagonistaRun-',
                suffix: '.png',
                start: 6,
                end: 6
            }),
            frameRate: 1,
            repeat: 0
        });

        this.anims.create({
            key: 'jumpEjemplo',
            frames: this.anims.generateFrameNames('marsh', {
                prefix: 'protagonistaJump-',
                suffix: '.png',
                start: 2,
                end: 2,
                zeroPad: 0
            }),
            frameRate: 8,
            repeat: -1
        });

        this.anims.create({
            key: 'rollEjemplo',
            frames: this.anims.generateFrameNames('marsh', {
                prefix: 'protagonistaRoll-',
                suffix: '.png',
                start: 1,
                end: 1
            }),
            frameRate: 1,
            repeat: 0
        });

        this.anims.create({
            key: 'deathEjemplo',
            frames: this.anims.generateFrameNames('marsh', {
                prefix: 'protagonistaDead-',
                suffix: '.png',
                start: 3,
                end: 3
            }),
            frameRate: 1,
            repeat: 0
        });
        ////

        /// ANIMACIONES EJEMPLO PROTAGONISTA ARMADO.
        this.anims.create({
            key: 'idleArmadoEjemplo',
            frames: this.anims.generateFrameNames('marshArmado', {
                prefix: 'protagonistaArmadoIdle-',
                suffix: '.png',
                start: 0,
                end: 0
            }),
            frameRate: 1,
            repeat: 0
        });
        ////

        //// ANIMACIONES EJEMPLO DEL COFRE
        this.anims.create({
            key: 'cerrado',
            frames: [ { key: 'cofreGrande', frame: 0 } ],
            frameRate: 20
        });
        ////

        //// ANIMACIONES EJEMPLO ENEMIGOS
        this.anims.create({
            key: 'puercostugaIdleEjemplo',
            frames: this.anims.generateFrameNames('puercostuga', {
                prefix: 'PuercostugaWalk-',
                suffix: '.png',
                start: 0,
                end: 0
            }),
            frameRate: 1,
            repeat: 0
        });

        this.anims.create({
            key: 'GarrarpionIdleEjemplo',
            frames: this.anims.generateFrameNames('garrarpion', {
                prefix: 'GarrarpionIdle-',
                suffix: '.png',
                start: 0,
                end: 0
            }),
            frameRate: 1,
            repeat: 0
        });
        ////

        //// ANIMACIONES EJEMPLO EFECTOS ESPECIALES
        this.anims.create({
            key: 'efectoDisparoLaserEjemplo',
            frames: this.anims.generateFrameNames('efectoDisparoLaser', {
                prefix: 'efectoDisparoLaser-',
                suffix: '.png',
                start: 1,
                end: 1
            }),
            frameRate: 1,
            repeat: 0
        });
        ////

        //// ANIMACIONES DE LA PLATAFORMA
        this.anims.create({
            key: 'activada',
            frames: this.anims.generateFrameNumbers('plataforma', { start: 6, end: 11 }),
            frameRate: 3,
            repeat: -1
        });

        this.anims.create({
            key: 'desactivada',
            frames: this.anims.generateFrameNumbers('plataforma', { start: 0, end: 5 }),
            frameRate: 3,
            repeat: -1
        });
        ////

        //// ANIMACIONES DE LA TERMINAL
        this.anims.create({
            key: 'terminalDesactivada',
            frames: [ { key: 'terminal', frame: 0 } ],
            frameRate: 20
        });

        this.anims.create({
            key: 'terminalActivada',
            frames: this.anims.generateFrameNumbers('terminal', { start: 1, end: 3 }),
            frameRate: 4,
            repeat: -1
        });

        this.anims.create({
            key: 'insuficiente',
            frames: [ { key: 'terminal', frame: 4 } ],
            frameRate: 20
        });

        this.anims.create({
            key: 'pagado',
            frames: [ { key: 'terminal', frame: 5 } ],
            frameRate: 20
        });
        ////
    }

    update (time, delta)
    {

    }
}