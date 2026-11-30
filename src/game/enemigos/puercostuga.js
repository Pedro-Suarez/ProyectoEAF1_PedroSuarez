import { GameObjects, Math as pMath } from 'phaser';
import * as Phaser from 'phaser';

const {Sprite} = GameObjects;

export class Puercostuga extends Sprite {
    constructor(scene, x, y, floor) {
        super(scene, x, y, 'puercostuga');
        this.scene = scene;
        this.floor = floor;
        this.hp = 15;
        this.speed = 25;
        this.muere = false;
        this.temporizadorDaño = null;
        this.hacerDañoDobleAlCaerEncima = true;

        this.scene.add.existing(this);

        // Efectos de sonido.
        this.sonidosPuercostugaDañada = ['sonidoPuercostugaDañada01', 'sonidoPuercostugaDañada02'];

        this.sonidoPuercostugaMorir = this.scene.sound.add('sonidoPuercostugaMorir');
        //

        //Poner el origen del sprite en la zona inferior centro.
        this.setOrigin(0.5, 1);
        // Poner la profundidad de la puercostuga.
        this.setDepth(1);

        //Añadir una colisión falsa con cada instancia.
        this.puercostugaColision = this.scene.physics.add.sprite(x, y, 'puercostuga');
        this.scene.physics.add.existing(this.puercostugaColision);

        //Hacer que la gravedad afecte las colisiones falsas y volverlas invisibles.
        this.puercostugaColision.body.setAllowGravity(true);
        this.puercostugaColision.setVisible(false);

        // Aparece reproduciendo la animación de 'walk'.
        this.anims.play('puercostugaWalk', true);

        // Aparece con una veclocidad determinada en la coordenada X.
        this.puercostugaColision.body.setVelocityX(this.speed);

        // NUEVOS CAMBIOS!!!
        this.puercostugaColision.daño = (cantidad) => {
            if (this.hp <= 0 || this.muere) return;

            this.hp -= cantidad;
            console.log(this.hp);

            this.scene.puntaje += 5; // Sumar cinco puntos al puntaje actual.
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

                this.scene.cantidadEnemigosDerrotados++;
                this.scene.registry.set('enemigosDerrotados', this.scene.cantidadEnemigosDerrotados);

                if (this.puercostugaColision && this.puercostugaColision.body) {
                    this.puercostugaColision.body.setVelocity(0, 0); // Se detiene la colisión falsa de la Puercostuga.
                    this.puercostugaColision.body.enable = false; // Se desactiva el cuerpo físico de la Puercostuga.
                }

                if (this.valorSonidosEnemigos) { // OPCIÓN 'SONIDOS ENEMIGOS' ACTIVADA?
                    this.scene.sound.play('sonidoPuercostugaMorir', {
                        volume: 0.5,
                        detune: this.cambioAleatorioPitchSonidos
                    }); // Efecto de sonido de muerte.
                }

                this.anims.play('puercostugaDeath', true); // Se reproduce su animación de 'death'.
                this.once('animationcomplete-puercostugaDeath', () => { // ** Comprueba si la animación de 'death' se ha reproducido una vez.
                    if (this.puercostugaColision) { // Se detecta la colisión falsa para poder destruirla.
                        this.desaparecerPuercostuga();
                    }
                });
            } else {
                if (this.valorSonidosEnemigos) { // OPCIÓN 'SONIDOS ENEMIGOS' ACTIVADA?
                    this.sonidoAleatorioPuercostugaDañada = Phaser.Math.RND.pick(this.sonidosPuercostugaDañada); // Se escoge un valor aleatorio del array.
                                    
                    this.scene.sound.play(this.sonidoAleatorioPuercostugaDañada, {
                        volume: 0.6,
                        detune: this.cambioAleatorioPitchSonidos
                    }); // Efecto de sonido de daño.
                }

                // Reproduce la animación de 'Hit' al ser golpeado por el proyectil.
                this.anims.play('puercostugaHit', true);
                // Se detiene su movimiento.
                this.puercostugaColision.body.setVelocityX(0);
                // Se confirma que la instancia de la Puercostuga ha entrado en contacto con un proyectil.
                this.dado = true;
                // Se añade un delay de 300 ms, y cuando termina, la instancia de la Puercostuga afectada vuelve a moverse.
                this.temporizadorDaño = this.scene.time.delayedCall(300, () => {
                    if (this.muere) return; // Si la Puercostuga ya está muriendo, se ignora el contenido del temporizador.

                    this.anims.play('puercostugaWalk', true);
                    this.dado = false;
                    this.temporizadorDaño = null; // Hacer que el temporizador vuelva a ser nulo.
                });
            }
        };
    }

    desaparecerPuercostuga() {
        this.scene.tweens.add ({
            targets: this,
            alpha: 0,
            duration: 400,
            onComplete: () => {
                this.puercostugaColision.destroy();
                this.destroy();
            }
        });
    }

    update() {
        if (!this.puercostugaColision || !this.puercostugaColision.body || this.muere || this.dado) return;

        this.setPosition(this.puercostugaColision.x, this.puercostugaColision.body.bottom);

        if (this.puercostugaColision.body.velocity.x === 0) {
            this.puercostugaColision.body.setVelocityX(this.flipX ? -this.speed : this.speed);
        }

        const velocityX = this.puercostugaColision.body.velocity.x;
        const xPos = this.puercostugaColision.x;
        const yPos = this.puercostugaColision.body.bottom;

        if (velocityX < 0) {
            this.setFlipX(true);
        } else if (velocityX > 0) {
            this.setFlipX(false);
        }

        let llegaAlBorde = false; 
        if (this.floor) { // **
            const distanciaAdelante = velocityX > 0 ? 5 : -5;
            const tileDelante = this.floor.getTileAtWorldXY(xPos + distanciaAdelante, yPos + 4);
            llegaAlBorde = !tileDelante && this.puercostugaColision.body.blocked.down;
        }

        if (this.puercostugaColision.body.blocked.left) {
            this.puercostugaColision.body.setVelocityX(this.speed);
            this.setFlipX(false);
        } 
        else if (this.puercostugaColision.body.blocked.right) {
            this.puercostugaColision.body.setVelocityX(-this.speed);
            this.setFlipX(true);
        } 
        else if (llegaAlBorde) { // **
            const nuevaVel = velocityX > 0 ? -this.speed : this.speed;
            this.puercostugaColision.body.setVelocityX(nuevaVel);
            this.setFlipX(nuevaVel < 0);
        }
    }
}