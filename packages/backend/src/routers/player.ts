import { z } from "zod";

import {
  createTRPCRouter,
  petProcedure,
  protectedProcedure,
} from "../api/trpc";
import { db } from "../db/drizzle";
import { eq } from "drizzle-orm";
import type { Player } from "../common/types";
import { petsSchema } from "../db/drizzle/pets";
import { petStatus, todOffset } from "@memechan-game/backend/src/common/pet";

export const playerRouter = createTRPCRouter({
  getMe: protectedProcedure
    .input(z.object({}))
    .query(async ({ ctx }): Promise<Player | undefined> => {
      const pet = await db.query.pets.findFirst({
        where: eq(petsSchema.uuid, ctx.session.player!.petUuid),
      });
      if (!pet) throw new Error("Pet not found");

      return {
        uuid: ctx.session.player!.uuid,
        referralCode: ctx.session.player!.referralCode,
        pet,
      };
    }),

  feedPet: petProcedure.input(z.object({})).mutation(async ({ ctx }) => {
    const pet = ctx.session.player.pet;

    const { status } = petStatus(pet.aliveUntil);
    if (status === "dead") {
      console.debug("Pet is dead");
      return {
        status: "Your pet is dead. Sorry!",
      };
    }

    if (pet.apples === 0) {
      console.debug("You have no apples");
      return {
        status: "You have no apples to feed your pet!",
      };
    }

    if (pet.apples < 0) {
      throw new Error(
        "Congratulations! You broke the game! Apple count is negative!"
      );
    }

    await db.update(petsSchema).set({
      aliveUntil: new Date(Date.now() + todOffset),
      apples: pet.apples - 1,
    });

    if (status === "hibernating") {
      return {
        status: "You saved your pet!",
      };
    }

    return {
      status: "You fed your pet, even though it wasn't hungry! Impressive!",
    };
  }),

  integrateTwitter: protectedProcedure
    .input(z.object({ username: z.string() }))
    .mutation(async ({}) => {
      // TODO:
      // 1. check if player exists
      // 2. check if player already has Twitter username
      // 3. check if Twitter username is valid (not now)
      // 4. update player with Twitter username
      throw new Error("Not implemented");
    }),

  applyReferralCode: protectedProcedure
    .input(z.object({ referralCode: z.string() }))
    .mutation(async ({}) => {
      // TODO:
      // 1. check if player exists
      // 2. check if player already has referral code
      // 3. check if referral code is valid
      // 4. update player with referral code
      throw new Error("Not implemented");
    }),
});
