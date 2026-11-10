import { Scene } from 'phaser';

import * as Phaser from 'phaser';

export class InterfazDeUsuario extends Scene
{
    constructor ()
    {
        super('InterfazDeUsuario');

        this.textoMonedas;
    }

    preload ()
    {
        this.load.setPath('assets');

        // Cargar la fuente bitmap.
        this.load.bitmapFont('kubasta', 'videojuego/fonts/Kubasta.png', 'videojuego/fonts/Kubasta.xml');

        // Cargar sprite de las monedas.
        this.load.image('moneda', 'videojuego/sprites/moneda.png');
    }

    create ()
    {
        this.cameras.main.setZoom(1);

        this.moneda = this.add.sprite(300, 30, 'moneda');
        this.moneda.setScale(4);

        this.textoMonedas = this.add.bitmapText(325, 0, 'kubasta', 'x0/20', 32);

        this.registry.events.on('changedata', (parent, key, data) => {
            if (key === 'puntaje') {
                this.textoMonedas.setText('x' + data + '/20');
            }
        }, this);
    }

    update (time, delta)
    {

    }
}