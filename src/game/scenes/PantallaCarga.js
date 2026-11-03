import { Scene } from 'phaser';

import * as Phaser from 'phaser';

export class PantallaCarga extends Scene
{
    constructor ()
    {
        super('PantallaCarga');
    }

    preload ()
    {
        //Cambiar el color del fondo a #001512.
        this.cameras.main.setBackgroundColor('#001512');

        var width = this.cameras.main.width;
        var height = this.cameras.main.height;

        var progressBar = this.add.graphics();
        var progressBox = this.add.graphics();
        
        progressBox.fillStyle(0x0F2025, 0);
        progressBox.fillRect(175, 318, 930, 78);
        progressBox.lineStyle(2, 0x717B6A, 1);
        progressBox.strokeRect(175, 318, 930, 78);
        
        var loadingText = this.make.text({
            x: width / 2,
            y: height / 2 - 130,
            text: 'CARGANDO ASSETS...',
            style: {
                font: '64px monospace',
                fill: '#1FC037'
            }
        });
        
        loadingText.setOrigin(0.5);
        
        var percentText = this.make.text({
            x: width / 2,
            y: height / 2 + 80,
            text: '0%',
            style: {
                font: '48px monospace',
                fill: '#1FC037'
            }
        });
        
        percentText.setOrigin(0.5);
        
        var assetText = this.make.text({
            x: width / 2,
            y: height / 2 + 140,
            text: '',
            style: {
                font: '24px monospace',
                fill: '#DFE5E1'
            }
        });
        
        assetText.setOrigin(0.5);
        
        this.load.on('progress', function (value) {
            percentText.setText(parseInt(value * 100) + '%');
            progressBar.clear();
            progressBar.fillStyle(0xDF3F6F, 1);
            progressBar.fillRect(187, 331, 906 * value, 54);
        });
        
        this.load.on('fileprogress', function (file) {
            assetText.setText(file.src);
        });
        
        this.load.on('complete', function () {
            assetText.setText('Carga de archivos completada!');
        });

        //Poner aquí TODOS los assets a cargar.
        this.load.bitmapFont('kubasta', 'videojuego/fonts/Kubasta.png', 'videojuego/fonts/Kubasta.xml');
        this.load.image('icono', 'videojuego/sprites/IconoDefinitivoTransparente.png');
        this.load.image('tilesetTest', 'videojuego/maps/tilesetTest.png');
        this.load.tilemapTiledJSON('tilemap', 'videojuego/maps/mapaPrueba.json');
        this.load.atlas('marsh', 'videojuego/sprites/personajes/protagonista/Protagonista.png', 'videojuego/sprites/personajes/protagonista/Protagonista.json');
        this.load.image('marshColision', 'videojuego/sprites/personajes/protagonista/protaColision.png');
    }

    create ()
    {
        this.time.delayedCall(350, () => {
            //Efecto Fade Out.
            this.cameras.main.fadeOut(800, 0, 0, 0);
                this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, (cam, effect) => {
                    this.time.delayedCall(1000, () => {
                        this.scene.start('PantallaTitulo');
                });
            });
        });
    }

    update (time, delta)
    {

    }
}