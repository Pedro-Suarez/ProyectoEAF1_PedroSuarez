import { Scene } from 'phaser';
import { Puercostuga } from '../personajes/puercostuga.js';
import { Garrarpion } from '../personajes/garrarpion.js';

import * as Phaser from 'phaser';

export class Game extends Scene
{
    constructor ()
    {
        super('Game');

        this.puntajeMonedas = 0;
        this.balasActuales = 6;
        this.jugadorHp = 6;

        this.balasActuales = 6;
        this.balasMaximas = 6;
        this.recargandoArma = false;

        this.barraVidaAncho = 160;
        this.barraStaminaAncho = 144;
    }

    preload ()
    {
        this.load.setPath('assets');

        // Cargar la fuente bitmap.
        this.load.bitmapFont('kubasta', 'videojuego/fonts/Kubasta.png', 'videojuego/fonts/Kubasta.xml');

        // Cargar mapa de prueba con su tilemap.
        this.load.image('tilesetTest', 'videojuego/maps/tilesetTest.png');
        this.load.tilemapTiledJSON('tilemap', 'videojuego/maps/mapaPrueba.json');

        // Cargar spritesheets del protagonista y el sprite de su colisión.
        this.load.atlas('marsh', 'videojuego/sprites/personajes/protagonista/Protagonista.png', 'videojuego/sprites/personajes/protagonista/Protagonista.json');
        this.load.atlas('marshArmado', 'videojuego/sprites/personajes/protagonista/ProtagonistaArmado.png', 'videojuego/sprites/personajes/protagonista/ProtagonistaArmado.json');
        this.load.image('marshColision', 'videojuego/sprites/personajes/protagonista/protaColision.png');

        // Cargar sprite de las monedas.
        this.load.image('moneda', 'videojuego/sprites/moneda.png');

        // Cargar sprites y spritesheets de efectos especiales.
        this.load.image('laser', 'videojuego/vfx/laser.png');
        this.load.atlas('efectoDisparoLaser', 'videojuego/vfx/efectoDisparoLaser.png', 'videojuego/vfx/efectoDisparoLaser.json');
        this.load.atlas('impactoLaser', 'videojuego/vfx/impactoLaser.png', 'videojuego/vfx/impactoLaser.json');

        // Cargar spritesheets de los enemigos.
        this.load.atlas('puercostuga', 'videojuego/sprites/personajes/puercostuga/Puercostuga.png', 'videojuego/sprites/personajes/puercostuga/Puercostuga.json');
        this.load.atlas('garrarpion', 'videojuego/sprites/personajes/garrarpion/Garrarpion.png', 'videojuego/sprites/personajes/garrarpion/Garrarpion.json');

        // Cargar música.
        this.load.audio('musicaAmbiente01', 'videojuego/music/mus_aleatorio01.wav');
        this.load.audio('musicaAmbiente02', 'videojuego/music/mus_aleatorio02.wav');
        this.load.audio('musicaGameOver', 'videojuego/music/mus_pantallaGameOver.wav');

        // Cargar efectos de sonido.
        //// JUGADOR
        this.load.audio('sonidoJugadorPisadaMetal01', 'videojuego/sounds/protagonista/footsteps/sfx_jugadorPisadaMetal01.wav');
        this.load.audio('sonidoJugadorPisadaMetal02', 'videojuego/sounds/protagonista/footsteps/sfx_jugadorPisadaMetal02.wav');
        this.load.audio('sonidoJugadorPisadaMetal03', 'videojuego/sounds/protagonista/footsteps/sfx_jugadorPisadaMetal03.wav');

        this.load.audio('sonidoJugadorSaltoRopa', 'videojuego/sounds/protagonista/sfx_jugadorSalto.wav');
        this.load.audio('sonidoJugadorRodandoRopa', 'videojuego/sounds/protagonista/sfx_jugadorRodandoRopa.wav');
        this.load.audio('sonidoJugadorRodandoWoosh', 'videojuego/sounds/protagonista/sfx_jugadorRodandoWoosh.wav');
        this.load.audio('sonidoJugadorDañado', 'videojuego/sounds/protagonista/sfx_jugadorDañado.wav');
        this.load.audio('sonidoJugadorDañadoSerio', 'videojuego/sounds/protagonista/sfx_jugadorDañadoSerio.mp3');
        this.load.audio('sonidoJugadorGolpeadoDebil', 'videojuego/sounds/protagonista/sfx_jugadorGolpeadoDebil.mp3');
        this.load.audio('sonidoJugadorGolpeadoFuerte', 'videojuego/sounds/protagonista/sfx_jugadorGolpeadoFuerte.mp3');
        this.load.audio('sonidoJugadorPinchos', 'videojuego/sounds/protagonista/sfx_jugadorPinchos.mp3');
        this.load.audio('sonidoJugadorMorir', 'videojuego/sounds/protagonista/sfx_jugadorMorir.wav');

        this.load.audio('sonidoProyectilDisparo', 'videojuego/sounds/protagonista/sfx_proyectilDisparo.mp3');
        this.load.audio('sonidoProyectilDisparoFallo01', 'videojuego/sounds/sfx_proyectilDisparoFallo01.mp3');
        this.load.audio('sonidoProyectilDisparoFallo02', 'videojuego/sounds/sfx_proyectilDisparoFallo02.mp3');
        this.load.audio('sonidoProyectilDisparoFallo03', 'videojuego/sounds/sfx_proyectilDisparoFallo03.mp3');
        this.load.audio('sonidoJugadorRecargando', 'videojuego/sounds/protagonista/sfx_jugadorRecargando.mp3');
        this.load.audio('sonidoJugadorRecargaLista', 'videojuego/sounds/protagonista/sfx_jugadorRecargaLista.mp3');
        this.load.audio('sonidoProyectilContacto', 'videojuego/sounds/protagonista/sfx_proyectilContacto.wav');

        //// MONEDA
        this.load.audio('sonidoRecogerMoneda', 'videojuego/sounds/sfx_recogerMoneda.wav');

        //// ENEMIGOS (GENERAL)
        this.load.audio('sonidoDañoEnemigo', 'videojuego/sounds/sfx_dañoEnemigo.mp3');

        //// GARRARPIÓN
        this.load.audio('sonidoGarrarpionMorir', 'videojuego/sounds/garrarpion/sfx_garrarpionMorir.mp3');
        this.load.audio('sonidoGarrarpionDañado01', 'videojuego/sounds/garrarpion/sfx_garrarpionDañado01.mp3');
        this.load.audio('sonidoGarrarpionDañado02', 'videojuego/sounds/garrarpion/sfx_garrarpionDañado02.mp3');
        this.load.audio('sonidoGarrarpionDañado03', 'videojuego/sounds/garrarpion/sfx_garrarpionDañado03.mp3');

        //// PUERCOSTUGA
        this.load.audio('sonidoPuercostugaMorir', 'videojuego/sounds/puercostuga/sfx_puercostugaMorir.wav');
        this.load.audio('sonidoPuercostugaDañada01', 'videojuego/sounds/puercostuga/sfx_puercostugaDañada01.wav');
        this.load.audio('sonidoPuercostugaDañada02', 'videojuego/sounds/puercostuga/sfx_puercostugaDañada02.wav');
    }

    create ()
    {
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
                end: 1,
                zeroPad: 0
            }),
            frameRate: 2,
            repeat: 1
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
        /// PUERCOSTUGA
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

        /// GARRARPIÓN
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
        /// EFECTO DISPARO LASER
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
        /// EFECTO IMPACTO LASER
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

        //Configuración de la cámara.
        this.cameras.main.setBounds(0, 0, 1280, 720);
        this.physics.world.setBounds(0, 0, 1280, 720);
        this.cameras.main.setZoom(4);

        //// Variables para cargar el mapa de prueba.
        var map = this.make.tilemap({key: 'tilemap'});
        var tileset = map.addTilesetImage('tilesetPrueba', 'tilesetTest');
        this.floor = map.createLayer('floor', tileset);
        this.capaMonedas = map.getObjectLayer('coins');

        //// Las tilas que tengan la propiedad personalizada "collision:true" tendrán colisiones.
        this.floor.setCollisionByProperty({ collision:true });
        this.floor.setPosition(0, 0);
        //

        this.barraVidaAncho = 160;
        this.registry.set('controlVida', this.barraVidaAncho);

        this.barraStaminaAncho = 144,
        this.registry.set('controlStamina', this.barraStaminaAncho);

        this.registry.set('balas', "x" + this.balasActuales + "/" + this.balasMaximas); // Guardar la cantidad máxima de balas del arma en el Game Registry.

        // Variables.
        this.pausado = false;
        this.armado = true;
        this.jugadorCaminando = false;
        this.jugadorCorriendo = false;
        this.jugadorDañado = false;
        this.jugadorSaltando = false;
        this.jugadorRodando = false;
        this.direccionRoll = false;
        this.mantVelocidadRoll = false;
        this.frenoVelocidadRoll = false;
        this.rollCompletado = false;
        this.permitirSaltoConInercia = false;

        this.jugadorHp = 6;
        this.offsetSpriteMarsh = 0;
        this.dead = false;

        this.registry.set('puntaje', this.puntajeMonedas); // Guardar el puntaje de las monedas en el Game Registry.
        this.scene.launch('InterfazDeUsuario'); // Lanzar la escena de la interfaz de usuario de forma paralela con la escena del juego.

        // Música.
        this.musicaAmbiente = ['musicaAmbiente01', 'musicaAmbiente02'];
        this.musicaGameOver = this.sound.add('musicaGameOver');

        this.elegirMusicaAmbiente = Phaser.Math.RND.pick(this.musicaAmbiente); // Se escoge un valor aleatorio del array.

        this.musicaAmbienteAleatoria = this.sound.add(this.elegirMusicaAmbiente, {
            volume: 0.9,
            loop: true
        }); // La música de ambiente se escoge de forma aleatoria.
        //

        this.musicaAmbienteAleatoria.play(); // Reproducir música de ambiente.

        //// Efectos de sonido.
        this.tiempoUltimoPaso = 0;
        // JUGADOR
        this.sonidosPisadas = ['sonidoJugadorPisadaMetal01', 'sonidoJugadorPisadaMetal02', 'sonidoJugadorPisadaMetal03'];

        this.sonidoJugadorSaltoRopa = this.sound.add('sonidoJugadorSaltoRopa');
        this.sonidoJugadorGolpeadoDebil = this.sound.add('sonidoJugadorGolpeadoDebil');
        this.sonidoJugadorGolpeadoFuerte = this.sound.add('sonidoJugadorGolpeadoFuerte');
        this.sonidoJugadorPinchos = this.sound.add('sonidoJugadorPinchos');
        this.sonidoJugadorMorir = this.sound.add('sonidoJugadorMorir');
        this.sonidoRodandoRopa = this.sound.add('sonidoJugadorRodandoRopa');
        this.sonidoRodandoWoosh = this.sound.add('sonidoJugadorRodandoWoosh');

        this.sonidoProyectilDisparo = this.sound.add('sonidoProyectilDisparo');
        this.sonidosProyectilDisparoFallo = ['sonidoProyectilDisparoFallo01', 'sonidoProyectilDisparoFallo02', 'sonidoProyectilDisparoFallo03'];
        this.sonidoJugadorRecargando = this.sound.add('sonidoJugadorRecargando');
        this.sonidoProyectilContacto = this.sound.add('sonidoProyectilContacto');

        // ENEMIGOS (GENERAL)
        this.sonidoDañoEnemigo = this.sound.add('sonidoDañoEnemigo');

        // MONEDA
        this.sonidoRecogerMoneda = this.sound.add('sonidoRecogerMoneda');
        ////

        //// PROTAGONISTA.
        // Sprite animado.
        this.marsh = this.add.sprite(160, 90, 'marsh');
        this.marsh.setOrigin(0.5, 1);

        // Señuelo que sirve de colisión.
        this.marshColision = this.physics.add.sprite(160, 90, null);
        //setSize y setOffset de aparición.
        this.marshColision.setSize(9, 23);
        this.marshColision.setOffset(9, 0);

        this.marshColision.setCollideWorldBounds(true);
        this.marshColision.setVisible(false);
        // Colisión del jugador con la capa del suelo.
        this.physics.add.collider(this.marshColision, this.floor);
        // Hacer que la cámara siga al jugador.
        this.cameras.main.startFollow(this.marshColision, true, 1, 1);

        //// MONEDAS.
        this.grupoMonedas = this.physics.add.staticGroup(); // Grupo donde se añadirán las monedas.

        this.capaMonedas.objects.forEach(object => { // Acceder y recorrer la lista de objetos dentro de la capa de objetos.
            let obj = this.grupoMonedas.create(object.x + 4, object.y + 4, "moneda");

            obj.setOrigin(0.5); // Poner su origen en el centro.
            obj.setSize(10, 10); // Cambiar el tamaño de la colisión de las monedas.
        })

        this.physics.add.overlap(this.marshColision, this.grupoMonedas, (colisionJugador, moneda) => { // Detección de sobreposición entre Jugador y Moneda.
            this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

            this.sound.play('sonidoRecogerMoneda', {
                volume: 0.3,
                detune: this.cambioAleatorioPitchSonidos
            }); // Efecto de sonido de recolección de monedas.

            this.puntajeMonedas++; // Incrementar por 1 el valor actual del puntaje de las monedas.
            this.registry.set('puntaje', this.puntajeMonedas); // Guardar el puntaje actual de las monedas en el Game Registry.

            moneda.destroy();
        }, null, this);

        //// LÁSERS Y EFECTO DE DISPARO.
        this.lasers = this.physics.add.group();

        // Gráfico del efecto de disparo.
        this.efectoDisparoLaser = this.add.sprite(0, 0, 'efectoDisparoLaser');
        this.efectoDisparoLaser.setVisible(false);

        this.ultimaBalaDisparada = 0;

        //// ENEMIGOS.
        // Lista de enemigos.
        this.grupoEnemigos = this.physics.add.group(); // **
        this.enemigos = [];

        //// IMPACTO DEL LÁSER AQUÍ PARA QUE CUBRA LOS ENEMIGOS.
        // Gráfico del efecto de disparo.
        this.impactoLaser = this.physics.add.group();

        // Creación y posición de los enemigos utilizando la capa de objetos 'spawn' del mapa.
        // PUERCOSTUGA
        map.getObjectLayer('spawn').objects.forEach(obj => {
            // Comprueba si en la capa de objetos 'spawn' hay marcadores de 'puercostuga' para instanciarlos en su posición.
            if (obj.name === 'puercostuga') {
                const puercostuga = new Puercostuga(this, obj.x, obj.y, this.floor);
                
                // Colisión con el suelo.
                this.physics.add.collider(puercostuga.puercostugaColision, this.floor);

                this.grupoEnemigos.add(puercostuga.puercostugaColision);

                // Añadir las puercostugas a la lista de enemigos.
                this.enemigos.push(puercostuga);
            }

            // Comprueba si en la capa de objetos 'spawn' hay marcadores de 'garrarpion' para instanciarlos en su posición.
            if (obj.name === 'garrarpion') {
                const garrarpion = new Garrarpion(this, obj.x, obj.y, this.floor);
                
                // Colisión con el suelo.
                this.physics.add.collider(garrarpion.garrarpionColision, this.floor);

                this.grupoEnemigos.add(garrarpion.garrarpionColision);

                // Añadir los garrarpiones a la lista de enemigos.
                this.enemigos.push(garrarpion);
            }
        });

        // Este evento comprueba que la animación de 'roll' se haya completado para activar un boolean que indique que el proceso de 'roll' se ha completado.
        this.marsh.on(Phaser.Animations.Events.ANIMATION_COMPLETE_KEY + 'roll', function () {
            this.rollCompletado = true;
        }, this);

        this.marsh.on('animationupdate', (anim, frame) => {
            // Verificamos primero si la animación que está sonando es la de 'roll'.
            if (anim.key === 'roll') {
                //Si lo es, se comprueban los frames. En los frames 5 y 6, se permitirá el salto con inercia. Más allá de estos dos, no será posible.
                if (frame.index === 5 || frame.index === 6) {
                    this.permitirSaltoConInercia = true;
                } else {
                    this.permitirSaltoConInercia = false;
                }
            }
        });

        // Detección de sobreposición entre Proyectil y Plataformas.
        this.physics.add.collider(this.lasers, this.floor, (laser) => { // **
            this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

            this.sound.play('sonidoProyectilContacto', {
                volume: 0.6,
                detune: this.cambioAleatorioPitchSonidos
            }); // Efecto de sonido de la colisión del proyectil.

            // Dependiendo de la dirección en la que esté mirando el gráfico del protagonista, se añaden o se restan coordenadas a la variable 'creacionLaserX'.
            if (this.marsh.flipX) {
                // Hacer aparecer una iteración en unas coordenadas determinadas.
                var graficoImpactoLaser = this.impactoLaser.create(laser.x - 12, laser.y - 3, 'impactoLaser');
            } else {
                // Hacer aparecer una iteración en unas coordenadas determinadas.
                var graficoImpactoLaser = this.impactoLaser.create(laser.x + 12, laser.y - 3, 'impactoLaser');
            }

            // Establecer la textura del impacto.
            graficoImpactoLaser.setTexture('impactoLaser');
            // Hacer visible el impacto del láser.
            graficoImpactoLaser.setVisible(true);
            // Hacer que el impacto no se vea afectado por la gravedad.
            graficoImpactoLaser.body.setAllowGravity(false);
            // Reproducir la animación del impacto del láser. 
            graficoImpactoLaser.anims.play('impactoLaser', false);
            // Reducir el tamaño de la textura del impacto del láser.
            graficoImpactoLaser.setScale(0.8);
            // Establecer la dirección del gráfico del impacto del láser según la dirección del gráfico del jugador.
            graficoImpactoLaser.flipX = this.marsh.flipX;

            graficoImpactoLaser.once('animationcomplete-impactoLaser', () => {
                graficoImpactoLaser.destroy();
            });

            laser.destroy();
        }, null, this);

        // Detección de sobreposición entre Proyectil e Instancia de puercostuga.
        this.physics.add.overlap(this.lasers, this.grupoEnemigos, (laser, colisionEnemigo) => { // **
            this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

            this.sound.play('sonidoProyectilContacto', {
                volume: 0.6,
                detune: this.cambioAleatorioPitchSonidos
            }); // Efecto de sonido de la colisión del proyectil.

            this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

            this.sound.play('sonidoDañoEnemigo', {
                volume: 0.7,
                detune: this.cambioAleatorioPitchSonidos
            }); // Efecto de sonido de daño de los enemigos en general.

            // Dependiendo de la dirección en la que esté mirando el gráfico del protagonista, se añaden o se restan coordenadas a la variable 'creacionLaserX'.
            if (this.marsh.flipX) {
                // Hacer aparecer una iteración en unas coordenadas determinadas.
                var graficoImpactoLaser = this.impactoLaser.create(laser.x - 12, laser.y - 3, 'impactoLaser');
            } else {
                // Hacer aparecer una iteración en unas coordenadas determinadas.
                var graficoImpactoLaser = this.impactoLaser.create(laser.x + 12, laser.y - 3, 'impactoLaser');
            }

            // Establecer la textura del impacto.
            graficoImpactoLaser.setTexture('impactoLaser');
            // Hacer visible el impacto del láser.
            graficoImpactoLaser.setVisible(true);
            // Hacer que el impacto no se vea afectado por la gravedad.
            graficoImpactoLaser.body.setAllowGravity(false);
            // Reproducir la animación del impacto del láser. 
            graficoImpactoLaser.anims.play('impactoLaser', false);
            // Reducir el tamaño de la textura del impacto del láser.
            graficoImpactoLaser.setScale(0.8);
            // Establecer la dirección del gráfico del impacto del láser según la dirección del gráfico del jugador.
            graficoImpactoLaser.flipX = this.marsh.flipX;

            graficoImpactoLaser.once('animationcomplete-impactoLaser', () => {
                graficoImpactoLaser.destroy();
            });

            laser.destroy();
            if (colisionEnemigo.daño) {
                colisionEnemigo.daño(5);
            }
        }, null, this);

        // Detección de colisión entre el Jugador y la instancia de un enemigo.
        this.physics.add.overlap(this.marshColision, this.grupoEnemigos, (colisionJugador, colisionEnemigo) => { // **
            this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

            if (this.jugadorDañado == true || this.jugadorInvFrames == true) return; // Si el jugador ya fue dañado o tiene los frames de invencibilidad, se ignora la detección y todo su proceso.

            this.jugadorCayendo = colisionJugador.body.velocity.y > 0; // Detectar si el jugador está cayendo.
            this.jugadorEncimaEnemigo = colisionJugador.y < colisionEnemigo.y; // Detectar si el jugador se encuentra encima del enemigo.

            this.jugadorDañado = true; // Establecer que el jugador fue dañado.
            this.jugadorRodando = false; // Detener el proceso de rodar.
            this.rollCompletado = false; // Detener el proceso de rodar.

            let instanciaEnemigo = this.enemigos.find(e => e.puercostugaColision === colisionEnemigo || e.garrarpionColision === colisionEnemigo); // **
            this.dañoDobleAlCaerEncima = instanciaEnemigo.hacerDañoDobleAlCaerEncima;

            if (this.jugadorCayendo && this.jugadorEncimaEnemigo && this.dañoDobleAlCaerEncima) { // Comprobación para ver si el jugador está cayendo y se encuentra encima de un enemigo cuando sus colisiones entran en contacto.
                this.sound.play('sonidoJugadorPinchos', {
                    volume: 0.8,
                    detune: this.cambioAleatorioPitchSonidos
                }); // Efecto de sonido de golpe débil al jugador.

                this.multiplicadorDaño = 2;
                this.jugadorHp -= 2;
            } else {
                this.sound.play('sonidoJugadorGolpeadoDebil', {
                    volume: 0.8,
                    detune: this.cambioAleatorioPitchSonidos
                }); // Efecto de sonido de golpe débil al jugador.

                this.multiplicadorDaño = 1;
                this.jugadorHp -= 1;
            }

            this.bajarBarraVida();
            this.cameras.main.shake(200, 0.0006); // La cámara se sacude durante 200ms para emfatizar más el impacto.

            this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

            console.log("Auch! Eso debió doler!");
            console.log(this.jugadorHp);

            if (this.jugadorHp <= 0) {
                this.dead = true; // Se declara muerto al jugador.
                this.marshColision.body.setVelocityX(0); // Se detiene por completo en la coordenada X.

                this.musicaAmbienteAleatoria.stop(); // Se detiene en seco la música de ambiente.

                this.sound.play('sonidoJugadorMorir', {
                    volume: 0.4,
                    detune: this.cambioAleatorioPitchSonidos
                }); // Efecto de sonido de muerte.

                this.marsh.anims.play('death', false); // Se reproduce la animación de muerte.

                this.marsh.once('animationcomplete-death', () => { // ** Comprueba si la animación de 'death' se ha reproducido una vez.
                    this.musicaGameOver.setVolume(0.9);
                    this.musicaGameOver.setLoop(true);
                    this.musicaGameOver.play(); // Reproducir música de game over.
                    this.time.delayedCall(500, () => {
                        this.cameras.main.fadeOut(1500, 0, 21, 18);
                        this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, (cam, effect) => {
                            this.time.delayedCall(200, () => {
                                //this.scene.start('GameOver'); // Cuando se realice la pantalla de GameOver, se pondrá aquí esta línea de código.
                            });
                        });
                    });
                });
            } else {
                if (this.multiplicadorDaño == 1) {
                    this.sound.play('sonidoJugadorDañado', {
                        volume: 0.5,
                        detune: this.cambioAleatorioPitchSonidos
                    }); // Efecto de sonido de daño ligero al jugador.
                } else {
                    this.sound.play('sonidoJugadorDañadoSerio', {
                        volume: 0.5,
                        detune: this.cambioAleatorioPitchSonidos
                    }); // Efecto de sonido de daño severo al jugador.
                }

                // Movimiento de retroceso al recibir daño.
                var VelocidadRetrocesoX = colisionJugador.x > colisionEnemigo.x ? 90 : -90;
                this.marshColision.body.setVelocityY(-45);
                this.marshColision.body.setVelocityX(VelocidadRetrocesoX);

                if (this.marsh.flipX) {
                    this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                    this.marshColision.setOffset(9, 0); // AJUSTES DE COLISIONES.
                } else {
                    this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                    this.marshColision.setOffset(12, 0); // AJUSTES DE COLISIONES.
                }

                // Delay obligatorio de 400 ms.
                this.time.delayedCall(400, () => {
                    //Se llama la función para activar los frames de invencibilidad del jugador.
                    this.framesInvencibilidad();
                    // Se detiene el proceso de daño del jugador.
                    this.jugadorDañado = false;
                });
            }
        }, null, this);

        // Detección de ciertas teclas del teclado.
        this.teclasTeclado = this.input.keyboard.createCursorKeys();
        this.teclasTeclado.w = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
        this.teclasTeclado.a = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.teclasTeclado.d = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
        this.teclasTeclado.shift = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT);
        this.teclasTeclado.x = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.X);
        this.teclasTeclado.z = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Z);
        this.teclasTeclado.enter = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER);
        this.teclasTeclado.esc = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);
        this.teclasTeclado.p = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.P);
        this.teclasTeclado.r = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.R);
        // TEMPORAL!!
        this.teclasTeclado.h = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.H);
    }

    // Función para activar los frames de invencibilidad del jugador.
    framesInvencibilidad() {
        if (this.jugadorInvFrames == true) return; // Si ya se activaron los frames de invencibilidad, se ignoran las llamadas de la función.

        // Se activa y el jugador es invencible por unos instantes.
        this.jugadorInvFrames = true;

        this.tweens.add ({
            targets: this.marsh,
            alpha: 0.2,
            duration: 400,
            yoyo: true,
            repeat: 2,
            onComplete: () => {
                this.jugadorInvFrames = false;
                this.permitirBajarBarraVida = false;
                this.marsh.alpha = 1;
            }
        });
    }

    bajarBarraVida() {
        if (this.permitirBajarBarraVida == true) return; // Si ya se la bajado la vida, se ignora las llamadas de la función hasta que los frames de invencibilidad desaparezcan.

        this.permitirBajarBarraVida = true; // Permitir el proceso de bajar la barra de vida del jugador.

        this.barraVidaAncho -= 28 * this.multiplicadorDaño;

        if (this.barraVidaAncho <= 0) {
            this.barraVidaAncho = 0;
        }

        console.log(this.barraVidaAncho);
        this.registry.set('controlVida', this.barraVidaAncho);
    }

    subirBarraVida() {
        if (this.permitirSubirBarraVida == true) return; // Si ya se la bajado la vida, se ignora las llamadas de la función hasta que los frames de invencibilidad desaparezcan.

        this.permitirSubirBarraVida = true; // Permitir el proceso de bajar la barra de vida del jugador.

        this.jugadorHp += 1;
        this.barraVidaAncho += 28;

        if (this.jugadorHp >= 6) {
            this.jugadorHp = 6;
        }

        if (this.barraVidaAncho >= 160) {
            this.barraVidaAncho = 160;
        }

        console.log(this.barraVidaAncho);
        this.registry.set('controlVida', this.barraVidaAncho);
    }

    recargarArma() {
        if (this.recargandoArma == true) return; // Si ya se está recargando, se ignoran las llamadas de la función.

        this.recargandoArma = true; // El jugador empieza a recargar.

        this.registry.set('balas', "RECARGANDO..."); // Se cambía el texto para avisar al jugador que se está recargando.

        this.time.delayedCall(1800, () => { // 1800ms para recargar el arma.
            this.sound.play('sonidoJugadorRecargaLista', {
                volume: 0.75,
                detune: this.cambioAleatorioPitchSonidos
            }); // Efecto de sonido de recarga.

            this.balasActuales = this.balasMaximas; // Se vuelve a tener toda la munición.
            
            this.registry.set('balas', "x" + this.balasActuales + "/" + this.balasMaximas); // Cuando se haya terminado de cargar el arma, se vuelve a poner el mismo texto de antes.

            this.recargandoArma = false; // El jugador termina de cargar. Se desactiva el proceso de recarga del arma.
        });
    }

    update (time, delta)
    {
        // Pulsar una de las teclas de "Pausa" para pausar el juego y mostrar la pantalla de pausa.
        if ((Phaser.Input.Keyboard.JustDown(this.teclasTeclado.p) || (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.esc)))) {
            // Pausar la escena por completo.
            this.musicaAmbienteAleatoria.setVolume(0.3);
            this.scene.pause();
            this.scene.launch('PantallaPausa');
        }

        // El gráfico sigue las coordenadas X y Y de la colisión falsa del jugador.
        this.marsh.x = this.marshColision.x;
        this.marsh.y = this.marshColision.body.bottom + this.offsetSpriteMarsh; // Se añade una variable extra de offset en necesidad de cambiar ligeramente la posición vertical del gráfico del protagonista.

        if ((Phaser.Input.Keyboard.JustDown(this.teclasTeclado.h))) {
            this.permitirSubirBarraVida = false;
            this.subirBarraVida();
        }

        if (this.marsh.anims.currentAnim && this.marsh.anims.currentAnim.key == 'death' && this.marsh.frame.name == 'protagonistaDead-3.png') { // Se comprueba si se está reproduciendo la animación de 'death' para añadir un ligero offset al gráfico del protagonista cuando se llegue al último frame.
            this.offsetSpriteMarsh = 1;
        }

        this.jugadorCaminando = (this.marsh.anims.currentAnim && (this.marsh.anims.currentAnim.key === 'walk' || this.marsh.anims.currentAnim.key === 'walkArmado'));
        this.jugadorCorriendo = (this.marsh.anims.currentAnim && (this.marsh.anims.currentAnim.key === 'run' || this.marsh.anims.currentAnim.key === 'runArmado'));

        if (this.jugadorCaminando) { // **
            let tiempoActual = time;

            if (tiempoActual - this.tiempoUltimoPaso > 480) {
                this.sonidoAleatorioPisada = Phaser.Math.RND.pick(this.sonidosPisadas); // Se escoge un valor aleatorio del array.

                this.sound.play(this.sonidoAleatorioPisada, {
                    detune: this.cambioAleatorioPitchSonidos
                }); // Efecto de sonido de caminar.
                this.tiempoUltimoPaso = tiempoActual;
            }
        }

        if (this.jugadorCorriendo) { // **
            let tiempoActual = time;

            if (tiempoActual - this.tiempoUltimoPaso > 500) {
                this.sonidoAleatorioPisada = Phaser.Math.RND.pick(this.sonidosPisadas); // Se escoge un valor aleatorio del array.

                this.sound.play(this.sonidoAleatorioPisada, {
                    detune: this.cambioAleatorioPitchSonidos
                }); // Efecto de sonido de correr.
                this.tiempoUltimoPaso = tiempoActual;
            }
        }

        if (this.jugadorDañado == true) {
            if (this.dead == false) {
                this.marsh.anims.play('hit', true);
            }
        } else {
            //Offset de la posición de aparición del efecto de disparo en la coordenada X.
            var offsetEfectoDisparoLaserX = this.marsh.flipX ? -8 : 8;

            // Hacer que el efecto de disparar el laser siga al jugador y se posicione en la salida de la pistola.
            this.efectoDisparoLaser.setPosition(this.marsh.x + offsetEfectoDisparoLaserX, this.marsh.y - 15);

            // Pulsar una de las teclas de "Disparar" para comenzar el proceso de "Disparo".
            if ((Phaser.Input.Keyboard.JustDown(this.teclasTeclado.z) || (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.enter))) && (time - this.ultimaBalaDisparada > 250)) {
                if (this.balasActuales >= 1) {
                    if (!this.jugadorRodando == true) {

                        this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

                        this.sound.play('sonidoProyectilDisparo', {
                            volume: 0.5,
                            detune: this.cambioAleatorioPitchSonidos
                        }); // Efecto de sonido de disparo.

                        var tileX = this.floor.worldToTileX(creacionLaserX);
                        var tileY = this.floor.worldToTileY(creacionLaserY);
                        var tileActual = this.floor.getTileAt(tileX, tileY);

                        if (tileActual && tileActual.collides) {
                            return; 
                        }

                        this.balasActuales--;
                        console.log(this.balasActuales);
                        this.registry.set('balas', "x" + this.balasActuales + "/" + this.balasMaximas); // Guardar las balas restantes del arma en el Game Registry.

                        //Offset de la posición de aparición de los lasers en la coordenada X.
                        var offsetLaserX = this.marsh.flipX ? -15 : 15;
                        // Variables que determinan el punto de creación de los proyectiles.
                        var creacionLaserX = this.marsh.x + offsetLaserX;
                        var creacionLaserY = this.marsh.y - 13;
                        // Hacer aparecer una iteración en unas coordenadas determinadas.
                        this.laser = this.lasers.create(creacionLaserX, creacionLaserY, 'laser');
                        // Determinar dirección y velocidad de la bala dependiendo del lado donde esté mirando el jugador.
                        var velocidadBala = this.marsh.flipX ? -150 : 150;
                        // Asignar la variable de dirección y velocidad anterior.
                        this.laser.body.setVelocityX(velocidadBala);
                        // Establecer la dirección del gráfico del laser según la dirección del gráfico del jugador.
                        this.laser.flipX = this.marsh.flipX;
                        // Establecer la textura del proyectil.
                        this.laser.setTexture('laser');
                        // Reducir el tamaño de la textura del láser.
                        this.laser.setScale(0.6);
                        // Reducir el tamaño del cuerpo físico del láser.
                        this.laser.body.setSize(10, 3);
                        // Hacer que el laser no se vea afectado por la gravedad.
                        this.laser.body.setAllowGravity(false);
                        //Establecer el valor de la variable 'posicionInicialX' con la coordenada X de la instancia del laser.
                        this.laser.posicionInicialX = this.laser.x;
                        //Registrar el momento exacto del disparo actual para el delay.
                        this.ultimaBalaDisparada = time;

                        // Hacer visible el efecto de disparo, reducir el tamaño de su textura y reproducir la animación.
                        this.efectoDisparoLaser.setVisible(true);
                        this.efectoDisparoLaser.setScale(0.8);
                        this.efectoDisparoLaser.anims.play('efectoDisparoLaser', false);
                    }
                } else {
                    if (!this.jugadorRodando == true) {
                        this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

                        this.sonidoAleatorioDisparoFallo = Phaser.Math.RND.pick(this.sonidosProyectilDisparoFallo); // Se escoge un valor aleatorio del array.

                        this.sound.play(this.sonidoAleatorioDisparoFallo, {
                            detune: this.cambioAleatorioPitchSonidos,
                            volume: 0.9
                        }); // Efecto de sonido de no tener munición e intentar disparar con el arma.

                        console.log("Sin munición! Presiona 'R' para recargar!");
                    }
                }
            }

            if ((Phaser.Input.Keyboard.JustDown(this.teclasTeclado.r))) {
                if (!this.recargandoArma && this.balasActuales < this.balasMaximas) {
                    this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

                    this.sound.play('sonidoJugadorRecargando', {
                        volume: 0.75,
                        detune: this.cambioAleatorioPitchSonidos
                    }); // Efecto de sonido de recarga.

                    this.recargarArma();
                }
            }

            // Recorrer todas los lasers del grupo 'lasers'.
            this.lasers.getChildren().forEach((laser) => {
                if (laser) {
                    //Variable para calcular la distancia entre la posición inicial de disparo del proyectil y la actual en la coordenada X.
                    var distanciaLaser = laser.x - laser.posicionInicialX;

                    //Si hay una distancia de 100 px o más, se destruye el proyectil.
                    if (distanciaLaser >= 100 || distanciaLaser <= -100) {
                        laser.destroy();
                    }
                }
            });

            // Se detecta que la animación del efecto de disparo se haya completado para volver invisible el gráfico.
            this.efectoDisparoLaser.on(Phaser.Animations.Events.ANIMATION_COMPLETE_KEY + 'efectoDisparoLaser', function () {
                this.efectoDisparoLaser.setVisible(false);
            }, this);

            // Pulsar una de las teclas de 'Roll' para comenzar el proceso de 'Roll'.
            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.x) && this.marshColision.body.blocked.down && this.barraStaminaAncho >= 36) {
                this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

                this.barraStaminaAncho -= 36;
                this.registry.set('controlStamina', this.barraStaminaAncho);

                // Efecto de sonido de la ropa del protagonista al rodar, con todas sus configuraciones.
                this.sonidoRodandoRopa.setDetune(this.cambioAleatorioPitchSonidos);
                this.sonidoRodandoRopa.setVolume(0.7);
                this.sonidoRodandoRopa.setRate(1.25);
                this.sonidoRodandoRopa.play();

                // Efecto de sonido del woosh cuando rueda el jugador, con todas sus configuraciones.
                this.sonidoRodandoWoosh.setDetune(this.cambioAleatorioPitchSonidos);
                this.sonidoRodandoWoosh.setVolume(0.7);
                this.sonidoRodandoWoosh.setRate(1.25);
                this.sonidoRodandoWoosh.play();

                this.jugadorRodando = true;
                this.rollCompletado = false;
            }

            // Si el jugador está rodando y se ha completado la animación de 'roll', el proceso de 'roll' se detiene, se desactiva el boolean para comprobar que la animación se ha completado y se mantiene la inercia!!]
            if (this.jugadorRodando == true && this.rollCompletado) {
                this.jugadorRodando = false;
                this.rollCompletado = false;
                this.mantVelocidadRoll = true;
                if (this.marsh.flipX) {
                    this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                    this.marshColision.setOffset(13, 0); // AJUSTES DE COLISIONES.
                } else {
                    this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                    this.marshColision.setOffset(8, 0); // AJUSTES DE COLISIONES.
                }
            }

            // Movimiento.
            if (this.mantVelocidadRoll) { // Movimiento tras haber saltado en los frames correctos de la animación de 'roll' o haber caído al vacío mientras se rodaba.
                if (this.teclasTeclado.left.isDown || this.teclasTeclado.a.isDown) { // Teclas izquierda.
                    this.marsh.flipX = true;

                    this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                    this.marshColision.setOffset(13, 0); // AJUSTES DE COLISIONES.
                        
                    // Roll hecho a la DERECHA (true) + Pulsar teclas para ir a la izquierda = Frenar hacia la izquierda (-85).
                    // Roll hecho a la IZQUIERDA (false) + Pulsar teclas para ir a la izquierda = Sigue con la misma velocidad (-125) en la misma dirección.
                    if (this.direccionRoll == true) {
                        this.frenoVelocidadRoll = true;
                        this.marshColision.setVelocityX(-85);
                    } else {
                        if (this.frenoVelocidadRoll == true) {
                            this.marshColision.setVelocityX(-85);
                        } else {
                            this.marshColision.setVelocityX(-125);
                        }
                    }
                } 
                else if (this.teclasTeclado.right.isDown || this.teclasTeclado.d.isDown) { // Teclas derecha.
                    this.marsh.flipX = false;

                    this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                    this.marshColision.setOffset(8, 0); // AJUSTES DE COLISIONES.
                        
                    // Roll hecho a la IZQUIERDA (false) + Pulsar teclas para ir a la derecha = Frenar hacia la derecha (85).
                    // Roll hecho a la DERECHA (true) + Pulsar teclas para ir a la derecha = Sigue con la misma velocidad (125) en la misma dirección.
                    if (this.direccionRoll == false) {
                        this.frenoVelocidadRoll = true;
                        this.marshColision.setVelocityX(85);
                    } else {
                        if (this.frenoVelocidadRoll == true) {
                            this.marshColision.setVelocityX(85);
                        } else {
                            this.marshColision.setVelocityX(125);
                        }
                    }
                }

                if (this.marshColision.body.blocked.left || this.marshColision.body.blocked.right) { //El jugador choca con una pared, se detiene por completo.
                    this.marshColision.setVelocityX(0);
                    if (this.marsh.flipX) {
                        this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                        this.marshColision.setOffset(13, 0); // AJUSTES DE COLISIONES.
                    } else {
                        this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                        this.marshColision.setOffset(8, 0); // AJUSTES DE COLISIONES.
                    }
                }

                if (this.marshColision.body.blocked.down) { // Si el jugador pisa el suelo, la inercia se pierde y vuelve a su movimiento normal.
                    this.mantVelocidadRoll = false;
                    this.permitirSaltoConInercia = false;
                    if (this.marsh.flipX) {
                        this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                        this.marshColision.setOffset(13, 0); // AJUSTES DE COLISIONES.
                    } else {
                        this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                        this.marshColision.setOffset(8, 0); // AJUSTES DE COLISIONES.
                    }
                }
            } else {
                if (!this.jugadorRodando == true) { //Movimiento normal del jugador.
                    if (this.teclasTeclado.left.isDown || this.teclasTeclado.a.isDown) { // Teclas izquierda.
                        this.marsh.flipX = true;

                        if (!this.teclasTeclado.shift.isDown) { // Tecla para correr.
                            this.marshColision.setVelocityX(-70);

                            this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                            this.marshColision.setOffset(13, 0); // AJUSTES DE COLISIONES.
                        } else {
                            this.marshColision.setVelocityX(-115);

                            this.barraStaminaAncho -= 0.6;

                            if (this.barraStaminaAncho < 0) {
                                this.barraStaminaAncho = 0;
                            }

                            console.log(this.barraStaminaAncho);
                            this.registry.set('controlStamina', this.barraStaminaAncho);
                            
                            this.marshColision.setSize(16, 23); // AJUSTES DE COLISIONES.
                            this.marshColision.setOffset(12, 0); // AJUSTES DE COLISIONES.
                        }
                    } else if (this.teclasTeclado.right.isDown || this.teclasTeclado.d.isDown) { // Teclas derecha.
                        this.marsh.flipX = false;

                        if (!this.teclasTeclado.shift.isDown) { // Tecla para correr.
                            this.marshColision.setVelocityX(70);

                            this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                            this.marshColision.setOffset(8, 0); // AJUSTES DE COLISIONES.
                        } else {
                            this.marshColision.setVelocityX(115);

                            this.barraStaminaAncho -= 0.6;

                            if (this.barraStaminaAncho < 0) {
                                this.barraStaminaAncho = 0;
                            }

                            console.log(this.barraStaminaAncho);
                            this.registry.set('controlStamina', this.barraStaminaAncho);

                            this.marshColision.setSize(16, 23); // AJUSTES DE COLISIONES.
                            this.marshColision.setOffset(3, 0); // AJUSTES DE COLISIONES.
                        }
                    } else {
                        if (this.dead == false) { // Si no presiona ninguna tecla de movimiento y no está muerto.
                            this.marshColision.setVelocityX(0);

                            if (this.barraStaminaAncho < 144) { // Tecla para correr.
                                if (this.barraStaminaAncho < 144) {
                                    this.barraStaminaAncho += 0.6;

                                    if (this.barraStaminaAncho > 144) {
                                        this.barraStaminaAncho = 144;
                                    }
                                }
                            }

                            console.log(this.barraStaminaAncho);
                            this.registry.set('controlStamina', this.barraStaminaAncho);

                            if (this.marsh.flipX) {
                                this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                                this.marshColision.setOffset(13, 0); // AJUSTES DE COLISIONES.
                            } else {
                                this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                                this.marshColision.setOffset(8, 0); // AJUSTES DE COLISIONES.
                            }
                        }
                    }
                } else if (this.jugadorRodando == true && this.marshColision.body.blocked.down) { //Movimiento horizontal del 'roll', dependiendo del valor de flipX del jugador.
                    if (this.marsh.flipX == true) {
                        this.marshColision.setSize(19, 15); // AJUSTES DE COLISIONES.
                        this.marshColision.setOffset(9, 8); // AJUSTES DE COLISIONES.
                        this.direccionRoll = false;
                        this.marshColision.setVelocityX(-135);
                    } else {
                        this.marshColision.setSize(19, 15); // AJUSTES DE COLISIONES.
                        this.marshColision.setOffset(3, 8); // AJUSTES DE COLISIONES.
                        this.direccionRoll = true;
                        this.marshColision.setVelocityX(135);
                    }
                }

                if ((Phaser.Input.Keyboard.JustDown(this.teclasTeclado.up) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.w)) && this.marshColision.body.blocked.down) { // Teclas para saltar. Si se pulsan en unos frames exactos de la animación 'roll', detienen el proceso de 'roll' pero se mantiene la inercia del movimiento.
                    this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

                    if (this.sonidoRodandoRopa) {
                        this.sonidoRodandoRopa.stop();
                    }
                    if (this.sonidoRodandoWoosh) {
                        this.sonidoRodandoWoosh.stop();
                    }
                    
                    this.sound.play('sonidoJugadorSaltoRopa', {
                        detune: this.cambioAleatorioPitchSonidos
                    }); // Efecto de sonido de salto.
                    
                    if (this.jugadorRodando == true && this.permitirSaltoConInercia == true) {
                        this.mantVelocidadRoll = true;
                    }
                    this.jugadorRodando = false;
                    if (this.marsh.flipX) {
                        this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                        this.marshColision.setOffset(13, 0); // AJUSTES DE COLISIONES.
                    } else {
                        this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                        this.marshColision.setOffset(8, 0); // AJUSTES DE COLISIONES.
                    }
                    this.marshColision.setVelocityY(-160);
                }
            }
            ////////////////////

            // Animaciones.
            if (this.jugadorRodando == false) { // Si el jugador no está rodando.
                if (this.armado == true) {
                    if (!this.marshColision.body.blocked.down) {
                        if (this.marshColision.body.velocity.y < 0) {
                            this.marsh.anims.play('jumpArmado', true);

                            this.jugadorCaminando = false;
                            this.jugadorCorriendo = false;
                        } else {
                            this.marsh.anims.play('fallArmado', true);

                            this.jugadorCayendo = true; // El jugador está cayendo.
                        }
                    } else {
                        if (this.marshColision.body.velocity.x > 0 || this.marshColision.body.velocity.x < 0) {
                            if (!this.teclasTeclado.shift.isDown) {

                                this.marsh.anims.play('walkArmado', true);

                                this.jugadorCayendo = false; // El jugador ha tocado el suelo.
                                this.jugadorCaminando = true;
                                this.jugadorCorriendo = false;
                            } else {

                                this.marsh.anims.play('runArmado', true);

                                this.jugadorCayendo = false; // El jugador ha tocado el suelo.
                                this.jugadorCorriendo = true;
                                this.jugadorCaminando = false;
                            } 
                        } else {
                            if (this.jugadorCayendo == true) { // Comprobar que el jugador estaba cayendo justo en ese momento.
                                this.sonidoAleatorioPisada = Phaser.Math.RND.pick(this.sonidosPisadas);

                                this.sound.play(this.sonidoAleatorioPisada, {
                                    detune: this.cambioAleatorioPitchSonidos
                                }); // Efecto de sonido de pisar el suelo tras aterrizar.
                            }

                            this.marsh.anims.play('idleArmado', true);

                            this.jugadorCayendo = false; // El jugador ha tocado el suelo.
                            this.jugadorCaminando = false;
                            this.jugadorCorriendo = false;
                        }
                    }
                } else {
                    if (!this.marshColision.body.blocked.down) {
                        if (this.marshColision.body.velocity.y < 0) {
                            this.marsh.anims.play('jump', true);
                        } else {
                            this.marsh.anims.play('fall', true);

                            this.jugadorCayendo = true; // El jugador está cayendo.
                        }
                    } else {
                        if (this.marshColision.body.velocity.x > 0 || this.marshColision.body.velocity.x < 0) {
                            if (this.jugadorCayendo == true) { // Comprobar que el jugador estaba cayendo justo en ese momento.
                                this.sonidoAleatorioPisada = Phaser.Math.RND.pick(this.sonidosPisadas);

                                this.sound.play(this.sonidoAleatorioPisada, {
                                    detune: this.cambioAleatorioPitchSonidos
                                }); // Efecto de sonido de pisar el suelo tras aterrizar.
                            }

                            this.marsh.anims.play('walk', true); 

                            this.jugadorCayendo = false; // El jugador ha tocado el suelo.
                        } else {
                            if (this.jugadorCayendo == true) { // Comprobar que el jugador estaba cayendo justo en ese momento.
                                this.sonidoAleatorioPisada = Phaser.Math.RND.pick(this.sonidosPisadas);

                                this.sound.play(this.sonidoAleatorioPisada, {
                                    detune: this.cambioAleatorioPitchSonidos
                                }); // Efecto de sonido de pisar el suelo tras aterrizar.
                            }

                            this.marsh.anims.play('idle', true);

                            this.jugadorCayendo = false; // El jugador ha tocado el suelo.
                        }
                    }
                }
            } else { // Si el jugador está rodando, reproducir la animación correspondiente.
                this.marsh.anims.play('roll', true);

                this.jugadorCaminando = false;
                this.jugadorCorriendo = false;
            }

            if (this.jugadorRodando == true && this.marshColision.body.blocked.left || this.marshColision.body.blocked.right) { // Si el jugador está rodando y se choca contra los laterales de una plataforma, se detiene el movimiento del jugador y el proceso de 'roll'.
                if (this.sonidoRodandoRopa) {
                    this.sonidoRodandoRopa.stop();
                }
                if (this.sonidoRodandoWoosh) {
                    this.sonidoRodandoWoosh.stop();
                }

                this.marshColision.setVelocityX(0);
                this.jugadorRodando = false;
            }
        }

        if (this.enemigos) { // Comprueba si hay instancias en la array.
            this.enemigos.forEach((enemigo) => { // A cada enemigo creado se le va actualizando
                if (enemigo.update) {
                    enemigo.update();
                }
            });
        }
    }
}
