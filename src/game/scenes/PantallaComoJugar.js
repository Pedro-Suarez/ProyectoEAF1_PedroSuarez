import { Scene } from 'phaser';

import * as Phaser from 'phaser';

export class PantallaComoJugar extends Scene
{
    constructor ()
    {
        super('PantallaComoJugar');
    }

    preload ()
    {
        //
    }

    create ()
    {
        // Efectos de sonido.
        this.sonidoOpcionHover = this.sound.add('sonidoOpcionHover');
        this.sonidoOpcionSeleccionar = this.sound.add('sonidoOpcionSeleccionar');
        this.sonidoOpcionCancelar = this.sound.add('sonidoOpcionCancelar');

        this.anchoCamara = this.cameras.main.width;
        this.altoCamara = this.cameras.main.height;

        this.paginaActual = 0;
        this.opcionVolverSeleccionada = 0;
        
        this.teclasTeclado = this.input.keyboard.createCursorKeys();
        this.teclasTeclado.a = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.teclasTeclado.d = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
        this.teclasTeclado.z = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Z);
        this.teclasTeclado.e = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
        this.teclasTeclado.esc = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);

        this.fondoNegro = this.add.graphics();
        this.fondoNegro.fillStyle(0x001512, 1);
        this.fondoNegro.fillRect(0, 0, this.anchoCamara, this.altoCamara);
        this.fondoNegro.setDepth(-2);

        this.textoTituloComoJugar = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 250, 'kubasta', 'COMO JUGAR', 48).setOrigin(0.5);
        this.textoTituloComoJugar.setTint(0x1FC037);
        this.textoTituloComoJugar.setOrigin(0.5);

        this.rectanguloImagenReferencia = this.add.rectangle(this.anchoCamara/2, this.altoCamara/2 - 40, 810, 306, 0x0F2025);
        this.rectanguloImagenReferencia.setStrokeStyle(2, 0x717B6A, 1);

        this.textoExplicacion01 = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 + 198, 'kubasta', 'Tu objetivo es recolectar las monedas esparcidas por el mapa', 24).setOrigin(0.5);
        this.textoExplicacion01.setTint(0xDFE5E1);
        this.textoExplicacion01.setOrigin(0.5);
        this.textoExplicacion01.setDepth(1);
        //this.textoExplicacion01.setVisible(false);
        console.log(this.textoExplicacion01.y);

        this.textoExplicacion02 = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 + 230, 'kubasta', 'e introducirlas en la terminal para abrir la puerta que', 24).setOrigin(0.5);
        this.textoExplicacion02.setTint(0xDFE5E1);
        this.textoExplicacion02.setOrigin(0.5);
        this.textoExplicacion02.setDepth(1);
        console.log(this.textoExplicacion02.y);

        this.fotoEjemplo = this.add.sprite(this.anchoCamara/2, this.altoCamara/2 - 40, 'fondoEjemplo');
        this.fotoEjemplo.setScale(4);

        this.fotoEjemplo01 = this.add.sprite(this.anchoCamara/2, this.altoCamara/2 - 40, 'fondoEjemplo01');
        this.fotoEjemplo01.setScale(4);

        this.fotoEjemplo02 = this.add.sprite(this.anchoCamara/2, this.altoCamara/2 - 40, 'fondoEjemplo02');
        this.fotoEjemplo02.setVisible(false);
        this.fotoEjemplo02.setScale(4);

        this.fotoEjemplo05 = this.add.sprite(this.anchoCamara/2, this.altoCamara/2 - 40, 'fondoEjemplo05');
        this.fotoEjemplo05.setVisible(false);
        this.fotoEjemplo05.setScale(4);

        this.fotoEjemplo06 = this.add.sprite(this.anchoCamara/2, this.altoCamara/2 - 40, 'fondoEjemplo06');
        this.fotoEjemplo06.setVisible(false);
        this.fotoEjemplo06.setScale(4);

        //// PARA EJEMPLOS COMPARTIDOS
        this.marshEjemplo01 = this.add.sprite(814, 388, 'marsh');
        this.marshEjemplo01.anims.play('idleEjemplo', false);
        this.marshEjemplo01.setScale(4);
        this.marshEjemplo01.setOrigin(0.5, 1);
        this.marshEjemplo01.setVisible(true);
        
        console.log(this.marshEjemplo01.x);
        console.log(this.marshEjemplo01.y);

        this.marshEjemplo02 = this.add.sprite(638, 388, 'marsh');
        this.marshEjemplo02.anims.play('idleEjemplo', false);
        this.marshEjemplo02.setScale(4);
        this.marshEjemplo02.setOrigin(0.5, 1);
        this.marshEjemplo02.setVisible(false);

        console.log(this.marshEjemplo02.x);
        console.log(this.marshEjemplo02.y);

        this.marshEjemplo03 = this.add.sprite(766, 290, 'marsh');
        this.marshEjemplo03.anims.play('idleEjemplo', false);
        this.marshEjemplo03.setScale(4);
        this.marshEjemplo03.setOrigin(0.5, 1);
        this.marshEjemplo03.setVisible(false);

        console.log(this.marshEjemplo03.x);
        console.log(this.marshEjemplo03.y);

        this.marshEjemploArmado = this.add.sprite(510, 388, 'marshArmado');
        this.marshEjemploArmado.anims.play('idleArmadoEjemplo', false);
        this.marshEjemploArmado.setScale(4);
        this.marshEjemploArmado.setOrigin(0.5, 1);
        this.marshEjemploArmado.setVisible(false);

        console.log(this.marshEjemploArmado.x);
        console.log(this.marshEjemploArmado.y);

        // TECLAS
        this.tecla01 = this.add.sprite(this.anchoCamara/2 - 130, this.altoCamara/2 + 70, 'teclasMovimiento', 5);
        this.tecla01.setScale(4);
        this.tecla01.setVisible(false);

        this.tecla02 = this.add.sprite(this.anchoCamara/2 - 2, this.altoCamara/2 + 70, 'teclasMovimiento', 9);
        this.tecla02.setScale(4);
        this.tecla02.setVisible(false);

        this.tecla03 = this.add.sprite(this.anchoCamara/2 + 126, this.altoCamara/2 + 70, 'teclasMovimiento');
        this.tecla03.setScale(4);
        this.tecla03.setVisible(false);
        this.tecla03.anims.play('flechaARRIBA', false);

        this.tecla04 = this.add.sprite(this.anchoCamara/2 + 126, this.altoCamara/2 + 70, 'teclasMovimiento');
        this.tecla04.setScale(4);
        this.tecla04.setVisible(false);
        this.tecla04.anims.play('flechaABAJO', false);

        this.teclaE = this.add.sprite(this.marshEjemplo01.x, this.altoCamara/2 + 70, 'teclaInteraccion');
        this.teclaE.setScale(4);
        this.teclaE.setVisible(false);
        this.teclaE.anims.play('teclaE', false);

        this.teclaSHIFT = this.add.sprite(this.marshEjemplo01.x, this.altoCamara/2 + 70, 'teclaCorrer', 1);
        this.teclaSHIFT.setScale(4);
        this.teclaSHIFT.setVisible(false);

        this.teclaP = this.add.sprite(this.marshEjemplo01.x, this.altoCamara/2 + 70, 'teclaDisparar');
        this.teclaP.setScale(4);
        this.teclaP.setVisible(false);
        this.teclaP.anims.play('teclaP', false);

        this.teclaZ = this.add.sprite(this.marshEjemplo01.x, this.altoCamara/2 + 70, 'teclaDisparar');
        this.teclaZ.setScale(4);
        this.teclaZ.setVisible(false);
        this.teclaZ.anims.play('teclaZ', false);
        //
        ////

        //// PARA EJEMPLO 01
        // CAJA INDICADORA DE PAGO DE MONEDAS
        this.textoCantidadMonedas = this.add.bitmapText(this.fotoEjemplo01.x + 286, this.fotoEjemplo01.y - 95, 'kubasta', 'x20', 8);
        this.textoCantidadMonedas.setOrigin(0.5);
        this.textoCantidadMonedas.setDepth(7);
        this.textoCantidadMonedas.setVisible(true);

        this.monedaIndicador = this.add.sprite(this.textoCantidadMonedas.x - 54, this.textoCantidadMonedas.y, 'moneda');
        this.monedaIndicador.setOrigin(0.5);
        this.monedaIndicador.setDepth(7);
        this.monedaIndicador.setVisible(true);

        this.cajaIndicadorPago = this.add.rectangle(this.textoCantidadMonedas.x - 20, this.textoCantidadMonedas.y, this.textoCantidadMonedas.width + this.monedaIndicador.width + 10, this.monedaIndicador.height + 10, 0x0F2025);
        this.cajaIndicadorPago.setStrokeStyle(1, 0x717B6A, 1);
        this.cajaIndicadorPago.setOrigin(0.5);
        this.cajaIndicadorPago.setDepth(6);
        this.cajaIndicadorPago.setVisible(true);
        //
        this.textoCantidadMonedas.setScale(4);
        this.monedaIndicador.setScale(4);
        this.cajaIndicadorPago.setScale(4);
        ////

        //// PARA EJEMPLO 02
        this.coleccionablePildoraEjemplo = this.add.sprite(this.marshEjemplo01.x, this.altoCamara/2 + 70, 'colecionables', 3);
        this.coleccionablePildoraEjemplo.setScale(4);
        this.coleccionablePildoraEjemplo.setVisible(false);
        ////

        //// PARA EJEMPLO 04
        this.cofreEjemplo = this.add.sprite(this.anchoCamara/2 + 30, this.altoCamara/2 + 28, 'cofreGrande');
        this.cofreEjemplo.anims.play('cerrado', false);
        this.cofreEjemplo.setScale(4);
        this.cofreEjemplo.setOrigin(0.5, 1);
        this.cofreEjemplo.setVisible(false);

        this.cajaInteraccionCofre = this.add.rectangle(this.cofreEjemplo.x, this.cofreEjemplo.y - 94, 12, 10, 0x0F2025);
        this.cajaInteraccionCofre.setStrokeStyle(1, 0x717B6A, 1);
        this.cajaInteraccionCofre.setScale(4);
        this.cajaInteraccionCofre.setDepth(10);
        this.cajaInteraccionCofre.setVisible(false);

        this.cursorInteraccionCofre = this.add.sprite(this.cajaInteraccionCofre.x, this.cajaInteraccionCofre.y, 'cursor', 1);
        this.cursorInteraccionCofre.setDepth(11);
        this.cursorInteraccionCofre.setScale(4);
        this.cursorInteraccionCofre.setVisible(false);
        ////

        //// PARA EJEMPLO 05
        // PUERTA LATERAL 01
        this.puertaLateralEjemplo01 = this.add.sprite(this.anchoCamara/2 - 168, this.altoCamara/2 - 16, 'puertaLateral', 1);
        this.puertaLateralEjemplo01.setFlipX(true);
        this.puertaLateralEjemplo01.setScale(4);
        this.puertaLateralEjemplo01.setVisible(false);

        this.cajaIndicadorTarjeta01 = this.add.rectangle(this.puertaLateralEjemplo01.x - 22, this.puertaLateralEjemplo01.y - 96, 18, 18, 0x0F2025);
        this.cajaIndicadorTarjeta01.setStrokeStyle(1, 0x717B6A, 1);
        this.cajaIndicadorTarjeta01.setDepth(10);
        this.cajaIndicadorTarjeta01.setScale(4);
        this.cajaIndicadorTarjeta01.setVisible(false);

        this.simboloInteraccionTarjeta01 = this.add.sprite(this.cajaIndicadorTarjeta01.x, this.cajaIndicadorTarjeta01.y, 'cruzCirculo');
        this.simboloInteraccionTarjeta01.setDepth(11);
        this.simboloInteraccionTarjeta01.setVisible(false);
        this.simboloInteraccionTarjeta01.setScale(4);
        this.simboloInteraccionTarjeta01.anims.play('cruz', false);
        //

        // PUERTA LATERAL 02
        this.puertaLateralEjemplo02 = this.add.sprite(this.anchoCamara/2 + 238, this.altoCamara/2 - 16, 'puertaLateral', 12);
        this.puertaLateralEjemplo02.setFlipX(true);
        this.puertaLateralEjemplo02.setScale(4);
        this.puertaLateralEjemplo02.setVisible(false);

        this.cajaIndicadorTarjeta02 = this.add.rectangle(this.puertaLateralEjemplo02.x - 22, this.puertaLateralEjemplo02.y - 96, 18, 18, 0x0F2025);
        this.cajaIndicadorTarjeta02.setStrokeStyle(1, 0x717B6A, 1);
        this.cajaIndicadorTarjeta02.setDepth(10);
        this.cajaIndicadorTarjeta02.setScale(4);
        this.cajaIndicadorTarjeta02.setVisible(false);

        this.simboloInteraccionTarjeta02 = this.add.sprite(this.cajaIndicadorTarjeta02.x, this.cajaIndicadorTarjeta02.y, 'cruzCirculo');
        this.simboloInteraccionTarjeta02.setDepth(11);
        this.simboloInteraccionTarjeta02.setVisible(false);
        this.simboloInteraccionTarjeta02.setScale(4);
        this.simboloInteraccionTarjeta02.anims.play('circulo', false);
        //
        ////

        //// PARA EJEMPLO 08
        this.laserEjemplo = this.add.sprite(this.marshEjemplo01.x + 25, this.marshEjemplo01.y - 50, 'laser');
        this.laserEjemplo.setScale(2.4);
        this.laserEjemplo.setVisible(false);

        this.efectoDisparoLaserEjemplo = this.add.sprite(this.marshEjemplo01.x + 5, this.marshEjemplo01.y - 50, 'efectoDisparoLaser');
        this.efectoDisparoLaserEjemplo.setScale(2.8);
        this.efectoDisparoLaserEjemplo.setVisible(false);
        this.efectoDisparoLaserEjemplo.anims.play('efectoDisparoLaserEjemplo', false);
        ////

        //// PARA EJEMPLO 09
        this.puercostugaEjemplo = this.add.sprite(this.anchoCamara/2 - 98, this.altoCamara/2 + 28, 'puercostuga');
        this.puercostugaEjemplo.setFlipX(true);
        this.puercostugaEjemplo.setVisible(false);
        this.puercostugaEjemplo.anims.play('puercostugaIdleEjemplo', false);
        this.puercostugaEjemplo.setScale(4);
        this.puercostugaEjemplo.setOrigin(0.5, 1);

        this.garrarpionEjemplo = this.add.sprite(this.anchoCamara/2 + 94, this.altoCamara/2 + 32, 'garrarpion');
        this.garrarpionEjemplo.setFlipX(true);
        this.garrarpionEjemplo.setVisible(false);
        this.garrarpionEjemplo.anims.play('GarrarpionIdleEjemplo', false);
        this.garrarpionEjemplo.setScale(4);
        this.garrarpionEjemplo.setOrigin(0.5, 1);
        ////

        this.textoExplicacion03 = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 + 262, 'kubasta', 'permite avanzar al siguiente nivel.', 24).setOrigin(0.5);
        this.textoExplicacion03.setTint(0xDFE5E1);
        this.textoExplicacion03.setOrigin(0.5);
        this.textoExplicacion03.setDepth(1);
        //this.textoExplicacion03.setVisible(false);
        console.log(this.textoExplicacion03.y);

        this.cajaExplicacion = this.add.rectangle(this.textoExplicacion02.x, this.textoExplicacion02.y, this.anchoCamara - 200, 162, 0x0F2025);
        this.cajaExplicacion.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaExplicacion.setOrigin(0.5);
        this.cajaExplicacion.setDepth(-1);

        console.log(this.cajaExplicacion.height); // Utilizado para determinar la altura final de la caja de explicación.

        this.cuadradoPaginacionActiva = this.add.rectangle(this.anchoCamara/2 - 104, this.altoCamara/2 + 336, 20, 20, 0x1FC037);
        this.cuadradoPaginacionActiva.setDepth(2);
        this.cuadradoPaginacion01 = this.add.rectangle(this.cuadradoPaginacionActiva.x, this.altoCamara/2 + 336, 10, 10, 0xDFE5E1);
        this.cuadradoPaginacion01.setDepth(1);
        this.cuadradoPaginacion02 = this.add.rectangle(this.cuadradoPaginacion01.x + 26, this.altoCamara/2 + 336, 10, 10, 0xDFE5E1);
        this.cuadradoPaginacion02.setDepth(1);
        this.cuadradoPaginacion03 = this.add.rectangle(this.cuadradoPaginacion02.x + 26, this.altoCamara/2 + 336, 10, 10, 0xDFE5E1);
        this.cuadradoPaginacion03.setDepth(1);
        this.cuadradoPaginacion04 = this.add.rectangle(this.cuadradoPaginacion03.x + 26, this.altoCamara/2 + 336, 10, 10, 0xDFE5E1);
        this.cuadradoPaginacion04.setDepth(1);
        this.cuadradoPaginacion05 = this.add.rectangle(this.cuadradoPaginacion04.x + 26, this.altoCamara/2 + 336, 10, 10, 0xDFE5E1);
        this.cuadradoPaginacion05.setDepth(1);
        this.cuadradoPaginacion06 = this.add.rectangle(this.cuadradoPaginacion05.x + 26, this.altoCamara/2 + 336, 10, 10, 0xDFE5E1);
        this.cuadradoPaginacion06.setDepth(1);
        this.cuadradoPaginacion07 = this.add.rectangle(this.cuadradoPaginacion06.x + 26, this.altoCamara/2 + 336, 10, 10, 0xDFE5E1);
        this.cuadradoPaginacion07.setDepth(1);
        this.cuadradoPaginacion08 = this.add.rectangle(this.cuadradoPaginacion07.x + 26, this.altoCamara/2 + 336, 10, 10, 0xDFE5E1);
        this.cuadradoPaginacion08.setDepth(1);
        this.cuadradoPaginacion09 = this.add.rectangle(this.cuadradoPaginacion08.x + 26, this.altoCamara/2 + 336, 10, 10, 0xDFE5E1);
        this.cuadradoPaginacion09.setDepth(1);

        this.anchoPaginacion = this.cuadradoPaginacion09.x - this.cuadradoPaginacion01.x;
        console.log(this.anchoPaginacion);

        this.textoVolver = this.add.bitmapText(this.anchoCamara/2 + 510, this.altoCamara/2 - 300, 'kubasta', 'VOLVER', 40).setOrigin(0.5);
        this.cajaVolver = this.add.rectangle(this.textoVolver.x, this.textoVolver.y, this.textoVolver.width + 72, 76, 0x0F2025);
        this.cajaVolver.setInteractive();
        this.cajaVolver.setStrokeStyle(2, 0x717B6A, 1);
        this.cajaVolver.setOrigin(0.5);
        this.cajaVolver.setDepth(-1);

        this.cajaVolver.on('pointerover', function(){
            if (this.cajaVolver.alpha == 0) return;

            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
            this.opcionVolverSeleccionada = 1;
        }, this);

        this.cajaVolver.on('pointerdown', function(){
            if (this.cajaVolver.alpha == 0) return;

            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            this.volverPantallaTitulo();
        }, this);

        this.lineaHoverVolver = this.add.line(158, 46, 480, 337, 795, 337, 0xDFE5E1);
        this.lineaHoverVolver.setLineWidth(2);
        this.lineaHoverVolver.setVisible(true);

        this.lineaHoverVolver.setTo(1077, 35, 1220, 35);
    }

    avanzarPaginaExplicacion() {
        this.cuadradoPaginacionActiva.x += 26;
        this.cualPaginaActual();
    }

    retrocederPaginaExplicacion() {
        this.cuadradoPaginacionActiva.x -= 26;
        this.cualPaginaActual();
    }

    spritesFotoExplicacion01() {
        this.marshEjemplo02.setVisible(false);
        this.marshEjemplo03.setVisible(false);
        this.tecla01.setVisible(false);
        this.tecla02.setVisible(false);
        this.tecla03.setVisible(false);
        this.fotoEjemplo02.setVisible(false);
        this.coleccionablePildoraEjemplo.setVisible(false);

        this.marshEjemplo01.setPosition(814, 388);

        this.fotoEjemplo01.setVisible(true);
        this.textoCantidadMonedas.setVisible(true);
        this.monedaIndicador.setVisible(true);
        this.cajaIndicadorPago.setVisible(true);
        this.rectanguloImagenReferencia.setSize(810, 306);
    }

    spritesFotoExplicacion02() {
        this.fotoEjemplo01.setVisible(false);

        this.textoCantidadMonedas.setVisible(false);
        this.monedaIndicador.setVisible(false);
        this.cajaIndicadorPago.setVisible(false);

        this.tecla01.setVisible(false);
        this.tecla02.setVisible(false);
        this.tecla03.setVisible(false);

        this.marshEjemplo01.setFlipX(false);

        this.marshEjemplo01.setVisible(true);
        this.marshEjemplo02.setVisible(true);
        this.marshEjemplo03.setVisible(true);

        this.marshEjemplo01.setPosition(230, 388);
        this.marshEjemplo02.setPosition(606, 388);
        this.marshEjemplo03.setPosition(1046, 392);

        this.coleccionablePildoraEjemplo.setPosition(this.marshEjemplo02.x + 64, this.marshEjemplo02.y - 32);
        this.coleccionablePildoraEjemplo.setVisible(true);

        this.rectanguloImagenReferencia.setSize(1218, 306);

        this.fotoEjemplo02.setVisible(true);
        this.marshEjemplo01.anims.play('idleEjemplo', false);
        this.marshEjemplo02.anims.play('idleEjemplo', false);
        this.marshEjemplo03.anims.play('deathEjemplo', false);
    }

    spritesFotoExplicacion03() {
        this.fotoEjemplo02.setVisible(false);
        this.coleccionablePildoraEjemplo.setVisible(false);

        this.fotoEjemplo.setVisible(true);
        this.marshEjemplo01.setPosition(510, 388);
        this.marshEjemplo02.setPosition(638, 388);
        this.marshEjemplo03.setPosition(766, 290);

        this.rectanguloImagenReferencia.setSize(402, 306);

        this.cofreEjemplo.setVisible(false);
        this.cajaInteraccionCofre.setVisible(false);
        this.cursorInteraccionCofre.setVisible(false);
        this.teclaE.setVisible(false);

        this.marshEjemplo01.setVisible(true);
        this.marshEjemplo02.setVisible(true);
        this.marshEjemplo03.setVisible(true);
        this.tecla01.setVisible(true);
        this.tecla02.setVisible(true);
        this.tecla03.setVisible(true);

        this.marshEjemplo01.setFlipX(true);
        this.marshEjemplo01.anims.play('walkEjemplo', false);
        this.marshEjemplo02.anims.play('walkEjemplo', false);
        this.marshEjemplo03.anims.play('jumpEjemplo', false);
    }

    spritesFotoExplicacion04() {
        this.puertaLateralEjemplo01.setVisible(false);
        this.cajaIndicadorTarjeta01.setVisible(false);
        this.simboloInteraccionTarjeta01.setVisible(false);

        this.puertaLateralEjemplo02.setVisible(false);
        this.cajaIndicadorTarjeta02.setVisible(false);
        this.simboloInteraccionTarjeta02.setVisible(false);

        this.rectanguloImagenReferencia.setSize(402, 306);

        this.fotoEjemplo05.setVisible(false);
        this.fotoEjemplo.setVisible(true);
        this.marshEjemplo02.setVisible(false);
        this.marshEjemplo03.setVisible(false);
        this.tecla01.setVisible(false);
        this.tecla02.setVisible(false);
        this.tecla03.setVisible(false);

        this.teclaE.setVisible(true);
        this.cajaInteraccionCofre.setVisible(true);
        this.cursorInteraccionCofre.setVisible(true);
        this.cofreEjemplo.setVisible(true);
        this.marshEjemplo01.setFlipX(false);
        this.marshEjemplo01.setPosition(590, 388);
        this.teclaE.x = this.marshEjemplo01.x;
        this.marshEjemplo01.anims.play('idleEjemplo', false);
    }

    spritesFotoExplicacion05() {
        this.fotoEjemplo06.setVisible(false);
        this.puertaLateralEjemplo01.setVisible(true);
        this.cajaIndicadorTarjeta01.setVisible(true);
        this.simboloInteraccionTarjeta01.setVisible(true);

        this.puertaLateralEjemplo02.setVisible(true);
        this.cajaIndicadorTarjeta02.setVisible(true);
        this.simboloInteraccionTarjeta02.setVisible(true);

        this.rectanguloImagenReferencia.setSize(810, 306);

        this.teclaSHIFT.setVisible(false);

        this.fotoEjemplo.setVisible(false);
        this.fotoEjemplo05.setVisible(true);
        this.marshEjemplo02.setVisible(true);
        this.cofreEjemplo.setVisible(false);
        this.teclaE.setVisible(false);
        this.cajaInteraccionCofre.setVisible(false);
        this.cursorInteraccionCofre.setVisible(false);

        this.marshEjemplo01.setPosition(398, 408);
        this.marshEjemplo02.setPosition(806, 408);
        this.marshEjemplo01.anims.play('idleEjemplo', false);
        this.marshEjemplo02.anims.play('idleEjemplo', false);
    }

    spritesFotoExplicacion06() {
        this.marshEjemplo02.setVisible(false);
        this.puertaLateralEjemplo01.setVisible(false);
        this.cajaIndicadorTarjeta01.setVisible(false);
        this.simboloInteraccionTarjeta01.setVisible(false);

        this.puertaLateralEjemplo02.setVisible(false);
        this.cajaIndicadorTarjeta02.setVisible(false);
        this.simboloInteraccionTarjeta02.setVisible(false);

        this.tecla04.setVisible(false);

        this.rectanguloImagenReferencia.setSize(402, 306);

        this.fotoEjemplo05.setVisible(false);
        this.fotoEjemplo06.setVisible(true);

        this.marshEjemplo01.setPosition(638, 388);
        this.marshEjemplo01.anims.play('runEjemplo', false);

        this.teclaSHIFT.setVisible(true);
        this.teclaSHIFT.x = this.marshEjemplo01.x;
    }

    spritesFotoExplicacion07() {
        this.marshEjemploArmado.setVisible(false);
        this.teclaSHIFT.setVisible(false);
        this.teclaP.setVisible(false);
        this.laserEjemplo.setVisible(false);
        this.efectoDisparoLaserEjemplo.setVisible(false);

        this.tecla04.setVisible(true);
        this.marshEjemplo01.setVisible(true);
        this.marshEjemplo01.anims.play('rollEjemplo', false);
        this.tecla04.x = this.marshEjemplo01.x;
    }

    spritesFotoExplicacion08() {
        this.fotoEjemplo06.setVisible(false);
        this.marshEjemplo01.setVisible(false);
        this.puercostugaEjemplo.setVisible(false);
        this.garrarpionEjemplo.setVisible(false);
        this.tecla04.setVisible(false);

        this.fotoEjemplo.setVisible(true);

        this.teclaP.setVisible(true);
        this.teclaP.x = this.marshEjemploArmado.x;

        this.laserEjemplo.setVisible(true);
        this.laserEjemplo.setPosition(this.marshEjemplo01.x + 25, this.marshEjemplo01.y - 50);

        this.efectoDisparoLaserEjemplo.setVisible(true);
        this.efectoDisparoLaserEjemplo.setPosition(this.marshEjemplo01.x - 98, this.marshEjemplo01.y - 59);
        
        this.marshEjemploArmado.setVisible(true);
        this.marshEjemploArmado.anims.play('idleArmadoEjemplo', false);
    }

    spritesFotoExplicacion09() {
        this.marshEjemploArmado.setVisible(false);
        this.teclaP.setVisible(false);
        this.laserEjemplo.setVisible(false);
        this.efectoDisparoLaserEjemplo.setVisible(false);

        this.puercostugaEjemplo.setVisible(true);
        this.garrarpionEjemplo.setVisible(true);
    }

    cualPaginaActual() {
        switch (this.paginaActual) {
            case 0:
                this.spritesFotoExplicacion01();

                this.textoExplicacion01.setText('Tu objetivo es recolectar todas las monedas esparcidas por el mapa');
                this.textoExplicacion02.setText('e introducirlas en la terminal para abrir la puerta que');
                this.textoExplicacion03.setText('permite avanzar al siguiente nivel.');
                break;
            case 1:
                this.spritesFotoExplicacion02();

                this.textoExplicacion01.y = 558;
                this.textoExplicacion02.y = 590;

                this.textoExplicacion03.setVisible(true);
                this.textoExplicacion01.setText('Cuentas con 6 puntos de vida. Puedes recuperar salud recolectando');
                this.textoExplicacion02.setText('items de curación distribuidos por el mapa. Si tu salud llega');
                this.textoExplicacion03.setText('a cero, la partida terminara.');
                break;
            case 2:
                this.spritesFotoExplicacion03();

                this.textoExplicacion01.y = 574;
                this.textoExplicacion02.y = 606;

                this.textoExplicacion01.setVisible(true);
                this.textoExplicacion03.setVisible(false);
                this.textoExplicacion01.setText('Usa las flechas del teclado o las teclas W / A / D');
                this.textoExplicacion02.setText('para moverte o saltar.');
                break;
            case 3:
                this.spritesFotoExplicacion04();

                this.textoExplicacion01.y = 558;
                this.textoExplicacion02.y = 590;

                this.textoExplicacion01.setVisible(false);
                this.textoExplicacion03.setVisible(false);
                this.textoExplicacion02.setText('Pulsa la tecla E cuando aparezca una caja de interacción en pantalla.');
                break;
            case 4:
                this.spritesFotoExplicacion05();

                this.textoExplicacion01.y = 558;
                this.textoExplicacion02.y = 590;

                this.textoExplicacion01.setVisible(true);
                this.textoExplicacion03.setVisible(true);
                this.textoExplicacion01.setText('Algunas puertas requieren una tarjeta en el inventario para');
                this.textoExplicacion02.setText('abrirse. Al interactuar con el panel teniendo la tarjeta,');
                this.textoExplicacion03.setText('las podrás desbloquear.');
                break;
            case 5:
                this.spritesFotoExplicacion06();

                this.textoExplicacion01.y = 558;
                this.textoExplicacion02.y = 590;

                this.textoExplicacion01.setVisible(true);
                this.textoExplicacion03.setVisible(true);
                this.textoExplicacion01.setText('Mantén pulsada la tecla SHIFT mientras te mueves para correr.');
                this.textoExplicacion02.setText('La acción consume energía, si la barra de stamina se vacía, no');
                this.textoExplicacion03.setText('podrás volver a correr hasta que se recupere lo suficiente.');
                break;
            case 6:
                this.spritesFotoExplicacion07();

                this.textoExplicacion01.y = 558;
                this.textoExplicacion02.y = 590;

                this.textoExplicacion03.setVisible(true);
                this.textoExplicacion01.setText('Pulsa la flecha ABAJO o la tecla S para rodar. La acción consume');
                this.textoExplicacion02.setText('energía, si la barra de stamina se vacía, no podrás volver');
                this.textoExplicacion03.setText('a correr hasta que se recupere lo suficiente.');
                break;
            case 7:
                this.spritesFotoExplicacion08();

                this.textoExplicacion01.y = 574;
                this.textoExplicacion02.y = 606;

                this.textoExplicacion03.setVisible(false);
                this.textoExplicacion01.setText('Con el arma equipada, pulsa la tecla P o Z para disparar un proyectil.');
                this.textoExplicacion02.setText('Para recargar, pulsa la tecla R.');
                break;
            case 8:
                this.spritesFotoExplicacion09();

                this.textoExplicacion03.setVisible(true);
                this.textoExplicacion01.y = 558;
                this.textoExplicacion02.y = 590;

                this.textoExplicacion01.setText('PUERCOSTUGA: Se mueve de lado a lado. -1 PT SALUD al contacto');
                this.textoExplicacion02.setText('lateral, -2 PTS SALUD si caes encima.');
                this.textoExplicacion03.setText('GARRAPRION: Merodea y persigue al detectarte. -2 PTS SALUD por impacto.');
                break;
        }
    }

    volverPantallaTitulo() {
        this.sound.play('sonidoOpcionCancelar', {
            volume: 0.8,
        });

        this.scene.resume('PantallaTitulo');
        this.scene.stop();
    }

    update (time, delta)
    {
        if ((Phaser.Input.Keyboard.JustDown(this.teclasTeclado.left)) || (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.a))) {
            if (this.paginaActual != 0) {
                this.sound.play('sonidoOpcionHover', {
                    volume: 0.8,
                });
        
                this.paginaActual--;
                this.retrocederPaginaExplicacion();
            }
        }
        
        if ((Phaser.Input.Keyboard.JustDown(this.teclasTeclado.right)) || (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.d))) {
            if (this.paginaActual != 8) {
                this.sound.play('sonidoOpcionHover', {
                    volume: 0.8,
                });
    
                this.paginaActual++;
                this.avanzarPaginaExplicacion();
            }
        }

        if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.e) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.z)) { // Se vuelve a la pantalla de título.
            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });

            this.seccionSFX = false;
            
            this.volverPantallaTitulo();
        }

        if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.esc)) {
            this.sound.play('sonidoOpcionCancelar', {
                volume: 0.8,
            });

            this.volverPantallaTitulo();
        }
    }
}