import { Scene } from 'phaser';
import { Puercostuga } from '../enemigos/puercostuga.js';
import { Garrarpion } from '../enemigos/garrarpion.js';
import { Terminal } from '../entidades/terminal.js';
import { Palanca } from '../entidades/palanca.js';
import { CofreGrande } from '../entidades/cofreGrande.js';
import { PuertaLateral } from '../entidades/puertaLateral.js';
import { Laser } from '../entidades/laser.js';
import { Plataforma } from '../entidades/plataforma.js';
import { PuertaFinal } from '../entidades/puertaFinal.js';

import * as Phaser from 'phaser';

export class Nivel2 extends Scene
{
    constructor ()
    {
        super('Nivel2');

        this.cantidadMonedas = 0;
        this.cantidadRequeridaMonedas = 34;
        this.cantidadEnemigosDerrotados = 0;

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
    }

    create ()
    {
        //// Variables para cargar el mapa de prueba.
        var mapa = this.make.tilemap({key: 'nivel2'});
        var tileset01 = mapa.addTilesetImage('tileset01', 'tileset1');
        var tileset02 = mapa.addTilesetImage('tileset02', 'tileset2');
        var tilesetFondo1 = mapa.addTilesetImage('tilesetFondo1', 'tilesetF1');
        var tilesetFondo2 = mapa.addTilesetImage('tilesetFondo2', 'tilesetF2');
        var tilesetAnimaciones = mapa.addTilesetImage('tilesetAnimaciones', 'tilesetAnim');
        this.capaF7 = mapa.createLayer('fondo07', tilesetFondo2);
        this.capaF7.setScrollFactor(1); // EFECTO PARALLAX.
        this.capaF7.setPosition(this.capaF7.x, this.capaF7.y + 26);
        this.capaF6 = mapa.createLayer('fondo06', tilesetFondo2);
        this.capaF6.setScrollFactor(0.94, 0.94); // EFECTO PARALLAX.
        this.capaF6.setPosition(this.capaF6.x, this.capaF6.y + 26);
        this.capaF5 = mapa.createLayer('fondo05', tilesetFondo2);
        this.capaF5.setScrollFactor(0.96, 0.96); // EFECTO PARALLAX.
        this.capaF5.setPosition(this.capaF5.x, this.capaF5.y + 26);
        this.capaF4 = mapa.createLayer('fondo04', tilesetFondo2);
        this.capaF4.setScrollFactor(0.98, 0.98); // EFECTO PARALLAX.
        this.capaF4.setPosition(this.capaF4.x, this.capaF4.y + 26);
        this.capaF3 = mapa.createLayer('fondo03', [tileset01, tilesetFondo1]);
        this.capaF2 = mapa.createLayer('fondo02', tileset02);
        this.capaF1 = mapa.createLayer('fondo01', [tileset01, tileset02, tilesetAnimaciones]);
        this.capaProps = mapa.createLayer('props', tileset02);
        this.capaMonedas = mapa.getObjectLayer('monedas');
        this.capaSuelo = mapa.createLayer('suelo', tileset01);
        this.capaColisionSuelo = mapa.createLayer('colisionSuelo', tileset01);
        this.capaPuntosReaparicion = mapa.getObjectLayer('puntosReaparicion');
        this.capaDetectarCaidaVacio = mapa.getObjectLayer('detectarCaidaVacio');
        this.capaDelantera = mapa.createLayer('capaDelantera', tileset01);
        this.capaPlataformasUnaDireccion = mapa.getObjectLayer('plataformasUnaDireccion');
        this.capaTransicionOscuro = mapa.createLayer('transicionOscuro', [tileset01, tilesetAnimaciones]);
        this.capaTransiciones = mapa.getObjectLayer('transiciones');
        this.capaLimitesCamara = mapa.getObjectLayer('limitesCamara');

        this.capaDelantera.setDepth(12);
        this.capaTransicionOscuro.setDepth(13); // Línea de código para asegurarse de las baldosas de esta capa lo cubran absolutamente todo.

        //// La baldosa con el ID 202 será la colisión.
        this.capaColisionSuelo.setCollisionByProperty({ colision: true });
        this.capaColisionSuelo.setVisible(false);
        //

        //Configuración de la cámara.
        this.habitacion = this.capaLimitesCamara.objects.find(obj => obj.name === 'habitacion1');
        this.cameras.main.setBounds(this.habitacion.x, this.habitacion.y, this.habitacion.width, this.habitacion.height);
        this.physics.world.setBounds(this.habitacion.x, this.habitacion.y, this.habitacion.width, this.habitacion.height);
        //this.cameras.main.centerOn(this.habitacion.width/2, this.habitacion.height/2);
        this.cameras.main.setZoom(4);

        //// REGISTRY GET
        // VISUALES
        console.log('VISUALES:')

        this.valorTemblorPantalla = this.registry.get('valorTemblorPantalla') ?? true;
        console.log(this.valorTemblorPantalla);

        this.valorEfectosEspeciales = this.registry.get('valorEfectosEspeciales') ?? true;
        console.log(this.valorEfectosEspeciales);

        this.valorParticulasSangre = this.registry.get('valorParticulasSangre') ?? true;
        console.log(this.valorParticulasSangre);

        this.valorParpadeoSprites = this.registry.get('valorParpadeoSprites') ?? true;
        console.log(this.valorParpadeoSprites);
        //

        // AUDIO
        console.log('AUDIO:');

        this.valorMusicaFondo = this.registry.get('valorSonidoMusica') ?? true;
        console.log(this.valorMusicaFondo);

        this.valorSonidosMarsh = this.registry.get('valorSonidoProtagonista') ?? true;
        console.log(this.valorSonidosMarsh);

        this.valorSonidosEnemigos = this.registry.get('valorSonidoEnemigos') ?? true;
        console.log(this.valorSonidosEnemigos);

        this.valorSonidosArma = this.registry.get('valorSonidoArma') ?? true;
        console.log(this.valorSonidosArma);
        //

        // TRUCOS
        console.log('TRUCOS:');

        this.valorMunicionInfinita = this.registry.get('valorMunicionInfinita') ?? false;
        console.log(this.valorMunicionInfinita);

        this.valorStaminaInfinita = this.registry.get('valorStaminaInfinita') ?? false;
        console.log(this.valorStaminaInfinita);

        this.valorInvencibilidad = this.registry.get('valorInvencibilidad') ?? false;
        console.log(this.valorInvencibilidad);
        //
        ////

        //// REGISTRY SET
        this.cantidadRequeridaMonedas = 48;
        this.registry.set('cantidadMaximaMonedas', this.cantidadRequeridaMonedas);

        this.cantidadMonedas = 0;
        this.registry.set('monedas', this.cantidadMonedas);

        this.barraVidaAncho = 160;
        this.registry.set('controlVida', this.barraVidaAncho);

        this.barraStaminaAncho = 144;
        this.registry.set('controlStamina', this.barraStaminaAncho);

        this.balasActuales = 6;
        this.balasMaximas = 6;
        if (!this.valorMunicionInfinita) { // OPCIÓN "MUNICIÓN INFINITA" ACTIVADA?
            this.registry.set('balas', "x" + this.balasActuales + "/" + this.balasMaximas); // Guardar la cantidad máxima de balas del arma en el Game Registry.
        } else {
            this.registry.set('balas', "xINF"); // Se cambía el texto para avisar al jugador que se está recargando.
        }

        this.puntaje = this.registry.get('puntaje') ?? 0;
        this.registry.set('puntaje', this.puntaje);

        this.jugadorEstaArmado = this.registry.get('jugadorTieneArma') ?? false;
        this.registry.set('jugadorTieneArma', this.jugadorEstaArmado);
        ////

        // Variables.
        this.pausado = false;
        this.permitirMovimiento = false;
        this.tarjetaEnInventario = false;
        this.jugadorArmado = this.jugadorEstaArmado;
        this.jugadorQuieto = false;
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
        this.transicionEnCurso = false;

        this.jugadorHp = 6;
        this.offsetSpriteMarsh = 0;
        this.dead = false;

        this.registry.set('monedas', this.cantidadMonedas); // Guardar el puntaje de las monedas en el Game Registry.
        this.scene.launch('InterfazDeUsuario'); // Lanzar la escena de la interfaz de usuario de forma paralela con la escena del juego.

        // Música.
        this.musicaAmbiente = ['musicaAmbiente01', 'musicaAmbiente02'];
        this.musicaPantallaGameOver = this.sound.add('musicaPantallaGameOver');

        this.elegirMusicaAmbiente = Phaser.Math.RND.pick(this.musicaAmbiente); // Se escoge un valor aleatorio del array.

        this.musicaAmbienteAleatoria = this.sound.add(this.elegirMusicaAmbiente, {
            volume: 0,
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

        this.sonidoArmaProyectilDisparo = this.sound.add('sonidoArmaProyectilDisparo');
        this.sonidosProyectilDisparoFallo = ['sonidoArmaProyectilDisparoFallo01', 'sonidoArmaProyectilDisparoFallo02', 'sonidoArmaProyectilDisparoFallo03'];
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
        this.marsh.setDepth(1);
        this.marsh.setOrigin(0.5, 1);

        // Señuelo que sirve de colisión.
        this.marshColision = this.physics.add.sprite(160, 90, null);
        //setSize y setOffset de aparición.
        this.marshColision.setSize(9, 23);
        this.marshColision.setOffset(9, 0);

        //this.marshColision.setCollideWorldBounds(true);
        this.marshColision.setVisible(false);
        // Colisión del jugador con la capa del suelo.
        this.physics.add.collider(this.marshColision, this.capaColisionSuelo);

        //// MONEDAS.
        this.grupoMonedas = this.physics.add.staticGroup(); // Grupo donde se añadirán las monedas.

        this.capaMonedas.objects.forEach(object => { // Acceder y recorrer la lista de objetos dentro de la capa de objetos.
            let obj = this.grupoMonedas.create(object.x + 4, object.y + 4, "moneda");

            obj.setOrigin(0.5); // Poner su origen en el centro.
            obj.setSize(10, 10); // Cambiar el tamaño de la colisión de las monedas.

            this.tweens.add ({
                targets: obj,
                y: obj.y - 1,
                duration: 800,
                yoyo: true,
                repeat: -1,
                ease: 'Quad.easeInOut',
                onUpdate: () => {
                    obj.refreshBody();
                }
            }); // Movimiento suave arriba y abajo de las monedas.
        });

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

        this.grupoPlataformas = this.add.group();
        this.plataformas = [];

        this.grupoTerminales = this.physics.add.group();
        this.terminales = [];

        this.grupoPalancas = this.physics.add.staticGroup();
        this.palancas = [];

        this.grupoCofres = this.physics.add.group();
        this.cofres = [];

        this.grupoLasersMortales = this.physics.add.group();
        this.lasersMortales = [];

        //// IMPACTO DEL LÁSER AQUÍ PARA QUE CUBRA LOS ENEMIGOS.
        // Gráfico del efecto de disparo.
        this.impactoLaser = this.physics.add.group();

        //// SISTEMA DE TRANSICIONES
        this.grupoTransiciones = this.physics.add.staticGroup(); // Grupo donde se añadirán los zones de las transiciones.

        this.capaTransiciones.objects.forEach(obj => { // Acceder y recorrer la lista de objetos dentro de la capa de objetos.
            const zonaTransicion = this.add.zone(obj.x + (obj.width/2), obj.y + (obj.height/2), obj.width, obj.height);

            if (obj.properties) { // Detecta si la instancia nueva de 'transicion' tiene propiedades personalizadas.
                const propiedadID = obj.properties.find(p => p.name === 'id'); // Se encuentra y escoge la propiedad 'id' de la instancia.
                const propiedadPuerta = obj.properties.find(p => p.name === 'puerta'); // Se encuentra y escoge la propiedad 'puerta' de la instancia.
                const propiedadMovimientoCamara = obj.properties.find(p => p.name === 'movimientoCamara'); // Se encuentra y escoge la propiedad 'movimientoCamara' de la instancia.
                const propiedadPuertaFinal = obj.properties.find(p => p.name === 'puertaFinal'); // Se encuentra y escoge la propiedad 'puertaFinal' de la instancia.
                
                zonaTransicion.setData('id', propiedadID.value); // Guardar el valor de la propiedad 'id' de la instancia creada.
                zonaTransicion.setData('puerta', propiedadPuerta.value); // Guardar el valor de la propiedad 'puerta' de la instancia creada.
                zonaTransicion.setData('movimientoCamara', propiedadMovimientoCamara.value); // Guardar el valor de la propiedad 'movimientoCamara' de la instancia creada.
                zonaTransicion.setData('puertaFinal', propiedadPuertaFinal.value); // Guardar el valor de la propiedad 'puertaFinal' de la instancia creada.
            }

            this.grupoTransiciones.add(zonaTransicion); // Se añaden los zones a su respectivo grupo.
        });

        this.physics.add.overlap(this.marshColision, this.grupoTransiciones, (colisionJugador, zonaTransicion) => { // Detección de sobreposición entre Jugador y Zona de transición.
            console.log("CONTACTO ZONA TRANSICIÓN!!!");
            this.zonaTransicionContactoActual = zonaTransicion;
        });
        ////

        //// SISTEMA DE REAPARICIÓN TRAS CAER AL VACÍO
        // PUNTOS DE REAPARICIÓN
        this.grupoPuntosReapariciones = this.physics.add.staticGroup();

        this.capaPuntosReaparicion.objects.forEach(obj => {
            const zonaPuntoReaparicion = this.add.zone(obj.x + (obj.width/2), obj.y + (obj.height/2), obj.width, obj.height);

            if (obj.properties) {
                const propiedadReaparecerX = obj.properties.find(p => p.name === 'reaparecerX'); // Se encuentra y escoge la propiedad 'reaparecerX' de la instancia.
                const propiedadReaparecerY = obj.properties.find(p => p.name === 'reaparecerY'); // Se encuentra y escoge la propiedad 'reaparecerY' de la instancia.

                zonaPuntoReaparicion.setData('reaparecerX', propiedadReaparecerX.value); // Guardar el valor de la propiedad 'reaparecerX' de la instancia creada.
                zonaPuntoReaparicion.setData('reaparecerY', propiedadReaparecerY.value); // Guardar el valor de la propiedad 'reaparecerY' de la instancia creada.
            }

            this.grupoPuntosReapariciones.add(zonaPuntoReaparicion); // Se añaden los zones a su respectivo grupo.
        });

        this.physics.add.overlap(this.marshColision, this.grupoPuntosReapariciones, (colisionJugador, zonaPuntoReaparicion) => { // Detección de sobreposición entre Jugador y Zona de transición.
            console.log("COORDENADAS DE REAPARICIÓN GUARDADAS!");
            this.nuevoPuntoAparicionX = zonaPuntoReaparicion.getData('reaparecerX');
            this.nuevoPuntoAparicionY = zonaPuntoReaparicion.getData('reaparecerY');

            console.log(this.nuevoPuntoAparicionX, this.nuevoPuntoAparicionY);
        });
        //

        // DETECCIÓN CAIDA AL VACÍO
        this.grupoDectectoresCaidaVacio = this.physics.add.staticGroup();

        this.capaDetectarCaidaVacio.objects.forEach(obj => {
            const zonaDeteccionCaidaVacio = this.add.zone(obj.x + (obj.width/2), obj.y + (obj.height/2), obj.width, obj.height);

            if (obj.properties) {
                const propiedadCaidaVacioLiquido = obj.properties.find(p => p.name === 'liquido'); // Se encuentra y escoge la propiedad 'liquido' de la instancia.

                zonaDeteccionCaidaVacio.setData('liquido', propiedadCaidaVacioLiquido.value); // Guardar el valor de la propiedad 'liquido' de la instancia creada.
            }

            this.grupoDectectoresCaidaVacio.add(zonaDeteccionCaidaVacio);
        });

        this.physics.add.overlap(this.marshColision, this.grupoDectectoresCaidaVacio, (colisionJugador, zonaDeteccionCaidaVacio) => { // Detección de sobreposición entre Jugador y Zona de transición.
            if (this.jugadorCaidoAlVacio) return;

            console.log("Has caído al vacio.");
            
            this.jugadorCaidoAlVacio = true;
            this.permitirMovimiento = false;
            
            this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

            this.jugadorDañado = true; // Establecer que el jugador fue dañado.
            this.jugadorRodando = false; // Detener el proceso de rodar.
            this.rollCompletado = false; // Detener el proceso de rodar.

            if (this.valorSonidosMarsh) { // OPCIÓN 'SONIDO PROTAGONISTA' ACTIVADA?
                this.sound.play('sonidoJugadorGolpeadoDebil', {
                    volume: 0.8,
                    detune: this.cambioAleatorioPitchSonidos
                }); // Efecto de sonido de golpe débil al jugador.
            }

            if (!this.valorInvencibilidad) { // OPCIÓN 'INVENCIBILIDAD' ACTIVADA?
                this.multiplicadorDaño = 1;
                this.jugadorHp -= 1;
                
                this.bajarBarraVida();
            }

            this.CaidaLiquido = zonaDeteccionCaidaVacio.getData('liquido') ?? false;

            if (this.CaidaLiquido) {
                this.marshColision.setVelocityX(0);
                this.marshColision.body.setGravityY(150);
                this.marshColision.body.setVelocityY(Math.min(this.marshColision.body.velocity.y, 100));
            }

            if (this.valorTemblorPantalla) { // OPCIÓN 'TEMBLOR DE PANTALLA' ACTIVADA?
                this.cameras.main.shake(200, 0.0006); // La cámara se sacude durante 200ms para emfatizar más el impacto.
            }

            this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

            console.log("Auch! Eso debió doler!");
            console.log(this.jugadorHp);

            if (this.jugadorHp <= 0) {
                this.dead = true; // Se declara muerto al jugador.
                this.marshColision.body.setVelocityX(0); // Se detiene por completo en la coordenada X.

                this.scene.stop('InterfazDeUsuario');

                this.musicaAmbienteAleatoria.stop(); // Se detiene en seco la música de ambiente.

                if (this.valorSonidosMarsh) { // OPCIÓN 'SONIDO PROTAGONISTA' ACTIVADA?
                    this.sound.play('sonidoJugadorMorir', {
                        volume: 0.4,
                        detune: this.cambioAleatorioPitchSonidos
                    }); // Efecto de sonido de muerte.
                }

                this.marsh.anims.play('death', false); // Se reproduce la animación de muerte.

                this.marsh.once('animationcomplete-death', () => { // ** Comprueba si la animación de 'death' se ha reproducido una vez.
                    if (this.valorMusicaFondo) { // OPCIÓN 'MÚSICA DE FONDO' ACTIVADA?
                        this.musicaPantallaGameOver.setVolume(0.9);
                        this.musicaPantallaGameOver.setLoop(true);
                        this.musicaPantallaGameOver.play(); // Reproducir música de game over.
                    }
                    this.time.delayedCall(500, () => {
                        this.cameras.main.fadeOut(1500, 0, 21, 18);
                        this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, (cam, effect) => {
                            this.time.delayedCall(200, () => {
                                this.jugadorCaidoAlVacio = false;
                                this.scene.start('PantallaGameOver', { escenaActual: 'Nivel2' });
                            });
                        });
                    });
                });
            } else {
                if (this.valorSonidosMarsh) { // OPCIÓN 'SONIDO PROTAGONISTA' ACTIVADA?
                    this.sound.play('sonidoJugadorDañado', {
                        volume: 0.5,
                        detune: this.cambioAleatorioPitchSonidos
                    }); // Efecto de sonido de daño ligero al jugador.
                }

                if (this.marsh.flipX) {
                    this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                    this.marshColision.setOffset(9, 0); // AJUSTES DE COLISIONES.
                } else {
                    this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                    this.marshColision.setOffset(12, 0); // AJUSTES DE COLISIONES.
                }

                this.cameras.main.fadeOut(1000, 0, 0, 0);
                this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, (cam, effect) => {
                    this.framesInvencibilidad();
                    this.jugadorDañado = false;

                    this.marshColision.body.setGravityY(0);

                    this.marsh.setPosition(this.nuevoPuntoAparicionX, this.nuevoPuntoAparicionY);
                    this.marshColision.setPosition(this.nuevoPuntoAparicionX, this.nuevoPuntoAparicionY);

                    this.time.delayedCall(150, () => {
                        this.cameras.main.fadeIn(1000, 0, 0, 0);
                        this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_IN_COMPLETE, (cam, effect) => {
                            this.jugadorCaidoAlVacio = false;
                            this.permitirMovimiento = true;
                        });
                    });
                });
            }
        });
        //
        ////

        //// PLATAFORMAS UNA SOLA DIRECCIÓN
        this.grupoPlataformasUnaDireccion = this.physics.add.staticGroup();

        this.capaPlataformasUnaDireccion.objects.forEach(obj => {
            const zonaPlataformaUnaDireccion = this.add.zone(obj.x + (obj.width/2), obj.y + (obj.height/2), obj.width, obj.height);
            this.grupoPlataformasUnaDireccion.add(zonaPlataformaUnaDireccion);

            zonaPlataformaUnaDireccion.body.checkCollision.down = false;
            zonaPlataformaUnaDireccion.body.checkCollision.left = false;
            zonaPlataformaUnaDireccion.body.checkCollision.right = false;
        });
        ////    

        this.physics.add.collider(this.marshColision, this.grupoPlataformasUnaDireccion);

        // Creación y posición de los enemigos utilizando la capa de objetos 'spawn' del mapa.
        mapa.getObjectLayer('enemigos').objects.forEach(obj => {
            // Comprueba si en la capa de objetos 'spawn' hay marcadores de 'puercostuga' para instanciarlos en su posición.
            if (obj.name === 'puercostuga') {
                const puercostuga = new Puercostuga(this, obj.x, obj.y, this.capaColisionSuelo);
                
                // Colisión con el suelo.
                this.physics.add.collider(puercostuga.puercostugaColision, this.capaColisionSuelo);

                this.grupoEnemigos.add(puercostuga.puercostugaColision);

                // Añadir las puercostugas a la lista de enemigos.
                this.enemigos.push(puercostuga);
            }

            // Comprueba si en la capa de objetos 'spawn' hay marcadores de 'garrarpion' para instanciarlos en su posición.
            if (obj.name === 'garrarpion') {
                const garrarpion = new Garrarpion(this, obj.x, obj.y, this.capaColisionSuelo);
                
                // Colisión con el suelo.
                this.physics.add.collider(garrarpion.garrarpionColision, this.capaColisionSuelo);

                this.grupoEnemigos.add(garrarpion.garrarpionColision);

                // Añadir los garrarpiones a la lista de enemigos.
                this.enemigos.push(garrarpion);
            }
        });

        // Creación y posición de los objetos utilizando la capa de objetos 'entidades' del mapa.
        mapa.getObjectLayer('entidades').objects.forEach(obj => {
            // Comprueba si en la capa de objetos 'objects' hay un marcador de 'jugador' para instanciarlo en su posición.
            if (obj.name === 'jugador') {
                console.log("Se posicionó al jugador!");

                // Se posiciona al jugador en las coordenadas del marcador del mapa con el mismo nombre.
                this.marsh.x = obj.x;
                this.marsh.y = obj.y;
                this.marshColision.x = obj.x;
                this.marshColision.y = obj.y;

                console.log(this.marsh.x);
                console.log(this.marsh.y);
            }

            // Comprueba si en la capa de objetos 'objects' hay marcadores de 'terminal' para instanciarlos en su posición.
            if (obj.name === 'plataforma') {
                console.log("Se encontró una plataforma!");

                this.plataformaActivada = false;
                this.plataformaMovimientoHorizontal = false;
                this.plataformaMovimientoVertical = false;

                if (obj.properties) { // Detecta si la instancia nueva de 'plataforma' tiene propiedades personalizadas.
                    this.propiedadPlataformaActivada = obj.properties.find(p => p.name === 'activada'); // Se encuentra y escoge la propiedad 'activado' de la instancia.
                    this.plataformaActivada = this.propiedadPlataformaActivada.value; // El valor de la propiedad se traslada a una nueva variable.

                    this.propiedadPlataformaMovimientoHorizontal = obj.properties.find(p => p.name === 'movimientoHorizontal'); // Se encuentra y escoge la propiedad 'movimientoHorizontal' de la instancia.
                    this.plataformaMovimientoHorizontal = this.propiedadPlataformaMovimientoHorizontal.value; // El valor de la propiedad se traslada a una nueva variable.

                    this.propiedadPlataformaMovimientoVertical = obj.properties.find(p => p.name === 'movimientoVertical'); // Se encuentra y escoge la propiedad 'movimientoVertical' de la instancia.
                    this.plataformaMovimientoVertical = this.propiedadPlataformaMovimientoVertical.value; // El valor de la propiedad se traslada a una nueva variable.

                    this.propiedadPlataformaDistancia = obj.properties.find(p => p.name === 'distancia'); // Se encuentra y escoge la propiedad 'distancia' de la instancia.
                    this.plataformaMovimientoDistancia = this.propiedadPlataformaDistancia.value; // El valor de la propiedad se traslada a una nueva variable.

                    this.propiedadPlataformaMovimientoVelocidad = obj.properties.find(p => p.name === 'velocidad'); // Se encuentra y escoge la propiedad 'velocidad' de la instancia.
                    this.plataformaMovimientoVelocidad = this.propiedadPlataformaMovimientoVelocidad.value; // El valor de la propiedad se traslada a una nueva variable.

                    this.propiedadIdPlataforma = obj.properties.find(p => p.name === 'idPlataforma'); // Se encuentra y escoge la propiedad 'idPlataforma' de la instancia.
                    this.plataformaIdPlataforma = this.propiedadIdPlataforma.value; // El valor de la propiedad se traslada a una nueva variable.
                }

                this.plataforma = this.physics.add.sprite(obj.x, obj.y, 'plataforma');
                this.plataforma.setOrigin(0.5, 1);
                this.plataforma.setDepth(1);
                this.plataforma.body.setSize(48, 8);
                this.plataforma.body.setOffset(0, 0);
                this.plataforma.body.setAllowGravity(false);
                this.plataforma.body.setImmovable(true);
                this.plataforma.body.directControl = true; // **

                this.physics.add.collider(this.marshColision, this.plataforma);

                if (this.plataformaActivada) { // ¿La plataforma está activa?
                    console.log("PLATAFORMA EN MOVIMIENTO.");

                    if (this.plataformaMovimientoHorizontal) {
                        this.tweens.add({
                            targets: this.plataforma,
                            x: obj.x + this.plataformaMovimientoDistancia,
                            ease: 'Linear',
                            yoyo: true,
                            repeat: -1,
                            duration: 1000 * this.plataformaMovimientoVelocidad,
                            hold: 3000, // Se detiene cuando llega a la coordenada X de destino.
                            repeatDelay: 3000 // Se detiene cuando llega a la coordenada X de origen.
                        });
                    } else if (this.plataformaMovimientoVertical) {
                        this.tweens.add({
                            targets: this.plataforma,
                            y: obj.y + this.plataformaMovimientoDistancia,
                            ease: 'Linear',
                            yoyo: true,
                            repeat: -1,
                            duration: 1000 * this.plataformaMovimientoVelocidad,
                            hold: 3000, // Se detiene cuando llega a la coordenada X de destino.
                            repeatDelay: 3000 // Se detiene cuando llega a la coordenada X de origen.
                        }); 
                    }

                    this.plataforma.anims.play('activada', false);
                } else {
                    console.log("PLATAFORMA ESTÁTICA.");
                    this.plataforma.anims.play('desactivada', false);
                }

                this.plataforma.setData('plataformaActivada', this.propiedadPlataformaActivada.value); // Guardar el valor de la propiedad 'plataformaActivada' de la instancia creada.
                this.plataforma.setData('plataformaMovimientoHorizontal', this.propiedadPlataformaMovimientoHorizontal.value); // Guardar el valor de la propiedad 'plataformaMovimientoHorizontal' de la instancia creada.
                this.plataforma.setData('plataformaMovimientoVertical', this.propiedadPlataformaMovimientoVertical.value); // Guardar el valor de la propiedad 'plataformaMovimientoVertical' de la instancia creada.
                this.plataforma.setData('plataformaDistancia', this.propiedadPlataformaDistancia.value); // Guardar el valor de la propiedad 'plataformaDistancia' de la instancia creada.
                this.plataforma.setData('plataformaMovimientoVelocidad', this.propiedadPlataformaMovimientoVelocidad.value); // Guardar el valor de la propiedad 'plataformaMovimientoVelocidad' de la instancia creada.
                this.plataforma.setData('idPlataforma', this.propiedadIdPlataforma.value); // Guardar el valor de la propiedad 'idPlataforma' de la instancia creada.

                this.grupoPlataformas.add(this.plataforma);
                // Añadir las terminales a la lista de terminales.
                this.plataformas.push(this.plataforma);
            }

            this.physics.add.collider(this.grupoEnemigos, this.grupoPlataformas);

            // Comprueba si en la capa de objetos 'objects' hay marcadores de 'terminal' para instanciarlos en su posición.
            if (obj.name === 'terminal') {
                console.log("Se encontró una terminal!");

                const propiedadTerminalAlejada = obj.properties.find(p => p.name === 'alejada'); // Se encuentra y escoge la propiedad 'terminalAlejada' de la instancia.
                this.terminalAlejada = propiedadTerminalAlejada.value; // El valor de la propiedad se traslada a una nueva variable.

                const terminal = new Terminal(this, obj.x, obj.y, this.capaColisionSuelo, this.marshColision, this.terminalAlejada, this.cantidadRequeridaMonedas);

                this.grupoTerminales.add(terminal);

                // Añadir las terminales a la lista de terminales.
                this.terminales.push(terminal);
            }

            // Comprueba si en la capa de objetos 'objects' hay marcadores de 'terminal' para instanciarlos en su posición.
            if (obj.name === 'palanca') {
                console.log("Se encontró una palanca!");

                this.palancaActivada = false;

                if (obj.properties) { // Detecta si la instancia nueva de 'plataforma' tiene propiedades personalizadas.
                    const propiedadPalancaActivada = obj.properties.find(p => p.name === 'activada'); // Se encuentra y escoge la propiedad 'activado' de la instancia.
                    this.palancaActivada = propiedadPalancaActivada.value; // El valor de la propiedad se traslada a una nueva variable.
                    const propiedadIdPalanca = obj.properties.find(p => p.name === 'idPalanca'); // Se encuentra y escoge la propiedad 'idPalanca' de la instancia.
                    this.palancaIdPalanca = propiedadIdPalanca.value; // El valor de la propiedad se traslada a una nueva variable.
                }

                const palanca = new Palanca(this, obj.x, obj.y + 4, this.capaColisionSuelo, this.marshColision, this.palancaActivada, this.palancaIdPalanca);

                this.grupoPalancas.add(palanca);

                // Añadir las terminales a la lista de terminales.
                this.palancas.push(palanca);
            }

            // Comprueba si en la capa de objetos 'objects' hay marcadores de 'cofrePequeño' para instanciarlos en su posición.
            if (obj.name === 'cofreGrande') {
                console.log("Se encontró un cofre grande!");

                const propiedadCofreGrandeTutorial = obj.properties.find(p => p.name === 'cofreGrandeTutorial'); // Se encuentra y escoge la propiedad 'cofreTutorial' de la instancia.
                this.cofreGrandeTutorial = propiedadCofreGrandeTutorial.value; // El valor de la propiedad se traslada a una nueva variable.
                const propiedadCofreGrandeColeccionable = obj.properties.find(p => p.name === 'coleccionable'); // Se encuentra y escoge la propiedad 'coleccionable' de la instancia.
                this.cofreGrandeColeccionable = propiedadCofreGrandeColeccionable.value; // El valor de la propiedad se traslada a una nueva variable.

                this.cofreGrande = new CofreGrande(this, obj.x, obj.y, this.capaColisionSuelo, this.marshColision, this.cofreGrandeColeccionable, this.cofreGrandeTutorial);
            }

            // Comprueba si en la capa de objetos 'objects' hay marcadores de 'puertaLateral' para instanciarlos en su posición.
            if (obj.name === 'puertaLateral') {
                console.log("Se encontró una puerta lateral!");

                this.puertaLateral = new PuertaLateral(this, obj.x, obj.y, this.capaColisionSuelo, this.marshColision);
            }

            // Comprueba si en la capa de objetos 'objects' hay marcadores de 'cofrePequeño' para instanciarlos en su posición.
            if (obj.name === 'puertaFinal') {
                console.log("Se encontró la puerta para el siguiente nivel!");

                const propiedadPuertaFinalCerrada = obj.properties.find(p => p.name === 'cerrada'); // Se encuentra y escoge la propiedad 'cerrada' de la instancia.
                this.propiedadPuertaFinalCerrada = propiedadPuertaFinalCerrada.value; // El valor de la propiedad se traslada a una nueva variable.

                this.puertaFinal = new PuertaFinal(this, obj.x, obj.y, this.capaColisionSuelo, this.marshColision);

                this.puertaFinal.setData('cerrada', propiedadPuertaFinalCerrada.value); // Guardar el valor de la propiedad 'puertaFinal' de la instancia única de la puerta final.
            }

            // Comprueba si en la capa de objetos 'objects' hay marcadores de 'laser' para instanciarlos en su posición.
            if (obj.name === 'laser') {
                console.log("Se encontró un láser!");

                this.laserActivado = false;
                this.idLaser = 0;

                if (obj.properties) { // ** Detecta si la instancia nueva de 'láser' tiene propiedades personalizadas.
                    const propiedadLaserActivado = obj.properties.find(p => p.name === 'activado'); // Se encuentra y escoge la propiedad 'activado' de la instancia.
                    this.activado = propiedadLaserActivado.value; // El valor de la propiedad se traslada a una nueva variable.
                    const propiedadIdLaser = obj.properties.find(p => p.name === 'idLaser'); // Se encuentra y escoge la propiedad 'idLaser' de la instancia.
                    this.idLaser = propiedadIdLaser.value; // El valor de la propiedad se traslada a una nueva variable.
                }

                const laserMortal = new Laser(this, obj.x, obj.y, this.capaColisionSuelo, this.marshColision, this.activado, this.idLaser);
                laserMortal.setData('idLaser', this.idLaser); // Guardar el valor de la propiedad 'idLaser' de la instancia creada.

                this.grupoLasersMortales.add(laserMortal);

                // Añadir la instancia de láser a la lista de lásers.
                this.lasersMortales.push(laserMortal);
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

        this.physics.add.overlap(this.marshColision, this.grupoMonedas, (colisionJugador, moneda) => { // Detección de sobreposición entre Jugador y Moneda.
            this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

            this.sound.play('sonidoRecogerMoneda', {
                volume: 0.3,
                detune: this.cambioAleatorioPitchSonidos
            }); // Efecto de sonido de recolección de monedas.

            this.puntaje += 10; // Sumar diez puntos al puntaje actual.
            this.registry.set('puntaje', this.puntaje); // Guardar el valor del puntaje actual en el Game Registry.
            this.cantidadMonedas++; // Incrementar por 1 el valor actual de la cantidad de monedas recolectadas.
            this.registry.set('monedas', this.cantidadMonedas); // Guardar el valor actual de las monedas recolectadas en el Game Registry.

            moneda.destroy();
        }, null, this);

        // Detección de sobreposición entre Proyectil y Plataformas.
        this.physics.add.collider(this.lasers, this.capaColisionSuelo, (laser) => { // **
            if (this.valorSonidosArma) {  // OPCIÓN 'SONIDOS ARMA' ACTIVADA?
                this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

                this.sound.play('sonidoProyectilContacto', {
                    volume: 0.6,
                    detune: this.cambioAleatorioPitchSonidos
                }); // Efecto de sonido de la colisión del proyectil.
            }

            if (this.valorEfectosEspeciales) { // OPCIÓN 'EFECTOS ESPECIALES' ACTIVADA?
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
            }

            laser.destroy();
        }, null, this);

        // Detección de sobreposición entre Proyectil y Puerta lateral.
        this.physics.add.collider(this.lasers, this.puertaLateral, (laser) => { // **
            if (this.valorSonidosArma) {  // OPCIÓN 'SONIDOS ARMA' ACTIVADA?
                this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

                this.sound.play('sonidoProyectilContacto', {
                    volume: 0.6,
                    detune: this.cambioAleatorioPitchSonidos
                }); // Efecto de sonido de la colisión del proyectil.
            }

            if (this.valorEfectosEspeciales) { // OPCIÓN 'EFECTOS ESPECIALES' ACTIVADA?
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
            }

            laser.destroy();
        }, null, this);

        // Se detecta que la animación del efecto de disparo se haya completado para volver invisible el gráfico.
        this.efectoDisparoLaser.on(Phaser.Animations.Events.ANIMATION_COMPLETE_KEY + 'efectoDisparoLaser', function () {
            this.efectoDisparoLaser.setVisible(false);
        }, this);

        // Detección de sobreposición entre Proyectil e Instancia de puercostuga.
        this.physics.add.overlap(this.lasers, this.grupoEnemigos, (laser, colisionEnemigo) => { // **
            if (this.valorSonidosArma) {  // OPCIÓN 'SONIDOS ARMA' ACTIVADA?
                this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

                this.sound.play('sonidoProyectilContacto', {
                    volume: 0.6,
                    detune: this.cambioAleatorioPitchSonidos
                }); // Efecto de sonido de la colisión del proyectil.
            }

            if (this.valorSonidosEnemigos) { // OPCIÓN 'SONIDOS ENEMIGOS' ACTIVADA?
                this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

                this.sound.play('sonidoDañoEnemigo', {
                    volume: 0.7,
                    detune: this.cambioAleatorioPitchSonidos
                }); // Efecto de sonido de daño de los enemigos en general.
            }

            if (this.valorEfectosEspeciales) { // OPCIÓN 'EFECTOS ESPECIALES' ACTIVADA?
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
                // Poner la profundidad del impacto del láser.
                graficoImpactoLaser.setDepth(2);
                // Reproducir la animación del impacto del láser. 
                graficoImpactoLaser.anims.play('impactoLaser', false);
                // Reducir el tamaño de la textura del impacto del láser.
                graficoImpactoLaser.setScale(0.8);
                // Establecer la dirección del gráfico del impacto del láser según la dirección del gráfico del jugador.
                graficoImpactoLaser.flipX = this.marsh.flipX;

                graficoImpactoLaser.once('animationcomplete-impactoLaser', () => {
                    graficoImpactoLaser.destroy();
                });
            }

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
                if (this.valorSonidosMarsh) { // OPCIÓN 'SONIDOS PROTAGONISTA' ACTIVADA?
                    this.sound.play('sonidoJugadorPinchos', {
                        volume: 0.8,
                        detune: this.cambioAleatorioPitchSonidos
                    }); // Efecto de sonido de golpe débil al jugador.
                }

                if (this.valorParticulasSangre) { // OPCIÓN 'PARTÍCULAS DE SANGRE' ACTIVADA?
                    this.emisorParticulasSangre.explode(15, this.marsh.x, this.marsh.y);
                }

                if (!this.valorInvencibilidad) { // OPCIÓN 'INVENCIBILIDAD' ACTIVADA?
                    this.multiplicadorDaño = 2;
                    this.jugadorHp -= 2;
                }
            } else {
                if (this.valorSonidosMarsh) { // OPCIÓN 'SONIDOS PROTAGONISTA' ACTIVADA?
                    this.sound.play('sonidoJugadorGolpeadoDebil', {
                        volume: 0.8,
                        detune: this.cambioAleatorioPitchSonidos
                    }); // Efecto de sonido de golpe débil al jugador.
                }

                if (this.valorParticulasSangre) { // OPCIÓN 'PARTÍCULAS DE SANGRE' ACTIVADA?
                    this.emisorParticulasSangre.explode(8, this.marsh.x, this.marsh.y);
                }

                if (!this.valorInvencibilidad) { // OPCIÓN 'INVENCIBILIDAD' ACTIVADA?
                    this.multiplicadorDaño = 1;
                    this.jugadorHp -= 1;
                }
            }

            if (!this.valorInvencibilidad) {
                this.bajarBarraVida();
            }
            
            if (this.valorTemblorPantalla) {
                this.cameras.main.shake(200, 0.0006); // La cámara se sacude durante 200ms para emfatizar más el impacto.
            }

            this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

            console.log("Auch! Eso debió doler!");
            console.log(this.jugadorHp);

            if (this.jugadorHp <= 0) {
                this.dead = true; // Se declara muerto al jugador.
                this.marshColision.body.setVelocityX(0); // Se detiene por completo en la coordenada X.

                this.scene.stop('InterfazDeUsuario');

                this.musicaAmbienteAleatoria.stop(); // Se detiene en seco la música de ambiente.

                if (this.valorSonidosMarsh) { // OPCIÓN 'SONIDOS PROTAGONISTA' ACTIVADA?
                    this.sound.play('sonidoJugadorMorir', {
                        volume: 0.4,
                        detune: this.cambioAleatorioPitchSonidos
                    }); // Efecto de sonido de muerte.
                }

                this.marsh.anims.play('death', false); // Se reproduce la animación de muerte.

                this.marsh.once('animationcomplete-death', () => { // ** Comprueba si la animación de 'death' se ha reproducido una vez.
                    if (this.valorMusicaFondo) { // OPCIÓN 'MÚSICA DE FONDO' ACTIVADA?
                        this.musicaPantallaGameOver.setVolume(0.9);
                        this.musicaPantallaGameOver.setLoop(true);
                        this.musicaPantallaGameOver.play(); // Reproducir música de game over.
                    }
                    this.time.delayedCall(500, () => {
                        this.cameras.main.fadeOut(1500, 0, 21, 18);
                        this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, (cam, effect) => {
                            this.time.delayedCall(200, () => {
                                this.scene.start('PantallaGameOver', { escenaActual: 'Nivel2'}); // Cuando se realice la pantalla de GameOver, se pondrá aquí esta línea de código.
                            });
                        });
                    });
                });
            } else {
                if (this.valorSonidosMarsh) { // OPCIÓN 'SONIDOS PROTAGONISTA' ACTIVADA?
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

        this.cameras.main.startFollow(this.marshColision, true, 1, 1);

        this.cajaIndicadorInteraccionTransicion = this.add.rectangle(0, 0, 12, 10, 0x0F2025);
        this.cajaIndicadorInteraccionTransicion.setStrokeStyle(1, 0x717B6A, 1);
        this.cajaIndicadorInteraccionTransicion.setDepth(10);
        this.cajaIndicadorInteraccionTransicion.setVisible(false);

        this.cursorIndicadorInteraccionTransicion = this.add.sprite(this.cajaIndicadorInteraccionTransicion.x, this.cajaIndicadorInteraccionTransicion.y, 'cursor');
        this.cursorIndicadorInteraccionTransicion.setDepth(11);
        this.cursorIndicadorInteraccionTransicion.setVisible(false);
        this.cursorIndicadorInteraccionTransicion.anims.play('animacionCursor', false);

        this.puertaFinalOtroNivel = new PuertaFinal(this, 8, 16, this.capaColisionSuelo, this.marshColision);
        this.puertaFinalOtroNivel.anims.play('abierta', false);
        this.puertaFinalOtroNivel.setDepth(0);

        this.time.delayedCall(350, () => {
            this.puertaFinalOtroNivel.cerrarPuerta();
        });

        // Detección de ciertas teclas del teclado.
        this.teclasTeclado = this.input.keyboard.createCursorKeys();
        this.teclasTeclado.w = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
        this.teclasTeclado.a = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.teclasTeclado.s = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.teclasTeclado.d = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
        this.teclasTeclado.shift = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT);
        this.teclasTeclado.z = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Z); // Tecla de interacción para confirmar la transición a la siguiente habitación correspondiente.
        // this.teclasTeclado.enter = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER);
        this.teclasTeclado.esc = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);
        this.teclasTeclado.p = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.P);
        this.teclasTeclado.r = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.R);
        this.teclasTeclado.c = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.C); // Tecla de interacción para confirmar la transición a la siguiente habitación correspondiente.
        this.teclasTeclado.e = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E); // Tecla de interacción para confirmar la transición a la siguiente habitación correspondiente.
        // TEMPORAL!!
        this.teclasTeclado.h = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.H);

        //Efecto Fade Out de transición y música.
        this.tweens.add({
            targets: this.musicaAmbienteAleatoria,
            volume: 0.9,
            duration: 1800
        });

        this.cameras.main.fadeIn(1000, 0, 0, 0);
        this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_IN_COMPLETE, (cam, effect) => {
            this.permitirMovimiento = true;
        });
    }

    ajustarHabitacionCamara(nombreHabitacion) {
        this.habitacion = this.capaLimitesCamara.objects.find(obj => obj.name === nombreHabitacion);
        this.cameras.main.setBounds(this.habitacion.x, this.habitacion.y, this.habitacion.width, this.habitacion.height);
        this.physics.world.setBounds(this.habitacion.x, this.habitacion.y, this.habitacion.width, this.habitacion.height);
    }

    aparecerCajaInteraccionTransicion() {
        this.cajaIndicadorInteraccionTransicion.setPosition(this.zonaTransicionContactoActual.x, this.zonaTransicionContactoActual.y - 22);
        this.cajaIndicadorInteraccionTransicion.setVisible(true);

        this.cursorIndicadorInteraccionTransicion.setPosition(this.cajaIndicadorInteraccionTransicion.x, this.cajaIndicadorInteraccionTransicion.y);
        this.cursorIndicadorInteraccionTransicion.setVisible(true);
    }

    desaparecerCajaInteraccionTransicion() {
        this.cajaIndicadorInteraccionTransicion.setVisible(false);
        this.cursorIndicadorInteraccionTransicion.setVisible(false);
    }

    transicionFadeIn() {
        this.cameras.main.fadeIn(1000, 0, 0, 0);
        this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_IN_COMPLETE, (cam, effect) => {
            this.permitirMovimiento = true;
            this.transicionEnCurso = false;
        });
    }

    transicionFadeOut() {
        this.permitirMovimiento = false; // No se permite al jugador moverse mientras se transiciona de habitación.

        this.desaparecerCajaInteraccionTransicion();

        this.transicionPuertaFinal = this.zonaTransicionContactoActual.getData('puertaFinal'); // Obtener el valor de la propiedad 'puertaFinal' del zone de transición que contacta con el jugador.
        this.transicionMovimientoCamara = this.zonaTransicionContactoActual.getData('movimientoCamara'); // Obtener el valor de la propiedad 'movimientoCamara' del zone de transición que contacta con el jugador.
        this.transicionID = this.zonaTransicionContactoActual.getData('id'); // Obtener el valor de la propiedad 'id' del zone de transición que contacta con el jugador.

        this.cameras.main.fadeOut(1000, 0, 0, 0); // La cámara se oscurece.
        this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, (cam, effect) => { // Detecta el momento exacto donde la transición 'FADE OUT' de la cámara termina.
            if (this.transicionPuertaFinal) {
                this.registry.set('jugadorTieneArma', this.jugadorArmado); // Guardar el valor del boolean que comprueba si el jugador está armado o no en el Game Registry.
                this.scene.start('PantallaNivelCompletado', { escenaActual: 'Nivel2' });
            } else {
                if (this.transicionMovimientoCamara) {
                    // Hacer que la cámara siga al jugador.
                    this.cameras.main.startFollow(this.marshColision, true, 1, 1);
                }
                this.transicionSiguienteHabitacion(this.transicionID); 
            }
        });
    }

    transicionSiguienteHabitacion(idSiguienteHabitacion) { // Dependiendo del valor de la propiedad 'id' del zone de transición, se traslada el personaje a una habitación u otra.
        if (idSiguienteHabitacion == 0) {
            this.ajustarHabitacionCamara('habitacion1');
            this.marsh.setPosition(360, -16);
            this.marshColision.setPosition(360, -16);
        }
        if (idSiguienteHabitacion == 1) {
            this.ajustarHabitacionCamara('habitacion2');
            this.marsh.setPosition(904, -16);
            this.marshColision.setPosition(904, -16);
        }
        if (idSiguienteHabitacion == 2) {
            this.ajustarHabitacionCamara('habitacion1');
            this.marsh.setPosition(360, -16);
            this.marshColision.setPosition(360, -16);
        }
        if (idSiguienteHabitacion == 3) {
            this.ajustarHabitacionCamara('habitacion3');
            this.marsh.setPosition(760, -544);
            this.marshColision.setPosition(760, -544);
        }
        if (idSiguienteHabitacion == 4) {
            this.ajustarHabitacionCamara('habitacion1');
            this.marsh.setPosition(104, -192);
            this.marshColision.setPosition(104, -192);
        }

        this.transicionFadeIn();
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

    moverPlataformaEstatica(idPalanca) {
        console.log('[!][!][!] CAMBIO [!][!][!]');

        this.grupoPlataformas.children.forEach(plataforma => {
            const idPlataforma = plataforma.getData('idPlataforma') ?? 0;

            if (idPalanca === idPlataforma) {
                const plataformaActivada = plataforma.getData('plataformaActivada') ?? false;
                const plataformaMovimientoHorizontal = plataforma.getData('plataformaMovimientoHorizontal') ?? false;
                const plataformaMovimientoVertical = plataforma.getData('plataformaMovimientoVertical') ?? false;
                const plataformaDistancia = plataforma.getData('plataformaDistancia') ?? 0;
                const plataformaMovimientoVelocidad = plataforma.getData('plataformaMovimientoVelocidad') ?? 0;

                plataforma.anims.play('activada', false);

                if (plataformaMovimientoHorizontal) {
                    this.tweens.add({
                        targets: plataforma,
                        x: plataforma.x + plataformaDistancia,
                        ease: 'Linear',
                        yoyo: true,
                        repeat: -1,
                        duration: 1000 * plataformaMovimientoVelocidad,
                        hold: 3000, // Se detiene cuando llega a la coordenada X de destino.
                        repeatDelay: 3000 // Se detiene cuando llega a la coordenada X de origen.
                    });
                } else if (plataformaMovimientoVertical) {
                    this.tweens.add({
                        targets: plataforma,
                        y: plataforma.y + plataformaDistancia,
                        ease: 'Linear',
                        yoyo: true,
                        repeat: -1,
                        duration: 1000 * plataformaMovimientoVelocidad,
                        hold: 3000, // Se detiene cuando llega a la coordenada X de destino.
                        repeatDelay: 3000 // Se detiene cuando llega a la coordenada X de origen.
                    }); 
                }
            }
        });
    }

    cambiarEstadoLaser(idPalanca) {
        console.log('[!][!][!] CAMBIO [!][!][!]');

        this.grupoLasersMortales.children.forEach(laser => {
            const idLaser = laser.getData('idLaser') ?? 0;

            if (idPalanca === idLaser) {
                if (laser.activado) {
                    laser.desactivarLaserMortal();
                } else {
                    laser.activarLaserMortal();
                }
            }
        });
    }

    update (time, delta)
    {
        // Pulsar una de las teclas de "Pausa" para pausar el juego y mostrar la pantalla de pausa.
        if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.esc)) {
            // Pausar la escena por completo.
            this.musicaAmbienteAleatoria.setVolume(0.3);
            this.scene.pause();
            this.scene.launch('PantallaPausa', { escenaActual: 'Nivel2' }); // Se pasa a la pantalla de pausa la información que especifica en qué escena se encuentra el jugador en ese mismo momento (en este caso, 'nivel1').
        }

        if (this.zonaTransicionContactoActual && !this.physics.overlap(this.marshColision, this.zonaTransicionContactoActual)) {
            this.zonaTransicionContactoActual = null;

            this.desaparecerCajaInteraccionTransicion();
        }

        if (this.zonaTransicionContactoActual && !this.transicionEnCurso) {
            this.transicionPuerta = this.zonaTransicionContactoActual.getData('puerta'); // Obtener el valor de la propiedad 'puerta' del zone de transición que contacta con el jugador.
            this.transicionPuertaFinal = this.zonaTransicionContactoActual.getData('puertaFinal'); // Obtener el valor de la propiedad 'puertaFinal' del zone de transición que contacta con el jugador.
            this.PuertaFinalCerrada = this.puertaFinal.getData('cerrada'); // Obtener el valor de la propiedad 'cerrada' del zone de transición que contacta con el jugador.

            this.aparecerCajaInteraccionTransicion();

            if (this.transicionPuerta) { // Puertas no cerradas, accesibles en todo momento.
                if ((Phaser.Input.Keyboard.JustDown(this.teclasTeclado.e)) && !this.jugadorDañado && !this.jugadorRodando && !this.jugadorCayendo && !this.jugadorSaltando && !this.jugadorCaminando && !this.jugadorCorriendo) {
                    if (this.transicionEnCurso) return;

                    this.transicionEnCurso = true;
                    this.transicionFadeOut();
                }
            } else if (this.transicionPuertaFinal){ // Puerta final cerrada. Solo se puede abrir si se pagan las monedas en la terminal.
                if (!this.PuertaFinalCerrada) { // Comprueba si la puerta final no está cerrada.
                    if ((Phaser.Input.Keyboard.JustDown(this.teclasTeclado.e)) && !this.jugadorDañado && !this.jugadorRodando && !this.jugadorCayendo && !this.jugadorSaltando && !this.jugadorCaminando && !this.jugadorCorriendo) {
                        if (this.transicionEnCurso) return;

                        this.transicionEnCurso = true;
                        this.transicionFadeOut();
                    } 
                } else {
                    if ((Phaser.Input.Keyboard.JustDown(this.teclasTeclado.e)) && !this.jugadorDañado && !this.jugadorRodando && !this.jugadorCayendo && !this.jugadorSaltando && !this.jugadorCaminando && !this.jugadorCorriendo) {
                        this.puertaFinal.puertaCerrada(); // Llamar la función de la puerta final para monstrar un mensaje que indique que está cerrada.
                    } 
                }
            } else { // Transición de habitación a habitación no relacionada con las puertas.
                this.transicionEnCurso = true;
                this.transicionFadeOut();
            }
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
            if (this.permitirMovimiento) {
                //Offset de la posición de aparición del efecto de disparo en la coordenada X.
                var offsetEfectoDisparoLaserX = this.marsh.flipX ? -8 : 8;

                // Hacer que el efecto de disparar el laser siga al jugador y se posicione en la salida de la pistola.
                this.efectoDisparoLaser.setPosition(this.marsh.x + offsetEfectoDisparoLaserX, this.marsh.y - 15);

                // El proceso de disparar solo se dará si el jugador está armado.
                if (this.jugadorArmado) {
                    // Pulsar una de las teclas de "Disparar" para comenzar el proceso de "Disparo".
                    if ((Phaser.Input.Keyboard.JustDown(this.teclasTeclado.z) || (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.p))) && (time - this.ultimaBalaDisparada > 250)) {
                        if (this.balasActuales >= 1) {
                            if (!this.jugadorRodando == true) {

                                if (this.valorSonidosArma) {
                                    this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

                                    this.sound.play('sonidoArmaProyectilDisparo', {
                                        volume: 0.5,
                                        detune: this.cambioAleatorioPitchSonidos
                                    }); // Efecto de sonido de disparo.
                                }

                                var tileX = this.capaColisionSuelo.worldToTileX(creacionLaserX);
                                var tileY = this.capaColisionSuelo.worldToTileY(creacionLaserY);
                                var tileActual = this.capaColisionSuelo.getTileAt(tileX, tileY);

                                if (tileActual && tileActual.collides) {
                                    return; 
                                }

                                if (!this.valorMunicionInfinita) { // OPCIÓN "MUNICIÓN INFINITA" ACTIVADA?
                                    this.balasActuales--;
                                    console.log(this.balasActuales);
                                    this.registry.set('balas', "x" + this.balasActuales + "/" + this.balasMaximas); // Guardar las balas restantes del arma en el Game Registry.
                                } else {
                                    this.registry.set('balas', "xINF"); // Guardar las balas restantes del arma en el Game Registry.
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

                                if (this.valorEfectosEspeciales) { // OPCIÓN "EFECTOS ESPECIALES" ACTIVADA?
                                    // Hacer visible el efecto de disparo, reducir el tamaño de su textura y reproducir la animación.
                                    this.efectoDisparoLaser.setVisible(true);
                                    this.efectoDisparoLaser.setScale(0.8);
                                    this.efectoDisparoLaser.anims.play('efectoDisparoLaser', false);
                                }
                            }
                        } else {
                            if (!this.jugadorRodando == true) {
                                if (this.valorSonidosArma) { // OPCIÓN "SONIDOS ARMA" ACTIVADA?
                                    this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

                                    this.sonidoAleatorioDisparoFallo = Phaser.Math.RND.pick(this.sonidosProyectilDisparoFallo); // Se escoge un valor aleatorio del array.

                                    this.sound.play(this.sonidoAleatorioDisparoFallo, {
                                        detune: this.cambioAleatorioPitchSonidos,
                                        volume: 0.9
                                    }); // Efecto de sonido de no tener munición e intentar disparar con el arma.
                                }
                                console.log("Sin munición! Presiona 'R' para recargar!");
                            }
                        }
                    }

                    if ((Phaser.Input.Keyboard.JustDown(this.teclasTeclado.r))) {
                        if (!this.recargandoArma && this.balasActuales < this.balasMaximas) {
                            if (!this.valorMunicionInfinita) { // OPCIÓN "MUNICIÓN INFINITA" ACTIVADA?
                                this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

                                this.sound.play('sonidoJugadorRecargando', {
                                    volume: 0.75,
                                    detune: this.cambioAleatorioPitchSonidos
                                }); // Efecto de sonido de recarga.
                            }

                            this.recargarArma();
                        }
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

                // Pulsar una de las teclas de 'Roll' para comenzar el proceso de 'Roll'.
                if ((Phaser.Input.Keyboard.JustDown(this.teclasTeclado.s) || (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.down))) && !this.jugadorRodando && this.marshColision.body.blocked.down && this.barraStaminaAncho >= 36) {
                    this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

                    if (!this.valorStaminaInfinita) {
                        this.barraStaminaAncho -= 36;
                        this.registry.set('controlStamina', this.barraStaminaAncho);
                    }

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

                            if (this.jugadorArmado) {
                                if (!this.teclasTeclado.shift.isDown) { // Tecla para correr.
                                    this.marshColision.setVelocityX(-70);

                                    this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                                    this.marshColision.setOffset(13, 0); // AJUSTES DE COLISIONES.
                                } else {
                                    if (this.barraStaminaAncho >= 1) {
                                        this.marshColision.setVelocityX(-115);

                                        this.marshColision.setSize(16, 23); // AJUSTES DE COLISIONES.
                                        this.marshColision.setOffset(3, 0); // AJUSTES DE COLISIONES.
                                    } else {
                                        this.marshColision.setVelocityX(-70);

                                        this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                                        this.marshColision.setOffset(8, 0); // AJUSTES DE COLISIONES.    
                                    }

                                    if (!this.valorStaminaInfinita) { // OPCIÓN "STAMINA INFINITA" ACTIVADA?
                                        this.barraStaminaAncho -= 0.6;

                                        if (this.barraStaminaAncho < 0) {
                                            this.barraStaminaAncho = 0;
                                        }

                                        console.log(this.barraStaminaAncho);
                                        this.registry.set('controlStamina', this.barraStaminaAncho);
                                    }
                                    
                                    this.marshColision.setSize(16, 23); // AJUSTES DE COLISIONES.
                                    this.marshColision.setOffset(12, 0); // AJUSTES DE COLISIONES.
                                }
                            } else {
                                if (!this.teclasTeclado.shift.isDown) { // Tecla para correr.
                                    this.marshColision.setVelocityX(-70);

                                    this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                                    this.marshColision.setOffset(12, 0); // AJUSTES DE COLISIONES.
                                } else {
                                    if (this.barraStaminaAncho >= 1) {
                                        this.marshColision.setVelocityX(-115);

                                        this.marshColision.setSize(16, 23); // AJUSTES DE COLISIONES.
                                        this.marshColision.setOffset(-13, 0); // AJUSTES DE COLISIONES.
                                    } else {
                                        this.marshColision.setVelocityX(-70);

                                        this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                                        this.marshColision.setOffset(12, 0); // AJUSTES DE COLISIONES.    
                                    }

                                    if (!this.valorStaminaInfinita) { // OPCIÓN "STAMINA INFINITA" ACTIVADA?
                                        this.barraStaminaAncho -= 0.6;

                                        if (this.barraStaminaAncho < 0) {
                                            this.barraStaminaAncho = 0;
                                        }

                                        console.log(this.barraStaminaAncho);
                                        this.registry.set('controlStamina', this.barraStaminaAncho);
                                    }
                                    
                                    this.marshColision.setSize(16, 23); // AJUSTES DE COLISIONES.
                                    this.marshColision.setOffset(12, 0); // AJUSTES DE COLISIONES.
                                }
                            }
                        } else if (this.teclasTeclado.right.isDown || this.teclasTeclado.d.isDown) { // Teclas derecha.
                            this.marsh.flipX = false;

                            if (this.jugadorArmado) {
                                if (!this.teclasTeclado.shift.isDown) { // Tecla para correr.
                                    this.marshColision.setVelocityX(70);

                                    this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                                    this.marshColision.setOffset(8, 0); // AJUSTES DE COLISIONES.
                                } else {
                                    if (this.barraStaminaAncho >= 1) {
                                        this.marshColision.setVelocityX(115);

                                        this.marshColision.setSize(16, 23); // AJUSTES DE COLISIONES.
                                        this.marshColision.setOffset(3, 0); // AJUSTES DE COLISIONES.
                                    } else {
                                        this.marshColision.setVelocityX(70);

                                        this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                                        this.marshColision.setOffset(8, 0); // AJUSTES DE COLISIONES.    
                                    }

                                    if (!this.valorStaminaInfinita) {
                                        this.barraStaminaAncho -= 0.6;

                                        if (this.barraStaminaAncho < 0) {
                                            this.barraStaminaAncho = 0;
                                        }

                                        console.log(this.barraStaminaAncho);
                                        this.registry.set('controlStamina', this.barraStaminaAncho);
                                    }
                                }
                            } else {
                                if (!this.teclasTeclado.shift.isDown) { // Tecla para correr.
                                    this.marshColision.setVelocityX(70);

                                    this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                                    this.marshColision.setOffset(9, 0); // AJUSTES DE COLISIONES.
                                } else {
                                    if (this.barraStaminaAncho >= 1) {
                                        this.marshColision.setVelocityX(115);

                                        this.marshColision.setSize(16, 23); // AJUSTES DE COLISIONES.
                                        this.marshColision.setOffset(6, 0); // AJUSTES DE COLISIONES.
                                    } else {
                                        this.marshColision.setVelocityX(70);

                                        this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                                        this.marshColision.setOffset(9, 0); // AJUSTES DE COLISIONES.    
                                    }

                                    if (!this.valorStaminaInfinita) {
                                        this.barraStaminaAncho -= 0.6;

                                        if (this.barraStaminaAncho < 0) {
                                            this.barraStaminaAncho = 0;
                                        }

                                        console.log(this.barraStaminaAncho);
                                        this.registry.set('controlStamina', this.barraStaminaAncho);
                                    }
                                }
                            }
                        } else {
                            if (this.dead == false) { // Si no presiona ninguna tecla de movimiento y no está muerto.
                                this.marshColision.setVelocityX(0);

                                if (!this.valorStaminaInfinita) {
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
                                }

                                if (this.jugadorArmado) {
                                    if (this.marsh.flipX) {
                                        this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                                        this.marshColision.setOffset(13, 0); // AJUSTES DE COLISIONES.
                                    } else {
                                        this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                                        this.marshColision.setOffset(8, 0); // AJUSTES DE COLISIONES.
                                    }
                                } else {
                                    if (this.marsh.flipX) {
                                        this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                                        this.marshColision.setOffset(11, 0); // AJUSTES DE COLISIONES.
                                    } else {
                                        this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                                        this.marshColision.setOffset(10, 0); // AJUSTES DE COLISIONES.
                                    }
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
            }
            ////////////////////

            // Animaciones.
            if (!this.jugadorRodando) { // Si el jugador no está rodando.
                if (this.jugadorArmado) {
                    if (!this.marshColision.body.blocked.down) {
                        if (this.marshColision.body.velocity.y < 0) {
                            this.marsh.anims.play('jumpArmado', true);

                            this.jugadorSaltando = true; // El jugador está saltando.
                            this.jugadorCaminando = false; // El jugador no está caminando.
                            this.jugadorCorriendo = false; // El jugador no está corriendo.
                        } else {
                            this.marsh.anims.play('fallArmado', true);

                            this.jugadorSaltando = false; // El jugador no está saltando.
                            this.jugadorCayendo = true; // El jugador está cayendo.
                        }
                    } else {
                        if (this.marshColision.body.velocity.x > 0 || this.marshColision.body.velocity.x < 0) {
                            if (this.teclasTeclado.shift.isDown && this.barraStaminaAncho >= 1) {
                                this.marsh.anims.play('runArmado', true);

                                this.jugadorSaltando = false;
                                this.jugadorCayendo = false; // El jugador ha tocado el suelo.
                                this.jugadorCorriendo = true; // El jugador está corriendo.
                                this.jugadorCaminando = false; // El jugador no está caminando.
                            } else {
                                this.marsh.anims.play('walkArmado', true);

                                this.jugadorSaltando = false; // El jugador no está saltando.
                                this.jugadorCayendo = false; // El jugador ha tocado el suelo.
                                this.jugadorCaminando = true; // El jugador está caminando.
                                this.jugadorCorriendo = false; // El jugador no está corriendo.
                            } 
                        } else {
                            if (this.jugadorCayendo == true) { // Comprobar que el jugador estaba cayendo justo en ese momento.
                                this.sonidoAleatorioPisada = Phaser.Math.RND.pick(this.sonidosPisadas);

                                this.sound.play(this.sonidoAleatorioPisada, {
                                    detune: this.cambioAleatorioPitchSonidos
                                }); // Efecto de sonido de pisar el suelo tras aterrizar.
                            }

                            this.marsh.anims.play('idleArmado', true);

                            this.jugadorSaltando = false; // El jugador no está saltando.
                            this.jugadorCayendo = false; // El jugador ha tocado el suelo.
                            this.jugadorCaminando = false; // El jugador no está caminando.
                            this.jugadorCorriendo = false; // El jugador no está corriendo.
                        }
                    }
                } else {
                    if (!this.marshColision.body.blocked.down) {
                        if (this.marshColision.body.velocity.y < 0) {
                            this.marsh.anims.play('jump', true);

                            this.jugadorSaltando = true; // El jugador está saltando.
                            this.jugadorCaminando = false; // El jugador no está caminando.
                            this.jugadorCorriendo = false; // El jugador no está corriendo.
                        } else {
                            this.marsh.anims.play('fall', true);

                            this.jugadorSaltando = false; // El jugador no está saltando.
                            this.jugadorCayendo = true; // El jugador está cayendo.
                        }
                    } else {
                        if (this.marshColision.body.velocity.x > 0 || this.marshColision.body.velocity.x < 0) {
                            if (this.teclasTeclado.shift.isDown && this.barraStaminaAncho >= 1) {
                                this.marsh.anims.play('run', true);

                                this.jugadorSaltando = false; // El jugador no está saltando.
                                this.jugadorCayendo = false; // El jugador ha tocado el suelo.
                                this.jugadorCorriendo = true; // El jugador está corriendo.
                                this.jugadorCaminando = false; // El jugador no está caminando.
                            } else {
                                this.marsh.anims.play('walk', true);

                                this.jugadorSaltando = false; // El jugador no está saltando.
                                this.jugadorCayendo = false; // El jugador ha tocado el suelo.
                                this.jugadorCaminando = true; // El jugador está caminando.
                                this.jugadorCorriendo = false; // El jugador no está corriendo.
                            }
                        } else {
                            if (this.jugadorCayendo == true) { // Comprobar que el jugador estaba cayendo justo en ese momento.
                                this.sonidoAleatorioPisada = Phaser.Math.RND.pick(this.sonidosPisadas);

                                this.sound.play(this.sonidoAleatorioPisada, {
                                    detune: this.cambioAleatorioPitchSonidos
                                }); // Efecto de sonido de pisar el suelo tras aterrizar.
                            }

                            this.marsh.anims.play('idle', true);

                            this.jugadorSaltando = false; // El jugador no está saltando.
                            this.jugadorCayendo = false; // El jugador ha tocado el suelo.
                            this.jugadorCaminando = false; // El jugador no está caminando.
                            this.jugadorCorriendo = false; // El jugador no está corriendo.
                        }
                    }
                }
            } else { // Si el jugador está rodando, reproducir la animación correspondiente.
                this.marsh.anims.play('roll', true);

                this.jugadorSaltando = false; // El jugador no está saltando.
                this.jugadorCayendo = false; // El jugador ha tocado el suelo.
                this.jugadorCaminando = false; // El jugador no está caminando.
                this.jugadorCorriendo = false; // El jugador no está corriendo.
            }

            if (this.jugadorRodando == true && this.marshColision.body.blocked.left || this.marshColision.body.blocked.right) { // Si el jugador está rodando y se choca contra los laterales de una plataforma, se detiene el movimiento del jugador y el proceso de 'roll'.
                if (this.sonidoRodandoRopa) {
                    this.sonidoRodandoRopa.stop();
                }
                if (this.sonidoRodandoWoosh) {
                    this.sonidoRodandoWoosh.stop();
                }

                this.marshColision.setVelocityX(0);
                this.jugadorSaltando = false; // El jugador no está saltando.
                this.jugadorCayendo = false; // El jugador ha tocado el suelo.
                this.jugadorRodando = false; // El jugador no está rodando.
            }
        }

        if (this.enemigos) { // Comprueba si hay instancias en la array.
            this.enemigos.forEach((enemigo) => { // A cada enemigo creado se le va actualizando
                if (enemigo.update) {
                    enemigo.update();
                }
            });
        }

        if (this.terminales) { // Comprueba si hay instancias en la array.
            this.terminales.forEach((terminal) => { // A cada terminal creada se le va actualizando
                if (terminal.update) {
                    terminal.update();
                }
            });
        }

        if (this.palancas) { // Comprueba si hay instancias en la array.
            this.palancas.forEach((palanca) => { // A cada palanca creada se le va actualizando
                if (palanca.update) {
                   palanca.update();
                }
            });
        }

        if (this.cofreGrande) {
            this.cofreGrande.update();
        }

        if (this.puertaFinal) {
            this.puertaFinal.update();
        }

        if (this.puertaLateral) {
            this.puertaLateral.update();
        }

        if (this.lasersMortales) {
            this.lasersMortales.forEach((laserMortal) => { // A cada láser creado se le va actualizando
                if (laserMortal.update) {
                    laserMortal.update();
                }
            });
        }
    }
}
