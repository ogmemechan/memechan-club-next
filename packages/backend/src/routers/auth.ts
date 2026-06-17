import { z } from "zod";

import { createTRPCRouter, publicProcedure } from "../api/trpc";
// import { createSolanaMessage, getSolanaMessage } from "../store/player";
import { validateAndGetUser } from "../auth/telegramWebApp";
import {
  generateSolanaMessage,
  solanaAddressRegex,
  verifySolanaMessage,
} from "../auth/solana";

import type { AuthResponse } from "../common/types";
import { getOrCreatePlayerByAuthLink } from "../db/authLinks";
import { generateToken, type JwtPayload } from "../utils";
import { getPetByUuid } from "../db/players";
import { db } from "../db/drizzle";
import { solanaMessagesScheme } from "../db/drizzle/solana";
import { eq } from "drizzle-orm";

export const authRouter = createTRPCRouter({
  telegramWebApp: publicProcedure
    .input(z.object({ initData: z.string() }))
    .mutation(async ({ input }) => {
      const webAppUser = validateAndGetUser(input.initData);
      console.debug("web app user:", webAppUser);
      return authorize("tg", webAppUser.id.toString());
    }),

  testWeb: publicProcedure.mutation(async ({}) => {
    return authorize("testweb", "123456789");
  }),

  solanaMessage: publicProcedure
    .input(
      z.object({
        address: z.string().regex(solanaAddressRegex),
      })
    )
    .mutation(async ({ input }) => {
      const message = generateSolanaMessage(input.address);

      await db
        .insert(solanaMessagesScheme)
        .values({
          address: input.address,
          message: message,
        })
        .onConflictDoUpdate({
          target: solanaMessagesScheme.address,
          set: { message },
        });

      return {
        message: message,
      };
    }),

  solanaComplete: publicProcedure
    .input(
      z.object({
        address: z.string().regex(solanaAddressRegex),
        signature: z.string().base64().min(1),
      })
    )
    .mutation(async ({ input }) => {
      const row = await db.query.solanaMessages.findFirst({
        where: eq(solanaMessagesScheme.address, input.address),
      });
      if (!row) {
        throw new Error("No message found");
      }

      if (!verifySolanaMessage(row?.message, input.signature, input.address)) {
        throw new Error("Invalid signature");
      }

      return authorize("solana", input.address);
    }),
});

const authorize = async (
  providerName: string,
  providerSpecificId: string
): Promise<AuthResponse> => {
  const player = await getOrCreatePlayerByAuthLink(
    providerName,
    providerSpecificId
  );

  const payload: JwtPayload = { uuid: player.uuid };
  const token = generateToken(payload);
  console.log("Generated Token:", token);

  const pet = await getPetByUuid(player.petUuid);
  if (!pet) {
    throw new Error("Pet not found");
  }

  return {
    identity: {
      token,
      uuid: player.uuid,
      player: {
        uuid: player.uuid,
        pet: {
          name: pet.name,

          aliveUntil: pet.aliveUntil,
          textureKey: pet.textureKey,

          lastFight: pet.lastFight,
          lastTree: pet.lastTree,

          xp: pet.xp,
          level: pet.level,

          apples: pet.apples,
          herbs: pet.herbs,
          shadows: pet.shadows,
        },
        referralCode: player.referralCode,
        twitterUsername: player.twitterUsername ?? undefined,
      },
    },
  };
};
