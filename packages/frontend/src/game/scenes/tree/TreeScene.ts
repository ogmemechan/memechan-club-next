import type { Tree } from "@memechan-game/backend/src/common/types/gacha";
import * as event from "../../phaser_bus";
import { getTree } from "./TreePreloader";
import { LobbySceneKey } from "../LobbyScene";
import store from "@/store";

export const TreeSceneKey = "Tree";

/* START OF COMPILED CODE */

export default class TreeScene extends Phaser.Scene {
  constructor() {
    super("Tree");

    /* START-USER-CTR-CODE */
    // Write your code here.
    /* END-USER-CTR-CODE */
  }

  editorCreate(): void {
    // tree
    this.add.image(200, 310, "tree");

    this.events.emit("scene-awake");
  }

  /* START-USER-CODE */

  // Write your code here

  private tree!: Tree;
  private apples: Phaser.GameObjects.Image[] = [];
  private player!: Phaser.GameObjects.Sprite;

  private speeds: number[] = [];

  init() {
    const tree = getTree();
    if (!tree) {
      event.Emitter.emit(event.MESSAGE_WINDOW, {
        status: "error, no tree found",
      });
      return this.changeScene(LobbySceneKey);
    }

    this.speeds = [];
    this.apples = [];
    this.tree = tree;
  }

  create() {
    this.editorCreate();

    const identity = store.getState().identity;

    const appleOffset = this.tree.ownershipOffset.apples;

    for (let i = 0; i < appleOffset; i++) {
      const apple = this.add.image(32 + i * 40, -40, "apple");
      apple.scaleX = 0.08;
      apple.scaleY = 0.08;

      this.apples.push(apple);
    }

    const player = this.add.sprite(0, 400, identity.player!.pet.textureKey);
    player.scaleX = 5;
    player.scaleY = 5;
    this.player = player;

    const speeds: number[] = [];
    for (let i = 0; i < appleOffset; i++) {
      const randomNum = Math.floor(Math.random() * 2) + 1;
      speeds.push(randomNum);
    }
    this.speeds = speeds;

    event.Emitter.emit(event.SCENE_READY, this);
  }

  update() {
    this.apples.forEach((apple, index) => {
      apple.y += this.speeds[index];

      if (apple.y >= 400) {
        apple.destroy();
      }
    });

    // move player from left to right in a big parabola
    this.player.x += 1;
    this.player.y = 300 + Math.sin(this.player.x / 10) * 70;

    if (this.player.x >= 400) {
      event.Emitter.emit(event.MESSAGE_WINDOW, {
        status:
          "yay, you got " + this.tree.ownershipOffset.apples + " apple(s)!",
      });
      this.changeScene(LobbySceneKey);
    }
  }

  changeScene(name: string) {
    return this.scene.start(name);
  }

  /* END-USER-CODE */
}

/* END OF COMPILED CODE */
