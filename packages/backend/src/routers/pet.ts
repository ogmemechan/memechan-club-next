import { z } from "zod";

import {
  createTRPCRouter,
  petProcedure,
  protectedProcedure,
} from "../api/trpc";

import { fightOffset, treeOffset } from "@memechan-game/backend/src/common/pet";
import { db } from "../db/drizzle";
import { petsSchema } from "../db/drizzle/pets";
import { eq, sql } from "drizzle-orm";
import { randomUUID, type UUID } from "crypto";
import { formatDuration } from "../utils";
import type { Fight, Tree } from "../common/types";

export const petRouter = createTRPCRouter({
  fight: petProcedure
    .input(z.object({ targetPetUuid: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      // TODO:(to Max) please review this code for db realted issues

      if (
        ctx.session.player.pet.lastFight &&
        Date.now() - ctx.session.player.pet.lastFight.getTime() < fightOffset
      ) {
        return {
          error:
            "you need to wait for " +
            formatDuration(
              fightOffset -
                (Date.now() - ctx.session.player.pet.lastFight.getTime())
            ),
        };
      }

      const targetPet = await db.query.pets.findFirst({
        where: eq(petsSchema.uuid, input.targetPetUuid as UUID),
      });
      if (!targetPet) {
        return {
          error: "target not found",
        };
      }

      if (
        targetPet.lastFight &&
        Date.now() - targetPet.lastFight.getTime() < fightOffset
      ) {
        return {
          error: "target pet is not ready yet",
        };
      }

      const currentFight = {
        uuid: randomUUID(),
        initiatorUuid: ctx.session.uuid,
        targetUuid: input.targetPetUuid as UUID,
        heldAt: new Date(),
        initiatorWon: Math.random() > 0.5 ? true : false,
      } as Fight;

      // TODO: save results of fights into db: await db.insert(fight).values(currentFight);

      await db
        .update(petsSchema)
        .set({
          lastFight: currentFight.heldAt,
        })
        .where(eq(petsSchema.uuid, ctx.session.player.petUuid));

      await db
        .update(petsSchema)
        .set({
          lastFight: currentFight.heldAt,
        })
        .where(eq(petsSchema.uuid, targetPet.uuid));

      return {
        fight: currentFight,
        targetPet,
      };
    }),

  getRandom: protectedProcedure.input(z.object({})).query(async ({}) => {
    const pets = await db
      .select()
      .from(petsSchema)
      .orderBy(sql`RANDOM()`)
      .limit(1);
    if (!pets.length) {
      return;
    }

    const pet = pets[0];

    return {
      uuid: pet.uuid,
      name: pet.name,
      textureKey: pet.textureKey,
      xp: pet.xp,
      level: pet.level,
    };
  }),

  tree: petProcedure.input(z.object({})).query(async ({ ctx }) => {
    const pet = ctx.session.player.pet;
    if (pet.lastTree && Date.now() - pet.lastTree.getTime() < treeOffset) {
      return {
        error:
          "wait for: " +
          formatDuration(treeOffset - (Date.now() - pet.lastTree.getTime())),
      };
    }

    const tree = {
      uuid: randomUUID(),
      initiatorUuid: ctx.session.uuid,
      heldAt: new Date(),
      ownershipOffset: {
        apples: 1,
        herbs: 0,
        shadows: 0,
        xp: 0,
      },
    } as Tree;

    // TODO: storeTree in the db

    // finally, update player's fields according to the tree's offset
    const pets = await db
      .update(petsSchema)
      .set({
        xp: pet.xp + tree.ownershipOffset.xp,
        lastTree: new Date(),
        apples: pet.apples + tree.ownershipOffset.apples,
        herbs: pet.herbs + tree.ownershipOffset.herbs,
        shadows: pet.shadows + tree.ownershipOffset.shadows,
      })
      .returning();
    if (!pets.length) {
      throw new Error("update failed");
    }

    const newPet = pets[0];

    return {
      tree: tree,
      pet: newPet,
    };
  }),
});
