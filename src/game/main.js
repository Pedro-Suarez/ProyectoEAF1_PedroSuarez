import { PantallaCarga } from './scenes/PantallaCarga';
import { PantallaTitulo } from './scenes/PantallaTitulo';
import { PantallaComoJugar } from './scenes/PantallaComoJugar';
import { PantallaCreditos } from './scenes/PantallaCreditos';
import { PantallaIntroduccion } from './scenes/PantallaIntroduccion';
import { Nivel1 } from './scenes/nivel1';
import { Nivel2 } from './scenes/nivel2';
import { InterfazDeUsuario } from './scenes/InterfazDeUsuario';
import { PantallaOpciones } from './scenes/PantallaOpciones';
import { PantallaGameOver } from './scenes/PantallaGameOver';
import { PantallaNivelCompletado } from './scenes/PantallaNivelCompletado';
import { PantallaPausa } from './scenes/PantallaPausa';
import { AUTO, Scale, Game } from 'phaser';

// Find out more information about the Game Config at:
// https://docs.phaser.io/api-documentation/typedef/types-core#gameconfig

//https://www.html5gamedevs.com/topic/36607-scaling-the-canvas-for-pixel-art/?do=findComment&comment=209755
const config = {
    type: AUTO,
    width: 1280,
    height: 720,
    parent: 'game-container',
    backgroundColor: '#001512',
    pixelArt: true,
    scale: {
        mode: Scale.FIT,
        autoCenter: Scale.CENTER_BOTH
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y:250 },
            debug: false,
        }
    },
    scene: [
        PantallaCarga,
        PantallaTitulo,
        PantallaComoJugar,
        PantallaCreditos,
        PantallaIntroduccion,
        Nivel1,
        Nivel2,
        InterfazDeUsuario,
        PantallaOpciones,
        PantallaNivelCompletado,
        PantallaGameOver,
        PantallaPausa
    ]
};

const StartGame = (parent) => {
    return new Game({ ...config, parent });
}

export default StartGame;
