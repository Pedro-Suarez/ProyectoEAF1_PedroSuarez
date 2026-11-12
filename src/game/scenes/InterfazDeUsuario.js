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
    }

    preload ()
    {
        this.load.setPath('assets');

        // Cargar la fuente bitmap.
        this.load.bitmapFont('kubasta', 'videojuego/fonts/Kubasta.png', 'videojuego/fonts/Kubasta.xml');

        // Cargar sprite de las monedas.
        this.load.image('moneda', 'videojuego/sprites/moneda.png');

        // Cargar sprite del contenedor de vida y stamina.
        this.load.spritesheet('contenedorVidaStamina', 'videojuego/ui/ui_contenedorVidaStamina.png');

        // Cargar sprite de los slots de inventario.
        this.load.image('slotInventario', 'videojuego/ui/ui_slotInventario.png');

        // Cargar sprite de la cabeza del protagonista.
        this.load.image('marshCabeza', 'videojuego/ui/ui_marshCabeza.png');

        // Cargar sprite del arma.
        this.load.image('arma', 'videojuego/ui/ui_arma.png');
    }

    create ()
    {
        this.cameras.main.setZoom(1);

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

        this.slotInventario01 = this.add.sprite(1116, 48, 'slotInventario');
        this.slotInventario01.setScale(4);

        this.slotInventario02 = this.add.sprite(1200, 48, 'slotInventario');
        this.slotInventario02.setScale(4);

        // Sprite de la cabeza del protagonista.
        this.marshCabeza = this.add.sprite(78, 50, 'marshCabeza');
        this.marshCabeza.setScale(4);

        // Sprite de la cabeza del protagonista.
        this.arma = this.add.sprite(546, 45, 'arma');
        this.arma.setScale(4);

        // Texto que indica la cantidad de monedas que tiene el jugador y cuántas debe recoger.
        this.textoMonedas = this.add.bitmapText(374, 15, 'kubasta', 'x0/20', 32);
        this.textoMonedas.setTint(0xDFE5E1);

        // Texto que indica la cantidad de monedas que tiene el jugador y cuántas debe recoger.
        this.textoBalasArma = this.add.bitmapText(594, 15, 'kubasta', 'x6/6', 32);
        this.textoBalasArma.setTint(0xDFE5E1);

        this.registry.events.on('changedata', (parent, key, data) => {
            // Actualizar el texto del marcador de monedas.
            if (key === 'puntaje') {
                this.textoMonedas.setText('x' + data + '/20');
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

    update (time, delta)
    {

    }
}