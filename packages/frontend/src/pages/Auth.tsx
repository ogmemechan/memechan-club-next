import Spinner from "@/components/Spinner";
import { useAppDispatch } from "@/store";
import { setPlayer, loadApiIdentity } from "@/store/identity";
import { api } from "@/trpc/client";
import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import React, { useEffect } from "react";

import StyledButton from "./../components/StyledButton";

const Auth: React.FC = () => {
  const { publicKey, signMessage } = useWallet();
  const dispatch = useAppDispatch();

  const [busy, setBusy] = React.useState(false);

  // if already logged in, get player
  useEffect(() => {
    api.player.getMe.query({}).then((player) => {
      if (player) {
        dispatch(setPlayer(player));
      }
    });
  }, []);

  // TODO(max): fix doubling useEffect
  useEffect(() => {
    const initData = window.Telegram.WebApp.initData;
    if (initData) {
      // Telegram Web App
      setBusy(true);
      api.auth.telegramWebApp
        .mutate({ initData })
        .then((player) => {
          dispatch(loadApiIdentity(player.identity));
        })
        .finally(() => {
          setBusy(false);
        });
    }
  }, []);

  const signInWithTestWeb = async () => {
    if (busy) {
      return;
    }
    setBusy(true);
    api.auth.testWeb
      .mutate()
      .then((player) => {
        dispatch(loadApiIdentity(player.identity));
      })
      .finally(() => {
        setBusy(false);
      });
  };

  const signInWithSolana = async () => {
    if (signMessage && publicKey) {
      setBusy(true);

      try {
        const { message } = await api.auth.solanaMessage.mutate({
          address: publicKey.toBase58(),
        });
        const signature = await signMessage(new TextEncoder().encode(message));

        const player = await api.auth.solanaComplete.mutate({
          address: publicKey.toBase58(),
          signature: btoa(String.fromCharCode(...signature)),
        });

        console.log(player);

        dispatch(loadApiIdentity(player.identity));
      } finally {
        setBusy(false);
      }
    }
  };

  return (
    <div className="relative h-full w-full bg-pat">
      <div className="pixel-2 absolute inset-0 mx-4 my-auto h-80 content-center bg-black">
        <div className="pixel-1 m-auto h-[calc(100%-8px)] w-[calc(100%-8px)] content-center bg-pat-dark">
          <div className="pixel-2 m-auto h-[calc(100%-8px)] w-[calc(100%-8px)] content-center bg-black">
            <div className="pixel-1 m-auto h-[calc(100%-8px)] w-[calc(100%-8px)] bg-pat-light">
              <h1 className="text-1xl text-center font-bold">
                Welcome to PATS
              </h1>
              {!window.Telegram.WebApp.initData && (
                <>
                  <div className="flex flex-wrap items-center justify-center">
                    <StyledButton
                      text="test auth"
                      onClick={signInWithTestWeb}
                      disabled={busy}
                    />

                    <StyledButton
                      text="solana"
                      onClick={signInWithSolana}
                      disabled={!publicKey || busy}
                    />

                    <div>
                      <WalletMultiButton />
                    </div>
                  </div>
                </>
              )}
              {busy && <Spinner className="h-8 w-8" />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
