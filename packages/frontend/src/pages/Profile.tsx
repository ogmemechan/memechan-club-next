import NewButton from "@/components/NewButton";
import StyledButton from "@/components/StyledButton";
import store, { useAppSelector } from "@/store";
import { addTwitterUsername, selectIdentity } from "@/store/identity";
import { api } from "@/trpc/react";
import React, { useState } from "react";

function Profile() {
  const identity = useAppSelector(selectIdentity);
  const [twitterUsername, setTwitterUsername] = useState(
    identity.player!.twitterUsername || "",
  );
  const [inputUsername, setUsername] = useState("");

  const [referralUuid, setReferralUuid] = useState(
    identity.player!.referralUuid || "",
  );
  const [inputCode, setCode] = useState("");

  const twitterMutation = api.player.integrateTwitter.useMutation();

  const refertalMutation = api.player.applyReferralCode.useMutation();

  const handleTwitterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await twitterMutation.mutateAsync({ username: inputUsername });
      if (twitterMutation.error) {
        throw twitterMutation.error;
      }

      setTwitterUsername(inputUsername);

      store.dispatch(addTwitterUsername(inputUsername));

      alert("Twitter username integrated successfully!");
    } catch (error) {
      console.error("Failed to integrate Twitter username", error);
      alert("Failed to integrate Twitter username: " + error);
    }
  };

  const handleCodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      console.log("applying code", inputCode);
      const uuid = await refertalMutation.mutateAsync({
        referralCode: inputCode,
      });
      if (refertalMutation.error) {
        throw refertalMutation.error;
      }

      setReferralUuid(uuid);

      alert("Referral applied successfully!");
    } catch (error) {
      console.error("Failed to apply Referral", error);
      alert("Failed to apply Referral: " + error);
    }
  };

  if (!identity.player) {
    throw new Error("Player not found");
  }

  return (
    <div>
      <h1>Account Page</h1>
      <p>Welcome, {identity.player.uuid}!</p>

      {/* referral */}
      <section>
        <p>
          share this code with your friend to get a reward!
          <br />
          <code className="rounded-md bg-gray-200 p-2">
            {identity.player!.referralCode}
          </code>
        </p>

        {!referralUuid ? (
          <>
            <StyledButton
              text="Apply Referral Code"
              onClick={() => {
                setReferralUuid("");
              }}
              variant="diagonal"
              color="bg-pat-dark"
              textColor="text-pat"
              className="mt-4 h-20"
            ></StyledButton>
            <form onSubmit={handleCodeSubmit} className="mt-4">
              <label className="text-lg font-bold">
                apply your friend's code to get a reward!
              </label>
              <input
                type="text"
                id="referralCode"
                value={inputCode}
                onChange={(e) => setCode(e.target.value)}
                className="mt-2 rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="AOAOAO"
              />
              <button
                type="submit"
                className="mt-4 rounded-md bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Submit code
              </button>
            </form>
          </>
        ) : (
          <>you have applied a friend's code! {referralUuid}</>
        )}
      </section>

      {/* integration twitter */}
      <section>
        {twitterUsername ? (
          <div className="mt-4">
            <label className="text-lg font-bold">Twitter Username</label>
            <p className="mt-2">
              Linked Twitter account:
              <a
                href={`https://twitter.com/${twitterUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500"
              >
                @{twitterUsername}
              </a>
            </p>
          </div>
        ) : (
          <form onSubmit={handleTwitterSubmit} className="mt-4">
            <label htmlFor="twitterUsername" className="text-lg font-bold">
              Twitter Username
            </label>
            <input
              type="text"
              id="twitterUsername"
              value={inputUsername}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-2 rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your Twitter username"
            />
            <button
              type="submit"
              className="mt-4 rounded-md bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Submit
            </button>
          </form>
        )}
      </section>
    </div>
  );
}

export default Profile;
