import { createFileRoute } from '@tanstack/react-router';
import { db } from '../../../db/index.js';
import { comments } from '../../../db/schema.js';
import { desc } from 'drizzle-orm';

export const Route = createFileRoute('/api/comments')({
  server: {
    handlers: {
      GET: async () => {
        const allComments = await db.select().from(comments).orderBy(desc(comments.createdAt)).limit(100);
        return Response.json(allComments);
      },
      POST: async ({ request }) => {
        const { content } = await request.json();
        if (!content || typeof content !== 'string' || content.trim() === '') {
          return Response.json({ error: 'Content is required' }, { status: 400 });
        }
        const trimmed = content.trim().slice(0, 1000);
        const [comment] = await db.insert(comments).values({ content: trimmed }).returning();
        return Response.json(comment, { status: 201 });
      },
    },
  },
});
