import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod";
import db, { schema } from "@/database";
import { and, or, gt, isNull, desc } from "drizzle-orm";

const ANNOUNCEMENTS_ACTIVE_PATH = "/api/announcements/active";

const siteAnnouncementRoutes: FastifyPluginAsyncZod = async (fastify) => {
  fastify.get(
    ANNOUNCEMENTS_ACTIVE_PATH,
    {
      schema: {
        tags: ["Site"],
        response: {
          200: z
            .object({
              id: z.string(),
              content: z.string(),
              expiresAt: z.string().nullable(),
            })
            .nullable(),
        },
      },
    },
    async () => {
      const now = new Date();
      const [announcement] = await db
        .select()
        .from(schema.siteAnnouncementsTable)
        .where(
          and(
            or(
              isNull(schema.siteAnnouncementsTable.expiresAt),
              gt(schema.siteAnnouncementsTable.expiresAt, now),
            ),
          ),
        )
        .orderBy(desc(schema.siteAnnouncementsTable.createdAt))
        .limit(1);

      if (!announcement) return null;
      return {
        id: announcement.id,
        content: announcement.content,
        expiresAt: announcement.expiresAt?.toISOString() ?? null,
      };
    },
  );
};

export default siteAnnouncementRoutes;
