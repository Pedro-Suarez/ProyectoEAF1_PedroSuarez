import { Scene } from 'phaser';
import { Puercostuga } from '../personajes/puercostuga.js';

import * as Phaser from 'phaser';

export class Game extends Scene
{
    constructor ()
    {
        super('Game');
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

        // Cargar sprites y spritesheets de efectos especiales.
        this.load.image('laser', 'videojuego/vfx/laser.png');
        this.load.atlas('efectoDisparoLaser', 'videojuego/vfx/efectoDisparoLaser.png', 'videojuego/vfx/efectoDisparoLaser.json');
        this.load.atlas('impactoLaser', 'videojuego/vfx/impactoLaser.png', 'videojuego/vfx/impactoLaser.json');

        // Cargar spritesheets de los enemigos.
        this.load.atlas('puercostuga', 'videojuego/sprites/personajes/puercostuga/Puercostuga.png', 'videojuego/sprites/personajes/puercostuga/Puercostuga.json');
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
            frameRate: 8,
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

        // Variables para cargar el mapa de prueba.
        var map = this.make.tilemap({key: 'tilemap'});
        var tileset = map.addTilesetImage('tilesetPrueba', 'tilesetTest');
        this.floor = map.createLayer('floor', tileset);

        // Las tilas que tengan la propiedad personalizada "collision:true" tendrán colisiones.
        this.floor.setCollisionByProperty({ collision:true });
        this.floor.setPosition(0, 0);
        //////

        // Variables.
        this.pausado = false;
        this.armado = true;
        this.rolling = false;
        this.direccionRoll = false;
        this.mantVelocidadRoll = false;
        this.frenoVelocidadRoll = false;
        this.rollCompletado = false;
        this.permitirSaltoConInercia = false;
        // VARIABLES IMPORTANTES!!!!!!
        this.jugadorHp = 6;
        this.offsetSpriteMarsh = 0;
        /////
        this.dead = false;

        // Sprite animado.
        this.marsh = this.add.sprite(160, 90, 'marsh');
        this.marsh.setOrigin(0.5, 1);

        // Señuelo que sirve de colisión.
        this.marshColision = this.physics.add.sprite(160, 90, null);
        this.marshColision.setSize(12, 23);
        this.marshColision.setCollideWorldBounds(true);
        this.marshColision.setVisible(false);
        // Colisión del jugador con la capa del suelo.
        this.physics.add.collider(this.marshColision, this.floor);

        this.lasers = this.physics.add.group();

        // Gráfico del efecto de disparo.
        this.efectoDisparoLaser = this.add.sprite(0, 0, 'efectoDisparoLaser');
        this.efectoDisparoLaser.setVisible(false);

        this.ultimaBalaDisparada = 0;

        // Hacer que la cámara siga al jugador.
        this.cameras.main.startFollow(this.marshColision, true, 1, 1);

        this.add.bitmapText(160, 90, 'kubasta', 'THEN THE WORLD.', 30);

        // Lista de enemigos.
        this.grupoEnemigos = this.physics.add.group(); // **
        this.enemigos = [];

        // Gráfico del efecto de disparo.
        this.impactoLaser = this.physics.add.group();

        // Creación y posición de los enemigos utilizando la capa de objetos 'spawn' del mapa.
        // PUERCOSTUGA
        map.getObjectLayer('spawn').objects.forEach(obj => {

            if (obj.name === 'puercostuga') {
                const puercostuga = new Puercostuga(this, obj.x, obj.y, this.floor);
                
                // Colisión con el suelo.
                this.physics.add.collider(puercostuga.puercostugaColision, this.floor);

                this.grupoEnemigos.add(puercostuga.puercostugaColision);

                //Añadir las puercostugas a la lista de enemigos.
                this.enemigos.push(puercostuga);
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
        this.physics.add.overlap(this.lasers, this.grupoEnemigos, (laser, colisionPuercostuga) => { // **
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
            if (colisionPuercostuga.daño) {
                colisionPuercostuga.daño(5);
            }
        }, null, this);

        // Detección de colisión entre Jugador e Instancia de puercostuga.
        this.physics.add.overlap(this.marshColision, this.grupoEnemigos, (colisionJugador, colisionPuercostuga) => { // **
            if (this.jugadorDañado == true || this.jugadorInvFrames == true) return; // Si el jugador ya fue dañado o tiene los frames de invencibilidad, se ignora la detección y todo su proceso.

            this.jugadorCayendo = colisionJugador.body.velocity.y > 0; // Detectar si el jugador está cayendo.
            this.jugadorEncimaEnemigo = colisionJugador.y < colisionPuercostuga.y; // Detectar si el jugador se encuentra encima del enemigo.

            this.jugadorDañado = true; // Establecer que el jugador fue dañado.

            if (this.jugadorCayendo && this.jugadorEncimaEnemigo) { // Comprobación para ver si el jugador está cayendo y se encuentra encima de un enemigo cuando sus colisiones entran en contacto.
                this.jugadorHp -= 2;
            } else {
                this.jugadorHp -= 1;
            }
            console.log("Auch! Eso debió doler!");
            console.log(this.jugadorHp);

            if (this.jugadorHp <= 0) {
                // Se declara muerto al jugador.
                this.dead = true;
                // Se detiene por completo en la coordenada X.
                this.marshColision.body.setVelocityX(0);
                // Se reproduce la animación de muerte.
                this.marsh.anims.play('death', false);

                this.marsh.once('animationcomplete-death', () => { // ** Comprueba si la animación de 'death' se ha reproducido una vez.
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
                // Movimiento de retroceso al recibir daño.
                this.marshColision.body.setVelocityY(-45);
                this.marshColision.body.setVelocityX(colisionJugador.x > colisionPuercostuga.x ? 90 : -90);

                this.cameras.main.shake(200, 0.0006); // La cámara se sacude durante 200ms para emfatizar más el impacto.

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
    }

    // Función para activar los frames de invencibilidad del jugador.
    framesInvencibilidad() {
        if (this.jugadorInvFrames == true) return; // Si ya se activaron los frames de invencibilidad, se ignora todo el proceso que sigue.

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
                this.marsh.alpha = 1;
            }
        });
    }

    update (time, delta)
    {
        // El gráfico sigue las coordenadas X y Y de la colisión falsa del jugador.
        this.marsh.x = this.marshColision.x;
        this.marsh.y = this.marshColision.body.bottom + this.offsetSpriteMarsh; // Se añade una variable extra de offset en necesidad de cambiar ligeramente la posición vertical del gráfico del protagonista.

        if (this.marsh.anims.currentAnim && this.marsh.anims.currentAnim.key == 'death' && this.marsh.frame.name == 'protagonistaDead-3.png') { // Se comprueba si se está reproduciendo la animación de 'death' para añadir un ligero offset al gráfico del protagonista cuando se llegue al último frame.
            this.offsetSpriteMarsh = 1;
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
            if ((Phaser.Input.Keyboard.JustDown(this.teclasTeclado.z) || (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.enter)) && this.marshColision.body.blocked.down) && (time - this.ultimaBalaDisparada > 250)) {
                if (!this.rolling == true) {

                    var tileX = this.floor.worldToTileX(creacionLaserX);
                    var tileY = this.floor.worldToTileY(creacionLaserY);
                    var tileActual = this.floor.getTileAt(tileX, tileY);

                    if (tileActual && tileActual.collides) {
                        return; 
                    }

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
            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.x) && this.marshColision.body.blocked.down) {
                this.rolling = true;
                this.rollCompletado = false;
            }

            // Si el jugador está rodando y se ha completado la animación de 'roll', el proceso de 'roll' se detiene, se desactiva el boolean para comprobar que la animación se ha completado y se mantiene la inercia!!]
            if (this.rolling == true && this.rollCompletado) {
                this.rolling = false;
                this.rollCompletado = false;
                this.mantVelocidadRoll = true;
            }

            // Movimiento.
            if (this.mantVelocidadRoll) { // Movimiento tras haber saltado en los frames correctos de la animación de 'roll' o haber caído al vacío mientras se rodaba.
                if (this.teclasTeclado.left.isDown || this.teclasTeclado.a.isDown) { // Teclas izquierda.
                    this.marsh.flipX = true;
                        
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
                }

                if (this.marshColision.body.blocked.down) { // Si el jugador pisa el suelo, la inercia se pierde y vuelve a su movimiento normal.
                    this.mantVelocidadRoll = false;
                    this.permitirSaltoConInercia = false;
                }
            } else {
                if (!this.rolling == true) { //Movimiento normal del jugador.
                    if (this.teclasTeclado.left.isDown || this.teclasTeclado.a.isDown) { // Teclas izquierda.
                        this.marsh.flipX = true;

                        if (!this.teclasTeclado.shift.isDown) { // Tecla para correr.
                                this.marshColision.setVelocityX(-70);
                        } else {
                                this.marshColision.setVelocityX(-115);
                        }
                    } else if (this.teclasTeclado.right.isDown || this.teclasTeclado.d.isDown) { // Teclas derecha.
                        this.marsh.flipX = false;
                        this.derecha = true;
                        this.izquierda = false;
                        if (!this.teclasTeclado.shift.isDown) { // Tecla para correr.
                            this.marshColision.setVelocityX(70);
                        } else {
                            this.marshColision.setVelocityX(115);
                        }
                    } else {
                        if (this.dead == false) { // Si no presiona ninguna tecla de movimiento y no está muerto.
                            this.marshColision.setVelocityX(0);
                        }
                    }
                } else if (this.rolling == true && this.marshColision.body.blocked.down) { //Movimiento horizontal del 'roll', dependiendo del valor de flipX del jugador.
                    if (this.marsh.flipX == true) {
                        this.direccionRoll = false;
                        this.marshColision.setVelocityX(-135);
                    } else {
                        this.direccionRoll = true;
                        this.marshColision.setVelocityX(135);
                    }
                }

                if ((Phaser.Input.Keyboard.JustDown(this.teclasTeclado.up) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.w)) && this.marshColision.body.blocked.down) { // Teclas para saltar. Si se pulsan en unos frames exactos de la animación 'roll', detienen el proceso de 'roll' pero se mantiene la inercia del movimiento.
                    if (this.rolling == true && this.permitirSaltoConInercia == true) {
                        this.mantVelocidadRoll = true;
                    }
                    this.rolling = false;
                    this.marshColision.setVelocityY(-160);
                }
            }
            ////////////////////

            // Animaciones.
            if (this.rolling == false) { // Si el jugador no está rodando.
                if (this.armado == true) {
                    if (!this.marshColision.body.blocked.down) {
                        if (this.marshColision.body.velocity.y < 0) {
                            this.marsh.anims.play('jumpArmado', true);
                        } else {
                            this.marsh.anims.play('fallArmado', true);
                        }
                    } else {
                        if (this.marshColision.body.velocity.x > 0 || this.marshColision.body.velocity.x < 0) {
                            if (!this.teclasTeclado.shift.isDown) {
                                this.marsh.anims.play('walkArmado', true);
                            } else {
                                this.marsh.anims.play('runArmado', true);
                            } 
                        } else {
                            this.marsh.anims.play('idleArmado', true);
                        }
                    }
                } else {
                    if (!this.marshColision.body.blocked.down) {
                        if (this.marshColision.body.velocity.y < 0) {
                            this.marsh.anims.play('jump', true);
                        } else {
                            this.marsh.anims.play('fall', true);
                        }
                    } else {
                        if (this.marshColision.body.velocity.x > 0 || this.marshColision.body.velocity.x < 0) {
                            this.marsh.anims.play('walk', true); 
                        } else {
                            this.marsh.anims.play('idle', true);
                        }
                    }
                }
            } else { // Si el jugador está rodando, reproducir la animación correspondiente.
                this.marsh.anims.play('roll', true);
            }

            if (this.rolling == true && this.marshColision.body.blocked.left || this.marshColision.body.blocked.right) { // Si el jugador está rodando y se choca contra los laterales de una plataforma, se detiene el movimiento del jugador y el proceso de 'roll'.
                this.marshColision.setVelocityX(0);
                this.rolling = false;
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
