import { GameObjects, Math as pMath } from 'phaser';
import * as Phaser from 'phaser';

const {Sprite} = GameObjects;

export class Garrarpion extends Sprite {
    constructor(scene, x, y, floor) {
        super(scene, x, y, 'garrarpion');
        this.scene = scene;
        this.floor = floor;
        this.hp = 30;
        this.speed = 15;
        this.muere = false;
        this.temporizadorDaño = null;
        this.offsetSpriteGarrarpion = 0;
        this.hacerDañoDobleAlCaerEncima = false;

        this.scene.add.existing(this);

        // Efectos de sonido.
        this.sonidosGarrarpionDañado = ['sonidoGarrarpionDañado01', 'sonidoGarrarpionDañado02', 'sonidoGarrarpionDañado03'];

        this.sonidoGarrarpionMorir = this.scene.sound.add('sonidoGarrarpionMorir');
        //

        //Poner el origen del sprite en la zona inferior centro.
        this.setOrigin(0.5, 1);
        // Poner la profundidad del garrarpión.
        this.setDepth(1);

        //Añadir una colisión falsa con cada instancia.
        this.garrarpionColision = this.scene.physics.add.sprite(x, y, 'garrarpion');
        this.scene.physics.add.existing(this.garrarpionColision);

        //Hacer que la gravedad afecte las colisiones falsas y volverlas invisibles.
        this.garrarpionColision.body.setAllowGravity(true);
        this.garrarpionColision.setVisible(false);

        this.garrarpionColision.setSize(25, 28); // AJUSTES DE COLISIONES.
        this.garrarpionColision.setOffset(0, 0); // AJUSTES DE COLISIONES.

        // Aparece reproduciendo la animación de 'walk'.
        this.anims.play('GarrarpionWalk', true);

        // Aparece con una veclocidad determinada en la coordenada X.
        this.garrarpionColision.body.setVelocityX(this.speed);

        // NUEVOS CAMBIOS!!!
        this.garrarpionColision.daño = (cantidad) => {
            if (this.hp <= 0 || this.muere) return;

            this.hp -= cantidad;
            console.log(this.hp);

            this.scene.puntaje += 10; // Sumar diez puntos al puntaje actual.
            this.scene.registry.set('puntaje', this.scene.puntaje); // Guardar el valor del puntaje actual en el Game Registry.

            if (this.scene.valorParticulasSangre) { // OPCIÓN 'PARTÍCULAS DE SANGRE' ACTIVADA?
                this.scene.emisorParticulasSangre.explode(6, this.x, this.y);
            }

            if (this.temporizadorDaño) { // **
                this.temporizadorDaño.remove();
                this.temporizadorDaño = null;
            }

            if (this.hp <= 0) {
                this.muere = true;
                if (this.garrarpionColision && this.garrarpionColision.body) {
                    this.garrarpionColision.body.setVelocity(0, 0); // Se detiene la colisión falsa del garrarpion.
                    this.garrarpionColision.body.enable = false; // Se desactiva el cuerpo físico del garrarpion.
                }

                if (this.valorSonidosEnemigos) { // OPCIÓN 'SONIDOS ENEMIGOS' ACTIVADA?
                    this.scene.sound.play('sonidoGarrarpionMorir', {
                        volume: 0.8,
                        detune: this.cambioAleatorioPitchSonidos
                    }); // Efecto de sonido de muerte.
                }

                this.anims.play('GarrarpionDeath', true); // Se reproduce su animación de 'death'.
                this.once('animationcomplete-GarrarpionDeath', () => { // ** Comprueba si la animación de 'death' se ha reproducido una vez.
                    if (this.garrarpionColision) { // Se detecta la colisión falsa para poder destruirla.
                        this.desaparecergarrarpion();
                    }
                });
            } else {
                if (this.valorSonidosEnemigos) { // OPCIÓN 'SONIDOS ENEMIGOS' ACTIVADA?
                    this.sonidoAleatorioGarrarpionDañado = Phaser.Math.RND.pick(this.sonidosGarrarpionDañado); // Se escoge un valor aleatorio del array.
                    
                    this.scene.sound.play(this.sonidoAleatorioGarrarpionDañado, {
                        detune: this.cambioAleatorioPitchSonidos
                    }); // Efecto de sonido de daño.
                }

                // Reproduce la animación de 'Hit' al ser golpeado por el proyectil.
                this.anims.play('GarrarpionHit', true);
                // Se detiene su movimiento.
                this.garrarpionColision.body.setVelocityX(0);
                // Se confirma que la instancia del garrarpion ha entrado en contacto con un proyectil.
                this.dado = true;
                // Se añade un delay de 300 ms, y cuando termina, la instancia del garrarpion afectado vuelve a moverse.
                this.temporizadorDaño = this.scene.time.delayedCall(300, () => {
                    if (this.muere) return; // Si el garrarpion ya está muriendo, se ignora el contenido del temporizador.

                    this.anims.play('GarrarpionWalk', true);
                    this.dado = false;
                    this.temporizadorDaño = null; // Hacer que el temporizador vuelva a ser nulo.
                });
            }
        };
    }

    desaparecergarrarpion() {
        this.scene.tweens.add ({
            targets: this,
            alpha: 0,
            duration: 400,
            onComplete: () => {
                this.garrarpionColision.destroy();
                this.destroy();
            }
        });
    }

    update() {
        if (!this.garrarpionColision || !this.garrarpionColision.body) return; // Si el cuerpo físico del Garrarpión no existe, se ignora todo dentro del update();

        if (this.muere) { // Comprueba si el Garrarpión está muerto.
            if (this.anims.currentAnim && this.anims.currentAnim.key == 'GarrarpionDeath' && this.frame.name == 'GarrarpionDeath-3.png') { // Se comprueba si se está reproduciendo la animación de 'death' para añadir un ligero offset al gráfico del protagonista cuando se llegue al último frame.
                this.offsetSpriteGarrarpion = 2;
            }

            this.setPosition(this.garrarpionColision.x, this.garrarpionColision.body.bottom + this.offsetSpriteGarrarpion);
            return;
        }

        if (this.dado) return;

        this.setPosition(this.garrarpionColision.x, this.garrarpionColision.body.bottom + this.offsetSpriteGarrarpion);

        if (this.garrarpionColision.body.velocity.x === 0) {
            this.garrarpionColision.body.setVelocityX(this.flipX ? -this.speed : this.speed);
        }

        const velocityX = this.garrarpionColision.body.velocity.x;
        const xPos = this.garrarpionColision.x;
        const yPos = this.garrarpionColision.body.bottom;

        if (velocityX < 0) {
            this.setFlipX(true);
            this.garrarpionColision.setSize(25, 28); // AJUSTES DE COLISIONES.
            this.garrarpionColision.setOffset(-1, 0); // AJUSTES DE COLISIONES.
        } else if (velocityX > 0) {
            this.setFlipX(false);
            this.garrarpionColision.setSize(25, 28); // AJUSTES DE COLISIONES.
            this.garrarpionColision.setOffset(0, 0); // AJUSTES DE COLISIONES.
        }

        let llegaAlBorde = false; 
        if (this.floor) { // **
            const distanciaAdelante = velocityX > 0 ? 5 : -5;
            const tileDelante = this.floor.getTileAtWorldXY(xPos + distanciaAdelante, yPos + 4);
            llegaAlBorde = !tileDelante && this.garrarpionColision.body.blocked.down;
        }

        if (this.garrarpionColision.body.blocked.left) {
            this.garrarpionColision.body.setVelocityX(this.speed);
            this.setFlipX(false);
        } 
        else if (this.garrarpionColision.body.blocked.right) {
            this.garrarpionColision.body.setVelocityX(-this.speed);
            this.setFlipX(true);
        } 
        else if (llegaAlBorde) { // **
            const nuevaVel = velocityX > 0 ? -this.speed : this.speed;
            this.garrarpionColision.body.setVelocityX(nuevaVel);
            this.setFlipX(nuevaVel < 0);
        }
    }
}