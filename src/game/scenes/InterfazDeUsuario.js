import { Scene } from 'phaser';

import * as Phaser from 'phaser';

export class InterfazDeUsuario extends Scene
{
    constructor ()
    {
        super('InterfazDeUsuario');

        this.textoMonedas;
        this.textoBalas;
        this.barraVidaAncho = 160;
        this.barraStaminaAncho = 144,
        this.jugadorHp = 6;

        this.cantidadMonedas = 0;
    }

    preload ()
    {
        //
    }

    create ()
    {
        this.cameras.main.setZoom(1);

        this.grupoIU = this.add.group();

        //// REGISTRY GET
        // TRUCOS
        this.valorMunicionInfinita = this.registry.get('valorMunicionInfinita') ?? false;
        //
        ////
        
        this.jugadorEstaArmado = this.registry.get('jugadorTieneArma') ?? false;
        this.registry.set('jugadorTieneArma', this.jugadorEstaArmado);

        this.cinematicaOmitida = this.registry.get('cinematicaOmitida') ?? true;
        this.registry.set('cinematicaOmitida', this.cinematicaOmitida);

        this.puntaje = this.registry.get('puntaje') ?? 0;
        this.registry.set('puntaje', this.puntaje);

        this.cantidadRequeridaMonedas = this.registry.get('cantidadMaximaMonedas') ?? 0;
        this.registry.set('cantidadMaximaMonedas', this.cantidadRequeridaMonedas);
        ////

        this.fondoUI = this.add.graphics();
        this.fondoUI.fillStyle(0x0F2025, 1);
        this.fondoUI.fillRect(-1, -2, 1286, 102);
        this.fondoUI.lineStyle(2, 0x717B6A, 1);
        this.fondoUI.strokeRect(-1, -2, 1286, 102);

        this.moneda = this.add.sprite(345, 45, 'moneda');
        this.moneda.setScale(4);

        // Fondo del contenedor.
        this.contenedorRelleno = this.add.sprite(165, 50, 'contenedorVidaStamina', 1);
        this.contenedorRelleno.setScale(4);

        // La barra de vida del jugador.
        this.barraVida = this.add.rectangle(195, 44, 160, 20, 0x1FC037);

        // La barra de vida del jugador.
        this.barraStamina = this.add.rectangle(188, 66, 144, 8, 0xE5FF1F);

        // Borde del contenedor.
        this.contenedorBorde = this.add.sprite(165, 50, 'contenedorVidaStamina', 0);
        this.contenedorBorde.setScale(4);

        // Slot de inventario.
        this.slotInventario = this.add.rectangle(1200, 670, 72, 72, 0x0F2025);
        this.slotInventario.setStrokeStyle(2, 0x717B6A, 1);
        this.slotInventario.setVisible(false);

        this.slotObjetoInventario = this.add.sprite(this.slotInventario.x, this.slotInventario.y, 'colecionables', 1);
        this.slotObjetoInventario.setScale(4);
        this.slotObjetoInventario.setVisible(false);

        // Sprite de la cabeza del protagonista.
        this.marshCabeza = this.add.sprite(78, 50, 'marshCabeza');
        this.marshCabeza.setScale(4);

        // Texto que indica la cantidad de monedas que tiene el jugador y cuántas debe recoger.
        this.textoMonedas = this.add.bitmapText(374, 15, 'kubasta', 'x0/' + this.cantidadRequeridaMonedas, 32);
        this.textoMonedas.setTint(0xDFE5E1);

        this.arma = this.add.sprite(546, 45, 'arma');
        this.arma.setScale(4);
        this.arma.setVisible(false);

        // Texto que indica la cantidad de monedas que tiene el jugador y cuántas debe recoger.
        if (!this.valorMunicionInfinita) {
            this.textoBalasArma = this.add.bitmapText(594, 15, 'kubasta', 'x6/6', 32);
        } else {
            this.textoBalasArma = this.add.bitmapText(594, 15, 'kubasta', 'xINF', 32);
        }
        this.textoBalasArma.setTint(0xDFE5E1);
        this.textoBalasArma.setVisible(false);

        if (this.jugadorEstaArmado) {
            this.arma.setVisible(true);
            this.textoBalasArma.setVisible(true);
        } else {
            this.arma.setVisible(false);
            this.textoBalasArma.setVisible(false);
        }

        this.textoPuntaje = this.add.bitmapText(996, 15, 'kubasta', 'PUNTOS: ' + this.puntaje, 32);
        this.textoPuntaje.setTint(0xDFE5E1);
        this.textoPuntaje.setVisible(true);

        this.grupoIU.addMultiple([this.fondoUI, this.moneda, this.contenedorRelleno, this.barraVida, this.barraStamina, this.contenedorBorde, this.slotInventario, this.slotObjetoInventario]);
        this.grupoIU.addMultiple([this.marshCabeza, this.textoMonedas, this.arma, this.textoBalasArma, this.textoPuntaje]);

        if (!this.cinematicaOmitida) {
            this.grupoIU.setAlpha(0);
        } else {
            this.grupoIU.setAlpha(1);
        }

        this.registry.events.on('changedata', (parent, key, data) => {
            if (!this.scene.isActive()) return;

            // Actualizar el texto del marcador de monedas.
            if (key === 'monedas') {
                this.textoMonedas.setText('x' + data + '/' + this.cantidadRequeridaMonedas);
            }
            // Actualizar el texto del puntaje.
            if (key === 'puntaje') {
                this.textoPuntaje.setText('PUNTOS: ' + data);
            }
            // Actualizar el texto de las balas restantes del arma.
            if (key === 'balas') {
                this.textoBalasArma.setText(data);
            }
            if (key === 'controlVida') {
                this.barraVida.width = data;
            }
            if (key === 'controlStamina') {
                this.barraStamina.width = data;
            }
        }, this);
    }

    hacerVisibleIU() {
        this.grupoIU.setAlpha(1);
    }

    hacerAparecerIU() {
        this.tweens.add({
            targets: this.grupoIU.getChildren(),
            alpha: 1,
            duration: 2500
        });
    }

    hacerVisibleIUArma() {
        this.arma.setVisible(true);
        this.textoBalasArma.setVisible(true);
    }

    hacerVisibleInventarioTarjeta() {
        this.slotInventario.setVisible(true);
        this.slotObjetoInventario.setVisible(true);
    }

    hacerInvisibleInventarioTarjeta() {
        this.slotInventario.setVisible(false);
        this.slotObjetoInventario.setVisible(false);
    }

    gastarMonedasTerminal() {
        this.textoMonedas.setText('x0' + '/' + this.cantidadRequeridaMonedas);
    }

    update (time, delta)
    {
        //
    }
}