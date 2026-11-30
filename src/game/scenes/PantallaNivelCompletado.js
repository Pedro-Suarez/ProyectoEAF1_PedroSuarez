import { Scene } from 'phaser';

import * as Phaser from 'phaser';

export class PantallaNivelCompletado extends Scene
{
    constructor ()
    {
        super('PantallaNivelCompletado');

        this.puntaje = 0;
        this.cantidadMonedas = 0;
        this.cantidadEnemigosDerrotados = 0;
    }

    preload ()
    {
        //
    }

    init(data) {
        this.escenaActual = data.escenaActual;
    }

    create ()
    {
        this.anchoCamara = this.cameras.main.width;
        this.altoCamara = this.cameras.main.height;

        this.opcionSeleccionada = 0;
        this.opcionSalirSeleccionada = 0;
        
        // Detección de ciertas teclas del teclado.
        this.teclasTeclado = this.input.keyboard.createCursorKeys();
        this.teclasTeclado.w = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
        this.teclasTeclado.s = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.teclasTeclado.e = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
        this.teclasTeclado.esc = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);
        this.teclasTeclado.z = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Z);

        // Efectos de sonido.
        this.sonidoOpcionHover = this.sound.add('sonidoOpcionHover');
        this.sonidoOpcionSeleccionar = this.sound.add('sonidoOpcionSeleccionar');
        this.sonidoOpcionCancelar = this.sound.add('sonidoOpcionCancelar');

        this.mensajesAleatorios = [
            'Esto solo acaba de comenzar.',
            'Estás vivo. Considerate afortunado.',
            'Bien hecho, pero no te emociones.'
        ];

        this.mensajesAleatoriosPacifistaSinArma = [
            'Creo que te olvidaste de algo importante.',
            '...Ser pacifista es parte de tu estrategia?',
            '...Interesante. Esto solo lo hace mucho más entretenido para mi.'
        ];

        this.mensajesAleatoriosPacifistaConArma = [
            'El arma funciona, por si te lo preguntas.',
            'Los enemigos están para eliminarlos. No les tengas piedad.',
            '...Ninguna baja? Intentas demostrarme algo?'
        ];

        this.mensajeFinalDemo = 'Llegaste al final de la DEMO. Espero verte pronto algún dia...';

        this.mensajeAleatorio = Phaser.Math.RND.pick(this.mensajesAleatorios); // Se escoge un valor aleatorio del array.
        this.mensajeAleatorioPacifistaConArma = Phaser.Math.RND.pick(this.mensajesAleatoriosPacifistaConArma); // Se escoge un valor aleatorio del array.
        this.mensajeAleatorioPacifistaSinArma = Phaser.Math.RND.pick(this.mensajesAleatoriosPacifistaSinArma); // Se escoge un valor aleatorio del array.

        this.fondoNegro = this.add.graphics();
        this.fondoNegro.fillStyle(0x001512, 1);
        this.fondoNegro.fillRect(0, 0, this.anchoCamara, this.altoCamara);

        // Título JUEGO PAUSADO.
        this.textoNivelCompletado = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 191, 'kubasta', 'NIVEL COMPLETADO', 48).setOrigin(0.5);
        this.textoNivelCompletado.setTint(0x1FC037);
        this.textoNivelCompletado.setDepth(4);

        const monedasRecolectadas = this.registry.get('monedas') ?? 0;
        this.puntosConseguidos = this.registry.get('puntaje') ?? 0;
        const enemigosDerrotados = this.registry.get('enemigosDerrotados') ?? 0;
        const armaEquipada = this.registry.get('jugadorTieneArma') ?? false;
        const cantidadMaximaMonedas = this.registry.get('cantidadMaximaMonedas') ?? 0;

        // Un mensaje.
        if (this.escenaActual == 'Nivel1') {
            if (!armaEquipada) {
                this.textoMensaje = this.add.bitmapText(this.anchoCamara/2, this.textoNivelCompletado.y + 56, 'kubasta', this.mensajeAleatorioPacifistaSinArma, 24).setOrigin(0.5);
            } else {
                if (enemigosDerrotados == 0) {
                    this.textoMensaje = this.add.bitmapText(this.anchoCamara/2, this.textoNivelCompletado.y + 56, 'kubasta', this.mensajeAleatorioPacifistaConArma, 24).setOrigin(0.5);
                } else {
                    this.textoMensaje = this.add.bitmapText(this.anchoCamara/2, this.textoNivelCompletado.y + 56, 'kubasta', this.mensajeAleatorio, 24).setOrigin(0.5);
                }
            }
        } else {
            this.textoMensaje = this.add.bitmapText(this.anchoCamara/2, this.textoNivelCompletado.y + 56, 'kubasta', this.mensajeFinalDemo, 24).setOrigin(0.5);
        }

        this.textoMensaje.setTint(0xDF3F6F);
        this.textoMensaje.setDepth(4);
        this.textoMensaje.alpha = 1;

        //// ESTADÍSTICAS
        this.textoMonedasRecolectadas = this.add.bitmapText(this.textoMensaje.x, this.textoMensaje.y + 54, 'kubasta', 'MONEDAS RECOLECTADAS: x0/20', 20).setOrigin(0.5);
        this.textoMonedasRecolectadas.setTint(0xDFE5E1);
        this.textoMonedasRecolectadas.setDepth(4);
        this.textoMonedasRecolectadas.alpha = 1;

        this.textoPuntos = this.add.bitmapText(this.textoMonedasRecolectadas.x, this.textoMonedasRecolectadas.y + 40, 'kubasta', 'PUNTOS: 0', 20).setOrigin(0.5);
        this.textoPuntos.setTint(0xDFE5E1);
        this.textoPuntos.setDepth(4);
        this.textoPuntos.alpha = 1;

        this.textoExtraPuntos = this.add.bitmapText(this.textoPuntos.x + 61, this.textoPuntos.y, 'kubasta', '(+450 PUNTOS)', 20).setOrigin(0.5);
        this.textoExtraPuntos.setTint(0xE5FF1F);
        this.textoExtraPuntos.setDepth(4);
        this.textoExtraPuntos.alpha = 0;

        this.textoEnemigosDerrotados = this.add.bitmapText(this.textoPuntos.x, this.textoPuntos.y + 40, 'kubasta', 'ENEMIGOS DERROTADOS: 0', 20).setOrigin(0.5);
        this.textoEnemigosDerrotados.setTint(0xDFE5E1);
        this.textoEnemigosDerrotados.setDepth(4);
        this.textoEnemigosDerrotados.alpha = 1;
        ////

        this.textoMonedasRecolectadas.setText('MONEDAS RECOLECTADAS: ' + 'x' + monedasRecolectadas + '/' + cantidadMaximaMonedas);

        if (enemigosDerrotados == 0) {
            this.puntosConseguidos += 450;
            this.registry.set('puntaje', this.puntosConseguidos);

            if (this.puntosConseguidos < 100) {
                this.textoPuntos.x -= 88;
            } else {
                this.textoPuntos.x -= 96;
            }
            this.textoExtraPuntos.alpha = 1;
            this.textoPuntos.setText('PUNTOS: ' + this.puntosConseguidos);
            this.textoEnemigosDerrotados.setText('ENEMIGOS DERROTADOS: ' + enemigosDerrotados + ' (+450 PUNTOS)'); 
            this.textoEnemigosDerrotados.setTint(0xE5FF1F);
        } else {
            this.textoPuntos.setText('PUNTOS: ' + this.puntosConseguidos);
            this.textoEnemigosDerrotados.setText('ENEMIGOS DERROTADOS: ' + enemigosDerrotados); 
        }

        this.textoSiguienteNivel = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 + 86, 'kubasta', 'SIGUIENTE NIVEL', 40).setOrigin(0.5);
        this.textoSiguienteNivel.setTint(0xDFE5E1);
        this.textoSiguienteNivel.setDepth(2);

        this.cajaSiguienteNivel = this.add.rectangle(this.anchoCamara/2, this.textoSiguienteNivel.y, this.textoSiguienteNivel.width + 144, 76, 0x0F2025);
        this.cajaSiguienteNivel.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaSiguienteNivel.setOrigin(0.5);
        this.cajaSiguienteNivel.setInteractive();
        this.cajaSiguienteNivel.setDepth(1);

        if (this.escenaActual == 'Nivel2') {
            this.textoSiguienteNivel.alpha = 0;
            this.cajaSiguienteNivel.alpha = 0;
            this.cajaSiguienteNivel.disableInteractive();
            this.opcionSeleccionada = 0;
        }

        this.textoVolverAlTitulo = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 + 172, 'kubasta', 'VOLVER AL TITULO', 40).setOrigin(0.5);

        if (this.escenaActual == 'Nivel2') {
            // Opción VOLVER AL TÍTULO.
            this.textoVolverAlTitulo.y -= 86;
        }

        this.textoVolverAlTitulo.setTint(0xDFE5E1);
        this.textoVolverAlTitulo.setDepth(2);

        this.cajaVolverAlTitulo = this.add.rectangle(this.anchoCamara/2, this.textoVolverAlTitulo.y, this.textoSiguienteNivel.width + 144, 76, 0x0F2025);
        this.cajaVolverAlTitulo.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaVolverAlTitulo.setOrigin(0.5);
        //Rectángulo que permite la interacción.
        this.cajaVolverAlTitulo.setInteractive();
        this.cajaVolverAlTitulo.setDepth(1);

        // Título ESTÁS SEGURO DE QUERER VOLVER A LA PANTALLA DE TITULO?
        this.textoConfirmarVolverTitulo01 = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 191, 'kubasta', 'ESTAS SEGURO DE QUERER VOLVER', 48).setOrigin(0.5);
        this.textoConfirmarVolverTitulo01.setTint(0x1FC037);
        this.textoConfirmarVolverTitulo01.setDepth(4);
        this.textoConfirmarVolverTitulo01.alpha = 0;

        this.textoConfirmarVolverTitulo02 = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 125, 'kubasta', 'A LA PANTALLA DE TITULO?', 48).setOrigin(0.5);
        this.textoConfirmarVolverTitulo02.setTint(0x1FC037);
        this.textoConfirmarVolverTitulo02.setDepth(4);
        this.textoConfirmarVolverTitulo02.alpha = 0;
        //

        // Opción SI
        this.textoSi = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 + 86, 'kubasta', 'SI', 40).setOrigin(0.5);
        this.textoSi.setTint(0xDFE5E1);
        this.textoSi.setDepth(2);
        this.textoSi.alpha = 0;

        this.cajaSi = this.add.rectangle(this.anchoCamara/2, this.textoSi.y, this.textoSi.width + 144, 76, 0x0F2025);
        this.cajaSi.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaSi.setOrigin(0.5);
        //Rectángulo que permite la interacción.
        this.cajaSi.setInteractive();
        this.cajaSi.setDepth(1);
        this.cajaSi.alpha = 0;

        // Opción NO
        this.textoNo = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 + 172, 'kubasta', 'NO', 40).setOrigin(0.5);
        this.textoNo.setTint(0xDFE5E1);
        this.textoNo.setDepth(2);
        this.textoNo.alpha = 0;

        this.cajaNo = this.add.rectangle(this.anchoCamara/2, this.textoNo.y, this.textoNo.width + 144, 76, 0x0F2025);
        this.cajaNo.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaNo.setOrigin(0.5);
        //Rectángulo que permite la interacción.
        this.cajaNo.setInteractive();
        this.cajaNo.setDepth(1);
        this.cajaNo.alpha = 0;

        // Línea HOVER.
        if (this.escenaActual !== 'Nivel2') {
            this.lineaHover = this.add.rectangle(this.anchoCamara/2 - 2, this.textoSiguienteNivel.y + 22, this.textoSiguienteNivel.width - 5, 2, 0xDFE5E1);
        } else {
            this.lineaHover = this.add.rectangle(this.anchoCamara/2 - 2, this.textoSiguienteNivel.y + 22, this.textoVolverAlTitulo.width + 5, 2, 0xDFE5E1);
        }
        this.lineaHover.setDepth(3);
        this.lineaHover.setOrigin(0.5);
    }

    mostrarMenuSalir() {
        this.textoNivelCompletado.alpha = 0;
        this.textoMensaje.alpha = 0;
        this.textoMonedasRecolectadas.alpha = 0;
        this.textoPuntos.alpha = 0;
        this.textoExtraPuntos.alpha = 0;
        this.textoEnemigosDerrotados.alpha = 0;

        this.textoSiguienteNivel.alpha = 0;
        this.cajaSiguienteNivel.alpha = 0;
        this.textoVolverAlTitulo.alpha = 0;
        this.cajaVolverAlTitulo.alpha = 0;

        this.textoConfirmarVolverTitulo01.alpha = 1;
        this.textoConfirmarVolverTitulo02.alpha = 1;
        this.textoSi.alpha = 1;
        this.cajaSi.alpha = 1;
        this.textoNo.alpha = 1;
        this.cajaNo.alpha = 1;
        this.opcionSalirSeleccionada = 0;
        this.desactivarOpcionesNivelCompletado = true;
    }

    esconderMenuSalir() {
        this.textoNivelCompletado.alpha = 1;
        this.textoMensaje.alpha = 1;
        this.textoMonedasRecolectadas.alpha = 1;
        this.textoPuntos.alpha = 1;
        this.textoExtraPuntos.alpha = 1;
        this.textoEnemigosDerrotados.alpha = 1;

        if (this.escenaActual == 'Nivel1') {
            this.textoSiguienteNivel.alpha = 1;
            this.cajaSiguienteNivel.alpha = 1;
        }
        this.textoVolverAlTitulo.alpha = 1;
        this.cajaVolverAlTitulo.alpha = 1;

        this.textoConfirmarVolverTitulo01.alpha = 0;
        this.textoConfirmarVolverTitulo02.alpha = 0;
        this.textoSi.alpha = 0;
        this.cajaSi.alpha = 0;
        this.textoNo.alpha = 0;
        this.cajaNo.alpha = 0;
        this.opcionSalirSeleccionada = 0;
        if (this.escenaActual !== 'Nivel2') {
            this.opcionSeleccionada = 1;
        } else {
            this.opcionSeleccionada = 0;
        }
        this.desactivarOpcionesNivelCompletado = false;
    }

    siguienteNivel() {
        var escenaJuego = this.scene.get(this.escenaActual);

        //Efecto Fade Out de transición y música.
        this.tweens.add({
            targets: escenaJuego.musicaAmbienteAleatoria,
            volume: 0,
            duration: 2500
        });
        
        this.cameras.main.fadeOut(2500, 0, 0, 0);
        this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, (cam, effect) => {
            this.time.delayedCall(1000, () => {
                this.scene.stop(escenaJuego);
                this.scene.stop();
                this.scene.start('Nivel2');
            });
        });
    }

    volverPantallaTitulo() {
        var escenaJuego = this.scene.get(this.escenaActual);

        //Efecto Fade Out de transición y música.
        this.tweens.add({
            targets: escenaJuego.musicaAmbienteAleatoria,
            volume: 0,
            duration: 2500
        });
        
        this.cameras.main.fadeOut(2500, 0, 0, 0);
        this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, (cam, effect) => {
            this.registry.remove(['monedas', 'puntaje', 'balas', 'controlVida', 'controlStamina']);
            this.scene.stop(escenaJuego);
            this.scene.stop('InterfazDeUsuario');
            this.time.delayedCall(2000, () => {
                this.scene.start('PantallaTitulo');
            });
        });
    }

    update (time, delta)
    {
        if (!this.desactivarOpcionesNivelCompletado) {
            if (this.escenaActual !== 'Nivel2') {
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
                
                //Saltar a la última opción.
                if (this.opcionSeleccionada < 0) {
                    this.opcionSeleccionada = 1;
                }
                
                //Saltar a la primera opción.
                if (this.opcionSeleccionada > 1) {
                    this.opcionSeleccionada = 0;
                }
                
                //Cambiar posición de la línea de Hover.
                if (this.opcionSeleccionada == 0) {
                    this.lineaHover.x = this.anchoCamara/2 - 15;
                    this.lineaHover.y = this.textoSiguienteNivel.y + 22;
                    this.lineaHover.width = this.textoSiguienteNivel.width - 5;
                } else if (this.opcionSeleccionada == 1) {
                    this.lineaHover.x = this.anchoCamara/2 - 15;
                    this.lineaHover.y = this.textoSiguienteNivel.y + 108;
                    this.lineaHover.width = this.textoVolverAlTitulo.width - 5;
                }
            } else {
                if (this.opcionSeleccionada == 0) {
                    this.lineaHover.x = this.anchoCamara/2;
                    this.lineaHover.y = this.textoSiguienteNivel.y + 22;
                    this.lineaHover.width = this.textoVolverAlTitulo.width - 2;
                }
            }
            
            //El jugador presiona 'Z' o 'ENTER'. Dependiendo de la opción seleccionada, se cambia a una determinada escena.
            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.e) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.z)) {
                this.sound.play('sonidoOpcionSeleccionar', {
                    volume: 0.8,
                });
                 
                if (this.escenaActual == 'Nivel2') {
                    this.mostrarMenuSalir();
                } else {
                    if (this.opcionSeleccionada == 0) {
                        this.siguienteNivel();
                    } else if (this.opcionSeleccionada == 1) {
                        this.mostrarMenuSalir();
                    }
                }
            }
        } else {
            //Subir.
            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.up) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.w)) {
                this.opcionSalirSeleccionada -= 1;
                this.sound.play('sonidoOpcionHover', {
                    volume: 0.8,
                });
            }
            
            //Bajar.
            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.down) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.s)) {
                this.opcionSalirSeleccionada += 1;
                this.sound.play('sonidoOpcionHover', {
                    volume: 0.8,
                });
            }
            
            //Saltar a la última opción.
            if (this.opcionSalirSeleccionada < 0) {
                this.opcionSalirSeleccionada = 1;
            }
            
            //Saltar a la primera opción.
            if (this.opcionSalirSeleccionada > 1) {
                this.opcionSalirSeleccionada = 0;
            }
            
            //Cambiar posición de la línea de Hover.
            if (this.opcionSalirSeleccionada == 0) {
                this.lineaHover.x = this.anchoCamara/2 + 174;
                this.lineaHover.y = this.textoSi.y + 22;
                this.lineaHover.width = this.textoSi.width - 5;
            } else if (this.opcionSalirSeleccionada == 1) {
                this.lineaHover.x = this.anchoCamara/2 + 174;
                this.lineaHover.y = this.textoNo.y + 22;
                this.lineaHover.width = this.textoNo.width - 5;
            }
            
            //El jugador presiona 'Z' o 'ENTER'. Dependiendo de la opción seleccionada, se cambia a una determinada escena.
            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.e) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.z)) {
                this.sound.play('sonidoOpcionSeleccionar', {
                    volume: 0.8,
                });
                        
                if (this.opcionSalirSeleccionada == 0) {
                    this.volverPantallaTitulo();
                } else if (this.opcionSalirSeleccionada == 1) {
                    this.esconderMenuSalir();
                }
            }

            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.esc)) {
                this.sound.play('sonidoOpcionCancelar', {
                    volume: 0.8,
                });

                this.esconderMenuSalir();
            }
        }
    }
}