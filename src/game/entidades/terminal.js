import { GameObjects, Math as pMath } from 'phaser';
import * as Phaser from 'phaser';

const {Sprite} = GameObjects;

export class Terminal extends Sprite {
    constructor(scene, x, y, colisionSuelo, jugador, alejada, cantidadRequeridaMonedas) {
        super(scene, x, y, 'terminal');
        this.scene = scene;
        this.capaColisionSuelo = colisionSuelo;
        this.marshColision = jugador;
        this.terminalAlejada = alejada;
        this.cantidadRequeridaMonedas = cantidadRequeridaMonedas;

        this.scene.add.existing(this);
        this.scene.physics.add.existing(this);

        this.setOrigin(0.5, 1);
        this.setDepth(0);

        this.reproduciendoAnimacionError = false;

        this.CentroX = this.scene.cameras.main.width / 2;
        this.CentroY = this.scene.cameras.main.height / 2;

        // Colisión con el suelo.
        this.scene.physics.add.collider(this, this.capaColisionSuelo);

        this.hayContacto = false;

        this.scene.physics.add.overlap(this.marshColision, this, () => {
            if (!this.contactoConTerminal) {
                this.activarTerminal();
                this.contactoConTerminal = true; 
            }

            this.hayContacto = true;
        });

        // Aparece reproduciendo la animación de 'desactivada'.
        this.anims.play('terminalDesactivada');

        //// CAJA INDICADORA DE PAGO DE MONEDAS
        this.textoCantidadMonedas = this.scene.add.bitmapText(this.x + 5, this.y - 52, 'kubasta', 'x' + this.cantidadRequeridaMonedas, 8);
        this.textoCantidadMonedas.setOrigin(0.5);
        this.textoCantidadMonedas.setDepth(11);
        this.textoCantidadMonedas.setVisible(false);

        this.monedaIndicador = this.scene.add.sprite(this.x - 9, this.textoCantidadMonedas.y, 'moneda');
        this.monedaIndicador.setOrigin(0.5);
        this.monedaIndicador.setDepth(11);
        this.monedaIndicador.setVisible(false);

        this.cajaIndicadorPago = this.scene.add.rectangle(this.x, this.textoCantidadMonedas.y, this.textoCantidadMonedas.width + this.monedaIndicador.width + 20, this.monedaIndicador.height + 10, 0x0F2025);
        this.cajaIndicadorPago.setStrokeStyle(1, 0x717B6A, 1);
        this.cajaIndicadorPago.setOrigin(0.5);
        this.cajaIndicadorPago.setDepth(10);
        this.cajaIndicadorPago.setVisible(false);
        ////

        this.cajaIndicadorInteraccion = this.scene.add.rectangle(this.cajaIndicadorPago.x, this.cajaIndicadorPago.y + 16, 12, 10, 0x0F2025);
        this.cajaIndicadorInteraccion.setStrokeStyle(1, 0x717B6A, 1);
        this.cajaIndicadorInteraccion.setDepth(10);
        this.cajaIndicadorInteraccion.setVisible(false);

        this.cursorIndicadorInteraccion = this.scene.add.sprite(this.cajaIndicadorInteraccion.x, this.cajaIndicadorInteraccion.y, 'cursor');
        this.cursorIndicadorInteraccion.setDepth(11);
        this.cursorIndicadorInteraccion.setVisible(false);
        this.cursorIndicadorInteraccion.anims.play('animacionCursor', false);

        this.sonidoTerminalEncender = this.scene.sound.add('sonidoTerminalEncender');
        this.sonidoTerminalApagar = this.scene.sound.add('sonidoTerminalApagar');
        this.sonidoTerminalInsuficiente = this.scene.sound.add('sonidoTerminalInsuficiente');
        this.sonidoTerminalPagoAceptado = this.scene.sound.add('sonidoTerminalPagoAceptado');
    }

    activarTerminal() {
        this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

        this.sonidoTerminalEncender.setDetune(this.cambioAleatorioPitchSonidos);
        this.sonidoTerminalEncender.setVolume(0.8);
        this.sonidoTerminalEncender.play();

        this.textoCantidadMonedas.setVisible(true);
        this.monedaIndicador.setVisible(true);
        this.cajaIndicadorPago.setVisible(true);
        this.cajaIndicadorInteraccion.setVisible(true);
        this.cursorIndicadorInteraccion.setVisible(true);
        this.anims.play('terminalActivada', true);
    }

    desactivarTerminal() {
        this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

        this.sonidoTerminalApagar.setDetune(this.cambioAleatorioPitchSonidos);
        this.sonidoTerminalApagar.setVolume(0.9);
        this.sonidoTerminalApagar.play();

        this.textoCantidadMonedas.setVisible(false);
        this.monedaIndicador.setVisible(false);
        this.cajaIndicadorPago.setVisible(false);
        this.cajaIndicadorInteraccion.setVisible(false);
        this.cursorIndicadorInteraccion.setVisible(false);
        this.anims.play('terminalDesactivada', true);
    }

    update() {
        if (!this.hayContacto && !this.reproduciendoAnimacionError && this.contactoConTerminal ) {
            if (this.puertaAbierta) return; // Si la puerta ya se está abriendo o ya está abierta, se ignora todo el contenido de la condición.

            this.desactivarTerminal();
            this.contactoConTerminal = false;
        }

        this.hayContacto = false;

        if ((Phaser.Input.Keyboard.JustDown(this.scene.teclasTeclado.e)) && !this.scene.jugadorDañado && !this.scene.jugadorRodando && !this.scene.jugadorCayendo && !this.scene.jugadorSaltando) {
            if (this.puertaAbierta) return; // Si la puerta ya se está abriendo o ya está abierta, se ignora todo el contenido de la condición.

            if (this.contactoConTerminal) {
                if (this.scene.cantidadMonedas < this.scene.cantidadRequeridaMonedas) { // El jugador no tiene todas las monedas necesarias.
                    this.sonidoTerminalInsuficiente.setDetune(this.cambioAleatorioPitchSonidos);
                    this.sonidoTerminalInsuficiente.setVolume(0.7);
                    this.sonidoTerminalInsuficiente.play();

                    const colorInicial = Phaser.Display.Color.ValueToColor(0xDFE5E1); // **
                    const colorFinal = Phaser.Display.Color.ValueToColor(0xD53C6A); // **

                    const interpolador = { r: colorInicial.r, g: colorInicial.g, b: colorInicial.b }; // **

                    this.scene.tweens.add ({
                        targets: interpolador,
                        r: colorFinal.r, // **
                        g: colorFinal.g, // **
                        b: colorFinal.b, // **
                        duration: 200,
                        yoyo: true,
                        repeat: 0,
                        onUpdate: () => {
                            const colorActual = Phaser.Display.Color.GetColor(interpolador.r, interpolador.g, interpolador.b); 
                            this.textoCantidadMonedas.setTint(colorActual);
                        }
                    });

                    if (!this.reproduciendoAnimacionError) {
                            console.log("Espera, no tienes suficientes monedas!");
                            this.reproduciendoAnimacionError = true;
                            this.anims.play('insuficiente', false); // Reproducir animación de 'insuficiente'.

                            this.scene.time.delayedCall(1800, () => {
                            if (this.contactoConTerminal) {
                                this.anims.play('terminalActivada', true);
                            }

                            this.reproduciendoAnimacionError = false;
                        });
                    }
                } else { // El jugador tiene todas las monedas necesarias.
                    // Si el jugador introduce las monedas necesarias, la puerta se abre.
                    console.log("Puerta abierta, adelante!");

                    this.cambioAleatorioPitchSonidos = Phaser.Math.Between(-100, 100); // Valor aleatorio de pitch.

                    this.puertaAbierta = true; // La puerta se va a abrir.
                    this.scene.puertaFinal.setData('cerrada', false);

                    var escenaIU = this.scene.scene.get('InterfazDeUsuario');

                    escenaIU.gastarMonedasTerminal();

                    this.anims.play('pagado', false); // Reproducir animación de 'insuficiente'.
                    this.cajaIndicadorInteraccion.setVisible(false);
                    this.cursorIndicadorInteraccion.setVisible(false);

                    this.sonidoTerminalPagoAceptado.setDetune(this.cambioAleatorioPitchSonidos);
                    this.sonidoTerminalPagoAceptado.setVolume(0.8);
                    this.sonidoTerminalPagoAceptado.play();

                    this.monedaIndicador.setVisible(false);
                    this.textoCantidadMonedas.setText('BIEN HECHO.');

                    this.cajaIndicadorPago.setVisible(false);

                    this.cajaIndicadorPagoCompletado = this.scene.add.rectangle(this.x + 3, this.textoCantidadMonedas.y, this.textoCantidadMonedas.width + 20, this.monedaIndicador.height + 10, 0x0F2025);
                    this.cajaIndicadorPagoCompletado.setStrokeStyle(1, 0x717B6A, 1);
                    this.cajaIndicadorPagoCompletado.setOrigin(0.5);
                    this.cajaIndicadorPagoCompletado.setDepth(10);
                    this.cajaIndicadorPagoCompletado.setVisible(true);

                    this.scene.time.delayedCall(500, () => {
                        this.scene.tweens.add ({
                            targets: [this.textoCantidadMonedas, this.cajaIndicadorPagoCompletado],
                            alpha: 0,
                            duration: 800,
                            repeat: 0,
                            ease: 'Quad.easeOut',
                            onComplete: () => {
                                this.anims.play('terminalDesactivada', false); // Reproducir animación de 'desactivada'.
                                this.scene.time.delayedCall(300, () => {
                                    if (this.terminalAlejada) {
                                        //// CAJA INDICADORA DE COLECCIONABLE CONSEGUIDO.
                                        this.textoPuertaFinalAbrierta = this.scene.add.bitmapText(this.CentroX, this.CentroY + 60, 'kubasta', 'Una puerta se abre en la distancia.', 8);
                                        this.textoPuertaFinalAbrierta.setOrigin(0.5);
                                        this.textoPuertaFinalAbrierta.setDepth(10);
                                        this.textoPuertaFinalAbrierta.setVisible(true);
                                        this.textoPuertaFinalAbrierta.setScrollFactor(0);
                                        
                                        this.cajaPuertaFinalAbrierta = this.scene.add.rectangle(this.CentroX, this.textoPuertaFinalAbrierta.y, this.textoPuertaFinalAbrierta.width + 31, this.textoPuertaFinalAbrierta.height + 10, 0x0F2025);
                                        this.cajaPuertaFinalAbrierta.setStrokeStyle(1, 0x717B6A, 1);
                                        this.cajaPuertaFinalAbrierta.setOrigin(0.5);
                                        this.cajaPuertaFinalAbrierta.setDepth(9);
                                        this.cajaPuertaFinalAbrierta.setVisible(true);
                                        this.cajaPuertaFinalAbrierta.setScrollFactor(0);
                                        ////
                                    }

                                    this.scene.puertaFinal.abrirPuerta(); // Llamar la función de la puerta final para poder abrirla.
                                    this.scene.time.delayedCall(4500, () => { // 4500ms donde el mensaje es visible.
                                        if (this.terminalAlejada) { 
                                            this.textoPuertaFinalAbrierta.setVisible(false);
                                            this.cajaPuertaFinalAbrierta.setVisible(false);
                                        }
                                    });
                                });
                            }
                        }); // Efecto 'FADE IN' para el mensaje, una vez realizado el pago de monedas.
                    });
                }
            }
        }
    }
}