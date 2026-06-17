import * as event from "../phaser_bus";
import { TreePreloaderKey } from "./tree/TreePreloader";
import { DungeonSceneKey } from "./dungeon/DungeonScene";
import store from "@/store";

/** The key of the Lobby Scene. */
export const LobbySceneKey = "Lobby";

/* START OF COMPILED CODE */

export default class LobbyScene extends Phaser.Scene {
  constructor() {
    super("Lobby");

    /* START-USER-CTR-CODE */

    /* END-USER-CTR-CODE */
  }

  editorCreate(): void {
    // house
    const house = this.add.tilemap("house");
    house.addTilesetImage("house_image", "house_image");

    // house_1
    const house_1 = this.add.tilemap("house");
    house_1.addTilesetImage("house_image", "house_image");

    // map
    const map = this.add.image(215, 466, "map");
    map.scaleX = 0.5;
    map.scaleY = 0.5;

    // fightContainer
    const fightContainer = this.add.container(200, 252);

    // dungeonButton
    const dungeonButton = this.add.image(0, 0, "dungeon");
    dungeonButton.scaleX = 0.05;
    dungeonButton.scaleY = 0.05;
    fightContainer.add(dungeonButton);

    // fightText
    const fightText = this.add.text(-27, 20, "", {});
    fightText.text = "dungen!";
    fightText.setStyle({
      color: "#4b0000ff",
      fontFamily: "NEC",
      stroke: "#ffa4a4e6",
      strokeThickness: 2,
    });
    fightContainer.add(fightText);

    // gachaContainer
    const gachaContainer = this.add.container(76, 351);

    // treeButton
    const treeButton = this.add.image(0, 0, "tree_logo");
    treeButton.scaleX = 0.2;
    treeButton.scaleY = 0.2;
    gachaContainer.add(treeButton);

    // gachaText
    const gachaText = this.add.text(-17, 19, "", {});
    gachaText.text = "tree";
    gachaText.setStyle({
      color: "#4b0000ff",
      fontFamily: "NEC",
      stroke: "#ffa4a4e6",
      strokeThickness: 2,
    });
    gachaContainer.add(gachaText);

    // appleContainer
    const appleContainer = this.add.container(21, 324);

    // apple
    const apple = this.add.image(330, -195, "apple");
    apple.scaleX = 0.15;
    apple.scaleY = 0.15;
    appleContainer.add(apple);

    // appleCounter
    const appleCounter = this.add.text(221, -221, "", {});
    appleCounter.text = "00";
    appleCounter.setStyle({ fontFamily: "NEC", fontSize: "64px" });
    appleContainer.add(appleCounter);

    // casinoContainer
    const casinoContainer = this.add.container(320, 356);

    // casinoButton
    const casinoButton = this.add.image(0, 0, "casino_icon");
    casinoButton.scaleX = 0.2;
    casinoButton.scaleY = 0.2;
    casinoContainer.add(casinoButton);

    // casinoText
    const casinoText = this.add.text(-42, 18, "", {});
    casinoText.text = "  casino\n[disabled]";
    casinoText.setStyle({
      color: "#4b0000ff",
      fontFamily: "NEC",
      stroke: "#ffa4a4e6",
      strokeThickness: 2,
    });
    casinoContainer.add(casinoText);

    // herbsContainer
    const herbsContainer = this.add.container(17, 398);

    // herb
    const herb = this.add.image(330, -195, "herb");
    herb.scaleX = 3;
    herb.scaleY = 3;
    herbsContainer.add(herb);

    // herbCounter
    const herbCounter = this.add.text(221, -221, "", {});
    herbCounter.text = "00";
    herbCounter.setStyle({ fontFamily: "NEC", fontSize: "64px" });
    herbsContainer.add(herbCounter);

    // shadowContainer
    const shadowContainer = this.add.container(-163, 352);

    // shadow
    const shadow = this.add.image(330, -195, "shadow");
    shadow.scaleX = 1.7;
    shadow.scaleY = 1.7;
    shadow.tintTopLeft = 16777215;
    shadow.tintTopRight = 16777215;
    shadow.tintBottomLeft = 16777215;
    shadow.tintBottomRight = 16777215;
    shadowContainer.add(shadow);

    // shadowCounter
    const shadowCounter = this.add.text(221, -221, "", {});
    shadowCounter.text = "00";
    shadowCounter.setStyle({ fontFamily: "NEC", fontSize: "64px" });
    shadowContainer.add(shadowCounter);

    // xpText
    const xpText = this.add.text(104, 427, "", {});
    xpText.text = "00";
    xpText.setStyle({ fontFamily: "NEC", fontSize: "64px" });

    // xpTextNeat
    const xpTextNeat = this.add.text(4, 423, "", {});
    xpTextNeat.text = "xp:";
    xpTextNeat.setStyle({ fontFamily: "NEC", fontSize: "64px" });

    this.dungeonButton = dungeonButton;
    this.treeButton = treeButton;
    this.appleCounter = appleCounter;
    this.casinoButton = casinoButton;
    this.herbCounter = herbCounter;
    this.shadowCounter = shadowCounter;
    this.xpText = xpText;

    this.events.emit("scene-awake");
  }

  private dungeonButton!: Phaser.GameObjects.Image;
  private treeButton!: Phaser.GameObjects.Image;
  private appleCounter!: Phaser.GameObjects.Text;
  private casinoButton!: Phaser.GameObjects.Image;
  private herbCounter!: Phaser.GameObjects.Text;
  private shadowCounter!: Phaser.GameObjects.Text;
  private xpText!: Phaser.GameObjects.Text;

  /* START-USER-CODE */

  private idlePet!: Phaser.GameObjects.Sprite;

  // Write your code here
  create() {
    this.editorCreate();

    const identity = store.getState().identity;

    // TODO: remove this
    this.casinoButton = this.casinoButton;

    // idlePet
    const idlePet = this.add.sprite(
      200,
      377,
      identity.player!.pet.textureKey,
      0,
    );
    idlePet.scaleX = 5;
    idlePet.scaleY = 5;
    this.idlePet = idlePet;

    this.generateIdleAnimation(idlePet.texture);

    this.dungeonButton.setInteractive({ useHandCursor: true });
    this.dungeonButton.on("pointerdown", () => {
      return this.scene.start(DungeonSceneKey);
    });

    // this.casinoButton.setInteractive({ useHandCursor: true });
    // this.casinoButton.on("pointerdown", () => {
    //   this.scene.start(CasinoSceneKey);
    // });

    this.treeButton.setInteractive({ useHandCursor: true });
    this.treeButton.on("pointerdown", () => {
      return this.scene.start(TreePreloaderKey);
    });

    this.appleCounter.text = identity.player!.pet.apples.toString() ?? "00";
    this.herbCounter.text = identity.player!.pet.herbs.toString() ?? "00";
    this.shadowCounter.text = identity.player!.pet.shadows.toString() ?? "00";

    this.xpText.text = identity.player!.pet.xp.toString() ?? "00";

    event.Emitter.emit(event.SCENE_READY, this);
  }

  generateIdleAnimation(
    texture: Phaser.Textures.Texture | Phaser.Textures.CanvasTexture,
  ) {
    const idle = "dynamicIdle";

    // this.idlePet?.destroy();
    // this.anims.remove(idle);
    this.anims.create({
      key: idle,
      frames: [
        {
          key: texture.key,
          frame: 0,
          duration: 300,
        },
        {
          key: texture.key,
          frame: 2,
          duration: 300,
        },
      ],
      frameRate: 24,
      repeat: -1,
    });

    this.idlePet.play(idle);
  }

  changeScene(name: string) {
    this.scene.start(name);
  }

  /* END-USER-CODE */
}

/* END OF COMPILED CODE */
