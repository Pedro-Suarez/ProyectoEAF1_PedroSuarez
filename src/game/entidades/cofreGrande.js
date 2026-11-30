import { GameObjects, Math as pMath } from 'phaser';
import * as Phaser from 'phaser';
import { Puercostuga } from '../enemigos/puercostuga.js';

const {Sprite} = GameObjects;

export class CofreGrande extends Sprite {
    constructor(scene, x, y, colisionSuelo, jugador, coleccionable, cofreGrandeTutorial) {
        super(scene, x, y, 'cofreGrande');
        this.scene = scene;
        this.capaColisionSuelo = colisionSuelo;
        this.marshColision = jugador;
        this.cofreGrandeColeccionable = coleccionable;
        this.cofreGrandeTutorial = cofreGrandeTutorial;

        this.CentroX = this.scene.cameras.main.width / 2;
        this.CentroY = this.scene.cameras.main.height / 2;

        this.scene.add.existing(this);
        this.scene.physics.add.existing(this, true);

        // Colisión con el suelo.
        this.scene.physics.add.collider(this, this.capaColisionSuelo);

        this.detectorJugador = this.scene.add.zone(this.x, this.y - this.width/2, 45, 45); // Crear detector de área para el jugador.
        this.scene.physics.add.existing(this.detectorJugador, true);

        this.cofreAbierto = false;
        this.contactoCofre = false;

        this.setOrigin(0.5, 1);
        this.setDepth(0);

        this.scene.physics.add.overlap(this.marshColision, this.detectorJugador, () => { 
            console.log("Hay contacto!!");
            this.contactoCofre = true; 
        });

        //// ANIMACIONES DEL COFRE
        this.anims.create({
            key: 'cerrado',
            frames: [ { key: 'cofreGrande', frame: 0 } ],
            frameRate: 20
        });

        this.anims.create({
            key: 'abierto',
            frames: this.anims.generateFrameNumbers('cofreGrande', { start: 3, end: 5 }),
            frameRate: 4,
            repeat: 0
        });
        ////

        this.sonidosPuercostuga = ['sonidoPuercostugaDañada01', 'sonidoPuercostugaDañada02'];

        // Aparece reproduciendo la animación de 'cerrado'.
        this.anims.play('cerrado');

        if (this.cofreGrandeColeccionable == 'arma') {
            this.colecionableConseguido = this.scene.add.sprite(this.x, this.y - 14, 'colecionables', 0);
        } else if (this.cofreGrandeColeccionable == 'tarjeta') {
            this.colecionableConseguido = this.scene.add.sprite(this.x, this.y - 14, 'colecionables', 1);
        }
        this.colecionableConseguido.alpha = 0;
        this.colecionableConseguido.setDepth(0);

        this.cajaIndicadorInteraccion = this.scene.add.rectangle(this.x, this.y - 23, 12, 10, 0x0F2025);
        this.cajaIndicadorInteraccion.setStrokeStyle(1, 0x717B6A, 1);
        this.cajaIndicadorInteraccion.setDepth(10);
        this.cajaIndicadorInteraccion.setVisible(true);

        this.cursorIndicadorInteraccion = this.scene.add.sprite(this.cajaIndicadorInteraccion.x, this.cajaIndicadorInteraccion.y, 'cursor');
        this.cursorIndicadorInteraccion.setDepth(11);
        this.cursorIndicadorInteraccion.setVisible(true);
        this.cursorIndicadorInteraccion.anims.play('animacionCursor', false);

        this.sonidoCofreGrandeAbrir = this.scene.sound.add('sonidoCofreGrandeAbrir');
        this.sonidoCofreGrandeColeccionableArma = this.scene.sound.add('sonidoCofreGrandeColeccionableArma');
        this.sonidoCofreGrandeColeccionableConseguido = this.scene.sound.add('sonidoCofreGrandeColeccionableConseguido');
        this.sonidoArmaEquipada = this.scene.sound.add('sonidoArmaEquipada');

        this.teclaInteraccionCofre = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.C);
    }

    mostrarIndicadorInteraccion() {
        this.cajaIndicadorInteraccion.setVisible(true);
        this.cursorIndicadorInteraccion.setVisible(true);
    }

    quitarIndicadorInteraccion() {
        this.cajaIndicadorInteraccion.setVisible(false);
        this.cursorIndicadorInteraccion.setVisible(false);
    }

    abrirCofre() {
        if (this.cofreAbierto) return;

        this.quitarIndicadorInteraccion();

        this.cofreAbierto = true;

        this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

        this.sonidoCofreGrandeAbrir.setDetune(this.cambioAleatorioPitchSonidos);
        this.sonidoCofreGrandeAbrir.setVolume(0.9);
        this.sonidoCofreGrandeAbrir.play();

        this.anims.play('abierto');

        this.once('animationcomplete-abierto', () => { // Comprueba si la animación de 'abierto' del cofre se ha reproducido una vez.
            this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

            this.sonidoCofreGrandeColeccionableArma.setDetune(this.cambioAleatorioPitchSonidos);
            this.sonidoCofreGrandeColeccionableArma.setVolume(0.9);
            this.sonidoCofreGrandeColeccionableArma.play();

            this.scene.time.delayedCall(200, () => {
                this.scene.tweens.add ({
                    targets: this.colecionableConseguido,
                    y: this.colecionableConseguido.y - 2,
                    alpha: 1,
                    duration: 900,
                    repeat: 0,
                    ease: 'Quad.easeOut',
                    onComplete: () => {
                        if (this.cofreGrandeColeccionable == 'arma') {
                            this.scene.time.delayedCall(300, () => {
                                console.log("Has conseguido un arma!");

                                this.scene.musicaAmbienteAleatoria.pause();

                                //// CAJA INDICADORA DE COLECCIONABLE CONSEGUIDO.
                                this.textoColecionableConseguido = this.scene.add.bitmapText(this.CentroX, this.CentroY + 60, 'kubasta', 'HAS CONSEGUIDO UN ARMA!', 8);
                                this.textoColecionableConseguido.setOrigin(0.5);
                                this.textoColecionableConseguido.setDepth(20);
                                this.textoColecionableConseguido.setVisible(true);
                                this.textoColecionableConseguido.setScrollFactor(0);
                                
                                this.cajaColecionableConseguido = this.scene.add.rectangle(this.CentroX, this.textoColecionableConseguido.y, this.textoColecionableConseguido.width + 31, this.textoColecionableConseguido.height + 10, 0x0F2025);
                                this.cajaColecionableConseguido.setStrokeStyle(1, 0x717B6A, 1);
                                this.cajaColecionableConseguido.setOrigin(0.5);
                                this.cajaColecionableConseguido.setDepth(19);
                                this.cajaColecionableConseguido.setVisible(true);
                                this.cajaColecionableConseguido.setScrollFactor(0);
                                ////
                                
                                this.sonidoCofreGrandeColeccionableConseguido.setVolume(0.8);
                                this.sonidoCofreGrandeColeccionableConseguido.play();

                                this.scene.time.delayedCall(3800, () => {
                                    var escenaIU = this.scene.scene.get('InterfazDeUsuario');

                                    escenaIU.hacerVisibleIUArma();

                                    this.scene.registry.set('armaObtenida', this.scene.jugadorArmado);

                                    this.scene.musicaAmbienteAleatoria.resume();

                                    //// Se destruyen los elementos de la caja indicadora de coleccionable conseguido (y también el coleccionable que había en el cofre).
                                    this.textoColecionableConseguido.setVisible(false);
                                    this.cajaColecionableConseguido.setVisible(false);
                                    this.colecionableConseguido.destroy();
                                    ////

                                    this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

                                    this.sonidoArmaEquipada.setDetune(this.cambioAleatorioPitchSonidos);
                                    this.sonidoArmaEquipada.setVolume(0.7);
                                    this.sonidoArmaEquipada.play();

                                    this.scene.jugadorArmado = true; // Las animaciones del jugador cambiarán y ahora podrá disparar.  

                                    if (this.cofreGrandeTutorial) {
                                        this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

                                        this.scene.time.delayedCall(850, () => {
                                            if (this.scene.valorSonidosEnemigos) {
                                                this.sonidoAleatorioPuercostuga = Phaser.Math.RND.pick(this.sonidosPuercostuga); // Se escoge un valor aleatorio del array.               
                                                this.scene.sound.play(this.sonidoAleatorioPuercostuga, {
                                                    volume: 0.6,
                                                    detune: this.cambioAleatorioPitchSonidos
                                                }); // Efecto de sonido de Puercostuga.
                                            }

                                            const puercostuga = new Puercostuga(this.scene, 696, -920, this.capaColisionSuelo);

                                            // Colisión con el suelo.
                                            this.scene.physics.add.collider(puercostuga.puercostugaColision, this.capaColisionSuelo);

                                            this.scene.grupoEnemigos.add(puercostuga.puercostugaColision);

                                            // Añadir las puercostugas a la lista de enemigos.
                                            this.scene.enemigos.push(puercostuga);

                                            this.scene.time.delayedCall(300, () => {
                                                this.scene.marsh.setFlipX(true);
                                                this.scene.permitirMovimiento = true; // Se le permite mover de nuevo al jugador.
                                            });
                                        });
                                    } else {
                                        this.scene.permitirMovimiento = true; // Se le permite mover de nuevo al jugador.
                                    }
                                });
                            });
                        }
                        if (this.cofreGrandeColeccionable == 'tarjeta') {
                            this.scene.time.delayedCall(300, () => {
                                console.log("Has conseguido una tarjeta!");

                                this.scene.musicaAmbienteAleatoria.pause();

                                //// CAJA INDICADORA DE COLECCIONABLE CONSEGUIDO.
                                this.textoColecionableConseguido = this.scene.add.bitmapText(this.CentroX, this.CentroY + 60, 'kubasta', 'HAS CONSEGUIDO UNA TARJETA!', 8);
                                this.textoColecionableConseguido.setOrigin(0.5);
                                this.textoColecionableConseguido.setDepth(20);
                                this.textoColecionableConseguido.setVisible(true);
                                this.textoColecionableConseguido.setScrollFactor(0);
                                
                                this.cajaColecionableConseguido = this.scene.add.rectangle(this.CentroX, this.textoColecionableConseguido.y, this.textoColecionableConseguido.width + 31, this.textoColecionableConseguido.height + 10, 0x0F2025);
                                this.cajaColecionableConseguido.setStrokeStyle(1, 0x717B6A, 1);
                                this.cajaColecionableConseguido.setOrigin(0.5);
                                this.cajaColecionableConseguido.setDepth(19);
                                this.cajaColecionableConseguido.setVisible(true);
                                this.cajaColecionableConseguido.setScrollFactor(0);
                                ////
                                
                                this.sonidoCofreGrandeColeccionableConseguido.setVolume(0.8);
                                this.sonidoCofreGrandeColeccionableConseguido.play();

                                this.scene.time.delayedCall(3800, () => {
                                    var escenaIU = this.scene.scene.get('InterfazDeUsuario');

                                    escenaIU.hacerVisibleInventarioTarjeta();

                                    this.scene.tarjetaEnInventario = true;

                                    this.scene.musicaAmbienteAleatoria.resume();

                                    //// Se destruyen los elementos de la caja indicadora de coleccionable conseguido (y también el coleccionable que había en el cofre).
                                    this.textoColecionableConseguido.setVisible(false);
                                    this.cajaColecionableConseguido.setVisible(false);
                                    this.colecionableConseguido.destroy();
                                    ////

                                    this.scene.permitirMovimiento = true; // Se le permite mover de nuevo al jugador.
                                });
                            });
                        }
                    }
                }); // Movimiento suave hacia arriba y efecto 'FADE IN' del coleccionable.
            });
        });
    }

    update() {
        if (this.contactoCofre && !this.scene.jugadorDañado && !this.scene.jugadorRodando && !this.scene.jugadorCayendo && !this.scene.jugadorSaltando) {
            if (!this.cofreAbierto) {
                this.mostrarIndicadorInteraccion(); // Se hace visible el indicador que avisa al jugador que puede interaccionar con el cofre.
            }
        } else {
            this.quitarIndicadorInteraccion(); // Se quita el indicador que avisa al jugador que puede interaccionar con el cofre.
        }

        if ((Phaser.Input.Keyboard.JustDown(this.teclaInteraccionCofre)) && !this.scene.jugadorDañado && !this.scene.jugadorRodando && !this.scene.jugadorCayendo && !this.scene.jugadorSaltando) {
            if (this.cofreAbierto) return; // Si la puerta ya se está abriendo o ya está abierta, se ignora todo el contenido de la condición.
            
            console.log("¡TECLA C DETECTADA!");
            
            if (this.contactoCofre) { // El jugador se encuentra dentro de la zona de interacción del cofre.
                
                if (this.scene.jugadorArmado) { // Se comprueba si el jugador va armado o no.
                    this.scene.marsh.anims.play('idleArmado', false); // Reproducir animación 'idle' sin arma.
                } else {
                    this.scene.marsh.anims.play('idle', false); // Reproducir animación 'idle' con arma.
                }

                this.scene.marshColision.setVelocity(0); // Se detiene por completo al jugador.
                this.scene.permitirMovimiento = false; // No se le permite mover mientras abre el cofre.

                this.abrirCofre(); // Se llama la función para llevar a cabo todo el proceso de abrir el cofre.
            }
        }
        this.contactoCofre = false;
    }
}