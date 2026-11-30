import { Scene } from 'phaser';

import * as Phaser from 'phaser';

export class PantallaCreditos extends Scene
{
    constructor ()
    {
        super('PantallaCreditos');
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
        // Efectos de sonido.
        this.sonidoOpcionHover = this.sound.add('sonidoOpcionHover');
        this.sonidoOpcionSeleccionar = this.sound.add('sonidoOpcionSeleccionar');
        this.sonidoOpcionCancelar = this.sound.add('sonidoOpcionCancelar');

        this.anchoCamara = this.cameras.main.width;
        this.altoCamara = this.cameras.main.height;

        this.opcionSeleccionada = 0;
        this.opcionVolverSeleccionada = 0;
        this.permitirMovimientoMenuCreditos = true;

        this.seccionActual = 0;

        this.teclasTeclado = this.input.keyboard.createCursorKeys();
        this.teclasTeclado.w = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
        this.teclasTeclado.a = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.teclasTeclado.s = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.teclasTeclado.d = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
        this.teclasTeclado.z = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Z);
        this.teclasTeclado.e = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
        this.teclasTeclado.esc = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);

        this.fondoNegro = this.add.graphics();
        this.fondoNegro.fillStyle(0x001512, 1);
        this.fondoNegro.fillRect(0, 0, this.anchoCamara, this.altoCamara);
        this.fondoNegro.setDepth(-2);

        //// MENÚ CRÉDITOS
        this.textoTituloCreditos = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 145, 'kubasta', 'CREDITOS', 48).setOrigin(0.5);
        this.textoTituloCreditos.setTint(0x1FC037);
    
        this.cajaSprites = this.add.graphics();
        this.cajaMusica = this.add.graphics();
        this.cajaEfectosDeSonido = this.add.graphics();
        this.cajaTipografia = this.add.graphics();
        
        //Opción SPRITES.
        this.textoSprites = this.add.bitmapText(640, 362, 'kubasta', 'SPRITES', 40).setOrigin(0.5);
        this.textoSprites.setTint(0xDFE5E1);
        this.cajaSprites.fillStyle(0x0F2025, 1);
        this.cajaSprites.fillRect(427, this.textoSprites.y - this.textoSprites.height/2, 425, 76);
        this.cajaSprites.lineStyle(2, 0x717B6A, 1);
        this.cajaSprites.strokeRect(427, this.textoSprites.y - this.textoSprites.height/2, 425, 76);
        //Rectángulo que permite la interacción.
        this.cajaSprites.setInteractive(new Phaser.Geom.Rectangle(427, this.textoSprites.y - this.textoSprites.height/2, 425, 76), Phaser.Geom.Rectangle.Contains);
        
        //Opción MÚSICA.
        this.textoMusica = this.add.bitmapText(640, 448, 'kubasta', 'MUSICA', 40).setOrigin(0.5);
        this.textoMusica.setTint(0xDFE5E1);
        this.cajaMusica.fillStyle(0x0F2025, 1);
        this.cajaMusica.fillRect(427, this.textoMusica.y - this.textoMusica.height/2, 425, 76);
        this.cajaMusica.lineStyle(2, 0x717B6A, 1);
        this.cajaMusica.strokeRect(427, this.textoMusica.y - this.textoMusica.height/2, 425, 76);
        //Rectángulo que permite la interacción.
        this.cajaMusica.setInteractive(new Phaser.Geom.Rectangle(427, this.textoMusica.y - this.textoMusica.height/2, 425, 76), Phaser.Geom.Rectangle.Contains);
        
        //Opción EFECTOS DE SONIDO.
        this.textoEfectosDeSonido = this.add.bitmapText(640, 534, 'kubasta', 'SFX', 40).setOrigin(0.5);
        this.textoEfectosDeSonido.setTint(0xDFE5E1);
        this.cajaEfectosDeSonido.fillStyle(0x0F2025, 1);
        this.cajaEfectosDeSonido.fillRect(427, this.textoEfectosDeSonido.y - this.textoEfectosDeSonido.height/2, 425, 76);
        this.cajaEfectosDeSonido.lineStyle(2, 0x717B6A, 1);
        this.cajaEfectosDeSonido.strokeRect(427, this.textoEfectosDeSonido.y - this.textoEfectosDeSonido.height/2, 425, 76);
        //Rectángulo que permite la interacción.
        this.cajaEfectosDeSonido.setInteractive(new Phaser.Geom.Rectangle(427, this.textoEfectosDeSonido.y - this.textoEfectosDeSonido.height/2, 425, 76), Phaser.Geom.Rectangle.Contains);
        
        //Opción TIPOGRAFÍA.
        this.textoTipografia = this.add.bitmapText(640, 620, 'kubasta', 'TIPOGRAFIA', 40).setOrigin(0.5);
        this.textoTipografia.setTint(0xDFE5E1);
        this.cajaTipografia.fillStyle(0x0F2025, 1);
        this.cajaTipografia.fillRect(427, this.textoTipografia.y - this.textoTipografia.height/2, 425, 76);
        this.cajaTipografia.lineStyle(2, 0x717B6A, 1);
        this.cajaTipografia.strokeRect(427, this.textoTipografia.y - this.textoTipografia.height/2, 425, 76);
        //Rectángulo que permite la interacción.
        this.cajaTipografia.setInteractive(new Phaser.Geom.Rectangle(427, this.textoTipografia.y - this.textoTipografia.height/2, 425, 76), Phaser.Geom.Rectangle.Contains);

        this.lineaHover = this.add.line(158, 46, 480, 337, 795, 337, 0xDFE5E1);
        this.lineaHover.setLineWidth(2);
        this.lineaHover.setVisible(true);
        ////

        //// EFECTOS DE SONIDO
        this.textoTituloEfectosDeSonido = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 250, 'kubasta', 'SFX', 48).setOrigin(0.5);
        this.textoTituloEfectosDeSonido.setTint(0x1FC037);
        this.textoTituloEfectosDeSonido.setVisible(false);

        // PRIMERA SERIE
        this.grupoSeccionUno = this.add.group();

        this.S1textoAssetPackSFX01 = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 175, 'kubasta', 'Footsteps Mini Sound Pack', 24).setOrigin(0.5);
        this.S1textoAssetPackSFX01.setTint(0xDFE5E1);
        this.S1textoAutorSFX01 = this.add.bitmapText(this.S1textoAssetPackSFX01.x, this.S1textoAssetPackSFX01.y + 32, 'kubasta', 'Creado por MGW Sound Design', 22).setOrigin(0.5);
        this.S1textoAutorSFX01.setTint(0x1FC037);
        this.S1textoLinkSFX01 = this.add.bitmapText(this.S1textoAutorSFX01.x, this.S1textoAutorSFX01.y + 32, 'kubasta', 'https://mgw-sound-design.itch.io/footsteps-mini-sound-pack', 22).setOrigin(0.5);
        this.S1textoLinkSFX01.setTint(0xE5FF1F);
        this.S1textoLinkSFX01.setInteractive();

        this.S1textoLinkSFX01.on('pointerdown', function () {
            window.open("https://mgw-sound-design.itch.io/footsteps-mini-sound-pack", "_blank");  
        });

        this.S1textoAssetPackSFX02 = this.add.bitmapText(this.S1textoLinkSFX01.x, this.S1textoLinkSFX01.y + 48, 'kubasta', 'Sound Effects - Survival I', 24).setOrigin(0.5);
        this.S1textoAssetPackSFX02.setTint(0xDFE5E1);
        this.S1textoAutorSFX02 = this.add.bitmapText(this.S1textoAssetPackSFX02.x, this.S1textoAssetPackSFX02.y + 32, 'kubasta', 'Creado por Darkworld Audio', 22).setOrigin(0.5);
        this.S1textoAutorSFX02.setTint(0x1FC037);
        this.S1textoLinkSFX02 = this.add.bitmapText(this.S1textoAutorSFX02.x, this.S1textoAutorSFX02.y + 32, 'kubasta', 'https://darkworldaudio.itch.io/sound-effects-survival-i', 22).setOrigin(0.5);
        this.S1textoLinkSFX02.setTint(0xE5FF1F);
        this.S1textoLinkSFX02.setInteractive();

        this.S1textoLinkSFX02.on('pointerdown', function () {
            window.open("https://darkworldaudio.itch.io/sound-effects-survival-i", "_blank");
        });

        this.S1textoAssetPackSFX03 = this.add.bitmapText(this.S1textoLinkSFX02.x, this.S1textoLinkSFX02.y + 48, 'kubasta', '[VOX] Male Character Vocal Pack', 24).setOrigin(0.5);
        this.S1textoAssetPackSFX03.setTint(0xDFE5E1);
        this.S1textoAutorSFX03 = this.add.bitmapText(this.S1textoAssetPackSFX03.x, this.S1textoAssetPackSFX03.y + 32, 'kubasta', 'Creado por JDSherbert y AnthonyTTurtlez', 22).setOrigin(0.5);
        this.S1textoAutorSFX03.setTint(0x1FC037);
        this.S1textoLinkSFX03 = this.add.bitmapText(this.S1textoAutorSFX03.x, this.S1textoAutorSFX03.y + 32, 'kubasta', 'https://darkworldaudio.itch.io/sound-effects-survival-i', 22).setOrigin(0.5);
        this.S1textoLinkSFX03.setTint(0xE5FF1F);
        this.S1textoLinkSFX03.setInteractive();

        this.S1textoLinkSFX03.on('pointerdown', function () {
            window.open("https://jdsherbert.itch.io/male-character-vox-pack", "_blank");
        });

        this.S1textoAssetPackSFX04 = this.add.bitmapText(this.S1textoLinkSFX03.x, this.S1textoLinkSFX03.y + 48, 'kubasta', '400 sounds pack', 24).setOrigin(0.5);
        this.S1textoAssetPackSFX04.setTint(0xDFE5E1);
        this.S1textoAutorSFX04 = this.add.bitmapText(this.S1textoAssetPackSFX04.x, this.S1textoAssetPackSFX04.y + 32, 'kubasta', 'Creado por Chequered Ink', 22).setOrigin(0.5);
        this.S1textoAutorSFX04.setTint(0x1FC037);
        this.S1textoLinkSFX04 = this.add.bitmapText(this.S1textoAutorSFX04.x, this.S1textoAutorSFX04.y + 32, 'kubasta', 'https://ci.itch.io/400-sounds-pack', 22).setOrigin(0.5);
        this.S1textoLinkSFX04.setTint(0xE5FF1F);
        this.S1textoLinkSFX04.setInteractive();

        this.S1textoLinkSFX04.on('pointerdown', function () {
            window.open("https://ci.itch.io/400-sounds-pack", "_blank");
        });

        this.grupoSeccionUno.addMultiple([this.S1textoAssetPackSFX01, this.S1textoAutorSFX01, this.S1textoLinkSFX01, this.S1textoAssetPackSFX02, this.S1textoAutorSFX02, this.S1textoLinkSFX02]);
        this.grupoSeccionUno.addMultiple([this.S1textoAssetPackSFX03, this.S1textoAutorSFX03, this.S1textoLinkSFX03, this.S1textoAssetPackSFX04, this.S1textoAutorSFX04, this.S1textoLinkSFX04]);
        this.grupoSeccionUno.setVisible(false);
        //

        // SEGUNDA SERIE
        this.grupoSeccionDos = this.add.group();

        this.S2textoAssetPackSFX01 = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 175, 'kubasta', 'Monster Sound Effects Vol.1', 24).setOrigin(0.5);
        this.S2textoAssetPackSFX01.setTint(0xDFE5E1);
        this.S2textoAutorSFX01 = this.add.bitmapText(this.S2textoAssetPackSFX01.x, this.S2textoAssetPackSFX01.y + 32, 'kubasta', 'Creado por Atelier Magicae/Ririsaurus', 22).setOrigin(0.5);
        this.S2textoAutorSFX01.setTint(0x1FC037);
        this.S2textoLinkSFX01 = this.add.bitmapText(this.S2textoAutorSFX01.x, this.S2textoAutorSFX01.y + 32, 'kubasta', 'https://ateliermagicae.itch.io/monster-sound-effects-vol1', 22).setOrigin(0.5);
        this.S2textoLinkSFX01.setTint(0xE5FF1F);
        this.S2textoLinkSFX01.setInteractive();

        this.S2textoLinkSFX01.on('pointerdown', function () {
            window.open("https://ci.itch.io/400-sounds-pack", "_blank");
        });

        this.S2textoAssetPackSFX02 = this.add.bitmapText(this.S2textoLinkSFX01.x, this.S2textoLinkSFX01.y + 48, 'kubasta', '50 Free Game Sounds Pack (Not A PlaceHolder)', 24).setOrigin(0.5);
        this.S2textoAssetPackSFX02.setTint(0xDFE5E1);
        this.S2textoAutorSFX02 = this.add.bitmapText(this.S2textoAssetPackSFX02.x, this.S2textoAssetPackSFX02.y + 32, 'kubasta', 'Creado por Place Holder Assets', 22).setOrigin(0.5);
        this.S2textoAutorSFX02.setTint(0x1FC037);
        this.S2textoLinkSFX02 = this.add.bitmapText(this.S2textoAutorSFX02.x, this.S2textoAutorSFX02.y + 32, 'kubasta', 'https://placeholder-assets.itch.io/50-free-sounds-pack', 22).setOrigin(0.5);
        this.S2textoLinkSFX02.setTint(0xE5FF1F);
        this.S2textoLinkSFX02.setInteractive();

        this.S2textoLinkSFX02.on('pointerdown', function () {
            window.open("https://placeholder-assets.itch.io/50-free-sounds-pack", "_blank");
        });

        this.S2textoAssetPackSFX03 = this.add.bitmapText(this.S2textoLinkSFX02.x, this.S2textoLinkSFX02.y + 48, 'kubasta', 'FilmCow Royalty Free Sound Effects Library', 24).setOrigin(0.5);
        this.S2textoAssetPackSFX03.setTint(0xDFE5E1);
        this.S2textoAutorSFX03 = this.add.bitmapText(this.S2textoAssetPackSFX03.x, this.S2textoAssetPackSFX03.y + 32, 'kubasta', 'Creado por FilmCow', 22).setOrigin(0.5);
        this.S2textoAutorSFX03.setTint(0x1FC037);
        this.S2textoLinkSFX03 = this.add.bitmapText(this.S2textoAutorSFX03.x, this.S2textoAutorSFX03.y + 32, 'kubasta', 'https://filmcow.itch.io/filmcow-sfx', 22).setOrigin(0.5);
        this.S2textoLinkSFX03.setTint(0xE5FF1F);
        this.S2textoLinkSFX03.setInteractive();

        this.S2textoLinkSFX03.on('pointerdown', function () {
            window.open("https://filmcow.itch.io/filmcow-sfx", "_blank");
        });

        this.S2textoAssetPackSFX04 = this.add.bitmapText(this.S2textoLinkSFX03.x, this.S2textoLinkSFX03.y + 48, 'kubasta', 'Free Deadly Kombat Sound Effects', 24).setOrigin(0.5);
        this.S2textoAssetPackSFX04.setTint(0xDFE5E1);
        this.S2textoAutorSFX04 = this.add.bitmapText(this.S2textoAssetPackSFX04.x, this.S2textoAssetPackSFX04.y + 32, 'kubasta', 'Creado por @danielsoundsgood', 22).setOrigin(0.5);
        this.S2textoAutorSFX04.setTint(0x1FC037);
        this.S2textoLinkSFX04 = this.add.bitmapText(this.S2textoAutorSFX04.x, this.S2textoAutorSFX04.y + 32, 'kubasta', 'https://danielsoundsgood.itch.io/free-deadly-kombat-sound-effects', 22).setOrigin(0.5);
        this.S2textoLinkSFX04.setTint(0xE5FF1F);
        this.S2textoLinkSFX04.setInteractive();

        this.S2textoLinkSFX04.on('pointerdown', function () {
            window.open("https://danielsoundsgood.itch.io/free-deadly-kombat-sound-effects", "_blank");
        });

        this.grupoSeccionDos.addMultiple([this.S2textoAssetPackSFX01, this.S2textoAutorSFX01, this.S2textoLinkSFX01, this.S2textoAssetPackSFX02, this.S2textoAutorSFX02, this.S2textoLinkSFX02]);
        this.grupoSeccionDos.addMultiple([this.S2textoAssetPackSFX03, this.S2textoAutorSFX03, this.S2textoLinkSFX03, this.S2textoAssetPackSFX04, this.S2textoAutorSFX04, this.S2textoLinkSFX04]);
        this.grupoSeccionDos.setVisible(false);
        //

        // TERCERA SERIE
        this.grupoSeccionTres = this.add.group();

        this.S3textoAssetPackSFX01 = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 175, 'kubasta', '800 Free Game Sound Effects', 24).setOrigin(0.5);
        this.S3textoAssetPackSFX01.setTint(0xDFE5E1);
        this.S3textoAutorSFX01 = this.add.bitmapText(this.S3textoAssetPackSFX01.x, this.S3textoAssetPackSFX01.y + 32, 'kubasta', 'Creado por untamedpixels', 22).setOrigin(0.5);
        this.S3textoAutorSFX01.setTint(0x1FC037);
        this.S3textoLinkSFX01 = this.add.bitmapText(this.S3textoAutorSFX01.x, this.S3textoAutorSFX01.y + 32, 'kubasta', 'https://untamedpixels.itch.io/gamesoundeffects', 22).setOrigin(0.5);
        this.S3textoLinkSFX01.setTint(0xE5FF1F);
        this.S3textoLinkSFX01.setInteractive();

        this.S3textoLinkSFX01.on('pointerdown', function () {
            window.open("https://untamedpixels.itch.io/gamesoundeffects", "_blank");
        });

        this.S3textoAssetPackSFX02 = this.add.bitmapText(this.S3textoLinkSFX01.x, this.S3textoLinkSFX01.y + 48, 'kubasta', 'Menu Sound FX Pack + More!', 24).setOrigin(0.5);
        this.S3textoAssetPackSFX02.setTint(0xDFE5E1);
        this.S3textoAutorSFX02 = this.add.bitmapText(this.S3textoAssetPackSFX02.x, this.S3textoAssetPackSFX02.y + 32, 'kubasta', 'Creado por Hitrison (Kevin Fowler)', 22).setOrigin(0.5);
        this.S3textoAutorSFX02.setTint(0x1FC037);
        this.S3textoLinkSFX02 = this.add.bitmapText(this.S3textoAutorSFX02.x, this.S3textoAutorSFX02.y + 32, 'kubasta', 'https://hitrison.itch.io/menu-sfx-pack', 22).setOrigin(0.5);
        this.S3textoLinkSFX02.setTint(0xE5FF1F);
        this.S3textoLinkSFX02.setInteractive();

        this.S3textoLinkSFX02.on('pointerdown', function () {
            window.open("https://hitrison.itch.io/menu-sfx-pack", "_blank");
        });

        this.S3textoAssetPackSFX03 = this.add.bitmapText(this.S3textoLinkSFX02.x, this.S3textoLinkSFX02.y + 48, 'kubasta', 'Free Fantasy SFX and Music Bundle', 24).setOrigin(0.5);
        this.S3textoAssetPackSFX03.setTint(0xDFE5E1);
        this.S3textoAutorSFX03 = this.add.bitmapText(this.S3textoAssetPackSFX03.x, this.S3textoAssetPackSFX03.y + 32, 'kubasta', 'Creado por TomMusic', 22).setOrigin(0.5);
        this.S3textoAutorSFX03.setTint(0x1FC037);
        this.S3textoLinkSFX03 = this.add.bitmapText(this.S3textoAutorSFX03.x, this.S3textoAutorSFX03.y + 32, 'kubasta', 'https://tommusic.itch.io/free-fantasy-sfx-and-music-bundle', 22).setOrigin(0.5);
        this.S3textoLinkSFX03.setTint(0xE5FF1F);
        this.S3textoLinkSFX03.setInteractive();

        this.S3textoLinkSFX03.on('pointerdown', function () {
            window.open("https://tommusic.itch.io/free-fantasy-sfx-and-music-bundle", "_blank");
        });

        this.S3textoAssetPackSFX04 = this.add.bitmapText(this.S3textoLinkSFX03.x, this.S3textoLinkSFX03.y + 48, 'kubasta', '[Music Assets] FREE Music Loop Bundle', 24).setOrigin(0.5);
        this.S3textoAssetPackSFX04.setTint(0xDFE5E1);
        this.S3textoAutorSFX04 = this.add.bitmapText(this.S3textoAssetPackSFX04.x, this.S3textoAssetPackSFX04.y + 32, 'kubasta', 'Creado por Tallbeard Studios', 22).setOrigin(0.5);
        this.S3textoAutorSFX04.setTint(0x1FC037);
        this.S3textoLinkSFX04 = this.add.bitmapText(this.S3textoAutorSFX04.x, this.S3textoAutorSFX04.y + 32, 'kubasta', 'https://tallbeard.itch.io/music-loop-bundle', 22).setOrigin(0.5);
        this.S3textoLinkSFX04.setTint(0xE5FF1F);
        this.S3textoLinkSFX04.setInteractive();

        this.S3textoLinkSFX04.on('pointerdown', function () {
            window.open("https://tallbeard.itch.io/music-loop-bundle", "_blank");
        });

        this.grupoSeccionTres.addMultiple([this.S3textoAssetPackSFX01, this.S3textoAutorSFX01, this.S3textoLinkSFX01, this.S3textoAssetPackSFX02, this.S3textoAutorSFX02, this.S3textoLinkSFX02]);
        this.grupoSeccionTres.addMultiple([this.S3textoAssetPackSFX03, this.S3textoAutorSFX03, this.S3textoLinkSFX03, this.S3textoAssetPackSFX04, this.S3textoAutorSFX04, this.S3textoLinkSFX04]);
        this.grupoSeccionTres.setVisible(false);
        //

        this.textoIndicadorSeccion = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 + 326, 'kubasta', '1/3', 22).setOrigin(0.5);
        this.textoIndicadorSeccion.setTint(0xDFE5E1);
        this.textoIndicadorSeccion.setVisible(false);
        ////

        //// SPRITES
        this.grupoSeccionCuatro = this.add.group();

        this.textoTituloSprites = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 250, 'kubasta', 'SPRITES', 48).setOrigin(0.5);
        this.textoTituloSprites.setTint(0x1FC037);
        this.textoTituloSprites.setVisible(false);

        this.textoAssetPackSpr01 = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 175, 'kubasta', 'Abandoned Outpost - 16x16 Sci-Fi Platformer Asset Pack [FREE]', 24).setOrigin(0.5);
        this.textoAssetPackSpr01.setTint(0xDFE5E1);
        this.textoAutorSpr01 = this.add.bitmapText(this.textoAssetPackSpr01.x, this.textoAssetPackSpr01.y + 32, 'kubasta', 'Creado por schwarnhild', 22).setOrigin(0.5);
        this.textoAutorSpr01.setTint(0x1FC037);
        this.textoLinkSpr01 = this.add.bitmapText(this.textoAutorSpr01.x, this.textoAutorSpr01.y + 32, 'kubasta', 'https://schwarnhild.itch.io/abandoned-outpost-16x16-sci-fi-platformer-asset-pack', 22).setOrigin(0.5);
        this.textoLinkSpr01.setTint(0xE5FF1F);
        this.textoLinkSpr01.setInteractive();

        this.textoLinkSpr01.on('pointerdown', function () {
            window.open("https://schwarnhild.itch.io/abandoned-outpost-16x16-sci-fi-platformer-asset-pack", "_blank");
        });

        this.textoAssetPackSpr02 = this.add.bitmapText(this.textoLinkSpr01.x, this.textoLinkSpr01.y + 48, 'kubasta', 'Simplekeys - Animated Pixel Keyboard Keys', 24).setOrigin(0.5);
        this.textoAssetPackSpr02.setTint(0xDFE5E1);
        this.textoAutorSpr02 = this.add.bitmapText(this.textoAssetPackSpr02.x, this.textoAssetPackSpr02.y + 32, 'kubasta', 'Creado por beamedeighth', 22).setOrigin(0.5);
        this.textoAutorSpr02.setTint(0x1FC037);
        this.textoLinkSpr02 = this.add.bitmapText(this.S3textoAutorSFX02.x, this.S3textoAutorSFX02.y + 32, 'kubasta', 'https://beamedeighth.itch.io/simplekeys-animated-pixel-keyboard-keys', 22).setOrigin(0.5);
        this.textoLinkSpr02.setTint(0xE5FF1F);
        this.textoLinkSpr02.setInteractive();

        this.textoLinkSpr02.on('pointerdown', function () {
            window.open("https://beamedeighth.itch.io/simplekeys-animated-pixel-keyboard-keys", "_blank");
        });

        this.textoAssetPackSpr03 = this.add.bitmapText(this.textoLinkSpr02.x, this.textoLinkSpr02.y + 48, 'kubasta', 'Health & Stamina Bar Pixel Art', 24).setOrigin(0.5);
        this.textoAssetPackSpr03.setTint(0xDFE5E1);
        this.textoAutorSpr03 = this.add.bitmapText(this.textoAssetPackSpr03.x, this.textoAssetPackSpr03.y + 32, 'kubasta', 'Creado por Gowl', 22).setOrigin(0.5);
        this.textoAutorSpr03.setTint(0x1FC037);
        this.textoLinkSpr03 = this.add.bitmapText(this.textoAutorSpr03.x, this.textoAutorSpr03.y + 32, 'kubasta', 'https://gowldev.itch.io/health-stamina-bar-pixel-art', 22).setOrigin(0.5);
        this.textoLinkSpr03.setTint(0xE5FF1F);
        this.textoLinkSpr03.setInteractive();

        this.textoLinkSpr03.on('pointerdown', function () {
            window.open("https://gowldev.itch.io/health-stamina-bar-pixel-art", "_blank");
        });

        this.grupoSeccionCuatro.addMultiple([this.textoTituloSprites, this.textoAssetPackSpr01, this.textoAutorSpr01, this.textoLinkSpr01]);
        this.grupoSeccionCuatro.addMultiple([this.textoAssetPackSpr02, this.textoAutorSpr02, this.textoLinkSpr02, this.textoAssetPackSpr03, this.textoAutorSpr03, this.textoLinkSpr03]);
        this.grupoSeccionCuatro.setVisible(false);
        ////

        //// MÚSICA
        this.grupoSeccionCinco = this.add.group();

        this.textoTituloMusica = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 250, 'kubasta', 'MUSICA', 48).setOrigin(0.5);
        this.textoTituloMusica.setTint(0x1FC037);
        this.textoTituloMusica.setVisible(false);

        this.textoAssetPackMus01 = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 175, 'kubasta', 'Soundscape and Ambient Music Pack: LOST', 24).setOrigin(0.5);
        this.textoAssetPackMus01.setTint(0xDFE5E1);
        this.textoAutorMus01 = this.add.bitmapText(this.textoAssetPackMus01.x, this.textoAssetPackMus01.y + 32, 'kubasta', 'Creado por MakotoHiramatsu', 22).setOrigin(0.5);
        this.textoAutorMus01.setTint(0x1FC037);
        this.textoLicenciaCCBYMus01 = this.add.bitmapText(this.textoAutorMus01.x, this.textoAutorMus01.y + 32, 'kubasta', '(CC BY 4.0)', 22).setOrigin(0.5);
        this.textoLicenciaCCBYMus01.setTint(0x1FC037);
        this.textoLinkMus01 = this.add.bitmapText(this.textoLicenciaCCBYMus01.x, this.textoLicenciaCCBYMus01.y + 32, 'kubasta', 'https://makotohiramatsu.itch.io/lost', 22).setOrigin(0.5);
        this.textoLinkMus01.setTint(0xE5FF1F);
        this.textoLinkMus01.setInteractive();

        this.textoLinkMus01.on('pointerdown', function () {
            window.open("https://makotohiramatsu.itch.io/lost", "_blank");
        });

        this.textoAssetPackMus02 = this.add.bitmapText(this.textoLinkMus01.x, this.textoLinkMus01.y + 48, 'kubasta', 'Essentials Series - Free Sound Effect', 24).setOrigin(0.5);
        this.textoAssetPackMus02.setTint(0xDFE5E1);
        this.textoAutorMus02 = this.add.bitmapText(this.textoAssetPackMus02.x, this.textoAssetPackMus02.y + 32, 'kubasta', 'Creado por Nox_Sound_Design', 22).setOrigin(0.5);
        this.textoAutorMus02.setTint(0x1FC037);
        this.textoLinkMus02 = this.add.bitmapText(this.textoAutorMus02.x, this.textoAutorMus02.y + 32, 'kubasta', 'https://nox-sound-design.itch.io/essentials-series-sfx-nox-sound', 22).setOrigin(0.5);
        this.textoLinkMus02.setTint(0xE5FF1F);
        this.textoLinkMus02.setInteractive();

        this.textoLinkMus02.on('pointerdown', function () {
            window.open("https://nox-sound-design.itch.io/essentials-series-sfx-nox-sound", "_blank");
        });

        this.grupoSeccionCinco.addMultiple([this.textoTituloMusica, this.textoAssetPackMus01, this.textoAutorMus01, this.textoLicenciaCCBYMus01, this.textoLinkMus01]);
        this.grupoSeccionCinco.addMultiple([this.textoAssetPackMus02, this.textoAutorMus02, this.textoLinkMus02]);
        this.grupoSeccionCinco.setVisible(false);
        ////

        //// TIPOGRAFÍA
        this.grupoSeccionSeis = this.add.group();

        this.textoTituloTipografia = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 250, 'kubasta', 'TIPOGRAFIA', 48).setOrigin(0.5);
        this.textoTituloTipografia.setTint(0x1FC037);
        this.textoTituloTipografia.setVisible(false);

        this.textoFnt = this.add.bitmapText(this.anchoCamara/2, this.altoCamara/2 - 32, 'kubasta', 'Kubasta', 24).setOrigin(0.5);
        this.textoFnt.setTint(0xDFE5E1);
        this.textoAutorFnt = this.add.bitmapText(this.textoFnt.x, this.textoFnt.y + 32, 'kubasta', 'Creado por studio zichy', 22).setOrigin(0.5);
        this.textoAutorFnt.setTint(0x1FC037);
        this.textoLinkFnt = this.add.bitmapText(this.textoAutorFnt.x, this.textoAutorFnt.y + 32, 'kubasta', 'https://zichy.itch.io/kubasta', 22).setOrigin(0.5);
        this.textoLinkFnt.setTint(0xE5FF1F);
        this.textoLinkFnt.setInteractive();

        this.textoLinkFnt.on('pointerdown', function () {
            window.open("https://zichy.itch.io/kubasta", "_blank");
        });

        this.grupoSeccionSeis.addMultiple([this.textoTituloTipografia, this.textoFnt, this.textoAutorFnt, this.textoLinkFnt]);
        this.grupoSeccionSeis.setVisible(false);
        ////

        this.cursorIzquierda = this.add.sprite(this.textoIndicadorSeccion.x - 32, this.textoIndicadorSeccion.y, 'cursorH');
        this.cursorIzquierda.setFlipX(true);
        this.cursorIzquierda.setScale(2);
        this.cursorIzquierda.anims.play('animacionCursorH', false);
        this.cursorIzquierda.setVisible(false);

        this.cursorDerecha = this.add.sprite(this.textoIndicadorSeccion.x + 32, this.textoIndicadorSeccion.y, 'cursorH');
        this.cursorDerecha.setScale(2);
        this.cursorDerecha.anims.play('animacionCursorH', false);
        this.cursorDerecha.setVisible(false);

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

            if (this.permitirMovimientoMenuCreditos) {
                var escenaJuego = this.scene.get('PantallaTitulo');

                this.scene.resume(escenaJuego);
                this.scene.stop();
            } else {
                this.esconderCreditosGenerales();
                this.mostrarMenuCreditos();
            }
        }, this);

        this.lineaHoverVolver = this.add.line(158, 46, 480, 337, 795, 337, 0xDFE5E1);
        this.lineaHoverVolver.setLineWidth(2);
        this.lineaHoverVolver.setVisible(false);

        this.lineaHoverVolver.setTo(1077, 35, 1220, 35);

        //// INTERACCIÓN DE OPCIONES CON EL MOUSE
        // POINTEROVER
        this.cajaSprites.on('pointerover', function(){
            if (this.cajaSprites.alpha == 0) return;

            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
            this.opcionSeleccionada = 0;
            this.opcionVolverSeleccionada = 0;
        }, this);
        
        this.cajaMusica.on('pointerover', function(){
            if (this.cajaMusica.alpha == 0) return;

            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
            this.opcionSeleccionada = 1;
            this.opcionVolverSeleccionada = 0;
        }, this);

        this.cajaEfectosDeSonido.on('pointerover', function(){
            if (this.cajaEfectosDeSonido.alpha == 0) return;

            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
            this.opcionSeleccionada = 2;
            this.opcionVolverSeleccionada = 0;
        }, this);

        this.cajaTipografia.on('pointerover', function(){
            if (this.cajaTipografia.alpha == 0) return;

            this.sound.play('sonidoOpcionHover', {
                volume: 0.8,
            });
            this.opcionSeleccionada = 3;
            this.opcionVolverSeleccionada = 0;
        }, this);
        //

        // POINTERDOWN
        this.cajaSprites.on('pointerdown', function(){
            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            
            this.esconderMenuCreditos();
            this.mostrarCreditosSprites();
        }, this);
        
        this.cajaMusica.on('pointerdown', function(){
            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            
            this.esconderMenuCreditos();
            this.mostrarCreditosMusica();
        }, this);

        this.cajaEfectosDeSonido.on('pointerdown', function(){
            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });

            this.seccionSFX = false;
            
            this.esconderMenuCreditos();
            this.mostrarCreditosSFX();
        }, this);

        this.cajaTipografia.on('pointerdown', function(){
            this.sound.play('sonidoOpcionSeleccionar', {
                volume: 0.8,
            });
            
            this.esconderMenuCreditos();
            this.mostrarCreditosTipografia();
        }, this);
        ////
    }

    accederMenusCreditos() {
        this.lineaHoverVolver.setVisible(true);
        if (this.opcionSeleccionada == 0) {
            this.esconderMenuCreditos();
            this.mostrarCreditosSprites();
        } else if (this.opcionSeleccionada == 1) {
            this.esconderMenuCreditos();
            this.mostrarCreditosMusica();
        } else if (this.opcionSeleccionada == 2) {
            this.esconderMenuCreditos();
            this.mostrarCreditosSFX();
        } else if (this.opcionSeleccionada == 3) {
            this.esconderMenuCreditos();
            this.mostrarCreditosTipografia();
        }
    }

    cambiarSeccionSFX() {
        if (this.seccionActual == 0) {
            this.grupoSeccionDos.setVisible(false);
            this.grupoSeccionUno.setVisible(true);

            this.cursorIzquierda.setVisible(false);
            this.textoIndicadorSeccion.setText('1/3');
        } else if (this.seccionActual == 1) {
            this.grupoSeccionUno.setVisible(false);
            this.grupoSeccionTres.setVisible(false);
            this.grupoSeccionDos.setVisible(true);

            this.cursorIzquierda.setVisible(true);
            this.cursorDerecha.setVisible(true);
            this.textoIndicadorSeccion.setText('2/3');
        } else if (this.seccionActual == 2) {
            this.grupoSeccionDos.setVisible(false);
            this.grupoSeccionTres.setVisible(true);
            this.textoIndicadorSeccion.setText('3/3');

            this.cursorDerecha.setVisible(false);
        }
    }

    mostrarMenuCreditos() {
        this.permitirMovimientoMenuCreditos = true;
        this.textoTituloCreditos.setVisible(true);
        this.lineaHover.setVisible(true);
        this.textoSprites.setVisible(true);
        this.cajaSprites.setVisible(true);
        this.textoMusica.setVisible(true);
        this.cajaMusica.setVisible(true);
        this.textoEfectosDeSonido.setVisible(true);
        this.cajaEfectosDeSonido.setVisible(true);
        this.textoTipografia.setVisible(true);
        this.cajaTipografia.setVisible(true);
    }
    
    esconderMenuCreditos() {
        this.permitirMovimientoMenuCreditos = false;
        this.textoTituloCreditos.setVisible(false);
        this.lineaHover.setVisible(false);
        this.textoSprites.setVisible(false);
        this.cajaSprites.setVisible(false);
        this.textoMusica.setVisible(false);
        this.cajaMusica.setVisible(false);
        this.textoEfectosDeSonido.setVisible(false);
        this.cajaEfectosDeSonido.setVisible(false);
        this.textoTipografia.setVisible(false);
        this.cajaTipografia.setVisible(false);
    }

    mostrarCreditosSFX() {
        this.seccionSFX = true;

        this.textoTituloEfectosDeSonido.setVisible(true);
        this.grupoSeccionUno.setVisible(true);
        this.textoIndicadorSeccion.setVisible(true);
        this.cursorDerecha.setVisible(true);
    }

    mostrarCreditosSprites() {
        this.grupoSeccionCuatro.setVisible(true);
    }

    mostrarCreditosMusica() {
        this.grupoSeccionCinco.setVisible(true);
    }

    mostrarCreditosTipografia() {
        this.grupoSeccionSeis.setVisible(true);
    }

    esconderCreditosGenerales() {
        this.lineaHoverVolver.setVisible(false);
        this.textoTituloEfectosDeSonido.setVisible(false);
        this.grupoSeccionUno.setVisible(false);
        this.grupoSeccionDos.setVisible(false);
        this.grupoSeccionTres.setVisible(false);
        this.grupoSeccionCuatro.setVisible(false);
        this.grupoSeccionCinco.setVisible(false);
        this.grupoSeccionSeis.setVisible(false);
        this.textoIndicadorSeccion.setVisible(false);
        this.cursorIzquierda.setVisible(false);
        this.cursorDerecha.setVisible(false);
    }

    update (time, delta)
    {
        if (this.permitirMovimientoMenuCreditos) {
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

            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.left) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.a)) {
                this.opcionVolverSeleccionada = 0;
                this.sound.play('sonidoOpcionHover', {
                    volume: 0.8,
                });
            }

            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.right) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.d)) {
                this.opcionVolverSeleccionada = 1;
                this.sound.play('sonidoOpcionHover', {
                    volume: 0.8,
                });
            }

            //Saltar a la última opción.
            if (this.opcionSeleccionada < 0) {
                this.opcionSeleccionada = 3;
            }

            //Saltar a la primera opción.
            if (this.opcionSeleccionada > 3) {
                this.opcionSeleccionada = 0;
            }

            //Cambiar posición de la línea de Hover.
            if (this.opcionSeleccionada == 0) {
                this.lineaHover.setTo(552, 337, 722, 337);
            } else if (this.opcionSeleccionada == 1) {
                this.lineaHover.setTo(566, 423, 710, 423);
            } else if (this.opcionSeleccionada == 2) {
                this.lineaHover.setTo(602, 508, 672, 508);
            } else if (this.opcionSeleccionada == 3) {
                this.lineaHover.setTo(520, 595, 758, 595);
            }

            if (this.opcionVolverSeleccionada == 0) {
                this.lineaHover.setVisible(true);
                this.lineaHoverVolver.setVisible(false);
            } else {
                this.lineaHover.setVisible(false);
                this.lineaHoverVolver.setVisible(true);
            }

            //El jugador presiona 'Z' o 'ENTER'. Dependiendo de la opción seleccionada, se cambia a una determinada escena.
            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.e) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.z)) {
                this.sound.play('sonidoOpcionSeleccionar', {
                    volume: 0.8,
                });
                
                if (this.opcionVolverSeleccionada == 0) {
                    this.accederMenusCreditos();
                } else {
                    this.sound.play('sonidoOpcionCancelar', {
                        volume: 0.8,
                    });

                    this.scene.resume('PantallaTitulo');
                    this.scene.stop();
                }
            }

            if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.esc)) {
                this.sound.play('sonidoOpcionCancelar', {
                    volume: 0.8,
                });

                var escenaJuego = this.scene.get('PantallaTitulo');

                this.scene.resume(escenaJuego);
                this.scene.stop();
            }
        } else {
            if (this.seccionSFX) {
                if ((Phaser.Input.Keyboard.JustDown(this.teclasTeclado.left)) || (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.a))) {
                    if (this.seccionActual != 0) {
                        this.sound.play('sonidoOpcionHover', {
                            volume: 0.8,
                        });

                        this.seccionActual--;
                        this.cambiarSeccionSFX();
                    }
                }

                if ((Phaser.Input.Keyboard.JustDown(this.teclasTeclado.right)) || (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.d))) {
                    if (this.seccionActual != 2) {
                        this.sound.play('sonidoOpcionHover', {
                            volume: 0.8,
                        });

                        this.seccionActual++;
                        this.cambiarSeccionSFX();
                    }
                }

                if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.esc)) {
                    this.sound.play('sonidoOpcionCancelar', {
                        volume: 0.8,
                    });

                    this.seccionSFX = false;

                    this.esconderCreditosGenerales();
                    this.mostrarMenuCreditos();
                }

                if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.e) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.z)) {
                    this.sound.play('sonidoOpcionSeleccionar', {
                        volume: 0.8,
                    });

                    this.seccionSFX = false;
                    
                    this.esconderCreditosGenerales();
                    this.mostrarMenuCreditos();
                }
            } else {
                if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.esc)) {
                    this.sound.play('sonidoOpcionCancelar', {
                        volume: 0.8,
                    });

                    this.esconderCreditosGenerales();
                    this.mostrarMenuCreditos();
                }

                if (Phaser.Input.Keyboard.JustDown(this.teclasTeclado.e) || Phaser.Input.Keyboard.JustDown(this.teclasTeclado.z)) {
                    this.sound.play('sonidoOpcionSeleccionar', {
                        volume: 0.8,
                    });
                    
                    this.esconderCreditosGenerales();
                    this.mostrarMenuCreditos();
                }
            }
        }
    }
}