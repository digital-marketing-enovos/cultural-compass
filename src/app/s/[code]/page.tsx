import { notFound } from "next/navigation";
import { ParticipantFlow } from "@/components/ParticipantFlow";
import { resolveItems } from "@/lib/content";
import { DISPLAY_ORDER } from "@/lib/items";
import { getSessionByCode } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function ParticipantPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const session = await getSessionByCode(code);
  if (!session) notFound();

  // English wording, admin edits included. The other two languages are swapped
  // in on the client, so changing language costs no round trip and loses no
  // answer. The order and the scoring fields come from here either way.
  const items = await resolveItems();
  const ordered = DISPLAY_ORDER.map((id) => items.find((i) => i.id === id)!);

  return (
    <ParticipantFlow
      code={session.code}
      closed={Boolean(session.closedAt)}
      items={ordered}
      mode={session.mode}
    />
  );
}
