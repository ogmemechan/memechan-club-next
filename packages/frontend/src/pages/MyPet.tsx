import AnimatedPet from "@/components/AnimatedPet";
import Timer from "@/components/Timer";
import Window from "@/components/Window";
import { useAppSelector } from "@/store";
import { selectIdentity } from "@/store/identity";
import { FC, useState } from "react";
import { api } from "@/trpc/react";

import backgroundImage from "@memechan-game/frontend/public/assets/pet_back.png";

import { petStatus } from "@memechan-game/backend/src/common/pet";
import Inventory from "@/components/Inventory";
import StyledButton from "@/components/StyledButton";

const MyPet: FC = () => {
  const identity = useAppSelector(selectIdentity);
  const feedMutation = api.player.feedPet.useMutation();

  const { status } = petStatus(identity.player!.pet.aliveUntil);

  const [windowConfig, setWindowConfig] = useState({
    show: false,
    message: "",
    yesText: "",
    noText: "close",
    onConfirm: () => {},
  });

  return (
    <div
      className="flex h-full w-full flex-col"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "auto, 100%, cover",
        backgroundPosition: "center",
      }}
    >
      {/* Name  */}
      <div className="py-2 text-center text-2xl sm:text-4xl">
        <p>{identity.player!.pet.name}</p>
      </div>

      {/* Stats */}

      {/* <NewButton> */}
      <Timer></Timer>
      {/* </NewButton> */}
      <div className="mx-auto w-full px-4">
        <div className="grid grid-cols-2 gap-4">
          {/* TODO: here i can add other stats */}

          <div className="flex items-center">
            <span className="text-lg font-medium">xp:</span>
            <span className="text-lg">{identity.player!.pet.xp}</span>
          </div>

          <div className="flex items-center justify-between">
            <StyledButton
              onClick={() => {
                console.log("Eat Apple");

                setWindowConfig({
                  show: true,
                  message: "Are you sure you want to eat the apple?",
                  yesText: "Yes",
                  noText: "No",
                  onConfirm: async () => {
                    console.log("Eating Apple");
                    await feedMutation.mutateAsync({});
                    setWindowConfig((prev) => ({ ...prev, show: false }));

                    // reload page
                    window.location.reload();
                  },
                });
              }}
              text="feed"
              variant="diagonal"
              color="bg-pat-dark"
              textColor="text-pat"
            ></StyledButton>
          </div>

          {/* Row 4 */}
          <div className="flex items-center justify-between">
            <button className="rounded bg-red-500 px-4 py-2 text-white">
              idk
            </button>
          </div>
        </div>
      </div>

      {/* Inventory */}
      <Inventory />

      {/* Pet Display */}
      {/* <div
        // className="m-[20px] mb-5 mt-auto min-h-60 border border-gray-500"
        style={
          {
            // filter: status === "alive" ? "none" : "grayscale(100%)",
            // backgroundImage: `url(${backgroundImage})`,
            // backgroundSize: "cover", // Ensure the background image covers the entire element
            // backgroundPosition: "center", // Center the image
          }
        }
      > */}
      {/* <div className="min-h-20">
          <div className="bg-red-900 text-center text-cyan-50">
            <Timer />
          </div>
        </div> */}
      {/* Pet */}
      <div className="mb-[140px] mt-auto flex h-28 w-full items-center justify-center">
        <AnimatedPet
          frames={[0, 2]}
          totalFrames={4}
          frameIntervalMs={500}
          src={`/assets/cubics/outline/${identity.player?.pet.textureKey}.png`}
        />
      </div>

      {/* Modal */}
      <Window
        handleConfirm={windowConfig.onConfirm}
        show={windowConfig.show}
        onClose={() => setWindowConfig((prev) => ({ ...prev, show: false }))}
        message={windowConfig.message}
        yes={windowConfig.yesText}
        no={windowConfig.noText}
      ></Window>
    </div>
  );
};

export default MyPet;
