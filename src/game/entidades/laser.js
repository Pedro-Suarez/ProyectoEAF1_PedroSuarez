import { GameObjects, Math as pMath } from 'phaser';
import * as Phaser from 'phaser';

const {Sprite} = GameObjects;

export class Laser extends Sprite {
    constructor(scene, x, y, floor, jugador, laserActivado, idLaser) {
        super(scene, x, y, 'laserMortal');
        this.scene = scene;
        this.floor = floor;
        this.marshColision = jugador;
        this.activado = laserActivado;
        this.idLaser = idLaser;

        this.scene.add.existing(this);
        this.scene.physics.add.existing(this, true);

        this.setOrigin(0.5, 1);
        this.setDepth(1);

        this.scene.physics.add.collider(this, this.floor);

        this.detectorJugador = this.scene.add.zone(this.x, this.y - 24, 5, 28); // Crear detector de área para el jugador.
        this.scene.physics.add.existing(this.detectorJugador, true);

        // Colisión con el suelo y el jugador.
        this.scene.physics.add.collider(this.detectorJugador, this.marshColision, (laser, jugador) => { // Detección de sobreposición entre Jugador y Láser.
            if (this.activado) {
                console.log("ACTIVADO!!");
                this.restarVidaJugador();
            }
        }, null, this);

        //// ANIMACIONES DEL LÁSER
        this.anims.create({
            key: 'activado',
            frames: this.anims.generateFrameNumbers('laserMortal', { start: 0, end: 3 }),
            frameRate: 3,
            repeat: -1
        });

        this.anims.create({
            key: 'desactivado',
            frames: [ { key: 'laserMortal', frame: 8 } ],
            frameRate: 20
        });

        this.anims.create({
            key: 'desactivandose',
            frames: this.anims.generateFrameNumbers('laserMortal', { start: 4, end: 8 }),
            frameRate: 4
        });
        ////

        if (this.activado) {
            this.activarLaserMortal();
        } else {
            this.desactivarLaserMortal();
        }
    }

    activarLaserMortal() {
        this.activado = true;
        this.anims.play('activado', false);
        this.detectorJugador.body.enable = true;
    }

    desactivarLaserMortal() {
        this.activado = false;
        this.anims.play('desactivado', false);
        this.detectorJugador.body.enable = false;
    }

    restarVidaJugador() {
        this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.
        
        if (this.scene.jugadorDañado == true || this.scene.jugadorInvFrames == true) return; // Si el jugador ya fue dañado o tiene los frames de invencibilidad, se ignora la detección y todo su proceso.
        
        this.scene.jugadorCayendo = this.marshColision.body.velocity.y > 0; // Detectar si el jugador está cayendo.
        this.scene.jugadorEncimaEnemigo = this.marshColision.y < this.y; // Detectar si el jugador se encuentra encima del enemigo.
        
        this.scene.jugadorDañado = true; // Establecer que el jugador fue dañado.
        this.scene.jugadorRodando = false; // Detener el proceso de rodar.
        this.scene.rollCompletado = false; // Detener el proceso de rodar.

        this.scene.multiplicadorDaño = 1;
        this.scene.jugadorHp -= 1;

        this.scene.bajarBarraVida();
        this.scene.cameras.main.shake(200, 0.0006); // La cámara se sacude durante 200ms para emfatizar más el impacto.

        console.log("Auch! Eso debió doler!");
        console.log(this.scene.jugadorHp);

        this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.
        
        if (this.scene.jugadorHp <= 0) {
            this.scene.dead = true; // Se declara muerto al jugador.
            this.marshColision.body.setVelocityX(0); // Se detiene por completo en la coordenada X.
        
            this.scene.musicaAmbienteAleatoria.stop(); // Se detiene en seco la música de ambiente.
        
            this.scene.sound.play('sonidoJugadorMorir', {
                volume: 0.4,
                detune: this.cambioAleatorioPitchSonidos
            }); // Efecto de sonido de muerte.
        
            this.scene.marsh.anims.play('death', false); // Se reproduce la animación de muerte.
        
            this.scene.marsh.once('animationcomplete-death', () => { // ** Comprueba si la animación de 'death' se ha reproducido una vez.
                this.scene.musicaGameOver.setVolume(0.9);
                this.scene.musicaGameOver.setLoop(true);
                this.scene.musicaGameOver.play(); // Reproducir música de game over.
                this.scene.time.delayedCall(500, () => {
                    this.scene.cameras.main.fadeOut(1500, 0, 21, 18);
                    this.scene.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, (cam, effect) => {
                        this.scene.time.delayedCall(200, () => {
                        //this.scene.start('GameOver'); // Cuando se realice la pantalla de GameOver, se pondrá aquí esta línea de código.
                        });
                    });
                });
            });
        } else {
            this.scene.sound.play('sonidoJugadorDañado', {
                volume: 0.5,
                detune: this.cambioAleatorioPitchSonidos
            }); // Efecto de sonido de daño ligero al jugador.

            // Movimiento de retroceso al recibir daño.
            var VelocidadRetrocesoX = this.marshColision.x > this.x ? 90 : -90;
            this.marshColision.body.setVelocityY(-45);
            this.marshColision.body.setVelocityX(VelocidadRetrocesoX);
        
            if (this.scene.marsh.flipX) {
                this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                this.marshColision.setOffset(9, 0); // AJUSTES DE COLISIONES.
            } else {
                this.marshColision.setSize(11, 23); // AJUSTES DE COLISIONES.
                this.marshColision.setOffset(12, 0); // AJUSTES DE COLISIONES.
            }
        
            // Delay obligatorio de 400 ms.
            this.scene.time.delayedCall(400, () => {
                //Se llama la función para activar los frames de invencibilidad del jugador.
                this.scene.framesInvencibilidad();
                // Se detiene el proceso de daño del jugador.
                this.scene.jugadorDañado = false;
            });
        }
    }

    update() {
        //
    }
}