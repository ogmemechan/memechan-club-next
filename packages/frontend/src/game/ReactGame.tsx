import { useRef, useState, useEffect } from "react";
import type { IRefPhaserGame } from "./PhaserGame";
import { PhaserGame } from "./PhaserGame";
import LobbyScene, { LobbySceneKey } from "./scenes/LobbyScene";

import Window from "@/components/Window";
import type { Fight } from "@memechan-game/backend/src/common/types/fight";

import { selectIdentity } from "@/store/identity";
import { useAppSelector } from "@/store";

import * as event from "./phaser_bus";
import { FightPreloaderKey } from "./scenes/dungeon/fight/FightPreloader";

function Lobby() {
  // References to the PhaserGame component (game and scene are exposed)
  const phaserRef = useRef<IRefPhaserGame | null>(null);
  const identity = useAppSelector(selectIdentity);

  const [windowConfig, setWindowConfig] = useState({
    show: false,
    message: "",
    yesText: "",
    noText: "close",
    onConfirm: () => {},
  });

  useEffect(() => {
    const handleWarningWindow = () => {
      setWindowConfig({
        show: true,
        message: "wanna fight?",
        yesText: "yessir",
        noText: "no...",
        onConfirm: () => {
          if (phaserRef.current) {
            const scene = phaserRef.current.scene;
            if (scene instanceof LobbyScene) {
              scene.changeScene(FightPreloaderKey);
            }
            handleClose();
          }
        },
      });

      if (phaserRef.current?.scene) {
        phaserRef.current.scene.input.enabled = false;
      }
    };

    const handleLinkingWindow = () => {
      setWindowConfig({
        show: true,
        message: "you can link your twitter account in the accout tab",
        yesText: "",
        noText: "ok",
        onConfirm: () => {
          if (phaserRef.current) {
            const scene = phaserRef.current.scene;
            if (scene instanceof LobbyScene) {
              scene.changeScene(FightPreloaderKey);
            }
            handleClose();
          }
        },
      });

      if (phaserRef.current?.scene) {
        phaserRef.current.scene.input.enabled = false;
      }
    };

    const handleMessageWindow = (e: event.Basic<Fight>) => {
      let result = "unknown";

      if (!e.data) {
        result = e.status;
      }

      if (e.data) {
        result = e.status + ": ";
        result += e.data.initiatorWon ? "u won!" : "u lost";
      }

      setWindowConfig({
        show: true,
        message: result,
        yesText: "",
        noText: "close",
        onConfirm: handleClose,
      });

      if (phaserRef.current?.scene) {
        phaserRef.current.scene.input.enabled = false;
      }
    };

    const handleErrorWindow = (e: event.Error) => {
      setWindowConfig({
        show: true,
        message: e.error,
        yesText: "",
        noText: "jeez..",
        onConfirm: handleClose,
      });

      if (phaserRef.current?.scene) {
        phaserRef.current.scene.input.enabled = false;
      }
    };

    if (!identity.player!.twitterUsername) {
      const chance = Math.random();
      if (chance < 0.1) {
        handleLinkingWindow();
      }
    }

    event.Emitter.on(event.WARNING_WINDOW, handleWarningWindow);
    event.Emitter.on(event.MESSAGE_WINDOW, handleMessageWindow);
    event.Emitter.on(event.ERROR_WINDOW, handleErrorWindow);

    return () => {
      event.Emitter.removeListener(event.WARNING_WINDOW, handleWarningWindow);
      event.Emitter.removeListener(event.MESSAGE_WINDOW, handleMessageWindow);
      event.Emitter.removeListener(event.ERROR_WINDOW, handleErrorWindow);
    };
  }, []);

  const changeScene = () => {
    if (phaserRef.current) {
      const scene = phaserRef.current.scene;

      // TODO: for some reason, scene is always an instance of LobbyScene
      // when it should be an instance of a different scene

      // ensure that you cannot change to the Lobby scene from the Lobby scene
      if (scene instanceof LobbyScene) {
        return;
      }

      if (isChangable(scene)) {
        scene.changeScene(LobbySceneKey);
      }
    }
  };

  const currentScene = (scene: Phaser.Scene) => {
    console.log(scene);
  };

  const handleClose = () => {
    setWindowConfig((prev) => ({
      ...prev,
      show: false,
    }));
    if (phaserRef.current?.scene) {
      phaserRef.current.scene.input.enabled = true;
    }
  };

  if (!identity) {
    return <div>loading...</div>;
  }

  const username = "poka tak";

  if (!identity.player || identity.player?.uuid === null) {
    return <div>not authenicated</div>;
  }

  return (
    <>
      <div className="absolute flex w-full max-w-[430px] justify-between px-[10px] py-[10px] pt-[10px]">
        <button
          className="w-28 bg-mem-400 py-2 text-white hover:bg-mem-500"
          onClick={changeScene}
        >
          to lobby
        </button>

        <button className="w-28 bg-mem-400 py-2 text-white hover:bg-mem-500">
          {identity.player!.pet.name}
        </button>

        <button className="w-28 bg-mem-400 py-2 text-white hover:bg-mem-500">
          {username}
        </button>
      </div>

      <Window
        handleConfirm={windowConfig.onConfirm}
        show={windowConfig.show}
        onClose={handleClose}
        message={windowConfig.message}
        yes={windowConfig.yesText}
        no={windowConfig.noText}
      />

      <PhaserGame ref={phaserRef} currentActiveScene={currentScene} />
    </>
  );
}

function isChangable(
  instance: any,
): instance is { changeScene: (name: string) => void } {
  return typeof instance.changeScene === "function";
}

export default Lobby;
