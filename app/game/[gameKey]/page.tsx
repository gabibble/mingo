import { Suspense } from "react";
import { supabase } from "@/lib/supabase";
import { cookies } from "next/headers";
import { JoinForm } from "@/app/components/JoinForm";

async function Game({ params }: { params: Promise<{ gameKey: string }> }) {
  // <Suspense>: shows “Loading…” while the data is on its way.
  // Next.js 16 wants slow data wrapped like this.

  //{ data, error }: Supabase never throws.
  // It always hands you both, and one of them is empty.

  const { gameKey } = await params;

  const cookieStore = await cookies();
  const boardId = cookieStore.get(`mingo_board_${gameKey}`)?.value;

  if (!boardId) {
    return <JoinForm gameKey={gameKey} />;
  }

  console.log("board id:", boardId);

  const { data, error } = await supabase
    .from("game")
    .select("id, title, game_key")
    .eq("game_key", gameKey)
    .single();

  console.log("data", data);

  if (error) {
    console.error(error.message, error.code);
    throw new Error("Unable to retrieve game");
  }
  const { title, id } = data;

  const { data: termsData, error: termsError } = await supabase
    .from("term")
    .select("text")
    .eq("game_id", id);

  // .eq("game_id", id);

  console.log(termsData);

  if (termsError) {
    console.error(termsError.message, termsError.code);
    throw new Error("Unable to game terms");
  }

  //   return <pre>{JSON.stringify({ data, error }, null, 2)}</pre>;
  return (
    <>
      <div>{title}</div>
      <div>{gameKey}</div>
      {termsData.map((term) => (
        <div key={term.text}>{term.text}</div>
      ))}
    </>
  );
}

export default async function GamePage({
  params,
}: {
  params: Promise<{ gameKey: string }>;
}) {
  return (
    // <>
    <Suspense fallback={<p>Loading...</p>}>
      <div>
        <Game params={params} />
      </div>
    </Suspense>
    // </>
  );
  // ...
}
