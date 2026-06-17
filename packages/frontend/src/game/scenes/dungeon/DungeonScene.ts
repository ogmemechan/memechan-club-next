import store from "@/store";
import * as event from "../../phaser_bus";
import { FightPreloaderKey } from "./fight/FightPreloader";

export const DungeonSceneKey = "Dungeon";
import { fightOffset } from "@memechan-game/backend/src/common/pet";

/* START OF COMPILED CODE */

export default class DungeonScene extends Phaser.Scene {
  constructor() {
    super("Dungeon");

    /* START-USER-CTR-CODE */
    // Write your code here.
    /* END-USER-CTR-CODE */
  }

  editorCreate(): void {
    // pve_door
    const pve_door = this.add.image(297, 308, "door");
    pve_door.scaleX = 0.2;
    pve_door.scaleY = 0.2;

    // pvp_door
    const pvp_door = this.add.image(91, 310, "door");
    pvp_door.scaleX = 0.2;
    pvp_door.scaleY = 0.2;

    // bossText
    const bossText = this.add.text(265, 368, "", {});
    bossText.text = "fight boss\n[disabled]";
    bossText.setStyle({
      color: "#4b0000ff",
      fontFamily: "NEC",
      stroke: "#ffa4a4e6",
      strokeThickness: 2,
    });

    // fightText
    const fightText = this.add.text(45, 369, "", {});
    fightText.text = "fight players";
    fightText.setStyle({
      color: "#4b0000ff",
      fontFamily: "NEC",
      stroke: "#ffa4a4e6",
      strokeThickness: 2,
    });

    this.pve_door = pve_door;
    this.pvp_door = pvp_door;
    this.fightText = fightText;

    this.events.emit("scene-awake");
  }

  private pve_door!: Phaser.GameObjects.Image;
  private pvp_door!: Phaser.GameObjects.Image;
  private fightText!: Phaser.GameObjects.Text;

  /* START-USER-CODE */

  // Write your code here

  init() {}

  create() {
    this.editorCreate();

    const identity = store.getState().identity;

    // TODO: remove this
    this.pve_door = this.pve_door;

    // this.pve_door.setInteractive({ useHandCursor: true });
    // this.pve_door.on("pointerdown", () => {
    //   this.scene.start(BossSceneKey);
    // });

    this.pvp_door.setInteractive({ useHandCursor: true });
    this.pvp_door.on("pointerdown", () => {
      this.scene.start(FightPreloaderKey);
    });

    // TODO: revisit this
    const lastFight = identity.player?.pet.lastFight;
    const neverFought = !lastFight || isNaN(new Date(lastFight).getTime()); // Handles cases where lastFight is not a valid Date

    let untilCanFight: number = 0;

    if (lastFight && !neverFought) {
      const timeSinceLastFight =
        new Date().getTime() - new Date(lastFight).getTime();
      untilCanFight = fightOffset - timeSinceLastFight;
    }

    if (untilCanFight > 0 && !neverFought) {
      this.fightText.setText(
        `fight players\nwait for ${formatDuration(untilCanFight)}`,
      );
    } else {
      this.fightText.setText("fight players");
    }

    // this.fightText.setText(`fight players ${Date.now() - lastFight}`);

    event.Emitter.emit(event.SCENE_READY, this);
  }

  update(): void {
    const identity = store.getState().identity;

    const lastFight = identity.player!.pet.lastFight;
    if (!lastFight) {
      return;
    }

    const t = fightOffset - (Date.now() - lastFight.getTime());

    if (t > 0) {
      const formattedTime = formatDuration(t);
      this.fightText.setText(`fight players\nwait for ${formattedTime}`);
    } else {
      this.fightText.setText("fight players");
    }
  }

  changeScene(name: string) {
    return this.scene.start(name);
  }

  /* END-USER-CODE */
}

/* END OF COMPILED CODE */

export function formatDuration(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  const paddedSeconds = String(seconds).padStart(2, "0");

  return `${minutes}:${paddedSeconds}`;
}
