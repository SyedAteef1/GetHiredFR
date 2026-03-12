import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { ChatHistory } from '@/lib/models/ChatHistory';
import { getSession } from '@/lib/auth';

/**
 * GET /api/chat/history
 * Returns the list of past conversations (conversation-level, not individual messages)
 * for the sidebar, plus the full messages of the most recent conversation.
 */
export async function GET() {
  try {
    const session = await getSession();
    if (!session || !session.user || session.user.id === 'admin-id') {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    const chatDoc = await ChatHistory.findOne({ userId: session.user.id });

    if (!chatDoc || !chatDoc.conversations || chatDoc.conversations.length === 0) {
      return NextResponse.json({ conversations: [], messages: [] });
    }

    // Sort by most recent first
    const sorted = [...chatDoc.conversations].sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );

    // Sidebar list — metadata only (for display)
    const conversations = sorted.map(c => ({
      conversationId: c.conversationId,
      title: c.title,
      updatedAt: c.updatedAt,
    }));

    // Full conversation data so client can switch between conversations without extra round-trips
    const rawConversations = sorted.map(c => ({
      conversationId: c.conversationId,
      messages: c.messages,
    }));

    // Hydrate most recent conversation's messages
    const messages = sorted[0]?.messages ?? [];

    return NextResponse.json({
      conversations,
      rawConversations,
      messages,
      activeConversationId: sorted[0]?.conversationId,
    });
  } catch (error) {
    console.error("History fetch error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
